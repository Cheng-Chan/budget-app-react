import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BanknotesIcon } from "@heroicons/react/24/outline";

const BudgetItem = ({ title, total, spent, color }) => {
    const dynamicStyle = {
        borderColor: color,
        color: color,
    };

    const buttonStyle = {
        backgroundColor: color,
    };

    return (
        <Card 
            className="border-2 bg-white overflow-hidden transition-all hover:shadow-md" 
            style={dynamicStyle}
        >
            <CardHeader className="flex flex-row justify-between items-center space-y-0 pb-2">
                <CardTitle className="text-xl font-bold">{title}</CardTitle>
                <p className="text-sm font-bold opacity-70">${total}.00 Budgeted</p>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* <Progress 
                    value={(spent / total) * 100} 
                    className="h-3 bg-slate-100" 
                /> */}
                {/* <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                    <span className="text-slate-400">${spent.toFixed(2)} spent</span>
                    <span className="text-slate-300">${(total - spent).toFixed(2)} remaining</span>
                </div> */}
                {/* <Button 
                    className="w-full text-white font-bold gap-2 hover:opacity-90 transition-opacity"
                    style={buttonStyle}
                >
                    View Details <BanknotesIcon className="h-5 w-5" />
                </Button> */}
            </CardContent>
        </Card>
    );
}

export default BudgetItem;