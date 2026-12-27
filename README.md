# EscleroNet V2.0

Laboratorio virtual del bosque esclerófilo chileno para estudiantes de Medicina Veterinaria.

## Uso

Red trófica interactiva con iconos por grupo, colores por compartimento, selección directa, arrastre de nodos, desplazamiento, zoom y vistas por nivel o circular. La vista inicial es focal. Red completa permite explorar todos los nodos. La pirámide es seleccionable; el catálogo, los filtros y las fichas permiten explorar las especies. La pestaña Exóticas e invasoras permite incluir/excluir los 16 taxones exóticos candidatos o domésticos. Las exclusiones se comparten entre las vistas. Análisis compara el escenario inicial y el actual y exporta un JSON.

## Actualizar GitHub Pages

1. Descomprime el ZIP en tu equipo.
2. Abre el repositorio existente https://github.com/recasichile/EscleroNet y entra a Code.
3. Add file > Upload files. Sube el contenido de la carpeta descomprimida, conservando las rutas assets/ y data/.
4. Confirma el commit (por ejemplo, “EscleroNet V2.0 — red trófica y pirámide interactiva”). Si Pages ya apunta a main / root, no cambies su configuración.
5. Espera el despliegue y abre https://recasichile.github.io/EscleroNet/ (si ves la versión anterior, recarga con Ctrl+F5).

Para prueba local: desde la raíz del proyecto ejecuta python -m http.server 8000 y abre http://localhost:8000. No abrir index.html directamente mediante file://, porque el navegador puede bloquear la carga de JSON. No se requieren librerías externas ni claves API.

## Datos

- 99 especies candidatas del inventario acordado: 19 primarios, 43 secundarios, 23 terciarios, 6 carroñeros, 8 descomponedores/detritívoros.
- BASE, CARRION y DETRITUS son compartimentos no taxonómicos; no cuentan como especies.
- Se mantienen los IDs de las especies que estaban en el inventario V0.1; los nuevos taxones utilizan NX.
- 311 vínculos candidatos. Se adaptó la matriz Excel 02 V0.1: se excluyeron taxones no incluidos en la delimitación, se agregaron las plantas en BASE, se representó el material muerto en CARRION/DETRITUS y se unificaron pares repetidos. Los IDs originales se conservan en original_ids. Se añadieron hipótesis por gremio y algunas relaciones explícitas nuevas, sin darles categoría validada.
- Todos los vínculos están pendientes. La chinita arlequín se mantiene sin vínculo específico candidato, para no forzar una relación.
- Inventario, presencia local, taxonomía, origen, invasividad, estados UICN/RCE, dieta e interacciones requieren verificación. “Otros” no equivale a “nativa verificada”.
- La posición trófica es didáctica; los consumidores pueden ocupar varios niveles.
- La simulación representa exclusión de nodos y pérdida de vínculos del modelo; no estima abundancia, biomasa, intensidad, probabilidades de extinción ni cascadas poblacionales. La pérdida de todos los recursos modelados es una alerta estructural.

## Archivos
- index.html, styles.css, app.js
- data/species.json, data/interactions.json
- assets/logo.webp

Desarrollado por Jorge Leichtle © 2026
