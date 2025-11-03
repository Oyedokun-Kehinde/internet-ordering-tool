import { useState, useEffect } from 'react';
import { useSignup, ACTIONS } from '../../context/SignupContext';
import { qualificationAPI } from '../../services/api';
import Button from '../ui/Button';
import ErrorMessage from '../ui/ErrorMessage';

const AddressSelection = () => {
  const { state, dispatch } = useSignup();
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const handleSelect = async (address) => {
    setSelectedId(address.id);
    dispatch({
      type: ACTIONS.SET_SELECTED_ADDRESS,
      payload: address,
    });
    
    // Auto-trigger qualification
    setLoading(true);
    setError(null);
    
    try {
      const result = await qualificationAPI.qualify(address.id);
      
      dispatch({
        type: ACTIONS.SET_QUALIFICATION_RESULT,
        payload: result,
      });
      
      // Move to plans step
      dispatch({ type: ACTIONS.GO_TO_NEXT_STEP });
    } catch (err) {
      console.error('Qualification error:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  
  const handleBack = () => {
    dispatch({ type: ACTIONS.GO_TO_PREVIOUS_STEP });
  };
  
  if (loading) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="flex flex-col items-center justify-center py-12">
          <svg className="animate-spin h-12 w-12 text-primary mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-dark opacity-80 text-lg">Checking service availability...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-dark mb-2">Select Your Address</h2>
      <p className="text-dark opacity-80 mb-8">
        Multiple addresses found. Please select the correct one.
      </p>
      
      <ErrorMessage error={error} onRetry={() => setError(null)} />
      
      <div className="space-y-3 mb-8">
        {state.addressOptions.map((address) => (
          <button
            key={address.id}
            onClick={() => handleSelect(address)}
            disabled={loading}
            className={`w-full text-left p-4 border-2 rounded-lg transition-all hover:border-primary hover:bg-orange-50 ${
              selectedId === address.id ? 'border-primary bg-orange-50' : 'border-gray-300'
            } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedId === address.id
                      ? 'border-primary bg-primary'
                      : 'border-gray-400'
                  }`}
                >
                  {selectedId === address.id && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </div>
              <div className="ml-3">
                <p className="font-semibold text-dark">{address.formatted_address}</p>
                {address.unit && (
                  <p className="text-sm text-dark opacity-80 mt-1">Unit: {address.unit}</p>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
      
      <div className="flex gap-4">
        <Button
          variant="secondary"
          onClick={handleBack}
          disabled={loading}
        >
          Back
        </Button>
      </div>
    </div>
  );
};

export default AddressSelection;
