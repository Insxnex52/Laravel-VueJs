<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin account
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => Hash::make('password'),
            'no_hp' => '1234567890',
            'tanggal_lahir' => '1990-01-01',
            'role' => 'admin',
        ]);

        // Create customer account
        User::create([
            'name' => 'Customer User',
            'email' => 'customer@example.com',
            'password' => Hash::make('password'),
            'no_hp' => '0987654321',
            'tanggal_lahir' => '1995-05-15',
            'role' => 'customer',
        ]);
    }
}
