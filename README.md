# AI Product Recommendation App

A React Native application that uses Google's Gemini AI to provide personalized product recommendations based on natural language queries.

## Features

- 🤖 **AI-Powered Recommendations**: Uses Google's Gemini AI to understand natural language queries and recommend products
- 📱 **Modern UI/UX**: Beautiful, intuitive interface with gradient backgrounds and smooth animations
- 🔍 **Smart Search**: Input natural language queries like "I need a lightweight laptop for travel with long battery life"
- 📊 **Detailed Product Info**: View comprehensive product specifications, features, and AI reasoning
- 🎯 **Ranked Results**: Products are ranked by relevance with detailed explanations
- ⚡ **Fallback System**: Intelligent fallback recommendations when AI is unavailable

## Screenshots

The app features a modern gradient design with:
- Clean input interface for natural language queries
- Product cards with rankings, specifications, and AI reasoning
- Expandable reasoning sections explaining why each product was recommended
- Loading states and error handling

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ProductRecommendationApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get your Gemini API Key**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy the generated key

4. **Configure the API Key**
   - Open `services/aiService.js`
   - Replace `'YOUR_GEMINI_API_KEY_HERE'` with your actual API key
   - Or update the key in `config/apiConfig.js`

5. **Run the application**
   ```bash
   # For iOS (requires macOS)
   npm run ios
   
   # For Android
   npm run android
   
   # For Web
   npm run web
   ```

## Usage

1. **Launch the app** and you'll see the main interface
2. **Enter your query** in natural language, for example:
   - "I need a lightweight laptop for travel with long battery life"
   - "Looking for a gaming laptop under $1500"
   - "Best business laptop for video conferencing"
   - "Affordable laptop for students"
3. **Tap "Find Products"** to get AI-powered recommendations
4. **Review the results** with detailed reasoning for each recommendation
5. **Tap "Why this recommendation?"** to see the AI's detailed analysis

## Architecture

### Components Structure
```
src/
├── components/
│   ├── Header.js              # App header with title and icon
│   ├── QueryInput.js          # Natural language input component
│   ├── ProductRecommendations.js # Results display container
│   └── ProductCard.js         # Individual product recommendation card
├── services/
│   └── aiService.js           # Gemini AI integration service
├── data/
│   └── productCatalog.js      # Product database
├── config/
│   └── apiConfig.js           # API configuration
└── App.js                     # Main application component
```

### Key Features

#### AI Integration
- Uses Google's Gemini Pro model for natural language understanding
- Constructs detailed prompts with product catalog data
- Parses AI responses and maps to product objects
- Includes fallback recommendation system

#### State Management
- React hooks for managing application state
- Loading states for better UX
- Error handling with user-friendly messages
- Query history and clearing functionality

#### UI/UX Design
- Modern gradient backgrounds
- Card-based product display
- Expandable reasoning sections
- Responsive design for different screen sizes
- Loading indicators and error states

## Product Catalog

The app includes a comprehensive catalog of laptops with detailed specifications:
- **10 different laptop models** from various brands
- **Detailed specifications** including weight, battery life, screen size, processor, memory, storage
- **Feature lists** highlighting key selling points
- **Price information** for budget consideration

## API Integration

### Gemini AI Service
The app integrates with Google's Gemini AI through the `@google/generative-ai` package:

```javascript
// Example usage
const recommendations = await getRecommendations(
  "I need a lightweight laptop for travel",
  PRODUCT_CATALOG
);
```

### Fallback System
When the AI service is unavailable, the app uses an intelligent fallback system that:
- Analyzes user queries for keywords
- Scores products based on relevance
- Provides basic recommendations with scoring explanations

## Customization

### Adding New Products
Edit `data/productCatalog.js` to add new products:

```javascript
{
  id: 11,
  name: "New Laptop Model",
  category: "Laptop",
  price: 999,
  brand: "Brand Name",
  specifications: {
    weight: "2.5 lbs",
    batteryLife: "12 hours",
    // ... other specs
  },
  features: ["Feature 1", "Feature 2"],
  description: "Product description"
}
```

### Styling
The app uses StyleSheet for styling. Key style files:
- `App.js` - Main app styles and gradient
- `components/*.js` - Individual component styles

### API Configuration
Modify `config/apiConfig.js` to:
- Update API endpoints
- Change request timeouts
- Configure fallback behavior

## Troubleshooting

### Common Issues

1. **API Key Error**
   - Ensure you've replaced the placeholder API key
   - Verify the key is valid and has proper permissions

2. **Network Issues**
   - Check your internet connection
   - The app will fall back to keyword-based recommendations

3. **Build Issues**
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules and reinstall: `rm -rf node_modules && npm install`

### Error Handling
The app includes comprehensive error handling:
- Network timeouts
- Invalid API responses
- Missing product data
- User input validation

## Future Enhancements

Potential improvements for the application:
- [ ] User authentication and preference saving
- [ ] Product comparison feature
- [ ] Wishlist functionality
- [ ] Price tracking and alerts
- [ ] Integration with e-commerce APIs
- [ ] Offline mode with cached recommendations
- [ ] Voice input support
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support or questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation for Gemini AI
