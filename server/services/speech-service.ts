import { Readable } from 'stream';

interface SpeechToTextResult {
  text: string;
  confidence?: number;
}

// Azure Speech Service implementation
export async function transcribeWithAzure(audioBuffer: Buffer): Promise<SpeechToTextResult> {
  if (!process.env.AZURE_SPEECH_KEY || !process.env.AZURE_SPEECH_ENDPOINT) {
    throw new Error("Azure Speech Service not configured - missing AZURE_SPEECH_KEY or AZURE_SPEECH_ENDPOINT");
  }

  try {
    const response = await fetch(`${process.env.AZURE_SPEECH_ENDPOINT}/speechtotext/v3.1/transcriptions`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': process.env.AZURE_SPEECH_KEY,
        'Content-Type': 'audio/wav',
        'Accept': 'application/json'
      },
      body: audioBuffer
    });

    if (!response.ok) {
      throw new Error(`Azure Speech API error: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    
    return {
      text: result.DisplayText || result.RecognitionStatus === 'Success' ? result.DisplayText : '',
      confidence: result.Confidence || 0.95
    };
  } catch (error) {
    console.error('Azure Speech transcription error:', error);
    throw new Error(`Azure Speech transcription failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

// AssemblyAI implementation
export async function transcribeWithAssemblyAI(audioBuffer: Buffer): Promise<SpeechToTextResult> {
  if (!process.env.ASSEMBLYAI_API_KEY) {
    throw new Error("ASSEMBLYAI_API_KEY not configured");
  }

  try {
    // Upload audio file
    const uploadResponse = await fetch('https://api.assemblyai.com/v2/upload', {
      method: 'POST',
      headers: {
        'authorization': process.env.ASSEMBLYAI_API_KEY,
        'content-type': 'application/octet-stream'
      },
      body: audioBuffer
    });

    if (!uploadResponse.ok) {
      throw new Error(`Upload failed: ${uploadResponse.statusText}`);
    }

    const uploadData = await uploadResponse.json();
    const audioUrl = uploadData.upload_url;

    // Request transcription
    const transcriptionResponse = await fetch('https://api.assemblyai.com/v2/transcript', {
      method: 'POST',
      headers: {
        'authorization': process.env.ASSEMBLYAI_API_KEY,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        audio_url: audioUrl,
        language_detection: true,
        punctuate: true,
        format_text: true
      })
    });

    if (!transcriptionResponse.ok) {
      throw new Error(`Transcription request failed: ${transcriptionResponse.statusText}`);
    }

    const transcriptionData = await transcriptionResponse.json();
    const transcriptionId = transcriptionData.id;

    // Poll for completion
    let result = await pollTranscriptionStatus(transcriptionId);
    
    return {
      text: result.text || '',
      confidence: result.confidence
    };
  } catch (error) {
    console.error('AssemblyAI transcription error:', error);
    throw new Error(`Speech transcription failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

async function pollTranscriptionStatus(transcriptionId: string): Promise<any> {
  const maxAttempts = 60; // 5 minutes max
  let attempts = 0;

  while (attempts < maxAttempts) {
    const response = await fetch(`https://api.assemblyai.com/v2/transcript/${transcriptionId}`, {
      headers: {
        'authorization': process.env.ASSEMBLYAI_API_KEY!
      }
    });

    if (!response.ok) {
      throw new Error(`Status check failed: ${response.statusText}`);
    }

    const result = await response.json();
    
    if (result.status === 'completed') {
      return result;
    } else if (result.status === 'error') {
      throw new Error(`Transcription failed: ${result.error}`);
    }

    // Wait 5 seconds before next attempt
    await new Promise(resolve => setTimeout(resolve, 5000));
    attempts++;
  }

  throw new Error('Transcription timeout');
}

// Gladia implementation as fallback
export async function transcribeWithGladia(audioBuffer: Buffer): Promise<SpeechToTextResult> {
  if (!process.env.GLADIA_API_KEY) {
    throw new Error("GLADIA_API_KEY not configured");
  }

  try {
    const formData = new FormData();
    const audioBlob = new Blob([audioBuffer], { type: 'audio/webm' });
    formData.append('audio', audioBlob, 'recording.webm');
    formData.append('toggle_diarization', 'false');
    formData.append('language_behaviour', 'automatic single language');

    const response = await fetch('https://api.gladia.io/audio/text/audio-transcription/', {
      method: 'POST',
      headers: {
        'X-Gladia-Key': process.env.GLADIA_API_KEY
      },
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Gladia API error: ${response.statusText}`);
    }

    const result = await response.json();
    
    return {
      text: result.prediction || '',
      confidence: result.confidence
    };
  } catch (error) {
    console.error('Gladia transcription error:', error);
    throw new Error(`Speech transcription failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

// Main transcription function with fallback
export async function transcribeAudio(audioBuffer: Buffer): Promise<SpeechToTextResult> {
  try {
    // Try Azure Speech first if configured
    if (process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_ENDPOINT) {
      return await transcribeWithAzure(audioBuffer);
    }
    
    // Fall back to AssemblyAI
    return await transcribeWithAssemblyAI(audioBuffer);
  } catch (error) {
    console.log('Primary speech service failed, trying fallbacks:', error instanceof Error ? error.message : String(error));
    
    try {
      // Try AssemblyAI if Azure was primary
      if (process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_ENDPOINT) {
        return await transcribeWithAssemblyAI(audioBuffer);
      } else {
        // Fall back to Gladia if AssemblyAI was primary
        return await transcribeWithGladia(audioBuffer);
      }
    } catch (secondError) {
      console.log('Second fallback failed, trying final option:', secondError instanceof Error ? secondError.message : String(secondError));
      
      try {
        // Final fallback to Gladia
        return await transcribeWithGladia(audioBuffer);
      } catch (gladiaError) {
        console.error('All speech services failed:', gladiaError instanceof Error ? gladiaError.message : String(gladiaError));
        throw new Error('Speech recognition unavailable');
      }
    }
  }
}