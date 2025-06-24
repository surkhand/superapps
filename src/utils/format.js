/**
 * Format a token amount with up to `decimals` significant decimal places,
 * trimming trailing zeros.
 *
 * @param {string|number|bigint} raw - Raw token value (in base units).
 * @param {number} tokenDecimals - Number of decimals for the token (default 18).
 * @param {number} displayDecimals - Max decimal places to show (default 4).
 * @returns {string}
 */
export function formatTokenAmount(raw, tokenDecimals = 18, displayDecimals = 4) {
  const value = Number(BigInt(raw)) / 10 ** tokenDecimals
  return value.toFixed(displayDecimals).replace(/\.?0+$/, '')
}

/**
 * Shorten an Ethereum address to the form 0x1234…abcd.
 *
 * @param {string} address
 * @param {number} chars - Characters to keep on each side (default 4).
 * @returns {string}
 */
export function shortAddress(address, chars = 4) {
  if (!address || address.length < chars * 2 + 2) return address ?? ''
  return `${address.slice(0, chars + 2)}…${address.slice(-chars)}`
}

/**
 * Convert a Unix timestamp (seconds) to a locale date-time string.
 *
 * @param {number} ts
 * @returns {string}
 */
export function formatTimestamp(ts) {
  return new Date(ts * 1000).toLocaleString()
}
