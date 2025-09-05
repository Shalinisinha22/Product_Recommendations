import { GoogleGenerativeAI } from '@google/generative-ai';
import { API_CONFIG } from '../config/apiConfig';

// Initialize the Gemini AI client
const genAI = new GoogleGenerativeAI(API_CONFIG.GEMINI_API_KEY);

export const getRecommendations = async (userQuery, productCatalog) => {
  try {
    // Get the generative model
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    // Create a detailed prompt for the AI
    const prompt = createRecommendationPrompt(userQuery, productCatalog);

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse the AI response
    return parseAIResponse(text, productCatalog);
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to get AI recommendations');
  }
};

const createRecommendationPrompt = (userQuery, productCatalog) => {
  return `
You are an expert product recommendation AI. Analyze the user's query and recommend the best products from the given catalog.

User Query: "${userQuery}"

Product Catalog:
${JSON.stringify(productCatalog, null, 2)}

Please provide your recommendations in the following JSON format:
{
  "recommendations": [
    {
      "productId": [product_id],
      "reasoning": "[Detailed explanation of why this product matches the user's needs, highlighting specific features and specifications that align with their requirements]"
    }
  ]
}

Guidelines:
1. Analyze the user's specific needs, preferences, and use cases
2. Consider factors like budget, performance requirements, portability, battery life, etc.
3. Rank products from best match to least match
4. Provide detailed reasoning for each recommendation
5. Focus on the top 3-5 most relevant products
6. Be specific about how each product's features address the user's needs
7. Consider the user's implied priorities (e.g., if they mention "travel", prioritize lightweight and battery life)

Return only the JSON response, no additional text.
`;
};

const parseAIResponse = (aiResponse, productCatalog) => {
  try {
    // Clean the response to extract JSON
    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No valid JSON found in AI response');
    }

    const parsedResponse = JSON.parse(jsonMatch[0]);
    
    if (!parsedResponse.recommendations || !Array.isArray(parsedResponse.recommendations)) {
      throw new Error('Invalid response format from AI');
    }

    // Map the recommendations to actual product objects
    const recommendations = parsedResponse.recommendations
      .map(rec => {
        const product = productCatalog.find(p => p.id === rec.productId);
        if (!product) {
          console.warn(`Product with ID ${rec.productId} not found in catalog`);
          return null;
        }
        return {
          product,
          reasoning: rec.reasoning || 'No reasoning provided'
        };
      })
      .filter(rec => rec !== null);

    return recommendations;
  } catch (error) {
    console.error('Error parsing AI response:', error);
    // Fallback: return a simple recommendation based on keyword matching
    return getFallbackRecommendations(userQuery, productCatalog);
  }
};

// Fallback recommendation system when AI fails
const getFallbackRecommendations = (userQuery, productCatalog) => {
  const query = userQuery.toLowerCase();
  const scoredProducts = productCatalog.map(product => {
    let score = 0;
    
    // Score based on keyword matching
    const keywords = {
      'lightweight': ['light', 'lightweight', 'portable', 'travel'],
      'battery': ['battery', 'long battery', 'battery life'],
      'performance': ['fast', 'performance', 'powerful', 'speed'],
      'gaming': ['gaming', 'game', 'graphics'],
      'business': ['business', 'professional', 'work'],
      'budget': ['cheap', 'affordable', 'budget', 'inexpensive']
    };

    // Check product features and specifications
    const productText = `${product.name} ${product.description} ${product.features.join(' ')} ${JSON.stringify(product.specifications)}`.toLowerCase();

    Object.entries(keywords).forEach(([category, words]) => {
      if (words.some(word => query.includes(word))) {
        if (productText.includes(category) || words.some(word => productText.includes(word))) {
          score += 10;
        }
      }
    });

    // Specific scoring logic
    if (query.includes('lightweight') || query.includes('travel')) {
      if (product.specifications.weight && parseFloat(product.specifications.weight) < 3.0) {
        score += 15;
      }
    }

    if (query.includes('battery')) {
      if (product.specifications.batteryLife && parseInt(product.specifications.batteryLife) > 12) {
        score += 15;
      }
    }

    if (query.includes('gaming')) {
      if (product.features.some(f => f.toLowerCase().includes('gaming'))) {
        score += 20;
      }
    }

    return { product, score };
  });

  // Sort by score and return top 3
  return scoredProducts
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(item => ({
      product: item.product,
      reasoning: `This product scored ${item.score} points based on your requirements. It matches several of your specified criteria.`
    }));
};

// Helper function to validate API key
export const validateAPIKey = (apiKey) => {
  if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
    return false;
  }
  return apiKey.length > 20; // Basic validation
};

// Function to update API key
export const updateAPIKey = (newApiKey) => {
  if (validateAPIKey(newApiKey)) {
    // In a real app, you'd store this securely
    // For now, we'll update the global instance
    const newGenAI = new GoogleGenerativeAI(newApiKey);
    return newGenAI;
  }
  throw new Error('Invalid API key');
};
