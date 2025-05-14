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
                loader: () => fetch('http://localhost:3000/coffees'),
                hydrateFallbackElement: <span className="loading loading-bars loading-xl"></span>,

                Component: Home
            },
            {
                path: "/add-coffee",
                Component: AddCoffee
            },
            {
                path: "/update-coffee",
                loader: ({ params }) => fetch(`http://localhost:3000/coffees/${params.id}`),
                Component: UpdateCoffee,
                hydrateFallbackElement: <span className="loading loading-bars loading-xl"></span>,
            },
        ]
    },
]);