import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import About from "./pages/About.jsx";
import Roadmap from "./pages/Roadmap.jsx";
import Tokenization from "./pages/Tokenization.jsx";
import Contact from "./pages/Contact.jsx";
import AnimatedGlow from "./components/AnimatedGlow.jsx";

const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/home", element: <HomePage /> },
  { path: "/about", element: <About /> },
  { path: "/roadmap", element: <Roadmap /> },
  { path: "/contact", element: <Contact /> },
  { path: "/tokenization", element: <Tokenization /> },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AnimatedGlow />

    <RouterProvider router={router} />
  </StrictMode>,
);
