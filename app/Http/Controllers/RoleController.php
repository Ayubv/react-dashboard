<?php

namespace App\Http\Controllers;

use App\Http\Requests\RoleStoreRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RoleController extends Controller
{
    /**
     * Roles list
     */
    public function index()
    {
        return Inertia::render('roles/index', [
            'roles' => Role::with('permissions')
                ->latest()
                ->paginate(10)
                ->through(fn ($role) => [
                    'id' => $role->id,
                    'name' => $role->name,
                    'permissions' => $role->permissions->map(fn ($p) => [
                        'id' => $p->id,
                        'name' => $p->name,
                    ]),
                ]),

            'permissions' => Permission::select('id', 'name')->get(),
        ]);
    }

    /**
     * Create role (optional but recommended)
     */
    public function create()
    {
        return Inertia::render('roles/create', [
            'permissions' => Permission::select('id', 'name')->get(),
        ]);
    }

    /**
     * Store role
     */
 public function store(RoleStoreRequest $request)
{

dd($request->validated()); // ✅ correct
    $validated = $request->validated(); // ✅ correct

    $role = Role::create([
        'name' => $validated['name'],
        'guard_name' => 'web',
    ]);

    if (!empty($validated['permissions'])) {
        $role->syncPermissions($validated['permissions']);
    }

    app(PermissionRegistrar::class)->forgetCachedPermissions();

    return redirect()->route('roles.index')
        ->with('success', 'Role created successfully');
}
    /**
     * Update role
     */
    public function update(Request $request, Role $role)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:roles,name,' . $role->id,
            'permissions' => 'nullable|array',
            'permissions.*' => 'exists:permissions,name',
        ]);

        $role->update([
            'name' => $validated['name'],
        ]);

        $role->syncPermissions($validated['permissions'] ?? []);

        app(PermissionRegistrar::class)->forgetCachedPermissions();

        return redirect()->route('roles.index')
            ->with('success', 'Role updated successfully');
    }

    /**
     * Delete role
     */
    public function destroy(Role $role)
    {
        $role->delete();

        app(PermissionRegistrar::class)->forgetCachedPermissions();

        return redirect()->route('roles.index')
            ->with('success', 'Role deleted successfully');
    }
}
