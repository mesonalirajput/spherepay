export interface BeneficiaryAddress {
  line1: string | null;
  line2: string | null;
  city: string | null;
  postalCode: string | null;
  state: string | null;
  country: string | null;
}

export interface Wallet {
  id: string;
  address: string;
  network: string;
  nickname: string | null;
  risk: "low" | "medium" | "high";
  primary: boolean;
  feePayer: boolean;
  signed: boolean;
  mock: boolean;
  lookupKey: string | null;
  customer: string | null;
  owner: string;
  exported: string | null;
  created: string;
  updated: string;
  deleted: string | null;
}

export interface WalletBankAccount {
  id: string;
  wallet: Wallet;
  sourceCurrency: string;
  sourceNetwork: string;
  destinationCurrency: string;
  destinationNetwork: string;
  wireMessage: string | null;
}

export interface BankAccount {
  id: string;
  status: "active" | string;
  bankName: string;
  accountHolderName: string;
  accountName: string;
  customer: string;
  last4: string;
  routingNumber: string;
  bic: string | null;
  iban: string | null;
  bankAddressString: string | null;
  meta: Record<string, any>;
  lookupKey: string | null;
  currency: string;
  beneficiaryAddress: BeneficiaryAddress;
  walletBankAccounts: WalletBankAccount[];
  accountType: string;
  updated: string;
  created: string;
  deleted: string | null;
}

export interface CreateBankAccountDTO {
  bankName: string;
  accountName: string;
  accountHolderName: string;
  accountType: string;
  accountNumber: string;
  routingNumber: string;
}

export interface BankAccountsResponse {
  ok: boolean;
  object: string;
  statusCode: number;
  error: string | null;
  message: string;
  data: {
    bankAccounts: BankAccount[];
  };
  ts: string;
  request: string;
}
