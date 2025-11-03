import { useState } from 'react';
import { useSignup, ACTIONS } from '../../context/SignupContext';
import Button from '../ui/Button';
import ErrorMessage from '../ui/ErrorMessage';

const PlanCard = ({ plan, selected, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(plan)}
      className={`border-2 rounded-lg p-6 cursor-pointer transition-all hover:shadow-lg ${
        selected ? 'border-primary bg-orange-50' : 'border-gray-300 hover:border-primary'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-dark">{plan.name}</h3>
          {plan.download_speed && (
            <p className="text-sm text-dark opacity-80 mt-1">
              {plan.download_speed} / {plan.upload_speed}
            </p>
          )}
        </div>
        <div
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
            selected ? 'border-primary bg-primary' : 'border-gray-400'
          }`}
        >
          {selected && (
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex items-baseline">
          <span className="text-3xl font-bold text-dark">{plan.price_formatted}</span>
          <span className="ml-2 text-sm text-dark opacity-80">{plan.price_note}</span>
        </div>
        {plan.setup_fee > 0 && (
          <p className="text-sm text-gray-600 mt-1">
            Setup fee: {plan.setup_fee_formatted}
          </p>
        )}
        {plan.contract_term && (
          <p className="text-sm text-gray-600 mt-1">{plan.contract_term}</p>
        )}
      </div>
      
      {plan.data_allowance && (
        <p className="text-sm font-semibold text-dark mb-3">
          Data: {plan.data_allowance}
        </p>
      )}
      
      {plan.features && plan.features.length > 0 && (
        <ul className="space-y-2">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start text-sm text-dark">
              <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const PlanSelection = () => {
  const { state, dispatch } = useSignup();
  const [error, setError] = useState(null);
  const qualificationResult = state.qualificationResult;
  
  const handleSelectPlan = (plan) => {
    dispatch({
      type: ACTIONS.SET_SELECTED_PLAN,
      payload: plan,
    });
  };
  
  const handleContinue = () => {
    if (!state.selectedPlan) {
      setError('Please select a plan to continue');
      return;
    }
    dispatch({ type: ACTIONS.GO_TO_NEXT_STEP });
  };
  
  const handleBack = () => {
    dispatch({ type: ACTIONS.GO_TO_PREVIOUS_STEP });
  };
  
  const handleProceedUnserviceable = () => {
    dispatch({ type: ACTIONS.GO_TO_NEXT_STEP });
  };
  
  // Unserviceable address flow
  if (!qualificationResult?.serviceable) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-6 w-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-semibold text-yellow-800">Service Not Available</h3>
              <p className="mt-2 text-sm text-yellow-700">
                {qualificationResult?.message || 'Unfortunately, we don\'t currently service this address through our standard providers.'}
              </p>
              {qualificationResult?.contact_message && (
                <p className="mt-2 text-sm text-yellow-700">
                  {qualificationResult.contact_message}
                </p>
              )}
            </div>
          </div>
        </div>
        
        {qualificationResult?.allow_lead_creation && (
          <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              We'd love to help!
            </h3>
            <p className="text-sm text-blue-800 mb-4">
              Please provide your contact details and we'll perform a manual service qualification.
              Our team will get back to you within 1-2 business days with available options.
            </p>
            <Button variant="primary" onClick={handleProceedUnserviceable} fullWidth>
              Continue with Enquiry
            </Button>
          </div>
        )}
        
        <div className="flex gap-4">
          <Button variant="secondary" onClick={handleBack}>
            Back
          </Button>
        </div>
      </div>
    );
  }
  
  // Serviceable address flow
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-dark mb-2">Choose Your Plan</h2>
      <p className="text-dark opacity-80 mb-2">
        Great news! We can service your address.
      </p>
      <div className="flex items-center gap-2 mb-8">
        <span className="px-3 py-1 bg-orange-100 text-primary text-sm font-semibold rounded-full">
          {qualificationResult?.provider === 'crispwireless' ? 'Crisp Wireless' : 'NBN'}
        </span>
        {qualificationResult?.technology && (
          <span className="px-3 py-1 bg-gray-100 text-dark text-sm font-semibold rounded-full">
            {qualificationResult.technology}
          </span>
        )}
      </div>
      
      <ErrorMessage error={error} onRetry={() => setError(null)} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {qualificationResult?.plans?.map((plan) => (
          <PlanCard
            key={plan.plan_id}
            plan={plan}
            selected={state.selectedPlan?.plan_id === plan.plan_id}
            onSelect={handleSelectPlan}
          />
        ))}
      </div>
      
      {(!qualificationResult?.plans || qualificationResult.plans.length === 0) && (
        <div className="text-center py-8 text-dark opacity-80">
          No plans available. Please contact us for assistance.
        </div>
      )}
      
      <div className="flex gap-4">
        <Button variant="secondary" onClick={handleBack}>
          Back
        </Button>
        <Button
          variant="primary"
          onClick={handleContinue}
          disabled={!state.selectedPlan}
          className="flex-1"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default PlanSelection;
