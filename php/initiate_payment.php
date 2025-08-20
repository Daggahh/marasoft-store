<?php
session_start();
require_once '../config/config.php';
require_once '../config/database.php';
require_once '../includes/functions.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJsonResponse(false, 'Invalid request method');
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    sendJsonResponse(false, 'Invalid JSON data');
}

$requiredFields = ['merchant_tx_ref', 'redirect_url', 'name', 'email_address', 'phone_number', 'amount', 'currency'];
foreach ($requiredFields as $field) {
    if (!isset($input[$field]) || empty($input[$field])) {
        sendJsonResponse(false, "Missing required field: {$field}");
    }
}

try {
    $amount = floatval(str_replace(['₦', ','], '', $input['amount']));
    
    $paymentData = [
        'public_key' => MARASOFT_PUBLIC_KEY,
        'request_type' => MARASOFT_REQUEST_TYPE,
        'merchant_tx_ref' => sanitizeInput($input['merchant_tx_ref']),
        'merchant_ref' => sanitizeInput($input['merchant_tx_ref']),
        'redirect_url' => sanitizeInput($input['redirect_url']),
        'name' => sanitizeInput($input['name']),
        'email_address' => sanitizeInput($input['email_address']),
        'phone_number' => sanitizeInput($input['phone_number']),
        'amount' => $amount,
        'currency' => sanitizeInput($input['currency']),
        'user_bear_charge' => 'no',
        'preferred_payment_option' => $input['preferred_payment_option'] ?? null,
        'webhook_url' => $input['webhook_url'] ?? null,
        'description' => sanitizeInput($input['description'] ?? 'Payment from Marasoft Store')
    ];
    $paymentData = array_filter($paymentData, fn($v) => $v !== null && $v !== '');
    
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, MARASOFT_API_URL . '/initiate_transaction');
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode(['data' => $paymentData]));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Content-Type: application/json'
    ]);
    curl_setopt($ch, CURLOPT_TIMEOUT, 30);
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    curl_close($ch);
    
    if ($curlError) {
        throw new Exception('cURL Error: ' . $curlError);
    }
    
    if ($httpCode !== 200) {
        throw new Exception('API returned HTTP code: ' . $httpCode);
    }
    
    $result = json_decode($response, true);
    
    if (!$result) {
        throw new Exception('Invalid JSON response from API');
    }
    
    if ($result['status'] === 'success' && isset($result['url'])) {
        sendJsonResponse(true, 'Payment initiated successfully', [
            'checkout_url' => $result['url'],
            'reference' => $input['merchant_tx_ref']
        ]);
    } else {
        throw new Exception($result['message'] ?? 'Payment initiation failed');
    }
    
} catch (Exception $e) {
    sendJsonResponse(false, 'Payment initiation error: ' . $e->getMessage());
}
?> 