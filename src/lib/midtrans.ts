const midtransClient = require("midtrans-client");

export const snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY || "SB-Mid-server-placeholder",
  clientKey: process.env.MIDTRANS_CLIENT_KEY || "SB-Mid-client-placeholder",
});
