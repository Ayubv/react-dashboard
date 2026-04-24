<?php

namespace App\Http\Controllers;

use App\Http\Requests\UserStoreRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    /**
     * User list
     */
    public function index()
    {
        return Inertia::render('users/index', [
            'users' => User::with('roles')
                ->latest()
                ->paginate(10)
                ->through(fn ($user) => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'roles' => $user->roles->map(fn ($r) => [
                        'id' => $r->id,
                        'name' => $r->name,
                    ]),
                ]),

            'roles' => Role::select('id', 'name')->get(),
        ]);
    }



public function create()
{
    return Inertia::render('users/create', [
        'roles' => Role::select('id', 'name')->get(),
    ]);
}









    /**
     * Store new user + assign role
     */
    public function store(UserStoreRequest $request)
    {
        $validated = $request->validated();

    $user = User::create([
        'name' => $validated['name'],
        'email' => $validated['email'],
        'password' => bcrypt($validated['password']),
    ]);

    $user->assignRole($validated['role']);

    return redirect()->route('users.index')
        ->with('success', 'User created successfully');
    }

    /**
     * Update user + role
     */





public function edit(User $user)
{
    return Inertia::render('users/edit', [
        'user' => $user->load('roles'),
        'roles' => Role::select('id', 'name')->get(),
    ]);
return redirect()->route('users.index')->with('success', 'User updated successfully');

}








    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'password' => 'nullable|min:6',
            'role' => 'required|exists:roles,name',
        ]);

        $user->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => !empty($validated['password'])
                ? bcrypt($validated['password'])
                : $user->password,
        ]);

        $user->syncRoles([$validated['role']]);

        return redirect()->route('users.index'); // 👈 THIS
    }

    /**
     * Delete user
     */
    public function destroy(User $user)
    {
        $user->delete();

        return back()->with('success', 'User deleted successfully');
    }
}
