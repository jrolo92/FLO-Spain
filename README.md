# Flo Spain 👜

E-commerce premium de artículos artesanales de piel de Ubrique (España). Esta plataforma está diseñada como una aplicación web moderna, rápida y segura, utilizando renderizado en el servidor para ofrecer una experiencia de usuario óptima.

---

## 🛠️ Stack Tecnológico

* **Frontend:** [Next.js](https://nextjs.org/) (App Router, Server Components).
* **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) (Configuración unificada en CSS nativo).
* **Base de Datos y Autenticación:** [Supabase](https://supabase.com/) (PostgreSQL cloud).
* **Gestión de Temas:** `next-themes` y `lucide-react`.

---

## 🚀 Características Implementadas

* **Server-Side Rendering (SSR):** Las páginas se pre-renderizan en el servidor, consumiendo datos directamente de la base de datos, lo que garantiza tiempos de carga mínimos y un SEO excelente.
* **Arquitectura de Seguridad Robusta:** Base de datos securizada mediante políticas **RLS (Row Level Security)** en PostgreSQL, garantizando accesos controlados por roles.
* **Modo Claro / Oscuro Nativo:** Selector de tema global que sincroniza la apariencia con las variantes `dark:` de Tailwind v4 y persiste la preferencia del usuario en `localStorage` sin parpadeos de hidratación.
* **Enrutamiento Dinámico:** Estructura modular de páginas (`/catalogo`, `/carrito`) utilizando el sistema de carpetas nativo de Next.js.

---

## 📂 Estructura del Proyecto

```text
src/
├── app/                  # Enrutamiento y Páginas (Server Components)
│   ├── catalogo/         # Vista del catálogo de productos
│   ├── carrito/          # Vista de la cesta de la compra
│   ├── layout.tsx        # Layout global (Inyección de Header, Footer y Contexto)
│   ├── page.tsx          # Página de inicio con hidratación de datos
│   └── globals.css       # Directivas de Tailwind v4 y variantes oscuras
├── components/           # Componentes modulares y Client Components
│   ├── Header.tsx        # Barra de navegación superior
│   ├── Footer.tsx        # Pie de página
│   ├── ThemeProvider.tsx # Contexto de React para control de apariencia
│   └── ThemeToggle.tsx   # Interruptor interactivo de Sol/Luna
└── lib/                  # Clientes de configuración y conexión (Supabase)