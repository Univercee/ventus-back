<?php

namespace App\Http\Middleware;

use App\Managers\SessionManager;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;
use Symfony\Component\HttpFoundation\Response;

const SUSPECT_LIST = [
    '94.25.0.0',
    '213.87.0.0',
    '83.220.0.0',
    '79.137.0.0',
    '27.115.0.0',
    '185.212.0.0',
    '95.165.0.0',
    '185.145.0.0',
    '85.140.0.0',
    '178.176.0.0',
    '188.64.0.0',
    '188.65.0.0',
    '194.60.0.0'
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
        if($this->isSuspect($ip)) {
            return redirect('/firewall?to='. $request->route()->uri);
        }
        return $next($request);
    }

    //
    private function isSuspect($ip){
        return(!$this->isSessionExists() && ($this->isAndroid() || $this->isIPv6($ip) || $this->inSuspectList($ip)));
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
            $ip_from = ip2long(SUSPECT_LIST[$i]);
            $ip_to = ip2long(join('.', [...array_slice(explode('.', SUSPECT_LIST[$i]), 0, 2), '255', '255']));
            $in_list = $ip >= $ip_from && $ip <= $ip_to;
            $i++;
        }
        return $in_list;
    }

    //
    private function isAndroid(){
        $useragent=$_SERVER['HTTP_USER_AGENT'];
        return str_contains($useragent, 'Android');
    }
    
}
