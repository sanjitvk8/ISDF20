<<<<<<< HEAD
=======
import json
>>>>>>> 43ef7a075a582caba2310b69914abc2f396b14f7
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from utils.gemini_analyzer import analyze_with_gemini

def analyze_memory_dump(filepath):
    """
    Analyzes a memory dump file for security threats using the Gemini API.

    Args:
        filepath (str): The path to the memory dump file.

    Returns:
<<<<<<< HEAD
        list: A list of dictionaries containing the analysis results.
=======
        dict: A dictionary containing the analysis results.
>>>>>>> 43ef7a075a582caba2310b69914abc2f396b14f7
    """
    try:
        with open(filepath, 'rb') as f:
            memory_content = f.read().decode('utf-8', errors='ignore')
        
<<<<<<< HEAD
        return analyze_with_gemini(memory_content)
            
    except Exception as e:
        return [{"error": f"An error occurred: {str(e)}"}]
=======
        analysis_result = analyze_with_gemini(memory_content)
        
        if analysis_result:
            return json.loads(analysis_result)
        else:
            return {"error": "Failed to analyze memory dump with Gemini API"}
            
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}
>>>>>>> 43ef7a075a582caba2310b69914abc2f396b14f7
