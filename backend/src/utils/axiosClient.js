const axios = require("axios");
const axiosRetry = require("axios-retry").default;

const client = axios.create({ timeout: 10000 });
axiosRetry(client, { retries: 2, retryDelay: axiosRetry.exponentialDelay });

module.exports = client;
