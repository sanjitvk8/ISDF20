import os
import json

def generate_test_files():
    """Generate realistic test files for demo"""
    
    # Create test_files folder if it doesn't exist
    os.makedirs('test_files', exist_ok=True)
    
    # 1. Malicious Log File
    malicious_log = """2024-01-15 02:34:12 INFO Server started on 192.168.1.50
2024-01-15 02:35:00 INFO Normal user login from 192.168.1.101
2024-01-15 03:45:22 CRITICAL Failed login attempt from 10.0.0.100
2024-01-15 03:46:00 CRITICAL Failed login attempt from 10.0.0.100
2024-01-15 03:47:15 ERROR Suspicious process detected: cmd.exe spawned from PowerShell
2024-01-15 03:48:30 CRITICAL SUDO command executed: sudo su - root
2024-01-15 03:49:45 WARNING File access: /etc/passwd read by unknown process
2024-01-15 03:50:00 WARNING Unusual network connection to 172.16.0.1:443
2024-01-15 04:00:01 ERROR SQL injection attempt detected: DROP TABLE users; --
2024-01-15 04:01:12 CRITICAL Port scan detected from 192.168.1.100
2024-01-15 04:15:00 INFO Normal operations resumed
"""
    
    with open('test_files/malicious.log', 'w') as f:
        f.write(malicious_log)
    print("✅ Created: test_files/malicious.log")
    
    # 2. Clean Log File
    clean_log = """2024-01-15 06:00:00 INFO Server started
2024-01-15 06:05:00 INFO User logged in: john@example.com
2024-01-15 06:10:00 INFO Database backup completed
2024-01-15 06:15:00 INFO Routine maintenance started
2024-01-15 06:20:00 INFO Routine maintenance completed
2024-01-15 06:25:00 INFO All systems operational
2024-01-15 06:30:00 INFO Scheduled backup completed successfully
"""
    
    with open('test_files/clean.log', 'w') as f:
        f.write(clean_log)
    print("✅ Created: test_files/clean.log")
    
    # 3. CSV Access Log
    csv_log = """timestamp,user_id,action,resource,status,client_ip
2024-01-15T02:34:12Z,user123,login,/api/auth,success,192.168.1.101
2024-01-15T03:45:22Z,unknown,login,/api/auth,failed,10.0.0.100
2024-01-15T03:46:00Z,unknown,login,/api/auth,failed,10.0.0.100
2024-01-15T03:47:15Z,admin,read,/etc/passwd,success,10.0.0.100
2024-01-15T03:48:30Z,admin,execute,sudo_command,success,10.0.0.100
2024-01-15T04:00:01Z,compromised_user,download,/data/financials.xlsx,success,203.0.113.45
2024-01-15T04:00:15Z,compromised_user,download,/data/employees.csv,success,203.0.113.45
2024-01-15T04:00:30Z,compromised_user,download,/data/contracts.pdf,success,203.0.113.45
"""
    
    with open('test_files/access.csv', 'w') as f:
        f.write(csv_log)
    print("✅ Created: test_files/access.csv")
    
    # 4. Phishing Email
    email_content = """From: "Bank Support" <noreply@bank-securlty.com>
To: victim@example.com
Subject: URGENT: Verify Your Account Now!
Date: Mon, 15 Jan 2024 10:00:00 +0000

Dear Valued Customer,

Your account has been locked for security reasons. Click below to verify immediately:

VERIFY ACCOUNT NOW: http://bit.ly/verify-bank-account

This is urgent - do not ignore!

Banking Security Team
"""
    
    with open('test_files/phishing.eml', 'w') as f:
        f.write(email_content)
    print("✅ Created: test_files/phishing.eml")
    
    # 5. JSON Cloud Logs
    cloud_logs = {
        "logs": [
            {
                "timestamp": "2024-01-15T02:34:12Z",
                "severity": "INFO",
                "message": "Instance launched",
                "user": "admin@company.com"
            },
            {
                "timestamp": "2024-01-15T03:45:22Z",
                "severity": "CRITICAL",
                "message": "Unauthorized API access attempt",
                "user": "unknown",
                "source_ip": "203.0.113.45"
            },
            {
                "timestamp": "2024-01-15T03:46:00Z",
                "severity": "CRITICAL",
                "message": "Privilege escalation detected",
                "user": "compromised_account",
                "action": "IAM policy modified"
            }
        ]
    }
    
    with open('test_files/cloud.json', 'w') as f:
        json.dump(cloud_logs, f, indent=2)
    print("✅ Created: test_files/cloud.json")
    
    print("\n" + "="*60)
    print("All test files generated successfully!")
    print("="*60)
    print("\nTest files created in 'test_files/' folder:")
    print("  1. malicious.log - Contains multiple red flags")
    print("  2. clean.log - Normal operations for comparison")
    print("  3. access.csv - User access logs with suspicious activity")
    print("  4. phishing.eml - Phishing email example")
    print("  5. cloud.json - Cloud API access logs")
    print("\nNow you can upload these to the web app!")

if __name__ == '__main__':
    generate_test_files()