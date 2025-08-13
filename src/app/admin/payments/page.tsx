
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, FileText, RefreshCw } from 'lucide-react';

const initialPayments = [
  { id: 'PAY-2024-001', customer: 'Adamu Bello', restaurant: 'Gidan Abinci Mai Dadi', amount: 12500, status: 'Success', date: '2023-10-28' },
  { id: 'PAY-2024-002', customer: 'Fatima Garba', restaurant: 'Dandalin Kayan Ganye', amount: 8500, status: 'Success', date: '2023-10-27' },
  { id: 'PAY-2024-003', customer: 'Musa Ibrahim', restaurant: 'Sarki Shawarma', amount: 7500, status: 'Failed', date: '2023-10-26' },
  { id: 'PAY-2024-004', customer: 'Aisha Lawal', restaurant: 'Gidan Sushi', amount: 22000, status: 'Pending', date: '2023-10-25' },
  { id: 'PAY-2024-005', customer: 'Bello Sani', restaurant: 'Gidan Abinci Mai Dadi', amount: 15000, status: 'Success', date: '2023-10-24' },
];

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Success': return <Badge className="bg-green-500 hover:bg-green-600">Success</Badge>;
        case 'Pending': return <Badge className="bg-yellow-500 hover:bg-yellow-600">Pending</Badge>;
        case 'Failed': return <Badge variant="destructive">Failed</Badge>;
        default: return <Badge>{status}</Badge>;
    }
}

export default function AdminPaymentsPage() {
    const [payments, setPayments] = useState(initialPayments);

    return (
        <div className="space-y-8 text-foreground">
            <div>
                <h1 className="text-3xl font-bold font-headline">Payment Management</h1>
                <p className="text-muted-foreground">Monitor and manage all platform payments.</p>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>All Transactions</CardTitle>
                    <CardDescription>View and manage all payments processed on the platform.</CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <Input placeholder="Search by customer, restaurant or ID..." className="flex-grow"/>
                        <Select>
                            <SelectTrigger className="w-full sm:w-[180px]">
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Statuses</SelectItem>
                                <SelectItem value="success">Success</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="failed">Failed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Transaction ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Restaurant</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {payments.map((payment) => (
                                <TableRow key={payment.id}>
                                    <TableCell className="font-mono">{payment.id}</TableCell>
                                    <TableCell className="font-medium">{payment.customer}</TableCell>
                                    <TableCell>{payment.restaurant}</TableCell>
                                    <TableCell>{payment.date}</TableCell>
                                    <TableCell>{getStatusBadge(payment.status)}</TableCell>
                                    <TableCell className="text-right font-mono">₦{payment.amount.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem><FileText className="mr-2 h-4 w-4" />View Details</DropdownMenuItem>
                                                <DropdownMenuItem><RefreshCw className="mr-2 h-4 w-4" />Issue Refund</DropdownMenuItem>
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
