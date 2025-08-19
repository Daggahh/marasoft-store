<?php
session_start();
session_unset();
session_destroy();
if (isset($_COOKIE[session_name()])) {
    setcookie(session_name(), '', time() - 3600, '/');
}
?>
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <noscript><meta http-equiv="refresh" content="0;url=../login.html?logged_out=1" /></noscript>
</head>
<body>
  <script>
    try {
      localStorage.removeItem('current_user');
      localStorage.removeItem('just_registered_username');
    } catch (e) {}
    window.location.href = '../login.html?logged_out=1';
  </script>
</body>
</html>