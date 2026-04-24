import React, { useState } from "react";
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm, router } from '@inertiajs/react';

// shadcn dialog
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

const breadcrumbs: BreadcrumbItem[] = [
	{
		title: 'Permissions',
		href: '/permissions',
	},
];

interface Permission {
	id: number;
	name: string;
	created_at: string;
}

interface Props {
	permissions: {
		data: Permission[];
		links: any[];
	};
}

export default function Index({ permissions }: Props) {

	// state for modal type
	const [open, setOpen] = useState(false);
	const [editingPermission, setEditingPermission] = useState<Permission | null>(null);

	// form
	const { data, setData, post, put, processing, reset, errors } = useForm({
		name: ''
	});

	// Open modal for create
	const openCreate = () => {
		reset();
		setEditingPermission(null);
		setOpen(true);
	};

	// Open modal for edit
	const openEdit = (permission: Permission) => {
		setData('name', permission.name);
		setEditingPermission(permission);
		setOpen(true);
	};

	// Submit form
	const submit = (e: React.FormEvent) => {
		e.preventDefault();
		if (editingPermission) {
			// Update
			put(`/permissions/${editingPermission.id}`, {
				onSuccess: () => {
					reset();
					setOpen(false);
					setEditingPermission(null);
				}
			});
		} else {
			// Create
			post('/permissions', {
				onSuccess: () => {
					reset();
					setOpen(false);
				}
			});
		}
	};

	// Delete permission
	const destroy = (id: number) => {
		if (confirm("Are you sure you want to delete this permission?")) {
			router.delete(`/permissions/${id}`);
		}
	};

	return (
		<AppLayout breadcrumbs={breadcrumbs}>
			<Head title="Permissions" />

			<div className="p-4 space-y-4">

				{/* Header */}
				<div className="flex items-center justify-between">
					<h1 className="text-2xl font-bold">Permissions</h1>
					<button
						className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
						onClick={openCreate}
					>
						Create Permission
					</button>
				</div>

				{/* Dialog */}
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>{editingPermission ? 'Edit Permission' : 'Create Permission'}</DialogTitle>
						</DialogHeader>

						<form onSubmit={submit} className="space-y-4">
							<div>
								<label className="text-sm font-medium">Name</label>
								<input
									type="text"
									value={data.name}
									onChange={(e) => setData('name', e.target.value)}
									className="w-full border rounded px-3 py-2 mt-1"
									placeholder="Enter permission name"
								/>
								{errors.name && (
									<div className="text-red-500 text-sm">{errors.name}</div>
								)}
							</div>

							<div className="flex justify-end gap-2">
								<button
									type="button"
									onClick={() => setOpen(false)}
									className="px-4 py-2 border rounded hover:bg-gray-100"
								>
									Cancel
								</button>

								<button
									type="submit"
									disabled={processing}
									className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
								>
									{processing ? "Saving..." : "Save"}
								</button>
							</div>
						</form>
					</DialogContent>
				</Dialog>

				{/* Table */}
				<div className="overflow-x-auto rounded-xl border bg-white shadow">
					<table className="min-w-full text-sm text-left">
						<thead className="bg-gray-100 text-gray-700 uppercase text-xs">
							<tr>
								<th className="px-6 py-3">ID</th>
								<th className="px-6 py-3">Name</th>
								<th className="px-6 py-3">Created At</th>
								<th className="px-6 py-3">Actions</th>
							</tr>
						</thead>

						<tbody>
							{permissions.data.map((item) => (
								<tr key={item.id} className="border-b hover:bg-gray-50">
									<td className="px-6 py-3">{item.id}</td>
									<td className="px-6 py-3">{item.name}</td>
									<td className="px-6 py-3">
										{new Date(item.created_at).toLocaleDateString('en-GB')}
									</td>
									<td className="px-6 py-3 flex gap-2">
										<button
											onClick={() => openEdit(item)}
											className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
										>
											Edit
										</button>
										<button
											onClick={() => destroy(item.id)}
											className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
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
				<div className="flex flex-wrap gap-2">
					{permissions.links.map((link, i) => (
						<a
							key={i}
							href={link.url || '#'}
							dangerouslySetInnerHTML={{ __html: link.label }}
							className={`px-3 py-1 rounded border text-sm ${link.active
									? 'bg-blue-500 text-white'
									: 'bg-white text-gray-700'
								}`}
						/>
					))}
				</div>

			</div>
		</AppLayout>
	);
}
