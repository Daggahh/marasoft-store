<?php
function sanitizeInput($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

function generateReference() {
    return 'MSP_' . time() . '_' . rand(100000, 999999);
}

function sendJsonResponse($status, $message, $data = null) {
    header('Content-Type: application/json');
    echo json_encode([
        'status' => $status,
        'message' => $message,
        'data' => $data
    ]);
    exit();
}

function saveOrder($userId, $reference, $customerData, $items, $totalAmount) {
    try {
        $db = Database::getInstance()->getConnection();
        
        $stmt = $db->prepare("INSERT INTO orders (reference, user_id, customer_name, customer_email, customer_phone, items, total_amount, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        
        $itemsJson = json_encode($items);
        $status = 'pending';
        
        $stmt->execute([
            $reference,
            $userId,
            $customerData['fullname'],
            $customerData['email'],
            $customerData['phone'],
            $itemsJson,
            $totalAmount,
            $status
        ]);
        
        return $db->lastInsertId();
    } catch (Exception $e) {
        error_log("Failed to save order: " . $e->getMessage());
        return false;
    }
}

function updateOrderStatus($reference, $status) {
    try {
        $db = Database::getInstance()->getConnection();
        
        $stmt = $db->prepare("UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE reference = ?");
        $stmt->execute([$status, $reference]);
        
        return $stmt->rowCount() > 0;
    } catch (Exception $e) {
        error_log("Failed to update order status: " . $e->getMessage());
        return false;
    }
}
?>