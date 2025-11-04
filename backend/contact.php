<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $name = isset($data['name']) ? htmlspecialchars($data['name']) : '';
    $email = isset($data['email']) ? htmlspecialchars($data['email']) : '';
    $phone = isset($data['phone']) ? htmlspecialchars($data['phone']) : '';
    $message = isset($data['message']) ? htmlspecialchars($data['message']) : '';
    
    if (empty($name) || empty($email) || empty($message)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please fill in all required fields']);
        exit;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid email address']);
        exit;
    }
    
    // Store in file or database
    $logFile = __DIR__ . '/data/contacts.json';
    $contacts = file_exists($logFile) ? json_decode(file_get_contents($logFile), true) : [];
    
    $contacts[] = [
        'id' => uniqid(),
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'message' => $message,
        'timestamp' => date('Y-m-d H:i:s')
    ];
    
    if (!file_exists(__DIR__ . '/data')) {
        mkdir(__DIR__ . '/data', 0777, true);
    }
    
    file_put_contents($logFile, json_encode($contacts, JSON_PRETTY_PRINT));
    
    echo json_encode(['success' => true, 'message' => 'Thank you for contacting us! We will get back to you soon.']);
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
}
?>
