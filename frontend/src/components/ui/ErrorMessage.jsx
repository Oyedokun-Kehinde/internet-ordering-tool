const ErrorMessage = ({ error, onRetry, contactInfo }) => {
  if (!error) return null;
  
  const getErrorDisplay = () => {
    // If error is a string, display it directly
    if (typeof error === 'string') {
      return { message: error };
    }
    
    // If error is an Error object (JavaScript error)
    if (error instanceof Error) {
      return { message: error.message || 'An unexpected error occurred. Please try again.' };
    }
    
    // If error is an object with error property (API error)
    if (error && error.error) {
      return {
        message: error.error,
        code: error.error_code,
        retryAllowed: error.retry_allowed,
        retryAfter: error.retry_after,
        contactEmail: error.contact_email,
        contactPhone: error.contact_phone,
      };
    }
    
    // If error is an object with message property
    if (error && error.message) {
      return { message: error.message };
    }
    
    // Default error message
    return { message: 'An unexpected error occurred. Please try again.' };
  };
  
  const errorDisplay = getErrorDisplay();
  
  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-6">
      <div className="flex">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-semibold text-red-800">Error</h3>
          <p className="mt-1 text-sm text-red-700">{errorDisplay.message}</p>
          
          {(errorDisplay.contactEmail || errorDisplay.contactPhone || contactInfo) && (
            <div className="mt-3 text-sm text-red-700">
              <p className="font-semibold">Need help? Contact us:</p>
              {(errorDisplay.contactEmail || contactInfo?.email) && (
                <p>Email: <a href={`mailto:${errorDisplay.contactEmail || contactInfo.email}`} className="underline">{errorDisplay.contactEmail || contactInfo.email}</a></p>
              )}
              {(errorDisplay.contactPhone || contactInfo?.phone) && (
                <p>Phone: <a href={`tel:${errorDisplay.contactPhone || contactInfo.phone}`} className="underline">{errorDisplay.contactPhone || contactInfo.phone}</a></p>
              )}
            </div>
          )}
          
          {onRetry && errorDisplay.retryAllowed !== false && (
            <div className="mt-3">
              <button
                onClick={onRetry}
                className="text-sm font-semibold text-red-800 hover:text-red-900 underline"
              >
                Try Again
              </button>
              {errorDisplay.retryAfter && (
                <span className="ml-2 text-sm text-red-600">
                  (wait {errorDisplay.retryAfter} seconds)
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;
