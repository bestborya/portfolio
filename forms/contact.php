<?php
/**
 * Aloqa formasidan kelgan xabarlarni emailga yuboradi.
 * Ishlashi uchun hostingda PHP mail() yoqilgan bo‘lishi kerak.
 */
header('Content-Type: text/plain; charset=utf-8');

$receiving_email = 'rboxodir348@gmail.com';

$name = trim(strip_tags($_POST['name'] ?? ''));
$email = trim($_POST['email'] ?? '');
$subject = trim(strip_tags($_POST['subject'] ?? ''));
$message = trim($_POST['message'] ?? '');

if ($name === '' || $email === '' || $subject === '' || $message === '') {
  http_response_code(400);
  echo 'Iltimos, barcha maydonlarni to‘ldiring.';
  exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(400);
  echo 'Email manzili noto‘g‘ri.';
  exit;
}

$body = "Portfolio saytidan yangi xabar\n\n"
  . "Ism: {$name}\n"
  . "Email: {$email}\n"
  . "Mavzu: {$subject}\n\n"
  . "Xabar:\n{$message}\n";

$encoded_subject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$headers = [
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'From: Portfolio <noreply@' . ($_SERVER['SERVER_NAME'] ?? 'localhost') . '>',
  'Reply-To: ' . $name . ' <' . $email . '>',
  'X-Mailer: PHP/' . phpversion(),
];

if (@mail($receiving_email, $encoded_subject, $body, implode("\r\n", $headers))) {
  echo 'OK';
  exit;
}

http_response_code(500);
echo 'Xabar yuborilmadi. Hostingda email sozlamalarini tekshiring yoki FormSubmit orqali yuboring.';
