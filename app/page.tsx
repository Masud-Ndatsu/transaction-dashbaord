"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTransactions } from "@/hooks/useTransactions";

const formatCurrency = (amount: number) =>
  `₦${amount.toLocaleString("en-NG")}`;

export default function Home() {
  const {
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
  } = useTransactions();

  return (
    <main style={{ maxWidth: "1400px", margin: "0 auto" }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Transactions</h1>
          <p className="text-muted-foreground">A list of your recent transactions.</p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          {/* Type filter */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as typeof filterType)}
            className="border rounded-md px-3 py-2 text-sm bg-background"
          >
            <option value="all">All Types</option>
            <option value="credit">Credit</option>
            <option value="debit">Debit</option>
          </select>

          {/* Status filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
            className="border rounded-md px-3 py-2 text-sm bg-background"
          >
            <option value="all">All Statuses</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
          </select>

          {/* Sort by date */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as typeof sortOrder)}
            className="border rounded-md px-3 py-2 text-sm bg-background"
          >
            <option value="desc">Date: Newest First</option>
            <option value="asc">Date: Oldest First</option>
          </select>
        </div>
      </div>

      {/* Summary Section */}
      <div className="grid grid-cols-3 gap-4 my-6">
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Total Credits</p>
          <p className="text-2xl font-bold text-green-600">
            {formatCurrency(totalCredits)}
          </p>
        </div>
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Total Debits</p>
          <p className="text-2xl font-bold text-red-600">
            {formatCurrency(totalDebits)}
          </p>
        </div>
        <div className="border rounded-lg p-4">
          <p className="text-sm text-muted-foreground">Net Balance</p>
          <p className={`text-2xl font-bold ${netBalance >= 0 ? "text-green-600" : "text-red-600"}`}>
            {formatCurrency(netBalance)}
          </p>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-16 text-muted-foreground text-sm">
          Loading transactions...
        </div>
      ) : error ? (
        <div className="flex items-center justify-center py-16 text-red-500 text-sm">
          {error}
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-10">
                  No transactions found.
                </TableCell>
              </TableRow>
            ) : (
              filteredTransactions.map((t) => (
                <TableRow key={t.id}>
                  <TableCell className="font-medium">{t.id}</TableCell>
                  <TableCell>{formatCurrency(t.amount)}</TableCell>
                  <TableCell className="capitalize">{t.type}</TableCell>
                  <TableCell className="capitalize">{t.status}</TableCell>
                  <TableCell>{t.date}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      )}
    </main>
  );
}
