<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class PreventAdminAccess
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->user() && $request->user()->hasSlugRole('super-admin')) {
            abort(403, 'Unauthorized. Admin access is not permitted.');
        }

        return $next($request);
    }
}