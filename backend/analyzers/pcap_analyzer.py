from scapy.all import rdpcap, IP, TCP, UDP, DNS
from collections import Counter

def analyze_pcap(filepath):
    anomalies = []
    
    try:
        packets = rdpcap(filepath)
    except Exception as e:
        return [{'error': f'Could not read PCAP: {str(e)}'}]
    
    ip_counts = Counter()
    port_counts = Counter()
    suspicious_ports = {20, 21, 23, 445, 139, 135, 3389, 3306}
    
    for i, packet in enumerate(packets):
        flags = []
        risk_score = 0
        
        if IP in packet:
            src_ip = packet[IP].src
            dst_ip = packet[IP].dst
            ip_counts[src_ip] += 1
            ip_counts[dst_ip] += 1
            
            # Check for private IPs communicating with public IPs
            if is_private_ip(src_ip) and not is_private_ip(dst_ip):
                flags.append('external_communication')
                risk_score += 1
        
        if TCP in packet:
            port = packet[TCP].dport
            port_counts[port] += 1
            
            if port in suspicious_ports:
                flags.append(f'suspicious_port_{port}')
                risk_score += 2
        
        if UDP in packet and packet[UDP].dport in [53, 5353]:  # DNS
            if DNS in packet:
                if packet[DNS].ancount > 10:
                    flags.append('dns_exfiltration')
                    risk_score += 3
        
        if risk_score >= 2:
            anomalies.append({
                'packet_number': i + 1,
                'source': packet[IP].src if IP in packet else 'N/A',
                'destination': packet[IP].dst if IP in packet else 'N/A',
                'severity': 'HIGH' if risk_score >= 3 else 'MEDIUM',
                'flags': flags,
                'risk_score': min(risk_score * 20, 100)
            })
    
    # Identify odd IPs (potential C2 servers)
    if ip_counts:
        avg_count = sum(ip_counts.values()) / len(ip_counts)
        suspicious_ips = [ip for ip, count in ip_counts.items() if count < avg_count * 0.5]
        
        for ip in suspicious_ips[:5]:
            anomalies.append({
                'packet_number': 'N/A',
                'source': ip,
                'destination': 'N/A',
                'severity': 'ANOMALY',
                'flags': ['rare_ip_address'],
                'risk_score': 60
            })
    
    return sorted(anomalies, key=lambda x: x['risk_score'], reverse=True)

def is_private_ip(ip):
    parts = [int(x) for x in ip.split('.')]
    return (
        parts[0] == 10 or
        (parts[0] == 172 and 16 <= parts[1] <= 31) or
        (parts[0] == 192 and parts[1] == 168)
    )