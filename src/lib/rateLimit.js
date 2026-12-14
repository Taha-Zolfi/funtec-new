// Rate limiting utility for API routes
// Uses in-memory store (for single instance) or can be extended to use Redis for distributed systems

const rateLimitStore = new Map();

/**
 * Check if request should be rate limited
 * @param {string} identifier - Unique identifier (e.g., IP address, phone number)
 * @param {number} windowMs - Time window in milliseconds (default: 200000 = 200 seconds)
 * @param {number} maxRequests - Maximum requests per window (default: 1)
 * @returns {Object} { allowed: boolean, remaining: number, resetAt: Date }
 */
export function checkRateLimit(identifier, windowMs = 200000, maxRequests = 1) {
  const now = Date.now();
  const key = identifier;
  
  const record = rateLimitStore.get(key);
  
  if (!record || now > record.resetAt) {
    // Create new record or reset expired one
    const resetAt = now + windowMs;
    rateLimitStore.set(key, {
      count: 1,
      resetAt,
      firstRequest: now
    });
    
    // Cleanup old entries periodically (every 10 minutes)
    if (Math.random() < 0.01) {
      cleanupExpiredEntries();
    }
    
    return {
      allowed: true,
      remaining: maxRequests - 1,
      resetAt: new Date(resetAt)
    };
  }
  
  if (record.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      resetAt: new Date(record.resetAt)
    };
  }
  
  record.count++;
  return {
    allowed: true,
    remaining: maxRequests - record.count,
    resetAt: new Date(record.resetAt)
  };
}

function cleanupExpiredEntries() {
  const now = Date.now();
  for (const [key, record] of rateLimitStore.entries()) {
    if (now > record.resetAt) {
      rateLimitStore.delete(key);
    }
  }
}

/**
 * Get client identifier from request
 * @param {Request} request - Next.js request object
 * @returns {string} - Client identifier (IP address)
 */
export function getClientIdentifier(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0].trim() : 
            (request.headers.get('x-real-ip') || 'unknown');
  return ip;
}

