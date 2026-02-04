# 🔑 API Setup Guide - Enable Real Translation & AI Summaries

## Current Status: Demo Mode ✅

The application currently runs in **DEMO MODE** which means:
- ✅ All features work and can be tested
- ✅ Translation shows formatted demo output
- ✅ Summary generates based on keyword detection
- ⚠️ Not using actual AI translation (shows "[Translated to Language] text")

## Why Demo Mode?

For security reasons, API keys should NEVER be hardcoded in frontend code. This demo mode lets you:
1. Test all features without API keys
2. Deploy and demonstrate the UI/UX
3. Understand the architecture before adding backend

## 🚀 Enable Real AI Features (3 Options)

### Option 1: Quick Test (Not Recommended for Production)

**For testing purposes only**, you can add your API key directly:

1. Get your Anthropic API key from https://console.anthropic.com/
2. Open `src/App.jsx`
3. Find the `translateText` function (around line 43)
4. Uncomment the PRODUCTION VERSION section
5. Replace `'YOUR_API_KEY_HERE'` with your actual API key
6. Do the same for `generateSummary` function (around line 161)

**Example:**
```javascript
headers: {
  'Content-Type': 'application/json',
  'x-api-key': 'sk-ant-api03-...',  // Your actual key
  'anthropic-version': '2023-06-01'
}
```

⚠️ **WARNING**: Never commit API keys to Git! Add them to `.gitignore`.

### Option 2: Use Environment Variables (Better)

1. Create `.env` file in project root:
```env
VITE_ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
```

2. Update `src/App.jsx` to use environment variable:
```javascript
headers: {
  'Content-Type': 'application/json',
  'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
  'anthropic-version': '2023-06-01'
}
```

3. Add `.env` to `.gitignore`:
```
.env
.env.local
```

4. Restart dev server: `npm run dev`

### Option 3: Backend Proxy (Production Recommended) 🏆

This is the PROPER way for production:

1. Create a backend API server (Node.js/Express example):

```javascript
// server.js
import express from 'express';
import Anthropic from '@anthropic-ai/sdk';
import cors from 'cors';

const app = express();
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY, // From environment
});

app.use(cors());
app.use(express.json());

// Translation endpoint
app.post('/api/translate', async (req, res) => {
  try {
    const { text, fromLang, toLang } = req.body;
    
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{
        role: 'user',
        content: `Translate from ${fromLang} to ${toLang}: "${text}"`
      }]
    });
    
    res.json({
      success: true,
      translation: message.content[0].text
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Summary endpoint
app.post('/api/summary', async (req, res) => {
  try {
    const { conversationText } = req.body;
    
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{
        role: 'user',
        content: `Summarize this medical conversation...`
      }]
    });
    
    res.json({
      success: true,
      summary: message.content[0].text
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

app.listen(3000, () => {
  console.log('API server running on port 3000');
});
```

2. Update frontend to call your backend:

```javascript
// In src/App.jsx
const translateText = async (text, fromLang, toLang) => {
  try {
    const response = await fetch('http://localhost:3000/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, fromLang, toLang })
    });
    
    const data = await response.json();
    return data.translation;
  } catch (error) {
    console.error('Translation error:', error);
    return `[Translation error] ${text}`;
  }
};
```

## 🧪 Testing Real API Integration

After setting up, test with:

1. **Translation Test**:
   - Type: "Hello, how are you?"
   - Should translate to actual Spanish/French/etc.

2. **Summary Test**:
   - Have a conversation about symptoms
   - Click summary button
   - Should get detailed medical analysis

## 📊 API Costs

Anthropic Claude pricing (as of 2024):
- **Claude Sonnet**: ~$3 per million input tokens
- **Average translation**: ~0.0001 tokens = $0.0003
- **Average summary**: ~0.001 tokens = $0.003

Very affordable for demos and small-scale use!

## 🔒 Security Best Practices

### DO ✅
- Use backend proxy for API calls
- Store keys in environment variables
- Add `.env` to `.gitignore`
- Use HTTPS in production
- Implement rate limiting
- Add user authentication

### DON'T ❌
- Hardcode API keys in frontend
- Commit keys to Git
- Share keys publicly
- Use same key for dev/prod
- Skip input validation

## 🚀 Deployment with API Keys

### Vercel
1. Dashboard → Settings → Environment Variables
2. Add `ANTHROPIC_API_KEY=your-key`
3. Redeploy

### Netlify
1. Site Settings → Build & Deploy → Environment
2. Add variable
3. Redeploy

## 📝 Current Demo Mode Features

Even without API keys, you can:
- ✅ Test complete UI/UX
- ✅ See translation format
- ✅ Generate basic summaries
- ✅ Test all other features (audio, search, persistence)
- ✅ Deploy and share the app
- ✅ Demonstrate to stakeholders

## 🔄 Switching Between Modes

**Enable Production Mode:**
1. Uncomment PRODUCTION VERSION in code
2. Add API key
3. Comment out demo code

**Back to Demo Mode:**
1. Comment out PRODUCTION VERSION
2. Uncomment demo code
3. Remove API key

## ❓ Troubleshooting

### "Invalid API Key"
- Check key format: `sk-ant-api03-...`
- Verify key is active in console
- Check for extra spaces

### "CORS Error"
- Use backend proxy
- Or enable CORS in API settings

### "Rate Limit Exceeded"
- Implement caching
- Add request throttling
- Upgrade API plan

## 📚 Additional Resources

- Anthropic Documentation: https://docs.anthropic.com/
- API Reference: https://docs.anthropic.com/en/api/messages
- SDK Documentation: https://github.com/anthropics/anthropic-sdk-typescript
- Best Practices: https://docs.anthropic.com/en/docs/build-with-claude

## 🎯 Next Steps

1. **For Testing**: Use demo mode (current state)
2. **For Development**: Add API key via environment variables
3. **For Production**: Implement backend proxy
4. **For Enterprise**: Add authentication, rate limiting, monitoring

---

Need help? Check the main README.md or open an issue!
