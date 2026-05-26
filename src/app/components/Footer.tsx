export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-850 bg-zinc-950 text-zinc-500 py-8 text-center text-xs">
      <div className="max-w-6xl mx-auto px-4">
        <p>© {new Date().getFullYear()} FLO Spain. Artículos de Piel de Ubrique. Todos los derechos reservados.</p>
        <p className="mt-2 text-zinc-600">Artesanía premium hecha a mano en España.</p>
      </div>
    </footer>
  )
}