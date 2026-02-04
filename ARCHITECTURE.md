# Project Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     HEALTHCARE TRANSLATOR                    │
│                  Doctor-Patient Translation Platform         │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                        FRONTEND LAYER                         │
│  ┌────────────────────────────────────────────────────────┐  │
│  │              React Application (Vite)                  │  │
│  │  ┌──────────────┬──────────────┬──────────────────┐   │  │
│  │  │   Header     │   Controls   │   Chat Display   │   │  │
│  │  │  - Search    │ - Role Switch│  - Messages      │   │  │
│  │  │  - Summary   │ - Languages  │  - Audio Player  │   │  │
│  │  └──────────────┴──────────────┴──────────────────┘   │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │           Input Area                             │  │  │
│  │  │  - Text Input  - Audio Record  - Send Button    │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌──────────────────────────────────────────────────────────────┐
│                      BROWSER APIS LAYER                       │
│  ┌───────────────┬──────────────────┬─────────────────────┐  │
│  │ localStorage  │  MediaRecorder   │  Fetch API          │  │
│  │ - Messages    │  - Audio Capture │  - HTTP Requests    │  │
│  │ - Persistence │  - Blob Creation │  - Claude API       │  │
│  └───────────────┴──────────────────┴─────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌──────────────────────────────────────────────────────────────┐
│                      EXTERNAL SERVICES                        │
│  ┌────────────────────────────────────────────────────────┐  │
│  │            Anthropic Claude API                        │  │
│  │  ┌──────────────────┬──────────────────────────────┐  │  │
│  │  │   Translation    │    Summarization             │  │  │
│  │  │   - Multi-lang   │    - Medical Summary         │  │  │
│  │  │   - Real-time    │    - Key Points Extraction   │  │  │
│  │  └──────────────────┴──────────────────────────────┘  │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

## Component Architecture

```
App (Root Component)
├── Header
│   ├── Logo
│   ├── SearchButton
│   └── SummaryButton
│
├── SearchBar (conditional)
│   ├── SearchInput
│   └── ClearButton
│
├── Controls
│   ├── RoleSelector
│   │   ├── DoctorButton
│   │   └── PatientButton
│   └── LanguageSelectors
│       ├── DoctorLanguageDropdown
│       └── PatientLanguageDropdown
│
├── ChatContainer
│   ├── Messages
│   │   └── Message (repeated)
│   │       ├── MessageHeader
│   │       │   ├── RoleLabel
│   │       │   └── Timestamp
│   │       └── MessageContent
│   │           ├── OriginalText
│   │           ├── TranslatedText
│   │           └── AudioPlayer (if audio)
│   │
│   ├── SummaryPanel (conditional)
│   │   ├── SummaryHeader
│   │   └── SummaryContent
│   │
│   └── InputArea
│       ├── InputContainer
│       │   ├── TextInput
│       │   └── InputActions
│       │       ├── RecordButton
│       │       └── SendButton
│       └── ClearButton
```

## Data Flow

### 1. Message Creation Flow

```
User Types Message
       ↓
Input Validation
       ↓
API Call to Claude
       ↓
Translation Received
       ↓
Create Message Object
       ↓
Update React State
       ↓
Save to localStorage
       ↓
Render in UI
```

### 2. Audio Recording Flow

```
User Clicks Mic
       ↓
Request Mic Permission
       ↓
Start MediaRecorder
       ↓
Capture Audio Data
       ↓
User Stops Recording
       ↓
Create Audio Blob
       ↓
Generate Blob URL
       ↓
Create Message Object
       ↓
Update State & Storage
       ↓
Render Audio Player
```

### 3. Search Flow

```
User Enters Query
       ↓
Filter Messages
       ↓
Highlight Matches
       ↓
Re-render Messages
```

### 4. Summary Generation Flow

```
User Clicks Summary
       ↓
Collect All Messages
       ↓
Format for API
       ↓
API Call to Claude
       ↓
Extract Medical Info
       ↓
Display Summary
```

## State Management

### Application State

```javascript
{
  // User Context
  role: 'doctor' | 'patient',
  doctorLang: 'en' | 'es' | 'fr' | ...,
  patientLang: 'en' | 'es' | 'fr' | ...,
  
  // Messages
  messages: [
    {
      id: number,
      role: 'doctor' | 'patient',
      originalText: string,
      translatedText: string,
      timestamp: ISO string,
      type: 'text' | 'audio',
      audioUrl?: string
    }
  ],
  
  // UI State
  inputText: string,
  isRecording: boolean,
  isTranslating: boolean,
  searchQuery: string,
  showSearch: boolean,
  isSummarizing: boolean,
  summary: string,
  showSummary: boolean
}
```

### localStorage Schema

```javascript
{
  'healthcareMessages': JSON.stringify([
    // Array of message objects
  ])
}
```

## API Integration

### Translation API Call

```javascript
POST https://api.anthropic.com/v1/messages

Headers:
  Content-Type: application/json

Body:
{
  model: "claude-sonnet-4-20250514",
  max_tokens: 1000,
  messages: [{
    role: "user",
    content: "Translate from [lang] to [lang]: [text]"
  }]
}

Response:
{
  content: [{
    type: "text",
    text: "[translated text]"
  }]
}
```

### Summary API Call

```javascript
POST https://api.anthropic.com/v1/messages

Body:
{
  model: "claude-sonnet-4-20250514",
  max_tokens: 1000,
  messages: [{
    role: "user",
    content: "Summarize this medical conversation..."
  }]
}
```

## File Structure

```
healthcare-translator/
│
├── client/                    # Frontend application
│   └── src/
│       ├── App.jsx           # Main React component (650 lines)
│       ├── App.css           # Styling (800 lines)
│       └── index.jsx         # Entry point
│
├── public/
│   └── index.html            # HTML template
│
├── package.json              # Dependencies & scripts
├── vite.config.js           # Build configuration
├── .gitignore               # Git ignore rules
│
├── README.md                 # Main documentation
├── QUICKSTART.md            # Quick start guide
├── DEPLOYMENT.md            # Deployment instructions
├── TESTING.md               # Testing guide
├── API.md                   # API documentation
├── ARCHITECTURE.md          # This file
└── LICENSE                  # MIT License
```

## Technology Stack

### Frontend
- **Framework**: React 18.3.1
- **Build Tool**: Vite 5.4.11
- **Language**: JavaScript (JSX)
- **Styling**: CSS3 with custom properties
- **Icons**: Lucide React 0.263.1

### Browser APIs
- **Storage**: localStorage API
- **Audio**: MediaRecorder API
- **HTTP**: Fetch API

### External Services
- **AI/Translation**: Anthropic Claude API
- **Model**: claude-sonnet-4-20250514

### Development Tools
- **Package Manager**: npm
- **Version Control**: Git
- **Code Editor**: Any (VS Code recommended)

## Design Patterns

### 1. Component Composition
- Single App component with nested UI elements
- Conditional rendering for dynamic UI
- Reusable message components

### 2. State Management
- React Hooks (useState, useEffect, useRef)
- Centralized state in App component
- Props drilling for nested components

### 3. Side Effects
- useEffect for localStorage sync
- useEffect for auto-scrolling
- Cleanup for audio blob URLs

### 4. Event Handling
- Controlled components for inputs
- Event delegation for dynamic elements
- Async/await for API calls

## Performance Considerations

### Optimization Strategies

1. **Memoization**
   - Could use React.memo for message components
   - useMemo for filtered messages

2. **Virtual Scrolling**
   - Future enhancement for 100+ messages
   - React Window or React Virtualized

3. **Lazy Loading**
   - Code splitting for large components
   - Lazy load audio players

4. **Debouncing**
   - Search input debouncing
   - API call throttling

5. **Caching**
   - Translation cache to avoid re-translating
   - localStorage for persistence

## Security Considerations

### Current Implementation
⚠️ **Demo/Development Only**
- API calls from browser (keys exposed)
- No authentication
- No data encryption
- localStorage only

### Production Requirements

1. **Authentication**
   - User login system
   - JWT tokens
   - Role-based access

2. **API Security**
   - Backend proxy for API calls
   - API key management
   - Rate limiting

3. **Data Protection**
   - Encrypt sensitive data
   - HTTPS only
   - HIPAA compliance

4. **Input Validation**
   - Sanitize all inputs
   - XSS prevention
   - SQL injection prevention

## Scalability

### Current Limits
- localStorage: ~5-10MB
- Single user per browser
- No real-time sync
- Client-side only

### Scaling Path

1. **Phase 1: Add Backend**
   - Node.js/Express server
   - PostgreSQL database
   - User authentication

2. **Phase 2: Multi-User**
   - WebSocket for real-time
   - Separate conversations
   - User management

3. **Phase 3: Enterprise**
   - Microservices architecture
   - Load balancing
   - CDN for static assets
   - Caching layer (Redis)

## Future Enhancements

### Planned Features
- [ ] Audio transcription (speech-to-text)
- [ ] Text-to-speech for translations
- [ ] Video call integration
- [ ] Multiple conversation threads
- [ ] Export to PDF/DOCX
- [ ] Medical terminology dictionary
- [ ] Offline mode
- [ ] Mobile apps (React Native)

### Technical Improvements
- [ ] TypeScript migration
- [ ] Unit tests (Jest)
- [ ] E2E tests (Playwright)
- [ ] CI/CD pipeline
- [ ] Error boundary components
- [ ] Performance monitoring
- [ ] Analytics integration

## Deployment Architecture

### Development
```
Developer Machine
    ↓
npm run dev
    ↓
Vite Dev Server
    ↓
http://localhost:5173
```

### Production
```
GitHub Repository
    ↓
Vercel/Netlify Build
    ↓
Optimized Build (dist/)
    ↓
Global CDN
    ↓
HTTPS + Custom Domain
```

## Monitoring & Logging

### Current State
- Browser console logs
- No centralized logging
- No error tracking

### Recommended Setup
1. **Error Tracking**: Sentry
2. **Analytics**: Google Analytics / Plausible
3. **Performance**: Web Vitals
4. **User Session**: LogRocket / Hotjar

## Testing Strategy

### Current Coverage
- Manual testing only
- No automated tests

### Recommended Tests

1. **Unit Tests**
   - Translation function
   - Message formatting
   - Search filtering

2. **Integration Tests**
   - API calls
   - localStorage operations
   - Audio recording

3. **E2E Tests**
   - Complete user flows
   - Cross-browser testing
   - Mobile responsiveness

## Documentation

### Available Docs
- ✅ README.md - Overview & setup
- ✅ QUICKSTART.md - 5-minute guide
- ✅ DEPLOYMENT.md - Deployment instructions
- ✅ TESTING.md - Testing guide
- ✅ API.md - API documentation
- ✅ ARCHITECTURE.md - This document
- ✅ LICENSE - MIT License

### Code Documentation
- Inline comments in complex functions
- JSDoc for function signatures
- README sections for each feature

## Maintenance

### Regular Tasks
- Update dependencies monthly
- Security audit quarterly
- Performance review quarterly
- User feedback review monthly

### Version Control
- Semantic versioning (MAJOR.MINOR.PATCH)
- Git tags for releases
- Changelog maintenance

---

This architecture supports the current implementation while providing a clear path for future enhancements and production deployment.
