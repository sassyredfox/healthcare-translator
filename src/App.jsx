import React, { useState, useEffect, useRef } from 'react';
import { Stethoscope, User, Mic, Square, Send, Search, FileText, Loader, Volume2, X } from 'lucide-react';
import './App.css';

const App = () => {
  const [role, setRole] = useState('doctor');
  const [doctorLang, setDoctorLang] = useState('en');
  const [patientLang, setPatientLang] = useState('es');
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState('');
  const [showSummary, setShowSummary] = useState(false);
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const messagesEndRef = useRef(null);

  // Load messages from localStorage on mount
  useEffect(() => {
    const savedMessages = localStorage.getItem('healthcareMessages');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }
  }, []);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('healthcareMessages', JSON.stringify(messages));
    }
  }, [messages]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const translateText = async (text, fromLang, toLang) => {
    // Demo mode with realistic translations for common phrases
    // In production, this would use the Anthropic API
    
    const demoTranslations = {
      // English to Spanish
      'en-es': {
        'hello': 'hola',
        'hi': 'hola',
        'good morning': 'buenos días',
        'good afternoon': 'buenas tardes',
        'good evening': 'buenas noches',
        'how are you': 'cómo estás',
        'how are you feeling': 'cómo te sientes',
        'what brings you in today': 'qué te trae hoy',
        'i have': 'tengo',
        'pain': 'dolor',
        'headache': 'dolor de cabeza',
        'fever': 'fiebre',
        'cough': 'tos',
        'thank you': 'gracias',
        'goodbye': 'adiós',
        'yes': 'sí',
        'no': 'no',
      },
      // Spanish to English
      'es-en': {
        'hola': 'hello',
        'buenos días': 'good morning',
        'buenas tardes': 'good afternoon',
        'buenas noches': 'good evening',
        'cómo estás': 'how are you',
        'cómo te sientes': 'how are you feeling',
        'tengo': 'i have',
        'dolor': 'pain',
        'dolor de cabeza': 'headache',
        'fiebre': 'fever',
        'tos': 'cough',
        'gracias': 'thank you',
        'adiós': 'goodbye',
        'sí': 'yes',
        'no': 'no',
      },
      // English to French
      'en-fr': {
        'hello': 'bonjour',
        'hi': 'salut',
        'good morning': 'bonjour',
        'how are you': 'comment allez-vous',
        'pain': 'douleur',
        'headache': 'mal de tête',
        'fever': 'fièvre',
        'thank you': 'merci',
        'goodbye': 'au revoir',
      },
      // Add more language pairs as needed
    };
    
    const translationKey = `${fromLang}-${toLang}`;
    const textLower = text.toLowerCase().trim();
    
    // Check if we have a demo translation
    if (demoTranslations[translationKey]) {
      // Try exact match first
      if (demoTranslations[translationKey][textLower]) {
        return demoTranslations[translationKey][textLower];
      }
      
      // Try to find partial matches
      for (const [key, value] of Object.entries(demoTranslations[translationKey])) {
        if (textLower.includes(key)) {
          return textLower.replace(key, value);
        }
      }
    }
    
    // Fallback: show it would be translated
    const langNames = {
      'en': 'English',
      'es': 'Spanish', 
      'fr': 'French',
      'de': 'German',
      'zh': 'Chinese',
      'ar': 'Arabic',
      'hi': 'Hindi',
      'pt': 'Portuguese',
      'ru': 'Russian',
      'ja': 'Japanese'
    };
    
    return `[Would translate to ${langNames[toLang]}] ${text}`;
    
    // PRODUCTION VERSION (uncomment when you have API key):
    /*
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY || 'YOUR_API_KEY_HERE',
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `Translate the following ${fromLang} text to ${toLang}. Only return the translation, nothing else: "${text}"`
          }]
        })
      });

      const data = await response.json();
      return data.content[0].text;
    } catch (error) {
      console.error('Translation error:', error);
      return `[Translation unavailable] ${text}`;
    }
    */
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    const fromLang = role === 'doctor' ? doctorLang : patientLang;
    const toLang = role === 'doctor' ? patientLang : doctorLang;
    
    const translatedText = await translateText(inputText, fromLang, toLang);

    const newMessage = {
      id: Date.now(),
      role,
      originalText: inputText,
      translatedText,
      timestamp: new Date().toISOString(),
      type: 'text'
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    setIsTranslating(false);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        
        const newMessage = {
          id: Date.now(),
          role,
          audioUrl,
          timestamp: new Date().toISOString(),
          type: 'audio',
          originalText: '[Audio Recording]',
          translatedText: '[Audio Recording]'
        };

        setMessages(prev => [...prev, newMessage]);
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Recording error:', error);
      alert('Microphone access denied or not available');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const generateSummary = async () => {
    setIsSummarizing(true);
    setShowSummary(true);

    // Demo mode: Generate a basic summary from the conversation
    // In production, you would use the Anthropic API with proper authentication
    
    const conversationText = messages
      .filter(m => m.type === 'text')
      .map(m => `${m.role.toUpperCase()}: ${m.originalText}`)
      .join('\n');

    // Simple demo summary generation
    setTimeout(() => {
      const symptoms = [];
      const mentions = [];
      
      messages.forEach(m => {
        const text = m.originalText.toLowerCase();
        // Look for common medical terms
        if (text.includes('pain')) symptoms.push('pain');
        if (text.includes('fever')) symptoms.push('fever');
        if (text.includes('cough')) symptoms.push('cough');
        if (text.includes('headache')) symptoms.push('headache');
        if (text.includes('nausea')) symptoms.push('nausea');
      });

      const summary = `
CONVERSATION SUMMARY
====================

Chief Complaint/Symptoms:
${symptoms.length > 0 ? symptoms.join(', ') : 'No specific symptoms mentioned in detail'}

Conversation Length: ${messages.filter(m => m.type === 'text').length} messages

Key Points:
${conversationText.split('\n').slice(0, 5).map(line => '• ' + line).join('\n')}

Note: This is a demo summary. In production, AI-powered analysis would provide:
- Detailed symptom analysis
- Potential diagnoses
- Treatment recommendations
- Follow-up actions
- Risk factors
      `.trim();

      setSummary(summary);
      setIsSummarizing(false);
    }, 1500);

    // PRODUCTION VERSION (uncomment when you have API key):
    /*
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'YOUR_API_KEY_HERE', // Add your API key
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `Summarize this doctor-patient conversation. Highlight:
- Chief Complaint/Symptoms
- Diagnosis (if mentioned)
- Medications/Treatment Plan
- Follow-up Actions
- Important Medical Details

Conversation:
${conversationText}`
          }]
        })
      });

      const data = await response.json();
      setSummary(data.content[0].text);
      setIsSummarizing(false);
    } catch (error) {
      console.error('Summary error:', error);
      setSummary('Error generating summary. Please try again.');
      setIsSummarizing(false);
    }
    */
  };

  const filteredMessages = showSearch && searchQuery
    ? messages.filter(m => 
        m.originalText?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.translatedText?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : messages;

  const highlightText = (text, query) => {
    if (!query || !text) return text;
    
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, i) => 
      part.toLowerCase() === query.toLowerCase() 
        ? `<mark key=${i}>${part}</mark>` 
        : part
    ).join('');
  };

  const clearConversation = () => {
    if (window.confirm('Clear all messages? This cannot be undone.')) {
      setMessages([]);
      localStorage.removeItem('healthcareMessages');
      setSummary('');
      setShowSummary(false);
    }
  };

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ar', name: 'Arabic' },
    { code: 'hi', name: 'Hindi' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ru', name: 'Russian' },
    { code: 'ja', name: 'Japanese' }
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <Stethoscope size={32} />
            <h1>MedBridge</h1>
          </div>
          <div className="header-actions">
            <button 
              className={`action-btn ${showSearch ? 'active' : ''}`}
              onClick={() => setShowSearch(!showSearch)}
            >
              <Search size={20} />
            </button>
            <button 
              className="action-btn"
              onClick={generateSummary}
              disabled={messages.length === 0}
            >
              <FileText size={20} />
            </button>
          </div>
        </div>
      </header>

      {showSearch && (
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search conversation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="clear-search">
              <X size={18} />
            </button>
          )}
        </div>
      )}

      <div className="controls">
        <div className="role-selector">
          <button
            className={`role-btn ${role === 'doctor' ? 'active doctor' : ''}`}
            onClick={() => setRole('doctor')}
          >
            <Stethoscope size={20} />
            <span>Doctor</span>
          </button>
          <button
            className={`role-btn ${role === 'patient' ? 'active patient' : ''}`}
            onClick={() => setRole('patient')}
          >
            <User size={20} />
            <span>Patient</span>
          </button>
        </div>

        <div className="language-selectors">
          <div className="lang-group">
            <label>Doctor Language</label>
            <select value={doctorLang} onChange={(e) => setDoctorLang(e.target.value)}>
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>
          <div className="lang-group">
            <label>Patient Language</label>
            <select value={patientLang} onChange={(e) => setPatientLang(e.target.value)}>
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="chat-container">
        <div className="messages">
          {filteredMessages.length === 0 && (
            <div className="empty-state">
              <Stethoscope size={64} opacity={0.2} />
              <p>No messages yet. Start a conversation!</p>
            </div>
          )}
          
          {filteredMessages.map((message) => (
            <div key={message.id} className={`message ${message.role}`}>
              <div className="message-header">
                <div className="message-role">
                  {message.role === 'doctor' ? <Stethoscope size={16} /> : <User size={16} />}
                  <span>{message.role.charAt(0).toUpperCase() + message.role.slice(1)}</span>
                </div>
                <span className="message-time">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </span>
              </div>
              
              <div className="message-content">
                <div className="message-text original">
                  <strong>Original:</strong>{' '}
                  <span dangerouslySetInnerHTML={{
                    __html: highlightText(message.originalText, searchQuery)
                  }} />
                </div>
                
                {message.type === 'text' && (
                  <div className="message-text translated">
                    <strong>Translation:</strong>{' '}
                    <span dangerouslySetInnerHTML={{
                      __html: highlightText(message.translatedText, searchQuery)
                    }} />
                  </div>
                )}
                
                {message.type === 'audio' && message.audioUrl && (
                  <div className="audio-player">
                    <Volume2 size={16} />
                    <audio controls src={message.audioUrl} />
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {showSummary && (
          <div className="summary-panel">
            <div className="summary-header">
              <h3>Conversation Summary</h3>
              <button onClick={() => setShowSummary(false)} className="close-summary">
                <X size={20} />
              </button>
            </div>
            {isSummarizing ? (
              <div className="summary-loading">
                <Loader className="spinner" size={24} />
                <p>Generating summary...</p>
              </div>
            ) : (
              <div className="summary-content">
                <pre>{summary}</pre>
              </div>
            )}
          </div>
        )}

        <div className="input-area">
          <div className="input-container">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={`Type message as ${role}...`}
              disabled={isTranslating}
              className="message-input"
            />
            
            <div className="input-actions">
              <button
                className={`record-btn ${isRecording ? 'recording' : ''}`}
                onClick={isRecording ? stopRecording : startRecording}
              >
                {isRecording ? <Square size={20} /> : <Mic size={20} />}
              </button>
              
              <button
                className="send-btn"
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isTranslating}
              >
                {isTranslating ? <Loader className="spinner" size={20} /> : <Send size={20} />}
              </button>
            </div>
          </div>
          
          {messages.length > 0 && (
            <button className="clear-btn" onClick={clearConversation}>
              Clear Conversation
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
