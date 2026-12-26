<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

function field(string $name): string {
    return isset($_POST[$name]) ? trim((string) $_POST[$name]) : '';
}

function stripCrlf(string $value): string {
    return str_replace(["\r", "\n"], '', $value);
}

// Honeypot: bots that fill this hidden field get a fake success, no email sent.
if (field('botcheck') !== '') {
    echo json_encode(['success' => true]);
    exit;
}

$name = field('name');
$email = field('email');
$inquiryType = field('inquiryType');
$message = field('message');
$company = field('company');
$budgetRange = field('budgetRange');
$asset = field('asset');

if ($name === '' || $email === '' || $inquiryType === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Missing or invalid required fields']);
    exit;
}

$to = 'contact@pradostrategies.com';
$subject = 'New inquiry: ' . stripCrlf($inquiryType);

$lines = [
    "Name: $name",
    $company !== '' ? "Company: $company" : null,
    "Email: $email",
    "Inquiry Type: $inquiryType",
    $budgetRange !== '' ? "Budget Range: $budgetRange" : null,
    $asset !== '' ? "Digital Asset or Sector: $asset" : null,
    '',
    'Message:',
    $message,
];
$body = implode("\n", array_values(array_filter($lines, fn($line) => $line !== null)));

$headers = implode("\r\n", [
    'From: Prado Strategies Website <noreply@pradostrategies.com>',
    'Reply-To: ' . stripCrlf($email),
    'Content-Type: text/plain; charset=UTF-8',
]);

$sent = mail($to, $subject, $body, $headers);

if ($sent) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'mail() failed']);
}
