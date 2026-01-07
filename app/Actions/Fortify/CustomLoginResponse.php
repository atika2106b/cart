<?php

namespace App\Actions\Fortify;

use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;

class CustomLoginResponse implements LoginResponseContract
{
    public function toResponse($request)
    {
        $user = $request->user();

        // prefer intended, but override for super-admins
        if ($user && $user->is_super_admin) {
            return redirect()->intended('/admin/dashboard')->with('success', 'Welcome back!');
        }

        return redirect()->intended('/products')->with('success', 'Welcome back!');
    }
}