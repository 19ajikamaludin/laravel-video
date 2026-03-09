import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import adminRoutes from '@/routes/admin';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin Dashboard',
        href: adminRoutes.dashboard().url,
    },
    {
        title: 'Customers',
        href: adminRoutes.customers().url,
    },
];

interface Customer {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
}

interface Props {
    customers: {
        data: Customer[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export default function Customers({ customers }: Props) {
    const {
        data,
        setData,
        post,
        errors,
        reset,
        delete: destroy,
        processing,
    } = useForm({
        name: '',
        email: '',
        password: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(adminRoutes.customers.store().url, {
            onSuccess: () => reset(),
        });
    };

    const deleteCustomer = (customerId: number) => {
        if (confirm('Are you sure you want to delete this customer?')) {
            destroy(
                adminRoutes.customers.destroy({ customer: customerId }).url,
            );
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Customers" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Manage Customers</h1>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h2 className="mb-4 text-lg font-semibold">
                        Add New Customer
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium">
                                Name
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-800"
                                required
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.name}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium">
                                Email
                            </label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) =>
                                    setData('email', e.target.value)
                                }
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-800"
                                required
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.email}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium">
                                Password
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-800"
                                required
                            />
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.password}
                                </p>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            Add Customer
                        </button>
                    </form>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h2 className="mb-4 text-lg font-semibold">
                        Customer List
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead>
                                <tr>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        ID
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Name
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Email
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Role
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Created At
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {customers.data.map((customer) => (
                                    <tr key={customer.id}>
                                        <td className="px-4 py-2 text-sm">
                                            {customer.id}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {customer.name}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {customer.email}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {customer.role}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {new Date(
                                                customer.created_at,
                                            ).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            <button
                                                onClick={() =>
                                                    deleteCustomer(customer.id)
                                                }
                                                disabled={processing}
                                                className="text-red-600 hover:text-red-800 disabled:opacity-50"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
