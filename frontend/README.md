# Internet Service Ordering Tool - Frontend

React SPA for the Crisp Wireless internet service ordering system. This application provides a multi-step signup flow with address qualification, plan selection, and lead generation.

## Features

- **Multi-Step Form Flow**
  - Step 1: Address Entry (Google Places Autocomplete)
  - Step 2: Address Selection (if multiple matches)
  - Step 3: Plan Selection (with provider/technology info)
  - Step 4: Customer Details (with reCAPTCHA v3)
  - Step 5: Confirmation

- **Google Places Autocomplete** - Australian address search
- **reCAPTCHA v3** - Invisible bot protection
- **Provider Qualification** - Crisp Wireless → NBN failover
- **Responsive Design** - Mobile-first with Tailwind CSS
- **Error Handling** - Comprehensive error messaging with retry
- **Unserviceable Flow** - Manual review lead creation

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Google Maps API** - Address autocomplete
- **reCAPTCHA v3** - Security

## Prerequisites

- Node.js 18+ and npm
- Google Places API key
- reCAPTCHA v3 site key
- Backend API running (Laravel)

## Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Update .env with your API keys
```

## Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8000/api/v1

# Google Places API
VITE_GOOGLE_PLACES_API_KEY=your_google_places_api_key_here

# reCAPTCHA v3
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_site_key_here
```

**Important:** Never commit the `.env` file. Use `.env.example` as a template.

## Development

```bash
# Start development server
npm run dev

# The app will be available at http://localhost:5173
```

## Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

The build output will be in the `dist/` directory.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── steps/
│   │   │   ├── AddressEntry.jsx       # Step 1: Address input
│   │   │   ├── AddressSelection.jsx   # Step 2: Select from multiple
│   │   │   ├── PlanSelection.jsx      # Step 3: Choose plan
│   │   │   ├── CustomerDetails.jsx    # Step 4: Contact info
│   │   │   └── Confirmation.jsx       # Step 5: Success
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── ErrorMessage.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ProgressBar.jsx
│   │   └── SignupForm.jsx             # Main form container
│   ├── context/
│   │   └── SignupContext.jsx          # Global state management
│   ├── services/
│   │   └── api.js                     # API client & endpoints
│   ├── utils/
│   │   ├── recaptcha.js               # reCAPTCHA helpers
│   │   └── validation.js              # Form validation
│   ├── App.jsx                        # Root component
│   ├── main.jsx                       # Entry point
│   └── index.css                      # Global styles
├── .env.example                       # Environment template
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## State Management

The app uses React Context API for state management. See `SignupContext.jsx` for the state structure.

## API Integration

The frontend communicates with the Laravel backend via three endpoints:

### 1. Address Resolution
```javascript
POST /api/v1/address/resolve
Body: { address: string, google_place_id?: string }
Response: { success: bool, count: int, addresses: array }
```

### 2. Service Qualification
```javascript
POST /api/v1/qualify
Body: { location_id: string }
Response: { success: bool, serviceable: bool, provider: string, plans: array }
```

### 3. Lead Creation
```javascript
POST /api/v1/lead/create
Body: { location_id, plan_id, serviceable, customer, captcha_token }
Response: { success: bool, lead_id: string, message: string, next_steps: array }
```

See `src/services/api.js` for implementation details and `PROJECT_PLAN.md` for complete API specifications.

## Validation

Client-side validation is performed before API submission:

- **Email:** Standard RFC format
- **Phone:** Australian format (mobile: `04XX XXX XXX`, landline: `(0X) XXXX XXXX`)
- **Names:** Minimum 2 characters, letters/spaces/hyphens/apostrophes only

See `src/utils/validation.js` for validation logic.

## Error Handling

The app handles various error scenarios:

- **Network errors** - Connection timeout, no internet
- **API errors** - Splynx failures, validation errors
- **reCAPTCHA failures** - Security check failed
- **Rate limiting** - Too many requests
- **No service available** - Unserviceable address flow

All errors display user-friendly messages with retry options where appropriate.

## Customization

### Branding

To match Crisp Wireless branding:

1. **Colors:** Update `tailwind.config.js` primary colors
2. **Logo:** Add logo to `src/assets/` and import in `SignupForm.jsx`
3. **Fonts:** Update font family in `tailwind.config.js`
4. **Contact Info:** Update email/phone in components

## Deployment

### Standalone Deployment

Build and deploy the `dist/` folder to any static hosting.

### WordPress Integration (Reverse Proxy)

The app will be accessed via `/signup` on https://www.crispwireless.com.au/ through reverse proxy.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Google Places not loading
- Check `VITE_GOOGLE_PLACES_API_KEY` is set
- Verify API key has Places API enabled
- Check browser console for errors

### reCAPTCHA errors
- Verify `VITE_RECAPTCHA_SITE_KEY` matches backend secret
- Check domain is registered in reCAPTCHA console

### API connection errors
- Verify `VITE_API_BASE_URL` is correct
- Check backend server is running
- Verify CORS is configured on backend

## For Backend Developer (Josh)

The frontend is ready to integrate with your Laravel API.

### API Endpoints Expected

All endpoints must be at `/api/v1/*` and return JSON with a `success` boolean.

See `PROJECT_PLAN.md` (in parent directory) for complete API specifications.

### Testing the Frontend

```bash
npm run dev
```

Update `VITE_API_BASE_URL` in `.env` to point to your API.

### Integration Checklist

- [ ] Backend API endpoints implemented
- [ ] CORS configured for frontend domain
- [ ] reCAPTCHA validation working  
- [ ] Splynx integration tested
- [ ] Error responses match expected format
- [ ] Production environment variables set

## License

Proprietary - Athena Networks / Crisp Wireless
