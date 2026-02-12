/**
 * My very first Express project with TypeScript
 * An Expense Tracker REST API
 *
 * @author Tegar Wijaya Kusuma
 * @date 20 November 2025
 */

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  createdAt: string;
}

export interface CreateExpenseRequest {
  description: string;
  amount: number;
  category: string;
  date: string;
}

export interface UpdateExpenseRequest {
  description?: string;
  amount?: number;
  category?: string;
  date?: string;
}

export interface Database {
  expenses: Expense[];
}
