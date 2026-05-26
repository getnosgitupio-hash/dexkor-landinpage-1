<?php

// =========================
// HEADERS
// =========================
header("Content-Type: application/json");

header("Access-Control-Allow-Origin: *");

header("Access-Control-Allow-Methods: POST");

header("Access-Control-Allow-Headers: Content-Type");

// =========================
// ONLY POST
// =========================
if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    echo json_encode([
        "success" => false,
        "message" => "Invalid request method"
    ]);

    exit;
}

// =========================
// GET FORM DATA
// =========================
$name   = trim($_POST["name"] ?? "");

$email  = trim($_POST["email"] ?? "");

$phone  = trim($_POST["phone"] ?? "");

// =========================
// VALIDATION
// =========================
if (
    empty($name) ||
    empty($email) ||
    empty($phone)
) {

    echo json_encode([
        "success" => false,
        "message" => "All fields are required"
    ]);

    exit;
}

// =========================
// EMAIL VALIDATION
// =========================
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

    echo json_encode([
        "success" => false,
        "message" => "Invalid email address"
    ]);

    exit;
}

// =========================
// ACCEPT ONLY WORK EMAIL
// =========================
$blockedDomains = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
    "live.com",
    "aol.com",
    "icloud.com",
    "protonmail.com",
    "zoho.com",
    "mail.com",
    "gmx.com",
    "yandex.com"
];

// EXTRACT DOMAIN
$emailDomain = strtolower(substr(strrchr($email, "@"), 1));

// CHECK DOMAIN
if (in_array($emailDomain, $blockedDomains)) {

    echo json_encode([
        "success" => false,
        "message" => "Please enter your work email address"
    ]);

    exit;
}

// =========================
// EMAIL CONFIG
// =========================
$to = "sriethiraj@getnos.io";

$subject = "New DexKor Playbook Lead Captured";

$from = "hello@getnos.io";

// =========================
// LOGO
// =========================
$logo = "https://getnos.io/dexkor-optin-page/logo.png";

// =========================
// EMAIL TEMPLATE
// =========================
$message = '
<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<title>New Lead</title>
</head>

<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" border="0" style="padding:40px 20px;">

<tr>
<td align="center">

<table width="620" cellpadding="0" cellspacing="0" border="0"
style="background:#ffffff;border-radius:18px;overflow:hidden;">

<!-- HEADER -->
<tr>
<td style="
background:#0f172a;
padding:30px;
text-align:center;
">

<img src="'.$logo.'"
alt="Getnos"
style="height:42px;margin-bottom:14px;">

<h2 style="
margin:0;
font-size:24px;
color:#ffffff;
font-weight:700;
">
New Playbook Lead Captured
</h2>

<p style="
margin:10px 0 0;
font-size:14px;
color:rgba(255,255,255,0.75);
line-height:1.6;
">
A new user downloaded the Scaling CX Playbook.
</p>

</td>
</tr>

<!-- BODY -->
<tr>
<td style="padding:34px;">

<table width="100%" cellpadding="0" cellspacing="0">

<tr>
<td style="
padding:14px 0;
border-bottom:1px solid #eeeeee;
">

<p style="
margin:0 0 6px;
font-size:12px;
font-weight:700;
color:#666666;
text-transform:uppercase;
letter-spacing:1px;
">
Full Name
</p>

<p style="
margin:0;
font-size:16px;
color:#111111;
font-weight:600;
">
'.$name.'
</p>

</td>
</tr>

<tr>
<td style="
padding:14px 0;
border-bottom:1px solid #eeeeee;
">

<p style="
margin:0 0 6px;
font-size:12px;
font-weight:700;
color:#666666;
text-transform:uppercase;
letter-spacing:1px;
">
Email Address
</p>

<p style="
margin:0;
font-size:16px;
color:#111111;
font-weight:600;
">
'.$email.'
</p>

</td>
</tr>

<tr>
<td style="
padding:14px 0;
border-bottom:1px solid #eeeeee;
">

<p style="
margin:0 0 6px;
font-size:12px;
font-weight:700;
color:#666666;
text-transform:uppercase;
letter-spacing:1px;
">
Phone Number
</p>

<p style="
margin:0;
font-size:16px;
color:#111111;
font-weight:600;
">
'.$phone.'
</p>

</td>
</tr>

<tr>
<td style="padding-top:24px;">

<a href="mailto:'.$email.'" style="
display:inline-block;
background:#f26b1f;
color:#ffffff;
text-decoration:none;
padding:14px 22px;
border-radius:10px;
font-size:14px;
font-weight:700;
">
Reply To Lead
</a>

</td>
</tr>

</table>

</td>
</tr>

<!-- FOOTER -->
<tr>
<td style="
background:#f8fafc;
padding:20px;
text-align:center;
font-size:12px;
color:#777777;
line-height:1.7;
">

This lead was captured from the DexKor Opt-in Page.<br>
© '.date("Y").' Getnos. All rights reserved.

</td>
</tr>

</table>

</td>
</tr>

</table>

</body>
</html>
';

// =========================
// EMAIL HEADERS
// =========================
$headers  = "MIME-Version: 1.0" . "\r\n";

$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";

$headers .= "From: DexKor Leads <".$from.">" . "\r\n";

$headers .= "Reply-To: ".$email . "\r\n";

// =========================
// SEND EMAIL
// =========================
$mailSent = mail(
    $to,
    $subject,
    $message,
    $headers
);

// =========================
// RESPONSE
// =========================
if ($mailSent) {

    echo json_encode([
        "success" => true,
        "redirect" => "https://getnos.io/dexkor-new-lp",
        "message" => "Lead captured successfully"
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => "Unable to send email"
    ]);
}

?>