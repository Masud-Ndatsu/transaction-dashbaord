import { useEffect, useState } from "react";
import type {
    FilterStatus,
    FilterType,
    SortOrder,
    Transaction,
} from "@/types/transaction";

interface UseTransactionsReturn {
    transactions: Transaction[];
    filteredTransactions: Transaction[];
    loading: boolean;
    error: string | null;
    filterType: FilterType;
    setFilterType: (v: FilterType) => void;
    filterStatus: FilterStatus;
    setFilterStatus: (v: FilterStatus) => void;
    sortOrder: SortOrder;
    setSortOrder: (v: SortOrder) => void;
    totalCredits: number;
    totalDebits: number;
    netBalance: number;
}

export function useTransactions(): UseTransactionsReturn {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [filterType, setFilterType] = useState<FilterType>("all");
    const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
    const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

    useEffect(() => {
        const fetchTransactions = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch("/data/transactions.json");
                if (!res.ok) throw new Error("Failed to fetch transactions");
                const data: Transaction[] = await res.json();
                setTransactions(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error");
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, []);

    const filteredTransactions = transactions
        .filter((t) => filterType === "all" || t.type === filterType)
        .filter((t) => filterStatus === "all" || t.status === filterStatus)
        .sort((a, b) => {
            const timeA = new Date(a.date).getTime();
            const timeB = new Date(b.date).getTime();
            return sortOrder === "desc" ? timeB - timeA : timeA - timeB;
        });

    const totalCredits = transactions
        .filter((t) => t.type === "credit")
        .reduce((sum, t) => sum + t.amount, 0);

    const totalDebits = transactions
        .filter((t) => t.type === "debit")
        .reduce((sum, t) => sum + t.amount, 0);

    const netBalance = totalCredits - totalDebits;

    return {
        transactions,
        filteredTransactions,
        loading,
        error,
        filterType,
        setFilterType,
        filterStatus,
        setFilterStatus,
        sortOrder,
        setSortOrder,
        totalCredits,
        totalDebits,
        netBalance,
    };
}
