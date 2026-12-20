import { createBrowserRouter } from "react-router";
import { Marco } from "@/componentes/marco";
import { Detalle } from "@/paginas/detalle";
import { Inicio } from "@/paginas/inicio";
import { NoEncontrado } from "@/paginas/no-encontrado";

export const rutas = createBrowserRouter([
  { element: <Marco />, children: [
    { path: "/", element: <Inicio /> },
    { path: "/proyectos/:slug", element: <Detalle /> },
    { path: "*", element: <NoEncontrado /> },
  ] },
]);
