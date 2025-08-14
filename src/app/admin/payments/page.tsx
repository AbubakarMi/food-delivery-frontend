
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, FileText, RefreshCw, CreditCard, User, Utensils, Hash, Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { useNotifications } from '@/hooks/use-notifications';


const initialPayments = [
  { id: 'PAY-2024-001', orderId: 'ORD-2024-001', customer: 'Adamu Bello', restaurant: 'Jollof & Co.', amount: 12500, status: 'Success', date: '2023-10-28', paymentMethod: 'Card (Visa **** 4242)' },
  { id: 'PAY-2024-002', orderId: 'ORD-2024-002', customer: 'Fatima Garba', restaurant: 'The Suya Spot', amount: 8500, status: 'Success', date: '2023-10-27', paymentMethod: 'Card (Mastercard **** 5555)' },
  { id: 'PAY-2024-003', orderId: 'ORD-2024-003', customer: 'Musa Ibrahim', restaurant: 'Mama Put', amount: 7500, status: 'Failed', date: '2023-10-26', paymentMethod: 'Card (Visa **** 1234)' },
  { id: 'PAY-2024-004', orderId: 'ORD-2024-004', customer: 'Aisha Lawal', restaurant: 'Buka Specials', amount: 22000, status: 'Pending', date: '2023-10-25', paymentMethod: 'Wallet' },
  { id: 'PAY-2024-005', orderId: 'ORD-2024-005', customer: 'Bello Sani', restaurant: 'Jollof & Co.', amount: 15000, status: 'Success', date: '2023-10-24', paymentMethod: 'Card (Visa **** 4242)' },
];

type Payment = typeof initialPayments[0];

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'Success': return <Badge className="bg-green-500 hover:bg-green-600">Success</Badge>;
        case 'Pending': return <Badge className="bg-yellow-500 hover:bg-yellow-600">Pending</Badge>;
        case 'Failed': return <Badge variant="destructive">Failed</Badge>;
        case 'Refunded': return <Badge className="bg-orange-500 hover:bg-orange-600">Refunded</Badge>;
        default: return <Badge>{status}</Badge>;
    }
}

export default function AdminPaymentsPage() {
    const [payments, setPayments] = useState(initialPayments);
    const [paymentToRefund, setPaymentToRefund] = useState<Payment | null>(null);
    const [isRefundDialogOpen, setIsRefundDialogOpen] = useState(false);
    const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
    const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
    const { toast } = useToast();
    const { addNotification } = useNotifications();


    const handleOpenRefundDialog = (payment: Payment) => {
        setPaymentToRefund(payment);
        setIsRefundDialogOpen(true);
    };

    const handleConfirmRefund = () => {
        if (!paymentToRefund) return;

        setPayments(payments.map(p => 
            p.id === paymentToRefund.id ? { ...p, status: 'Refunded' } : p
        ));
        
        toast({
            title: 'Refund Processed',
            description: `Payment ${paymentToRefund.id} has been successfully refunded.`,
        });

        // Add a notification for the user
        addNotification({
            title: 'Order Refunded',
            description: `Your refund of ₦${paymentToRefund.amount.toFixed(2)} for order ${paymentToRefund.orderId} has been processed.`,
            href: '/account', // Link to account page where they can see payment history
        });


        setIsRefundDialogOpen(false);
        setPaymentToRefund(null);
    };

    const handleViewDetails = (payment: Payment) => {
        setSelectedPayment(payment);
        setIsDetailsDialogOpen(true);
    };


    return (
        <>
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
                                <SelectItem value="refunded">Refunded</SelectItem>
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
                                                <DropdownMenuItem onClick={() => handleViewDetails(payment)}><FileText className="mr-2 h-4 w-4" />View Details</DropdownMenuItem>
                                                {(payment.status === 'Success' || payment.status === 'Pending') && (
                                                    <DropdownMenuItem onClick={() => handleOpenRefundDialog(payment)}>
                                                        <RefreshCw className="mr-2 h-4 w-4" />Issue Refund
                                                    </DropdownMenuItem>
                                                )}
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

        {/* Refund Dialog */}
        <AlertDialog open={isRefundDialogOpen} onOpenChange={setIsRefundDialogOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure you want to issue a refund?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will refund <span className="font-bold">₦{paymentToRefund?.amount.toFixed(2)}</span> for transaction <span className="font-mono">{paymentToRefund?.id}</span>. This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => setIsRefundDialogOpen(false)}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleConfirmRefund}>Confirm Refund</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>

         {/* View Details Dialog */}
        <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Transaction Details</DialogTitle>
                    <DialogDescription className="font-mono">{selectedPayment?.id}</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Status</span>
                        {selectedPayment && getStatusBadge(selectedPayment.status)}
                    </div>
                    <Separator/>
                    <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground"/>
                        <span className="font-medium">{selectedPayment?.customer}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Utensils className="w-4 h-4 text-muted-foreground"/>
                        <span className="font-medium">{selectedPayment?.restaurant}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-muted-foreground"/>
                        <span className="font-medium">{selectedPayment?.paymentMethod}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground"/>
                        <span className="font-medium">{selectedPayment?.date}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Hash className="w-4 h-4 text-muted-foreground"/>
                        <span className="font-medium">Order ID: {selectedPayment?.orderId}</span>
                    </div>
                    <Separator/>
                    <div className="flex justify-between items-center text-lg font-bold">
                        <span>Total Amount</span>
                        <span className="font-mono">₦{selectedPayment?.amount.toFixed(2)}</span>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
        </>
    );
}

    

    