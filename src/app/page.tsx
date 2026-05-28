export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export default async function HomePage() {
  let categories: any[] | null = []
  let errorMessage = ''

  try {
    // Inicializamos el cliente de servidor
    const supabase = await createServerSupabaseClient()

    // Consulta bd supabase
    const { data, error } = await supabase
      .from('categories').select('*')

    if (error) {
      errorMessage = error.message
    } else {
      categories = data
    }
  } catch (err: any) {
    errorMessage = err.mesage
  }

  // Datos provisionales para el carrusel de más vendidos
  const masVendidos = [
    { id: 1, name: "Cartera Ubrique Classic", price: "49€", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Bolso de Hombro Piel", price: "129€", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Cinturón Artesanal Marrón", price: "35€", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Portafolios Ejecutivo", price: "189€", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80" },
  ]

  return (
    <div className="w-full bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300">
      
      {/* SECCIÓN 1: HERO FULL-SCREEN (Ocupa el 100% visual) */}
      <section className="relative w-full h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-zinc-900">
        {/* Imagen de fondo con capa oscura (Overlay) */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1920&q=80" 
            alt="Artesanía en piel de Ubrique" 
            className="w-full h-full object-cover object-[center_35%] opacity-60 dark:opacity-40 transition-opacity"
          />
          {/* Degradado para fundir el fondo con el diseño */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/40" />
        </div>

        {/* Contenido de texto centrado */}
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto space-y-6">
          <span className="text-xs font-semibold tracking-widest text-amber-300 uppercase block">
            Tradición y Vanguardia
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-none">
            La esencia de la piel hecha a mano
          </h1>
          <p className="text-base md:text-lg text-zinc-200 max-w-xl mx-auto font-light">
            Descubre piezas exclusivas diseñadas con la maestría de los artesanos de Ubrique. Calidad premium imperecedera.
          </p>
          <div className="pt-4">
            <Link 
              href="/catalogo" 
              className="inline-flex items-center gap-2 bg-amber-300 hover:bg-amber-400 text-black font-medium px-8 py-3.5 rounded-lg shadow-lg hover:shadow-amber-500/20 transition-all group"
            >
              <span>Explorar Catálogo</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECCIÓN 2: CARRUSEL DE MÁS VENDIDOS */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-amber-400 dark:text-amber-300 text-xs font-bold uppercase tracking-wider block mb-1">
              Selección Exclusiva
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Los Más Vendidos
            </h2>
          </div>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-md">
            Nuestros iconos de artesanía, elegidos por clientes que aprecian los detalles y la durabilidad de la piel auténtica.
          </p>
        </div>

        {/* Carrusel moderno con CSS Scroll Snap (Sin JS, ultrasuave) */}
        <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-thin snap-x snap-mandatory touch-pan-x">
          {masVendidos.map((prod) => (
            <div 
              key={prod.id} 
              className="min-w-[280px] md:min-w-[calc(25%-1.25rem)] bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-4 snap-start group flex flex-col justify-between transition-all hover:border-zinc-200 dark:hover:border-zinc-700"
            >
              <div className="overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800 aspect-square mb-4 relative">
                <img 
                  src={prod.image} 
                  alt={prod.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                  {prod.name}
                </h3>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                    {prod.price}
                  </span>
                  <button className="p-2 rounded-lg bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-amber-600 hover:text-white dark:hover:bg-amber-500 dark:hover:text-zinc-950 transition-colors shadow-xs">
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}