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
    $phone = isset($data['phone']) ? htmlspecialchars($data['phone']) : '';
    $address = isset($data['address']) ? htmlspecialchars($data['address']) : '';
    $medicines = isset($data['medicines']) ? htmlspecialchars($data['medicines']) : '';
    $prescriptionRequired = isset($data['prescriptionRequired']) ? $data['prescriptionRequired'] : false;
    
    if (empty($name) || empty($phone) || empty($address) || empty($medicines)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please fill in all required fields']);
        exit;
    }
    
    // Store order
    $logFile = __DIR__ . '/data/orders.json';
    $orders = file_exists($logFile) ? json_decode(file_get_contents($logFile), true) : [];
    
    $orders[] = [
        'id' => uniqid(),
        'name' => $name,
        'phone' => $phone,
        'address' => $address,
        'medicines' => $medicines,
        'prescriptionRequired' => $prescriptionRequired,
        'status' => 'pending',
        'timestamp' => date('Y-m-d H:i:s')
    ];
    
    if (!file_exists(__DIR__ . '/data')) {
        mkdir(__DIR__ . '/data', 0777, true);
    }
    
    file_put_contents($logFile, json_encode($orders, JSON_PRETTY_PRINT));
    
    echo json_encode(['success' => true, 'message' => 'Order placed successfully! We will call you to confirm.']);
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
}
?>
