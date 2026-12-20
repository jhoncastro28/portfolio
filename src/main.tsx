import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import "@fontsource-variable/geist";
import "@/estilos/index.css";
import { activarAnimaciones } from "@/config/animaciones";
import { rutas } from "@/rutas";

activarAnimaciones();
createRoot(document.getElementById("root")!).render(<StrictMode><RouterProvider router={rutas} /></StrictMode>);
