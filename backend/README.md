# Internet Service Ordering Tool - Backend (Laravel API)

Backend API for the Crisp Wireless internet service ordering system. Handles address resolution, service qualification, and lead creation in Splynx CRM.

## Overview

This Laravel API provides three main endpoints for the frontend React SPA:

1. **Address Resolution** - Resolve customer addresses via Crisp Wireless & Superloop/NBN APIs
2. **Service Qualification** - Check service availability (Crisp Wireless → NBN failover)
3. **Lead Creation** - Create leads in Splynx CRM with reCAPTCHA validation

## Requirements

- PHP 8.1+
- Laravel 10.x
- Composer
- MySQL/PostgreSQL (if using database for caching/logging)
- Crisp Wireless API credentials
- Superloop API credentials  
- Splynx API credentials
- Google reCAPTCHA v3 secret key

## API Endpoints to Implement

### 1. Address Resolution

**Endpoint:** `POST /api/v1/address/resolve`

**Request:**
```json
{
  "address": "123 Example Street, Brisbane QLD 4000",
  "google_place_id": "ChIJ..." // Optional
}
```

**Response (Single Match):**
```json
{
  "success": true,
  "count": 1,
  "addresses": [
    {
      "id": "LOC123456",
      "formatted_address": "123 Example Street, Brisbane QLD 4000",
      "street_number": "123",
      "street_name": "Example Street",
      "suburb": "Brisbane",
      "state": "QLD",
      "postcode": "4000",
      "latitude": -27.4698,
      "longitude": 153.0251
    }
  ]
}
```

**Response (Multiple Matches):**
```json
{
  "success": true,
  "count": 3,
  "addresses": [ /* array of address objects */ ]
}
```

**Response (No Match):**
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

**Logic:**
1. Check Crisp Wireless coverage first
2. If Crisp fails, check NBN via Superloop
3. Return appropriate plans based on technology type
4. If both fail, return unserviceable response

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
      "features": [
        "Unlimited data",
        "No lock-in contract",
        "Local support"
      ]
    }
  ]
}
```

**Response (NBN - Technology Specific):**

Return different plan sets based on NBN technology:
- **FTTP:** High-speed tiers (50/20, 100/40, 250/100)
- **FTTC:** Standard tiers (25/5, 50/20, 100/20)
- **HFC:** Standard tiers
- **Fixed Wireless:** Limited tiers
- **Satellite:** Sky Muster plans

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

### 3. Lead Creation

**Endpoint:** `POST /api/v1/lead/create`

**Request:**
```json
{
  "location_id": "LOC123456",
  "plan_id": "CRISP_50_UNL", // or null if unserviceable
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

**Logic:**
1. Validate reCAPTCHA token (minimum score 0.5)
2. Validate all customer fields
3. Lookup address and plan details
4. Create lead in Splynx
5. Return success or error

**Response (Success):**
```json
{
  "success": true,
  "lead_id": "LEAD-2025-001234",
  "splynx_id": 12345,
  "message": "Thank you! We've received your order...",
  "next_steps": [
    "Check your email for confirmation",
    "Our team will contact you to arrange installation"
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

**Response (reCAPTCHA Failed):**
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

## Environment Variables

```env
# Crisp Wireless API
CRISP_API_URL=
CRISP_API_KEY=

# Superloop/NBN API
SUPERLOOP_API_URL=
SUPERLOOP_API_KEY=

# Splynx CRM
SPLYNX_API_URL=
SPLYNX_API_KEY=

# Google reCAPTCHA v3
RECAPTCHA_SECRET_KEY=

# Application
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:5173
```

## CORS Configuration

Must allow requests from frontend domain:

```php
// config/cors.php
'paths' => ['api/*'],
'allowed_origins' => [env('FRONTEND_URL')],
'allowed_methods' => ['POST', 'GET', 'OPTIONS'],
'allowed_headers' => ['Content-Type', 'Authorization', 'Accept'],
```

## Validation Rules

### Phone Number
- Australian mobile: `04XX XXX XXX` or `04XXXXXXXX`
- Australian landline: `(0X) XXXX XXXX` or `0XXXXXXXX`
- Strip formatting before storage

### Email
- Standard RFC email format

### Names
- Minimum 2 characters
- Allow: letters, spaces, hyphens, apostrophes

## reCAPTCHA Validation

```php
use Illuminate\Support\Facades\Http;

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

## HTTP Status Codes

- **200:** Success
- **400:** Validation error or CAPTCHA failure
- **404:** Resource not found
- **429:** Rate limit exceeded
- **500:** Server error
- **503:** External API (Splynx) unavailable

## Error Handling

- Log all errors with full context
- Return user-friendly error messages
- Include contact information for SPLYNX_ERROR
- Set appropriate retry_allowed flags

## Splynx Integration

When creating leads in Splynx:

- **Serviceable leads:** Include plan details, set status "New"
- **Unserviceable leads:** Set status "Manual Review Required"
- **Fields to include:**
  - Customer details
  - Service address
  - Selected plan (if applicable)
  - Provider (crispwireless/nbn/manual_review)
  - Technology type
  - Source: "Website Signup"
  - Timestamp

## Testing

Test all three endpoints with:
- Valid data
- Invalid data
- Missing fields
- API failures (Crisp, Superloop, Splynx)
- reCAPTCHA failures
- Rate limiting

## Deployment

1. Set up production environment variables
2. Configure CORS for production frontend domain
3. Enable error logging
4. Set up monitoring/alerting
5. Test all integrations in production

## Documentation

See `../PROJECT_PLAN.md` for complete specifications and user flow.

## Contact

Backend Developer: Josh
Frontend Developer: Kenny
