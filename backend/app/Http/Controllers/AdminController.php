<?php

namespace App\Http\Controllers;

use App\Models\Admin;  // Sesuaikan dengan nama model yang benar
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    // Login Method
    public function login(Request $request)
    {
        // Validasi input
        $validated = $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        // Cari admin berdasarkan username
        $admin = Admin::where('username', $validated['username'])->first();

        // Jika admin tidak ditemukan
        if (!$admin) {
            return response()->json([
                'success' => false,
                'message' => 'Admin not found.',
            ], 404); // 404 jika tidak ditemukan
        }

        // Verifikasi password
        if (!Hash::check($validated['password'], $admin->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials.',
            ], 401); // 401 jika password tidak cocok
        }

        // Login berhasil
        return response()->json([
            'success' => true,
            'message' => 'Login successful',
        ]);
    }

    // Method untuk mengambil semua admin
    public function index()
    {
        $admin = Admin::all();
        
        return response()->json(['data' => $admin], 200);
    }

    // Method untuk menampilkan admin berdasarkan ID
    public function show($id)
    {
        $admin = Admin::find($id);
        
        if (!$admin) {
            return response()->json(['message' => 'Admin not found'], 404);
        }

        return response()->json($admin, 200);
    }

    // Method untuk membuat admin baru
    public function create(Request $request)
    {
        $request->validate([
            'nama' => 'required|string',
            'email' => 'required|string',
            'password' => 'required|string',
        ]);

        // Hash password sebelum menyimpan
        $admin = Admin::create([
            'nama' => $request->input('nama'),
            'email' => $request->input('email'),
            'password' => Hash::make($request->input('password')),  // Pastikan password di-hash
        ]);

        return response()->json(['message' => 'Admin berhasil dibuat!', 'data' => $admin], 201);
    }

    // Method untuk memperbarui data admin
    public function update(Request $request, $id)
    {
        $request->validate([
            'nama' => 'required|string',
            'email' => 'required|string',
            'password' => 'required|string',
        ]);

        $admin = Admin::find($id);

        if (!$admin) {
            return response()->json(['message' => 'Admin not found'], 404);
        }

        $admin->update($request->only(['nama', 'email', 'password']));

        return response()->json(['message' => 'Admin berhasil diperbarui!', 'data' => $admin], 200);
    }

    // Method untuk menghapus admin
    public function delete($id)
    {
        $admin = Admin::find($id);

        if (!$admin) {
            return response()->json(['message' => 'Admin not found'], 404);
        }

        $admin->delete();

        return response()->json(['message' => 'Admin berhasil dihapus!'], 200);
    }
}
