import { useEffect } from "react";
import "./App.css";

import Contacto from "./components/Contacto";
import Presentacion from "./components/Presentacion";
import Proyectos from "./components/Proyectos";
import { CV, GITHUB, LINKEDIN } from "./data/enlaces";

function App() {
    // Si se entra con un ancla (#proyectos, #contacto), React todavía no había dibujado
    // la sección cuando el navegador intentó bajar: se baja recién al montar.
    useEffect(() => {
        const id = decodeURIComponent(window.location.hash.slice(1));
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }, []);

    return (
        <main>
            <Presentacion
                nombre="Facundo Auciello"
                descripcion="Desarrollador Java Backend"
                texto="Me enfoco en el backend: APIs REST con Java y Spring Boot y bases de datos relacionales. En mis proyectos también hay interfaces web con React y TypeScript. Abajo podés ver algunos de mis proyectos."
            >
                <a
                    href="#proyectos"
                    className="presentacion-enlace presentacion-enlace-principal"
                >
                    Ver proyectos
                </a>

                <a
                    href={GITHUB}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="presentacion-enlace"
                >
                    GitHub
                </a>

                <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="presentacion-enlace"
                >
                    LinkedIn
                </a>

                <a
                    href={CV}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="presentacion-enlace"
                >
                    Mi CV
                </a>
            </Presentacion>

            <Proyectos />

            <Contacto />
        </main>
    );
}

export default App;
