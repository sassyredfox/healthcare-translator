# MedBridge - Healthcare Doctor-Patient Translation Platform

A real-time translation web application that bridges communication between healthcare providers and patients who speak different languages.
Deployed at - https://healthcare-doctor-patient-translati-delta.vercel.app/

## 🎮 Current Status: Demo Mode

**The app is currently in DEMO MODE** for easy testing and deployment without API keys:
- ✅ All features functional and testable
- ✅ Translation shows format: `[Translated to Language] text`
- ✅ Summary generates from keyword detection
- ✅ Audio recording works
- ✅ Search works perfectly
- ✅ All UI/UX can be demonstrated

**Want real AI translation?** See [API_SETUP.md](API_SETUP.md) for instructions on enabling production mode with Anthropic API.

## 🌟 Live Demo

**Deployed Application**: [Add your deployment URL here]

## 📋 Features

### ✅ Core Functionalities (All Implemented)

1. **Real-Time Doctor-Patient Translation**
   - Support for Doctor and Patient roles
   - Messages are automatically translated between selected languages
   - 10+ supported languages (English, Spanish, French, German, Chinese, Arabic, Hindi, Portuguese, Russian, Japanese)

2. **Text Chat Interface**
   - Clean, intuitive chat UI with medical-themed design
   - Clear visual distinction between Doctor (blue) and Patient (purple) messages
   - Both original and translated text displayed for context

3. **Audio Recording & Storage**
   - Browser-based audio recording using MediaRecorder API
   - Audio clips stored and playable within conversation thread
   - Visual indicators for recording state

4. **Conversation Logging**
   - All text and audio interactions logged with timestamps
   - Persistent storage using localStorage
   - Conversation history survives page refreshes

5. **Conversation Search**
   - Real-time keyword search across all conversations
   - Highlighted matched text with surrounding context
   - Search through both original and translated messages

6. **AI-Powered Summary**
   - Generate concise medical summaries using Claude AI
   - Automatically extracts:
     - Chief Complaint/Symptoms
     - Diagnosis (if mentioned)
     - Medications/Treatment Plan
     - Follow-up Actions
     - Important Medical Details

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Modern web browser with microphone access
- Anthropic API key (for translation and summarization)

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd healthcare-translator
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open your browser**
```
http://localhost:5173
```

## 📦 Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "lucide-react": "^0.263.1"
}
```

### Dev Dependencies
```json
{
  "@vitejs/plugin-react": "^4.3.4",
  "vite": "^5.4.11"
}
```

## 🏗️ Architecture

### Frontend
- **Framework**: React 18 with Hooks
- **Styling**: Custom CSS with medical-themed design system
- **Icons**: Lucide React
- **Build Tool**: Vite

### Storage
- **Local Storage**: Conversation persistence
- **Audio**: Blob URLs for audio recordings

### AI Integration
- **Translation**: Anthropic Claude API
- **Summarization**: Anthropic Claude API (Sonnet 4.5)

## 📱 Application Structure

```
healthcare-translator/
├── client/
│   └── src/
│       ├── App.jsx          # Main application component
│       ├── App.css          # Styles and animations
│       └── index.jsx        # React entry point
├── public/
│   └── index.html           # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
└── README.md                # Documentation
```

## 🎨 Design Features

- **Medical-themed color scheme** with professional blue and purple accents
- **Responsive design** that works on desktop and mobile
- **Smooth animations** for better user experience
- **Accessible UI** with clear labels and states
- **Custom fonts**: Space Mono (headings) and DM Sans (body)

## 🔧 Configuration

### Vite Configuration (vite.config.js)

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  root: 'client',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true
  }
});
```

## 🌐 Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

3. **Follow prompts and your app will be live!**

### Option 2: Netlify

1. **Build the application**
```bash
npm run build
```

2. **Deploy the `dist` folder to Netlify**
```bash
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages

1. **Update vite.config.js** with base path:
```javascript
export default defineConfig({
  base: '/healthcare-translator/',
  // ... rest of config
});
```

2. **Build and deploy**
```bash
npm run build
npm run deploy
```

## 🔐 Security Notes

⚠️ **Important**: This demo application makes API calls directly from the browser. In production:

1. **Never expose API keys in frontend code**
2. **Implement a backend proxy** to handle API calls
3. **Add authentication and authorization**
4. **Encrypt sensitive patient data**
5. **Implement HIPAA-compliant storage** for healthcare data
6. **Add rate limiting** to prevent API abuse

## 🧪 Testing the Application

### Test Scenarios

1. **Basic Translation**
   - Select Doctor role
   - Type a message in English
   - See it translated to the patient's language

2. **Audio Recording**
   - Click the microphone button
   - Allow microphone permissions
   - Record a message
   - Stop recording and see it appear in chat

3. **Search Functionality**
   - Click the search icon
   - Type keywords to filter messages
   - See highlighted matches

4. **Summary Generation**
   - Have a conversation with multiple messages
   - Click the summary icon
   - View AI-generated medical summary

## 📊 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🐛 Known Limitations

1. **Audio transcription**: Audio recordings are stored but not automatically transcribed (would require additional API integration)
2. **Offline mode**: Requires internet connection for translations
3. **Storage limits**: localStorage has ~5-10MB limit
4. **API calls**: Made directly from browser (should use backend proxy in production)

## 🔮 Future Enhancements

- [ ] Backend API server with authentication
- [ ] Audio-to-text transcription
- [ ] Text-to-speech for translations
- [ ] Multiple conversation threads
- [ ] Export conversation as PDF
- [ ] Real-time collaborative mode
- [ ] Medical terminology dictionary
- [ ] HIPAA-compliant database storage
- [ ] Video call integration
- [ ] Mobile native apps

## 📄 License

MIT License - feel free to use this project for learning or as a starting point for your own applications.

## 🤝 Contributing

This was built as a technical assessment project. Feel free to fork and improve!

## 👨‍💻 Developer Notes

### Time Spent
- Architecture & Planning: 1 hour
- Core Features Implementation: 6 hours
- UI/UX Design & Styling: 3 hours
- Testing & Documentation: 2 hours
- **Total: ~12 hours**

### Key Technical Decisions

1. **React with Hooks**: Modern, efficient state management
2. **Vite**: Fast development and optimized builds
3. **localStorage**: Simple persistence without backend complexity
4. **Claude API**: High-quality translations and medical summarization
5. **MediaRecorder API**: Native browser audio recording
6. **CSS-only animations**: Better performance than JS-based animations

### Challenges Overcome

- Managing audio blob URLs and cleanup
- Real-time search with highlighting
- Responsive design across screen sizes
- Smooth animations without performance impact
- Clean separation between doctor/patient contexts

## 📞 Contact

For questions or feedback about this project, please open an issue on GitHub.

---

Built with ❤️ using React, Vite, and Claude AI
