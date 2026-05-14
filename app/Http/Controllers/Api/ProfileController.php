<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class ProfileController extends Controller
{
    public function show(Request $request, User $user): JsonResponse
    {
        abort_unless(
            $request->user()->hasRole('admin') || $request->user()->is($user),
            403
        );

        return response()->json([
            'user' => $user->load('roles'),
        ]);
    }

    public function update(Request $request, User $user): JsonResponse
    {
        abort_unless(
            $request->user()->hasRole('admin') || $request->user()->is($user),
            403
        );

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique(User::class)->ignore($user->id)],
            'password' => ['nullable', 'string', 'min:8', 'confirmed'],
            'photo' => ['nullable', 'image', 'max:2048'],
        ]);

        $user->fill([
            'name' => $validated['name'],
            'email' => $validated['email'],
        ]);

        if (! empty($validated['password'])) {
            $user->password = Hash::make($validated['password']);
        }

        $user->save();

        if ($request->hasFile('photo')) {
            $user->clearMediaCollection('avatar');
            $user->addMediaFromRequest('photo')->toMediaCollection('avatar');
        }

        return response()->json([
            'message' => 'Profile updated successfully.',
            'user' => $user->fresh(),
        ]);
    }
}