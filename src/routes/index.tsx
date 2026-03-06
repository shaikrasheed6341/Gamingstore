import { createBrowserRouter } from "react-router-dom";
import Homepage from "../pages/Homepage";
import Store from "../pages/Store";
import Collections from "../pages/Collections";
import Contact from "../pages/Contact";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Homepage />,
    },
    {
        path: "/store",
        element: <Store />,
    },
    {
        path: "/collections",
        element: <Collections />,
    },
    {
        path: "/contact",
        element: <Contact />,
    },
]);
