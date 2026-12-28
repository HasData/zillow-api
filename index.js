const { ZILLOW_LISTING_API, ZILLOW_PROPERTY_API } = require('./consts');
const { buildQuery, doRequest } = require('./utils/http');

class ZillowAPI {
  /**
   * @param {string} apiKey - HasData API key
   */
  constructor(apiKey = null) {
    if (!apiKey) {
      throw new Error('API Key is not provided');
    }

    this.apiKey = apiKey;
  }

  request(url, params) {
    const query = buildQuery({ ...params, source: 'nodejs_sdk' });

    return doRequest(`${url}?${query}`, { apiKey: this.apiKey });
  }

  async search(params) {
    return this.request(ZILLOW_LISTING_API, params);
  }

  async property(params) {
    return this.request(ZILLOW_PROPERTY_API, params);
  }
}

module.exports = ZillowAPI;
