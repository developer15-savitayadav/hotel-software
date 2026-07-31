<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SuperAdminOnly
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->user() || !$request->user()->hasSlugRole('super-admin')) {
            abort(403, 'Unauthorized. Super Admin access required.');
        }

        return $next($request);
    }
}
