import { useState, useEffect } from 'react';

import AddBudgetForm from '../components/budget/AddBudgetForm';
import AddExpenseForm from '../components/expense/AddExpenseForm';
import BudgetItem from '../components/budget/BudgetItem';
import ExpenseTable from '../components/expense/ExpenseTable';

import type { Budget, Expense } from '../types';
import { createBudget, listenToBudgets } from '../firebase/budget';
import { createExpense, listenToExpenses, deleteExpense } from '../firebase/expense';

export function DashboardPage() {
    const [budgets, setBudgets] = useState<Budget[]>([])
    const [expenses, setExpenses] = useState<Expense[]>([])

    useEffect(() => {
        const unsubscribeBudgets = listenToBudgets(setBudgets)
        const unsubscribeExpenses = listenToExpenses(null, setExpenses)

        return () => {
            unsubscribeBudgets()
            unsubscribeExpenses()
        }
    }, [])

    const enrichedExpenses = expenses.map(expense => {
        const budget = budgets.find(b => b.id === expense.budgetId);
        return {
            ...expense,
            budgetName: budget.name,
            budgetColor: budget.color,
        }
    });

    const addBudget = async (name: string, amount: number) => {
        try {
            await createBudget(name, amount)
            console.log("Budget added successfully")
        } catch (error) {
            console.error("Error adding budget:", error)
        }
    }
    const addExpense = async (name: string, amount: number, budgetId: string) => {
        try {
            await createExpense(name, amount, budgetId)
            console.log("Expense added successfully")
        }
        catch (error) {
            console.error("Error adding expense:", error)
        }
    }

    const handleDeleteExpense = async (expenseId: string) => {
        try {
            await deleteExpense(expenseId)
            console.log("Expense deleted successfully")
        } catch (error) {
            console.error("Error deleting expense:", error)
        }
    }

    return (
        <main className="max-w-6xl mx-auto px-4 mt-8 space-y-12">
            <h1 className="text-6xl font-black tracking-tight">Welcome to Budget Track</h1>
            <div className="grid md:grid-cols-2 gap-8">
                <AddBudgetForm onAddBudget={addBudget}/>
                {budgets.length > 0 && (
                    <AddExpenseForm budgets={budgets} onAddExpense={addExpense}/>
                )}
            </div>
            {budgets.length > 0 && (
                <section>
                    <h2 className="text-4xl font-black mb-8">Existing Budgets</h2>
                     <div className="grid md:grid-cols-3 gap-6">
                        {budgets.map((budget) => (
                            <BudgetItem key={budget.id} title={budget.name} total={budget.amount} spent={0} color={budget.color} />
                        ))}
                    </div>
                </section>
            )}
            {expenses.length > 0 && (
                <section>
                    <h2 className="text-4xl font-black mb-8">Recent Expenses</h2>
                    <div className="rounded-md border bg-white overflow-hidden">
                        <ExpenseTable expenses={enrichedExpenses} onDeleteExpense={handleDeleteExpense} />
                    </div>
                </section>
            )}
        </main>
    )
}