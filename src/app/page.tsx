export const dynamic = 'force-dynamic'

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

  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-12 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300">
      <div className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 max-w-md w-full shadow-xl dark:shadow-2xl transition-colors duration-300">
        <h1 className="text-xl font-bold mb-2 text-zinc-800 dark:text-zinc-200 text-center">Flo-Spain: Ubrique</h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 text-center mb-6">Categorías disponibles en la Base de Datos</p>
        
        <hr className="border-zinc-200 dark:border-zinc-800 mb-6" />

        {errorMessage ? (
          <p className="text-sm font-mono p-3 rounded bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50">
            Error: {errorMessage}
          </p>
        ) : (
          <ul className="space-y-3">
            {/* For each */}
            {categories?.map((category) => (
              <li 
                key={category.id} 
                className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 hover:border-amber-600/50 dark:hover:border-amber-500/50 transition-colors flex justify-between items-center group"
              >
                <span className="ffont-medium text-zinc-700 dark:text-zinc-300 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                  {category.name}
                </span>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-200 dark:bg-zinc-900 px-2 py-1 rounded transition-colors">
                  /{category.slug}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}