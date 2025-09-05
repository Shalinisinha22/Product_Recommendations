import { GoogleGenerativeAI } from '@google/generative-ai';
import { API_CONFIG } from '../config/apiConfig';

// Initialize the Gemini AI client
const genAI = new GoogleGenerativeAI(API_CONFIG.GEMINI_API_KEY);

export const getRecommendations = async (userQuery, productCatalog) => {
  try {
    console.log('Getting recommendations for query:', userQuery);
    console.log('Product catalog size:', productCatalog.length);
    
    // Get the generative model
    const model = genAI.getGenerativeModel({ model: API_CONFIG.GEMINI_MODEL });

    // Create a detailed prompt for the AI
    const prompt = createRecommendationPrompt(userQuery, productCatalog);

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log('AI Response:', text);

    // Parse the AI response
    return parseAIResponse(text, productCatalog, userQuery);
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    console.log('Falling back to keyword-based recommendations');
    // Use fallback system instead of throwing error
    return getFallbackRecommendations(userQuery, productCatalog);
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
      "brand": "[brand_name]",
      "product_name": "[product_name]",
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

const parseAIResponse = (aiResponse, productCatalog, userQuery) => {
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
        const product = productCatalog.find(p => 
          p.brand === rec.brand && p.product_name === rec.product_name
        );
        if (!product) {
          console.warn(`Product with brand "${rec.brand}" and name "${rec.product_name}" not found in catalog`);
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
    
    // Score based on keyword matching for health and wellness products
    const keywords = {
      'hair': ['hair', 'scalp', 'growth', 'therapy'],
      'massage': ['massage', 'relaxation', 'stress', 'tension'],
      'pain': ['pain', 'relief', 'therapy', 'comfort'],
      'health': ['health', 'wellness', 'monitor', 'tracking'],
      'portable': ['portable', 'travel', 'compact', 'mobile'],
      'budget': ['cheap', 'affordable', 'budget', 'inexpensive']
    };

    // Check product text for keyword matches
    const productText = `${product.brand} ${product.product_name} ${product.description} ${product.category}`.toLowerCase();

    Object.entries(keywords).forEach(([category, words]) => {
      if (words.some(word => query.includes(word))) {
        if (productText.includes(category) || words.some(word => productText.includes(word))) {
          score += 10;
        }
      }
    });

    // Direct keyword matching in product text
    if (productText.includes(query)) {
      score += 20;
    }

    // Category matching
    if (query.includes('hair') && product.category.toLowerCase().includes('wellness')) {
      score += 15;
    }

    if (query.includes('massage') && productText.includes('massage')) {
      score += 15;
    }

    if (query.includes('pain') && productText.includes('pain')) {
      score += 15;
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
