<?php
session_start();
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

$requiredFields = ['reference', 'customer_name', 'customer_email', 'customer_phone', 'items', 'total_amount'];
foreach ($requiredFields as $field) {
    if (!isset($input[$field]) || empty($input[$field])) {
        sendJsonResponse(false, "Missing required field: {$field}");
    }
}

try {
    $userId = $input['user_id'] ?? 'guest';
    
    // For now, we'll use a simple approach since we don't have user authentication fully set up
    // In a real application, you'd get the user ID from the session
    $orderId = saveOrder($userId, $input['reference'], [
        'fullname' => $input['customer_name'],
        'email' => $input['customer_email'],
        'phone' => $input['customer_phone']
    ], json_decode($input['items'], true), $input['total_amount']);
    
    if ($orderId) {
        sendJsonResponse(true, 'Order saved successfully', ['order_id' => $orderId]);
    } else {
        sendJsonResponse(false, 'Failed to save order');
    }
    
} catch (Exception $e) {
    sendJsonResponse(false, 'Error saving order: ' . $e->getMessage());
}
?> 