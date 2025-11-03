import { createContext, useContext, useReducer } from 'react';

// Initial state matching the PRD specifications
const initialState = {
  // Step tracking (1=address, 2=select address, 3=plans, 4=details, 5=confirmation)
  currentStep: 1,
  
  // Address data
  enteredAddress: '',
  googlePlaceId: '',
  addressOptions: [],
  selectedAddress: null,
  
  // Qualification data
  qualificationResult: null,
  selectedPlan: null,
  isServiceable: true,
  
  // Customer data
  customer: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    contactPreference: 'email',
    notes: '',
  },
  
  // Security
  captchaToken: null,
  
  // UI state
  loading: false,
  error: null,
  
  // Confirmation
  leadReference: null,
  confirmationMessage: null,
  nextSteps: [],
};

// Action types
export const ACTIONS = {
  SET_STEP: 'SET_STEP',
  SET_ENTERED_ADDRESS: 'SET_ENTERED_ADDRESS',
  SET_ADDRESS_OPTIONS: 'SET_ADDRESS_OPTIONS',
  SET_SELECTED_ADDRESS: 'SET_SELECTED_ADDRESS',
  SET_QUALIFICATION_RESULT: 'SET_QUALIFICATION_RESULT',
  SET_SELECTED_PLAN: 'SET_SELECTED_PLAN',
  SET_CUSTOMER_FIELD: 'SET_CUSTOMER_FIELD',
  SET_CUSTOMER_DATA: 'SET_CUSTOMER_DATA',
  SET_CAPTCHA_TOKEN: 'SET_CAPTCHA_TOKEN',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_CONFIRMATION: 'SET_CONFIRMATION',
  RESET_STATE: 'RESET_STATE',
  GO_TO_NEXT_STEP: 'GO_TO_NEXT_STEP',
  GO_TO_PREVIOUS_STEP: 'GO_TO_PREVIOUS_STEP',
};

// Reducer function
const signupReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_STEP:
      return { ...state, currentStep: action.payload, error: null };
    
    case ACTIONS.SET_ENTERED_ADDRESS:
      return {
        ...state,
        enteredAddress: action.payload.address,
        googlePlaceId: action.payload.placeId || '',
      };
    
    case ACTIONS.SET_ADDRESS_OPTIONS:
      return { ...state, addressOptions: action.payload };
    
    case ACTIONS.SET_SELECTED_ADDRESS:
      return { ...state, selectedAddress: action.payload };
    
    case ACTIONS.SET_QUALIFICATION_RESULT:
      return {
        ...state,
        qualificationResult: action.payload,
        isServiceable: action.payload?.serviceable || false,
      };
    
    case ACTIONS.SET_SELECTED_PLAN:
      return { ...state, selectedPlan: action.payload };
    
    case ACTIONS.SET_CUSTOMER_FIELD:
      return {
        ...state,
        customer: {
          ...state.customer,
          [action.payload.field]: action.payload.value,
        },
      };
    
    case ACTIONS.SET_CUSTOMER_DATA:
      return { ...state, customer: { ...state.customer, ...action.payload } };
    
    case ACTIONS.SET_CAPTCHA_TOKEN:
      return { ...state, captchaToken: action.payload };
    
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    
    case ACTIONS.SET_CONFIRMATION:
      return {
        ...state,
        leadReference: action.payload.leadReference,
        confirmationMessage: action.payload.message,
        nextSteps: action.payload.nextSteps || [],
      };
    
    case ACTIONS.GO_TO_NEXT_STEP:
      return { ...state, currentStep: state.currentStep + 1, error: null };
    
    case ACTIONS.GO_TO_PREVIOUS_STEP:
      return { ...state, currentStep: Math.max(1, state.currentStep - 1), error: null };
    
    case ACTIONS.RESET_STATE:
      return initialState;
    
    default:
      return state;
  }
};

// Create context
const SignupContext = createContext();

// Provider component
export const SignupProvider = ({ children }) => {
  const [state, dispatch] = useReducer(signupReducer, initialState);
  
  return (
    <SignupContext.Provider value={{ state, dispatch }}>
      {children}
    </SignupContext.Provider>
  );
};

// Custom hook to use the signup context
export const useSignup = () => {
  const context = useContext(SignupContext);
  if (!context) {
    throw new Error('useSignup must be used within a SignupProvider');
  }
  return context;
};

export default SignupContext;
