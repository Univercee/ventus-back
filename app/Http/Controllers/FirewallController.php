<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Managers\SessionManager;
use Illuminate\Http\Request;

class FirewallController extends Controller
{
    //
    public function verify(Request $request){
        $validated = $request->validate([
            'token' => 'required'
        ]);

        if(self::checkCaptcha($validated['token'])) {
            $token = SessionManager::createSession();
            return response()->json(null, 200)->withCookie(cookie('captcha_session', $token, 720));
        }
        else {
            return response()->json(null, 403);
        }
    }

    public static function checkCaptcha($token) {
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
            return false;
        }
     
        $resp = json_decode($server_output);
        return $resp->status === "ok";
    }
}
