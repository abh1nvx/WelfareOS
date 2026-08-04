export interface Member {
  id: string;
  full_name: string;
  house_number: string;
  phone: string | null;
  monthly_fee: number;
  is_active: boolean;
  created_at: string;
}

export interface Payment {
  id: string;
  member_id: string;
  amount: number;
  payment_month: number;
  payment_year: number;
  payment_date: string;
  payment_mode: string;
  remarks: string | null;
  created_at: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  expense_date: string;
  category: string;
  remarks: string | null;
  created_at: string;
}
