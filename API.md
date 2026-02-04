# API Documentation

This document outlines the API architecture for future backend implementation.

## Current Architecture (Frontend-Only)

Currently, the application makes direct API calls from the browser to:
- Anthropic Claude API for translations
- Anthropic Claude API for summarization

**⚠️ Security Warning**: This is suitable for demos but NOT for production. API keys should never be exposed in frontend code.

## Recommended Production Architecture

```
[Browser] → [Backend API Server] → [External Services]
                                  → [Database]
```

### Backend API Endpoints

#### 1. Translation Endpoint

**POST** `/api/translate`

Translates text from one language to another.

**Request:**
```json
{
  "text": "Hello, how are you feeling today?",
  "fromLang": "en",
  "toLang": "es",
  "role": "doctor"
}
```

**Response:**
```json
{
  "success": true,
  "original": "Hello, how are you feeling today?",
  "translated": "Hola, ¿cómo te sientes hoy?",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Translation service unavailable",
  "code": "SERVICE_ERROR"
}
```

#### 2. Audio Upload Endpoint

**POST** `/api/audio/upload`

Uploads and stores audio recordings.

**Request:**
- Content-Type: `multipart/form-data`
- Body: audio file (webm, mp3, wav)

**Response:**
```json
{
  "success": true,
  "audioId": "audio_123456",
  "url": "https://cdn.example.com/audio/123456.webm",
  "duration": 15.5,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

#### 3. Audio Transcription Endpoint

**POST** `/api/audio/transcribe`

Transcribes audio to text (future enhancement).

**Request:**
```json
{
  "audioId": "audio_123456",
  "language": "en"
}
```

**Response:**
```json
{
  "success": true,
  "audioId": "audio_123456",
  "transcript": "The patient reports chest pain",
  "confidence": 0.95,
  "language": "en"
}
```

#### 4. Conversation Management

**POST** `/api/conversations`

Creates a new conversation.

**Request:**
```json
{
  "doctorId": "doc_123",
  "patientId": "patient_456",
  "doctorLang": "en",
  "patientLang": "es"
}
```

**Response:**
```json
{
  "success": true,
  "conversationId": "conv_789",
  "created": "2024-01-15T10:00:00Z"
}
```

**GET** `/api/conversations/:id`

Retrieves conversation history.

**Response:**
```json
{
  "success": true,
  "conversation": {
    "id": "conv_789",
    "messages": [
      {
        "id": "msg_001",
        "role": "doctor",
        "originalText": "Hello",
        "translatedText": "Hola",
        "timestamp": "2024-01-15T10:01:00Z",
        "type": "text"
      }
    ],
    "created": "2024-01-15T10:00:00Z"
  }
}
```

**DELETE** `/api/conversations/:id`

Deletes a conversation.

#### 5. Search Endpoint

**GET** `/api/conversations/:id/search?q=symptom`

Searches within a conversation.

**Response:**
```json
{
  "success": true,
  "results": [
    {
      "messageId": "msg_003",
      "role": "patient",
      "text": "I have chest pain as a symptom",
      "matchedText": "symptom",
      "context": "...chest pain as a symptom...",
      "timestamp": "2024-01-15T10:05:00Z"
    }
  ],
  "totalResults": 1
}
```

#### 6. Summary Generation

**POST** `/api/conversations/:id/summary`

Generates AI summary of conversation.

**Request:**
```json
{
  "includeAudioTranscripts": true
}
```

**Response:**
```json
{
  "success": true,
  "summary": {
    "chiefComplaint": "Chest pain, shortness of breath",
    "symptoms": ["Chest pain", "Dyspnea", "Fatigue"],
    "diagnosis": "Possible angina",
    "treatment": "Prescribed nitroglycerin, EKG ordered",
    "followUp": "Return in 1 week or if symptoms worsen",
    "fullSummary": "Patient presents with...",
    "generatedAt": "2024-01-15T10:30:00Z"
  }
}
```

## Database Schema

### Conversations Table

```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY,
  doctor_id VARCHAR(255),
  patient_id VARCHAR(255),
  doctor_language VARCHAR(10),
  patient_language VARCHAR(10),
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  status VARCHAR(50)
);
```

### Messages Table

```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY,
  conversation_id UUID REFERENCES conversations(id),
  role VARCHAR(20), -- 'doctor' or 'patient'
  original_text TEXT,
  translated_text TEXT,
  message_type VARCHAR(20), -- 'text' or 'audio'
  audio_url VARCHAR(500),
  created_at TIMESTAMP
);
```

### Audio Files Table

```sql
CREATE TABLE audio_files (
  id UUID PRIMARY KEY,
  message_id UUID REFERENCES messages(id),
  file_url VARCHAR(500),
  duration FLOAT,
  transcript TEXT,
  created_at TIMESTAMP
);
```

## Authentication

### JWT-Based Auth

**POST** `/api/auth/login`

```json
{
  "email": "doctor@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "doc_123",
    "email": "doctor@example.com",
    "role": "doctor",
    "name": "Dr. Smith"
  }
}
```

### Protected Routes

All conversation endpoints require authentication:

```
Authorization: Bearer <jwt-token>
```

## Rate Limiting

```
Rate Limit: 100 requests per minute per user
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642248300
```

## WebSocket Support (Future)

For real-time translation updates:

```javascript
// Client connects
const ws = new WebSocket('wss://api.example.com/conversations/conv_789');

// Send message
ws.send(JSON.stringify({
  type: 'message',
  text: 'Hello',
  role: 'doctor'
}));

// Receive translation
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  // { type: 'translation', text: 'Hola', ... }
};
```

## Technology Stack Recommendations

### Backend Framework
- **Node.js + Express** (JavaScript/TypeScript)
- **FastAPI** (Python) - good for AI integration
- **NestJS** (TypeScript) - enterprise-grade

### Database
- **PostgreSQL** - robust, supports JSON, full-text search
- **MongoDB** - flexible schema for varied message types
- **Supabase** - PostgreSQL with real-time features

### File Storage
- **AWS S3** - scalable, reliable
- **Cloudflare R2** - S3-compatible, cheaper
- **Azure Blob Storage** - good Microsoft integration

### Caching
- **Redis** - for session management, rate limiting
- **Memcached** - simple key-value caching

### AI Services
- **Anthropic Claude API** - translation & summarization
- **OpenAI Whisper** - audio transcription
- **Google Cloud Translation** - backup translation service

## Implementation Example (Node.js/Express)

```javascript
// server.js
import express from 'express';
import cors from 'cors';
import { Anthropic } from '@anthropic-ai/sdk';

const app = express();
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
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
      original: text,
      translated: message.content[0].text,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error |
| 503 | Service Unavailable - External service down |

## Security Considerations

1. **API Key Management**
   - Store in environment variables
   - Rotate regularly
   - Use different keys for dev/prod

2. **Data Encryption**
   - HTTPS for all API calls
   - Encrypt sensitive data at rest
   - Hash passwords with bcrypt

3. **HIPAA Compliance** (if handling real patient data)
   - Implement audit logging
   - Encrypt PHI (Protected Health Information)
   - Business Associate Agreements with vendors
   - Access controls and authentication

4. **Input Validation**
   - Sanitize all user input
   - Limit message length
   - Validate file types and sizes

5. **CORS Configuration**
   - Only allow trusted origins
   - Don't use wildcard in production

## Monitoring & Logging

```javascript
// Log all API requests
app.use((req, res, next) => {
  console.log({
    timestamp: new Date().toISOString(),
    method: req.method,
    path: req.path,
    userId: req.user?.id,
    ip: req.ip
  });
  next();
});

// Track API performance
import { performance } from 'perf_hooks';

app.use(async (req, res, next) => {
  const start = performance.now();
  
  res.on('finish', () => {
    const duration = performance.now() - start;
    console.log(`${req.method} ${req.path} - ${duration}ms`);
  });
  
  next();
});
```

## Testing

### Unit Tests
```javascript
import { expect } from 'chai';
import { translateText } from './services/translation';

describe('Translation Service', () => {
  it('should translate English to Spanish', async () => {
    const result = await translateText('Hello', 'en', 'es');
    expect(result).to.include('Hola');
  });
});
```

### Integration Tests
```javascript
import request from 'supertest';
import app from './app';

describe('POST /api/translate', () => {
  it('should return translated text', async () => {
    const response = await request(app)
      .post('/api/translate')
      .send({
        text: 'Hello',
        fromLang: 'en',
        toLang: 'es'
      });
    
    expect(response.status).to.equal(200);
    expect(response.body.success).to.be.true;
  });
});
```

---

This API documentation serves as a blueprint for transitioning from the current frontend-only implementation to a production-ready full-stack application.
