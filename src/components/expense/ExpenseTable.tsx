import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { TrashIcon } from "@heroicons/react/24/outline";
import type { Expense } from "@/types";

interface EnrichedExpense extends Expense {
    budgetName?: string;
    budgetColor?: string;
}

interface ExpenseTableProps {
    expenses: EnrichedExpense[];
    onDeleteExpense?: (expenseId: string) => void;
}

const ExpenseTable = ({ expenses, onDeleteExpense }: ExpenseTableProps) => {
    return (
        <Table>
            <TableHeader className="bg-slate-50">
                <TableRow>
                    <TableHead className="font-bold">Name</TableHead>
                    <TableHead className="font-bold">Amount</TableHead>
                    <TableHead className="font-bold">Date</TableHead>
                    <TableHead className="font-bold">Budget</TableHead>
                    <TableHead></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                    {expenses.length > 0 && expenses.map((expense) => (
                        <TableRow key={expense.id}>
                            <TableCell className="font-medium">{expense.name}</TableCell>
                            <TableCell>${expense.amount.toFixed(2)}</TableCell>
                            <TableCell className="text-slate-500">
                                {expense.createdAt?.seconds ? (
                                    new Date(expense.createdAt.seconds * 1000).toLocaleDateString(undefined, {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric'
                                    })
                                ) : (
                                    <span className="italic opacity-50">Syncing...</span>
                                )}
                            </TableCell>
                            <TableCell>
                                <span 
                                    className="text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase shadow-sm cursor-pointer"
                                    style={{ backgroundColor: expense.budgetColor }}
                                    >
                                        {expense.budgetName}
                                </span>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-600 cursor-pointer" onClick={() => onDeleteExpense && onDeleteExpense(expense.id)}>
                                    <TrashIcon className="h-5 w-5" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
            </TableBody>
        </Table>
    );
}

export default ExpenseTable;