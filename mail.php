<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP; 

require 'phpmail/Exception.php';
require 'phpmail/PHPMailer.php';
require 'phpmail/SMTP.php';

if ( $_POST ) {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = !empty($_POST["phone"]) ? $_POST["phone"] : "Belirtilmemiş";
    $subjectFromForm = !empty($_POST["subject"]) ? $_POST["subject"] : "Web Sitesinden Yeni Mesaj";
    $message = $_POST["message"];
    
    $mail_icerik = "Sitenizden yeni bir iletişim formu gönderildi.<br>";
    $mail_icerik.= "Adı Soyadı: $name<br>";
    $mail_icerik.= "Telefon: $phone<br>";
    $mail_icerik.= "E-posta: $email<br>";
    $mail_icerik.= "Konu : $subjectFromForm<br>";
    $mail_icerik.= "Mesaj: $message<br>";
    
    $mail = new PHPMailer(true); // 'true' ile hataları yakalamak için exception'ları etkinleştir

    try {
        //Server settings
        //$mail->SMTPDebug = SMTP::DEBUG_SERVER;                      //Enable verbose debug output
        $mail->isSMTP();                                            //Send using SMTP
        $mail->Host       = 'SMTP_HOST_ADRESI';                     //Set the SMTP server to send through
        $mail->SMTPAuth   = true;                                   //Enable SMTP authentication
        $mail->Username   = 'SMTP_KULLANICI_ADI';                     //SMTP username
        $mail->Password   = 'SMTP_SIFRE_GIZLENDI';                               //SMTP password
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;            //Enable implicit TLS encryption
        $mail->Port       = 465;                                    //TCP port to connect to; use 587 if you have set `SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS`
        
        $mail->SMTOptions = array(
            'ssl' => array(
                'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true
            )
        );
        //Recipients
        $mail->setFrom('info@senaigdelipsikolojikdanismanlik.com', 'İnternet Sitesi');
        $mail->addAddress('igdelisena@gmail.com', 'Sena İğdeli Sevinç');     //Add a recipient
        $mail->addReplyTo($email, $name);
    
        //Content
        $mail->isHTML(true);                                  //Set email format to HTML
        $mail->CharSet = 'UTF-8';
        $mail->Subject = 'İletişim Formu';
        $mail->Body    = $mail_icerik;
        $mail->AltBody = $mail_icerik;
    
        $mail->send();
        header("Location: iletisim.html?success=1"); 
    } 
    catch (Exception $e) {
        header("Location: iletisim.html?success=0");;
    }
}
else {
    // POST metoduyla gelmeyen doğrudan sayfa erişimini engelle
    header("Location: iletisim.html"); // Ana iletişim formuna geri yönlendir
    exit();
}
?>