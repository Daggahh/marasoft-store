<?php
session_start();
require_once 'config/database.php';
require_once 'includes/functions.php';

$transactionId = $_GET['transaction_id'] ?? '';
$status = $_GET['status'] ?? '';
$reference = $_GET['tx_ref'] ?? ($_GET['ref'] ?? '');

$orderStatus = 'pending';
$orderMessage = '';

if (($status === 'successful' || $status === 'success') && $reference) {
    $orderStatus = 'processing';
    $orderMessage = 'Payment completed successfully! Your order is being processed.';
} elseif ($status === 'cancelled' || $status === 'canceled') {
    $orderStatus = 'cancelled';
    $orderMessage = 'Payment was cancelled. Please try again.';
} elseif ($status === 'failed' || empty($reference)) {
    $orderStatus = 'failed';
    $orderMessage = 'Payment could not be processed. Please try again or contact support.';
} else {
    $orderStatus = 'pending';
    $orderMessage = 'Payment status is being verified. Please check your orders page.';
}

if ($reference) {
    updateOrderStatus($reference, $orderStatus);
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Payment Status - Marasoft Store</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
    <div class="container isIndex">
        <div class="background background-texture"></div>
        <header class="site-header">
            <div class="header-content">
                <div class="logo">
                    <h1><a href="index.html">Marasoft Store</a></h1>
                </div>
            </div>
        </header>
        <main class="main-content">
            <div class="payment-status-page">
                <div class="status-card">
                    <div class="status-icon <?php echo $orderStatus; ?>">
                        <?php if ($orderStatus === 'processing'): ?>
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                <polyline points="22,4 12,14.01 9,11.01"/>
                            </svg>
                        <?php elseif ($orderStatus === 'cancelled'): ?>
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"/>
                                <line x1="15" y1="9" x2="9" y2="15"/>
                                <line x1="9" y1="9" x2="15" y2="15"/>
                            </svg>
                        <?php else: ?>
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"/>
                                <line x1="15" y1="9" x2="9" y2="15"/>
                                <line x1="9" y1="9" x2="15" y2="15"/>
                            </svg>
                        <?php endif; ?>
                    </div>
                    <h2><?php echo ucfirst($orderStatus); ?></h2>
                    <p class="status-message"><?php echo $orderMessage; ?></p>
                    <?php if ($reference): ?>
                        <div class="reference-info">
                            <p><strong>Reference:</strong> <?php echo htmlspecialchars($reference); ?></p>
                            <?php if ($transactionId): ?>
                                <p><strong>Transaction ID:</strong> <?php echo htmlspecialchars($transactionId); ?></p>
                            <?php endif; ?>
                        </div>
                    <?php endif; ?>
                    
                    <div class="action-buttons">
                        <a href="index.html" class="btn-primary-checkout">Continue Shopping</a>
                        <?php if ($orderStatus === 'processing'): ?>
                            <a href="orders.html" class="btn-secondary-checkout">View Orders</a>
                        <?php elseif ($orderStatus === 'failed' || $orderStatus === 'cancelled'): ?>
                            <a href="cart.html" class="btn-secondary-checkout">Try Again</a>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
        </main>
        <footer class="site-footer unique-footer">
            <div class="container">
                <p>&copy; 2025 Marasoft Store. All rights reserved.</p>
            </div>
        </footer>
    </div>
    <script>
      (function syncLocalOrders(){
        try {
          var ref = <?php echo json_encode($reference); ?>;
          var status = <?php echo json_encode($orderStatus); ?>;
          var user = localStorage.getItem('current_user') || 'guest';
          var all = JSON.parse(localStorage.getItem('user_orders') || '{}');
          var list = all[user] || [];
          var found = false;
          for (var i=0;i<list.length;i++){
            if (list[i].id === ref){ list[i].status = status; found = true; break; }
          }
          if (found){ all[user] = list; localStorage.setItem('user_orders', JSON.stringify(all)); }
        } catch (e) {}
      })();
    </script>
    <script src="assets/js/app.js"></script>
</body>
</html>