<?php

namespace App\Http\Middleware;

use App\Managers\SessionManager;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cookie;
use Symfony\Component\HttpFoundation\Response;

class Firewall
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if(filter_var($_SERVER['REMOTE_ADDR'], FILTER_VALIDATE_IP, FILTER_FLAG_IPV6)) {
            $token = Cookie::get('captcha_session');
            if(SessionManager::checkSession($token)) return $next($request);
            return redirect('/firewall?to='. $request->route()->uri);
        }
        return $next($request);
    }
}
