
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Clock } from 'lucide-react';

export default function VendorSettingsPage() {
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: "Settings Saved",
            description: "Your restaurant settings have been updated.",
        });
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Restaurant Settings</h1>
                <p className="text-muted-foreground">Manage your restaurant's details and preferences.</p>
            </div>
             <form onSubmit={handleSubmit} className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Operational Hours</CardTitle>
                        <CardDescription>Set the weekly opening and closing times for your restaurant.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                            <div key={day} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 border rounded-lg">
                                <Label className="font-semibold w-24 mb-2 sm:mb-0">{day}</Label>
                                <div className="flex-grow grid grid-cols-2 gap-4 items-center">
                                    <div className="space-y-1">
                                        <Label htmlFor={`${day}-open`} className="text-xs text-muted-foreground">Open Time</Label>
                                        <Input id={`${day}-open`} type="time" defaultValue="11:00" />
                                    </div>
                                    <div className="space-y-1">
                                        <Label htmlFor={`${day}-close`} className="text-xs text-muted-foreground">Close Time</Label>
                                        <Input id={`${day}-close`} type="time" defaultValue="22:00" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 mt-2 sm:mt-0 sm:ml-4">
                                     <Switch id={`${day}-active`} defaultChecked/>
                                     <Label htmlFor={`${day}-active`} className="text-sm">Open</Label>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Notifications</CardTitle>
                        <CardDescription>Choose how you receive order notifications.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       <div className="flex items-center justify-between">
                            <Label htmlFor="email-notif">Email Notifications for New Orders</Label>
                            <Switch id="email-notif" defaultChecked/>
                       </div>
                       <div className="flex items-center justify-between">
                            <Label htmlFor="sms-notif">SMS Notifications for New Orders</Label>
                            <Switch id="sms-notif" />
                       </div>
                    </CardContent>
                </Card>
                
                 <Card>
                    <CardHeader>
                        <CardTitle>Store Status</CardTitle>
                        <CardDescription>Temporarily close your store if you're too busy.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <div className="flex items-center justify-between">
                            <div>
                               <Label htmlFor="store-closed" className="font-semibold">Store temporarily closed</Label>
                               <p className="text-xs text-muted-foreground">When enabled, customers will not be able to place new orders.</p>
                            </div>
                            <Switch id="store-closed"/>
                       </div>
                    </CardContent>
                </Card>

                 <div>
                    <Button type="submit">Save Changes</Button>
                </div>
            </form>
        </div>
    );
}
