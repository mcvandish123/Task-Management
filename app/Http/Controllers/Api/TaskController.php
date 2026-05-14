<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class TaskController extends Controller
{
    public function store(Request $request): JsonResponse
    {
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

        return response()->json([
            'message' => 'Task created successfully.',
            'task' => $task->load('users:id,name,email,role'),
        ], 201);
    }

    public function myTasks(Request $request, int $userId): JsonResponse
    {
        abort_unless(
            $request->user()->hasRole('admin') || $request->user()->id === $userId,
            403
        );

        $user = User::query()->with(['tasks.users:id,name,email,role'])->findOrFail($userId);

        return response()->json([
            'user' => $user->only(['id', 'name', 'email', 'role', 'avatar']),
            'tasks' => $user->tasks,
        ]);
    }

    public function updateStatus(Request $request, Task $task): JsonResponse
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

        return response()->json([
            'message' => 'Task status updated successfully.',
            'task' => $task->load('users:id,name,email,role'),
        ]);
    }
}