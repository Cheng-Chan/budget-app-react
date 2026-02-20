import { useState } from "react";

import { PlusCircleIcon } from "@heroicons/react/24/outline";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import type { Budget } from "@/types";

interface AddExpenseFormProps {
    budgets: Budget[];
    onAddExpense: (name: string, amount: number, budgetId: string) => void;
}

const AddExpenseForm = ({ onAddExpense, budgets }: AddExpenseFormProps) => {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [budgetId, setBudgetId] = useState(budgets.length > 0 ? budgets[0].id : "");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name || !amount || !budgetId) return;

        await onAddExpense(name, Number(amount), budgetId);

        setName("");
        setAmount("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <Card className="border-2 border-dashed border-slate-300 shadow-none bg-transparent">
                <CardHeader><CardTitle className="text-xl font-bold">Add New Expense</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-sm font-semibold">Expense Name</label>
                        <Input placeholder="e.g., Sugar" className="bg-white" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-semibold">Amount</label>
                        <Input placeholder="e.g., 2" type="number" className="bg-white" value={amount} onChange={(e) => setAmount(e.target.value)} />
                    </div>
                    </div>
                    <div className="space-y-1">
                    <label className="text-sm font-semibold">Budget Category</label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm" onChange={(e) => setBudgetId(e.target.value)} value={budgetId}>
                        {budgets
                            .sort((a, b) => a.name.localeCompare(b.name))
                            .map((budget) => (
                                <option key={budget.id} value={budget.id}>
                                {budget.name}
                                </option>
                        ))}
                    </select>
                    </div>
                    <Button className="bg-slate-900 text-white hover:bg-slate-800 gap-2 px-6">
                        Add Expense <PlusCircleIcon className="h-5 w-5" />
                    </Button>
                </CardContent>
            </Card>
        </form>
    ) 
}

export default AddExpenseForm;