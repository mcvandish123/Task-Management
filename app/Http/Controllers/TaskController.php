<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Validation\Rule;

class TaskController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $tasks = $user->hasRole('admin')
            ? Task::query()
                ->with('users:id,name,email,role')
                ->latest()
                ->get()
            : $user->tasks()
                ->with('users:id,name,email,role')
                ->latest()
                ->get();

        return Inertia::render('tasks', [
            'tasks' => $tasks,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        abort_unless($request->user()->hasRole('admin'), 403);

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['pending', 'in_progress', 'completed'])],
            'user_ids' => ['required', 'array', 'min:1'],
            'user_ids.*' => ['integer', 'exists:users,id'],
        ]);

        $task = Task::create([
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
        ]);

        $employeeIds = User::query()
            ->where('role', 'employee')
            ->whereIn('id', $validated['user_ids'])
            ->pluck('id');

        $task->users()->sync($employeeIds);

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Task created successfully.',
        ]);
    }

    public function updateStatus(Request $request, Task $task): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', Rule::in(['pending', 'in_progress', 'completed'])],
        ]);

        abort_unless(
            $request->user()->hasRole('admin') || $task->users()->whereKey($request->user()->id)->exists(),
            403
        );

        $task->update([
            'status' => $validated['status'],
        ]);

        return back()->with('toast', [
            'type' => 'success',
            'message' => 'Task status updated successfully.',
        ]);
    }
}