const QRCode = require('qrcode');
const crypto = require('crypto');

/**
 * Generate unique QR code data for user
 */
const generateQRCodeData = (userId) => {
  const timestamp = Date.now();
  const hash = crypto
    .createHash('sha256')
    .update(`${userId}${process.env.JWT_SECRET}${timestamp}`)
    .digest('hex');
  
  return {
    userId,
    timestamp,
    hash: hash.substring(0, 32) // Use first 32 characters
  };
};

/**
 * Generate QR code as base64 image
 */
const generateQRCode = async (userId) => {
  try {
    const qrData = generateQRCodeData(userId);
    const qrString = JSON.stringify(qrData);
    
    const qrCodeImage = await QRCode.toDataURL(qrString, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      width: 300,
      margin: 2
    });
    
    return {
      qrCodeImage,
      qrCodeHash: qrData.hash,
      qrCodeData: qrData
    };
  } catch (error) {
    console.error('QR Code generation error:', error);
    throw error;
  }
};

/**
 * Validate QR code hash
 */
const validateQRCode = (qrCodeData, storedHash) => {
  try {
    const parsedData = typeof qrCodeData === 'string' 
      ? JSON.parse(qrCodeData) 
      : qrCodeData;
    
    return parsedData.hash === storedHash;
  } catch (error) {
    console.error('QR Code validation error:', error);
    return false;
  }
};

/**
 * Calculate loyalty points based on amount spent
 */
const calculateLoyaltyPoints = (amount) => {
  // 1 point per 10 currency units (configurable)
  const pointsPerCurrency = parseInt(process.env.POINTS_PER_CURRENCY) || 10;
  return Math.floor(amount / pointsPerCurrency);
};

/**
 * Calculate discount amount from points
 */
const calculatePointsDiscount = (points) => {
  // 10 points = 1 currency unit discount (configurable)
  const currencyPerPoint = parseInt(process.env.CURRENCY_PER_POINT) || 10;
  return Math.floor(points / currencyPerPoint);
};

module.exports = {
  generateQRCode,
  validateQRCode,
  calculateLoyaltyPoints,
  calculatePointsDiscount,
  generateQRCodeData
};
