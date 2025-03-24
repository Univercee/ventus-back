<?php

namespace App\Http\Middleware;

use App\Managers\SessionManager;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;
use Symfony\Component\HttpFoundation\Response;

const SUSPECT_LIST = [
    '213.87.90.51',
    '129.227.149.22',
    '94.25.169.249',
    '91.221.199.73',
    '213.87.89.17',
    '83.220.238.19',
    '79.137.138.0',
    '79.137.151.0'
];

class Firewall
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $ip = $_SERVER['REMOTE_ADDR'];
        if(!$this->verify($ip)) {
            return redirect('/firewall?to='. $request->route()->uri);
        }
        return $next($request);
    }

    //
    private function verify($ip){
        return($this->isSessionExists() || (!$this->isIPv6($ip) && !$this->inSuspectList($ip)));
    }

    //
    private function isIPv6($ip){
        return filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6);
    }

    //
    private function isSessionExists(){
        $token = Cookie::get('captcha_session');
        return SessionManager::checkSession($token);
    }

    //
    private function inSuspectList($ip){
        $in_list = false;
        $i = 0;
        $ip = ip2long($ip);
        while(!$in_list && $i < count(SUSPECT_LIST)) {
            $ip_from = ip2long(join('.', [...array_slice(explode('.', SUSPECT_LIST[$i]), 0, 3), '0']));
            $ip_to = ip2long(join('.', [...array_slice(explode('.', SUSPECT_LIST[$i]), 0, 3), '255']));
            $in_list = $ip >= $ip_from && $ip <= $ip_to;
            $i++;
        }
        return $in_list;
    }
    
}
