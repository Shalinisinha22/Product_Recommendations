#!/usr/bin/env node

/**
 * Setup script for AI Product Recommendation App
 * This script helps users configure the application
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 AI Product Recommendation App Setup');
console.log('=====================================\n');

// Function to ask questions
function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

// Function to update API key in config
function updateApiKey(apiKey) {
  const configPath = path.join(__dirname, '../config/apiConfig.js');
  
  try {
    let configContent = fs.readFileSync(configPath, 'utf8');
    configContent = configContent.replace(
      "GEMINI_API_KEY: 'YOUR_GEMINI_API_KEY_HERE'",
      `GEMINI_API_KEY: '${apiKey}'`
    );
    fs.writeFileSync(configPath, configContent);
    console.log('✅ API key updated successfully!');
    return true;
  } catch (error) {
    console.error('❌ Error updating API key:', error.message);
    return false;
  }
}

// Main setup function
async function setup() {
  console.log('This setup will help you configure your Gemini API key.\n');
  
  console.log('To get your Gemini API key:');
  console.log('1. Go to https://makersuite.google.com/app/apikey');
  console.log('2. Sign in with your Google account');
  console.log('3. Click "Create API Key"');
  console.log('4. Copy the generated key\n');
  
  const hasApiKey = await askQuestion('Do you have a Gemini API key? (y/n): ');
  
  if (hasApiKey.toLowerCase() === 'y' || hasApiKey.toLowerCase() === 'yes') {
    const apiKey = await askQuestion('Enter your Gemini API key: ');
    
    if (apiKey.trim()) {
      const success = updateApiKey(apiKey.trim());
      if (success) {
        console.log('\n🎉 Setup complete! You can now run the app.');
        console.log('\nTo start the app:');
        console.log('- npm run android (for Android)');
        console.log('- npm run ios (for iOS, requires macOS)');
        console.log('- npm run web (for web browser)');
      }
    } else {
      console.log('❌ No API key provided. You can update it later in config/apiConfig.js');
    }
  } else {
    console.log('\n📝 No problem! You can set up your API key later:');
    console.log('1. Get your key from https://makersuite.google.com/app/apikey');
    console.log('2. Update config/apiConfig.js with your key');
    console.log('3. Or run this setup script again');
  }
  
  console.log('\n📚 For more information, check the README.md file');
  rl.close();
}

// Run setup
setup().catch(console.error);
