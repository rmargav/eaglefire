<?php
/**
 * Eagle Fire Server-Side Mail & SMTP Configuration
 * Keep this file on the server only. Never expose credentials in HTML or JS.
 *
 * DEPLOYMENT SETUP:
 * Fill in your hosting/email provider SMTP credentials below before going live.
 * Common cPanel / hosting values:
 *   - SMTP_HOST: 'mail.eaglefire.in' (or 'smtp.gmail.com' / your host's SMTP server)
 *   - SMTP_PORT: 587 (with 'tls') or 465 (with 'ssl')
 *   - SMTP_USERNAME: 'info@eaglefire.in'
 *   - SMTP_PASSWORD: 'YOUR_EMAIL_ACCOUNT_OR_APP_PASSWORD'
 */

if (!defined('EAGLEFIRE_MAIL')) {
    http_response_code(403);
    exit('Forbidden');
}

// Recipient & Sender Settings
define('EF_TO_EMAIL',   'info@eaglefire.in');
define('EF_TO_NAME',    'Eagle Fire');
define('EF_FROM_EMAIL', 'info@eaglefire.in');
define('EF_FROM_NAME',  'Eagle Fire Website');

// Transport Mode: 'smtp' (recommended when SMTP credentials are set) or 'auto'
define('EF_MAIL_MODE', 'smtp');

// SMTP Server Credentials (required for 'smtp' mode)
define('EF_SMTP_HOST',       'mail.eaglefire.in');
define('EF_SMTP_PORT',       587);
define('EF_SMTP_ENCRYPTION', 'tls'); // 'tls' or 'ssl'
define('EF_SMTP_USERNAME',   'info@eaglefire.in');
define('EF_SMTP_PASSWORD',   getenv('EAGLEFIRE_SMTP_PASSWORD') ?: ''); // Set via env var or enter your SMTP password here on the server
