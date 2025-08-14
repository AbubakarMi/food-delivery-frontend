
'use client';

import { useRef, useState, useEffect } from 'react';
import type { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, BarChart2, DollarSign, ShoppingBag, Star, ChefHat } from 'lucide-react';

const reportData = {
    totalRevenue: 8540500.50,
    totalOrders: 482,
    averageOrderValue: 17718.88,
    bestSellingItems: [
        { name: "Jollof Rice & Chicken", quantity: 250 },
        { name: "Beef Suya", quantity: 180 },
        { name: "Egusi Soup & Pounded Yam", quantity: 350 },
    ]
}

export default function VendorReportsPage() {
    const pdfRef = useRef<HTMLDivElement>(null);
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        const date = new Date();
        const month = date.toLocaleString('default', { month: 'long' });
        const year = date.getFullYear();
        setCurrentDate(`${month} ${year}`);
    }, []);


    const handleDownloadPdf = async () => {
        const input = pdfRef.current;
        if (input) {
            const { jsPDF } = await import('jspdf');
            // The key is to make the captured element have a white background
            input.style.backgroundColor = 'white';
            const canvas = await html2canvas(input, { 
                scale: 2,
                logging: false,
                useCORS: true,
             });
            input.style.backgroundColor = ''; // Revert back after capture
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'px', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const ratio = canvasWidth / canvasHeight;

            let finalWidth = pdfWidth;
            let finalHeight = finalWidth / ratio;
            
            pdf.addImage(imgData, 'PNG', 0, 0, finalWidth, finalHeight);
            pdf.save(`sales-report-${currentDate.toLowerCase().replace(' ', '-')}.pdf`);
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
                       <p className="text-3xl font-bold">₦{reportData.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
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
                       <p className="text-3xl font-bold">₦{reportData.averageOrderValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                       <p className="text-sm text-muted-foreground">this month</p>
                    </CardContent>
                </Card>
            </div>

             <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle>Monthly Sales Report</CardTitle>
                            <CardDescription>Preview of your {currentDate} sales report.</CardDescription>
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
                        <div className="w-[595px] h-[842px] mx-auto bg-card text-card-foreground shadow-2xl overflow-hidden">
                          <div ref={pdfRef} className="w-full h-full p-10 flex flex-col bg-white text-black font-sans">
                              {/* PDF Header */}
                              <header className="flex justify-between items-center pb-6 border-b-2 border-gray-100">
                                  <div className="flex items-center gap-4">
                                      <div className="bg-primary text-primary-foreground p-3 rounded-md">
                                        <ChefHat className="w-8 h-8"/>
                                      </div>
                                      <div>
                                        <h1 className="text-3xl font-bold text-primary">Vendor Sales Report</h1>
                                        <p className="text-sm text-gray-500">Jollof & Co.</p>
                                      </div>
                                  </div>
                                  <div className="text-right">
                                      <p className="font-semibold text-lg">{currentDate}</p>
                                      <p className="text-sm text-gray-500">Report Generated</p>
                                  </div>
                              </header>

                              {/* PDF Body */}
                              <main className="flex-grow pt-8 space-y-10">
                                  <div className="grid grid-cols-3 gap-6">
                                      <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                                          <p className="text-gray-500 text-sm font-medium">Total Revenue</p>
                                          <p className="font-bold text-2xl text-green-600 mt-1">₦{reportData.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                                      </div>
                                      <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                                          <p className="text-gray-500 text-sm font-medium">Total Orders</p>
                                          <p className="font-bold text-2xl text-blue-600 mt-1">{reportData.totalOrders}</p>
                                      </div>
                                      <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                                          <p className="text-gray-500 text-sm font-medium">Avg. Order Value</p>
                                          <p className="font-bold text-2xl text-yellow-600 mt-1">₦{reportData.averageOrderValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                                      </div>
                                  </div>

                                  <div>
                                      <h2 className="text-xl font-semibold mb-3 text-gray-800">Best-Selling Items</h2>
                                      <div className="border rounded-lg border-gray-100 overflow-hidden">
                                          <table className="w-full text-left">
                                              <thead className="bg-slate-50 border-b border-gray-100">
                                                  <tr>
                                                      <th className="p-3 font-semibold text-sm text-gray-600">Item</th>
                                                      <th className="p-3 font-semibold text-sm text-gray-600 text-right">Quantity Sold</th>
                                                  </tr>
                                              </thead>
                                              <tbody>
                                                  {reportData.bestSellingItems.map((item) => (
                                                    <tr key={item.name} className="border-b border-gray-100 last:border-0">
                                                        <td className="p-3 font-medium text-gray-700">{item.name}</td>
                                                        <td className="p-3 font-mono font-semibold text-gray-700 text-right">{item.quantity}</td>
                                                    </tr>
                                                  ))}
                                              </tbody>
                                          </table>
                                      </div>
                                  </div>

                                  <div>
                                      <h3 className="text-base font-semibold text-gray-800">Vendor Information</h3>
                                      <p className="text-gray-500 text-sm">No 20 emirs palace road</p>
                                  </div>
                              </main>

                              {/* PDF Footer */}
                              <footer className="w-full text-center text-gray-400 text-xs pt-6 mt-auto border-t border-gray-100">
                                  <p>Powered by <span className="font-bold text-primary">Nubenta Technology</span></p>
                              </footer>
                          </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
