import { useSignup } from '../context/SignupContext';
import ProgressBar from './ui/ProgressBar';
import AddressEntry from './steps/AddressEntry';
import AddressSelection from './steps/AddressSelection';
import PlanSelection from './steps/PlanSelection';
import CustomerDetails from './steps/CustomerDetails';
import Confirmation from './steps/Confirmation';

const SignupForm = () => {
  const { state } = useSignup();
  
  const renderStep = () => {
    switch (state.currentStep) {
      case 1:
        return <AddressEntry />;
      case 2:
        return <AddressSelection />;
      case 3:
        return <PlanSelection />;
      case 4:
        return <CustomerDetails />;
      case 5:
        return <Confirmation />;
      default:
        return <AddressEntry />;
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Demo Mode Banner */}
        <div className="bg-primary text-white px-4 py-3 rounded-lg mb-6 text-center">
          <p className="text-sm font-semibold">
            🎨 DEMO MODE - Using mock data (Backend API not connected yet)
          </p>
        </div>
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-dark mb-2">
            Sign Up for Internet Service
          </h1>
          <p className="text-lg text-dark opacity-80">
            Fast, reliable internet for your home or business
          </p>
        </div>
        
        {/* Progress Bar - Hide on confirmation step */}
        {state.currentStep < 5 && (
          <div className="max-w-4xl mx-auto mb-12">
            <ProgressBar currentStep={state.currentStep} />
          </div>
        )}
        
        {/* Step Content */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {renderStep()}
        </div>
        
        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-600">
          <p>Questions? Contact us at{' '}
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
    </div>
  );
};

export default SignupForm;
