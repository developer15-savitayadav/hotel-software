<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class RedirectIfAuthenticated
{
    public function handle(Request $request, Closure $next): Response
    {
        if (Auth::check()) {
            if (Auth::user()->hasSlugRole('super-admin')) {
                return redirect('/admin/dashboard');
            }

            if (Auth::user()->hotels()->exists()) {
                return redirect('/user/dashboard');
            }

            return redirect('/user/dashboard');
        }

        return $next($request);
    }
}