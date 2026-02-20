interface BaseEntity {
    id: string
    createdAt: number
}

export interface Budget extends BaseEntity {
    name: string
    amount: number
}

export interface Expense extends BaseEntity {
    name: string
    amount: number
    budgetId: string
}