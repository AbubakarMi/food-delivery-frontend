
'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { PanelLeft, ChefHat } from 'lucide-react';
import Link from 'next/link';

interface MobileHeaderProps {
    title: string;
    href: string;
}

export default function MobileHeader({ title, href }: MobileHeaderProps) {
    return (
        <header className="flex items-center justify-between md:hidden mb-4 border-b pb-4">
            <Link href={href} className="flex items-center gap-2 font-bold text-xl text-primary font-headline">
                <ChefHat />
                {title}
            </Link>
            <SidebarTrigger>
                <PanelLeft/>
            </SidebarTrigger>
        </header>
    );
}
