<?php

namespace App\Managers;

use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\DB;

class SessionManager
{
    //
    public static function createSession(){
        $token = self::generateToken();
        DB::table('sessions')->insert(['token' => $token]);
        return $token;
    }

    
    //
    public static function checkSession($token){
        $rows = DB::table('sessions')
            ->where('token', '=', $token)
            ->where('expires_at', '>', now())
            ->get();
        return count($rows);
    }

    //
    private static function generateToken(){
        return bin2hex(random_bytes(16));
    }
}
