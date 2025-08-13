
'use client';

import { useRef } from 'react';
import type { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, BarChart2, DollarSign, ShoppingBag, Star, ChefHat } from 'lucide-react';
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

    const handleDownloadPdf = async () => {
        const input = pdfRef.current;
        if (input) {
            const { jsPDF } = await import('jspdf');
            const canvas = await html2canvas(input, { 
                scale: 2,
                backgroundColor: null, // Use transparent background for canvas
             });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'px', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const ratio = canvasWidth / canvasHeight;
            const width = pdfWidth;
            const height = width / ratio;

            let finalHeight = height;
            if(height > pdf.internal.pageSize.getHeight()) {
                finalHeight = pdf.internal.pageSize.getHeight();
            }

            pdf.addImage(imgData, 'PNG', 0, 0, width, finalHeight);
            pdf.save(`sales-report-${reportData.period.toLowerCase().replace(' ', '-')}.pdf`);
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
                    <div className="bg-muted p-8 border-2 border-dashed rounded-lg">
                        {/* PDF Preview */}
                        <div ref={pdfRef} className="w-full max-w-2xl mx-auto bg-white text-gray-800 shadow-2xl rounded-lg font-sans flex flex-col min-h-[595px]"> {/* A4 paper aspect ratio approx, using min-height */}
                            {/* PDF Header */}
                            <div className="bg-primary p-8 rounded-t-lg flex justify-between items-center">
                                <div>
                                    <h1 className="text-3xl font-bold text-primary-foreground font-headline">Pizza Palace</h1>
                                    <p className="text-sm text-primary-foreground/80">Sales Report</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-primary-foreground text-lg">{reportData.period}</p>
                                </div>
                            </div>

                            {/* PDF Body */}
                            <div className="p-8 space-y-8 flex-grow">
                                <div>
                                    <h2 className="text-xl font-bold text-primary border-b-2 border-primary/20 pb-2 mb-4">Sales Summary</h2>
                                    <div className="grid grid-cols-3 gap-4 text-center">
                                        <div>
                                            <p className="text-gray-500 text-sm">Total Revenue</p>
                                            <p className="font-bold text-3xl text-gray-700">${reportData.totalRevenue.toFixed(2)}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-sm">Total Orders</p>
                                            <p className="font-bold text-3xl text-gray-700">{reportData.totalOrders}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-sm">Avg. Order Value</p>
                                            <p className="font-bold text-3xl text-gray-700">${reportData.averageOrderValue.toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-primary border-b-2 border-primary/20 pb-2 mb-4">Best Selling Items</h2>
                                    <ul className="space-y-3">
                                        {reportData.bestSellingItems.map(item => (
                                           <li key={item.name} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg border border-gray-200">
                                               <span className="font-medium text-gray-800">{item.name}</span>
                                               <span className="font-mono bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">{item.quantity} sold</span>
                                           </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="text-sm text-gray-500 pt-4">
                                    <p className="font-semibold">Vendor Address:</p>
                                    <p>No 20 emirs palace road</p>
                                </div>
                            </div>

                            {/* PDF Footer */}
                            <div className="bg-gray-100 text-gray-500 p-4 rounded-b-lg text-center text-xs mt-auto">
                                <p>Powered by <span className="font-bold text-primary">Devflux</span></p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
