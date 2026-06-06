import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home, Sukses } from "./Pages";
import NavbarComponets from "./Components/NavbarComponets";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/Sukses",
    element: <Sukses />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <NavbarComponets />
    <RouterProvider router={router} />
  </StrictMode>
);
