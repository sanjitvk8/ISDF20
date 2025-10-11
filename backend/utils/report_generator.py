from datetime import datetime
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch

def generate_report(analysis_data, format_type='txt'):
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    
    if format_type == 'pdf':
        return generate_pdf_report(analysis_data, timestamp)
    else:
        return generate_txt_report(analysis_data, timestamp)

def generate_txt_report(analysis_data, timestamp):
    filename = f'forensic_report_{timestamp}.txt'
    
    with open(filename, 'w') as f:
        f.write("=" * 80 + "\n")
        f.write("FORENSIC EVIDENCE ANALYSIS REPORT\n")
        f.write("=" * 80 + "\n\n")
        
        f.write(f"Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
        f.write(f"Analysis Timestamp: {analysis_data.get('timestamp', 'N/A')}\n\n")
        
        # Files analyzed
        f.write("FILES ANALYZED\n")
        f.write("-" * 80 + "\n")
        for file_info in analysis_data.get('files_analyzed', []):
            f.write(f"  • {file_info['filename']} ({file_info['type']})\n")
        f.write("\n")
        
        # Anomalies summary
        all_anomalies = []
        for file_info in analysis_data.get('files_analyzed', []):
            all_anomalies.extend(file_info.get('anomalies', []))
        
        f.write("ANOMALIES DETECTED\n")
        f.write("-" * 80 + "\n")
        f.write(f"Total Anomalies: {len(all_anomalies)}\n\n")
        
        # High severity
        high = [a for a in all_anomalies if a.get('severity') == 'HIGH']
        f.write(f"HIGH SEVERITY: {len(high)}\n")
        for anomaly in high[:5]:
            f.write(f"  • {anomaly.get('content', anomaly.get('description', 'N/A'))}\n")
            f.write(f"    Risk Score: {anomaly.get('risk_score', 0):.1f}%\n")
        f.write("\n")
        
        # Medium severity
        medium = [a for a in all_anomalies if a.get('severity') == 'MEDIUM']
        f.write(f"MEDIUM SEVERITY: {len(medium)}\n\n")
        
        # Critical
        critical = [a for a in all_anomalies if a.get('severity') == 'CRITICAL']
        if critical:
            f.write("CRITICAL FINDINGS\n")
            f.write("-" * 80 + "\n")
            for finding in critical:
                f.write(f"  • {finding.get('description', 'N/A')}\n")
                f.write(f"    Risk Score: {finding.get('risk_score', 0)}%\n\n")
        
        f.write("=" * 80 + "\n")
        f.write("END OF REPORT\n")
        f.write("=" * 80 + "\n")
    
    return filename

def generate_pdf_report(analysis_data, timestamp):
    filename = f'forensic_report_{timestamp}.pdf'
    doc = SimpleDocTemplate(filename, pagesize=letter)
    story = []
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=colors.HexColor('#d9534f'),
        spaceAfter=30,
        alignment=1
    )
    
    story.append(Paragraph("FORENSIC EVIDENCE ANALYSIS REPORT", title_style))
    story.append(Spacer(1, 0.3 * inch)) 
    
    # Summary
    summary_data = [
        ['Generated', datetime.now().strftime('%Y-%m-%d %H:%M:%S')],
        ['Files Analyzed', len(analysis_data.get('files_analyzed', []))],
    ]
    
    summary_table = Table(summary_data)
    summary_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (0, -1), colors.lightgrey),
        ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 11),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 12),
        ('GRID', (0, 0), (-1, -1), 1, colors.grey)
    ]))
    story.append(summary_table)
    story.append(Spacer(1, 0.5 * inch))
    
    doc.build(story)
    return filename