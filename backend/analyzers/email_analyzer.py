import email
import re
from email.parser import Parser

def analyze_emails(filepath):
    anomalies = []
    
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            msg = email.message_from_file(f)
    except:
        return [{'error': 'Could not parse email file'}]
    
    # Check sender
    sender = msg.get('From', 'Unknown')
    subject = msg.get('Subject', 'No Subject')
    
    suspicious_keywords = [
        'urgent', 'verify', 'confirm', 'click here', 'update',
        'password', 'account', 'suspended', 'validate', 'action required'
    ]
    
    risk_score = 0
    flags = []
    
    # Check subject for phishing indicators
    subject_lower = subject.lower()
    for keyword in suspicious_keywords:
        if keyword in subject_lower:
            flags.append(f'phishing_keyword_{keyword}')
            risk_score += 1
    
    # Check for spoofed sender
    if 'no-reply' not in sender.lower() and '@' in sender:
        domain = sender.split('@')[1].split('>')[0]
        if len(domain.split('.')) > 3:
            flags.append('suspicious_domain')
            risk_score += 2
    
    # Check body for suspicious links
    body = get_email_body(msg)
    links = re.findall(r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+', body)
    
    for link in links:
        if 'bit.ly' in link or 'tinyurl' in link or 'short' in link:
            flags.append('shortened_url')
            risk_score += 1
    
    if risk_score >= 2:
        anomalies.append({
            'email_from': sender,
            'subject': subject,
            'severity': 'HIGH' if risk_score >= 3 else 'MEDIUM',
            'flags': flags,
            'links_count': len(links),
            'risk_score': min(risk_score * 20, 100)
        })
    
    return anomalies

def get_email_body(msg):
    body = ""
    if msg.is_multipart():
        for part in msg.walk():
            if part.get_content_type() == "text/plain":
                body += part.get_payload(decode=True).decode('utf-8', errors='ignore')
    else:
        body = msg.get_payload(decode=True).decode('utf-8', errors='ignore')
    return body