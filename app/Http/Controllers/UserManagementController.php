<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class UserManagementController extends Controller
{
	public function index(Request $request): Response
	{
		abort_unless($request->user()->hasRole('admin'), 403);

		return Inertia::render('userManagement', [
			'employees' => User::query()
				->where('role', 'employee')
				->withCount('tasks')
				->orderBy('name')
				->get(),
		]);
	}

	public function update(Request $request, User $user): RedirectResponse
	{
		abort_unless($request->user()->hasRole('admin'), 403);

		$validated = $request->validate([
			'role' => ['required', Rule::in(['admin', 'employee'])],
		]);

		$user->update([
			'role' => $validated['role'],
		]);

		$user->syncRoles([$validated['role']]);

		return back()->with('toast', [
			'type' => 'success',
			'message' => 'Employee position updated successfully.',
		]);
	}
}
