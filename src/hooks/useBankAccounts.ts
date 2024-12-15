import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { authTokenAtom } from "@/stores/auth";
import { bankAccountApi } from "@/services/bankAccount";
import type { CreateBankAccountDTO } from "@/types/bankAccount";

export const useBankAccounts = () => {
  const token = useAtomValue(authTokenAtom);

  const queryClient = useQueryClient();

  const bankAccountsQuery = useQuery({
    queryKey: ["bankAccounts"],
    queryFn: () => {
      if (!token) {
        throw new Error("No authentication token");
      }
      return bankAccountApi.list(token);
    },
    enabled: !!token,
  });

  const createBankAccountMutation = useMutation({
    mutationFn: (data: CreateBankAccountDTO) => {
      if (!token) throw new Error("No authentication token");
      return bankAccountApi.create(token, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bankAccounts"] });
    },
  });

  return {
    bankAccounts: bankAccountsQuery.data ?? [],
    isLoading: bankAccountsQuery.isLoading,
    isError: bankAccountsQuery.isError,
    error: bankAccountsQuery.error,
    createBankAccount: createBankAccountMutation.mutate,
    isCreating: createBankAccountMutation.isPending,
  };
};
