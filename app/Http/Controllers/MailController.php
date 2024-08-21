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
        ]);
        $status = EmailManager::send($validated["name"], $validated["phone"]);
        return response()->json(["status"=>$status, "timestamp"=>now()]);
    }

    //
    function sendTelegram(Request $request){
        $validated = $request->validate([
            'name' => 'required',
            'phone' => 'required',
        ]);
        $name = $validated['name'];
        $phone = $validated['phone'];
        $text = "Имя: $name\n";
        $text .= "Номер телефона: +$phone\n";
        $text .= "Дата обращения: ".date("Y-m-d H:i:s")."\n";
        return TeleBot::sendMessage([
            'chat_id' => 403014710,
            'text' => $text
        ]);
    }

}
