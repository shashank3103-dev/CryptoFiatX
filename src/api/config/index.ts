const CONFIG = {
  NETWORKING: {
    REQUEST_TIMEOUT_MS: 40000,
    REQUEST_TIMEOUT_HE_MS: 3000,
    CACHE_TTL: 40000,
  },

  API_ENVIRONMENTS: {
    ENABLED: true,
    PROD: {
      BASE_HTTPS_URL: 'https://baseProdUrl/webservices/rest/',
    },
    UAT: {
      BASE_HTTPS_URL: 'https://baseUatUrl/webservices/rest/',
    },
  },
};

export default CONFIG;
