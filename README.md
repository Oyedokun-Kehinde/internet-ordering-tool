# Internet Service Ordering Tool

Complete internet service ordering system for Crisp Wireless / Athena Networks. Streamlines the customer signup process from address entry through to lead generation in Splynx CRM.

## Overview

This project consists of two main components:

- **Frontend:** React SPA for customer-facing signup flow
- **Backend:** Laravel API for service qualification and CRM integration

The frontend will be deployed at https://www.crispwireless.com.au/signup via reverse proxy.

## User Flow

1. Customer enters address using Google Places Autocomplete
2. System resolves address and checks service availability
3. Backend qualifies address (Crisp Wireless → NBN failover)
4. Customer selects from available plans
5. Customer enters contact details
6. reCAPTCHA v3 validates submission
7. Lead is created in Splynx CRM
8. Customer receives confirmation

## Project Structure

```
internet-service-ordering/
├── frontend/              # React SPA (Vite + React 19)
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── context/       # State management
│   │   ├── services/      # API client
│   │   └── utils/         # Helper functions
│   ├── .env.example       # Environment template
│   └── README.md          # Frontend documentation
│
├── backend/               # Laravel API
│   └── README.md          # Backend documentation & specs
│
├── PROJECT_PLAN.md        # Complete project specifications
└── README.md              # This file
```

## Key Features

### Frontend (Kenny's Responsibility)
- Multi-step form with progress tracking
- Google Places Autocomplete integration
- reCAPTCHA v3 integration (invisible)
- Responsive design with Tailwind CSS
- Comprehensive error handling
- Plan comparison and selection
- Unserviceable address handling

### Backend (Josh's Responsibility)
- Address resolution (Crisp + NBN/Superloop)
- Service qualification with provider failover
- Technology-specific plan mapping
- Splynx CRM integration
- reCAPTCHA validation
- Rate limiting and security

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS
- Axios
- Google Maps API
- reCAPTCHA v3

### Backend
- Laravel 10.x
- PHP 8.1+
- Crisp Wireless API
- Superloop API (NBN)
- Splynx CRM API
- Google reCAPTCHA v3

## Getting Started

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Update .env with API keys
npm run dev
```

See `frontend/README.md` for details.

### Backend Setup

```bash
cd backend
# Josh will set up Laravel project here
```

See `backend/README.md` for API specifications.

## API Endpoints

All backend endpoints are at `/api/v1/`:

1. **POST /api/v1/address/resolve** - Resolve customer address
2. **POST /api/v1/qualify** - Check service availability
3. **POST /api/v1/lead/create** - Create lead in Splynx

See `PROJECT_PLAN.md` for complete API specifications with request/response examples.

## Environment Variables

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_GOOGLE_PLACES_API_KEY=xxx
VITE_RECAPTCHA_SITE_KEY=xxx
```

### Backend (.env)
```
CRISP_API_URL=xxx
CRISP_API_KEY=xxx
SUPERLOOP_API_URL=xxx
SUPERLOOP_API_KEY=xxx
SPLYNX_API_URL=xxx
SPLYNX_API_KEY=xxx
RECAPTCHA_SECRET_KEY=xxx
FRONTEND_URL=http://localhost:5173
```

## Development Workflow

1. **Frontend Development (Kenny)**
   - Frontend is complete and ready to test
   - Currently running on `http://localhost:5173`
   - Will connect to backend once API is ready
   - Can use mock data for testing

2. **Backend Development (Josh)**
   - Implement three API endpoints per specifications
   - Test with Postman or similar tool
   - Integrate Crisp Wireless, Superloop, and Splynx APIs
   - Configure CORS for frontend domain

3. **Integration Testing**
   - Connect frontend to backend
   - Test all user flows
   - Test error scenarios
   - Test on multiple devices/browsers

## Deployment

### Frontend
- Build: `npm run build` in `frontend/`
- Deploy `dist/` folder to application server
- Configure reverse proxy from WordPress `/signup` to app

### Backend  
- Deploy Laravel API to production server
- Configure environment variables
- Set up database (if needed)
- Enable error logging and monitoring

### Reverse Proxy
WordPress at https://www.crispwireless.com.au/signup will reverse proxy to the React SPA.

## Testing Checklist

- [ ] Address entry with Google Places
- [ ] Address selection (multiple matches)
- [ ] Service qualification (Crisp available)
- [ ] Service qualification (NBN available)
- [ ] Service qualification (unserviceable)
- [ ] Plan selection
- [ ] Customer details form validation
- [ ] reCAPTCHA validation
- [ ] Lead creation in Splynx
- [ ] Error handling (network, API, validation)
- [ ] Mobile responsiveness
- [ ] Cross-browser compatibility

## Documentation

- **PROJECT_PLAN.md** - Complete project specifications, API docs, and timeline
- **frontend/README.md** - Frontend setup, structure, and usage
- **backend/README.md** - Backend API specifications and requirements

## Team

- **Kenny** - Frontend Developer (React SPA)
- **Josh** - Backend Developer (Laravel API)

## Timeline

Estimated: 7 weeks

- Weeks 1-2: Backend foundation
- Weeks 2-3: Splynx integration
- Weeks 3-5: Frontend development (✅ COMPLETE)
- Weeks 5-6: Integration testing
- Weeks 6-7: Deployment and launch

## Current Status

✅ Frontend: Complete and ready for backend integration  
⏳ Backend: Ready to start development  
⏳ Integration: Pending backend completion  

## Support

- Sales Email: sales@athenanetworks.com.au
- Sales Phone: 1300 XXX XXX
- Website: https://www.crispwireless.com.au/

## License

Proprietary - Athena Networks / Crisp Wireless
