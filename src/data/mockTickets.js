// Landing Page Epic: Email & Chatbot Collection
// A cohesive set of 5 tickets that tell a complete story

// Jira Epic: User Authentication System
export const mockJiraTickets = [
  {
    id: 'AUTH-101',
    source: 'jira',
    title: 'Implement user login with email/password',
    description: 'Create a secure login form with email and password authentication. Include remember me functionality, forgot password link, and proper error messaging for invalid credentials.',
    priority: 'high',
    assignee: 'Unassigned',
    status: 'queued',
    storyPoints: 5,
    epic: 'User Authentication',
    createdAt: '2024-01-15T08:00:00Z',
    subTickets: {
      dev: { type: 'dev', status: 'pending', aiPlan: '', userNotes: '', output: '' },
      qa: { type: 'qa', status: 'pending', aiPlan: '', userNotes: '', output: '' },
      security: { type: 'security', status: 'pending', aiPlan: '', userNotes: '', output: '' },
    },
  },
  {
    id: 'AUTH-102',
    source: 'jira',
    title: 'Add OAuth2 social login (Google, GitHub)',
    description: 'Integrate OAuth2 authentication for Google and GitHub. Users should be able to sign in with one click and have their account automatically created or linked.',
    priority: 'high',
    assignee: 'Unassigned',
    status: 'queued',
    storyPoints: 8,
    epic: 'User Authentication',
    createdAt: '2024-01-15T09:00:00Z',
    subTickets: {
      dev: { type: 'dev', status: 'pending', aiPlan: '', userNotes: '', output: '' },
      qa: { type: 'qa', status: 'pending', aiPlan: '', userNotes: '', output: '' },
      security: { type: 'security', status: 'pending', aiPlan: '', userNotes: '', output: '' },
    },
  },
  {
    id: 'AUTH-103',
    source: 'jira',
    title: 'Build password reset flow',
    description: 'Create a complete password reset flow: request reset via email, send secure token link, validate token, and allow user to set new password with confirmation.',
    priority: 'medium',
    assignee: 'Unassigned',
    status: 'queued',
    storyPoints: 5,
    epic: 'User Authentication',
    createdAt: '2024-01-15T10:00:00Z',
    subTickets: {
      dev: { type: 'dev', status: 'pending', aiPlan: '', userNotes: '', output: '' },
      qa: { type: 'qa', status: 'pending', aiPlan: '', userNotes: '', output: '' },
      security: { type: 'security', status: 'pending', aiPlan: '', userNotes: '', output: '' },
    },
  },
]

export const mockLinearTickets = [
  {
    id: 'LP-001',
    source: 'linear',
    title: 'Create hero section with dual CTA (email + chat)',
    description: 'Build the main hero section for the landing page with two clear call-to-action paths: a quick email signup button and a "Chat with us" button that opens the chatbot. The hero should be visually compelling with a clear value proposition.',
    priority: 'high',
    assignee: 'Unassigned',
    status: 'queued',
    storyPoints: 5,
    epic: 'Landing Page with Email & Chatbot',
    createdAt: '2024-01-16T08:00:00Z',
    subTickets: {
      dev: {
        type: 'dev',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
      qa: {
        type: 'qa',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
      security: {
        type: 'security',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
    },
  },
  {
    id: 'LP-002',
    source: 'linear',
    title: 'Build email signup form with validation',
    description: 'Create a clean email signup form component with real-time validation. Include email format validation, loading states, success/error feedback, and proper accessibility. The form should submit to our API endpoint.',
    priority: 'high',
    assignee: 'Unassigned',
    status: 'queued',
    storyPoints: 5,
    epic: 'Landing Page with Email & Chatbot',
    createdAt: '2024-01-16T09:00:00Z',
    subTickets: {
      dev: {
        type: 'dev',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
      qa: {
        type: 'qa',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
      security: {
        type: 'security',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
    },
  },
  {
    id: 'LP-003',
    source: 'linear',
    title: 'Create chatbot UI with conversation flow',
    description: 'Build the chatbot interface component with message bubbles, typing indicators, and smooth animations. The bot should follow a conversational flow: greeting → ask contact preference → collect their request/need → thank them.',
    priority: 'high',
    assignee: 'Unassigned',
    status: 'queued',
    storyPoints: 8,
    epic: 'Landing Page with Email & Chatbot',
    createdAt: '2024-01-16T10:00:00Z',
    subTickets: {
      dev: {
        type: 'dev',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
      qa: {
        type: 'qa',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
      security: {
        type: 'security',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
    },
  },
  {
    id: 'LP-004',
    source: 'linear',
    title: 'Implement contact preference collection in bot',
    description: 'Add the conversation logic for collecting user contact preferences. Bot should ask "How would you like to be contacted?" with options (email, phone, SMS, etc.) and then "What can I help you with?" to collect their request.',
    priority: 'medium',
    assignee: 'Unassigned',
    status: 'queued',
    storyPoints: 5,
    epic: 'Landing Page with Email & Chatbot',
    createdAt: '2024-01-16T11:00:00Z',
    subTickets: {
      dev: {
        type: 'dev',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
      qa: {
        type: 'qa',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
      security: {
        type: 'security',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
    },
  },
  {
    id: 'LP-005',
    source: 'linear',
    title: 'Store submissions and send to backend API',
    description: 'Implement the API integration layer for both email signups and chatbot conversations. Create services to POST data to backend, handle responses, implement retry logic, and store submissions locally for offline support.',
    priority: 'medium',
    assignee: 'Unassigned',
    status: 'queued',
    storyPoints: 5,
    epic: 'Landing Page with Email & Chatbot',
    createdAt: '2024-01-16T12:00:00Z',
    subTickets: {
      dev: {
        type: 'dev',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
      qa: {
        type: 'qa',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
      security: {
        type: 'security',
        status: 'pending',
        aiPlan: '',
        userNotes: '',
        output: '',
      },
    },
  },
]

export const mockTickets = [...mockJiraTickets, ...mockLinearTickets]

// AI Plans to be generated via typing animation
export const aiPlans = {
  'LP-001': {
    dev: `## Implementation Plan

1. **Hero Component Structure**
   - Create \`components/landing/HeroSection.jsx\`
   - Full-viewport height with gradient background
   - Responsive layout using Tailwind CSS

2. **Content Layout**
   - Headline: "Get in touch your way"
   - Subheadline explaining both contact options
   - Two CTA buttons side-by-side

3. **Dual CTA Buttons**
   - "Sign up with Email" → Opens email modal
   - "Chat with Us" → Opens chatbot panel
   - Both buttons with distinct visual hierarchy

4. **Animations**
   - Fade-in on page load
   - Subtle hover effects on buttons
   - Smooth transitions between states`,

    qa: `## Test Plan

### Unit Tests
- [ ] HeroSection renders correctly
- [ ] CTA buttons are clickable
- [ ] Email modal opens on button click
- [ ] Chatbot panel opens on button click

### Visual Tests
- [ ] Hero displays correctly at all breakpoints
- [ ] Buttons have proper contrast ratios
- [ ] Animations render smoothly

### Accessibility Tests
- [ ] Proper heading hierarchy (h1)
- [ ] Focus indicators visible
- [ ] Screen reader announces CTAs
- [ ] Keyboard navigation works

### E2E Tests
- [ ] Complete email signup path
- [ ] Complete chatbot path
- [ ] Back button behavior`,

    security: `## Security Analysis

### Risk Assessment
| Risk | Severity | Mitigation |
|------|----------|------------|
| Clickjacking | Low | X-Frame-Options header |
| Content injection | Low | CSP headers |

### Notes
Hero section is static content with minimal security surface. Main concerns:
- Ensure CTA links don't expose internal paths
- No user input processed directly

### Security Checklist
- [ ] CSP headers configured
- [ ] No sensitive data in source
- [ ] Links use proper rel attributes`,
  },

  'LP-002': {
    dev: `## Implementation Plan

1. **Form Component**
   - Create \`components/landing/EmailSignupForm.jsx\`
   - Single email input with submit button
   - Clean, minimal design

2. **Validation Logic**
   - Real-time email format validation
   - Debounced validation (300ms)
   - Clear error messaging

3. **State Management**
   - Loading state during submission
   - Success state with confirmation
   - Error state with retry option

4. **API Integration**
   - POST to \`/api/subscribe\`
   - Handle 200/400/500 responses
   - Store email in local state on success

5. **Accessibility**
   - Proper label association
   - ARIA live regions for feedback
   - Focus management`,

    qa: `## Test Plan

### Unit Tests
- [ ] Form renders with input and button
- [ ] Valid email passes validation
- [ ] Invalid email shows error
- [ ] Submit button disabled during loading

### Integration Tests
- [ ] Successful submission to API
- [ ] Error handling on API failure
- [ ] Retry mechanism works

### E2E Tests
- [ ] Complete signup flow
- [ ] Validation feedback displays
- [ ] Success message appears

### Edge Cases
- [ ] Empty submission blocked
- [ ] Very long email handled
- [ ] Special characters in email
- [ ] Double submission prevented`,

    security: `## Security Analysis

### Risk Assessment
| Risk | Severity | Mitigation |
|------|----------|------------|
| Email harvesting | Medium | Rate limiting |
| XSS via email | Medium | Input sanitization |
| Spam submissions | Medium | Honeypot field |

### Required Mitigations
1. **Input Sanitization**: Escape email before storage
2. **Rate Limiting**: Max 5 submissions per IP per hour
3. **Honeypot**: Hidden field to catch bots
4. **CSRF Token**: Include token in form

### Security Checklist
- [ ] Email input sanitized
- [ ] Rate limiting implemented
- [ ] CSRF protection active
- [ ] No email reflected in response`,
  },

  'LP-003': {
    dev: `## Implementation Plan

1. **Chatbot Container**
   - Create \`components/chatbot/ChatbotPanel.jsx\`
   - Slide-in panel from right side
   - Header with close button

2. **Message Components**
   - \`ChatMessage.jsx\` for individual messages
   - Bot messages (left-aligned, gray)
   - User messages (right-aligned, blue)

3. **Conversation State Machine**
   - States: greeting, askContact, askHelp, complete
   - Transitions based on user responses
   - Store conversation in local state

4. **Typing Indicator**
   - Animated dots for bot "thinking"
   - 1-2 second delay before responses
   - Natural conversation pacing

5. **Input Area**
   - Text input or quick-reply buttons
   - Send button with enter key support
   - Disabled during bot typing`,

    qa: `## Test Plan

### Unit Tests
- [ ] ChatbotPanel opens/closes correctly
- [ ] Messages render in correct order
- [ ] Typing indicator shows during delay
- [ ] Quick-reply buttons work

### Integration Tests
- [ ] Conversation flow progresses correctly
- [ ] State transitions are valid
- [ ] User responses are captured

### E2E Tests
- [ ] Complete conversation flow
- [ ] Panel close saves state
- [ ] Reopen continues conversation

### Accessibility Tests
- [ ] Focus trapped in panel when open
- [ ] Screen reader announces messages
- [ ] Keyboard navigation works
- [ ] ARIA live region for new messages`,

    security: `## Security Analysis

### Risk Assessment
| Risk | Severity | Mitigation |
|------|----------|------------|
| XSS via user input | High | Sanitize all input |
| Message injection | Medium | Escape special chars |
| PII exposure | Medium | Don't log conversations |

### Required Mitigations
1. **Input Sanitization**: Escape all user messages
2. **Output Encoding**: Render messages as text, not HTML
3. **Session Management**: Unique conversation IDs
4. **PII Handling**: Don't persist sensitive data client-side

### Security Checklist
- [ ] Input sanitization active
- [ ] Messages rendered safely
- [ ] No sensitive data in localStorage
- [ ] Conversation not logged to console`,
  },

  'LP-004': {
    dev: `## Implementation Plan

1. **Contact Preference Step**
   - Quick-reply buttons for options:
     - "Email" / "Phone" / "SMS" / "Any"
   - Store selection in conversation state
   - Confirmation message after selection

2. **Help Request Step**
   - Free-text input for user's request
   - Prompt: "What can I help you with?"
   - Accept any text, min 10 characters

3. **Conversation Flow**
   \`\`\`
   Bot: "Hi! How would you like us to contact you?"
   [Email] [Phone] [SMS] [Any]

   User: [clicks Email]

   Bot: "Great! And what's your email?"
   User: types email

   Bot: "Thanks! What can I help you with?"
   User: types request

   Bot: "Got it! We'll be in touch soon."
   \`\`\`

4. **Validation**
   - Email/phone format validation
   - Request minimum length
   - Error prompts if invalid`,

    qa: `## Test Plan

### Unit Tests
- [ ] Contact preference buttons render
- [ ] Selection updates state
- [ ] Conditional input appears (email/phone)
- [ ] Help request accepts text

### Integration Tests
- [ ] Full flow with email selection
- [ ] Full flow with phone selection
- [ ] Full flow with SMS selection
- [ ] Validation errors display

### E2E Tests
- [ ] Complete email path
- [ ] Complete phone path
- [ ] Invalid input handling
- [ ] Back/restart conversation

### Edge Cases
- [ ] User changes preference mid-flow
- [ ] Very long help request
- [ ] Special characters in request
- [ ] Empty request blocked`,

    security: `## Security Analysis

### Risk Assessment
| Risk | Severity | Mitigation |
|------|----------|------------|
| PII collection | High | Secure transmission |
| Phone number exposure | High | Mask in UI |
| Data validation bypass | Medium | Server-side validation |

### Required Mitigations
1. **PII Protection**: Encrypt before storage
2. **Phone Masking**: Show only last 4 digits
3. **Server Validation**: Validate all data server-side
4. **Consent**: Explicit opt-in before collection

### Security Checklist
- [ ] HTTPS for all submissions
- [ ] PII encrypted in transit
- [ ] Phone numbers masked
- [ ] Consent checkbox included
- [ ] Data retention policy shown`,
  },

  'LP-005': {
    dev: `## Implementation Plan

1. **API Service Layer**
   - Create \`services/submissionService.js\`
   - Unified interface for email and chat submissions
   - Axios or fetch with interceptors

2. **Endpoints**
   - POST \`/api/subscribe\` for email signups
   - POST \`/api/conversations\` for chatbot data
   - Both return { success, id } or { error }

3. **Error Handling**
   - Retry logic (3 attempts, exponential backoff)
   - Network error detection
   - User-friendly error messages

4. **Offline Support**
   - Queue submissions in IndexedDB
   - Sync when connection restored
   - Show pending status in UI

5. **Response Handling**
   - Update local state on success
   - Trigger success animations
   - Clear forms after submission`,

    qa: `## Test Plan

### Unit Tests
- [ ] Service methods return promises
- [ ] Retry logic triggers on failure
- [ ] Offline queue adds items
- [ ] Success clears queue

### Integration Tests
- [ ] Email submission reaches API
- [ ] Chat submission reaches API
- [ ] Retry works after failure
- [ ] Offline sync works

### E2E Tests
- [ ] Submit email online
- [ ] Submit email offline → comes online
- [ ] Submit chat online
- [ ] Submit chat offline → comes online

### Error Scenarios
- [ ] Network timeout
- [ ] Server 500 error
- [ ] Invalid response format
- [ ] Partial failure in batch`,

    security: `## Security Analysis

### Risk Assessment
| Risk | Severity | Mitigation |
|------|----------|------------|
| Data in transit | High | HTTPS only |
| Local storage exposure | Medium | Encrypt offline queue |
| API abuse | High | Rate limiting + auth |

### Required Mitigations
1. **HTTPS Only**: Reject HTTP connections
2. **Request Signing**: HMAC for API requests
3. **Offline Encryption**: Encrypt IndexedDB data
4. **Rate Limiting**: Client + server side

### Security Checklist
- [ ] All requests use HTTPS
- [ ] API requests are signed
- [ ] Offline data encrypted
- [ ] Rate limiting active
- [ ] No credentials in client code`,
  },

  // Jira Auth tickets
  'AUTH-101': {
    dev: `## Implementation Plan

1. **Login Form Component**
   - Create \`components/auth/LoginForm.jsx\`
   - Email and password inputs
   - Remember me checkbox
   - Forgot password link

2. **Form Validation**
   - Email format validation
   - Password minimum requirements
   - Real-time error feedback

3. **Authentication Service**
   - POST to \`/api/auth/login\`
   - Handle JWT token response
   - Store token securely (httpOnly cookie)

4. **Session Management**
   - Persist login with remember me
   - Auto-refresh token before expiry
   - Redirect to dashboard on success`,

    qa: `## Test Plan

### Unit Tests
- [ ] Form renders all inputs
- [ ] Validation shows errors
- [ ] Submit disabled when invalid
- [ ] Remember me persists

### Integration Tests
- [ ] Successful login flow
- [ ] Invalid credentials handling
- [ ] Session persistence

### Security Tests
- [ ] Password not logged
- [ ] Token stored securely
- [ ] CSRF protection active`,

    security: `## Security Analysis

### Risk Assessment
| Risk | Severity | Mitigation |
|------|----------|------------|
| Credential theft | Critical | HTTPS + secure cookies |
| Brute force | High | Rate limiting + lockout |
| Session hijacking | High | Secure token handling |

### Security Checklist
- [ ] Passwords hashed with bcrypt
- [ ] JWT tokens short-lived
- [ ] Rate limiting on login
- [ ] Account lockout after 5 failures`,
  },

  'AUTH-102': {
    dev: `## Implementation Plan

1. **OAuth2 Configuration**
   - Register apps with Google/GitHub
   - Configure redirect URIs
   - Store client IDs securely

2. **OAuth Buttons**
   - "Sign in with Google" button
   - "Sign in with GitHub" button
   - Consistent styling with main login

3. **OAuth Flow**
   - Redirect to provider
   - Handle callback with code
   - Exchange code for tokens
   - Create/link user account

4. **Account Linking**
   - Check if email exists
   - Link OAuth to existing account
   - Create new account if needed`,

    qa: `## Test Plan

### Unit Tests
- [ ] OAuth buttons render
- [ ] Redirect URLs correct
- [ ] Callback handling works

### Integration Tests
- [ ] Google OAuth flow
- [ ] GitHub OAuth flow
- [ ] Account linking works
- [ ] New account creation

### Edge Cases
- [ ] User cancels OAuth
- [ ] Email already exists
- [ ] OAuth provider down`,

    security: `## Security Analysis

### Risk Assessment
| Risk | Severity | Mitigation |
|------|----------|------------|
| OAuth token theft | High | Secure storage |
| CSRF on callback | High | State parameter |
| Account takeover | High | Email verification |

### Security Checklist
- [ ] State parameter validated
- [ ] Tokens encrypted at rest
- [ ] Email verified before linking
- [ ] OAuth scopes minimal`,
  },

  'AUTH-103': {
    dev: `## Implementation Plan

1. **Request Reset Form**
   - Email input for reset request
   - Success message regardless of email
   - Rate limit requests

2. **Email Service**
   - Generate secure reset token
   - Send email with reset link
   - Token expires in 1 hour

3. **Reset Password Form**
   - Validate token from URL
   - New password + confirmation
   - Password strength indicator

4. **Update Password**
   - Verify token still valid
   - Hash and update password
   - Invalidate all sessions`,

    qa: `## Test Plan

### Unit Tests
- [ ] Request form works
- [ ] Reset form validates token
- [ ] Password confirmation matches

### Integration Tests
- [ ] Email sent on request
- [ ] Token validation works
- [ ] Password updated successfully

### Security Tests
- [ ] Expired token rejected
- [ ] Used token rejected
- [ ] Sessions invalidated`,

    security: `## Security Analysis

### Risk Assessment
| Risk | Severity | Mitigation |
|------|----------|------------|
| Token guessing | High | Cryptographic random |
| Token reuse | High | Single-use tokens |
| Email enumeration | Medium | Generic responses |

### Security Checklist
- [ ] Tokens are 256-bit random
- [ ] Tokens single-use only
- [ ] Same response for all emails
- [ ] Old sessions invalidated`,
  },
}
