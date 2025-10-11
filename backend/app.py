from flask import Flask, request, jsonify, send_file
import os
from werkzeug.utils import secure_filename
from datetime import datetime
from analyzers.log_analyzer import analyze_logs
from analyzers.pcap_analyzer import analyze_pcap
from analyzers.email_analyzer import analyze_emails
from analyzers.cloud_analyzer import analyze_cloud_logs
from analyzers.memory_analyzer import analyze_memory_dump
from analyzers.bat_analyzer import analyze_bat_file
from utils.anomaly_detector import detect_anomalies
from utils.report_generator import generate_report
from utils.ml_anomaly_detector import ml_anomaly_detection, pattern_correlation
from utils.threat_intel import check_ip_reputation
from utils.advanced_report import create_risk_distribution_chart
from utils.gemini_analyzer import get_gemini_analysis
from utils.ollama_analyzer import get_ollama_analysis
from utils.ollama_analyzer import get_forensai_reply
import hashlib

# ------------------------------------------------------------
# Flask App Configuration
# ------------------------------------------------------------
app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 500 * 1024 * 1024  # 500MB max

ALLOWED_EXTENSIONS = {'log', 'pcap', 'eml', 'txt', 'json', 'csv', 'mem', 'bin', 'img', 'bat'}

if not os.path.exists(app.config['UPLOAD_FOLDER']):
    os.makedirs(app.config['UPLOAD_FOLDER'])

# ------------------------------------------------------------
# Utility Functions
# ------------------------------------------------------------
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def calculate_file_hash(filepath):
    """Calculate SHA256 hash of file"""
    sha256_hash = hashlib.sha256()
    with open(filepath, 'rb') as f:
        for byte_block in iter(lambda: f.read(4096), b""):
            sha256_hash.update(byte_block)
    return sha256_hash.hexdigest()


def route_analysis(filepath, file_ext, filename):
    """Route the uploaded file to the correct analyzer"""
    result = {
        'filename': filename,
        'type': file_ext,
        'anomalies': [],
        'data': []
    }

    try:
        if file_ext == 'log':
            result['anomalies'] = analyze_logs(filepath)
        elif file_ext == 'pcap':
            result['anomalies'] = analyze_pcap(filepath)
        elif file_ext == 'eml':
            result['anomalies'] = analyze_emails(filepath)
        elif file_ext in ['json', 'csv', 'txt']:
            result['anomalies'] = analyze_cloud_logs(filepath)
        elif file_ext in ['mem', 'bin', 'img']:
            result['anomalies'] = analyze_memory_dump(filepath)
        elif file_ext == 'bat':
            result['anomalies'] = analyze_bat_file(filepath)
    except Exception as e:
        result['anomalies'] = [{'error': str(e)}]

    return result


def check_threat_intel(analysis_results):
    """Check IPs and domains against threat intelligence"""
    threat_intel_results = []
    checked_ips = set()

    for file_info in analysis_results.get('files_analyzed', []):
        for anom in file_info.get('anomalies', []):
            if 'source' in anom and anom['source'] not in checked_ips:
                ip_result = check_ip_reputation(anom['source'])
                if ip_result['is_malicious']:
                    threat_intel_results.append({
                        'type': 'malicious_ip',
                        'details': ip_result,
                        'severity': 'CRITICAL'
                    })
                checked_ips.add(anom['source'])

    return threat_intel_results


# ------------------------------------------------------------
# Routes
# ------------------------------------------------------------
@app.route('/upload', methods=['POST'])
def upload_files():
    """Main upload endpoint with advanced analysis"""
    if 'files' not in request.files:
        return jsonify({'error': 'No files provided'}), 400

    files = request.files.getlist('files')
    analysis_results = {
        'timestamp': datetime.now().isoformat(),
        'files_analyzed': [],
        'anomalies': [],
        'suspicious_entries': [],
        'infection_indicators': [],
        'ml_insights': [],
        'threat_intel': []
    }

    # Save and analyze files
    for file in files:
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)

            # Calculate hash and analyze
            file_hash = calculate_file_hash(filepath)
            file_ext = filename.rsplit('.', 1)[1].lower()

            result = route_analysis(filepath, file_ext, filename)
            result['hash'] = file_hash
            analysis_results['files_analyzed'].append(result)

    # Apply ML-based anomaly detection
    analysis_results = ml_anomaly_detection(analysis_results)

    # Cross-file pattern correlation
    all_data = [f['anomalies'] for f in analysis_results['files_analyzed']]
    correlations = pattern_correlation(all_data)
    analysis_results['ml_insights'] = correlations

    # Threat intelligence
    analysis_results['threat_intel'] = check_threat_intel(analysis_results)

    # Generate risk chart dynamically per-request and embed as base64
    charts_dir = os.path.join(app.config['UPLOAD_FOLDER'], 'charts')
    if not os.path.exists(charts_dir):
        os.makedirs(charts_dir)

    chart_filename = f"chart_{datetime.now().strftime('%Y%m%d_%H%M%S')}.png"
    chart_fullpath = os.path.join(charts_dir, chart_filename)
    chart_path = create_risk_distribution_chart(analysis_results, chart_fullpath)
    # embed chart as base64 in the JSON response so outputs are dynamic per upload
    try:
        import base64

        if chart_path and os.path.exists(chart_path):
            with open(chart_path, 'rb') as cf:
                encoded = base64.b64encode(cf.read()).decode('utf-8')
            analysis_results['chart_base64'] = f"data:image/png;base64,{encoded}"
            analysis_results['chart_filename'] = chart_filename
        else:
            analysis_results['chart_base64'] = None
            analysis_results['chart_filename'] = None
    except Exception as e:
        analysis_results['chart_base64'] = None
        analysis_results['chart_filename'] = None

    # Get AI-powered analysis from local Ollama (mistral)
    try:
        ollama_insights = get_ollama_analysis(analysis_results)
        # get_ollama_analysis returns a dict similar to Gemini helper; merge if present
        if isinstance(ollama_insights, dict):
            analysis_results.update(ollama_insights)
    except Exception as e:
        analysis_results['ai_analysis_error'] = f'Ollama analysis failed: {e}'

    return jsonify(analysis_results)


@app.route('/generate-report', methods=['POST'])
def generate_report_endpoint():
    """Generate forensic report (TXT or PDF)"""
    data = request.json
    report_format = data.get('format', 'txt')
    filename = generate_report(data, report_format)
    return send_file(filename, as_attachment=True)


@app.route('/forensai/chat', methods=['POST'])
def forensai_chat():
    """Proxy endpoint: receives {'message': '<text>'} and returns Ollama reply."""
    data = request.json or {}
    message = data.get('message')
    if not message:
        return jsonify({'error': 'No message provided'}), 400

    reply = get_forensai_reply(message)
    return jsonify(reply)


# ------------------------------------------------------------
# Run App
# ------------------------------------------------------------
if __name__ == '__main__':
    app.run(debug=True, port=5000)
