<?php

/**
 * This example shows how to send via Google's Gmail servers using XOAUTH2 authentication.
 */

//Import PHPMailer classes into the global namespace
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\OAuth;
// Alias the League Google OAuth2 provider class
use League\OAuth2\Client\Provider\Google;

//SMTP needs accurate times, and the PHP time zone MUST be set
//This should be done in your php.ini, but this is how to do it if you don't have access to that
//date_default_timezone_set('Etc/UTC');

//Load dependencies from composer
//If this causes an error, run 'composer install'
require './vendor/autoload.php';

$to_email = mb_strlen(trim(isset($_POST['email']) ?: "")) == 0 ? "" : trim($_POST['email']);
$username = mb_strlen(trim(isset($_POST['username']) ?: "")) == 0 ? "" : trim($_POST['username']);
$gender = mb_strlen(trim(isset($_POST['gender']) ?: "")) == 0 ? "" : trim($_POST['gender']);

if ($to_email == "" || !preg_match("/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/", $to_email)) {
    ob_end_clean();
    $result = array(
        'Status' => "err",
        'Msg' => "請填寫正確的Email",
        'BackUrl' => "",
        'Data' => null
    );
    // 输出json
    echo json_encode($result, 320);
    exit();
}

$content = '<div style="margin: 0 auto; padding: 0; font-family: Arial, sans-serif;line-height: 24px;display: block;max-width: 600px;">
                <h3 style="font-family: \'-apple-system\', BlinkMacSystemFont, Roboto, \'Droid Sans\', \'Helvetica Neue\', Helvetica, Arial, sans-serif;color: #000000;text-decoration: none;font-size: 28px;font-weight: 600;line-height: 36px;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%;transition: color .2s ease-out;" >感謝您參與本次「日本中部線上遊」抽獎活動</h3>
                <h2 style="font-family: \'-apple-system\', BlinkMacSystemFont, Roboto, \'Droid Sans\', \'Helvetica Neue\', Helvetica, Arial, sans-serif;font-size: 18px;font-weight: 600;line-height: 24px;color: #000000;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%;text-decoration: none;transition: color .2s ease-out;" >恭喜您已獲得抽獎資格!</h2>
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">本次活動截止日期為<b>2021年2月28日</b></p>
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">將於<b>2021年3月15日</b>前於網站上公開得獎者並以E-mail通知</p>
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">請關注網站更新內容及陌生信件</p>
                <p  style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">並請確認您能夠在以下地區領獎(台、韓、港、泰)</p>
        
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">本活動不做另外通知且有權取消未取得聯絡之獲獎人中獎資格。</p>
        
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">祝您中獎~一起感受日本中部的文化魅力^^</p>
        
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">Thank you for participating in \'\'Central Japan Online Travel</p>
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">Congratulations you have been eligible for the lucky draw!</p>
        
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">The deadline for this event till <b>February 28, 2021</b>. We will announce the winners on our website and notified by E-mail before <b>March 15, 2021</b>.</p>
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">Please pay attention to the website updates and unfamiliar letters,</p>
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">also please confirm that you will be able receive the prizes in the following areas (Taiwan, South Korea, Hong Kong, Thailand)</p>
        
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">This event will not be notified separately and we reserves the right to cancel the qualification of winners who have not been contacted.</p>
        
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">Wish you good luck~ Let\'s enjoying and exploring the culture beauty of Central Japan ^^</p>
            </div>';
            
            
            
            
$content2 = '<div style="margin: 0 auto; padding: 0; font-family: Arial, sans-serif;line-height: 24px;display: block;max-width: 600px;">
                <h3 style="font-family: \'-apple-system\', BlinkMacSystemFont, Roboto, \'Droid Sans\', \'Helvetica Neue\', Helvetica, Arial, sans-serif;color: #000000;text-decoration: none;font-size: 28px;font-weight: 600;line-height: 36px;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%;transition: color .2s ease-out;" >參與本次「日本中部線上遊」抽獎活動</h3>
                <h2 style="font-family: \'-apple-system\', BlinkMacSystemFont, Roboto, \'Droid Sans\', \'Helvetica Neue\', Helvetica, Arial, sans-serif;font-size: 18px;font-weight: 600;line-height: 24px;color: #000000;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%;text-decoration: none;transition: color .2s ease-out;" >個人資料</h2>
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;"><b>姓名：</b>'.$username.'</p>
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;"><b>性別：</b>'.$gender.'</p>
                <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;"><b>信箱：</b>'.$to_email.'</p>
            </div>';

send_mail($to_email,"感謝您參與本次「日本中部線上遊」抽獎活動",$content);
send_mail("service@roadtrip-japan.com","參與本次「日本中部線上遊」抽獎活動個人資料",$content2);





ob_end_clean();
$result = array(
    'Status' => "ok",
    'Msg' => "發送成功",
    'BackUrl' => "",
    'Data' => null
);
// 输出json
echo json_encode($result, 320);
exit();


function send_mail($to_email,$title,$content)
{
    //Create a new PHPMailer instance
    $mail = new PHPMailer();
    
    try{
        //Tell PHPMailer to use SMTP
        $mail->isSMTP();
        
        //Enable SMTP debugging
        // SMTP::DEBUG_OFF = off (for production use)
        // SMTP::DEBUG_CLIENT = client messages
        // SMTP::DEBUG_SERVER = client and server messages
        $mail->SMTPDebug = false;//SMTP::DEBUG_SERVER;
        
        //Set the hostname of the mail server
        $mail->Host = 'smtp.gmail.com';
        
        //Set the SMTP port number - 587 for authenticated TLS, a.k.a. RFC4409 SMTP submission
        $mail->Port = 587;
        
        //Set the encryption mechanism to use - STARTTLS or SMTPS
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        
        //Whether to use SMTP authentication
        $mail->SMTPAuth = true;
        
        //Set AuthType to use XOAUTH2
        $mail->AuthType = 'XOAUTH2';
        
        //Fill in authentication details here
        //Either the gmail account owner, or the user that gave consent
        $email = 'service@roadtrip-japan.com';
        $clientId = '500976606934-gul3b2tf0ofv20l11lro9o2rusdqu56t.apps.googleusercontent.com';
        $clientSecret = 'A4SfWemd-u78lfybKqPrw4y-';
        
        //Obtained by configuring and running get_oauth_token.php
        //after setting up an app in Google Developer Console.
        $refreshToken = '1//0eWTp-bQf4t8XCgYIARAAGA4SNwF-L9IrS7nYtIoA2_9JfqeNbl7w3zZKHFWU6Jmhct5L5QEoXX0NqA6AT_tFs4VYoS7DjfUrAR8';
        
        //Create a new OAuth2 provider instance
        $provider = new Google(
            [
                'clientId' => $clientId,
                'clientSecret' => $clientSecret,
            ]
        );
        
        //Pass the OAuth provider instance to PHPMailer
        $mail->setOAuth(
            new OAuth(
                [
                    'provider' => $provider,
                    'clientId' => $clientId,
                    'clientSecret' => $clientSecret,
                    'refreshToken' => $refreshToken,
                    'userName' => $email,
                ]
            )
        );
        
        //Set who the message is to be sent from
        //For gmail, this generally needs to be the same as the user you logged in as
        $mail->setFrom($email, '旅遊網');
        
        //Set who the message is to be sent to
        //$mail->addAddress($email, 'John Doe');
        $mail->addAddress($to_email);
        
        //Set the subject line
        $mail->Subject = $title;//'感謝您參與本次「日本中部線上遊」抽獎活動';
        
        //Read an HTML message body from an external file, convert referenced images to embedded,
        //convert HTML into a basic plain-text alternative body
        $mail->CharSet = PHPMailer::CHARSET_UTF8;
        //$mail->msgHTML(file_get_contents('contentsutf8.html'), __DIR__);
        $mail->isHTML(true);
        $mail->Body = $content;
        // '<div style="margin: 0 auto; padding: 0; font-family: Arial, sans-serif;line-height: 24px;display: block;max-width: 600px;">
        //         <h3 style="font-family: \'-apple-system\', BlinkMacSystemFont, Roboto, \'Droid Sans\', \'Helvetica Neue\', Helvetica, Arial, sans-serif;color: #000000;text-decoration: none;font-size: 28px;font-weight: 600;line-height: 36px;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%;transition: color .2s ease-out;" >感謝您參與本次「日本中部線上遊」抽獎活動</h3>
        //         <h2 style="font-family: \'-apple-system\', BlinkMacSystemFont, Roboto, \'Droid Sans\', \'Helvetica Neue\', Helvetica, Arial, sans-serif;font-size: 18px;font-weight: 600;line-height: 24px;color: #000000;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%;text-decoration: none;transition: color .2s ease-out;" >恭喜您已獲得抽獎資格!</h2>
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">本次活動截止日期為<b>2021年2月28日</b></p>
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">將於<b>2021年3月15日</b>前於網站上公開得獎者並以E-mail通知</p>
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">請關注網站更新內容及陌生信件</p>
        //         <p  style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">並請確認您能夠在以下地區領獎(台、韓、港、泰)</p>
        
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">本活動不做另外通知且有權取消未取得聯絡之獲獎人中獎資格。</p>
        
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">祝您中獎~一起感受日本中部的文化魅力^^</p>
        
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">Thank you for participating in \'\'Central Japan Online Travel</p>
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">Congratulations you have been eligible for the lucky draw!</p>
        
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">The deadline for this event till <b>February 28, 2021</b>. We will announce the winners on our website and notified by E-mail before <b>March 15, 2021</b>.</p>
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">Please pay attention to the website updates and unfamiliar letters,</p>
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">also please confirm that you will be able receive the prizes in the following areas (Taiwan, South Korea, Hong Kong, Thailand)</p>
        
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">This event will not be notified separately and we reserves the right to cancel the qualification of winners who have not been contacted.</p>
        
        //         <p style="margin:0;padding:0;font-family:Arial, sans-serif;line-height:1.6;margin-bottom:20px;font-weight:normal;font-size:14px;color:#6b7c93;">Wish you good luck~ Let\'s enjoying and exploring the culture beauty of Central Japan ^^</p>
        //     </div>';
        
        
        //Replace the plain text body with one created manually
        //$mail->AltBody = 'This is a plain-text message body';
        
        //Attach an image file
        //$mail->addAttachment('images/phpmailer_mini.png');
        
        //send the message, check for errors
        $mail->send();
        //echo 'Message sent!';
        
        
        // ob_end_clean();
        // $result = array(
        //     'Status' => "ok",
        //     'Msg' => "發送成功",
        //     'BackUrl' => "",
        //     'Data' => null
        // );
        // // 输出json
        // echo json_encode($result, 320);
        // exit();
        
        return true;
    } catch (Exception $e) {
        //echo "信息發送失敗. Mailer Error: {$mail->ErrorInfo}";
        
        // ob_end_clean();
        // $result = array(
        //     'Status' => "err",
        //     'Msg' => "發送失敗",
        //     'BackUrl' => "",
        //     'Data' => $mail->ErrorInfo
        // );
        // // 输出json
        // echo json_encode($result, 320);
        // exit();
        return false;
    }
}