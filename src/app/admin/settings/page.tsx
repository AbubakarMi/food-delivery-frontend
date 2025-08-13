
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

export default function AdminSettingsPage() {
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: "Settings Saved",
            description: "Your changes have been saved successfully.",
        });
    };

    return (
        <div className="space-y-8 text-foreground">
            <div>
                <h1 className="text-3xl font-bold font-headline">Admin Settings</h1>
                <p className="text-muted-foreground">Configure platform-wide settings.</p>
            </div>
             <form onSubmit={handleSubmit} className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>General Settings</CardTitle>
                        <CardDescription>Manage general application settings.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="appName">Application Name</Label>
                            <Input id="appName" defaultValue="Foodie Go" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="deliveryFee">Default Delivery Fee ($)</Label>
                            <Input id="deliveryFee" type="number" defaultValue="2.50" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="commissionRate">Restaurant Commission Rate (%)</Label>
                            <Input id="commissionRate" type="number" defaultValue="15" />
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Notification Settings</CardTitle>
                        <CardDescription>Manage how admins are notified.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                       <div className="flex items-center justify-between">
                            <Label htmlFor="new-user-notif">New User Registrations</Label>
                            <Switch id="new-user-notif" defaultChecked/>
                       </div>
                       <div className="flex items-center justify-between">
                            <Label htmlFor="high-value-order-notif">High-Value Order Alerts</Label>
                            <Switch id="high-value-order-notif" />
                       </div>
                        <div className="space-y-2">
                            <Label htmlFor="alert-email">Admin Alert Email</Label>
                            <Input id="alert-email" type="email" defaultValue="admin-alerts@foodie-go.com" />
                        </div>
                    </CardContent>
                </Card>

                 <div>
                    <Button type="submit">Save All Settings</Button>
                </div>
            </form>
        </div>
    );
}
