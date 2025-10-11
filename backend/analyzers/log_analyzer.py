import re
from collections import Counter
from datetime import datetime

def analyze_logs(filepath):
    anomalies = []
    entries = []
    
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            lines = f.readlines()
    except:
        return [{'error': 'Could not read log file'}]
    
    # Suspicious patterns
    suspicious_patterns = {
        'failed_login': r'(failed|denied|invalid|unauthorized)',
        'privilege_escalation': r'(sudo|su|privilege|admin)',
        'port_scan': r'(port scan|nmap|scan)',
        'sql_injection': r'(union select|drop table|insert into|delete from)',
        'command_execution': r'(bash|sh|cmd|exec|system)',
        'file_access': r'(/etc/passwd|/etc/shadow|win32|system32)',
        'unusual_time': r'(3[0-9]:\d{2})',  # After 3 AM
    }
    
    severity_scores = []
    
    for idx, line in enumerate(lines):
        entry_score = 0
        flags = []
        
        for pattern_name, pattern in suspicious_patterns.items():
            if re.search(pattern, line, re.IGNORECASE):
                entry_score += 1
                flags.append(pattern_name)
        
        if entry_score >= 2:  # Threshold for anomaly
            anomalies.append({
                'line_number': idx + 1,
                'content': line.strip(),
                'severity': 'HIGH' if entry_score >= 3 else 'MEDIUM',
                'flags': flags,
                'risk_score': min(entry_score / len(suspicious_patterns) * 100, 100)
            })
        
        entries.append({'content': line.strip(), 'risk': entry_score})
        severity_scores.append(entry_score)
    
    # Find odd-one-out entries
    if severity_scores:
        avg_score = sum(severity_scores) / len(severity_scores)
        outliers = [i for i, score in enumerate(severity_scores) if score > avg_score * 2]
        
        for idx in outliers[:10]:  # Top 10 outliers
            if lines[idx].strip():
                anomalies.append({
                    'line_number': idx + 1,
                    'content': lines[idx].strip(),
                    'severity': 'ANOMALY',
                    'flags': ['odd_one_out'],
                    'risk_score': (severity_scores[idx] / max(severity_scores)) * 100 if max(severity_scores) > 0 else 0
                })
    
    return sorted(anomalies, key=lambda x: x['risk_score'], reverse=True)

def extract_ip_addresses(line):
    pattern = r'\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b'
    return re.findall(pattern, line)

def extract_timestamps(line):
    patterns = [
        r'\d{4}-\d{2}-\d{2}[\s\w:]*',
        r'\d{2}/\d{2}/\d{4}[\s\w:]*',
    ]
    for pattern in patterns:
        matches = re.findall(pattern, line)
        if matches:
            return matches
    return []