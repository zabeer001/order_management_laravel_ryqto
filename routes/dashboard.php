<?php

use App\Http\Controllers\Ui\DashBoardController;
use Illuminate\Support\Facades\Route;


Route::get('/users', [DashBoardController::class, 'users']);
Route::get('/users/create', [DashBoardController::class, 'userCreate']);
Route::get('/users/{user}', [DashBoardController::class, 'userShow'])->whereNumber('user');
Route::get('/users/{user}/edit', [DashBoardController::class, 'userEdit'])->whereNumber('user');
Route::get('/users/{user}/collections', [DashBoardController::class, 'userCollections'])->whereNumber('user');
Route::get('/invoice', [DashBoardController::class, 'invoice']);
Route::get('/settings', [DashBoardController::class, 'settings']);

Route::get('/order', [DashBoardController::class, 'order']);
Route::get('/order/{order}', [DashBoardController::class, 'orderShow'])->whereNumber('order');
Route::get('/', [DashBoardController::class, 'dashboard']);
