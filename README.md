# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Envío de consultas por email (Resend)

El formulario de `/presupuesto` y el botón "Enviar consulta por email" de la
sección de contacto usan la función serverless `api/contact.js`, que envía la
consulta con [Resend](https://resend.com).

### Configuración en Vercel

1. Verificar el dominio `electropowerok.com.ar` en Resend (Domains > Add Domain)
   y cargar los registros DNS que indica.
2. Crear una API key con permiso de envío.
3. En Vercel > Project > Settings > Environment Variables, cargar:
   - `RESEND_API_KEY`: API key de Resend.
   - `RESEND_FROM`: remitente verificado, por ejemplo
     `ElectroPower <consultas@electropowerok.com.ar>`.
   - `CONTACT_TO`: casilla que recibe las consultas (opcional; por defecto
     `electropowerconstrucciones@gmail.com`).
4. Redeploy del proyecto.

Sin `RESEND_API_KEY`, el formulario muestra el error correspondiente y ofrece
WhatsApp y email directo como alternativa.

### Desarrollo local

`npm run dev` no ejecuta funciones serverless. Para probar el envío localmente:

1. Copiar `.env.example` a `.env` y completar los valores.
2. Ejecutar `vercel dev` (requiere Vercel CLI y el proyecto linkeado).

Las variables `.env` están ignoradas por Git; `.env.example` sí se versiona.
