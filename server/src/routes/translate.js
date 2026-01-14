import express from 'express';
import geminiService from '../services/geminiService.js';

const router = express.Router();

/**
 * POST /api/translate
 * Translate a message using cultural context
 */
router.post('/translate', async (req, res) => {
  try {
    // Extract and validate request body
    const { senderRegion, recipientRegion, relationship, tone, message } = req.body;

    // Validate required fields
    if (!senderRegion || !recipientRegion || !relationship || !tone || !message) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['senderRegion', 'recipientRegion', 'relationship', 'tone', 'message']
      });
    }

    // Validate message length (optional but recommended)
    if (message.trim().length === 0) {
      return res.status(400).json({
        error: 'Message cannot be empty'
      });
    }

    if (message.length > 5000) {
      return res.status(400).json({
        error: 'Message is too long (maximum 5000 characters)'
      });
    }

    // Call Gemini service to translate the message
    const result = await geminiService.translateMessage({
      senderRegion,
      recipientRegion,
      relationship,
      tone,
      message
    });

    // Return the translated message
    res.json(result);
  } catch (error) {
    console.error('Error in /api/translate:', error);
    
    // Return appropriate error response
    if (error.message.includes('GEMINI_API_KEY')) {
      return res.status(500).json({
        error: 'Server configuration error',
        message: 'API key not configured'
      });
    }

    res.status(500).json({
      error: 'Failed to translate message',
      message: error.message
    });
  }
});

export default router;
