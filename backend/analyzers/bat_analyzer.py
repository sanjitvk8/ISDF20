import json
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from utils.gemini_analyzer import analyze_with_gemini

def analyze_bat_file(filepath):
    """
    Analyzes a .bat file for security threats using the Gemini API.

    Args:
        filepath (str): The path to the .bat file.

    Returns:
        dict: A dictionary containing the analysis results.
    """
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            bat_content = f.read()
        
        analysis_result = analyze_with_gemini(bat_content)
        
        if analysis_result:
            return json.loads(analysis_result)
        else:
            return {"error": "Failed to analyze .bat file with Gemini API"}
            
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}
