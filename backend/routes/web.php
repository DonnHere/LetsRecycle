<?php
use App\Http\Controllers\pelaporancontroller;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController; // panggil controllernya
use App\Http\Controllers\AuthController; // panggil controllernya

Route::get('/', function () {
return view('welcome');
});
// Route untuk membuat 
Route::post('/api/admin/login', [AdminController::class, 'create'])->name('admin.create');
Route::post('admins/login', [AdminController::class, 'login']);

//route untuk menampilkan 

Route::get('/api/admins', [AdminController::class, 'index'])->name('admins.index');

// Route untuk mendapatkan satu post berdasarkan ID
Route::get('/api/admins/{id}', [AdminController::class, 'show'])->name('admins.show');

// Route untuk update post berdasarkan ID
Route::put('/api/admins/update/{id}', [AdminController::class, 'update'])->name('admins.update');

// Route untuk delete post berdasarkan ID
Route::delete('/api/admins/delete/{id}', [AdminController::class, 'delete'])->name('admins.delete');

// bagian auth
Route::post('/auth/register', [AuthController::class, 'register'])->name('register');
Route::post('/auth/login', [AuthController::class, 'login'])->name('login');
Route::post('/auth/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum')->name('logout');

//bagian items with image 
Route::post('/api/laporan/create', [pelaporancontroller::class, 'create'])->name('laporan.create');

// Menampilkan semua item
Route::get('/api/laporan', [pelaporancontroller::class, 'index'])->name('laporan.index');
// Menampilkan detail item berdasarkan ID
Route::get('/api/laporan/{id}', [pelaporancontroller::class, 'show'])->name('laporan.show');

// Mengupdate item berdasarkan ID
Route::put('/api/laporan/update/{id}', [pelaporancontroller::class, 'update'])->name('laporan.update');

// Menghapus item berdasarkan ID
Route::delete('/api/laporan/delete/{id}', [pelaporancontroller::class, 'delete'])->name('laporan.destroy');