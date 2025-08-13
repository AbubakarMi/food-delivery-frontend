
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdminPaymentsPage() {
    return (
        <div className="space-y-8 text-foreground">
            <div>
                <h1 className="text-3xl font-bold font-headline">Payment Management</h1>
                <p className="text-muted-foreground">Monitor and manage all platform payments.</p>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>This page is under construction. You'll soon be able to manage all payments from here.</p>
                </CardContent>
            </Card>
        </div>
    );
}
