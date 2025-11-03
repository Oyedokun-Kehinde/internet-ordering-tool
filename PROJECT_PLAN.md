# Internet Service Ordering Tool - Project Plan

## Project Information
**Project Name:** Internet Service Ordering SPA  
**Website:** https://www.crispwireless.com.au/  
**Deployment Path:** `/signup` (reverse proxy to SPA)  
**Platform:** WordPress (existing) + React SPA (new)  
**Team:** Kenny (Frontend), Josh (Backend)  

## Project Objective
Build a Single Page Application for internet service ordering that:
- Collects customer addresses via Google Places Autocomplete
- Qualifies addresses for service availability (Crisp Wireless → NBN failover)
- Displays appropriate plans based on technology type
- Creates leads in Splynx CRM
- Handles unserviceable addresses with manual review flow

---

## Technical Stack

### Frontend (Kenny)
- React (SPA)
- Google Places Autocomplete API
- reCAPTCHA v3
- State management (Context API or Redux)
- CSS framework matching existing WordPress site

### Backend (Josh)
- Laravel API
- Crisp Wireless API integration
- Superloop API (NBN) integration
- Splynx CRM API integration
- reCAPTCHA v3 validation

### Infrastructure
- Reverse proxy configuration from WordPress `/signup` to SPA server
- API endpoint base: `/api/v1/`

---

## Development Phases

### PHASE 1: Backend Foundation (Josh)
**Timeline:** Week 1-2

#### Tasks:
1. **Project Setup**
   - Initialize Laravel project
   - Configure environment variables
   - Set up database (if needed for caching/logging)
   - Configure API routing structure

2. **Address Resolution Endpoint**
   - `POST /api/v1/address/resolve`
   - Query Crisp Wireless database for addresses
   - Query Superloop/NBN API for addresses
   - Combine and deduplicate results
   - Return single/multiple/no matches
   - Error handling

3. **Service Qualification Endpoint**
   - `POST /api/v1/qualify`
   - Crisp Wireless qualification logic (primary)
   - NBN/Superloop qualification (fallback)
   - Technology type detection (FTTP/FTTC/HFC/FTTB/Fixed Wireless/Satellite)
   - Technology-specific plan mapping
   - Return serviceable/unserviceable results

4. **Plan Configuration**
   - Define Crisp Wireless plans
   - Define NBN plans by technology type:
     - FTTP: 50/20, 100/40, 250/100
     - FTTC: 25/5, 50/20, 100/20
     - HFC: Standard tiers
     - FTTB: Standard tiers
     - Fixed Wireless: Limited tiers
     - Satellite: Sky Muster plans
   - Store plan data structure
   - Pricing (inc. GST), features, setup fees

5. **API Testing**
   - Test address resolution with various inputs
   - Test qualification flow (Crisp → NBN fallback)
   - Test all technology type responses
   - Test error scenarios

### PHASE 2: Splynx Integration (Josh)
**Timeline:** Week 2-3

#### Tasks:
1. **Lead Creation Endpoint**
   - `POST /api/v1/lead/create`
   - Input validation (email, phone, required fields)
   - Phone number validation (mobile + landline formats)
   - reCAPTCHA v3 validation (minimum score 0.5)

2. **Splynx API Integration**
   - Configure Splynx API credentials
   - Create lead in Splynx with:
     - Customer details
     - Service address
     - Selected plan (or null if unserviceable)
     - Provider (crispwireless/nbn/manual_review)
     - Technology type
     - Serviceable flag
     - Source: "Website Signup"
   - Handle serviceable vs unserviceable leads differently

3. **Error Handling**
   - Splynx API failure: Return error, DO NOT create fallback record
   - reCAPTCHA failure: Return CAPTCHA_FAILED
   - Validation errors: Return detailed validation_errors
   - Rate limiting: Return 429 with retry_after
   - Proper HTTP status codes (200, 400, 404, 429, 500, 503)

4. **Logging**
   - Log all API requests with context
   - Log errors with full stack traces
   - Log Splynx API responses
   - Log qualification results

5. **API Testing**
   - Test successful lead creation (serviceable)
   - Test lead creation for unserviceable addresses
   - Test Splynx API failure scenarios
   - Test reCAPTCHA validation
   - Test input validation errors

### PHASE 3: Frontend Development (Kenny)
**Timeline:** Week 3-5

#### Tasks:
1. **Project Setup**
   - Initialize React project (Create React App or Vite)
   - Set up routing (if multi-page, but likely single view with steps)
   - Configure API client (axios/fetch)
   - Install dependencies (Google Places, reCAPTCHA)
   - Match branding from https://www.crispwireless.com.au/

2. **State Management**
   - Set up state structure:
     ```
     - currentStep (1-5)
     - enteredAddress, googlePlaceId
     - addressOptions, selectedAddress
     - qualificationResult, selectedPlan, isServiceable
     - customer (firstName, lastName, email, phone, contactPreference)
     - captchaToken
     - loading, error
     - leadReference, confirmationMessage
     ```
   - Implement state transitions between steps

3. **Step 1: Address Entry**
   - Google Places Autocomplete integration
   - Address input field with autocomplete
   - Restrict to Australian addresses
   - Submit to `/api/v1/address/resolve`
   - Handle loading state
   - Handle errors

4. **Step 2: Address Selection (if multiple)**
   - Display multiple address matches
   - Allow user to select correct address
   - Skip if only one match
   - Auto-trigger qualification after selection

5. **Step 3: Service Qualification & Plan Display**
   - Auto-call `/api/v1/qualify` after address selection
   - Display loading state during qualification
   - **Serviceable Flow:**
     - Display provider (Crisp Wireless or NBN)
     - Display technology type
     - Show all plans returned by backend
     - Display pricing: "$XX.XX inc. GST"
     - Show setup fees separately
     - Highlight plan features
     - Plan selection interface
   - **Unserviceable Flow:**
     - Display backend message
     - Explain manual review process
     - Show form to collect details anyway
     - Set expectation for contact timeframe

6. **Step 4: Customer Details**
   - Form fields:
     - First name (required)
     - Last name (required)
     - Email (required, validated)
     - Phone (required, AU format)
     - Contact preference (email/phone)
     - Notes (optional)
   - Frontend validation
   - Match styling to WordPress site

7. **Step 5: reCAPTCHA & Submission**
   - Load reCAPTCHA v3 script
   - Execute reCAPTCHA on form submit (invisible)
   - Get captcha token
   - Submit to `/api/v1/lead/create` with all data
   - Handle loading state
   - Handle errors with retry capability
   - Display Splynx failure error with contact details

8. **Step 6: Confirmation**
   - Display success message from backend
   - Show lead reference number
   - Display next steps
   - Different messaging for serviceable vs unserviceable

9. **Error Handling**
   - User-friendly error messages for each error_code
   - Network timeout handling (30 second timeout)
   - Retry capability for transient errors
   - Clear error display
   - Contact fallback information

10. **Responsive Design**
    - Mobile-first approach
    - Test on various screen sizes
    - Touch-friendly interface
    - Match WordPress site responsive behavior

11. **UI/UX Polish**
    - Loading spinners
    - Progress indicator (step 1/5, 2/5, etc.)
    - Smooth transitions between steps
    - Form validation feedback
    - Accessible (ARIA labels, keyboard navigation)

### PHASE 4: Integration Testing
**Timeline:** Week 5-6

#### Tasks:
1. **End-to-End Testing**
   - Complete flow: Address → Qualification → Plan Selection → Lead Creation → Confirmation
   - Test with various Australian addresses
   - Test Crisp Wireless serviceable addresses
   - Test NBN serviceable addresses (different technologies)
   - Test unserviceable addresses
   - Test multiple address matches

2. **Error Scenario Testing**
   - Invalid address
   - Network failures
   - Splynx API failures
   - reCAPTCHA failures
   - Validation errors
   - Rate limiting
   - API timeouts

3. **API Integration Testing**
   - Crisp Wireless API responses
   - Superloop API responses
   - Splynx API lead creation
   - Google Places API
   - reCAPTCHA API

4. **Technology Type Testing**
   - FTTP addresses → high-speed plans
   - FTTC addresses → standard plans
   - HFC addresses → appropriate plans
   - Fixed Wireless → limited plans
   - Satellite → Sky Muster plans

5. **Form Validation Testing**
   - Email validation
   - Phone validation (mobile and landline)
   - Required fields
   - Character limits
   - Special characters in names

6. **Browser Testing**
   - Chrome
   - Firefox
   - Safari
   - Edge
   - Mobile browsers (iOS Safari, Chrome Mobile)

7. **Performance Testing**
   - API response times
   - Frontend load time
   - Bundle size optimization
   - Google Places API lazy loading

8. **Security Testing**
   - reCAPTCHA validation
   - API rate limiting
   - Input sanitization
   - CORS configuration
   - API authentication (if needed)

### PHASE 5: Deployment
**Timeline:** Week 6-7

#### Tasks:
1. **Backend Deployment**
   - Deploy Laravel API to production server
   - Configure production environment variables:
     - Crisp Wireless API credentials
     - Superloop API credentials
     - Splynx API credentials
     - reCAPTCHA secret key
     - Google Places API key (server-side if needed)
   - Set up database (if used)
   - Configure logging
   - Set up error monitoring

2. **Frontend Deployment**
   - Build production React bundle
   - Optimize bundle size
   - Deploy to application server
   - Configure environment variables:
     - API endpoint base URL
     - reCAPTCHA site key
     - Google Places API key

3. **Reverse Proxy Configuration**
   - Configure WordPress to reverse proxy `/signup` to SPA server
   - Test reverse proxy routing
   - Ensure proper headers (CORS if needed)
   - Test with WordPress authentication (if any)

4. **DNS & SSL**
   - Ensure SSL certificate covers application
   - Test HTTPS enforcement
   - Verify mixed content issues resolved

5. **Production Testing**
   - Full end-to-end test in production
   - Test with real customer data
   - Verify Splynx lead creation in production
   - Test error handling in production
   - Monitor API response times

6. **Monitoring Setup**
   - Set up application monitoring
   - Configure error alerting
   - Set up uptime monitoring
   - Configure API rate limit monitoring
   - Log aggregation and analysis

7. **Documentation**
   - Deployment procedures
   - API documentation
   - Environment variable reference
   - Troubleshooting guide
   - Rollback procedures

8. **Launch**
   - Soft launch with limited traffic
   - Monitor error logs
   - Monitor conversion rates
   - Monitor API performance
   - Gather initial user feedback

---

## API Specification

### 1. Address Resolution
**Endpoint:** `POST /api/v1/address/resolve`

**Request:**
```json
{
  "address": "123 Example Street, Brisbane QLD 4000",
  "google_place_id": "ChIJ..."
}
```

**Response (Single):**
```json
{
  "success": true,
  "count": 1,
  "addresses": [{
    "id": "LOC123456",
    "formatted_address": "123 Example Street, Brisbane QLD 4000",
    "street_number": "123",
    "street_name": "Example Street",
    "suburb": "Brisbane",
    "state": "QLD",
    "postcode": "4000",
    "latitude": -27.4698,
    "longitude": 153.0251
  }]
}
```

**Response (Multiple):** Array of addresses with `count: 3` etc.

**Response (None):**
```json
{
  "success": false,
  "count": 0,
  "message": "No matching addresses found. Please check the address and try again.",
  "addresses": []
}
```

### 2. Service Qualification
**Endpoint:** `POST /api/v1/qualify`

**Request:**
```json
{
  "location_id": "LOC123456"
}
```

**Response (Crisp Wireless):**
```json
{
  "success": true,
  "location_id": "LOC123456",
  "serviceable": true,
  "provider": "crispwireless",
  "technology": "Fixed Wireless",
  "plans": [
    {
      "plan_id": "CRISP_25_UNL",
      "name": "Wireless 25",
      "download_speed": "25 Mbps",
      "upload_speed": "5 Mbps",
      "data_allowance": "Unlimited",
      "price": 69.95,
      "price_formatted": "$69.95",
      "price_note": "inc. GST",
      "setup_fee": 0,
      "setup_fee_formatted": "$0",
      "contract_term": "No contract",
      "features": ["Unlimited data", "No lock-in contract", "Local support"]
    }
  ]
}
```

**Response (NBN FTTP/FTTC/HFC):** Similar structure with `provider: "nbn"` and technology-specific plans.

**Response (Unserviceable):**
```json
{
  "success": true,
  "location_id": "LOC123456",
  "serviceable": false,
  "message": "Unfortunately, we don't currently service this address...",
  "allow_lead_creation": true,
  "contact_message": "Please provide your details and we'll get back to you within 1 business day."
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Unable to perform qualification check...",
  "error_code": "QUAL_ERROR",
  "contact_email": "sales@athenanetworks.com.au",
  "contact_phone": "1300 XXX XXX"
}
```

### 3. Lead Creation
**Endpoint:** `POST /api/v1/lead/create`

**Request:**
```json
{
  "location_id": "LOC123456",
  "plan_id": "CRISP_50_UNL",
  "serviceable": true,
  "customer": {
    "first_name": "John",
    "last_name": "Smith",
    "email": "john.smith@example.com",
    "phone": "0412345678",
    "contact_preference": "email"
  },
  "notes": "",
  "captcha_token": "03AGdBq24..."
}
```

**Response (Success - Serviceable):**
```json
{
  "success": true,
  "lead_id": "LEAD-2025-001234",
  "splynx_id": 12345,
  "message": "Thank you! We've received your order...",
  "next_steps": [
    "Check your email for confirmation",
    "Our team will contact you to arrange installation",
    "Typical installation time is 5-10 business days"
  ]
}
```

**Response (Success - Unserviceable):**
```json
{
  "success": true,
  "lead_id": "LEAD-2025-001235",
  "splynx_id": 12346,
  "message": "Thank you! We've received your enquiry...",
  "next_steps": [
    "Check your email for confirmation",
    "Our team will perform a manual service qualification",
    "We'll contact you within 1-2 business days with options"
  ]
}
```

**Response (Splynx Error):**
```json
{
  "success": false,
  "error": "We're experiencing technical difficulties...",
  "error_code": "SPLYNX_ERROR",
  "contact_email": "sales@athenanetworks.com.au",
  "contact_phone": "1300 XXX XXX",
  "retry_allowed": true
}
```

**Response (Captcha Failed):**
```json
{
  "success": false,
  "error": "Security validation failed...",
  "error_code": "CAPTCHA_FAILED",
  "retry_allowed": true
}
```

**Response (Validation Error):**
```json
{
  "success": false,
  "error": "Please check the form and correct any errors.",
  "error_code": "VALIDATION_ERROR",
  "validation_errors": {
    "email": ["Please provide a valid email address"],
    "phone": ["Please provide a valid Australian phone number"]
  }
}
```

**Response (Rate Limit):**
```json
{
  "success": false,
  "error": "Too many requests...",
  "error_code": "RATE_LIMIT",
  "retry_after": 60
}
```

---

## Validation Rules

### Phone Numbers (Backend)
- Australian mobile: `04XX XXX XXX` or `04XXXXXXXX`
- Australian landline: `(0X) XXXX XXXX` or `0XXXXXXXX`
- Strip formatting before storage
- Validate length and format

### Email
- Standard RFC email format
- Optional: Check disposable email domains

### Names
- Minimum 2 characters
- Allow: hyphens, apostrophes, spaces
- No special characters or numbers

---

## Error Handling Strategy

### Frontend Error Display
- QUAL_ERROR: "Unable to check service availability. Please try again or contact us."
- SPLYNX_ERROR: "Technical difficulties. Please contact [phone/email] or try again."
- CAPTCHA_FAILED: "Security check failed. Please refresh and try again."
- VALIDATION_ERROR: Show field-specific errors below each input
- RATE_LIMIT: "Too many attempts. Please wait [X] seconds."
- Network timeout: "Connection timeout. Please check your internet and try again."

### Backend Error Logging
- Log level: ERROR for API failures, WARNING for validation errors
- Include: timestamp, request ID, user IP, full request payload, error stack trace
- Log Splynx API responses (success and failure)
- Log qualification results for monitoring

---

## Security Implementation

### reCAPTCHA v3 (Frontend)
```javascript
<script src="https://www.google.com/recaptcha/api.js?render=YOUR_SITE_KEY"></script>

grecaptcha.ready(function() {
  grecaptcha.execute('YOUR_SITE_KEY', {action: 'submit_lead'})
    .then(function(token) {
      submitLead({ ...leadData, captcha_token: token });
    });
});
```

### reCAPTCHA v3 (Backend)
```php
$response = Http::post('https://www.google.com/recaptcha/api/siteverify', [
    'secret' => config('services.recaptcha.secret'),
    'response' => $request->captcha_token,
    'remoteip' => $request->ip()
]);

$score = $response->json()['score'] ?? 0;

if ($score < 0.5) {
    return response()->json([
        'success' => false,
        'error_code' => 'CAPTCHA_FAILED',
        'error' => 'Security validation failed.'
    ], 400);
}
```

### Additional Security
- API rate limiting (per IP)
- Input sanitization
- SQL injection prevention (use ORM)
- CORS configuration (restrict to WordPress domain)
- HTTPS enforcement
- API authentication (if exposing beyond WordPress)

---

## Display Requirements

### Pricing Display
- Format: `$XX.XX inc. GST`
- Monthly price prominent
- Setup fees separate and clear
- Contract terms if applicable

### Plan Display
- Show ALL plans returned by backend
- Display technology type
- Highlight features
- Clear selection interface
- Comparison capability

### Progress Indication
- Step counter: "Step 1 of 5", "Step 2 of 5", etc.
- Visual progress bar
- Clear "Next" and "Back" buttons

---

## Technology-Specific Plan Logic (Backend)

### FTTP (Fibre to the Premises)
Plans: 50/20, 100/40, 250/100, potentially 1000/400

### FTTC (Fibre to the Curb)
Plans: 25/5, 50/20, 100/20

### HFC (Hybrid Fibre-Coaxial)
Plans: 25/5, 50/20, 100/20, potentially 250/100

### FTTB (Fibre to the Building)
Plans: Standard tiers (similar to FTTC)

### Fixed Wireless
Plans: 25/5, 50/10 (limited tiers)

### Satellite (Sky Muster)
Plans: Sky Muster specific plans

---

## Future Enhancements (Post-Launch)

### Analytics
- Conversion funnel tracking
- Drop-off analysis by step
- Qualification success rates by provider
- Average completion time
- A/B testing framework

### Features
- Save progress functionality
- Email address verification
- SMS verification for phone
- Referral code support
- Business vs residential plans
- Multi-language support

### Performance
- Plan data caching
- Redis for session management
- CDN for static assets
- API response caching

---

## Contact Information

**Sales Contact (for errors):**
- Email: sales@athenanetworks.com.au
- Phone: 1300 XXX XXX

**API Keys Required:**
- Google Places API key (Frontend + Backend)
- reCAPTCHA v3 site key (Frontend)
- reCAPTCHA v3 secret key (Backend)
- Crisp Wireless API credentials (Backend)
- Superloop API credentials (Backend)
- Splynx API credentials (Backend)

---

## Success Criteria

1. User can complete full flow in under 5 minutes
2. Address resolution works for 95%+ of Australian addresses
3. Qualification completes in under 5 seconds
4. Lead creation success rate >99% (excluding Splynx downtime)
5. Mobile-responsive on all major devices
6. Error messages are clear and actionable
7. Zero security vulnerabilities
8. Proper handling of all edge cases

---

## Risk Management

### Risks:
1. **Splynx API downtime:** User can retry, contact details provided
2. **Crisp/Superloop API failures:** Fallback to unserviceable flow
3. **Google Places API rate limits:** Monitor usage, upgrade plan if needed
4. **reCAPTCHA blocking legitimate users:** Set score threshold appropriately (0.5)
5. **Performance issues:** Load testing before launch
6. **WordPress integration conflicts:** Test reverse proxy thoroughly

### Mitigation:
- Comprehensive error handling
- Fallback flows for all critical paths
- Monitoring and alerting
- Rate limit monitoring
- Load testing
- Gradual rollout

---

## Timeline Summary

- **Week 1-2:** Backend foundation (Josh)
- **Week 2-3:** Splynx integration (Josh)
- **Week 3-5:** Frontend development (Kenny)
- **Week 5-6:** Integration testing (Both)
- **Week 6-7:** Deployment and launch (Both)

**Total Duration:** 7 weeks

---

## Post-Launch Monitoring

### Metrics to Track:
- Conversion rate (start to completion)
- Drop-off rate by step
- Average time to completion
- API error rates
- Splynx integration success rate
- reCAPTCHA rejection rate
- Qualification success rate by provider
- User feedback and support tickets

### Weekly Review:
- Error log analysis
- Performance metrics
- User feedback review
- Conversion funnel optimization opportunities
