import { SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    Bell,
    Calendar,
    ChevronLeft,
    FileText,
    Home,
    LogOut,
    Menu,
    UserPlus,
    Users,
} from 'lucide-react';
import { ReactNode, useState } from 'react';

interface Props {
    children: ReactNode;
    title?: string;
}

export default function AdminLayout({ children, title }: Props) {
    const { auth } = usePage<SharedData>().props;
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const navigation = [
        { name: 'Dashboard', href: '/admin', icon: Home, current: false },
        {
            name: 'Doctors',
            href: '/admin/doctors',
            icon: UserPlus,
            current: false,
        },
        {
            name: 'Patients',
            href: '/admin/patients',
            icon: Users,
            current: false,
        },
        {
            name: 'Schedules',
            href: '/admin/schedules',
            icon: Calendar,
            current: false,
        },
        {
            name: 'Consultations',
            href: '/admin/consultations',
            icon: FileText,
            current: false,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Head title={title} />

            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                } lg:translate-x-0`}
            >
                <div className="flex h-16 items-center justify-between bg-blue-600 px-4">
                    <div className="flex items-center">
                        <h1 className="text-xl font-semibold text-white">
                            CRM Admin
                        </h1>
                    </div>
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="text-white hover:text-gray-300 lg:hidden"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                </div>

                <nav className="mt-5 px-2">
                    <div className="space-y-1">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="group flex items-center rounded-md px-2 py-2 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                >
                                    <Icon
                                        className="mr-4 h-6 w-6 text-gray-400 group-hover:text-gray-500"
                                        aria-hidden="true"
                                    />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>
                </nav>
            </div>

            {/* Main content */}
            <div
                className={`transition-all duration-300 ease-in-out ${
                    sidebarOpen ? 'lg:pl-64' : 'lg:pl-0'
                }`}
            >
                {/* Top bar */}
                <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
                    <button
                        type="button"
                        className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        <Menu className="h-6 w-6" aria-hidden="true" />
                    </button>

                    <div
                        className="h-6 w-px bg-gray-200 lg:hidden"
                        aria-hidden="true"
                    />

                    <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                        <div className="relative flex flex-1">
                            {/* Breadcrumb or title can go here */}
                        </div>
                        <div className="flex items-center gap-x-4 lg:gap-x-6">
                            <button
                                type="button"
                                className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500"
                            >
                                <Bell className="h-6 w-6" aria-hidden="true" />
                            </button>

                            {/* Profile dropdown */}
                            <div className="relative">
                                <div className="flex items-center space-x-3">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
                                            <span className="text-sm font-medium text-gray-700">
                                                {auth.user.name
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium text-gray-900">
                                            {auth.user.name}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {auth.user.email}
                                        </p>
                                    </div>
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        className="flex-shrink-0 text-gray-400 hover:text-gray-500"
                                    >
                                        <LogOut className="h-5 w-5" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page content */}
                <main className="py-10">
                    <div className="px-4 sm:px-6 lg:px-8">{children}</div>
                </main>
            </div>
        </div>
    );
}
