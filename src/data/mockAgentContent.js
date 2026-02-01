// Simulated code output for Dev agent - Landing Page Epic + Auth Epic
export const devCodeSamples = {
  // Jira Auth tickets
  'AUTH-101': `// components/auth/LoginForm.jsx
import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';

export default function LoginForm({ onSuccess, onForgotPassword }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password, rememberMe }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Invalid credentials');
      }

      const { user } = await response.json();
      onSuccess?.(user);
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Email
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-12 py-3 bg-slate-800 border border-slate-700 rounded-lg"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="rounded"
          />
          <span className="text-sm text-slate-400">Remember me</span>
        </label>
        <button
          type="button"
          onClick={onForgotPassword}
          className="text-sm text-purple-400 hover:text-purple-300"
        >
          Forgot password?
        </button>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg"
      >
        {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Sign In'}
      </button>
    </form>
  );
}`,

  'AUTH-102': `// components/auth/OAuthButtons.jsx
import { useState } from 'react';

const OAUTH_PROVIDERS = {
  google: {
    name: 'Google',
    color: 'bg-white hover:bg-gray-100 text-gray-900',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
    ),
  },
  github: {
    name: 'GitHub',
    color: 'bg-gray-900 hover:bg-gray-800 text-white',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
};

export default function OAuthButtons() {
  const [loading, setLoading] = useState(null);

  const handleOAuth = (provider) => {
    setLoading(provider);
    // Redirect to OAuth flow
    const redirectUri = encodeURIComponent(window.location.origin + '/auth/callback');
    const state = crypto.randomUUID();
    sessionStorage.setItem('oauth_state', state);

    const urls = {
      google: \`https://accounts.google.com/o/oauth2/v2/auth?client_id=\${GOOGLE_CLIENT_ID}&redirect_uri=\${redirectUri}&response_type=code&scope=email%20profile&state=\${state}\`,
      github: \`https://github.com/login/oauth/authorize?client_id=\${GITHUB_CLIENT_ID}&redirect_uri=\${redirectUri}&scope=user:email&state=\${state}\`,
    };

    window.location.href = urls[provider];
  };

  return (
    <div className="space-y-3">
      {Object.entries(OAUTH_PROVIDERS).map(([key, provider]) => (
        <button
          key={key}
          onClick={() => handleOAuth(key)}
          disabled={loading === key}
          className={\`w-full flex items-center justify-center gap-3 py-3 rounded-lg font-medium transition-colors \${provider.color}\`}
        >
          {provider.icon}
          Continue with {provider.name}
        </button>
      ))}
    </div>
  );
}`,

  'AUTH-103': `// components/auth/PasswordResetFlow.jsx
import { useState } from 'react';
import { Mail, Lock, Check, ArrowLeft, Loader2 } from 'lucide-react';

export default function PasswordResetFlow({ onBack, onSuccess }) {
  const [stage, setStage] = useState('request'); // request, sent, reset, complete
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Check for token in URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get('token');
    if (urlToken) {
      setToken(urlToken);
      setStage('reset');
    }
  }, []);

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      // Always show success (don't reveal if email exists)
      setStage('sent');
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Reset failed');
      }

      setStage('complete');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (stage === 'complete') {
    return (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
          <Check className="w-8 h-8 text-green-400" />
        </div>
        <h2 className="text-xl font-semibold text-white">Password Reset!</h2>
        <p className="text-slate-400">You can now sign in with your new password.</p>
        <button onClick={onSuccess} className="w-full py-3 bg-purple-600 text-white rounded-lg">
          Sign In
        </button>
      </div>
    );
  }

  // ... rest of component for request and reset stages
}`,


  'LP-001': `// components/landing/HeroSection.jsx
import { useState } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import EmailSignupModal from './EmailSignupModal';
import ChatbotPanel from '../chatbot/ChatbotPanel';

export default function HeroSection() {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Headline */}
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
          Get in touch
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            {' '}your way
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
          Join our waitlist with a quick email signup, or chat with our
          assistant to tell us exactly how you'd like to connect.
        </p>

        {/* Dual CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setShowEmailModal(true)}
            className="group flex items-center justify-center gap-3 px-8 py-4 bg-white text-slate-900 rounded-xl font-semibold text-lg hover:bg-slate-100 transition-all hover:scale-105"
          >
            <Mail className="w-5 h-5" />
            Sign up with Email
          </button>

          <button
            onClick={() => setShowChatbot(true)}
            className="group flex items-center justify-center gap-3 px-8 py-4 bg-purple-600 text-white rounded-xl font-semibold text-lg hover:bg-purple-700 transition-all hover:scale-105 ring-2 ring-purple-400/50"
          >
            <MessageCircle className="w-5 h-5" />
            Chat with Us
          </button>
        </div>

        {/* Trust indicator */}
        <p className="text-sm text-slate-500 mt-8">
          Join 2,000+ people on our waitlist
        </p>
      </div>

      {/* Modals */}
      {showEmailModal && (
        <EmailSignupModal onClose={() => setShowEmailModal(false)} />
      )}
      {showChatbot && (
        <ChatbotPanel onClose={() => setShowChatbot(false)} />
      )}
    </section>
  );
}`,

  'LP-002': `// components/landing/EmailSignupForm.jsx
import { useState } from 'react';
import { Mail, Loader2, Check, AlertCircle } from 'lucide-react';

const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

export default function EmailSignupForm({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const validateEmail = (value) => {
    if (!value) return 'Email is required';
    if (!emailRegex.test(value)) return 'Please enter a valid email';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const error = validateEmail(email);
    if (error) {
      setErrorMessage(error);
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) throw new Error('Subscription failed');

      setStatus('success');
      onSuccess?.(email);
    } catch (err) {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
        <Check className="w-5 h-5 text-green-400" />
        <span className="text-green-300">You're on the list! We'll be in touch.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          aria-label="Email address"
          aria-invalid={status === 'error'}
          className={\`w-full pl-12 pr-4 py-4 bg-slate-800 border rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all \${
            status === 'error'
              ? 'border-red-500 focus:ring-red-500/50'
              : 'border-slate-700 focus:ring-purple-500/50 focus:border-purple-500'
          }\`}
        />
      </div>

      {status === 'error' && errorMessage && (
        <div className="flex items-center gap-2 text-red-400 text-sm" role="alert">
          <AlertCircle className="w-4 h-4" />
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full py-4 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Joining...
          </>
        ) : (
          'Join Waitlist'
        )}
      </button>
    </form>
  );
}`,

  'LP-003': `// components/chatbot/ChatbotPanel.jsx
import { useState, useEffect, useRef } from 'react';
import { X, Send } from 'lucide-react';
import ChatMessage from './ChatMessage';
import TypingIndicator from './TypingIndicator';
import QuickReplies from './QuickReplies';

const CONVERSATION_FLOW = {
  greeting: {
    message: "Hi there! 👋 I'm here to help you get connected with our team.",
    next: 'askContact',
    delay: 1000,
  },
  askContact: {
    message: "How would you like us to contact you?",
    quickReplies: ['Email', 'Phone', 'SMS', 'Any works!'],
    next: 'collectContact',
  },
  collectContact: {
    getMessage: (preference) => \`Great choice! What's your \${preference.toLowerCase()}?\`,
    next: 'askHelp',
  },
  askHelp: {
    message: "Perfect! Now, what can I help you with today?",
    next: 'complete',
  },
  complete: {
    message: "Thanks so much! We've got your info and will reach out soon. Have a great day! 🎉",
  },
};

export default function ChatbotPanel({ onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [stage, setStage] = useState('greeting');
  const [isTyping, setIsTyping] = useState(false);
  const [contactPreference, setContactPreference] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Initial greeting
    sendBotMessage(CONVERSATION_FLOW.greeting.message, CONVERSATION_FLOW.greeting.delay);
    setTimeout(() => {
      setStage('askContact');
      sendBotMessage(CONVERSATION_FLOW.askContact.message, 500);
    }, 2000);
  }, []);

  const sendBotMessage = (text, delay = 1000) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'bot', text }]);
      setIsTyping(false);
    }, delay);
  };

  const handleQuickReply = (reply) => {
    setMessages(prev => [...prev, { type: 'user', text: reply }]);
    setContactPreference(reply);
    setStage('collectContact');

    const msg = CONVERSATION_FLOW.collectContact.getMessage(reply);
    sendBotMessage(msg);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { type: 'user', text: input }]);
    setInput('');

    if (stage === 'collectContact') {
      setStage('askHelp');
      sendBotMessage(CONVERSATION_FLOW.askHelp.message);
    } else if (stage === 'askHelp') {
      setStage('complete');
      sendBotMessage(CONVERSATION_FLOW.complete.message);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-slate-900 border-l border-slate-700 flex flex-col shadow-2xl z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold text-white">Chat with Us</h2>
        <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg">
          <X className="w-5 h-5 text-slate-400" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <ChatMessage key={i} type={msg.type} text={msg.text} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies */}
      {stage === 'askContact' && !isTyping && (
        <QuickReplies
          options={CONVERSATION_FLOW.askContact.quickReplies}
          onSelect={handleQuickReply}
        />
      )}

      {/* Input */}
      {stage !== 'complete' && stage !== 'askContact' && (
        <div className="p-4 border-t border-slate-700">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="p-3 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 rounded-xl transition-colors"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}`,

  'LP-004': `// components/chatbot/ConversationState.js
// State machine for contact preference collection

export const CONTACT_OPTIONS = {
  email: {
    label: 'Email',
    icon: 'Mail',
    prompt: "What's your email address?",
    validate: (value) => {
      const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      if (!emailRegex.test(value)) return 'Please enter a valid email';
      return null;
    },
  },
  phone: {
    label: 'Phone',
    icon: 'Phone',
    prompt: "What's your phone number?",
    validate: (value) => {
      const phoneRegex = /^[\\d\\s\\-\\+\\(\\)]{10,}$/;
      if (!phoneRegex.test(value)) return 'Please enter a valid phone number';
      return null;
    },
  },
  sms: {
    label: 'SMS',
    icon: 'MessageSquare',
    prompt: "What's your mobile number for texts?",
    validate: (value) => {
      const phoneRegex = /^[\\d\\s\\-\\+\\(\\)]{10,}$/;
      if (!phoneRegex.test(value)) return 'Please enter a valid mobile number';
      return null;
    },
  },
  any: {
    label: 'Any works!',
    icon: 'Sparkles',
    prompt: "Great! What's the best way to reach you?",
    validate: () => null, // Accept anything
  },
};

// components/chatbot/ContactPreferenceStep.jsx
import { Mail, Phone, MessageSquare, Sparkles } from 'lucide-react';

const iconMap = {
  Mail, Phone, MessageSquare, Sparkles,
};

export default function ContactPreferenceStep({ onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      {Object.entries(CONTACT_OPTIONS).map(([key, option]) => {
        const Icon = iconMap[option.icon];
        return (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/30 rounded-full text-purple-300 transition-colors"
          >
            <Icon className="w-4 h-4" />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

// components/chatbot/HelpRequestStep.jsx
export function HelpRequestStep({ onSubmit }) {
  const [request, setRequest] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (request.length < 10) {
      setError('Please tell us a bit more (at least 10 characters)');
      return;
    }
    setError('');
    onSubmit(request);
  };

  return (
    <div className="p-4 space-y-3">
      <textarea
        value={request}
        onChange={(e) => setRequest(e.target.value)}
        placeholder="I'm looking for help with..."
        className="w-full h-24 px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none"
      />
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <button
        onClick={handleSubmit}
        className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors"
      >
        Send
      </button>
    </div>
  );
}`,

  'LP-005': `// services/submissionService.js
const API_BASE = '/api';
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;

// IndexedDB for offline support
const DB_NAME = 'landing_submissions';
const STORE_NAME = 'pending';

async function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
    };
  });
}

async function queueOffline(type, data) {
  const db = await openDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  store.add({ type, data, createdAt: Date.now() });
  return new Promise((resolve) => { tx.oncomplete = resolve; });
}

async function retryWithBackoff(fn, retries = MAX_RETRIES) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise(r => setTimeout(r, RETRY_DELAY * Math.pow(2, i)));
    }
  }
}

export async function submitEmail(email) {
  const submit = async () => {
    const response = await fetch(\`\${API_BASE}/subscribe\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, timestamp: Date.now() }),
    });
    if (!response.ok) throw new Error('Submission failed');
    return response.json();
  };

  try {
    return await retryWithBackoff(submit);
  } catch (err) {
    if (!navigator.onLine) {
      await queueOffline('email', { email });
      return { success: true, queued: true };
    }
    throw err;
  }
}

export async function submitConversation(data) {
  const submit = async () => {
    const response = await fetch(\`\${API_BASE}/conversations\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contactPreference: data.preference,
        contactValue: data.contact,
        helpRequest: data.request,
        timestamp: Date.now(),
      }),
    });
    if (!response.ok) throw new Error('Submission failed');
    return response.json();
  };

  try {
    return await retryWithBackoff(submit);
  } catch (err) {
    if (!navigator.onLine) {
      await queueOffline('conversation', data);
      return { success: true, queued: true };
    }
    throw err;
  }
}

// Sync offline submissions when back online
export async function syncOffline() {
  const db = await openDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  const items = await new Promise((resolve) => {
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
  });

  for (const item of items) {
    try {
      if (item.type === 'email') {
        await submitEmail(item.data.email);
      } else {
        await submitConversation(item.data);
      }
      store.delete(item.id);
    } catch (err) {
      console.error('Sync failed for item:', item.id);
    }
  }
}

// Listen for online events
if (typeof window !== 'undefined') {
  window.addEventListener('online', syncOffline);
}`,
}

// Simulated test output for QA agent - Landing Page Epic + Auth Epic
export const qaTestResults = {
  // Jira Auth tickets
  'AUTH-101': {
    summary: { total: 14, passed: 14, failed: 0, skipped: 0, duration: '1.8s' },
    coverage: { statements: 92, branches: 86, functions: 95, lines: 91 },
    tests: [
      { name: 'Login form renders email input', status: 'passed' },
      { name: 'Login form renders password input', status: 'passed' },
      { name: 'Password visibility toggle works', status: 'passed' },
      { name: 'Remember me checkbox toggles', status: 'passed' },
      { name: 'Forgot password link clickable', status: 'passed' },
      { name: 'Valid credentials login succeeds', status: 'passed' },
      { name: 'Invalid credentials show error', status: 'passed' },
      { name: 'Loading state shows during submit', status: 'passed' },
      { name: 'Form validation prevents empty submit', status: 'passed' },
      { name: 'Session persists with remember me', status: 'passed' },
      { name: 'Session expires without remember me', status: 'passed' },
      { name: 'Password not logged to console', status: 'passed' },
      { name: 'CSRF token included in request', status: 'passed' },
      { name: 'Rate limiting after 5 failures', status: 'passed' },
    ],
  },

  'AUTH-102': {
    summary: { total: 12, passed: 11, failed: 1, skipped: 0, duration: '2.4s' },
    coverage: { statements: 88, branches: 82, functions: 90, lines: 87 },
    tests: [
      { name: 'Google OAuth button renders', status: 'passed' },
      { name: 'GitHub OAuth button renders', status: 'passed' },
      { name: 'Google OAuth redirects correctly', status: 'passed' },
      { name: 'GitHub OAuth redirects correctly', status: 'passed' },
      { name: 'State parameter is generated', status: 'passed' },
      { name: 'State parameter is validated on callback', status: 'passed' },
      { name: 'New user account created on first OAuth', status: 'passed' },
      { name: 'Existing account linked on OAuth', status: 'passed' },
      { name: 'User cancel handled gracefully', status: 'passed' },
      { name: 'OAuth token stored securely', status: 'passed' },
      { name: 'Email verification on new account', status: 'failed', error: 'Email not sent' },
      { name: 'Profile data populated from OAuth', status: 'passed' },
    ],
  },

  'AUTH-103': {
    summary: { total: 16, passed: 16, failed: 0, skipped: 0, duration: '2.1s' },
    coverage: { statements: 94, branches: 90, functions: 96, lines: 93 },
    tests: [
      { name: 'Request form renders email input', status: 'passed' },
      { name: 'Submit triggers email send', status: 'passed' },
      { name: 'Same response for any email', status: 'passed' },
      { name: 'Token link in email is valid', status: 'passed' },
      { name: 'Token expires after 1 hour', status: 'passed' },
      { name: 'Expired token is rejected', status: 'passed' },
      { name: 'Used token is rejected', status: 'passed' },
      { name: 'Reset form validates password match', status: 'passed' },
      { name: 'Password strength requirements enforced', status: 'passed' },
      { name: 'Successful reset updates password', status: 'passed' },
      { name: 'All sessions invalidated after reset', status: 'passed' },
      { name: 'User redirected to login on success', status: 'passed' },
      { name: 'Rate limiting on request endpoint', status: 'passed' },
      { name: 'No email enumeration possible', status: 'passed' },
      { name: 'Password not logged', status: 'passed' },
      { name: 'Token is cryptographically random', status: 'passed' },
    ],
  },


  'LP-001': {
    summary: {
      total: 16,
      passed: 16,
      failed: 0,
      skipped: 0,
      duration: '2.1s',
    },
    coverage: {
      statements: 94,
      branches: 88,
      functions: 100,
      lines: 93,
    },
    tests: [
      { name: 'HeroSection renders headline correctly', status: 'passed' },
      { name: 'HeroSection renders subheadline', status: 'passed' },
      { name: 'Email CTA button is visible', status: 'passed' },
      { name: 'Chat CTA button is visible', status: 'passed' },
      { name: 'Email button opens modal on click', status: 'passed' },
      { name: 'Chat button opens chatbot panel', status: 'passed' },
      { name: 'Hero has proper heading hierarchy (h1)', status: 'passed' },
      { name: 'Buttons have accessible labels', status: 'passed' },
      { name: 'Focus indicators are visible', status: 'passed' },
      { name: 'Keyboard navigation works', status: 'passed' },
      { name: 'Layout is responsive at mobile breakpoint', status: 'passed' },
      { name: 'Layout is responsive at tablet breakpoint', status: 'passed' },
      { name: 'Animations render without jank', status: 'passed' },
      { name: 'Buttons have proper contrast ratio', status: 'passed' },
      { name: 'Modal closes on backdrop click', status: 'passed' },
      { name: 'Chatbot closes on X button', status: 'passed' },
    ],
  },

  'LP-002': {
    summary: {
      total: 18,
      passed: 17,
      failed: 1,
      skipped: 0,
      duration: '2.8s',
    },
    coverage: {
      statements: 91,
      branches: 85,
      functions: 95,
      lines: 90,
    },
    tests: [
      { name: 'Form renders email input', status: 'passed' },
      { name: 'Form renders submit button', status: 'passed' },
      { name: 'Valid email passes validation', status: 'passed' },
      { name: 'Invalid email shows error', status: 'passed' },
      { name: 'Empty email shows required error', status: 'passed' },
      { name: 'Submit button disabled during loading', status: 'passed' },
      { name: 'Loading spinner shows during submission', status: 'passed' },
      { name: 'Success state renders on 200 response', status: 'passed' },
      { name: 'Error state renders on API failure', status: 'passed' },
      { name: 'Form has proper label association', status: 'passed' },
      { name: 'ARIA live region announces errors', status: 'passed' },
      { name: 'Focus moves to error on invalid submit', status: 'passed' },
      { name: 'Enter key submits form', status: 'passed' },
      { name: 'Very long email is handled', status: 'passed' },
      { name: 'Special characters in email work', status: 'passed' },
      { name: 'Double submission is prevented', status: 'passed' },
      { name: 'Retry works after network error', status: 'failed', error: 'Retry button not appearing after timeout' },
      { name: 'Success callback is called', status: 'passed' },
    ],
  },

  'LP-003': {
    summary: {
      total: 22,
      passed: 22,
      failed: 0,
      skipped: 0,
      duration: '3.4s',
    },
    coverage: {
      statements: 96,
      branches: 92,
      functions: 100,
      lines: 95,
    },
    tests: [
      { name: 'ChatbotPanel opens with animation', status: 'passed' },
      { name: 'ChatbotPanel closes on X click', status: 'passed' },
      { name: 'Initial greeting message appears', status: 'passed' },
      { name: 'Typing indicator shows during delay', status: 'passed' },
      { name: 'Bot messages render left-aligned', status: 'passed' },
      { name: 'User messages render right-aligned', status: 'passed' },
      { name: 'Quick reply buttons appear for contact', status: 'passed' },
      { name: 'Clicking quick reply sends message', status: 'passed' },
      { name: 'Text input appears after quick reply', status: 'passed' },
      { name: 'Send button submits message', status: 'passed' },
      { name: 'Enter key sends message', status: 'passed' },
      { name: 'Conversation progresses through stages', status: 'passed' },
      { name: 'Complete message shows at end', status: 'passed' },
      { name: 'Messages scroll into view', status: 'passed' },
      { name: 'Focus trapped in panel when open', status: 'passed' },
      { name: 'Escape key closes panel', status: 'passed' },
      { name: 'Screen reader announces new messages', status: 'passed' },
      { name: 'Panel is responsive at mobile width', status: 'passed' },
      { name: 'Empty message cannot be sent', status: 'passed' },
      { name: 'Long messages wrap correctly', status: 'passed' },
      { name: 'Special characters render safely', status: 'passed' },
      { name: 'Emoji render correctly', status: 'passed' },
    ],
  },

  'LP-004': {
    summary: {
      total: 20,
      passed: 19,
      failed: 1,
      skipped: 0,
      duration: '2.9s',
    },
    coverage: {
      statements: 89,
      branches: 84,
      functions: 92,
      lines: 88,
    },
    tests: [
      { name: 'Contact preference buttons render', status: 'passed' },
      { name: 'All four options are visible', status: 'passed' },
      { name: 'Email option triggers email flow', status: 'passed' },
      { name: 'Phone option triggers phone flow', status: 'passed' },
      { name: 'SMS option triggers SMS flow', status: 'passed' },
      { name: 'Any option triggers generic flow', status: 'passed' },
      { name: 'Email validation catches invalid format', status: 'passed' },
      { name: 'Phone validation catches invalid format', status: 'passed' },
      { name: 'Valid email advances conversation', status: 'passed' },
      { name: 'Valid phone advances conversation', status: 'passed' },
      { name: 'Help request prompt appears', status: 'passed' },
      { name: 'Short help request shows error', status: 'passed' },
      { name: 'Valid help request completes flow', status: 'passed' },
      { name: 'User can change preference mid-flow', status: 'failed', error: 'Back button not implemented' },
      { name: 'Long help request is accepted', status: 'passed' },
      { name: 'Special characters in request work', status: 'passed' },
      { name: 'Whitespace-only request rejected', status: 'passed' },
      { name: 'Validation errors clear on valid input', status: 'passed' },
      { name: 'Icons render for each option', status: 'passed' },
      { name: 'Buttons have hover states', status: 'passed' },
    ],
  },

  'LP-005': {
    summary: {
      total: 24,
      passed: 23,
      failed: 0,
      skipped: 1,
      duration: '4.2s',
    },
    coverage: {
      statements: 87,
      branches: 82,
      functions: 90,
      lines: 86,
    },
    tests: [
      { name: 'submitEmail sends POST request', status: 'passed' },
      { name: 'submitEmail includes timestamp', status: 'passed' },
      { name: 'submitEmail handles 200 response', status: 'passed' },
      { name: 'submitEmail retries on failure', status: 'passed' },
      { name: 'Retry uses exponential backoff', status: 'passed' },
      { name: 'submitEmail queues when offline', status: 'passed' },
      { name: 'submitConversation sends all fields', status: 'passed' },
      { name: 'submitConversation handles 200', status: 'passed' },
      { name: 'submitConversation retries on failure', status: 'passed' },
      { name: 'submitConversation queues offline', status: 'passed' },
      { name: 'IndexedDB creates store correctly', status: 'passed' },
      { name: 'Offline queue stores submissions', status: 'passed' },
      { name: 'syncOffline processes queue', status: 'passed' },
      { name: 'syncOffline removes synced items', status: 'passed' },
      { name: 'Online event triggers sync', status: 'passed' },
      { name: 'Failed sync items remain in queue', status: 'passed' },
      { name: 'Network timeout handled', status: 'passed' },
      { name: 'Server 500 triggers retry', status: 'passed' },
      { name: 'Invalid response handled gracefully', status: 'passed' },
      { name: 'Concurrent submissions work', status: 'passed' },
      { name: 'Rate limiting respected', status: 'skipped', reason: 'Requires rate limit headers from server' },
      { name: 'Timestamps are accurate', status: 'passed' },
      { name: 'Empty data rejected', status: 'passed' },
      { name: 'XSS in data is escaped', status: 'passed' },
    ],
  },
}

// Simulated security analysis for Security agent - Landing Page Epic + Auth Epic
export const securityAnalysis = {
  // Jira Auth tickets
  'AUTH-101': {
    riskLevel: 'high',
    findings: [
      {
        severity: 'critical',
        title: 'Password hashing required',
        description: 'Passwords must be hashed with bcrypt before storage.',
        recommendation: 'Use bcrypt with cost factor 12.',
        status: 'passed',
      },
      {
        severity: 'high',
        title: 'Brute force protection',
        description: 'Login endpoint needs rate limiting and account lockout.',
        recommendation: 'Lock account after 5 failed attempts for 15 minutes.',
        status: 'passed',
      },
      {
        severity: 'high',
        title: 'Secure session tokens',
        description: 'Session tokens must be cryptographically random.',
        recommendation: 'Use crypto.randomBytes(32) for token generation.',
        status: 'passed',
      },
    ],
    checklist: [
      { item: 'Passwords hashed with bcrypt', passed: true },
      { item: 'Rate limiting on login', passed: true },
      { item: 'Account lockout implemented', passed: true },
      { item: 'Secure cookie flags set', passed: true },
      { item: 'CSRF protection active', passed: true },
    ],
  },

  'AUTH-102': {
    riskLevel: 'medium',
    findings: [
      {
        severity: 'high',
        title: 'OAuth state validation',
        description: 'State parameter must be validated to prevent CSRF.',
        recommendation: 'Generate random state, store in session, validate on callback.',
        status: 'passed',
      },
      {
        severity: 'medium',
        title: 'Token storage security',
        description: 'OAuth tokens should be encrypted at rest.',
        recommendation: 'Encrypt tokens before database storage.',
        status: 'needs-fix',
      },
      {
        severity: 'medium',
        title: 'Minimal OAuth scopes',
        description: 'Request only necessary permissions from OAuth providers.',
        recommendation: 'Only request email and basic profile scopes.',
        status: 'passed',
      },
    ],
    checklist: [
      { item: 'State parameter validated', passed: true },
      { item: 'Tokens encrypted at rest', passed: false },
      { item: 'Minimal scopes requested', passed: true },
      { item: 'Email verified before linking', passed: true },
      { item: 'HTTPS for all OAuth flows', passed: true },
    ],
  },

  'AUTH-103': {
    riskLevel: 'high',
    findings: [
      {
        severity: 'critical',
        title: 'Token security',
        description: 'Reset tokens must be cryptographically random and single-use.',
        recommendation: 'Use 256-bit random tokens, invalidate after use.',
        status: 'passed',
      },
      {
        severity: 'high',
        title: 'Timing attack prevention',
        description: 'Use constant-time comparison for token validation.',
        recommendation: 'Use crypto.timingSafeEqual for token comparison.',
        status: 'passed',
      },
      {
        severity: 'medium',
        title: 'Email enumeration prevention',
        description: 'Response should be identical whether email exists or not.',
        recommendation: 'Always return "If email exists, reset link sent".',
        status: 'passed',
      },
    ],
    checklist: [
      { item: 'Tokens cryptographically random', passed: true },
      { item: 'Tokens single-use', passed: true },
      { item: 'Tokens expire (1 hour)', passed: true },
      { item: 'No email enumeration', passed: true },
      { item: 'Sessions invalidated on reset', passed: true },
    ],
  },


  'LP-001': {
    riskLevel: 'low',
    findings: [
      {
        severity: 'low',
        title: 'CSP headers recommended',
        description: 'Content Security Policy headers should be configured to prevent XSS and content injection.',
        recommendation: "Add CSP headers: default-src 'self'; script-src 'self'",
        status: 'acceptable',
      },
      {
        severity: 'info',
        title: 'No sensitive data exposure',
        description: 'Hero section contains only static content with no user data.',
        recommendation: 'No action required.',
        status: 'passed',
      },
    ],
    checklist: [
      { item: 'CSP headers configured', passed: true },
      { item: 'No inline scripts', passed: true },
      { item: 'Links have rel="noopener"', passed: true },
      { item: 'No sensitive data in source', passed: true },
    ],
  },

  'LP-002': {
    riskLevel: 'medium',
    findings: [
      {
        severity: 'medium',
        title: 'Rate limiting required',
        description: 'Email signup endpoint needs rate limiting to prevent abuse.',
        recommendation: 'Implement rate limiting: max 5 signups per IP per hour.',
        status: 'needs-fix',
      },
      {
        severity: 'medium',
        title: 'Input sanitization needed',
        description: 'Email input should be sanitized before storage to prevent injection.',
        recommendation: 'Escape special characters and validate email format server-side.',
        status: 'needs-fix',
      },
      {
        severity: 'low',
        title: 'Honeypot field recommended',
        description: 'Add hidden honeypot field to catch automated submissions.',
        recommendation: 'Add invisible field that bots will fill but humans won\'t.',
        status: 'acceptable',
      },
    ],
    checklist: [
      { item: 'Email format validated', passed: true },
      { item: 'Server-side validation', passed: false },
      { item: 'Rate limiting active', passed: false },
      { item: 'CSRF protection', passed: true },
      { item: 'Honeypot implemented', passed: false },
    ],
  },

  'LP-003': {
    riskLevel: 'medium',
    findings: [
      {
        severity: 'high',
        title: 'XSS prevention in messages',
        description: 'User messages must be escaped before rendering to prevent XSS.',
        recommendation: 'Use textContent or React\'s default escaping. Never use dangerouslySetInnerHTML.',
        status: 'needs-fix',
      },
      {
        severity: 'medium',
        title: 'PII handling in localStorage',
        description: 'Conversation state should not persist sensitive data in localStorage.',
        recommendation: 'Only store conversation stage, not actual user inputs.',
        status: 'acceptable',
      },
      {
        severity: 'low',
        title: 'Console logging cleanup',
        description: 'Ensure conversation messages are not logged to browser console.',
        recommendation: 'Remove or guard console.log statements in production.',
        status: 'acceptable',
      },
    ],
    checklist: [
      { item: 'Messages escaped in render', passed: true },
      { item: 'No innerHTML usage', passed: true },
      { item: 'No PII in localStorage', passed: true },
      { item: 'Console logs removed', passed: true },
      { item: 'Unique conversation IDs', passed: true },
    ],
  },

  'LP-004': {
    riskLevel: 'high',
    findings: [
      {
        severity: 'high',
        title: 'PII requires encryption',
        description: 'Collected email addresses and phone numbers are PII and need protection.',
        recommendation: 'Encrypt PII in transit (HTTPS) and at rest. Implement access controls.',
        status: 'needs-fix',
      },
      {
        severity: 'high',
        title: 'Phone number masking',
        description: 'Display phone numbers with partial masking to prevent exposure.',
        recommendation: 'Show only last 4 digits in UI: ***-***-1234',
        status: 'needs-fix',
      },
      {
        severity: 'medium',
        title: 'Consent collection',
        description: 'Must obtain explicit consent before collecting contact information.',
        recommendation: 'Add checkbox: "I agree to be contacted using the method I selected"',
        status: 'needs-fix',
      },
      {
        severity: 'medium',
        title: 'Data retention policy',
        description: 'Users should be informed how long their data is retained.',
        recommendation: 'Display link to privacy policy before collection.',
        status: 'acceptable',
      },
    ],
    checklist: [
      { item: 'HTTPS enforced', passed: true },
      { item: 'PII encrypted in transit', passed: true },
      { item: 'Phone numbers masked', passed: false },
      { item: 'Consent checkbox', passed: false },
      { item: 'Privacy policy link', passed: false },
    ],
  },

  'LP-005': {
    riskLevel: 'medium',
    findings: [
      {
        severity: 'high',
        title: 'API authentication required',
        description: 'Public API endpoints need protection against abuse.',
        recommendation: 'Implement API key or HMAC signing for requests.',
        status: 'needs-fix',
      },
      {
        severity: 'medium',
        title: 'IndexedDB data encryption',
        description: 'Offline queued data contains PII and should be encrypted.',
        recommendation: 'Use Web Crypto API to encrypt data before storing in IndexedDB.',
        status: 'needs-fix',
      },
      {
        severity: 'medium',
        title: 'Rate limiting (client + server)',
        description: 'Both client and server should enforce rate limits.',
        recommendation: 'Client: debounce submissions. Server: 429 responses with retry-after.',
        status: 'acceptable',
      },
      {
        severity: 'low',
        title: 'CORS configuration',
        description: 'API should only accept requests from authorized origins.',
        recommendation: 'Configure Access-Control-Allow-Origin for production domain only.',
        status: 'acceptable',
      },
    ],
    checklist: [
      { item: 'HTTPS only', passed: true },
      { item: 'API requests signed', passed: false },
      { item: 'IndexedDB encrypted', passed: false },
      { item: 'Rate limiting active', passed: true },
      { item: 'CORS configured', passed: true },
      { item: 'No secrets in client', passed: true },
    ],
  },
}
