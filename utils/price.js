// utils/price.js

// "$29.99" or "Item total: $39.98" -> 2999 / 3998 (integer cents, avoids float errors)
function toCents(text) {
  const match = text.match(/\$\s*([\d,]+\.\d{2})/);
  if (!match) throw new Error(`No price found in text: "${text}"`);
  return Math.round(parseFloat(match[1].replace(/,/g, '')) * 100);
}

module.exports = { toCents };
