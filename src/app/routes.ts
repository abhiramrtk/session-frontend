import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { BookSession } from "./pages/BookSession";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/book",
    Component: BookSession,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);