// vonage.js
const { Vonage } = require('@vonage/server-sdk');

const vonage = new Vonage({
  apiKey: process.env.VONAGE_API_KEY,   // or hardcode: "b0b1418a"
  apiSecret: process.env.VONAGE_API_SECRET  // or hardcode: "6zwbuUiIZzG4J47Y"
});

console.log(
  "Vonage instance created with API Key:",
  process.env.VONAGE_API_KEY ? "✅" : "❌"
);

module.exports = vonage;
