<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Managers\EmailManager;
use Illuminate\Http\Request;
use WeStacks\TeleBot\Laravel\Notifications\TelegramNotification;
use WeStacks\TeleBot\Laravel\TeleBot;

use function PHPUnit\Framework\isNull;

class MailController extends Controller
{
    //
    function sendEmail(Request $request){
        $validated = $request->validate([
            'name' => 'required',
            'phone' => 'required',
            'count' => 'required',
            'client_type' => 'required'
        ]);
        $status = EmailManager::send($validated["name"], $validated["phone"], $validated["count"], $validated["client_type"]);
        return response()->json(["status"=>$status, "timestamp"=>now()]);
    }

    //
    function sendTelegram(Request $request){
        $validated = $request->validate([
            'name' => 'required',
            'phone' => 'required',
            'description' => '',
            'token' => 'required'
        ]);
        $name = $validated['name'];
        $phone = $validated['phone'];
        $token = $validated['token'];
        $date = date("Y-m-d H:i:s");
        $text = "Имя: $name\n";
        $text .= "Номер телефона: +$phone\n";
        $date .= "Дата: $date\n";

        if(isset($validated["description"]) && $validated["description"] > 0){
            $text .= "Описание обращения: ".$validated["description"];
        }

        if(self::checkCaptcha($token)) {
            $ids = explode(',', env('TELEGRAM_ADMIN_ID'));
            foreach ($ids as $id) {
                var_dump($id);
                TeleBot::sendMessage([
                    'chat_id' => $id,
                    'text' => $text
                ]);
            }
            return response(null, 200);
        }
        else {
            return response(null, 403);
        }
    }

    static function checkCaptcha($token) {
        $ch = curl_init("https://smartcaptcha.yandexcloud.net/validate");
        $args = [
            "secret" => env('SMARTCAPTCHA_SERVER_KEY'),
            "token" => $token
        ];
        curl_setopt($ch, CURLOPT_TIMEOUT, 1);
        curl_setopt($ch, CURLOPT_POST, true);    
        curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($args));
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    
        $server_output = curl_exec($ch); 
        $httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
    
        if ($httpcode !== 200) {
            echo "Allow access due to an error: code=$httpcode; message=$server_output\n";
            return true;
        }
     
        $resp = json_decode($server_output);
        return $resp->status === "ok";
    }
}
