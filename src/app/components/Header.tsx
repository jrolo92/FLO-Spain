// Importamos componente link para navegación instantánea
import Link from "next/link";
// Importamos botón cambio de tema
import ThemeToggle from "./ThemeToggle";

export default function Header() {
    return (
        <header className="w-full border-b border-zinc-900 bg-black sticky top-0 z-50">
            {/* Degradado */}
            {/* className="w-full border-b border-zinc-400/50 bg-zinc-900/50 backdrop-blur sticky top-0 z-50" */}
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo provisional */}
                <Link href="/" className="font-bold text-lg tracking-wider text-zinc-200 uppercase">
                Flo Spain
                </Link>

                {/* Menú de Navegación */}
                <nav className="flex items-center space-x-6 text-sm text-zinc-300">
                <Link href="/catalogo" className="hover:text-amber-500 transition-colors">
                    Catálogo
                </Link>

                <Link href="/carrito" className="relative hover:text-amber-500 transition-colors flex items-center gap-1">
                    <span>Carrito</span>
                    <span className="bg-amber-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    0
                    </span>
                </Link>

                {/* Interruptor para el cambio de tema */}
                <ThemeToggle />
                </nav>
            </div>
        </header>
    )
}
