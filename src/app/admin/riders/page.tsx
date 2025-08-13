
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, View, Trash2, Edit, PlusCircle, User, Mail, Phone, Bike } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const initialRiders = [
  { id: 'rider001', name: 'Suleiman Abubakar', email: 'sule.abubakar@example.com', phone: '080-1234-5678', vehicle: 'Bajaj Boxer - KN 123 AB', status: true, joinDate: '2023-03-10' },
  { id: 'rider002', name: 'Zainab Idris', email: 'zainab.idris@example.com', phone: '090-2345-6789', vehicle: 'TVS Star - KD 456 CD', status: false, joinDate: '2023-05-12' },
  { id: 'rider003', name: 'Garba Mohammed', email: 'garba.mohammed@example.com', phone: '070-3456-7890', vehicle: 'Daylong Star - BA 789 EF', status: true, joinDate: '2023-07-21' },
];

export default function AdminRidersPage() {
    const [riders, setRiders] = useState(initialRiders);
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [editingRider, setEditingRider] = useState<typeof initialRiders[0] | null>(null);
    const { toast } = useToast();

    const handleEdit = (rider: typeof initialRiders[0]) => {
        setEditingRider(rider);
        setDialogOpen(true);
    };

    const handleAddNew = () => {
        setEditingRider(null);
        setDialogOpen(true);
    };

    const handleDialogClose = () => {
        setDialogOpen(false);
        setEditingRider(null);
    };

    const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newRiderData = {
            id: editingRider?.id || `rider-${Date.now()}`,
            name: formData.get('name') as string,
            email: formData.get('email') as string,
            phone: formData.get('phone') as string,
            vehicle: formData.get('vehicle') as string,
            status: editingRider?.status || true,
            joinDate: editingRider?.joinDate || new Date().toISOString().split('T')[0],
        };

        if (editingRider) {
            setRiders(riders.map(r => r.id === editingRider.id ? newRiderData : r));
            toast({ title: 'Rider Updated', description: `${newRiderData.name} has been updated.` });
        } else {
            setRiders([...riders, newRiderData]);
            toast({ title: 'Rider Added', description: `${newRiderData.name} has been added.` });
        }
        handleDialogClose();
    };

    const handleDelete = (riderId: string) => {
        setRiders(riders.filter(r => r.id !== riderId));
        toast({ title: 'Rider Deleted', description: 'The rider has been removed.', variant: 'destructive' });
    };

    return (
        <div className="space-y-8 text-foreground">
            <div>
                <h1 className="text-3xl font-bold font-headline">Rider Management</h1>
                <p className="text-muted-foreground">Manage all riders on the platform.</p>
            </div>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>All Riders</CardTitle>
                        <CardDescription>View, add, edit, or delete riders.</CardDescription>
                    </div>
                     <Button onClick={handleAddNew}>
                      <PlusCircle className="mr-2" />
                      Add New Rider
                    </Button>
                </CardHeader>
                <CardContent>
                     <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <Input placeholder="Search by name or email..." className="flex-grow"/>
                        <Select>
                            <SelectTrigger className="w-full sm:w-[180px]">
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Statuses</SelectItem>
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="inactive">Inactive</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Rider</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Vehicle</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {riders.map((rider) => (
                                <TableRow key={rider.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={`https://placehold.co/40x40`} data-ai-hint="rider avatar" />
                                                <AvatarFallback>{rider.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{rider.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                          <span className="text-sm">{rider.email}</span>
                                          <span className="text-xs text-muted-foreground">{rider.phone}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                      <span className="flex items-center gap-2 text-sm"><Bike className="w-4 h-4 text-muted-foreground"/> {rider.vehicle}</span>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Switch checked={rider.status} />
                                            <span className={rider.status ? 'text-green-500' : 'text-red-500'}>{rider.status ? 'Active' : 'Inactive'}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => handleEdit(rider)}><Edit className="mr-2 h-4 w-4" />Edit Details</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(rider.id)}><Trash2 className="mr-2 h-4 w-4" />Delete Rider</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
                <DialogContent className="sm:max-w-[480px]">
                    <DialogHeader>
                        <DialogTitle>{editingRider ? 'Edit' : 'Add New'} Rider</DialogTitle>
                        <DialogDescription>
                            {editingRider ? 'Update the details for this rider.' : 'Fill in the details to add a new rider.'}
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSave}>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className="text-right">Name</Label>
                                <Input id="name" name="name" defaultValue={editingRider?.name || ''} className="col-span-3" required />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="email" className="text-right">Email</Label>
                                <Input id="email" name="email" type="email" defaultValue={editingRider?.email || ''} className="col-span-3" required />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="phone" className="text-right">Phone</Label>
                                <Input id="phone" name="phone" type="tel" defaultValue={editingRider?.phone || ''} className="col-span-3" required />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="vehicle" className="text-right">Vehicle</Label>
                                <Input id="vehicle" name="vehicle" placeholder="e.g. Bajaj Boxer - KN 123 AB" defaultValue={editingRider?.vehicle || ''} className="col-span-3" required />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={handleDialogClose}>Cancel</Button>
                            <Button type="submit">Save Changes</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
