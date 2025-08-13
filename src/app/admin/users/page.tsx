
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, View, Trash2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

const users = [
  { id: 'usr001', name: 'Adamu Bello', email: 'adamu@example.com', role: 'Customer', joinDate: '2023-01-15', status: true },
  { id: 'usr002', name: 'Gidan Abinci Mai Dadi', email: 'vendor@gidanabinci.com', role: 'Restaurant', joinDate: '2023-02-20', status: true },
  { id: 'usr003', name: 'Suleiman Abubakar', email: 'rider@example.com', role: 'Rider', joinDate: '2023-03-10', status: false },
  { id: 'usr004', name: 'Fatima Garba', email: 'fatima@example.com', role: 'Customer', joinDate: '2023-04-05', status: true },
];

const getRoleBadge = (role: string) => {
    switch (role) {
        case 'Customer': return <Badge variant="secondary">Customer</Badge>;
        case 'Restaurant': return <Badge variant="default">Restaurant</Badge>;
        case 'Rider': return <Badge variant="outline">Rider</Badge>;
        default: return <Badge>{role}</Badge>;
    }
}


export default function AdminUserManagementPage() {
  return (
    <div className="space-y-8 text-foreground">
      <div>
        <h1 className="text-3xl font-bold font-headline">User Management</h1>
        <p className="text-muted-foreground">Manage all users on the platform.</p>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>All Users</CardTitle>
            <CardDescription>Filter and manage users.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Input placeholder="Search by name or email..." className="flex-grow"/>
                <Select>
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Filter by role" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        <SelectItem value="customer">Customer</SelectItem>
                        <SelectItem value="restaurant">Restaurant</SelectItem>
                        <SelectItem value="rider">Rider</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{getRoleBadge(user.role)}</TableCell>
                  <TableCell>{user.joinDate}</TableCell>
                  <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch checked={user.status} />
                        <span className={user.status ? 'text-green-500' : 'text-red-500'}>{user.status ? 'Active' : 'Inactive'}</span>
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
                        <DropdownMenuItem><View className="mr-2 h-4 w-4" />View Details</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-4 w-4" />Delete Account</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
