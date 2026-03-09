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
        title: 'Videos',
        href: adminRoutes.videos().url,
    },
];

interface Video {
    id: number;
    title: string;
    description: string;
    video_url: string;
    thumbnail: string;
    created_at: string;
}

interface Props {
    videos: {
        data: Video[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export default function Videos({ videos }: Props) {
    const {
        data,
        setData,
        post,
        errors,
        reset,
        delete: destroy,
        processing,
    } = useForm({
        title: '',
        description: '',
        video_url: '',
        thumbnail: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(adminRoutes.videos.store().url, {
            onSuccess: () => reset(),
        });
    };

    const deleteVideo = (videoId: number) => {
        if (confirm('Are you sure you want to delete this video?')) {
            destroy(adminRoutes.videos.destroy({ video: videoId }).url);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Videos" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Manage Videos</h1>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h2 className="mb-4 text-lg font-semibold">
                        Add New Video
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium">
                                Title
                            </label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) =>
                                    setData('title', e.target.value)
                                }
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-800"
                                required
                            />
                            {errors.title && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.title}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium">
                                Description
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-800"
                                rows={3}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">
                                Video URL
                            </label>
                            <input
                                type="url"
                                value={data.video_url}
                                onChange={(e) =>
                                    setData('video_url', e.target.value)
                                }
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-800"
                                required
                            />
                            {errors.video_url && (
                                <p className="mt-1 text-sm text-red-500">
                                    {errors.video_url}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium">
                                Thumbnail URL
                            </label>
                            <input
                                type="url"
                                value={data.thumbnail}
                                onChange={(e) =>
                                    setData('thumbnail', e.target.value)
                                }
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-gray-800"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            Add Video
                        </button>
                    </form>
                </div>

                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h2 className="mb-4 text-lg font-semibold">Video List</h2>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {videos.data.map((video) => (
                            <div
                                key={video.id}
                                className="rounded-lg border border-gray-200 p-4 dark:border-gray-700"
                            >
                                {video.thumbnail && (
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className="mb-2 h-32 w-full rounded object-cover"
                                    />
                                )}
                                <h3 className="font-semibold">{video.title}</h3>
                                <p className="mb-2 text-sm text-gray-500">
                                    {video.description}
                                </p>
                                <p className="mb-2 text-xs text-gray-400">
                                    {video.video_url}
                                </p>
                                <p className="mb-2 text-xs text-gray-400">
                                    Created:{' '}
                                    {new Date(
                                        video.created_at,
                                    ).toLocaleDateString()}
                                </p>
                                <button
                                    onClick={() => deleteVideo(video.id)}
                                    disabled={processing}
                                    className="text-red-600 hover:text-red-800 disabled:opacity-50"
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
