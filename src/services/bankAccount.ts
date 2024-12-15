import { API_BASE_URL, getHeaders } from "@/lib/api";
import {
  BankAccount,
  BankAccountsResponse,
  CreateBankAccountDTO,
} from "@/types/bankAccount";

export const bankAccountApi = {
  list: async (token: string): Promise<BankAccount[]> => {
    const response = await fetch(`${API_BASE_URL}/bankAccount`, {
      method: "GET",
      headers: getHeaders(token),
    });

    if (!response.ok) {
      console.error("Failed to fetch bank accounts:", await response.text());
      throw new Error("Failed to fetch bank accounts");
    }

    const data: BankAccountsResponse = await response.json();

    if (!data.ok || data.error) {
      throw new Error(data.error || "Failed to fetch bank accounts");
    }

    return data.data.bankAccounts;
  },

  create: async (
    token: string,
    data: CreateBankAccountDTO
  ): Promise<BankAccount> => {
    const response = await fetch(`${API_BASE_URL}/bankAccount`, {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to create bank account");
    }

    const result = await response.json();

    if (!result.ok || result.error) {
      throw new Error(result.error || "Failed to create bank account");
    }

    return result.data.bankAccount;
  },
};
