import { GoogleGenerativeAI } from '@google/generative-ai';
import { CULTURAL_MAPPER_PROMPT } from '../prompts/culturalMapper.js';

/**
 * Service for interacting with Google Gemini API
 */
class GeminiService {
  constructor() {
    this.genAI = null;
    this.model = null;
  }

  /**
   * Initialize the Gemini API client (lazy initialization)
   */
  initialize() {
    if (!this.genAI) {
      const apiKey = process.env.GEMINI_API_KEY;
      
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY is not configured in environment variables');
      }
      
      this.genAI = new GoogleGenerativeAI(apiKey);
      this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
    }
  }

  /**
   * Translate a message using cultural context
   * @param {Object} params - Translation parameters
   * @param {string} params.senderRegion - Sender's cultural region
   * @param {string} params.recipientRegion - Recipient's cultural region
   * @param {string} params.relationship - Relationship type between sender and recipient
   * @param {string} params.tone - Desired tone of the message
   * @param {string} params.message - Original message to translate
   * @returns {Promise<Object>} Translated message with cultural logic and risk alerts
   */
  async translateMessage({ senderRegion, recipientRegion, relationship, tone, message }) {
    try {
      // Initialize if not already done
      this.initialize();

      // Construct the user prompt with specific details
      const userPrompt = `
Sender's Cultural Region: ${senderRegion}
Recipient's Cultural Region: ${recipientRegion}
Relationship: ${relationship}
Desired Tone: ${tone}

Original Message:
${message}

Please analyze this message and provide a culturally-adapted version for the recipient.`;

      // Generate content using Gemini
      const result = await this.model.generateContent([
        { text: CULTURAL_MAPPER_PROMPT },
        { text: userPrompt }
      ]);

      const response = result.response;
      const text = response.text();

      // Parse the JSON response from Gemini
      const parsedResponse = this.parseGeminiResponse(text);
      
      return parsedResponse;
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      throw new Error(`Failed to translate message: ${error.message}`);
    }
  }

  /**
   * Parse Gemini response and extract JSON
   * Handles cases where JSON is wrapped in markdown code blocks or has extra text
   */
  parseGeminiResponse(text) {
    try {
      // Try to parse directly first
      return JSON.parse(text);
    } catch (e) {
      // Try to extract JSON from markdown code blocks
      const jsonMatch = text.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[1]);
      }

      // Try to find JSON object in the text
      const objectMatch = text.match(/\{[\s\S]*\}/);
      if (objectMatch) {
        return JSON.parse(objectMatch[0]);
      }

      // If all parsing fails, return a structured error response
      throw new Error('Could not parse JSON from Gemini response');
    }
  }
}

// Export a singleton instance
export default new GeminiService();
