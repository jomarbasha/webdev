<?php

//Import the PHPMailer class into the global namespace
use PHPMailer\PHPMailer\PHPMailer;

require '../vendor/autoload.php';

if (array_key_exists('email', $_POST)) {
    $err = false;
    $phpMailerMsg = '';
    $email = '';
    //Apply some basic validation and filtering to the subject
    if (array_key_exists('subject', $_POST)) {
        $subject = substr(strip_tags($_POST['subject']), 0, 255);
    } else {
        $subject = 'No subject given';
    }
    //Apply some basic validation and filtering to the messageFromUser
    if (array_key_exists('messageFromUser', $_POST)) {
        //Limit length and strip HTML tags
        $messageFromUser = substr(strip_tags($_POST['messageFromUser']), 0, 16384);
    } else {
        $messageFromUser = '';
        $phpMailerMsg = 'No messageFromUser provided!';
        $err = true;
    }
    //Apply some basic validation and filtering to the name
    if (array_key_exists('name', $_POST)) {
        //Limit length and strip HTML tags
        $name = substr(strip_tags($_POST['name']), 0, 255);
    } else {
        $name = ''; 
    }
    //Validate to address
    //Never allow arbitrary input for the 'to' address as it will turn your form into a spam gateway!
    //Substitute appropriate addresses from your own domain, or simply use a single, fixed address
   // if (array_key_exists('to', $_POST) && in_array($_POST['to'], ['sales', 'support', 'accounts'], true)) {
//    $to = $_POST['to'] . '@example.com';
   //  } else {
    $to = getenv('SMTP_USER');
    //}
    //Make sure the address they provided is valid before trying to use it
    if (PHPMailer::validateAddress($_POST['email'])) {
        $email = $_POST['email'];
    } else {
        $phpMailerMsg .= 'Error: invalid email address provided';
        $err = true;
    }
    if (!$err) {
        $mail = new PHPMailer();
        $mail->isSMTP();
        $mail->SMTPAuth = true;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Host = getenv('SMTP_HOST');
        $mail->Port = getenv('SMTP_PORT');
        $mail->Username = getenv('SMTP_USER');
        $mail->Password = getenv('SMTP_PASS');
        $mail->CharSet = PHPMailer::CHARSET_UTF8;
        //It's important not to use the submitter's address as the from address as it's forgery,
        //which will cause your messages to fail SPF checks.
        //Use an address in your own domain as the from address, put the submitter's address in a reply-to
        $mail->setFrom(getenv('SMTP_USER'), (empty($name) ? 'Contact form' : $name));
        $mail->addAddress($to);
        $mail->addReplyTo($email, $name);
        $mail->Subject = 'Contact form: ' . $subject;
        $mail->Body = "Contact form submission\n\n" . $messageFromUser;
        if (!$mail->send()) {
            $phpMailerMsg .= 'Mailer Error: ' . $mail->ErrorInfo;
        } else {
            $phpMailerMsg .= 'Message sent!';
        }
        echo $phpMailerMsg
    }
} ?>

