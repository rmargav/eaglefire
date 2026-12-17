<?php
/**
 * Eagle Fire Contact Form Endpoint (PHPMailer + SMTP)
 * Returns JSON: { "success": bool, "message": string }
 */

define('EAGLEFIRE_MAIL', true);
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method. Please submit the contact form.'
    ]);
    exit;
}

require_once __DIR__ . '/mail_config.php';
require_once __DIR__ . '/vendors/phpmailer/PHPMailerAutoload.php';

function ef_clean_line($value) {
    $value = trim(strip_tags((string)$value));
    return preg_replace("/[\r\n]+/", ' ', $value);
}

$name    = isset($_POST['name']) ? ef_clean_line($_POST['name']) : '';
$email   = isset($_POST['email']) ? trim((string)$_POST['email']) : '';
$phone   = isset($_POST['phone']) ? ef_clean_line($_POST['phone']) : '';
$city    = isset($_POST['city']) ? ef_clean_line($_POST['city']) : '';
$subject = isset($_POST['subject']) ? ef_clean_line($_POST['subject']) : (isset($_POST['product']) ? ef_clean_line($_POST['product']) : '');
$message = isset($_POST['message']) ? trim(strip_tags((string)$_POST['message'])) : '';

// Server-side validation
if (strlen($name) < 2) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter your full name (at least 2 characters).']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}

if ($phone === '' || strlen(preg_replace('/[^0-9+]/', '', $phone)) < 7) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter a valid phone number.']);
    exit;
}

if ($subject === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter a subject or product/service of interest.']);
    exit;
}

if (strlen($message) < 5) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter your enquiry message.']);
    exit;
}

$mail = new PHPMailer(true);

try {
    $mail->CharSet = 'UTF-8';

    $smtpConfigured = (EF_SMTP_HOST !== '' && EF_SMTP_USERNAME !== '' && EF_SMTP_PASSWORD !== '');

    if (EF_MAIL_MODE === 'smtp') {
        if (!$smtpConfigured) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Mail server SMTP credentials are not configured on the server yet. Please call +91 80007 15010 or email info@eaglefire.in.'
            ]);
            exit;
        }
        $mail->isSMTP();
        $mail->Host       = EF_SMTP_HOST;
        $mail->SMTPAuth   = true;
        $mail->Username   = EF_SMTP_USERNAME;
        $mail->Password   = EF_SMTP_PASSWORD;
        $mail->SMTPSecure = EF_SMTP_ENCRYPTION;
        $mail->Port       = (int)EF_SMTP_PORT;
    } elseif ($smtpConfigured) {
        $mail->isSMTP();
        $mail->Host       = EF_SMTP_HOST;
        $mail->SMTPAuth   = true;
        $mail->Username   = EF_SMTP_USERNAME;
        $mail->Password   = EF_SMTP_PASSWORD;
        $mail->SMTPSecure = EF_SMTP_ENCRYPTION;
        $mail->Port       = (int)EF_SMTP_PORT;
    } else {
        $mail->isMail();
    }

    $mail->setFrom(EF_FROM_EMAIL, EF_FROM_NAME);
    $mail->addAddress(EF_TO_EMAIL, EF_TO_NAME);
    $mail->addReplyTo($email, $name);

    $mail->Subject = 'Eagle Fire Enquiry: ' . $subject;
    $mail->isHTML(false);
    $mail->Body = "New enquiry submitted via Eagle Fire website:\n\n"
        . "Name: " . $name . "\n"
        . "Email: " . $email . "\n"
        . "Phone: " . $phone . "\n"
        . ($city !== '' ? "City: " . $city . "\n" : '')
        . "Subject / Product: " . $subject . "\n\n"
        . "Message:\n" . $message . "\n";

    $mail->send();

    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your enquiry has been sent to Eagle Fire. Our team will get back to you shortly.'
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'We could not send your message right now. Please try again later or contact us at info@eaglefire.in or +91 80007 15010.'
    ]);
}
