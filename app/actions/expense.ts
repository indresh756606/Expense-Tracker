"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";

export interface Expense {
  id: string;
  amount: string;
  category: string;
  date: string;
  paymentMethod: string;
  merchant: string;
  description: string;
  tags: string[];
}

// Ensure the user is authenticated (mocking this for now, typically you'd use Supabase Auth server-side)
// We'll use a hardcoded anonymous UUID or let RLS handle it if public access is enabled during dev.
// Note: In production, fetch the user ID from the session!
const MOCK_USER_ID = "00000000-0000-0000-0000-000000000000";

export async function getExpenses(from?: string, to?: string): Promise<Expense[]> {
  try {
    let query = supabase
      .from('expenses')
      .select('*')
      .order('expense_date', { ascending: false })
      .order('created_at', { ascending: false });

    if (from) {
      query = query.gte('expense_date', from);
    }
    if (to) {
      query = query.lte('expense_date', to);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase Error:", error);
      return [];
    }

    return (data || []).map(row => ({
      id: row.id,
      amount: `₹${row.amount}`,
      category: row.category,
      date: row.expense_date,
      paymentMethod: row.payment_method,
      merchant: row.merchant || '',
      description: row.description || '',
      tags: row.tags || []
    }));
  } catch (error) {
    console.error("Failed to read expenses:", error);
    return [];
  }
}

export async function saveExpense(expenseData: Omit<Expense, "id">) {
  try {
    // Clean currency symbol if present
    const cleanAmount = parseFloat(expenseData.amount.replace(/[^0-9.-]+/g,""));

    const { error } = await supabase
      .from('expenses')
      .insert({
        amount: cleanAmount,
        category: expenseData.category,
        expense_date: expenseData.date,
        payment_method: expenseData.paymentMethod,
        merchant: expenseData.merchant,
        description: expenseData.description,
        tags: expenseData.tags
      });

    if (error) {
      console.error("Supabase Error saving expense:", error);
      throw error;
    }
    
    revalidatePath("/");
    revalidatePath("/history");
    revalidatePath("/analytics");
    
    return { success: true };
  } catch (error) {
    console.error("Failed to save expense:", error);
    return { success: false };
  }
}

export async function deleteExpense(id: string) {
  try {
    const { error } = await supabase
      .from('expenses')
      .delete()
      .eq('id', id);

    if (error) throw error;

    revalidatePath("/");
    revalidatePath("/history");
    revalidatePath("/analytics");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete expense:", error);
    return { success: false };
  }
}
