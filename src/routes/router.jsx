import { createBrowserRouter, Outlet } from "react-router";
import Signup from "../pages/Signup.jsx";
import Signin from "../pages/Signin.jsx";
import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import BuyerHome from "../pages/dashboard/BuyerHome.jsx";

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
                Component: () => <div>AddTask</div>,
            },
        ],
    },
])

export default router;