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
        title: 'Watch Video',
        href: '#',
    },
];

interface Video {
    id: number;
    title: string;
    description: string;
    video_url: string;
    thumbnail: string;
}

interface Props {
    video: Video;
    expiresAt: string;
    remainingMinutes: number;
}

export default function Watch({ video, expiresAt, remainingMinutes }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Watch: ${video.title}`} />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                    <div className="mb-4 flex items-center justify-between">
                        <h1 className="text-2xl font-bold">{video.title}</h1>
                        <span className="rounded-md bg-yellow-100 px-3 py-1 text-sm text-yellow-800">
                            Expires in: {remainingMinutes} minutes
                        </span>
                    </div>

                    <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
                        <iframe
                            src={video.video_url}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>

                    <p className="mt-4 text-gray-500">{video.description}</p>
                </div>

                <a
                    href={customerRoutes.dashboard().url}
                    className="text-center text-blue-600 hover:underline"
                >
                    Back to Dashboard
                </a>
            </div>
        </AppLayout>
    );
}
