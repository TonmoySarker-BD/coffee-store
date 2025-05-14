import {createBrowserRouter,} from "react-router";
import MainLayout from "./layouts/MainLayout";
import Home from "./components/Home";
import AddCoffee from "./components/AddCoffee";
import UpdateCoffee from "./components/UpdateCoffee";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: "/add-coffee",
                Component: AddCoffee
            },
            {
                path: "/update-coffee",
                Component: UpdateCoffee
            },
        ]
    },
]);