import { createBrowserRouter, Outlet } from "react-router";
import Signup from "../pages/Signup.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Outlet />,
        children: [
            {
                index: true,
                element: <p>Home Page</p>,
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
                        element: <p>Login Page</p>,
                    },
                ]
            }
        ]
    }
])

export default router;