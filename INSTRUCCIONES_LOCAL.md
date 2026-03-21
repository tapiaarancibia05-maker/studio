# Guía de Ejecución Local - FortiLink Dash

Sigue estos pasos para configurar y ejecutar este panel de gestión en tu computador:

## Requisitos Previos
1. **Node.js**: Descarga e instala la versión LTS desde [nodejs.org](https://nodejs.org/).
2. **Editor de Código**: Se recomienda usar [VS Code](https://code.visualstudio.com/).

## Instalación y Configuración

1. **Descarga**: Usa la opción de exportar/descargar de Firebase Studio para obtener el código fuente.
2. **Descompresión**: Extrae el contenido del archivo ZIP en una carpeta de tu elección.
3. **Terminal**: Abre una terminal (o consola) en esa carpeta.
4. **Instalación de Dependencias**:
   Ejecuta el siguiente comando para instalar todas las librerías necesarias (Next.js, Tailwind, Radix UI, etc.):
   ```bash
   npm install
   ```
5. **Variables de Entorno**:
   Si existe un archivo `.env` en la descarga, asegúrate de que esté en la raíz. Si no, puedes crear uno vacío para evitar advertencias de Next.js.

## Ejecución

Para iniciar la aplicación en modo desarrollo:
```bash
npm run dev
```
Luego, abre tu navegador y visita: `http://localhost:3000`

## Generar Versión de Producción
Si deseas crear una versión optimizada para desplegarla en un servidor:
```bash
npm run build
npm run start
```

---
**Nota**: Este proyecto utiliza Next.js 15, Tailwind CSS y ShadCN UI. No requiere de una base de datos externa para las funciones actuales de monitoreo simulado.