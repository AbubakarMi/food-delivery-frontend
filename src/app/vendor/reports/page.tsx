
'use client';

import { useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, BarChart2, DollarSign, ShoppingBag, Star } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const reportData = {
    period: "October 2023",
    totalRevenue: 12540.50,
    totalOrders: 482,
    averageOrderValue: 26.02,
    bestSellingItems: [
        { name: "Margherita Pizza", quantity: 250 },
        { name: "Pepperoni Pizza", quantity: 180 },
        { name: "Garlic Bread", quantity: 350 },
    ]
}

export default function VendorReportsPage() {
    const pdfRef = useRef<HTMLDivElement>(null);

    const handleDownloadPdf = () => {
        const input = pdfRef.current;
        if (input) {
            html2canvas(input, { scale: 2 }).then((canvas) => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'px', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();
                const canvasWidth = canvas.width;
                const canvasHeight = canvas.height;
                const ratio = canvasWidth / canvasHeight;
                const width = pdfWidth;
                const height = width / ratio;

                let finalHeight = height;
                if(height > pdfHeight) {
                    finalHeight = pdfHeight;
                }

                pdf.addImage(imgData, 'PNG', 0, 0, width, finalHeight);
                pdf.save(`sales-report-${reportData.period.toLowerCase().replace(' ', '-')}.pdf`);
            });
        }
    };


    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Reports & Analytics</h1>
                <p className="text-muted-foreground">Gain insights into your restaurant's performance.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                       <CardTitle>Total Revenue</CardTitle>
                       <DollarSign className="w-6 h-6 text-green-500"/>
                    </CardHeader>
                    <CardContent>
                       <p className="text-3xl font-bold">${reportData.totalRevenue.toFixed(2)}</p>
                       <p className="text-sm text-muted-foreground">this month</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                       <CardTitle>Total Orders</CardTitle>
                       <ShoppingBag className="w-6 h-6 text-blue-500"/>
                    </CardHeader>
                    <CardContent>
                       <p className="text-3xl font-bold">{reportData.totalOrders}</p>
                       <p className="text-sm text-muted-foreground">this month</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                       <CardTitle>Avg. Order Value</CardTitle>
                       <BarChart2 className="w-6 h-6 text-yellow-500"/>
                    </CardHeader>
                    <CardContent>
                       <p className="text-3xl font-bold">${reportData.averageOrderValue.toFixed(2)}</p>
                       <p className="text-sm text-muted-foreground">this month</p>
                    </CardContent>
                </Card>
            </div>

             <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle>Monthly Sales Report</CardTitle>
                            <CardDescription>Preview of your October 2023 sales report.</CardDescription>
                        </div>
                        <Button onClick={handleDownloadPdf}>
                            <Download className="mr-2"/>
                            Download PDF
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="bg-background p-8 border-2 border-dashed rounded-lg">
                        {/* PDF Preview */}
                        <div ref={pdfRef} className="w-full max-w-2xl mx-auto bg-card text-card-foreground shadow-2xl rounded-lg font-sans">
                            {/* PDF Header */}
                            <div className="bg-primary text-primary-foreground p-6 rounded-t-lg">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h1 className="text-2xl font-bold font-headline">Pizza Palace</h1>
                                        <p className="text-sm">Sales Report - {reportData.period}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold">Foodie Go</p>
                                        <p className="text-xs">No 20 emirs palace road</p>
                                    </div>
                                </div>
                            </div>

                            {/* PDF Body */}
                            <div className="p-6 space-y-6">
                                <h2 className="text-xl font-semibold border-b pb-2">Sales Summary</h2>
                                <div className="grid grid-cols-3 gap-4 text-center">
                                    <div>
                                        <p className="text-muted-foreground text-sm">Total Revenue</p>
                                        <p className="font-bold text-2xl">${reportData.totalRevenue.toFixed(2)}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground text-sm">Total Orders</p>
                                        <p className="font-bold text-2xl">{reportData.totalOrders}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground text-sm">Avg. Order Value</p>
                                        <p className="font-bold text-2xl">${reportData.averageOrderValue.toFixed(2)}</p>
                                    </div>
                                </div>
                                <Separator />

                                <h2 className="text-xl font-semibold border-b pb-2">Best Selling Items</h2>
                                <ul className="space-y-2">
                                    {reportData.bestSellingItems.map(item => (
                                       <li key={item.name} className="flex justify-between items-center bg-muted/50 p-3 rounded-md">
                                           <span className="font-medium">{item.name}</span>
                                           <span className="font-mono bg-background px-2 py-1 rounded-md text-sm">{item.quantity} sold</span>
                                       </li>
                                    ))}
                                </ul>
                            </div>

                            {/* PDF Footer */}
                            <div className="bg-primary/10 text-primary p-4 rounded-b-lg text-center">
                                <p className="text-xs font-semibold">powered by Devflux</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
