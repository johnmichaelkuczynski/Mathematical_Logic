import fs from 'fs';
import path from 'path';

interface AzureSpeechConfig {
  key: string;
  region: string;
  endpoint: string;
}

interface SpeechSynthesisResult {
  audioBuffer: Buffer;
  contentType: string;
}

export class AzureSpeechService {
  private config: AzureSpeechConfig;

  constructor() {
    if (!process.env.AZURE_SPEECH_KEY || !process.env.AZURE_SPEECH_ENDPOINT) {
      throw new Error('Azure Speech Service not configured - missing AZURE_SPEECH_KEY or AZURE_SPEECH_ENDPOINT');
    }

    // Extract region from endpoint (e.g., https://eastus.tts.speech.microsoft.com/ -> eastus)
    const endpointMatch = process.env.AZURE_SPEECH_ENDPOINT.match(/https:\/\/([^.]+)\.tts\.speech\.microsoft\.com/);
    const region = endpointMatch ? endpointMatch[1] : 'eastus';

    // Ensure the endpoint has the correct format for TTS API
    let endpoint = process.env.AZURE_SPEECH_ENDPOINT;
    if (!endpoint.includes('tts.speech.microsoft.com')) {
      // If endpoint doesn't include TTS path, construct it
      endpoint = `https://${region}.tts.speech.microsoft.com/`;
    }
    if (!endpoint.endsWith('/')) {
      endpoint += '/';
    }

    this.config = {
      key: process.env.AZURE_SPEECH_KEY,
      region: region,
      endpoint: endpoint
    };
  }

  async synthesizeSpeech(text: string, voice: string = 'en-US-JennyNeural'): Promise<SpeechSynthesisResult> {
    try {
      // Create SSML from text
      const ssml = this.createSSML(text, voice);

      const response = await fetch(`${this.config.endpoint}cognitiveservices/v1`, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': this.config.key,
          'Content-Type': 'application/ssml+xml',
          'X-Microsoft-OutputFormat': 'audio-16khz-128kbitrate-mono-mp3',
          'User-Agent': 'NewMathematicalLogic-PodcastApp'
        },
        body: ssml
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Azure Speech API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const audioBuffer = Buffer.from(await response.arrayBuffer());
      
      return {
        audioBuffer,
        contentType: 'audio/mpeg'
      };
    } catch (error) {
      console.error('Azure Speech synthesis error:', error);
      throw new Error(`Failed to synthesize speech: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  async synthesizePodcastPreview(text: string, voice: string = 'en-US-JennyNeural'): Promise<SpeechSynthesisResult> {
    // Create a 30-second preview by truncating text
    const words = text.split(' ');
    const previewWords = words.slice(0, Math.min(50, words.length)); // Approximately 30 seconds of speech
    const previewText = previewWords.join(' ') + '...';
    
    return this.synthesizeSpeech(previewText, voice);
  }

  private createSSML(text: string, voice: string): string {
    // Escape XML special characters
    const escapedText = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');

    return `<?xml version="1.0" encoding="UTF-8"?>
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <voice name="${voice}">
    <prosody rate="0.9" pitch="+0%">
      ${escapedText}
    </prosody>
  </voice>
</speak>`;
  }

  saveAudioFile(audioBuffer: Buffer, filename: string): string {
    try {
      // Ensure audio directory exists
      const audioDir = path.join(process.cwd(), 'dist', 'public', 'audio');
      if (!fs.existsSync(audioDir)) {
        fs.mkdirSync(audioDir, { recursive: true });
      }

      // Save the audio file
      const filePath = path.join(audioDir, filename);
      fs.writeFileSync(filePath, audioBuffer);

      // Return the public URL
      return `/audio/${filename}`;
    } catch (error) {
      console.error('Error saving audio file:', error);
      throw new Error('Failed to save audio file');
    }
  }

  getAvailableVoices(): Array<{ name: string; displayName: string; gender: string }> {
    return [
      { name: 'en-US-JennyNeural', displayName: 'Jenny (Female)', gender: 'female' },
      { name: 'en-US-DavisNeural', displayName: 'Davis (Male)', gender: 'male' },
      { name: 'en-US-AriaNeural', displayName: 'Aria (Female)', gender: 'female' },
      { name: 'en-US-GuyNeural', displayName: 'Guy (Male)', gender: 'male' },
      { name: 'en-US-JaneNeural', displayName: 'Jane (Female)', gender: 'female' },
      { name: 'en-US-JasonNeural', displayName: 'Jason (Male)', gender: 'male' }
    ];
  }
}

export const azureSpeechService = new AzureSpeechService();