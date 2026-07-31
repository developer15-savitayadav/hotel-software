<?php

use App\Http\Middleware\AdminAccess;
use App\Http\Middleware\CheckHotelAccess;
use App\Http\Middleware\EnsureHotelSelected;
use App\Http\Middleware\HasAnyPermission;
use App\Http\Middleware\RecordLoginHistory;
use App\Http\Middleware\RedirectIfAuthenticated;
use App\Http\Middleware\SuperAdminOnly;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'super.admin' => SuperAdminOnly::class,
            'admin.access' => AdminAccess::class,
            'ensure.hotel' => EnsureHotelSelected::class,
            'hotel.access' => CheckHotelAccess::class,
            'has.any.permission' => HasAnyPermission::class,
            'record.login' => RecordLoginHistory::class,
            'redirect.guest' => RedirectIfAuthenticated::class,
        ]);

        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \Illuminate\Http\Middleware\HandleCors::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*'),
        );

        $exceptions->render(function (\Symfony\Component\HttpKernel\Exception\NotFoundHttpException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json(['message' => 'Not found'], 404);
            }
            return \Inertia\Inertia::render('Errors/NotFound')->toResponse($request);
        });
    })->create();
