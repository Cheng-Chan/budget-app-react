import { createBrowserRouter } from "react-router";

import { Layout } from "../layouts/Main";
import { BudgetPage } from "../pages/BudgetPage";
import { ExpensePage } from "../pages/ExpensePage";
import { DashboardPage } from "../pages/DashboardPage";
import { ErrorPage } from "../pages/ErrorPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <DashboardPage />,
                errorElement: <ErrorPage />,
            },
            {
                path: "budget/:id",
                element: <BudgetPage />,
                errorElement: <ErrorPage />,
            },
            {
                path: "expenses",
                element: <ExpensePage />,
                errorElement: <ErrorPage />,
            }
        ],
    },
]);

export { router };