from flask import Flask, render_template, request, jsonify, send_file
import os
from werkzeug.utils import secure_filename
from datetime import datetime
from analyzers.log_analyzer import analyze_logs
from analyzers.pcap_analyzer import analyze_pcap
from analyzers.email_analyzer import analyze_emails
from utils.anomaly_detector import detect_anomalies
from utils.report_generator import generate_report
from utils.ml_anomaly_detector import ml_anomaly_detection, pattern_correlation
from utils.threat_intel import check_ip_reputation
from utils.advanced_report import create_risk_distribution_chart, generate_executive_summary
import hashlib

# ------------------------------------------------------------
# Flask App Configuration
# ------------------------------------------------------------
app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 500 * 1024 * 1024  # 500MB max

ALLOWED_EXTENSIONS = {'log', 'pcap', 'eml', 'txt', 'json', 'csv', 'mem', 'bin', 'img'}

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
            result['anomalies'] = analyze_logs(filepath)  # Generic log analysis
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
@app.route('/')
def index():
    return render_template('index.html')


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

    # Generate risk chart
    chart_path = create_risk_distribution_chart(analysis_results, 'chart.png')
    analysis_results['chart_url'] = '/static/chart.png' if chart_path else None

    # Executive summary
    summary = generate_executive_summary(analysis_results)
    analysis_results['executive_summary'] = summary

    return jsonify(analysis_results)


@app.route('/generate-report', methods=['POST'])
def generate_report_endpoint():
    """Generate forensic report (TXT or PDF)"""
    data = request.json
    report_format = data.get('format', 'txt')
    filename = generate_advanced_txt_report(data)
    return send_file(filename, as_attachment=True)


# ------------------------------------------------------------
# Report Generator (TXT)
# ------------------------------------------------------------
def generate_advanced_txt_report(analysis_data):
    """Enhanced text report with all findings"""
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f'forensic_report_{timestamp}.txt'

    with open(filename, 'w', encoding='utf-8') as f:
        f.write("=" * 80 + "\n")
        f.write("COMPREHENSIVE FORENSIC EVIDENCE ANALYSIS REPORT\n")
        f.write("=" * 80 + "\n\n")

        # Executive Summary
        f.write(analysis_data.get('executive_summary', 'No summary available'))
        f.write("\n\n")

        # Files Analyzed
        f.write("FILES ANALYZED\n")
        f.write("-" * 80 + "\n")
        for file_info in analysis_data.get('files_analyzed', []):
            f.write(f"  Filename: {file_info['filename']}\n")
            f.write(f"  Type: {file_info['type']}\n")
            f.write(f"  SHA256: {file_info.get('hash', 'N/A')}\n")
            f.write(f"  Anomalies: {len(file_info.get('anomalies', []))}\n\n")

        # Detailed Findings
        all_anomalies = []
        for file_info in analysis_data.get('files_analyzed', []):
            all_anomalies.extend(file_info.get('anomalies', []))

        if all_anomalies:
            f.write("DETAILED FINDINGS\n")
            f.write("-" * 80 + "\n")
            for idx, anom in enumerate(all_anomalies, 1):
                f.write(f"\n{idx}. {anom.get('severity', 'UNKNOWN')} - {anom.get('risk_score', 0):.1f}% Risk\n")
                f.write(f"   Content: {anom.get('content', anom.get('description', 'N/A'))}\n")
                if anom.get('flags'):
                    f.write(f"   Flags: {', '.join(anom.get('flags', []))}\n")
                if anom.get('ml_flagged'):
                    f.write(f"   ⚠️  ML Model Flagged as Anomalous\n")

        # ML Insights
        if analysis_data.get('ml_insights'):
            f.write("\n\nML-BASED INSIGHTS\n")
            f.write("-" * 80 + "\n")
            for insight in analysis_data.get('ml_insights', []):
                f.write(f"  • {insight.get('description', 'N/A')}\n")
                f.write(f"    Severity: {insight.get('severity', 'N/A')}\n\n")

        # Threat Intelligence
        if analysis_data.get('threat_intel'):
            f.write("\nTHREAT INTELLIGENCE RESULTS\n")
            f.write("-" * 80 + "\n")
            for threat in analysis_data.get('threat_intel', []):
                f.write(f"  • {threat.get('type', 'Unknown')}\n")
                f.write(f"    Details: {threat.get('details', {})}\n\n")

        f.write("\n" + "=" * 80 + "\n")
        f.write("END OF REPORT\n")
        f.write("=" * 80 + "\n")

    return filename


# ------------------------------------------------------------
# Run App
# ------------------------------------------------------------
if __name__ == '__main__':
    app.run(debug=True, port=5000)
