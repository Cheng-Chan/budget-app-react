import { useState } from "react";

import { PlusCircleIcon } from "@heroicons/react/24/outline";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AddBudgetForm = ({ onAddBudget }) => {
    const [name, setName] = useState("")
    const [amount, setAmount] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!name || !amount) return

        await onAddBudget(name, Number(amount))

        setName("")
        setAmount("")
    }

    return (
        <form onSubmit={handleSubmit}>
            <Card className="border-dashed border-2">
                <CardHeader><CardTitle className="text-lg">Create budget</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Budget Name</label>
                        <Input placeholder="e.g., Shopping" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Amount</label>
                        <Input placeholder="e.g., $350" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
                    </div>
                    <Button className="bg-black text-white w-fit">
                        Create budget <PlusCircleIcon className="ml-2 h-4 w-4" />
                    </Button>
                </CardContent>
            </Card>
        </form>
    )
}

export default AddBudgetForm;