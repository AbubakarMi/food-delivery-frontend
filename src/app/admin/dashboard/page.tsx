
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, ShoppingBag, DollarSign, ArrowUp } from 'lucide-react';

const summaryData = [
  { title: "New Users", value: "150", change: "+15%", icon: Users, color: "text-green-500" },
  { title: "Active Orders", value: "89", change: "-2%", icon: ShoppingBag, color: "text-red-500" },
  { title: "Total Revenue", value: "₦12,480,000", change: "+20%", icon: DollarSign, color: "text-green-500" },
];

const revenueData = [
  { name: 'Jan', revenue: 4000000 },
  { name: 'Feb', revenue: 3000000 },
  { name: 'Mar', revenue: 5000000 },
  { name: 'Apr', revenue: 4500000 },
  { name: 'May', revenue: 6000000 },
  { name: 'Jun', revenue: 8000000 },
];

const userGrowthData = [
    { name: 'Jan', users: 200 },
    { name: 'Feb', users: 300 },
    { name: 'Mar', users: 450 },
    { name: 'Apr', users: 500 },
    { name: 'May', users: 700 },
    { name: 'Jun', users: 900 },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8 text-foreground">
      <div>
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">High-level platform analytics.</p>
      </div>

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
                {item.change} this month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle as="h2">Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: number) => `₦${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle as="h2">User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="users" stroke="hsl(var(--primary))" activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
