import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "@fontsource-variable/geist";
import "./estilos.css";
import { activarAnimaciones } from "./animaciones";
import { Marco } from "./componentes/Marco";
import { Detalle, NoEncontrado } from "./paginas/Detalle";
import { Inicio } from "./paginas/Inicio";

const rutas = createBrowserRouter([
  { element: <Marco />, children: [
    { path: "/", element: <Inicio /> },
    { path: "/proyectos/:slug", element: <Detalle /> },
    { path: "*", element: <NoEncontrado /> },
  ] },
]);

activarAnimaciones();
createRoot(document.getElementById("root")!).render(<StrictMode><RouterProvider router={rutas} /></StrictMode>);
