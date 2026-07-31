<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;

class VerificationController extends Controller
{
    public function show(Request $request)
    {
        return Inertia::render('Auth/VerifyEmail');
    }

    public function verify(Request $request, User $user, string $hash): \Illuminate\Http\RedirectResponse
    {
        if (!hash_equals((string) $user->getKey(), (string) $request->route('id'))) {
            throw new \Illuminate\Auth\Access\AuthorizationException;
        }

        if (!hash_equals((string) sha1($user->getEmailForVerification()), (string) $hash)) {
            throw new \Illuminate\Auth\Access\AuthorizationException;
        }

        if ($user->hasVerifiedEmail()) {
            return Redirect::intended('/user/dashboard?verification=1');
        }

        $user->markEmailAsVerified();

        event(new \Illuminate\Auth\Events\Verified($user));

        return Redirect::intended('/user/dashboard?verification=1');
    }

    public function send(Request $request)
    {
        if ($request->user()->hasVerifiedEmail()) {
            return back()->with('status', 'verification-sent');
        }

        $request->user()->sendEmailVerificationNotification();

        return back()->with('status', 'verification-link-sent');
    }
}