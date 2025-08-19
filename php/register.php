<?php
session_start();
require_once '../config/database.php';
require_once '../includes/functions.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header("Location: ../register.html");
    exit();
}

header('Content-Type: application/json');

try {
    $db = Database::getInstance()->getConnection();
    
    $fullname = sanitizeInput($_POST['fullname']);
    $email = sanitizeInput($_POST['email']);
    $username = sanitizeInput($_POST['username']);
    $password = $_POST['password'];
    $confirmPassword = $_POST['confirmPassword'] ?? '';
    
    $errors = [];
    
    if (strlen($fullname) < 2) {
        $errors[] = "Full name must be at least 2 characters long";
    }
    
    if (!validateEmail($email)) {
        $errors[] = "Please enter a valid email address";
    }
    
    if (strlen($username) < 3) {
        $errors[] = "Username must be at least 3 characters long";
    }
    
    if (strlen($password) < 6) {
        $errors[] = "Password must be at least 6 characters long";
    }
    
    if ($password !== $confirmPassword) {
        $errors[] = "Passwords do not match";
    }
    
    if (!empty($errors)) {
        echo json_encode(['success' => false, 'errors' => $errors]);
        exit();
    }
    
    $stmt = $db->prepare("SELECT id FROM users WHERE email = ? OR username = ?");
    $stmt->execute([$email, $username]);
    
    if ($stmt->fetch()) {
        echo json_encode(['success' => false, 'errors' => ['Email or username already exists']]);
        exit();
    }
    
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    
    $stmt = $db->prepare("INSERT INTO users (fullname, email, username, password) VALUES (?, ?, ?, ?)");
    $stmt->execute([$fullname, $email, $username, $hashedPassword]);
    
    echo json_encode(['success' => true, 'message' => 'Account created successfully! Please log in.']);
    exit();
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'errors' => ['An error occurred. Please try again.']]);
    exit();
}
?>