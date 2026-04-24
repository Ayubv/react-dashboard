import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { index, create } from '../../routes/users';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
		{
				title: 'Roles',
				href: index(),
		},
];





interface Permission {
	id: number;
	name: string;
}

interface Role {
	id: number;
	name: string;
	permissions: Permission[];
}

interface Props {
	roles: Role[];
}

export default function Index({ roles }: Props) {

	const handleDelete = (id: number) => {
		if (confirm('Are you sure you want to delete this role?')) {
			router.delete(route('roles.destroy', id));
		}
	};

	return (
		<AppLayout>
			<Head title="Roles" />

			{/* Header */}
			<div className="flex justify-between items-center mb-6">
				<div>
					<h1 className="text-2xl font-bold">Roles</h1>
					<p className="text-sm text-gray-500">Home / Roles</p>
				</div>

				<Link
					href={create()}
					className="bg-blue-500 text-white px-4 py-2 rounded"
				>
					Create New Role
				</Link>
			</div>

			{/* Table */}
			<div className="bg-white shadow rounded-lg p-4">
				<div className="flex justify-between mb-4">
					<h2 className="text-lg font-semibold">Roles</h2>

					<Link
						href={index()}
						className="text-blue-500"
					>
						All Roles
					</Link>
				</div>

				<div className="overflow-x-auto">
					<table className="w-full border">
						<thead>
							<tr className="bg-gray-100 text-left">
								<th className="p-2">SL</th>
								<th className="p-2">Name</th>
								<th className="p-2">Permissions</th>
								<th className="p-2">Action</th>
							</tr>
						</thead>

						<tbody>
						{roles.data.map((role: any, index: number) => (
    <tr key={role.id}>
        <td>{index + 1}</td>
        <td>{role.name}</td>
        <td>
            {role.permissions.map((perm: any) => (
                <span key={perm.id}>{perm.name}</span>
            ))}
        </td>
    </tr>
))}
						</tbody>

					</table>
				</div>
			</div>
		</AppLayout>
	);
}
