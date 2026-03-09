import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import adminRoutes from '@/routes/admin';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin Dashboard',
        href: adminRoutes.customers(),
    },
];

interface Stats {
    totalCustomers: number;
    totalVideos: number;
    pendingRequests: number;
    activeAccess: number;
}

interface Props {
    stats: Stats;
}

export default function Dashboard({ stats }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>

                <div className="grid auto-rows-min gap-4 md:grid-cols-4">
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <div className="flex h-full flex-col items-center justify-center">
                            <span className="text-3xl font-bold">
                                {stats.totalCustomers}
                            </span>
                            <span className="text-sm text-gray-500">
                                Total Customers
                            </span>
                        </div>
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <div className="flex h-full flex-col items-center justify-center">
                            <span className="text-3xl font-bold">
                                {stats.totalVideos}
                            </span>
                            <span className="text-sm text-gray-500">
                                Total Videos
                            </span>
                        </div>
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <div className="flex h-full flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-yellow-600">
                                {stats.pendingRequests}
                            </span>
                            <span className="text-sm text-gray-500">
                                Pending Requests
                            </span>
                        </div>
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
                        <div className="flex h-full flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-green-600">
                                {stats.activeAccess}
                            </span>
                            <span className="text-sm text-gray-500">
                                Active Access
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <a
                        href={adminRoutes.customers().url}
                        className="flex items-center justify-center rounded-xl border border-sidebar-border/70 p-6 hover:bg-gray-50 dark:border-sidebar-border dark:hover:bg-gray-800"
                    >
                        <span className="text-lg font-semibold">
                            Manage Customers
                        </span>
                    </a>
                    <a
                        href={adminRoutes.videos().url}
                        className="flex items-center justify-center rounded-xl border border-sidebar-border/70 p-6 hover:bg-gray-50 dark:border-sidebar-border dark:hover:bg-gray-800"
                    >
                        <span className="text-lg font-semibold">
                            Manage Videos
                        </span>
                    </a>
                    <a
                        href={adminRoutes.accessRequests().url}
                        className="flex items-center justify-center rounded-xl border border-sidebar-border/70 p-6 hover:bg-gray-50 dark:border-sidebar-border dark:hover:bg-gray-800"
                    >
                        <span className="text-lg font-semibold">
                            Access Requests
                        </span>
                    </a>
                    <a
                        href={adminRoutes.activeAccess().url}
                        className="flex items-center justify-center rounded-xl border border-sidebar-border/70 p-6 hover:bg-gray-50 dark:border-sidebar-border dark:hover:bg-gray-800"
                    >
                        <span className="text-lg font-semibold">
                            Active Access
                        </span>
                    </a>
                </div>
            </div>
        </AppLayout>
    );
}
