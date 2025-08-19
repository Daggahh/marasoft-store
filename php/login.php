<?php
session_start();
require_once '../config/database.php';
require_once '../includes/functions.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header("Location: ../login.html");
    exit();
}

header('Content-Type: application/json');

try {
    $db = Database::getInstance()->getConnection();
    
    $username = sanitizeInput($_POST['username']);
    $password = $_POST['password'];
    
    $stmt = $db->prepare("SELECT id, fullname, email, username, password FROM users WHERE username = ? OR email = ?");
    $stmt->execute([$username, $username]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user && password_verify($password, $user['password'])) {
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        $_SESSION['fullname'] = $user['fullname'];
        $_SESSION['email'] = $user['email'];
        
        $appRoot = rtrim(dirname(dirname($_SERVER['SCRIPT_NAME'])), '/');
        $redirect = $appRoot . '/index.html?login=success&username=' . urlencode($user['username']);
        
        echo json_encode(['success' => true, 'redirect' => $redirect]);
        exit();
    } else {
        echo json_encode(['success' => false, 'errors' => ['Invalid username/email or password']]);
        exit();
    }
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'errors' => ['An error occurred. Please try again.']]);
    exit();
}
?>
