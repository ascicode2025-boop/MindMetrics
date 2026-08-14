<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeadersMiddleware
{
    /**
     * Handle an incoming request and attach enterprise HTTP security headers.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Anti-Clickjacking: Disallow iframe embedding from external origins
        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');

        // Anti-MIME Sniffing: Force browsers to strictly adhere to declared content types
        $response->headers->set('X-Content-Type-Options', 'nosniff');

        // Anti-XSS Filter: Enable browser XSS filtering
        $response->headers->set('X-XSS-Protection', '1; mode=block');

        // Referrer Policy: Control referrer information leakage
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');

        // Permissions Policy: Restrict sensitive browser features
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

        return $response;
    }
}
