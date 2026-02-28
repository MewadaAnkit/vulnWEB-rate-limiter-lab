# Rate Limiting Bypass Lab 🛡️⚡

Welcome to the **Realistic Rate Limiting Bypass Lab**! This project is a deliberately vulnerable full-stack web application designed for security researchers, penetration testers, and bug bounty hunters to learn and practice various techniques for bypassing rate limiting mechanisms.

Built with a **Node.js/Express** backend and a modern **React/Vite & Tailwind CSS** frontend, the lab simulates real-world rate-limiting implementations and their common configuration flaws.

## Features ✨

- **5 Unique Vulnerable Levels:** Each level demonstrates a different rate-limiting bypass technique based on real-world bug bounty reports.
- **Realistic UI:** Modern and interactive frontend built with React and Tailwind CSS to simulate a production application.
- **Flag System:** Successfully bypassing a level will reward you with a unique `FLAG{...}` to verify your exploit.

## Getting Started 🚀

### Prerequisites

You will need the following installed on your system:
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- `npm` (comes with Node.js)

### Installation

1. Clone or download the repository.
2. Install the dependencies for both the backend and frontend.

```bash
# Install backend dependencies
cd rate-limit-lab
npm install

# Install frontend dependencies
cd frontend
npm install
```

### Running the Lab

You need to run both the backend API and the frontend development server simultaneously.

**Terminal 1 (Backend):**
```bash
cd rate-limit-lab
node server.js
# The API will run on http://localhost:3000
```

**Terminal 2 (Frontend):**
```bash
cd rate-limit-lab/frontend
npm run dev
# The UI will run on http://localhost:5173
```

Open your browser and navigate to `http://localhost:5173` to start playing!

---

## Lab Levels Overview 🎯

Here are the 5 levels you will encounter in this lab. Try to solve them without looking at the backend code first!

### Level 1: Login Page (IP Spoofing)
- **Scenario:** A standard login page with a strict 3-attempts-per-minute limit.
- **Goal:** Bypass the rate limit to brute-force the password for the `admin` user.
- **Hint:** How do proxy servers and load balancers forward client IPs to the backend?

### Level 2: Forgot Password (Data Normalization)
- **Scenario:** An email password reset endpoint. It limits the number of reset links you can send to a specific email address.
- **Goal:** Send more reset requests than allowed to the victim's email (`admin@vulnweb.com`).
- **Hint:** Rate limiters and the actual backend business logic sometimes process string inputs (like emails) differently.

### Level 3: Verify OTP (Session/Cookie Binding)
- **Scenario:** An OTP verification page that rate-limits attempts based on your active session.
- **Goal:** Bypass the 5-attempt limit to brute-force a 4-digit OTP (for the lab, the correct OTP is `8145`).
- **Hint:** What happens if the backend completely relies on the user-supplied cookie to identify the rate-limit bucket?

### Level 4: API Login (JSON Batching / GraphQL Style)
- **Scenario:** An API authentication endpoint that limits the total number of HTTP requests you can make.
- **Goal:** Test more than 5 credentials per minute against the `admin` account (Password: `qwerty123456`).
- **Hint:** Can you send multiple credential payloads within a *single* HTTP request?

### Level 5: Promo Code (Path / WAF Normalization)
- **Scenario:** A promotional code endpoint heavily protected by a restrictive Web Application Firewall (WAF) rule locking down the specific endpoint path.
- **Goal:** Submit more than 3 attempts to brute-force the promo code (`WINNER`).
- **Hint:** Does the WAF route matching perfectly align with the underlying Express web framework's route matching? Try manipulating the URI path URL.

## Disclaimer ⚠️

This project is created strictly for **educational purposes** and ethical hacking practice. Do not use the techniques demonstrated here against systems or networks that you do not own or do not have explicit permission to test. The author is not responsible for any misuse or damage caused by this software.

---
Happy Hacking! 🐞
