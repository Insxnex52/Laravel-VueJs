<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\User;
use Illuminate\Contracts\Collection;
use App\Http\Controllers\PostController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\ProductController;

Route::get('/', App\Http\Controllers\Frontend\WelcomeController::class);
Route::get('/posts/{post:slug}', App\Http\Controllers\Frontend\PostShowController::class);
Route::apiResource('/dashboard/posts', App\Http\Controllers\PostController::class)
->middleware(['auth:sanctum'])
->except(['create', 'edit']);
Route::apiResource('/dashboard/products', App\Http\Controllers\ProductController::class)
->middleware(['auth:sanctum'])
->except(['create', 'edit']);

Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/users', function (Request $request) {
    return User::all();
});

Route::get('/403', function (Request $request) {
    return response()->json([
        'message' => 'Unauthorized',
    ], 403);
});

// Admin only routes
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index']);
    Route::get('/users', [DashboardController::class, 'users']);
});