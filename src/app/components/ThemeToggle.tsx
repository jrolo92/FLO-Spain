'use client' // Next.js -> Este componente se va a ejecutar en el navegador

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"

export default function ThemeToggle() {

    // 1. Guardamos el objeto completo que devuelve el Hook
    // const resultado = useTheme(); 

    // 2. Accedemos a sus propiedades usando la nomenclatura del punto (.)
    // const theme = resultado.theme;
    // const setTheme = resultado.setTheme;

    // 3. Todo esto se puede hacer usando object destructuring en una sola línea
    const { theme, setTheme } = useTheme();

    // Destructuración de array
    const [mounted, setMounted] = useState(false);

    // Evitamos errores de sincronización (hydration) esperando a que el componente se monte en el cliente
    useEffect(() => {
        setMounted(true)
    }, []);

    if (!mounted) return <div className="w-8 h-8" /> //Espacio en blanco mientras carga

    return (
        <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg bg-zinc-150 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-amber-500 dark:hover:text-amber-500 transition-colors"
            aria-label="Cambiar Tema"
        >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    )
}