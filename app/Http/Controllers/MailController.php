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
            'client_type' => 'required',
            'name' => 'required',
            'phone' => 'required',
            'subject' => 'required',
            'description' => '',
            'count' => '',
            'color' => ''
        ]);
        $name = $validated['name'];
        $color = EmailManager::getColor($validated['color']??null);
        $subject = EmailManager::getSubject($validated['subject']);
        $phone = $validated['phone'];
        $client_type = EmailManager::getClientType($validated["client_type"]);
        $date = date("Y-m-d H:i:s");
        $text = "Имя: $name\n";
        $text .= "Номер телефона: +$phone\n";
        $text .= "Тип клиента: ".$client_type."\n";
        $text .= "Тема обращения: $subject\n";
        $date .= "Дата: $date\n";

        if(isset($validated["count"]) && $validated["count"] > 0){
            $text .= "Количество продукции: ".$validated["count"]."\n";
        }

        if(!is_null($color)){
            $text .= "Цвет: $color";
        }

        if(isset($validated["description"]) && $validated["description"] > 0){
            $text .= "Описание обращения: ".$validated["description"];
        }

        $ids = explode(',', env('TELEGRAM_ADMIN_ID'));
        foreach ($ids as $id) {
            var_dump($id);
            TeleBot::sendMessage([
                'chat_id' => $id,
                'text' => $text
            ]);
        }
    }

    function sendMinifiedForm(Request $request){
        $validated = $request->validate([
            'name' => 'required',
            'phone' => 'required',
            'description' => '',
        ]);
        $name = $validated['name'];
        $phone = $validated['phone'];
        $date = date("Y-m-d H:i:s");
        $text = "Имя: $name\n";
        $text .= "Номер телефона: +$phone\n";
        $date .= "Дата: $date\n";

        if(isset($validated["description"]) && $validated["description"] > 0){
            $text .= "Описание обращения: ".$validated["description"];
        }

        $ids = explode(',', env('TELEGRAM_ADMIN_ID'));
        foreach ($ids as $id) {
            var_dump($id);
            TeleBot::sendMessage([
                'chat_id' => $id,
                'text' => $text
            ]);
        }
        return redirect('/');
    }

}
