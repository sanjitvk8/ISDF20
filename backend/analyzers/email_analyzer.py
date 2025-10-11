import json
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from utils.gemini_analyzer import analyze_with_gemini

def analyze_emails(filepath):
    """
    Analyzes an email file for security threats using the Gemini API.

    Args:
        filepath (str): The path to the email file.

    Returns:
        dict: A dictionary containing the analysis results.
    """
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            email_content = f.read()
        
        analysis_result = analyze_with_gemini(email_content)
        
        if analysis_result:
            # The result from Gemini is a string, so we parse it as JSON
            return json.loads(analysis_result)
        else:
            return {"error": "Failed to analyze email with Gemini API"}
            
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}
