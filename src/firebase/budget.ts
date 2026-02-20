import { collection, addDoc, serverTimestamp, onSnapshot, query, orderBy } from "firebase/firestore";

import { v4 as uuidv4 } from "uuid";

import { db } from "./index";
import type { Budget } from "../types";
import { getRandomColor } from "../lib/utils";

export const createBudget = async (name: string, amount: number) => {
    return await addDoc(collection(db, "budget"), {
        id: uuidv4(),
        name,
        amount,
        createdAt: serverTimestamp(),
        color: getRandomColor(),
    })
}

export const listenToBudgets = (
    callback: (budgets: Budget[]) => void
) => {
    const q = query(collection(db, "budget"), orderBy("createdAt", "desc"))

    return onSnapshot(q, (snapshot) => {
        const budgets: Budget[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as Budget[]

    callback(budgets)
  })
}