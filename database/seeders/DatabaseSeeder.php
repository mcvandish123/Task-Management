<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $permissions = [
            'tasks.create',
            'tasks.view-all',
            'tasks.assign',
            'users.manage',
            'tasks.view-own',
            'tasks.update-status',
            'profile.manage',
        ];

        foreach ($permissions as $permission) {
            Permission::findOrCreate($permission);
        }

        $adminRole = Role::findOrCreate('admin');
        $employeeRole = Role::findOrCreate('employee');

        $adminRole->givePermissionTo([
            'tasks.create',
            'tasks.view-all',
            'tasks.assign',
            'users.manage',
            'profile.manage',
        ]);

        $employeeRole->givePermissionTo([
            'tasks.view-own',
            'tasks.update-status',
            'profile.manage',
        ]);

        User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'role' => 'admin',
        ])->assignRole('admin');

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'role' => 'employee',
        ])->assignRole('employee');
    }
}
