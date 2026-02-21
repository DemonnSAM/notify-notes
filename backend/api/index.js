// This file lives under `backend/api` so that Vercel treats it as a
// serverless function. It wraps the `express` app exported from
// `server.js` using the `serverless-http` helper.

const serverless = require("serverless-http");
const app = require("../server");

module.exports = serverless(app);
