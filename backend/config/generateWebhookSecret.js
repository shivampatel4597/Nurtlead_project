const crypto = require('crypto');

function generateWebhookSecret() {
    // Generate random bytes and encode to Base64
    const randomBytes = crypto.randomBytes(32); // 32 bytes = 256 bits
    const base64String = randomBytes.toString('base64');
    
    // Remove padding and add suffix
    const cleanBase64 = base64String.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
    const suffix = '_pc'; // Your custom suffix
    
    return cleanBase64 + suffix;
}

module.exports = generateWebhookSecret
