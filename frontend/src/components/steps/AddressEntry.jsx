import { useState, useRef, useEffect } from 'react';
import { useLoadScript, Autocomplete } from '@react-google-maps/api';
import { useSignup, ACTIONS } from '../../context/SignupContext';
import { addressAPI } from '../../services/api';
import Button from '../ui/Button';
import ErrorMessage from '../ui/ErrorMessage';
import LoadingSpinner from '../ui/LoadingSpinner';

const libraries = ['places'];

const AddressEntry = () => {
  const { state, dispatch } = useSignup();
  const [address, setAddress] = useState(state.enteredAddress || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const autocompleteRef = useRef(null);
  
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_PLACES_API_KEY,
    libraries,
  });
  
  const handlePlaceSelect = () => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      
      if (place.formatted_address) {
        setAddress(place.formatted_address);
        dispatch({
          type: ACTIONS.SET_ENTERED_ADDRESS,
          payload: {
            address: place.formatted_address,
            placeId: place.place_id,
          },
        });
      }
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!address.trim()) {
      setError('Please enter an address');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await addressAPI.resolve(address, state.googlePlaceId);
      
      if (result.success && result.count > 0) {
        dispatch({
          type: ACTIONS.SET_ADDRESS_OPTIONS,
          payload: result.addresses,
        });
        
        // If only one address, select it automatically and move to next step
        if (result.count === 1) {
          dispatch({
            type: ACTIONS.SET_SELECTED_ADDRESS,
            payload: result.addresses[0],
          });
          dispatch({ type: ACTIONS.SET_STEP, payload: 3 }); // Skip to plans
        } else {
          // Multiple addresses, go to selection step
          dispatch({ type: ACTIONS.GO_TO_NEXT_STEP });
        }
      } else {
        setError(result.message || 'No matching addresses found. Please check the address and try again.');
      }
    } catch (err) {
      console.error('Address resolution error:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  
  if (loadError) {
    return (
      <div className="max-w-2xl mx-auto">
        <ErrorMessage 
          error="Failed to load Google Maps. Please check your internet connection and refresh the page." 
        />
      </div>
    );
  }
  
  if (!isLoaded) {
    return <LoadingSpinner message="Loading address search..." />;
  }
  
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-dark mb-2">Find Your Address</h2>
      <p className="text-dark opacity-80 mb-8">
        Enter your service address to check availability
      </p>
      
      <ErrorMessage error={error} onRetry={() => setError(null)} />
      
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-sm font-semibold text-dark mb-2">
            Service Address <span className="text-red-500">*</span>
          </label>
          <Autocomplete
            onLoad={(autocomplete) => (autocompleteRef.current = autocomplete)}
            onPlaceChanged={handlePlaceSelect}
            options={{
              componentRestrictions: { country: 'au' },
              fields: ['formatted_address', 'place_id', 'address_components', 'geometry'],
              types: ['address'],
            }}
          >
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Start typing your address..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              disabled={loading}
              required
            />
          </Autocomplete>
          <p className="mt-2 text-sm text-dark opacity-70">
            We only service Australian addresses
          </p>
        </div>
        
        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={loading}
          disabled={loading || !address.trim()}
        >
          Check Availability
        </Button>
      </form>
    </div>
  );
};

export default AddressEntry;
