<?php

// Hämta information från formuläret
$name = $_POST['name'] ?? '';
$telefon = $_POST['telefon'] ?? '';
$email = $_POST['email'] ?? '';

$languages = $_POST['languages'] ?? [];

$subject = $_POST['subject'] ?? '';
$info = $_POST['info'] ?? '';

$contactMethod = $_POST['contact-method'] ?? '';

// Visa tack-sidan
require 'tack.php';