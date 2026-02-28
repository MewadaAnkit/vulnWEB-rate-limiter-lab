const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
// REQUIRE COOKIE PARSER properly
app.use(require('cookie-parser')());
app.use(express.static('public'));


// ==========================================
// Level 1: Login Page (IP Spoofing Bypass)
// ==========================================
// Vulnerability: express-rate-limit trusts X-Forwarded-For if req.ip is overridden or trust proxy is set
// To simulate a misconfigured load balancer, we manually override req.ip with X-Forwarded-For if present
app.use((req, res, next) => {
    if (req.headers['x-forwarded-for']) {
        // In a real misconfigured app, this might happen, or 'trust proxy' might be set incorrectly
        req.ip = req.headers['x-forwarded-for'].split(',')[0].trim();
    }
    next();
});

const level1Limiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 3, // Limit each IP to 3 requests per `window` (here, per 1 minute)
    message: { error: 'Too many login attempts from this IP, please try again after a minute', level: 1 }
});

app.post('/api/level1/login', level1Limiter, (req, res) => {
    const { username, password } = req.body;

    // Simulate DB check
    if (username === 'admin' && password === 'supersecretpassword123') {
        return res.json({ success: true, message: 'Logged in successfully! Here is your flag: FLAG{ip_spoof_master}' });
    }

    return res.status(401).json({ success: false, message: 'Invalid credentials. Attempt logged IP: ' + req.ip });
});


// ==========================================
// Level 2: Forgot Password (Email Normalization Bypass)
// ==========================================
// Rate limiting based on the RAW email string provided in the request body
const level2Limiter = rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutes
    max: 3,
    validate: { xForwardedForHeader: false, default: false },
    keyGenerator: (req) => {
        // VULNERABILITY: Rate limiter uses exact raw input
        return req.body.email || req.ip;
    },
    message: { error: 'Too many password reset requests for this email address', level: 2 }
});

app.post('/api/level2/forgot-password', level2Limiter, (req, res) => {
    let { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    // Backend normalizes the email BEFORE processing
    const normalizedEmail = email.trim().toLowerCase();

    // In a real app, it would check if user exists and send email
    if (normalizedEmail === 'admin@vulnweb.com') {
        return res.json({ success: true, message: 'Password reset link sent! You bypassed the limit! FLAG{normalization_ninja}' });
    }

    return res.status(200).json({ success: true, message: `If ${normalizedEmail} exists, a reset link was sent.` });
});


// ==========================================
// Level 3: OTP Verification (Session-based Rate Limit Bypass)
// ==========================================
// Limiter tied to a session cookie
const level3Limiter = rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutes
    max: 5,
    validate: { xForwardedForHeader: false, default: false },
    keyGenerator: (req) => {
        // VULNERABILITY: Limiting based on a user-controllable cookie
        return req.cookies.session_id || req.ip;
    },
    message: { error: 'Too many incorrect OTP attempts.', level: 3 }
});

app.post('/api/level3/verify-otp', level3Limiter, (req, res) => {
    // If no session cookie, set one (simulating a login that requires OTP)
    if (!req.cookies.session_id) {
        const newSessionId = Math.random().toString(36).substring(2);
        res.cookie('session_id', newSessionId, { httpOnly: true });
    }

    const { otp } = req.body;

    // Hardcoded correct OTP for the lab
    const correctOtp = '8145';

    if (otp === correctOtp) {
        return res.json({ success: true, message: 'OTP Verified! FLAG{session_slayer}' });
    }

    return res.status(400).json({ success: false, message: 'Invalid OTP' });
});

// Helper endpoint to reset session for level 3
app.get('/api/level3/reset-session', (req, res) => {
    res.clearCookie('session_id');
    res.json({ success: true, message: 'Session reset' });
})


// ==========================================
// Level 4: API Login (JSON Batching Bypass)
// ==========================================
const level4Limiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 5, // Only 5 HTTP requests allowed per minute
    message: { error: 'Too many API requests', level: 4 }
});

app.post('/api/level4/login', level4Limiter, (req, res) => {
    // VULNERABILITY: Endpoint accepts either an object or an array of objects
    // Rate limit only counts 1 per HTTP POST, but backend processes N credentials
    const credentials = Array.isArray(req.body) ? req.body : [req.body];

    const results = [];
    let bypassed = false;

    // Simulate batch processing
    if (credentials.length > 5) {
        bypassed = true; // They sent more than the HTTP rate limit in one go
    }

    for (const cred of credentials) {
        const { username, password } = cred;
        if (username === 'admin' && password === 'qwerty123456') {
            if (bypassed) {
                results.push({ username, success: true, message: 'FLAG{batch_boss}' });
            } else {
                // Even if they get it right, don't give flag unless they actually batch bypassed
                results.push({ username, success: true, message: 'Logged in, but did you bypass the rate limit properly using batching?' });
            }
        } else {
            results.push({ username, success: false, message: 'Invalid' });
        }
    }

    return res.json({ results });
});


// ==========================================
// Level 5: Promo Code (Path Normalization Bypass)
// ==========================================

// Creates a STRICT limiter instance
const level5Limiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 3,
    message: { error: 'Promo code strictly rate limited', level: 5 }
});

// VULNERABILITY: Apply limit ONLY to the exact string path. 
// Express routes /api/level5/apply-promo and /api/level5/apply-promo/ to the same handler,
// but app.use with a specific path might only match exactly depending on config, OR
// we simulate a WAF/Middleware that only checks exact path matches.

// Simulate a WAF rule that only rate limits exact matches
app.use((req, res, next) => {
    // The "WAF" checks the exact original URL string
    if (req.originalUrl === '/api/level5/apply-promo') {
        return level5Limiter(req, res, next);
    }
    // If it's /api/level5/apply-promo/ or //api/level5... the WAF misses it!
    next();
});

app.post('/api/level5/apply-promo', (req, res) => {
    const { code } = req.body;

    // If they got here and it wasn't the exact path, they bypassed the WAF Limit
    if (req.originalUrl !== '/api/level5/apply-promo') {
        return res.json({ success: true, message: `Promo applied via bypass path ${req.originalUrl}! FLAG{path_pioneer}` });
    }

    if (code === 'WINNER') {
        return res.json({ success: true, message: 'Promo Validated' });
    }

    return res.status(400).json({ success: false, message: 'Invalid Promo Code' });
});


app.listen(PORT, () => {
    console.log(`Rate Limiting Bypass Lab running on http://localhost:${PORT}`);
});
