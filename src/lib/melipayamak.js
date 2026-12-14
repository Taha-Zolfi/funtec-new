// Helper functions to interact with Melipayamak API
// Environment variables supported:
// - MELIPAYAMAK_OTP_URL (URL for OTP endpoint with token)

// Function to send OTP via Melipayamak
export async function sendOtp({ to }) {
  if (!to) throw new Error('recipient-number-required');

  // Security: Never hardcode API keys - must use environment variable
  const otpUrl = process.env.MELIPAYAMAK_OTP_URL;
  if (!otpUrl) {
    throw new Error('MELIPAYAMAK_OTP_URL environment variable is not set');
  }

  try {
    const response = await fetch(otpUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ to })
    });

    const data = await response.json();

    if (!response.ok) {
      // Don't log sensitive data in production
      if (process.env.NODE_ENV === 'development') {
        console.error('Melipayamak OTP send failed:', response.status, data);
      }
      return {
        ok: false,
        error: data.status || 'Failed to send OTP',
        status: response.status
      };
    }

    return {
      ok: true,
      code: data.code
    };
  } catch (err) {
    // Don't log sensitive errors in production
    if (process.env.NODE_ENV === 'development') {
      console.error('Error sending OTP:', err);
    }
    return {
      ok: false,
      error: err.message
    };
  }
}

// Legacy SMS sending function (keeping for backward compatibility)
export async function sendSms({ to, text }) {
  if (!to || !text) throw new Error('to-and-text-required');

  // 1. Try New REST API (Preferred) - Matches login implementation
  if (process.env.MELIPAYAMAK_API_KEY) {
    const apiKey = process.env.MELIPAYAMAK_API_KEY;
    const from = process.env.MELIPAYAMAK_FROM_NUMBER || process.env.MELIPAYAMAK_FROM || '';

    // Convert array to comma-separated string if needed
    const toParam = Array.isArray(to) ? to.join(',') : String(to);

    try {
      const response = await fetch(`https://console.melipayamak.com/api/send/simple/${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to: toParam, text }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (process.env.NODE_ENV === 'development') {
          console.error('Melipayamak New API failed:', response.status, errorData);
        }
        return { ok: false, error: errorData.status || 'Failed to send SMS via New API' };
      }

      const data = await response.json();
      return { ok: true, result: data };
    } catch (err) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Error sending SMS via New API:', err);
      }
      return { ok: false, error: err.message };
    }
  }

  // 2. Legacy SMS sending function (Fallback)
  const username = process.env.MELIPAYAMAK_USERNAME;
  const password = process.env.MELIPAYAMAK_PASSWORD;
  const from = process.env.MELIPAYAMAK_FROM || '';
  const apiUrlOverride = process.env.MELIPAYAMAK_URL || '';

  if (!username || !password) {
    const msg = 'Missing MELIPAYAMAK_USERNAME or MELIPAYAMAK_PASSWORD in environment. Please set them to use the legacy SendSimpleSMS endpoint.';
    if (process.env.NODE_ENV === 'development') {
      console.error(msg);
    }
    return { ok: false, error: msg };
  }

  // Official (non-WSDL) endpoint documented:
  // http://api.payamak-panel.com/post/Send.asmx/SendSimpleSMS?username=&password=&to=&from=&text=&isflash=
  const baseUrl = apiUrlOverride || 'http://api.payamak-panel.com/post/Send.asmx/SendSimpleSMS';

  // The API accepts multiple recipients as comma-separated 'to' query param.
  const toParam = Array.isArray(to) ? to.join(',') : String(to);
  const params = new URLSearchParams({
    username: username,
    password: password,
    to: toParam,
    from: from,
    text: text,
    isflash: 'false'
  });

  const url = `${baseUrl}?${params.toString()}`;

  try {
    const res = await fetch(url, { method: 'GET' });
    const body = await res.text();
    if (!res.ok) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Melipayamak send failed:', res.status, body);
      }
      // try to parse XML snippet if possible
      const parsed = parsePayamakResponse(body);
      return { ok: false, status: res.status, body, parsed };
    }

    // The service returns XML/text. We'll return the raw body for debugging.
    const parsed = parsePayamakResponse(body);
    return { ok: true, status: res.status, body, parsed };
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Melipayamak send exception:', error);
    }
    return { ok: false, error: error.message };
  }
}

function parsePayamakResponse(body) {
  try {
    // Try simple XML parsing to extract <string>...</string> values
    const m = body.match(/<string[^>]*>([^<]*)<\/string>/g);
    if (m && m.length > 0) {
      const values = m.map(s => s.replace(/<string[^>]*>|<\/string>/g, '').trim());
      return { type: 'arrayOfString', values };
    }
    // Fallback: try to find any Persian error text snippet
    const persianMatch = body.match(/[\u0600-\u06FF\s\d\/:]{5,200}/g);
    if (persianMatch) return { type: 'text', values: persianMatch.map(s => s.trim()) };
    return { type: 'unknown', raw: body.substring(0, 1000) };
  } catch (e) {
    return { type: 'parse-error', error: String(e) };
  }
}
