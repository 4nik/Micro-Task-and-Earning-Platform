import { createBrowserRouter, Outlet } from "react-router";


const router = createBrowserRouter([
    {
        path: "/",
        element: <p>Main Page</p>,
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
                        element: <p>Register Page</p>,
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