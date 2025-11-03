import { useSignup } from '../../context/SignupContext';
import Button from '../ui/Button';

const Confirmation = () => {
  const { state } = useSignup();
  
  const handleStartOver = () => {
    window.location.reload();
  };
  
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        </div>
        
        <h2 className="text-3xl font-bold text-dark mb-2">
          {state.isServiceable ? 'Order Received!' : 'Enquiry Received!'}
        </h2>
        
        <p className="text-lg text-dark opacity-80 mb-4">
          {state.confirmationMessage || 'Thank you for your submission!'}
        </p>
        
        {state.leadReference && (
          <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg inline-block">
            <p className="text-sm text-dark opacity-90">
              Reference Number: <span className="font-semibold">{state.leadReference}</span>
            </p>
          </div>
        )}
      </div>
      
      {state.selectedAddress && (
        <div className="bg-gray-50 border border-gray-200 p-6 rounded-lg mb-6">
          <h3 className="font-semibold text-dark mb-3">Service Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Address:</span>
              <span className="font-medium text-gray-900 text-right ml-4">
                {state.selectedAddress.formatted_address}
              </span>
            </div>
            
            {state.selectedPlan && (
              <>
                <div className="flex justify-between">
                  <span className="text-gray-600">Plan:</span>
                  <span className="font-medium text-gray-900">{state.selectedPlan.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Monthly Price:</span>
                  <span className="font-medium text-gray-900">
                    {state.selectedPlan.price_formatted} {state.selectedPlan.price_note}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      
      {state.customer && (
        <div className="bg-gray-50 border border-gray-200 p-6 rounded-lg mb-6">
          <h3 className="font-semibold text-dark mb-3">Contact Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Name:</span>
              <span className="font-medium text-gray-900">
                {state.customer.firstName} {state.customer.lastName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Email:</span>
              <span className="font-medium text-gray-900">{state.customer.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Phone:</span>
              <span className="font-medium text-gray-900">{state.customer.phone}</span>
            </div>
          </div>
        </div>
      )}
      
      {state.nextSteps && state.nextSteps.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 p-6 rounded-lg mb-8">
          <h3 className="font-semibold text-dark mb-3">Next Steps</h3>
          <ul className="space-y-2">
            {state.nextSteps.map((step, index) => (
              <li key={index} className="flex items-start text-sm text-dark opacity-90">
                <svg className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {step}
              </li>
            ))}
          </ul>
        </div>
      )}
      
      <div className="text-center">
        <Button variant="secondary" onClick={handleStartOver}>
          Start New Order
        </Button>
      </div>
      
      <div className="mt-8 text-center text-sm text-gray-600">
        <p>Need help? Contact us:</p>
        <p className="mt-1 text-dark opacity-80">
          <a href="mailto:sales@crispwireless.com.au" className="text-primary hover:underline">
            sales@crispwireless.com.au
          </a>
          {' or '}
          <a href="tel:1300274771" className="text-primary hover:underline">
            1300 CRISP1
          </a>
        </p>
      </div>
    </div>
  );
};

export default Confirmation;
