/**
 * Load reCAPTCHA v3 script
 */
export const loadRecaptcha = () => {
  return new Promise((resolve, reject) => {
    // Check if already loaded
    if (window.grecaptcha) {
      resolve(window.grecaptcha);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${import.meta.env.VITE_RECAPTCHA_SITE_KEY}`;
    script.async = true;
    script.defer = true;
    
    script.onload = () => {
      window.grecaptcha.ready(() => {
        resolve(window.grecaptcha);
      });
    };
    
    script.onerror = () => {
      reject(new Error('Failed to load reCAPTCHA'));
    };
    
    document.head.appendChild(script);
  });
};

/**
 * Execute reCAPTCHA and get token
 * @param {string} action - Action name for reCAPTCHA
 * @returns {Promise<string>} reCAPTCHA token
 */
export const executeRecaptcha = async (action = 'submit_lead') => {
  // In demo/development mode without a valid reCAPTCHA key, return a mock token
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  
  if (!siteKey || siteKey === 'your_recaptcha_site_key_here') {
    console.log('Demo mode: Using mock reCAPTCHA token');
    return 'DEMO_CAPTCHA_TOKEN_' + Math.random().toString(36).substring(7);
  }
  
  try {
    await loadRecaptcha();
    
    const token = await window.grecaptcha.execute(
      siteKey,
      { action }
    );
    
    return token;
  } catch (error) {
    console.error('reCAPTCHA error:', error);
    throw new Error('Failed to verify security check');
  }
};
