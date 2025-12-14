import type { AIModel } from "@shared/schema";
import { azureSpeechService } from "./azure-speech";
import crypto from 'crypto';

// Import the individual AI response functions from ai-models
async function generateOpenAIResponse(prompt: string, systemPrompt: string): Promise<string> {
  const { generateAIResponse } = await import("./ai-models");
  return generateAIResponse("openai", prompt, false, [], 0);
}

async function generateAnthropicResponse(prompt: string, systemPrompt: string): Promise<string> {
  const { generateAIResponse } = await import("./ai-models");
  return generateAIResponse("anthropic", prompt, false, [], 0);
}

async function generateDeepSeekResponse(prompt: string, systemPrompt: string): Promise<string> {
  const { generateAIResponse } = await import("./ai-models");
  return generateAIResponse("deepseek", prompt, false, [], 0);
}

async function generatePerplexityResponse(prompt: string, systemPrompt: string): Promise<string> {
  const { generateAIResponse } = await import("./ai-models");
  return generateAIResponse("perplexity", prompt, false, [], 0);
}

async function generateGrokResponse(prompt: string, systemPrompt: string): Promise<string> {
  const { generateAIResponse } = await import("./ai-models");
  return generateAIResponse("grok", prompt, false, [], 0);
}

interface PodcastGenerationOptions {
  sourceText: string;
  model: AIModel;
  isDefaultMode: boolean;
  customInstructions?: string;
  voice?: string;
}

interface PodcastResult {
  script: string;
  audioUrl?: string;
  previewScript?: string;
  previewAudioUrl?: string;
}

const DEFAULT_PODCAST_PROMPT = `You are creating a podcast-style summary that follows this exact structure:

🎙️ **PODCAST STRUCTURE (MANDATORY):**

1. **SUMMARY** (2-3 minutes): Begin with "Welcome to today's philosophical exploration. Today we're examining..." Provide a clear, engaging overview of the text's main arguments and themes.

2. **ANALYSIS** (3-4 minutes): Dive deeper into the philosophical methodology, logical structure, and theoretical framework. Explain how the author builds their case.

3. **POSSIBLE OBJECTIONS AND COUNTER-OBJECTIONS** (2-3 minutes): Present the strongest criticisms this work might face, followed by how the author would likely respond.

4. **STRENGTHS** (1-2 minutes): Highlight what makes this text valuable, innovative, or particularly compelling.

5. **POSSIBLE CHALLENGES TO READER** (1-2 minutes): Explain what readers might find difficult or confusing, and why these concepts are worth wrestling with.

6. **REPRESENTATIVE QUOTATIONS** (2-3 minutes): Read aloud 5 high-quality, representative passages that capture the essence of the work. Introduce each with: "Here's a key passage that illustrates this point..."

**CRITICAL REQUIREMENTS:**
- Write for AUDIO delivery - use conversational, spoken language
- Include natural transitions between sections
- Total length: 12-15 minutes of spoken content
- Write as if you're an engaging, knowledgeable podcast host
- Use phrases like "Now let's turn to...", "What's particularly fascinating here...", "This brings us to..."
- NO markdown formatting - pure spoken text only`;

const CUSTOM_PODCAST_PROMPT = `You are creating a podcast-style summary with custom instructions. Follow the user's specific requirements while maintaining these core elements:

**REQUIRED ELEMENTS (adapt to user's style):**
1. Summary of the text's main points
2. Analysis of strengths and weaknesses  
3. What readers might gain from the text
4. What they might find challenging
5. 5 representative quotations read aloud clearly

**ADAPTATION INSTRUCTIONS:**
- Follow the user's specified tone, style, or format exactly
- Maintain the core informational value while adapting presentation
- Keep it suitable for audio delivery
- Total length: 12-15 minutes of spoken content
- NO markdown formatting - pure spoken text only

**USER'S CUSTOM INSTRUCTIONS:**`;

export class PodcastGenerator {
  async generatePodcast(options: PodcastGenerationOptions): Promise<PodcastResult> {
    try {
      // Truncate source text to 2000-5000 words for processing
      const truncatedText = this.truncateText(options.sourceText, 5000);
      
      // Generate the podcast script
      const script = await this.generateScript(
        truncatedText,
        options.model,
        options.isDefaultMode,
        options.customInstructions
      );

      // For registered users, generate full audio
      let audioUrl: string | undefined;
      try {
        const audioResult = await azureSpeechService.synthesizeSpeech(script, options.voice);
        const filename = `podcast-${crypto.randomUUID()}.mp3`;
        audioUrl = azureSpeechService.saveAudioFile(audioResult.audioBuffer, filename);
      } catch (audioError) {
        console.error('Audio generation failed:', audioError);
        // Continue without audio - script is still valuable
      }

      // Generate preview for unregistered users
      const previewScript = this.generatePreviewScript(script);
      let previewAudioUrl: string | undefined;
      try {
        const previewAudioResult = await azureSpeechService.synthesizePodcastPreview(script, options.voice);
        const previewFilename = `podcast-preview-${crypto.randomUUID()}.mp3`;
        previewAudioUrl = azureSpeechService.saveAudioFile(previewAudioResult.audioBuffer, previewFilename);
      } catch (previewAudioError) {
        console.error('Preview audio generation failed:', previewAudioError);
      }

      return {
        script,
        audioUrl,
        previewScript,
        previewAudioUrl
      };
    } catch (error) {
      console.error('Podcast generation error:', error);
      throw new Error(`Failed to generate podcast: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  private async generateScript(
    sourceText: string,
    model: AIModel,
    isDefaultMode: boolean,
    customInstructions?: string
  ): Promise<string> {
    const systemPrompt = isDefaultMode ? DEFAULT_PODCAST_PROMPT : `${CUSTOM_PODCAST_PROMPT}\n\n${customInstructions}`;
    
    const prompt = `SOURCE TEXT TO ANALYZE:
${sourceText}

Please create a comprehensive podcast-style summary following the structure provided. Remember this is for audio delivery - write as you would speak, with natural flow and engaging presentation.`;

    let result: string;
    switch (model) {
      case "openai":
        result = await generateOpenAIResponse(prompt, systemPrompt);
        break;
      case "anthropic":
        result = await generateAnthropicResponse(prompt, systemPrompt);
        break;
      case "perplexity":
        result = await generatePerplexityResponse(prompt, systemPrompt);
        break;
      case "deepseek":
        result = await generateDeepSeekResponse(prompt, systemPrompt);
        break;
      case "grok":
        result = await generateGrokResponse(prompt, systemPrompt);
        break;
      default:
        result = await generateDeepSeekResponse(prompt, systemPrompt);
        break;
    }

    return this.cleanScriptText(result);
  }

  private truncateText(text: string, maxWords: number): string {
    const words = text.split(/\s+/);
    if (words.length <= maxWords) {
      return text;
    }
    return words.slice(0, maxWords).join(' ') + '\n\n[Content truncated for podcast generation]';
  }

  private generatePreviewScript(fullScript: string): string {
    const words = fullScript.split(' ');
    const previewWords = words.slice(0, 100); // First 100 words
    return previewWords.join(' ') + '...\n\n[Preview only - Register to access full podcast]';
  }

  private cleanScriptText(text: string): string {
    return text
      // Remove markdown formatting
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1')
      .replace(/_([^_]+)_/g, '$1')
      // Remove markdown headers
      .replace(/^#{1,6}\s+/gm, '')
      // Remove markdown lists
      .replace(/^[\s]*[-*+]\s+/gm, '')
      .replace(/^[\s]*\d+\.\s+/gm, '')
      // Remove code blocks and inline code
      .replace(/```[\s\S]*?```/g, '')
      .replace(/`([^`]+)`/g, '$1')
      // Clean up formatting for speech
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]+/g, ' ')
      .trim();
  }
}

export const podcastGenerator = new PodcastGenerator();