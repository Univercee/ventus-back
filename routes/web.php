<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::middleware(['firewall'])->group(function () {
  Route::view('/', 'home');
  Route::view('/about', 'about');
  Route::view('/contacts', 'contacts');
  Route::view('/contacts/distributors/{id}', 'distributors');
  Route::view('/contacts/agents/{id}', 'agents');
  Route::view('/blog', 'blog');
  Route::view('/blog/{id}', 'news');
  Route::view('/private-policy', 'policy');
  Route::view('/videos', 'videos');
  Route::view('/objects', 'objects');
  Route::view('/objects/{id}', 'object');
});

Route::view('/firewall', 'firewall');