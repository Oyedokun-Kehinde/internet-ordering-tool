import { useState } from 'react';
import { useSignup, ACTIONS } from '../../context/SignupContext';
import { leadAPI } from '../../services/api';
import { validateCustomerForm } from '../../utils/validation';
import { executeRecaptcha } from '../../utils/recaptcha';
import Button from '../ui/Button';
import Input from '../ui/Input';
import ErrorMessage from '../ui/ErrorMessage';

const CustomerDetails = () => {
  const { state, dispatch } = useSignup();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const handleChange = (field) => (e) => {
    dispatch({
      type: ACTIONS.SET_CUSTOMER_FIELD,
      payload: { field, value: e.target.value },
    });
    
    // Clear error for this field when typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };
  
  const handleBlur = (field) => () => {
    // Validate single field on blur for real-time feedback
    const value = state.customer[field];
    let fieldError = null;
    
    switch (field) {
      case 'firstName':
      case 'lastName':
        if (!value || value.trim().length < 2) {
          fieldError = `${field === 'firstName' ? 'First' : 'Last'} name must be at least 2 characters`;
        }
        break;
      case 'email':
        if (!value) {
          fieldError = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          fieldError = 'Please enter a valid email address';
        }
        break;
      case 'phone':
        if (!value) {
          fieldError = 'Phone number is required';
        } else {
          const cleaned = value.replace(/[\s()-]/g, '');
          const mobilePattern = /^04\d{8}$/;
          const landlinePattern = /^0[2-9]\d{8}$/;
          if (!mobilePattern.test(cleaned) && !landlinePattern.test(cleaned)) {
            fieldError = 'Please enter a valid Australian phone number';
          }
        }
        break;
    }
    
    if (fieldError) {
      setErrors({ ...errors, [field]: fieldError });
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateCustomerForm(state.customer);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      // Execute reCAPTCHA
      const captchaToken = await executeRecaptcha('submit_lead');
      
      // Prepare lead data
      const leadData = {
        location_id: state.selectedAddress?.id,
        plan_id: state.selectedPlan?.plan_id || null,
        serviceable: state.isServiceable,
        customer: {
          first_name: state.customer.firstName,
          last_name: state.customer.lastName,
          email: state.customer.email,
          phone: state.customer.phone,
          contact_preference: state.customer.contactPreference,
        },
        notes: state.customer.notes || '',
        captcha_token: captchaToken,
      };
      
      // Submit lead
      const result = await leadAPI.create(leadData);
      
      if (result.success) {
        dispatch({
          type: ACTIONS.SET_CONFIRMATION,
          payload: {
            leadReference: result.lead_id,
            message: result.message,
            nextSteps: result.next_steps || [],
          },
        });
        dispatch({ type: ACTIONS.GO_TO_NEXT_STEP });
      } else {
        setError(result);
      }
    } catch (err) {
      console.error('Lead submission error:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  
  const handleBack = () => {
    dispatch({ type: ACTIONS.GO_TO_PREVIOUS_STEP });
  };
  
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-dark mb-2">Your Details</h2>
      <p className="text-dark opacity-80 mb-8">
        We'll use this information to contact you about your service
      </p>
      
      {state.selectedPlan && (
        <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg mb-6">
          <h3 className="font-semibold text-dark mb-1">Selected Plan</h3>
          <p className="text-sm text-dark opacity-90">
            {state.selectedPlan.name} - {state.selectedPlan.price_formatted} {state.selectedPlan.price_note}
          </p>
        </div>
      )}
      
      {!state.isServiceable && (
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6">
          <p className="text-sm text-yellow-800">
            This is an enquiry for a manual service qualification. We'll review your address and contact you with available options.
          </p>
        </div>
      )}
      
      <ErrorMessage 
        error={error} 
        onRetry={() => setError(null)}
        contactInfo={{
          email: 'sales@crispwireless.com.au',
          phone: '1300 CRISP1'
        }}
      />
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="First Name"
            name="firstName"
            value={state.customer.firstName}
            onChange={handleChange('firstName')}
            onBlur={handleBlur('firstName')}
            error={errors.firstName}
            required
            disabled={loading}
          />
          
          <Input
            label="Last Name"
            name="lastName"
            value={state.customer.lastName}
            onChange={handleChange('lastName')}
            onBlur={handleBlur('lastName')}
            error={errors.lastName}
            required
            disabled={loading}
          />
        </div>
        
        <Input
          label="Email"
          type="email"
          name="email"
          value={state.customer.email}
          onChange={handleChange('email')}
          onBlur={handleBlur('email')}
          error={errors.email}
          required
          disabled={loading}
        />
        
        <div className="mb-4">
          <label className="block text-sm font-semibold text-dark mb-2">
            Phone Number
            <span className="text-red-500 ml-1">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <span className="text-2xl">🇦🇺</span>
            </div>
            <input
              type="tel"
              name="phone"
              value={state.customer.phone}
              onChange={handleChange('phone')}
              onBlur={handleBlur('phone')}
              placeholder="04XX XXX XXX or (0X) XXXX XXXX"
              disabled={loading}
              required
              className={`w-full pl-14 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              } ${loading ? 'bg-gray-100 cursor-not-allowed' : ''}`}
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-semibold text-dark mb-2">
            Preferred Contact Method <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="contactPreference"
                value="email"
                checked={state.customer.contactPreference === 'email'}
                onChange={handleChange('contactPreference')}
                disabled={loading}
                className="mr-2"
              />
              <span className="text-sm text-dark">Email</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="contactPreference"
                value="phone"
                checked={state.customer.contactPreference === 'phone'}
                onChange={handleChange('contactPreference')}
                disabled={loading}
                className="mr-2"
              />
              <span className="text-sm text-dark">Phone</span>
            </label>
          </div>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-semibold text-dark mb-2">
            Additional Notes (Optional)
          </label>
          <textarea
            name="notes"
            value={state.customer.notes}
            onChange={handleChange('notes')}
            placeholder="Any additional information you'd like to share..."
            rows="4"
            disabled={loading}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          />
        </div>
        
        <div className="text-xs text-gray-600 mb-6">
          This site is protected by reCAPTCHA and the Google{' '}
          <a href="https://policies.google.com/privacy" className="text-primary underline" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>{' '}
          and{' '}
          <a href="https://policies.google.com/terms" className="text-primary underline" target="_blank" rel="noopener noreferrer">
            Terms of Service
          </a>{' '}
          apply.
        </div>
        
        <div className="flex gap-4">
          <Button
            variant="secondary"
            onClick={handleBack}
            disabled={loading}
          >
            Back
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            disabled={loading}
            className="flex-1"
          >
            {state.isServiceable ? 'Submit Order' : 'Submit Enquiry'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CustomerDetails;
