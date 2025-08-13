
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DollarSign, ShoppingBag, Star, ArrowUp } from 'lucide-react';

const summaryData = [
  { title: "Today's Revenue", value: "₦85,250", change: "+11%", icon: DollarSign, color: "text-green-500" },
  { title: "Today's Orders", value: "64", change: "+5%", icon: ShoppingBag, color: "text-blue-500" },
  { title: "Average Rating", value: "4.8", change: "+0.1", icon: Star, color: "text-yellow-500" },
];

const weeklyRevenue = [
  { name: 'Mon', revenue: 400000 },
  { name: 'Tue', revenue: 300000 },
  { name: 'Wed', revenue: 500000 },
  { name: 'Thu', revenue: 450000 },
  { name: 'Fri', revenue: 600000 },
  { name: 'Sat', revenue: 800000 },
  { name: 'Sun', revenue: 750000 },
];

const recentOrders = [
  { id: "ORD456", customer: "Adamu Bello", total: 12500, status: "Preparing" },
  { id: "ORD457", customer: "Fatima Garba", total: 8500, status: "Delivered" },
  { id: "ORD458", customer: "Musa Ibrahim", total: 22000, status: "Delivered" },
  { id: "ORD459", customer: "Aisha Lawal", total: 6000, status: "Pending" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground">A quick overview of your restaurant's performance.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {summaryData.map((item) => (
          <Card key={item.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle as="h2" className="text-sm font-medium">{item.title}</CardTitle>
              <item.icon className={`h-5 w-5 ${item.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{item.value}</div>
              <p className="text-xs text-green-500 flex items-center">
                <ArrowUp className="h-3 w-3 mr-1" />
                {item.change} from yesterday
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
        {/* Weekly Revenue Chart */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle as="h2">Weekly Revenue</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyRevenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₦${value / 1000}k`} />
                <Tooltip 
                  cursor={{fill: 'hsl(var(--accent))'}}
                  contentStyle={{
                    background: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                  }}
                  formatter={(value: number) => `₦${value.toLocaleString()}`}
                />
                <Legend iconType="circle" />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle as="h2">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>
                      <Badge variant={
                        order.status === 'Delivered' ? 'secondary' : order.status === 'Preparing' ? 'default' : 'outline'
                      }>{order.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">₦{order.total.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
