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
        title: 'Access Requests',
        href: adminRoutes.accessRequests().url,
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

interface AccessRequest {
    id: number;
    user_id: number;
    video_id: number;
    status: 'pending' | 'approved' | 'rejected';
    created_at: string;
    user: User;
    video: Video;
}

interface Props {
    requests: {
        data: AccessRequest[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export default function AccessRequests({ requests }: Props) {
    const { post, setData, data, processing } = useForm({
        duration_hours: 2,
    });

    const approveRequest = (requestId: number) => {
        setData('duration_hours', data.duration_hours);
        post(adminRoutes.accessRequests.approve({ request: requestId }).url);
    };

    const rejectRequest = (requestId: number) => {
        post(adminRoutes.accessRequests.reject({ request: requestId }).url);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Access Requests" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Access Requests</h1>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <div className="mb-4 flex items-center gap-2">
                        <label className="text-sm font-medium">
                            Default Duration (hours):
                        </label>
                        <input
                            type="number"
                            value={data.duration_hours}
                            onChange={(e) =>
                                setData(
                                    'duration_hours',
                                    parseInt(e.target.value),
                                )
                            }
                            className="w-20 rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-800"
                            min="1"
                            max="24"
                        />
                    </div>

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
                                        Status
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Requested At
                                    </th>
                                    <th className="px-4 py-2 text-left text-sm font-medium">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {requests.data.map((request) => (
                                    <tr key={request.id}>
                                        <td className="px-4 py-2 text-sm">
                                            {request.id}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {request.user.name}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {request.user.email}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {request.video.title}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            <span
                                                className={`rounded px-2 py-1 text-xs ${
                                                    request.status === 'pending'
                                                        ? 'bg-yellow-100 text-yellow-800'
                                                        : request.status ===
                                                            'approved'
                                                          ? 'bg-green-100 text-green-800'
                                                          : 'bg-red-100 text-red-800'
                                                }`}
                                            >
                                                {request.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {new Date(
                                                request.created_at,
                                            ).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-2 text-sm">
                                            {request.status === 'pending' && (
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() =>
                                                            approveRequest(
                                                                request.id,
                                                            )
                                                        }
                                                        disabled={processing}
                                                        className="text-green-600 hover:text-green-800 disabled:opacity-50"
                                                    >
                                                        Approve (
                                                        {data.duration_hours}h)
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            rejectRequest(
                                                                request.id,
                                                            )
                                                        }
                                                        disabled={processing}
                                                        className="text-red-600 hover:text-red-800 disabled:opacity-50"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}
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
