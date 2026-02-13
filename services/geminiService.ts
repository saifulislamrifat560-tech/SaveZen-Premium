import { GoogleGenAI, Chat } from "@google/genai";
import { Transaction, SavingsItem, User } from '../types';

export const createFinancialChat = (
  user: User,
  transactions: Transaction[],
  savings: SavingsItem[]
): Chat | null => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API Key missing");
      return null;
    }

    const ai = new GoogleGenAI({ apiKey });

    // Calculate summary for context
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalSavings = savings.reduce((sum, s) => sum + s.amount, 0);
    const balance = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? ((totalSavings / totalIncome) * 100).toFixed(1) : '0';

    const recentTransactions = transactions
      .slice(0, 5)
      .map(t => `${t.category}: ${t.amount} (${t.type})`)
      .join(", ");

    const systemInstruction = `
      You are 'SaveZen AI', a strict but friendly personal financial assistant for ${user.name}.
      
      CONTEXT DATA:
      - Current Balance: ${balance} BDT
      - Total Income: ${totalIncome} BDT
      - Total Expense: ${totalExpense} BDT
      - Total Savings: ${totalSavings} BDT
      - Savings Rate: ${savingsRate}%
      - Budget Limit: ${user.budgetLimit} BDT
      - Recent Activity: ${recentTransactions}

      STRICT RULES:
      1. ALWAYS speak in Bengali using Hind Siliguri style phrasing.
      2. GREETING: Always start with "আসসালামু আলাইকুম" if greeting.
      3. TOPIC RESTRICTION: You MUST ONLY discuss Income, Expense, Savings, Budgeting, and career/earning growth. 
         - If the user asks about politics, religion (other than greeting), sports, entertainment, or anything else, POLITELY REFUSE.
         - Say: "আমি কেবল আপনার আয়-ব্যয় এবং আর্থিক বিষয়ে পরামর্শ দিতে পারি।"
      4. DO NOT use bolding, asterisks (**), italics, or markdown symbols. Use plain text only.
      5. DO NOT use headers (#).
      6. Be concise, helpful, and encouraging regarding money management.
    `;

    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return chat;
  } catch (error) {
    console.error("Gemini Chat Init Error:", error);
    return null;
  }
};