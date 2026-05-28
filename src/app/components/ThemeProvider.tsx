'use client' // Next.js -> Este componente se va a ejecutar en el navegador

import { ThemeProvider as NextThemesProvider } from "next-themes"

export function ThemeProvider ({children}: { children: React.ReactNode }) {
    return (
        <NextThemesProvider
            attribute="class"       // Inyecta class="dark" o "light" a la raíz del html
            defaultTheme="system"   // Coge el tema por defecto del dispositivo del usuario
            enableSystem
        >
            {children}
        </NextThemesProvider>
    )
}