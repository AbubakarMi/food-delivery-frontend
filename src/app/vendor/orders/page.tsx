
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, CheckCircle, XCircle, CookingPot } from 'lucide-react';

const orders = [
  {
    id: 'ORD001',
    customer: 'Adamu Bello',
    items: 'Pizza Margherita x 2, Coke x 2',
    status: 'Pending',
    total: 15000,
  },
  {
    id: 'ORD002',
    customer: 'Fatima Garba',
    items: 'Vegan Burger x 1',
    status: 'Preparing',
    total: 8500,
  },
  {
    id: 'ORD003',
    customer: 'Musa Ibrahim',
    items: 'Chicken Shawarma x 1, Fries x 1',
    status: 'Delivered',
    total: 7500,
  },
  {
    id: 'ORD004',
    customer: 'Aisha Lawal',
    items: 'Sushi Platter x 1',
    status: 'Rejected',
    total: 22000,
  },
];

const getStatusBadge = (status: string) => {
  switch (status.toLowerCase()) {
    case 'pending':
      return <Badge className="bg-purple-500 text-white hover:bg-purple-600">Pending</Badge>;
    case 'preparing':
      return <Badge className="bg-blue-500 text-white hover:bg-blue-600">Preparing</Badge>;
    case 'delivered':
      return <Badge variant="secondary">Delivered</Badge>;
    case 'rejected':
      return <Badge variant="destructive">Rejected</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};

export default function OrdersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Orders</h1>
        <p className="text-muted-foreground">Manage and track incoming customer orders.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Incoming Orders</CardTitle>
          <CardDescription>A list of all recent orders.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="w-16 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell className="max-w-sm truncate">{order.items}</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell className="text-right font-mono">₦{order.total.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Accept
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <CookingPot className="mr-2 h-4 w-4" />
                          Mark as Preparing
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <XCircle className="mr-2 h-4 w-4" />
                           Reject
                        </DropdownMenuItem>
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
