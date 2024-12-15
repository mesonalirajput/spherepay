import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { authTokenAtom } from "@/lib/api";
import { bankAccountApi } from "@/services/bankAccount";
import type { CreateBankAccountDTO } from "@/types/bankAccount";

export const useBankAccounts = () => {
  const token = useAtomValue(authTokenAtom);
  const queryClient = useQueryClient();

  const bankAccountsQuery = useQuery({
    queryKey: ["bankAccounts"],
    queryFn: () => bankAccountApi.list(token!),
    enabled: !!token,
  });

  const createBankAccountMutation = useMutation({
    mutationFn: (data: CreateBankAccountDTO) =>
      bankAccountApi.create(token!, data),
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
