
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, Edit, Trash2, Star, Clock } from 'lucide-react';
import Image from 'next/image';
import type { Restaurant } from '@/lib/types';
import { getAllRestaurants } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export default function AdminRestaurantsPage() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>(getAllRestaurants());
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [editingRestaurant, setEditingRestaurant] = useState<Restaurant | null>(null);
    const { toast } = useToast();

    const handleEdit = (restaurant: Restaurant) => {
        setEditingRestaurant(restaurant);
        setDialogOpen(true);
    };

    const handleAddNew = () => {
        setEditingRestaurant(null);
        setDialogOpen(true);
    };

    const handleDialogClose = () => {
        setDialogOpen(false);
        setEditingRestaurant(null);
    };

    const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const newRestaurantData = {
            id: editingRestaurant?.id || `res-${Date.now()}`,
            name: formData.get('name') as string,
            rating: parseFloat(formData.get('rating') as string),
            deliveryTime: formData.get('deliveryTime') as string,
            cuisine: (formData.get('cuisine') as string).split(',').map(c => c.trim()),
            imageUrl: editingRestaurant?.imageUrl || 'https://placehold.co/600x400',
            dataAiHint: (formData.get('name') as string).toLowerCase(),
            menu: editingRestaurant?.menu || [],
            reviews: editingRestaurant?.reviews || [],
        };

        if (editingRestaurant) {
            setRestaurants(restaurants.map(r => r.id === editingRestaurant.id ? newRestaurantData : r));
            toast({ title: 'Restaurant Updated', description: `${newRestaurantData.name} has been updated.` });
        } else {
            setRestaurants([...restaurants, newRestaurantData]);
            toast({ title: 'Restaurant Added', description: `${newRestaurantData.name} has been added.` });
        }

        handleDialogClose();
    };

    const handleDelete = (restaurantId: string) => {
        setRestaurants(restaurants.filter(r => r.id !== restaurantId));
        toast({ title: 'Restaurant Deleted', description: 'The restaurant has been removed.', variant: 'destructive' });
    };

    return (
        <div className="space-y-8 text-foreground">
            <div>
                <h1 className="text-3xl font-bold font-headline">Restaurant Management</h1>
                <p className="text-muted-foreground">Manage all restaurants on the platform.</p>
            </div>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>All Restaurants</CardTitle>
                        <CardDescription>View, add, edit, or delete restaurants.</CardDescription>
                    </div>
                    <Button onClick={handleAddNew}>
                      <PlusCircle className="mr-2" />
                      Add New Restaurant
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Cuisine</TableHead>
                                <TableHead>Rating</TableHead>
                                <TableHead>Delivery Time</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {restaurants.map((restaurant) => (
                                <TableRow key={restaurant.id}>
                                    <TableCell className="font-medium">{restaurant.name}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            {restaurant.cuisine.map(c => <Badge key={c} variant="secondary">{c}</Badge>)}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <span className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-400 fill-current"/>{restaurant.rating.toFixed(1)}</span>
                                    </TableCell>
                                    <TableCell>
                                        <span className="flex items-center gap-1"><Clock className="w-4 h-4"/>{restaurant.deliveryTime}</span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(restaurant)}>
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(restaurant.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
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
                        <DialogTitle>{editingRestaurant ? 'Edit' : 'Add New'} Restaurant</DialogTitle>
                        <DialogDescription>
                            {editingRestaurant ? 'Update the details for this restaurant.' : 'Fill in the details to add a new restaurant.'}
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSave}>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className="text-right">Name</Label>
                                <Input id="name" name="name" defaultValue={editingRestaurant?.name || ''} className="col-span-3" required />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="cuisine" className="text-right">Cuisine</Label>
                                <Input id="cuisine" name="cuisine" placeholder="e.g. Italian, Pizza" defaultValue={editingRestaurant?.cuisine.join(', ') || ''} className="col-span-3" required />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="rating" className="text-right">Rating</Label>
                                <Input id="rating" name="rating" type="number" step="0.1" max="5" min="0" defaultValue={editingRestaurant?.rating || ''} className="col-span-3" required />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="deliveryTime" className="text-right">Delivery Time</Label>
                                <Input id="deliveryTime" name="deliveryTime" placeholder="e.g. 25-35 min" defaultValue={editingRestaurant?.deliveryTime || ''} className="col-span-3" required />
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
