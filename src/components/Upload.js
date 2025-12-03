import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Upload.css';

function Upload({ addReport }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (!selectedFile.type.startsWith('image/')) {
        setError('Please upload an image file');
        return;
      }
      setFile(selectedFile);
      setError(null);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select an image file');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log('=== DEBUG: Starting upload process ===');
      console.log('File info:', {
        name: file.name,
        type: file.type,
        size: file.size
      });

      // Check API key
      const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
      console.log('API Key present:', apiKey ? `Yes (${apiKey.substring(0, 10)}...)` : 'NO - MISSING!');
      
      if (!apiKey) {
        throw new Error('API key is missing. Please check your .env file.');
      }

      // Convert image to base64
      console.log('Converting image to base64...');
      const base64Image = await fileToBase64(file);
      const base64Data = base64Image.split(',')[1];
      console.log('Base64 conversion complete. Data length:', base64Data.length);
      
      // Prepare request payload
      const requestPayload = {
        contents: [{
          parts: [
            {
              text: "Analyze this candlestick chart image and provide a BRIEF trading analysis. Format your response EXACTLY as follows:\n\n**RECOMMENDATION:** [BUY or SELL]\n\n**Support/Resistance:**\n[Brief support and resistance levels]\n\n**Summary:**\n[Brief summary of the analysis]\n\nUse **bold** for section headers and important terms. Keep it concise and professional."
            },
            {
              inline_data: {
                mime_type: file.type,
                data: base64Data
              }
            }
          ]
        }]
      };

      console.log('Request payload structure:', {
        contentsCount: requestPayload.contents.length,
        partsCount: requestPayload.contents[0].parts.length,
        hasText: !!requestPayload.contents[0].parts[0].text,
        hasImageData: !!requestPayload.contents[0].parts[1].inline_data,
        imageMimeType: requestPayload.contents[0].parts[1].inline_data.mime_type,
        imageDataLength: requestPayload.contents[0].parts[1].inline_data.data.length
      });

      // Use correct Gemini endpoint format
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`;
      console.log('API URL:', apiUrl);
      
      // Call Gemini API - using x-goog-api-key header
      console.log('Sending request to Gemini API...');
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify(requestPayload)
      });

      console.log('Response received:', {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok,
        headers: Object.fromEntries(response.headers.entries())
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error('API Error Response:', errorData);
        let errorMessage = `API Error (${response.status}): ${response.statusText}`;
        
        try {
          const errorJson = JSON.parse(errorData);
          console.error('Parsed error JSON:', errorJson);
          if (errorJson.error) {
            errorMessage = `API Error: ${errorJson.error.message || JSON.stringify(errorJson.error)}`;
          }
        } catch (e) {
          console.error('Could not parse error response as JSON');
        }
        
        throw new Error(errorMessage);
      }

      console.log('Parsing response JSON...');
      const data = await response.json();
      console.log('Response data structure:', {
        hasCandidates: !!data.candidates,
        candidatesLength: data.candidates?.length,
        firstCandidate: data.candidates?.[0] ? {
          hasContent: !!data.candidates[0].content,
          hasParts: !!data.candidates[0].content?.parts,
          partsLength: data.candidates[0].content?.parts?.length
        } : null
      });
      console.log('Full response data:', JSON.stringify(data, null, 2));

      if (!data.candidates || !data.candidates[0] || !data.candidates[0].content || !data.candidates[0].content.parts || !data.candidates[0].content.parts[0]) {
        throw new Error('Invalid response structure from API');
      }

      const analysisText = data.candidates[0].content.parts[0].text;
      console.log('Analysis text length:', analysisText.length);
      console.log('Analysis preview:', analysisText.substring(0, 100) + '...');

      // Add report and navigate to view
      const reportId = addReport({
        image: preview,
        analysis: analysisText,
        fileName: file.name
      });

      console.log('Report created with ID:', reportId);
      console.log('=== DEBUG: Upload process completed successfully ===');
      navigate(`/report/${reportId}`);
    } catch (err) {
      console.error('=== DEBUG: Error occurred ===');
      console.error('Error type:', err.constructor.name);
      console.error('Error message:', err.message);
      console.error('Error stack:', err.stack);
      console.error('Full error object:', err);
      
      setError(err.message || 'Failed to analyze image. Please try again. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  };

  return (
    <div className="upload-container">
      <div className="upload-card">
        <h2>Upload Candlestick Chart</h2>
        <p className="upload-description">
          Select an image of a candlestick chart to analyze
        </p>

        <div className="upload-area">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            id="file-input"
            className="file-input"
          />
          <label htmlFor="file-input" className="file-label">
            {preview ? (
              <img src={preview} alt="Preview" className="preview-image" />
            ) : (
              <div className="upload-placeholder">
                <div className="upload-icon">📁</div>
                <p>Click to select or drag and drop</p>
                <span>PNG, JPG, GIF up to 10MB</span>
              </div>
            )}
          </label>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="upload-btn"
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Analyzing...
            </>
          ) : (
            'Analyze Image'
          )}
        </button>
      </div>
    </div>
  );
}

export default Upload;

