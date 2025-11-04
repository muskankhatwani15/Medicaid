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
    $doctor = isset($data['doctor']) ? htmlspecialchars($data['doctor']) : '';
    $date = isset($data['date']) ? htmlspecialchars($data['date']) : '';
    $time = isset($data['time']) ? htmlspecialchars($data['time']) : '';
    $reason = isset($data['reason']) ? htmlspecialchars($data['reason']) : '';
    
    if (empty($name) || empty($email) || empty($phone) || empty($doctor) || empty($date)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please fill in all required fields']);
        exit;
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid email address']);
        exit;
    }
    
    // Store appointment
    $logFile = __DIR__ . '/data/appointments.json';
    $appointments = file_exists($logFile) ? json_decode(file_get_contents($logFile), true) : [];
    
    $appointments[] = [
        'id' => uniqid(),
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'doctor' => $doctor,
        'date' => $date,
        'time' => $time,
        'reason' => $reason,
        'status' => 'pending',
        'timestamp' => date('Y-m-d H:i:s')
    ];
    
    if (!file_exists(__DIR__ . '/data')) {
        mkdir(__DIR__ . '/data', 0777, true);
    }
    
    file_put_contents($logFile, json_encode($appointments, JSON_PRETTY_PRINT));
    
    echo json_encode(['success' => true, 'message' => 'Appointment booked successfully! We will confirm shortly.']);
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
}
?>
