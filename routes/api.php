<?php

use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/users', [\App\Http\Controllers\Api\UserController::class, 'index'])
        ->middleware('role:admin');

    Route::post('/tasks', [\App\Http\Controllers\Api\TaskController::class, 'store'])
        ->middleware('role:admin');

    Route::get('/my-tasks/{userId}', [\App\Http\Controllers\Api\TaskController::class, 'myTasks']);
    Route::patch('/tasks/{task}/status', [\App\Http\Controllers\Api\TaskController::class, 'updateStatus']);
    Route::get('/profile/{user}', [\App\Http\Controllers\Api\ProfileController::class, 'show']);
    Route::patch('/profile/{user}', [\App\Http\Controllers\Api\ProfileController::class, 'update']);
});

Route::post('/register', [\App\Http\Controllers\Api\AuthController::class, 'register']);
Route::post('/login', [\App\Http\Controllers\Api\AuthController::class, 'login']);