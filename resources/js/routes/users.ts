export const index = () => route('users.index');

export const create = () => route('users.create');

export const edit = (id: number) => route('users.edit', id);

export const destroy = (id: number) => route('users.destroy', id);
