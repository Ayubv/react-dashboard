import AppLayout from '@/layouts/app-layout';
import { Head, router, Link } from '@inertiajs/react';
import { useState } from "react";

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

interface PaginationLink {
	url: string | null;
	label: string;
	active: boolean;
}

interface Props {
	users: {
		data: User[];
		links: PaginationLink[];
	};
	roles: Role[];
}

export default function Index({ users, roles }: Props) {

	const [open, setOpen] = useState(false);
	const [selectedUser, setSelectedUser] = useState<User | null>(null);

	// Delete user
	const handleDelete = (id: number) => {
		if (confirm('Are you sure?')) {
			router.delete(route('users.destroy', id));
		}
	};

	// Edit (if modal use later)
	const handleEdit = (user: User) => {
		setSelectedUser(user);
		setOpen(true);
	};

	return (
		<AppLayout>
			<Head title="Users" />

			{/* Header */}
			<div className="flex justify-between items-center mb-6">
				<h1 className="text-2xl font-bold">User Management</h1>

			<Link
    href={route('users.create')}
    className="bg-blue-500 text-white px-4 py-2 rounded"
>
    Create User
</Link>
			</div>

			{/* Table */}
			<div className="bg-white shadow rounded-lg p-4">
				<div className="overflow-x-auto">
					<table className="w-full border">
						<thead>
							<tr className="bg-gray-100 text-left">
								<th className="p-2">SL</th>
								<th className="p-2">Name</th>
								<th className="p-2">Email</th>
								<th className="p-2">Role</th>
								<th className="p-2">Action</th>
							</tr>
						</thead>

						<tbody>
							{users.data.map((user, index) => (
								<tr key={user.id} className="border-t">
									<td className="p-2">{index + 1}</td>
									<td className="p-2">{user.name}</td>
									<td className="p-2">{user.email}</td>

									{/* Roles */}
									<td className="p-2">
										{user.roles.map((role) => (
											<span
												key={role.id}
												className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs mr-1"
											>
												{role.name}
											</span>
										))}
									</td>

									{/* Actions */}
									<td className="p-2 space-x-2">

										{/* Edit */}
										<Link
											href={route('users.edit', user.id)}
											className="bg-yellow-500 text-white px-3 py-1 rounded"
										>
											Edit
										</Link>

										{/* Delete */}
										<button
											onClick={() => handleDelete(user.id)}
											className="bg-red-500 text-white px-3 py-1 rounded"
										>
											Delete
										</button>

									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				{/* Pagination */}
				<div className="flex gap-2 mt-4">
					{users.links.map((link, i) => (
						<button
							key={i}
							dangerouslySetInnerHTML={{ __html: link.label }}
							disabled={!link.url}
							onClick={() => link.url && router.visit(link.url)}
							className={`px-3 py-1 border rounded ${
								link.active ? 'bg-blue-500 text-white' : ''
							}`}
						/>
					))}
				</div>
			</div>

			{/* Future Modal (optional) */}
			{open && selectedUser && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
					<div className="bg-white p-5 rounded w-96">
						<h2 className="text-lg font-bold mb-3">
							Edit User (Modal Ready)
						</h2>

						<p>{selectedUser.name}</p>

						<button
							className="mt-4 bg-gray-500 text-white px-3 py-1"
							onClick={() => setOpen(false)}
						>
							Close
						</button>
					</div>
				</div>
			)}
		</AppLayout>
	);
}
