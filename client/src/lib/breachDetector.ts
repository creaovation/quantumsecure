/**
 * Breach Detection using Have I Been Pwned (HIBP) k-anonymity API
 * 
 * This module checks if a password appears in known data breaches using the
 * HIBP k-anonymity API, which is privacy-respecting:
 * 
 * 1. Password is hashed locally using SHA-1
 * 2. Only the first 5 characters of the hash are sent to HIBP
 * 3. HIBP returns all hashes starting with those characters
 * 4. Browser checks locally if there's a match (no full hash sent)
 * 
 * Reference: https://haveibeenpwned.com/API/v3#SearchingPwnedPasswordsByRange
 */

/**
 * Convert string to SHA-1 hash (browser-native)
 */
async function sha1(str: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-1', data);
  
  // Convert ArrayBuffer to hex string
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  
  return hashHex.toUpperCase();
}

/**
 * Check if password appears in HIBP breach database
 * Returns the number of times the password was found in breaches (0 = not found)
 */
export async function checkBreachStatus(password: string): Promise<{
  isBreached: boolean;
  breachCount: number;
  error?: string;
}> {
  try {
    // Hash the password
    const fullHash = await sha1(password);
    const hashPrefix = fullHash.substring(0, 5);
    const hashSuffix = fullHash.substring(5);
    
    // Query HIBP API with prefix (k-anonymity)
    // This endpoint returns all hashes starting with the prefix
    const response = await fetch(
      `https://api.pwnedpasswords.com/range/${hashPrefix}`,
      {
        method: 'GET',
        headers: {
          'User-Agent': 'QuantumIdentityVault/1.0',
        },
      }
    );
    
    if (!response.ok) {
      // Rate limited or other error
      if (response.status === 429) {
        return {
          isBreached: false,
          breachCount: 0,
          error: 'Rate limited. Please try again in a moment.',
        };
      }
      throw new Error(`HIBP API error: ${response.status}`);
    }
    
    // Parse the response
    const text = await response.text();
    const lines = text.split('\r\n');
    
    // Look for a matching suffix
    for (const line of lines) {
      const [suffix, count] = line.split(':');
      if (suffix === hashSuffix) {
        // Password found in breaches
        return {
          isBreached: true,
          breachCount: parseInt(count, 10),
        };
      }
    }
    
    // Password not found in breaches
    return {
      isBreached: false,
      breachCount: 0,
    };
  } catch (error) {
    console.error('Breach detection error:', error);
    return {
      isBreached: false,
      breachCount: 0,
      error: 'Unable to check breach status. Please try again.',
    };
  }
}

/**
 * Format breach count for display
 */
export function formatBreachCount(count: number): string {
  if (count === 0) return 'Not found in breaches';
  if (count === 1) return 'Found in 1 breach';
  if (count < 1000) return `Found in ${count} breaches`;
  if (count < 1000000) return `Found in ${(count / 1000).toFixed(1)}k breaches`;
  return `Found in ${(count / 1000000).toFixed(1)}M breaches`;
}

/**
 * Get risk level based on breach count
 */
export function getBreachRiskLevel(count: number): 'safe' | 'warning' | 'critical' {
  if (count === 0) return 'safe';
  if (count < 10) return 'warning';
  return 'critical';
}
