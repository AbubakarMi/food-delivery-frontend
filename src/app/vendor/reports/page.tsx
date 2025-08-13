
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
                logging: false,
                useCORS: true,
                backgroundColor: '#ffffff'
             });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'px', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const ratio = canvasWidth / canvasHeight;

            let finalWidth = pdfWidth - 40; // with padding
            let finalHeight = finalWidth / ratio;
            
            if (finalHeight > pdfHeight - 40) {
              finalHeight = pdfHeight - 40;
              finalWidth = finalHeight * ratio;
            }

            const x = (pdfWidth - finalWidth) / 2;
            const y = (pdfHeight - finalHeight) / 2;


            pdf.addImage(imgData, 'PNG', x, y, finalWidth, finalHeight);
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
                        <div ref={pdfRef} className="w-[595px] h-[842px] mx-auto bg-white text-gray-900 font-sans p-10 flex flex-col shadow-2xl">
                            {/* PDF Header */}
                            <header className="flex justify-between items-center pb-6 border-b-2 border-gray-100">
                                <div>
                                    <h1 className="text-3xl font-bold text-primary">Pizza Palace</h1>
                                    <p className="text-sm text-gray-500">Sales Report</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-lg text-gray-700">{reportData.period}</p>
                                </div>
                            </header>

                            {/* PDF Body */}
                            <main className="flex-grow pt-8 space-y-12">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Sales Summary</h2>
                                    <div className="grid grid-cols-3 gap-6 text-center">
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="text-gray-500 text-sm font-medium">Total Revenue</p>
                                            <p className="font-bold text-2xl text-green-600 mt-1">${reportData.totalRevenue.toFixed(2)}</p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="text-gray-500 text-sm font-medium">Total Orders</p>
                                            <p className="font-bold text-2xl text-blue-600 mt-1">{reportData.totalOrders}</p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="text-gray-500 text-sm font-medium">Avg. Order Value</p>
                                            <p className="font-bold text-2xl text-yellow-600 mt-1">${reportData.averageOrderValue.toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Best-Selling Items</h2>
                                    <div className="border border-gray-200 rounded-lg">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="bg-gray-50 border-b border-gray-200">
                                                    <th className="p-3 font-semibold text-sm">Item</th>
                                                    <th className="p-3 font-semibold text-sm text-right">Quantity Sold</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {reportData.bestSellingItems.map((item, index) => (
                                                   <tr key={item.name} className={`border-b border-gray-100 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                                                       <td className="p-3 font-medium text-gray-700">{item.name}</td>
                                                       <td className="p-3 font-mono text-gray-700 font-semibold text-right">{item.quantity}</td>
                                                   </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div>
                                    <p className="font-semibold text-sm text-gray-600">Vendor Address:</p>
                                    <p className="text-gray-500 text-sm">No 20 emirs palace road</p>
                                </div>
                            </main>

                            {/* PDF Footer */}
                            <footer className="w-full text-center text-gray-400 text-xs pt-6 mt-auto border-t border-gray-100">
                                <p>Powered by <span className="font-bold text-primary">Devflux</span></p>
                            </footer>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
