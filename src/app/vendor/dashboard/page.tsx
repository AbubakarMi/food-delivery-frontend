
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip, Cell } from 'recharts';
import { DollarSign, ShoppingBag, Star, ArrowUp } from 'lucide-react';
import { ChartTooltip, ChartTooltipContent, ChartContainer } from '@/components/ui/chart';

const summaryData = [
  { title: "Today's Revenue", value: "₦85,250", change: "+11%", icon: DollarSign, color: "text-green-500" },
  { title: "Today's Orders", value: "64", change: "+5%", icon: ShoppingBag, color: "text-blue-500" },
  { title: "Average Rating", value: "4.8", change: "+0.1", icon: Star, color: "text-yellow-500" },
];

const weeklyRevenueData = [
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
    const [activeIndex, setActiveIndex] = useState(weeklyRevenueData.length -1); // Default to last day
    const activeDay = weeklyRevenueData[activeIndex];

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
            <CardDescription>
                Select a day to view details. Currently showing <span className="font-bold text-primary">{activeDay.name}</span>.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2 flex flex-col gap-4">
             <div className="text-3xl font-bold text-primary">
                {new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(activeDay.revenue)}
            </div>
            <ChartContainer
                config={{
                    revenue: {
                        label: "Revenue",
                        color: "hsl(var(--muted))",
                        active: "hsl(var(--primary))",
                    },
                }}
                className="h-[150px] w-full"
                >
                <BarChart 
                    accessibilityLayer
                    data={weeklyRevenueData}
                    margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                    onMouseMove={(state) => {
                        if (state.isTooltipActive && state.activeTooltipIndex !== undefined) {
                            setActiveIndex(state.activeTooltipIndex);
                        }
                    }}
                >
                    <XAxis
                        dataKey="name"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <Tooltip
                        cursor={{ fill: 'hsl(var(--background))' }}
                        content={
                           <ChartTooltipContent
                                hideLabel
                                hideIndicator
                                formatter={(value, name, item) => (
                                    <div className="flex flex-col items-start gap-1">
                                        <span className="font-bold text-lg text-primary">{item.payload.name}</span>
                                        <span className="text-sm text-muted-foreground">
                                            {new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(value as number)}
                                        </span>
                                    </div>
                                )}
                            />
                        }
                    />
                    <Bar
                        dataKey="revenue"
                        radius={8}
                        onClick={(data, index) => setActiveIndex(index)}
                    >
                         {weeklyRevenueData.map((_, index) => (
                            <Cell 
                                key={`cell-${index}`} 
                                fill={index === activeIndex ? 'var(--color-active)' : 'var(--color-revenue)'}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle as="h2">Recent Orders</CardTitle>
            <CardDescription>A list of your most recent orders.</CardDescription>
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
                    <TableCell className="text-right font-mono">₦{order.total.toFixed(2)}</TableCell>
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
