const crypto=require('crypto');
// Explicitly simulated provider: never represents a real mobile-money transfer.
exports.initiate=async({orderId,amount,method,simulate='success'})=>({reference:`SIM-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,orderId,amount,method,status:simulate==='success'?'simulated_success':'simulated_failed',mode:'SANDBOX',note:'Simulation only. No real mobile-money transaction was made.'});
