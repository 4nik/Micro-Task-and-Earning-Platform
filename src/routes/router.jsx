import { createBrowserRouter, Outlet } from "react-router";
import Signup from "../pages/Signup.jsx";
import Signin from "../pages/Signin.jsx";
import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "auth",
                element: <Outlet />,
                children: [
                    {
                        path: "register",
                        element: <Signup />,
                    },
                    {
                        path: "login",
                        element: <Signin />,
                    },
                ]
            }
        ]
    }
])

export default router;