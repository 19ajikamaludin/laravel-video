import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import customerRoutes from '@/routes/customer';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Customer Dashboard',
        href: customerRoutes.dashboard().url,
    },
];

interface Video {
    id: number;
    title: string;
    description: string;
    video_url: string;
    thumbnail: string;
}

interface AccessRequest {
    id: number;
    video_id: number;
    status: 'pending' | 'approved' | 'rejected';
    created_at: string;
    video: Video;
}

interface VideoAccess {
    id: number;
    video_id: number;
    granted_at: string;
    expires_at: string;
    video: Video;
}

interface Props {
    videos: Video[];
    myAccessRequests: AccessRequest[];
    myAccesses: VideoAccess[];
}

export default function Dashboard({
    videos,
    myAccessRequests,
    myAccesses,
}: Props) {
    const { post, processing } = useForm();

    const hasAccess = (videoId: number) => {
        return myAccesses.some(
            (access) =>
                access.video_id === videoId &&
                new Date(access.expires_at) > new Date(),
        );
    };

    const hasPendingRequest = (videoId: number) => {
        return myAccessRequests.some(
            (request) =>
                request.video_id === videoId && request.status === 'pending',
        );
    };

    const requestAccess = (videoId: number) => {
        post(customerRoutes.videos.requestAccess({ video: videoId }).url);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Customer Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Available Videos</h1>
                    <a
                        href={customerRoutes.myAccess().url}
                        className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        My Access
                    </a>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {videos.map((video) => (
                        <div
                            key={video.id}
                            className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border"
                        >
                            {video.thumbnail && (
                                <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                    className="mb-2 h-40 w-full rounded object-cover"
                                />
                            )}
                            <h3 className="mb-2 text-lg font-semibold">
                                {video.title}
                            </h3>
                            <p className="mb-4 text-sm text-gray-500">
                                {video.description}
                            </p>

                            {hasAccess(video.id) ? (
                                <a
                                    href={
                                        customerRoutes.videos.watch({
                                            video: video.id,
                                        }).url
                                    }
                                    className="block rounded-md bg-green-600 px-4 py-2 text-center text-white hover:bg-green-700"
                                >
                                    Watch Now
                                </a>
                            ) : hasPendingRequest(video.id) ? (
                                <button
                                    disabled
                                    className="block w-full rounded-md bg-yellow-500 px-4 py-2 text-center text-white"
                                >
                                    Request Pending
                                </button>
                            ) : (
                                <button
                                    onClick={() => requestAccess(video.id)}
                                    disabled={processing}
                                    className="block w-full rounded-md bg-blue-600 px-4 py-2 text-center text-white hover:bg-blue-700 disabled:opacity-50"
                                >
                                    Request Access
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                {myAccessRequests.length > 0 && (
                    <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                        <h2 className="mb-4 text-lg font-semibold">
                            My Access Requests
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead>
                                    <tr>
                                        <th className="px-4 py-2 text-left text-sm font-medium">
                                            Video
                                        </th>
                                        <th className="px-4 py-2 text-left text-sm font-medium">
                                            Status
                                        </th>
                                        <th className="px-4 py-2 text-left text-sm font-medium">
                                            Requested At
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {myAccessRequests.map((request) => (
                                        <tr key={request.id}>
                                            <td className="px-4 py-2 text-sm">
                                                {request.video.title}
                                            </td>
                                            <td className="px-4 py-2 text-sm">
                                                <span
                                                    className={`rounded px-2 py-1 text-xs ${
                                                        request.status ===
                                                        'pending'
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
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
