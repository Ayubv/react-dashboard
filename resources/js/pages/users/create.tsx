import AppLayout from '@/layouts/app-layout';
import { Head, useForm, Link } from '@inertiajs/react';

interface Role {
    id: number;
    name: string;
}

interface Props {
    roles: Role[];
}

export default function Create({ roles }: Props) {

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post(route('users.store'));
    };

    return (
        <AppLayout>
            <Head title="Create User" />

            <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">

                <h1 className="text-xl font-bold mb-4">
                    Create New User
                </h1>

                <form onSubmit={submit} className="space-y-4">

                    {/* Name */}
                    <div>
                        <label className="block mb-1">Name</label>
                        <input
                            type="text"
                            className="w-full border p-2 rounded"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm">{errors.name}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block mb-1">Email</label>
                        <input
                            type="email"
                            className="w-full border p-2 rounded"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm">{errors.email}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full border p-2 rounded"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm">{errors.password}</p>
                        )}
                    </div>

                    {/* Role */}
                    <div>
                        <label className="block mb-1">Role</label>
                        <select
                            className="w-full border p-2 rounded"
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

                        {errors.role && (
                            <p className="text-red-500 text-sm">{errors.role}</p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-between items-center">

                        <Link
                            href={route('users.index')}
                            className="text-gray-600"
                        >
                            ← Back
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-500 text-white px-4 py-2 rounded"
                        >
                            {processing ? 'Creating...' : 'Create User'}
                        </button>

                    </div>

                </form>

            </div>
        </AppLayout>
    );
}
