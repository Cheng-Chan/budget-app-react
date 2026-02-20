import {  
    collection, addDoc, serverTimestamp, onSnapshot, 
    query, where, orderBy, deleteDoc, doc 
} from "firebase/firestore";

import { v4 as uuidv4 } from "uuid";

import { db } from "./index";
import type { Expense } from "../types";

export const createExpense = async (name: string, amount: number, budgetId: string) => {
    return await addDoc(collection(db, "expense"), {
        name,
        amount,
        budgetId,
        createdAt: serverTimestamp(),
    })
}

export const listenToExpenses = (
    budgetId:string | null | undefined, 
    callback: (expense: Expense[]) => void
) => {
    const expenseRef = collection(db, "expense");
    let q;
    const isValidId = typeof budgetId === "string" && budgetId.trim() !== "";

    if (isValidId) {
        q = query(
            expenseRef, 
            where("budgetId", "==", budgetId), 
            orderBy("createdAt", "asc")
        );
    } else {
        q = query(
            expenseRef,
            orderBy("createdAt", "asc")
        );
    }

    return onSnapshot(q, (snapshot) => {
        const expenses = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data({ serverTimestamps: 'estimate' }),
        })) as Expense[];
        callback(expenses);
    });
}

export const deleteExpense = async (expenseId: string) => {
    try {
        const expenseRef = doc(db, "expense", expenseId);
        await deleteDoc(expenseRef);
    } catch (error) {
        console.error("Error deleting expense:", error);
    }
}