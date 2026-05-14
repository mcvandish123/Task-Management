<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        if ($user->hasRole('admin')) {
            return Inertia::render('dashboard', [
                'role' => 'admin',
                'tasks' => Task::query()
                    ->with('users:id,name,email,role')
                    ->latest()
                    ->get(),
                'employees' => User::query()
                    ->where('role', 'employee')
                    ->select(['id', 'name', 'email', 'role'])
                    ->orderBy('name')
                    ->get(),
            ]);
        }

        return Inertia::render('dashboard', [
            'role' => 'employee',
            'tasks' => $user->tasks()
                ->with('users:id,name,email,role')
                ->latest()
                ->get(),
            'employees' => [],
        ]);
    }
}