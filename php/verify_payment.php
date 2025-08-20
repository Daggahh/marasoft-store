<?php
session_start();
require_once '../config/database.php';
require_once '../includes/functions.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJsonResponse(false, 'Invalid request method');
}

$input = json_decode(file_get_contents('php://input'), true);

if (!isset($input['reference'])) {
    sendJsonResponse(false, 'Payment reference is required');
}

$reference = sanitizeInput($input['reference']);

try {
    $publicKey = "MSFT_live_S4X0Q0AQOVGR0AAX3I55BKLOUFZM6R0";
    
    $verificationData = [
        'public_key' => $publicKey,
        'request_type' => 'live',
        'transaction_reference' => $reference
    ];
    
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, 'https://checkout.marasoftpay.live/verify_transaction');
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode(['data' => $verificationData]));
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
    
    if ($result['status'] === 'success' && isset($result['data']['status'])) {
        if ($result['data']['status'] === 'successful') {
            $transactionData = $result['data'];
            
            sendJsonResponse(true, 'Payment verified successfully', [
                'reference' => $reference,
                'status' => 'success',
                'amount' => $transactionData['amount'] ?? 0,
                'currency' => $transactionData['currency'] ?? 'NGN',
                'customer_email' => $transactionData['customer_email'] ?? '',
                'transaction_date' => $transactionData['created_at'] ?? date('Y-m-d H:i:s')
            ]);
        } else {
            sendJsonResponse(false, 'Payment verification failed: ' . ($result['data']['status'] ?? 'Unknown error'));
        }
    } else {
        throw new Exception('Invalid response from Marasoft Pay API');
    }
    
} catch (Exception $e) {
    sendJsonResponse(false, 'Payment verification error: ' . $e->getMessage());
}
?>