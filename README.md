# Usman — Typography-Driven Developer Portfolio

A multi-page, Awwwards-inspired personal portfolio website for **Usman** (*Creative Frontend Developer & Web Designer*), built with **HTML5, CSS3, Vanilla JavaScript (ES6+), Bootstrap 5, GSAP + ScrollTrigger, Font Awesome, and Bootstrap Icons**, paired with a secure Node.js/Express backend endpoint for the minimalist Global Contact Modal.

## Folder Structure

```text
usman-awwwards-portfolio/
├── index.html
├── about.html
├── projects.html
├── contact.html
├── package.json
├── .gitignore
├── README.md
├── assets/
│   ├── images/        (profile-placeholder.png, project-1..6.png)
│   ├── icons/         (favicon.svg)
│   ├── fonts/
│   └── documents/     (Usman-CV-Placeholder.txt)
├── css/
│   ├── style.css
│   ├── dark-mode.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── theme.js
│   ├── cursor.js
│   ├── animations.js
│   ├── contact.js
│   └── back-to-top.js
├── config/
│   └── .env.example
└── backend/
    ├── server.js
    └── mailer.js
```

## Running Locally & Configuring Email Delivery

1. Install **Node.js (v18+)** if not already installed.
2. Inside `usman-awwwards-portfolio/`, install backend dependencies:
   ```bash
   npm install
   ```
3. Copy `config/.env.example` to `config/.env` and fill in `RECIPIENT_EMAIL` and either SMTP or Resend credentials.
4. Start the server:
   ```bash
   npm start
   ```
5. Open `http://localhost:3000` in your browser.
