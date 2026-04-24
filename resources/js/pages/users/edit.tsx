import AppLayout from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';

interface Role {
    id: number;
    name: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    roles: Role[];
}

interface Props {
    user: User;
    roles: Role[];
}

export default function Edit({ user, roles }: Props) {

    const { data, setData, put, processing, errors } = useForm({
        name: user.name || '',
        email: user.email || '',
        password: '',
        role: user.roles?.[0]?.name || '',
    });

    const submit = (e: any) => {
        e.preventDefault();

        put(route('users.update', user.id));
    };

    return (
        <AppLayout>
            <Head title="Edit User" />

            <div className="max-w-xl mx-auto bg-white p-6 shadow rounded">

                <h1 className="text-xl font-bold mb-4">Edit User</h1>

                <form onSubmit={submit} className="space-y-4">

                    {/* Name */}
                    <div>
                        <label>Name</label>
                        <input
                            className="w-full border p-2"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && <p className="text-red-500">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                        <label>Email</label>
                        <input
                            className="w-full border p-2"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        {errors.email && <p className="text-red-500">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label>Password (optional)</label>
                        <input
                            type="password"
                            className="w-full border p-2"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                        />
                    </div>

                    {/* Role */}
                    <div>
                        <label>Role</label>
                        <select
                            className="w-full border p-2"
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value)}
                        >
                            <option value="">Select Role</option>
                            {roles.map((role) => (
                                <option key={role.id} value={role.name}>
                                    {role.name}
                                </option>
                            ))}
                        </select>

                        {errors.role && <p className="text-red-500">{errors.role}</p>}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-green-500 text-white px-4 py-2 rounded"
                    >
                        Update User
                    </button>

                </form>

            </div>
        </AppLayout>
    );
}
