import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Doctor Dashboard',
        href: '/doctor',
    },
];

export default function DoctorDashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Doctor Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="mb-4">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        Doctor Dashboard
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Welcome to your doctor dashboard. Manage your schedules
                        and consultations here.
                    </p>
                </div>

                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <div className="p-4">
                            <h3 className="mb-2 text-lg font-semibold">
                                Today's Appointments
                            </h3>
                            <p className="text-2xl font-bold text-blue-600">
                                0
                            </p>
                        </div>
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <div className="p-4">
                            <h3 className="mb-2 text-lg font-semibold">
                                Total Patients
                            </h3>
                            <p className="text-2xl font-bold text-green-600">
                                0
                            </p>
                        </div>
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <div className="p-4">
                            <h3 className="mb-2 text-lg font-semibold">
                                Available Schedules
                            </h3>
                            <p className="text-2xl font-bold text-purple-600">
                                0
                            </p>
                        </div>
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <div className="p-4">
                        <h3 className="mb-4 text-xl font-semibold">
                            Recent Activity
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Recent consultations and appointments will appear
                            here.
                        </p>
                    </div>
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
            </div>
        </AppLayout>
    );
}
