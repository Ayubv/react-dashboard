import AppLayout from '@/layouts/app-layout';
import { Head, useForm, Link } from '@inertiajs/react';

interface Permission {
    id: number;
    name: string;
}

interface Props {
    permissions: Permission[];
}

export default function Create({ permissions }: Props) {

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        permissions: [] as string[],
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('roles.store'));
    };

    const togglePermission = (name: string) => {
        if (data.permissions.includes(name)) {
            setData('permissions', data.permissions.filter((p) => p !== name));
        } else {
            setData('permissions', [...data.permissions, name]);
        }
    };

    return (
        <AppLayout>
            <Head title="Create Role" />

            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">

                <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6 md:p-10">

                    {/* Header */}
                    <div className="mb-6 border-b pb-4">
                        <h1 className="text-2xl font-bold text-gray-800">
                            Create New Role
                        </h1>
                        <p className="text-sm text-gray-500">
                            Assign permissions to control system access
                        </p>
                    </div>

                    <form onSubmit={submit} className="space-y-6">

                        {/* Role Name */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Role Name
                            </label>

                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Enter role name"
                                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />

                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Permissions */}
                        <div>
                            <h2 className="text-sm font-semibold text-gray-700 mb-3">
                                Permissions
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">

                                {permissions.map((perm) => {
                                    const isChecked = data.permissions.includes(perm.name);

                                    return (
                                        <label
                                            key={perm.id}
                                            className={`flex items-center justify-between border rounded-lg p-3 cursor-pointer transition
                                            ${isChecked
                                                    ? 'bg-blue-50 border-blue-500'
                                                    : 'hover:bg-gray-50'
                                                }`}
                                        >
                                            <span className="text-gray-700 text-sm font-medium">
                                                {perm.name}
                                            </span>

                                            <input
                                                type="checkbox"
                                                checked={isChecked}
                                                onChange={() => togglePermission(perm.name)}
                                                className="w-4 h-4 accent-blue-500"
                                            />
                                        </label>
                                    );
                                })}
                            </div>

                            {errors.permissions && (
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.permissions}
                                </p>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row justify-between gap-3 pt-4">

                            <Link
                                href={route('roles.index')}
                                className="text-gray-600 hover:text-gray-900"
                            >
                                ← Back to Roles
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : 'Create Role'}
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </AppLayout>
    );
}
