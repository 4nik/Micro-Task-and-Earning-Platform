import { createBrowserRouter, Outlet } from "react-router";
import Signup from "../pages/Signup.jsx";
import Signin from "../pages/Signin.jsx";
import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import BuyerHome from "../pages/dashboard/BuyerHome.jsx";
import AddTask from "../pages/dashboard/AddTask.jsx";
import MyTasks from "../pages/dashboard/MyTasks.jsx";
import ReviewSubmissions from "../pages/dashboard/ReviewSubmissions.jsx";
import PurchaseCoins from "../pages/dashboard/PurchaseCoins.jsx";
import PaymentHistory from "../pages/dashboard/PaymentHistory.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: "auth",
                Component: Outlet,
                children: [
                    {
                        path: "register",
                        Component: Signup,
                    },
                    {
                        path: "login",
                        Component: Signin,
                    },
                ],
            },
        ],
    },
    {
        path: "/dashboard",
        Component: DashboardLayout,
        children: [
            {
                index: true,
                Component: BuyerHome,
            },
            {
                path: "add-task",
                Component: AddTask,
            },
            {
                path: "my-tasks",
                Component: MyTasks,
            },
            {
                path: "review",
                Component: ReviewSubmissions,
            },
            {
                path: "purchase",
                Component: PurchaseCoins,
            },
            {
                path: "payments",
                Component: PaymentHistory,
            },
        ],
    },
])

export default router;