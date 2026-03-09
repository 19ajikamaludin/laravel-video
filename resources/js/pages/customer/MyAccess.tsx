import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import customerRoutes from '@/routes/customer';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Customer Dashboard',
        href: customerRoutes.dashboard().url,
    },
    {
        title: 'My Access',
        href: customerRoutes.myAccess().url,
    },
];

interface Video {
    id: number;
    title: string;
}

interface VideoAccess {
    id: number;
    video_id: number;
    granted_at: string;
    expires_at: string;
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

export default function MyAccess({ accesses }: Props) {
    const isExpired = (expiresAt: string) => {
        return new Date(expiresAt) < new Date();
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Access" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">My Access</h1>
                    <a
                        href={customerRoutes.dashboard().url}
                        className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        Back to Dashboard
                    </a>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    {accesses.data.length === 0 ? (
                        <p className="text-gray-500">
                            You don't have any video access yet.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead>
                                    <tr>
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
                                                        isExpired(
                                                            access.expires_at,
                                                        )
                                                            ? 'bg-red-100 text-red-800'
                                                            : 'bg-green-100 text-green-800'
                                                    }`}
                                                >
                                                    {isExpired(
                                                        access.expires_at,
                                                    )
                                                        ? 'Expired'
                                                        : 'Active'}
                                                </span>
                                            </td>
                                            <td className="px-4 py-2 text-sm">
                                                {!isExpired(
                                                    access.expires_at,
                                                ) && (
                                                    <a
                                                        href={
                                                            customerRoutes.videos.watch(
                                                                {
                                                                    video: access.video_id,
                                                                },
                                                            ).url
                                                        }
                                                        className="text-blue-600 hover:text-blue-800"
                                                    >
                                                        Watch
                                                    </a>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
