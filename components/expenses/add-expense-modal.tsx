"use client";

import { X, UploadCloud, FileUp, Sparkles, Send } from "lucide-react";
import { useState } from "react";
import { saveExpense } from "@/app/actions/expense";

export function AddExpenseModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food & Dining");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [merchant, setMerchant] = useState("");
  const [description, setDescription] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!amount) return;
    setIsSaving(true);
    try {
      await saveExpense({
        amount: `₹${amount}`,
        category,
        date,
        paymentMethod,
        merchant: merchant || "Unknown Merchant",
        description,
        tags: []
      });
      // reset and close
      setAmount("");
      setMerchant("");
      setDescription("");
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="bg-[#f8fafc] w-full max-w-5xl rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
            </button>
            <h2 className="text-lg font-bold text-slate-900">Add Expense</h2>
          </div>
          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="text" placeholder="Search commands..." className="w-full pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#0033cc]/20" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg></button>
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">RS</div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-slate-900">Transaction Details</h3>
                <button className="text-sm font-medium text-[#0033cc] bg-blue-50 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> AI Assistant Enabled
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Amount (Required)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">₹</span>
                    <input type="text" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0033cc]/30 text-lg font-medium" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5">Category</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0033cc]/30 text-sm text-slate-700 appearance-none">
                      <option value="Food & Dining">Food & Dining</option>
                      <option value="Travel">Travel</option>
                      <option value="Shopping">Shopping</option>
                      <option value="Utilities">Utilities</option>
                      <option value="Miscellaneous">Miscellaneous</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5">Date</label>
                    <div className="relative">
                      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0033cc]/30 text-sm text-slate-700" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5">Payment Method</label>
                    <div className="relative">
                      <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0033cc]/30 text-sm text-slate-700 appearance-none">
                        <option value="CARD">Card</option>
                        <option value="UPI">UPI</option>
                        <option value="CASH">Cash</option>
                      </select>
                      <svg className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5">Merchant (Optional)</label>
                    <input type="text" value={merchant} onChange={(e) => setMerchant(e.target.value)} placeholder="e.g. AWS, Starbucks" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0033cc]/30 text-sm text-slate-700" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-1.5">Description (Optional)</label>
                  <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What was this expense for?" rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0033cc]/30 text-sm text-slate-700 resize-none"></textarea>
                </div>

                <div>
                  <label className="block text-sm text-slate-600 mb-2">Tags</label>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm rounded-full transition-colors">+ Q4 Project</button>
                    <button className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm rounded-full transition-colors">+ Client Billable</button>
                    <button className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm rounded-full transition-colors">+ Travel</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm h-full max-h-[400px] flex flex-col">
                <h3 className="font-semibold text-slate-900 mb-4">Receipt Image</h3>
                
                <div className="flex-1 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 flex flex-col items-center justify-center p-6 text-center hover:bg-slate-100/50 transition-colors cursor-pointer">
                  <div className="w-12 h-12 bg-blue-50 text-[#0033cc] rounded-xl flex items-center justify-center mb-4">
                    <FileUp className="w-6 h-6" />
                  </div>
                  <p className="font-medium text-slate-900 mb-1">Drag & drop your receipt here</p>
                  <p className="text-sm text-slate-500 mb-6">PDF, JPG, or PNG (Max 10MB)</p>
                  <button className="bg-blue-50 text-[#0033cc] font-semibold px-6 py-2.5 rounded-lg hover:bg-blue-100 transition-colors">
                    Browse Files
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-slate-600 font-medium">Status</span>
                  <div className="flex items-center gap-1.5 text-green-600 text-sm font-semibold">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    Ready to save
                  </div>
                </div>

                <button onClick={handleSave} disabled={isSaving || !amount} className="w-full bg-[#0033cc] text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-800 transition-colors mb-4 disabled:opacity-50">
                  {isSaving ? "Saving..." : "Save Expense"} <Send className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full text-slate-600 font-medium py-3 rounded-xl hover:bg-slate-50 transition-colors">
                  Discard Draft
                </button>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
