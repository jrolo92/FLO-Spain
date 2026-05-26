- Creación del proyecto en next: npx create-next-app@latest flo-spain
- Creación de proyecto bd en supabase (por el momento no vamos  activar RLS, lo dejaremos para mas adelante cuando vayamos a producción).
- Configuramos el cliente de supabase en Next.js: 
    - Instalamos librerias necesarias: npm install @supabase/supabase-js @supabase/ssr
    - Creamos archivo de vv de entorno
- Conectamos con los datos: carpeta lib
- Creamos componentes (header, footer) y páginas principales (catalogo, carrito).
- Implantación de temas: modo claro y oscuro con Tailwind
    - Instalamos el paquete de gestión de temas: npm install next-themes lucide-react ( esto último para obtener iconos de sol y luna)

Estructura de carpetas inicial: 
```
src/
├── app/                  <-- Aquí van las PÁGINAS (URLs de la web)
│   ├── page.tsx          <-- Pagina Principal (http://localhost:3000)
│   ├── layout.tsx        <-- Layout Global (Componentes que siempre están: Header/Footer)
│   ├── catalogo/
│   │   └── page.tsx      <-- Catálogo de productos (http://localhost:3000/catalogo)
│   ├── carrito/
│   │   └── page.tsx      <-- Pantalla del carrito (http://localhost:3000/carrito)
│   └── globals.css       <-- Estilos globales de Tailwind
├── components/           <-- Aquí van los COMPONENTES reutilizables
│   ├── Header.tsx        <-- Barra de navegación superior
│   └── Footer.tsx        <-- Pie de página con copyright y enlaces
└── lib/                  <-- Conexiones de datos (Aquí ya tienes tus clientes Supabase)
```