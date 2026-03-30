<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Contoh rute API sederhana
Route::middleware('api')->group(function () {
    Route::get('/test', function () {
        return response()->json(['message' => 'API is working']);
    });
});
