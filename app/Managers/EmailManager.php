<?php

namespace App\Managers;

use Illuminate\Http\Request;
use PHPMailer\PHPMailer\PHPMailer;
use Throwable;

use function PHPUnit\Framework\isNull;
use function PHPUnit\Framework\returnSelf;

class EmailManager
{ 
  private static $mail_to = "aleksandr.ostromogilskii@gmail.com";
  
  public static function send(string $name, string $phone): string {
    try {
      $mail = new PHPMailer();
      // Settings
      $mail->IsSMTP();
      $mail->CharSet = 'UTF-8';

      $mail->Host       = env("MAIL_HOST");       // SMTP server example
      $mail->SMTPDebug  = 0;                      // enables SMTP debug information (for testing)
      $mail->SMTPAuth   = true;                   // enable SMTP authentication
      $mail->Port       = env("MAIL_PORT");       // set the SMTP port for the GMAIL server
      $mail->Username   = env("MAIL_USERNAME");   // SMTP account username example
      $mail->Password   = env("MAIL_PASSWORD");   // SMTP account password example

      // Content
      $mail->setFrom(env("MAIL_FROM_ADDRESS"));   
      $mail->addAddress(self::$mail_to);

      $mail->isHTML(true);                        // Set email format to HTML
      $mail->Subject = "Заявка с сайта";
      $mail->Body    = "Имя: $name\n Номер телефона: $phone";

      $mail->send();
      return 'OK';
    } catch(Throwable $e){
      return 'Some error occurred';
    }
  }

  public static function getClientType($client_type){
    switch ($client_type) {
      case 0:
        return 'Физическое лицо';
      case 1:
        return 'Юридическое лицо';
    }
  }

  public static function getSubject($subject){
    switch ($subject) {
      case 0:
        return 'Не указано';
      case 1:
        return 'Заказать бесплатный тестовый образец';
      case 2:
        return 'Сделать заказ';
      case 3:
        return 'Заявка на сотрудничество';
      case 4:
        return 'Другое';
      default:
        return 'Не указано';
    }
  }

  public static function getColor($color){
    if(is_null($color)) return null;
    switch ($color) {
      case 0:
        return 'Белый';
      case 1:
        return 'Черный';
      case 2:
        return 'На заказ';
      default:
        return false;
    }
  }
}
