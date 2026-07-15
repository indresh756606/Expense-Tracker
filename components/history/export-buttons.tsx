"use client";

import { Download, FileText } from "lucide-react";
import { Expense } from "@/app/actions/expense";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Papa from "papaparse";

export function ExportButtons({ expenses }: { expenses: Expense[] }) {

  const exportToPDF = () => {
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(16);
    doc.text("Expense History Report", 14, 22);
    
    // Add generated date
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 30);

    const tableColumn = ["Date", "Category", "Merchant", "Description", "Payment Method", "Amount"];
    const tableRows = expenses.map(exp => [
      exp.date,
      exp.category,
      exp.merchant || 'N/A',
      exp.description || 'N/A',
      exp.paymentMethod,
      exp.amount
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 40,
    });

    const total = expenses.reduce((acc, exp) => acc + (parseFloat(exp.amount.replace(/[^0-9.-]+/g, "")) || 0), 0);
    
    const finalY = (doc as any).lastAutoTable.finalY || 40;
    doc.text(`Total Expenses: ₹${total.toLocaleString('en-IN')}`, 14, finalY + 10);

    doc.save(`expenses_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const exportToCSV = () => {
    const data = expenses.map(exp => ({
      Date: exp.date,
      Category: exp.category,
      Merchant: exp.merchant,
      Description: exp.description,
      "Payment Method": exp.paymentMethod,
      Amount: exp.amount
    }));

    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `expenses_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex gap-3">
      <button 
        onClick={exportToPDF}
        className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-sm font-semibold transition-colors"
      >
        <Download className="w-4 h-4" />
        Export PDF
      </button>
      <button 
        onClick={exportToCSV}
        className="flex items-center gap-2 px-5 py-2.5 bg-[#0033cc] text-white hover:bg-blue-800 rounded-lg text-sm font-semibold transition-colors"
      >
        <FileText className="w-4 h-4" />
        CSV Report
      </button>
    </div>
  );
}
