<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Managers\EmailManager;
use Illuminate\Http\Request;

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

    }

}
