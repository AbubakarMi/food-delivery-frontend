
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle, Edit, Trash2, Wand2, Loader2 } from 'lucide-react';
import Image from 'next/image';
import type { Meal } from '@/lib/types';
import { getRestaurantById } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { generateMealImage } from '@/ai/flows/generate-meal-image';

const initialMenu = getRestaurantById('1')?.menu || [];
const categories = ['Main Dish', 'Side Dish', 'Swallow', 'Soup', 'Drinks'];

export default function MenuManagementPage() {
  const [menuItems, setMenuItems] = useState<Meal[]>(initialMenu);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Meal | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<Meal | null>(null);
  const { toast } = useToast();

  // State for AI image generation
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [mealNameForGen, setMealNameForGen] = useState('');


  const handleEdit = (item: Meal) => {
    setEditingItem(item);
    setDialogOpen(true);
    setGeneratedImageUrl(item.imageUrl);
    setMealNameForGen(item.name);
  };
  
  const handleAddNew = () => {
    setEditingItem(null);
    setDialogOpen(true);
  };
  
  const handleDialogClose = () => {
    setDialogOpen(false);
    setEditingItem(null);
    setGeneratedImageUrl(null);
    setIsGeneratingImage(false);
    setMealNameForGen('');
  };
  
  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newMealData = {
        id: editingItem?.id || `meal-${Date.now()}`,
        name: formData.get('name') as string,
        description: formData.get('description') as string,
        price: parseFloat(formData.get('price') as string),
        imageUrl: generatedImageUrl || editingItem?.imageUrl || 'https://placehold.co/300x200',
        dataAiHint: (formData.get('name') as string).toLowerCase(),
    };

    if (editingItem) {
        setMenuItems(menuItems.map(item => item.id === editingItem.id ? newMealData : item));
        toast({ title: "Menu Item Updated", description: `${newMealData.name} has been successfully updated.` });
    } else {
        setMenuItems([...menuItems, newMealData]);
        toast({ title: "Menu Item Added", description: `${newMealData.name} has been successfully added.` });
    }

    handleDialogClose();
  };

  const handleGenerateImage = async () => {
    if (!mealNameForGen) {
        toast({ title: "Meal name is required", description: "Please enter a name for the meal before generating an image.", variant: "destructive" });
        return;
    }
    setIsGeneratingImage(true);
    setGeneratedImageUrl(null);
    try {
        const imageUrl = await generateMealImage(mealNameForGen);
        setGeneratedImageUrl(imageUrl);
        toast({ title: "Image Generated!", description: "A new image has been created for your meal." });
    } catch (error) {
        console.error("Image generation failed:", error);
        toast({ title: "Image Generation Failed", description: "Could not generate an image. Please try again.", variant: "destructive" });
    } finally {
        setIsGeneratingImage(false);
    }
  };

  const openDeleteDialog = (item: Meal) => {
    setItemToDelete(item);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
        setMenuItems(menuItems.filter(item => item.id !== itemToDelete.id));
        toast({
            title: 'Item Deleted',
            description: `${itemToDelete.name} has been removed from the menu.`,
            variant: 'destructive',
        });
        setItemToDelete(null);
        setIsDeleteDialogOpen(false);
    }
  };

  return (
    <>
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Menu Management</h1>
        <p className="text-muted-foreground">Add, edit, and manage your restaurant's menu items.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle as="h2">Your Menu</CardTitle>
                <CardDescription>A list of all items available at your restaurant.</CardDescription>
            </div>
            <Button onClick={handleAddNew}>
              <PlusCircle className="mr-2" />
              Add New Item
            </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-24">Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="w-28 text-right">Price</TableHead>
                <TableHead className="w-32 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {menuItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Image src={item.imageUrl} alt={item.name} width={64} height={64} className="rounded-md object-cover" data-ai-hint={item.dataAiHint} />
                  </TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="text-muted-foreground max-w-xs truncate">{item.description}</TableCell>
                  <TableCell className="text-right font-mono">₦{item.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => openDeleteDialog(item)}>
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
            <DialogTitle>{editingItem ? 'Edit' : 'Add New'} Menu Item</DialogTitle>
            <DialogDescription>
              {editingItem ? 'Update the details of your menu item.' : 'Fill in the details to add a new item to your menu.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input id="name" name="name" defaultValue={editingItem?.name || ''} className="col-span-3" onChange={(e) => setMealNameForGen(e.target.value)} />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">Description</Label>
                <Textarea id="description" name="description" defaultValue={editingItem?.description || ''} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">Price</Label>
                <Input id="price" name="price" type="number" step="0.01" defaultValue={editingItem?.price || ''} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">Category</Label>
                <Select name="category" defaultValue={editingItem ? 'Main Dish' : undefined}>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        {categories.map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">Image</Label>
                <div className="col-span-3 space-y-2">
                    <Button type="button" variant="outline" size="sm" onClick={handleGenerateImage} disabled={isGeneratingImage}>
                        {isGeneratingImage ? <Loader2 className="mr-2 animate-spin"/> : <Wand2 className="mr-2"/>}
                        Generate with AI
                    </Button>
                     <div className="h-40 w-full rounded-md border border-dashed flex items-center justify-center bg-muted/40">
                        {isGeneratingImage && <Loader2 className="w-8 h-8 animate-spin text-muted-foreground"/>}
                        {!isGeneratingImage && generatedImageUrl && (
                            <Image src={generatedImageUrl} alt="Generated meal" width={160} height={160} className="rounded-md object-cover h-full w-full"/>
                        )}
                        {!isGeneratingImage && !generatedImageUrl && (
                            <p className="text-xs text-muted-foreground">AI image will appear here</p>
                        )}
                    </div>
                </div>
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
    <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the menu item
                    <span className="font-semibold"> {itemToDelete?.name}</span>.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setItemToDelete(null)}>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={confirmDelete}>Delete</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
    </>
  );
}
