# Guía de Ejecución Local - FortiLink Dash

Sigue estos pasos para configurar y ejecutar este panel de gestión en tu computador:

## 1. Descarga del Proyecto
1. En la interfaz de Firebase Studio, haz clic en el botón de **Download** (o Exportar).
2. El navegador descargará un archivo `.zip`. **Por defecto, este archivo se encontrará en tu carpeta de "Descargas" (Downloads)**.

## 2. Requisitos Previos
1. **Node.js**: Descarga e instala la versión LTS desde [nodejs.org](https://nodejs.org/).
2. **Editor de Código**: Se recomienda usar [VS Code](https://code.visualstation.com/).

## 3. Instalación y Configuración
1. **Descompresión**: Extrae el contenido del archivo ZIP en una carpeta de tu elección.
2. **Terminal**: Abre una terminal (o consola) en esa carpeta.
3. **Instalación de Dependencias**:
   Ejecuta el siguiente comando para instalar todas las librerías necesarias (Next.js, Tailwind, Radix UI, etc.):
   ```bash
   npm install
   ```

## 4. Ejecución
Para iniciar la aplicación en modo desarrollo:
```bash
npm run dev
```
Luego, abre tu navegador y visita: `http://localhost:9002` (o el puerto que indique la consola).

## 5. Generar Versión de Producción
Si deseas crear una versión optimizada para desplegarla en un servidor:
```bash
npm run build
npm run start
```

---
**Nota**: Este proyecto utiliza Next.js 15 y Tailwind CSS. No requiere de una base de datos externa para las funciones actuales de monitoreo simulado.