<?php

use App\Http\Controllers\CategoriesController;
use App\Http\Controllers\FirewallController;
use App\Http\Controllers\MailController;
use App\Http\Controllers\NewsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/
Route::options('/{any}', function(){ return ''; })->where('any', '.*');
Route::post('/send', [MailController::class, 'sendTelegram'])->middleware('cors');
Route::post('/verify-firewall', [FirewallController::class, 'verify'])->middleware('cors');


Route::get('/categories', [CategoriesController::class, 'getAll'])->middleware('cors');

Route::get('/news', [NewsController::class, 'getFiltered'])->middleware('cors');
Route::get('/news/{id}', [NewsController::class, 'get'])->middleware('cors'); 
Route::post('/news', [NewsController::class, 'create'])->middleware('cors');
Route::delete('/news/{id}', [NewsController::class, 'delete'])->middleware('cors');
