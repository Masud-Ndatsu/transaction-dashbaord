export type TransactionType = "credit" | "debit";
export type TransactionStatus = "success" | "failed";
export type SortOrder = "asc" | "desc";
export type FilterType = "all" | TransactionType;
export type FilterStatus = "all" | TransactionStatus;

export interface Transaction {
    id: number;
    amount: number;
    type: TransactionType;
    status: TransactionStatus;
    date: string;
}
