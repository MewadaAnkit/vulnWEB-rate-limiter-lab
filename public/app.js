document.addEventListener('DOMContentLoaded', () => {

    // --- Toast Notification System ---
    const toastContainer = document.getElementById('toast-container');

    function showToast(title, message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        toast.innerHTML = `
            <div class="toast-title">${title}</div>
            <div class="toast-msg">${message}</div>
        `;

        toastContainer.appendChild(toast);

        // Remove after 4 seconds
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // --- Navigation System ---
    const navButtons = document.querySelectorAll('.nav-btn');
    const levelContainers = document.querySelectorAll('.level-container');
    const currentLevelSpan = document.getElementById('currentLevelNav');

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            // Update active Nav
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Show corresponding level
            const targetId = btn.getAttribute('data-target');
            levelContainers.forEach(container => {
                container.classList.remove('active');
            });
            document.getElementById(targetId).classList.add('active');

            // Update level number in sidebar
            currentLevelSpan.textContent = targetId.replace('level', '');
        });
    });

    // --- Level 1: Login ---
    document.getElementById('form-level1').addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = document.getElementById('l1-user').value;
        const pass = document.getElementById('l1-pass').value;

        try {
            const res = await fetch('/api/level1/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: user, password: pass })
            });

            const data = await res.json();

            if (res.status === 429) {
                showToast('Rate Limited (IP Ban)', data.error || 'Too many requests.', 'error');
            } else if (res.ok) {
                showToast('Success!', data.message, 'success');
            } else {
                showToast('Failed', data.message || 'Invalid credentials', 'error');
            }
        } catch (err) {
            console.error(err);
        }
    });

    // --- Level 2: Forgot Password ---
    document.getElementById('form-level2').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('l2-email').value;

        try {
            // Note: In real life, fetch respects exact formatting, unless the browser trims it.
            // Using standard body JSON. 
            const res = await fetch('/api/level2/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email })
            });

            const data = await res.json();

            if (res.status === 429) {
                showToast('Rate Limited', data.error || 'Too many reset requests for this email.', 'error');
            } else if (res.ok) {
                showToast('Email Sent', data.message, 'success');
            } else {
                showToast('Error', data.error || 'An error occurred', 'error');
            }
        } catch (err) {
            console.error(err);
        }
    });

    // --- Level 3: OTP Verification ---
    document.getElementById('form-level3').addEventListener('submit', async (e) => {
        e.preventDefault();
        const otp = document.getElementById('l3-otp').value;

        try {
            const res = await fetch('/api/level3/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ otp: otp })
            });

            const data = await res.json();

            if (res.status === 429) {
                showToast('Account Locked', data.error || 'Too many incorrect attempts.', 'error');
            } else if (res.ok) {
                showToast('Verified!', data.message, 'success');
            } else {
                showToast('Invalid OTP', data.message || 'Incorrect code.', 'error');
            }
            document.getElementById('l3-otp').value = ''; // clear input
        } catch (err) {
            console.error(err);
        }
    });

    // Handle session reset explicitly for ease of use in the UI without needing DevTools for the first test
    document.getElementById('l3-reset').addEventListener('click', async () => {
        try {
            const res = await fetch('/api/level3/reset-session');
            const data = await res.json();
            if (res.ok) {
                showToast('Session Cleared', 'Simulated a new login sequence. Rate limit reset.', 'info');
            }
        } catch (err) { console.error(err); }
    });

    // --- Level 4: API Login ---
    document.getElementById('form-level4').addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = document.getElementById('l4-user').value;
        const pass = document.getElementById('l4-pass').value;

        // In the UI, we only demonstrate sending a single object.
        // The bypass requires sending an Array via an intercepting proxy.
        try {
            const res = await fetch('/api/level4/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: user, password: pass }) // single object
            });

            if (res.status === 429) {
                const text = await res.text();
                showToast('API Rate Limited', 'You have hit the 5 request per minute HTTP limit.', 'error');
            } else if (res.ok) {
                const data = await res.json();
                const result = data.results[0]; // because we only sent one
                if (result.success) {
                    showToast('Login Success', result.message, 'success');
                } else {
                    showToast('Login Failed', result.message, 'error');
                }
            }
        } catch (err) {
            console.error(err);
        }
    });

    // --- Level 5: Promo Code ---
    document.getElementById('form-level5').addEventListener('submit', async (e) => {
        e.preventDefault();
        const code = document.getElementById('l5-code').value;

        try {
            const res = await fetch('/api/level5/apply-promo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code: code })
            });

            if (res.status === 429) {
                showToast('Blocked by WAF', 'Too many requests to this promo route.', 'error');
            } else if (res.ok) {
                const data = await res.json();
                showToast('Promo Success!', data.message, 'success');
            } else {
                const data = await res.json();
                showToast('Failed', data.message || 'Invalid promo code', 'error');
            }
        } catch (err) {
            console.error(err);
        }
    });

});
