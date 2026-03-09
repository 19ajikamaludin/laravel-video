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
        title: 'Active Access',
        href: adminRoutes.activeAccess().url,
    },
];

interface User {
    id: number;
    name: string;
    email: string;
}

interface Video {
    id: number;
    title: string;
}

interface VideoAccess {
    id: number;
    user_id: number;
    video_id: number;
    granted_at: string;
    expires_at: string;
    user: User;
    video: Video;
}

interface Props {
    accesses: {
        data: VideoAccess[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export default function ActiveAccess({ accesses }: Props) {
    const { delete: destroy, processing } = useForm();

    const revokeAccess = (accessId: number) => {
        if (confirm('Are you sure you want to revoke access?')) {
            destroy(adminRoutes.activeAccess.revoke({ access: accessId }).url);
        }
    };

    const isExpired = (expiresAt: string) => {
        return new Date(expiresAt) < new Date();
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Active Access" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Active Access</h1>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead>
                                <tr>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        ID
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Customer
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Email
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Video
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Granted At
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Expires At
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Status
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {accesses.data.map((access) => (
                                    <tr key={access.id}>
                                        <td className="px-4 py-2 text-sm">
                                            {access.id}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {access.user.name}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {access.user.email}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {access.video.title}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {new Date(
                                                access.granted_at,
                                            ).toLocaleString()}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {new Date(
                                                access.expires_at,
                                            ).toLocaleString()}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            <span
                                                className={`rounded px-2 py-1 text-xs ${
                                                    isExpired(access.expires_at)
                                                        ? 'bg-red-100 text-red-800'
                                                        : 'bg-green-100 text-green-800'
                                                }`}
                                            >
                                                {isExpired(access.expires_at)
                                                    ? 'Expired'
                                                    : 'Active'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            <button
                                                onClick={() =>
                                                    revokeAccess(access.id)
                                                }
                                                disabled={processing}
                                                className="text-red-600 hover:text-red-800 disabled:opacity-50"
                                            >
                                                Revoke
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
