# Quick Start Guide

Get the Healthcare Translation Platform running in 5 minutes!

## ⚡ Super Quick Start

```bash
# 1. Clone and enter directory
git clone <your-repo-url>
cd healthcare-translator

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser
# Navigate to: http://localhost:5173
```

That's it! The app should now be running.

## 🎯 First Use

1. **Choose your role** - Click either "Doctor" or "Patient"
2. **Set languages** - Select language for doctor and patient
3. **Type a message** - Enter text in the input field
4. **Send** - Press Enter or click the send button
5. **See translation** - Message appears with both original and translated text

## 🎤 Try Audio Recording

1. Click the **microphone icon**
2. Allow microphone access when prompted
3. Speak your message
4. Click the **stop button** (square icon)
5. Your audio appears in the chat with playback controls

## 🔍 Search Conversations

1. Click the **search icon** in the header
2. Type keywords to find messages
3. Matching text is highlighted
4. Click **X** to clear search

## 📋 Generate Summary

1. Have a conversation with several messages
2. Click the **document icon** in the header
3. Wait a few seconds
4. AI-generated medical summary appears

## 🚀 Deploy to Production

### Easiest: Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow the prompts - done!
```

Your app will be live at: `your-app.vercel.app`

### Alternative: Netlify

```bash
# Build the app
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

## 📱 Features at a Glance

| Feature | Description | Icon |
|---------|-------------|------|
| **Role Toggle** | Switch between Doctor/Patient | 👨‍⚕️ / 👤 |
| **Language Selection** | Choose from 10 languages | 🌐 |
| **Text Chat** | Type and translate messages | 💬 |
| **Audio Recording** | Record voice messages | 🎤 |
| **Search** | Find keywords in conversation | 🔍 |
| **AI Summary** | Generate medical summary | 📋 |
| **Persistence** | Conversations saved locally | 💾 |

## 🎨 Supported Languages

- 🇬🇧 English
- 🇪🇸 Spanish
- 🇫🇷 French
- 🇩🇪 German
- 🇨🇳 Chinese
- 🇸🇦 Arabic
- 🇮🇳 Hindi
- 🇵🇹 Portuguese
- 🇷🇺 Russian
- 🇯🇵 Japanese

## 🔧 Troubleshooting

### App won't start
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Microphone not working
- Ensure you're using HTTPS (required for mic access)
- Check browser permissions
- Try a different browser

### Messages not saving
- Check localStorage isn't disabled
- Avoid private/incognito mode for persistence
- Check browser storage quota

### Translation not working
- Check internet connection
- Verify API access
- Check browser console for errors

## 📚 Additional Resources

- **Full Documentation**: See [README.md](README.md)
- **Deployment Guide**: See [DEPLOYMENT.md](DEPLOYMENT.md)
- **API Documentation**: See [API.md](API.md)
- **Testing Guide**: See [TESTING.md](TESTING.md)

## 🆘 Need Help?

1. Check the [README.md](README.md) for detailed information
2. Review [TESTING.md](TESTING.md) for common issues
3. Check browser console for error messages
4. Open an issue on GitHub

## 💡 Tips for Best Experience

1. **Use Chrome or Firefox** for best compatibility
2. **Allow microphone access** for audio features
3. **Use HTTPS** in production for all features
4. **Clear conversation periodically** to avoid storage limits
5. **Test on mobile** to ensure responsive design works

## 🎓 Example Workflow

Here's a typical doctor-patient interaction:

1. **Doctor greets in English**
   ```
   "Good morning, what brings you in today?"
   ```
   ↓ Translates to Spanish

2. **Patient responds in Spanish**
   ```
   "Tengo dolor de cabeza y fiebre"
   ```
   ↓ Translates to English: "I have headache and fever"

3. **Doctor asks follow-up** (can use audio)
   - Record: "How long have you had these symptoms?"

4. **Patient responds**
   ```
   "Desde hace dos días"
   ```
   ↓ Translates to: "For two days"

5. **Doctor provides diagnosis and treatment**
   ```
   "You have flu symptoms. I recommend rest and fluids."
   ```

6. **Generate Summary**
   - Click document icon
   - Get AI summary of the consultation

## 📊 Project Structure

```
healthcare-translator/
├── client/src/
│   ├── App.jsx          # Main React component
│   ├── App.css          # Styles
│   └── index.jsx        # Entry point
├── public/
│   └── index.html       # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Build config
└── README.md           # Documentation
```

## ⚙️ Configuration

### Change Default Languages

Edit in `App.jsx`:
```javascript
const [doctorLang, setDoctorLang] = useState('en');  // Change to 'fr', 'de', etc.
const [patientLang, setPatientLang] = useState('es'); // Change to 'zh', 'ar', etc.
```

### Customize Colors

Edit in `App.css`:
```css
:root {
  --primary: #0066CC;        /* Main blue */
  --secondary: #00A86B;      /* Green accent */
  --doctor-color: #0066CC;   /* Doctor messages */
  --patient-color: #6B4CE6;  /* Patient messages */
}
```

## 🚦 Development Workflow

```bash
# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Production Checklist

Before deploying to production:

- [ ] Test all features
- [ ] Test on multiple browsers
- [ ] Test on mobile devices
- [ ] Verify microphone permissions work
- [ ] Check all translations function
- [ ] Test audio recording and playback
- [ ] Verify search works
- [ ] Test summary generation
- [ ] Check localStorage persistence
- [ ] Review error handling
- [ ] Optimize images (if any)
- [ ] Check console for errors
- [ ] Test on slow connections

## 🎯 Next Steps

After getting started:

1. **Customize** - Change colors, fonts, or layouts
2. **Add Features** - Implement additional functionality
3. **Add Backend** - Follow [API.md](API.md) for backend integration
4. **Deploy** - Follow [DEPLOYMENT.md](DEPLOYMENT.md)
5. **Monitor** - Set up analytics and error tracking
6. **Iterate** - Gather feedback and improve

## 🌟 Success Metrics

Your app is working correctly if:

- ✅ Messages translate between languages
- ✅ Audio can be recorded and played back
- ✅ Search finds and highlights text
- ✅ Summary generates medical insights
- ✅ Conversations persist after refresh
- ✅ UI is responsive on mobile
- ✅ No console errors

---

## Ready to Go! 🚀

You now have everything you need to:
- ✅ Run the application locally
- ✅ Understand all features
- ✅ Deploy to production
- ✅ Troubleshoot issues
- ✅ Customize and extend

**Happy translating!** 🏥💬🌍
