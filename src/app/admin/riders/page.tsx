
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdminRidersPage() {
    return (
        <div className="space-y-8 text-foreground">
            <div>
                <h1 className="text-3xl font-bold font-headline">Rider Management</h1>
                <p className="text-muted-foreground">Manage all riders on the platform.</p>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>This page is under construction. You'll soon be able to manage all riders from here.</p>
                </CardContent>
            </Card>
        </div>
    );
}
