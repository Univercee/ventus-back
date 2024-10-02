<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Managers\EmailManager;
use Illuminate\Http\Request;
use WeStacks\TeleBot\Laravel\Notifications\TelegramNotification;
use WeStacks\TeleBot\Laravel\TeleBot;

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
            'count' => '',
            'type' => 'required',
            'client_type' => 'required'
        ]);
        $name = $validated['name'];
        $type = $validated['type'];
        $phone = $validated['phone'];
        $text = "Имя: $name\n";
        $text .= "Номер телефона: +$phone\n";
        $text .= "Тип клиента: ".EmailManager::getClientType($validated["client_type"])."\n";
        $text .= "Тип заявки: $type\n";
        $text .= "Количество продукции: ";
        $text .= isset($validated["count"]) && $validated["count"] > 0 ? $validated["count"] : "Не указано";
        $text .= "\n";
        $text .= "Дата обращения: ".date("Y-m-d H:i:s")."\n";
        return TeleBot::sendMessage([
            'chat_id' => env('TELEGRAM_ADMIN_ID'),
            'text' => $text
        ]);
    }

}
