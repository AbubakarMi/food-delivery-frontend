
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
    totalRevenue: 8540500.50,
    totalOrders: 482,
    averageOrderValue: 17718.88,
    bestSellingItems: [
        { name: "Pizza Margherita", quantity: 250 },
        { name: "Pizza mai nama", quantity: 180 },
        { name: "Gurasa da Tafarnuwa", quantity: 350 },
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
                backgroundColor: null // Use transparent background for canvas
             });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'px', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const ratio = canvasWidth / canvasHeight;

            let finalWidth = pdfWidth;
            let finalHeight = finalWidth / ratio;
            
            pdf.addImage(imgData, 'PNG', 0, 0, finalWidth, finalHeight);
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
                        <div className="w-[595px] h-[842px] mx-auto bg-card text-card-foreground shadow-2xl overflow-hidden">
                          <div ref={pdfRef} className="w-full h-full p-10 flex flex-col bg-card text-card-foreground">
                              {/* PDF Header */}
                              <header className="flex justify-between items-start pb-6 border-b-2 border-border">
                                  <div>
                                      <h1 className="text-3xl font-bold text-primary">Gidan Abinci Mai Dadi</h1>
                                      <p className="text-sm text-muted-foreground">Sales Report</p>
                                  </div>
                                  <div className="text-right">
                                      <p className="font-semibold text-lg">{reportData.period}</p>
                                  </div>
                              </header>

                              {/* PDF Body */}
                              <main className="flex-grow pt-8 space-y-12">
                                  <div>
                                      <h2 className="text-xl font-semibold mb-4">Sales Summary</h2>
                                      <div className="grid grid-cols-3 gap-6 text-center">
                                          <div className="bg-background/50 p-4 rounded-lg border">
                                              <p className="text-muted-foreground text-sm font-medium">Total Revenue</p>
                                              <p className="font-bold text-2xl text-green-500 mt-1">₦{reportData.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                                          </div>
                                          <div className="bg-background/50 p-4 rounded-lg border">
                                              <p className="text-muted-foreground text-sm font-medium">Total Orders</p>
                                              <p className="font-bold text-2xl text-blue-500 mt-1">{reportData.totalOrders}</p>
                                          </div>
                                          <div className="bg-background/50 p-4 rounded-lg border">
                                              <p className="text-muted-foreground text-sm font-medium">Avg. Order Value</p>
                                              <p className="font-bold text-2xl text-yellow-500 mt-1">₦{reportData.averageOrderValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                                          </div>
                                      </div>
                                  </div>

                                  <div>
                                      <h2 className="text-xl font-semibold mb-4">Best-Selling Items</h2>
                                      <div className="border rounded-lg overflow-hidden">
                                          <table className="w-full text-left">
                                              <thead>
                                                  <tr className="bg-muted/50 border-b">
                                                      <th className="p-3 font-semibold text-sm">Item</th>
                                                      <th className="p-3 font-semibold text-sm text-right">Quantity Sold</th>
                                                  </tr>
                                              </thead>
                                              <tbody>
                                                  {reportData.bestSellingItems.map((item, index) => (
                                                    <tr key={item.name} className="border-b border-border last:border-0">
                                                        <td className="p-3 font-medium">{item.name}</td>
                                                        <td className="p-3 font-mono font-semibold text-right">{item.quantity}</td>
                                                    </tr>
                                                  ))}
                                              </tbody>
                                          </table>
                                      </div>
                                  </div>

                                  <div>
                                      <p className="font-semibold text-sm">Vendor Address:</p>
                                      <p className="text-muted-foreground text-sm">No 20 emirs palace road</p>
                                  </div>
                              </main>

                              {/* PDF Footer */}
                              <footer className="w-full text-center text-muted-foreground text-xs pt-6 mt-auto border-t">
                                  <p>Powered by <span className="font-bold text-primary">Devflux</span></p>
                              </footer>
                          </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
