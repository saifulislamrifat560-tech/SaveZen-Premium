export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string;
}

export interface SavingsItem {
  id: string;
  amount: number;
  note: string;
  date: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  password: string; // stored in localstorage for this demo
  gender: 'male' | 'female';
  avatar?: string;
  budgetLimit: number;
}

export interface AppState {
  user: User | null;
  transactions: Transaction[];
  savings: SavingsItem[];
  notes: Note[];
}

export enum Tab {
  DASHBOARD = 'dashboard',
  NOTES = 'notes',
  TRANSACTIONS = 'transactions',
  SAVINGS = 'savings',
  AI_ADVISOR = 'ai_advisor',
  CALCULATOR = 'calculator',
  SETTINGS = 'settings',
}