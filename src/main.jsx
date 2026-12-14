import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import About from "./pages/About.jsx";
import Roadmap from "./pages/Roadmap.jsx";
import Tokenization from "./pages/Tokenization.jsx";
import Contact from "./pages/Contact.jsx";
import AnimatedGlow from "./components/AnimatedGlow.jsx";
import { Toaster } from "react-hot-toast";

// Layout component that conditionally renders AnimatedGlow
const RootLayout = () => {
  return (
    <>
      <AnimatedGlow />
      <Outlet />
    </>
  );
};

// Layout without AnimatedGlow for tokenization page
const TokenizationLayout = () => {
  return <Outlet />;
};

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/home", element: <HomePage /> },
      { path: "/about", element: <About /> },
      { path: "/roadmap", element: <Roadmap /> },
      { path: "/contact", element: <Contact /> },
    ],
  },
  {
    element: <TokenizationLayout />,
    children: [{ path: "/tokenization", element: <Tokenization /> }],
  },
], { basename: import.meta.env.BASE_URL });

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
    <Toaster />
  </StrictMode>,
);
