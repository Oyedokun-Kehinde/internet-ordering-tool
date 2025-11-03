// Mock data for testing without backend

export const mockAddressResponse = (address) => {
  // Simulate API delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        count: 1,
        addresses: [
          {
            id: "MOCK_LOC_001",
            formatted_address: address,
            street_number: "73",
            street_name: "The Avenue",
            unit: "73",
            suburb: "Ocean Grove",
            state: "VIC",
            postcode: "3226",
            latitude: -38.2667,
            longitude: 144.5167
          }
        ]
      });
    }, 500);
  });
};

export const mockQualificationResponse = (locationId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Randomly return Crisp or NBN for demo purposes
      // Crisp Wireless = 2 plans
      // NBN = 3 plans
      // This simulates different providers returning different plan counts
      const useCrisp = Math.random() > 0.5;
      
      if (useCrisp) {
        resolve({
          success: true,
          location_id: locationId,
          serviceable: true,
          provider: "crispwireless",
          technology: "Fixed Wireless",
          plans: [
            {
              plan_id: "CRISP_25_UNL",
              name: "Wireless 25",
              download_speed: "25 Mbps",
              upload_speed: "5 Mbps",
              data_allowance: "Unlimited",
              price: 69.95,
              price_formatted: "$69.95",
              price_note: "inc. GST",
              setup_fee: 0,
              setup_fee_formatted: "$0",
              contract_term: "No contract",
              features: [
                "Unlimited data",
                "No lock-in contract",
                "Local support"
              ]
            },
            {
              plan_id: "CRISP_50_UNL",
              name: "Wireless 50",
              download_speed: "50 Mbps",
              upload_speed: "10 Mbps",
              data_allowance: "Unlimited",
              price: 89.95,
              price_formatted: "$89.95",
              price_note: "inc. GST",
              setup_fee: 0,
              setup_fee_formatted: "$0",
              contract_term: "No contract",
              features: [
                "Unlimited data",
                "No lock-in contract",
                "Local support",
                "Priority support"
              ]
            }
          ]
        });
      } else {
        resolve({
          success: true,
          location_id: locationId,
          serviceable: true,
          provider: "nbn",
          technology: "FTTP",
          plans: [
            {
              plan_id: "NBN_50_FTTP_UNL",
              name: "NBN Standard (Fibre)",
              download_speed: "50 Mbps",
              upload_speed: "20 Mbps",
              data_allowance: "Unlimited",
              price: 79.95,
              price_formatted: "$79.95",
              price_note: "inc. GST",
              setup_fee: 99.00,
              setup_fee_formatted: "$99",
              contract_term: "No contract",
              features: [
                "Unlimited data",
                "NBN 50/20 speed tier",
                "Fibre to the Premises",
                "Local support"
              ]
            },
            {
              plan_id: "NBN_100_FTTP_UNL",
              name: "NBN Fast (Fibre)",
              download_speed: "100 Mbps",
              upload_speed: "40 Mbps",
              data_allowance: "Unlimited",
              price: 99.95,
              price_formatted: "$99.95",
              price_note: "inc. GST",
              setup_fee: 99.00,
              setup_fee_formatted: "$99",
              contract_term: "No contract",
              features: [
                "Unlimited data",
                "NBN 100/40 speed tier",
                "Fibre to the Premises",
                "Local support",
                "Priority support"
              ]
            },
            {
              plan_id: "NBN_250_FTTP_UNL",
              name: "NBN Superfast (Fibre)",
              download_speed: "250 Mbps",
              upload_speed: "100 Mbps",
              data_allowance: "Unlimited",
              price: 129.95,
              price_formatted: "$129.95",
              price_note: "inc. GST",
              setup_fee: 99.00,
              setup_fee_formatted: "$99",
              contract_term: "No contract",
              features: [
                "Unlimited data",
                "NBN 250/100 speed tier",
                "Fibre to the Premises",
                "Local support",
                "Priority support"
              ]
            }
          ]
        });
      }
    }, 800);
  });
};

export const mockLeadCreationResponse = (leadData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        lead_id: "LEAD-2025-" + Math.floor(Math.random() * 100000).toString().padStart(6, '0'),
        splynx_id: Math.floor(Math.random() * 10000),
        message: leadData.serviceable 
          ? "Thank you! We've received your order and will be in touch within 1 business day."
          : "Thank you! We've received your enquiry and will review service options for your address.",
        next_steps: leadData.serviceable 
          ? [
              "Check your email for confirmation",
              "Our team will contact you to arrange installation",
              "Typical installation time is 5-10 business days"
            ]
          : [
              "Check your email for confirmation",
              "Our team will perform a manual service qualification",
              "We'll contact you within 1-2 business days with options"
            ]
      });
    }, 1000);
  });
};
