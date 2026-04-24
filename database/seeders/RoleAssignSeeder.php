<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RoleAssignSeeder extends Seeder
{
   public function run(): void
    {
        // --- Step 1: Make sure roles exist ---
        $roles = ['superadmin', 'admin', 'user'];
        foreach ($roles as $role) {
            Role::firstOrCreate(['name' => $role]);
        }

        // --- Step 2: Get all users ---
        $users = User::all();

        // --- Step 3: Assign roles dynamically ---
        $users->each(function ($user, $index) use ($roles) {
            if ($index === 0) {
                $user->assignRole('superadmin'); // first user
            } elseif ($index === 1) {
                $user->assignRole('admin');      // second user
            } else {
                $user->assignRole('user');       // rest of the users
            }
        });

        $this->command->info('Roles assigned dynamically to all users!');
    }
}
