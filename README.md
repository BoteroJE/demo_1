# DistribuFlow — demo lista para Vercel

Demo frontend de un centro de operaciones para comercializadoras y distribuidoras. Funciona con HTML, CSS y JavaScript puros, por lo que no necesita instalar dependencias ni ejecutar un proceso de compilación.

## Qué incluye

- Dashboard con indicadores y ventas semanales.
- Inventario con búsqueda, filtros, alertas y reposición simulada.
- Pedidos con búsqueda, estados y avance del flujo.
- Creación de nuevos pedidos mediante un formulario.
- Vista comercial de clientes.
- Panel de analítica y recomendaciones.
- Exportación de inventario y pedidos a CSV.
- Tema claro y oscuro.
- Diseño responsive.
- Persistencia local mediante `localStorage`.
- Botón para restablecer todos los datos de demostración.

## Ejecutar en el computador

No se requiere `npm install`.

Puedes abrir `index.html` directamente en el navegador. Para una prueba más cercana a producción, inicia un servidor local:

```bash
python -m http.server 8080
```

Luego abre:

```text
http://localhost:8080
```

## Subir a Vercel desde GitHub

1. Crea un repositorio nuevo en GitHub.
2. Sube los cuatro archivos del proyecto:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `vercel.json`
3. En Vercel selecciona **Add New > Project**.
4. Importa el repositorio.
5. En **Framework Preset**, selecciona **Other** si Vercel no lo detecta automáticamente.
6. Deja vacío **Build Command**.
7. Usa `.` como **Output Directory**, o conserva el valor predeterminado.
8. Pulsa **Deploy**.

## Subir con Vercel CLI

Con la CLI instalada en tu equipo:

```bash
vercel
```

Para publicar la versión de producción:

```bash
vercel --prod
```

## Datos y alcance

Los datos se guardan únicamente en el navegador del visitante. No se comparten entre usuarios, navegadores ni dispositivos. La aplicación no contiene autenticación real, API, base de datos, facturación ni integración con World Office.

## Evolución sugerida

Esta demo sirve para validar la idea con una distribuidora. La siguiente versión podría incorporar FastAPI, PostgreSQL, usuarios por roles, trazabilidad, integración contable, rutas de entrega, cartera y sincronización de inventario.
