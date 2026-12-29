# EscleroNet V2.4.2
Laboratorio virtual del bosque esclerófilo chileno · Medicina Veterinaria.
Desarrollado por Jorge Leichtle © 2026.

## Actualizar en GitHub Pages desde V2.4.1

Este ZIP es un parche, no una instalación completa. Extraerlo y subir su contenido a la raíz del repositorio https://github.com/recasichile/EscleroNet (rama/carpeta publicada), manteniendo exactamente la ruta `assets/` de las dos imágenes nuevas.

### Reemplazar
- `index.html`, `bosque.html`, `ecosistema.html`: versión visible 2.4.2 y referencias de caché.
- `app.js`, `energia.js`: actualización de etiqueta de versión/caché, sin cambios en el modelo.
- `README.md`: historial e instrucciones.

### Añadir
- `bosque.css`, `bosque.js`: presentación y selector regional del módulo introductorio.
- `assets/bosque-esclerofilo-chile.jpg`: fotografía con atribución y licencia.
- `assets/mapa-regiones-chile.png`: base regional cartográfica, con atribución y licencia.

No borrar `data/`, `assets/logo.webp`, `styles.css`, `ecosistema.css`, `ecosistema.js`, `energia.css` ni los archivos existentes. El antiguo mapa pixel art puede permanecer sin uso. No subir el ZIP directamente, ni crear una carpeta V2.4.2 dentro de la raíz. Realizar commit y esperar GitHub Pages; refrescar con Ctrl+F5. Revisar la pestaña «¿Qué es el bosque esclerófilo chileno?» en un computador y en un teléfono.

## Mejoras 2.4.2
- Fotografía real de una ladera de bosque esclerófilo chileno, con crédito visible.
- Localizador regional interactivo con Coquimbo, Valparaíso, Metropolitana, O’Higgins, Maule, Ñuble y Biobío, selección por mapa o lista.
- Fichas regionales con ejemplos bibliográficos de pisos vegetacionales; distingue costa, interior y Andes.
- El mapa representa la ubicación de regiones, NO cobertura actual, área, altitudes ni distribución de taxones. Las fichas previas a 2018 usan la organización regional anterior de Ñuble; para delimitar pisos específicos se remite al catálogo cartográfico oficial.
- Se eliminaron los datos no validados de la ilustración de pixel art y se conservaron todos los módulos e inventario del simulador.
- Fotografía: S. Teillier, 2018, Wikimedia Commons, CC BY-SA 4.0 (versión redimensionada): https://commons.wikimedia.org/wiki/File:Bosque_esclerofilo-chile.jpg — https://creativecommons.org/licenses/by-sa/4.0/
- Base cartográfica administrativa: Plarenas, 2025, Wikimedia Commons, CC BY 4.0 (versión rasterizada y recorte visual desaturado): https://commons.wikimedia.org/wiki/File:Mapa-chile-bis.svg — https://creativecommons.org/licenses/by/4.0/
- Fuente de formaciones: fichas oficiales SIMBIO (pisos 41, 42, 43, 44, 46 y 47), Luebert y Pliscoff (2017). Metadato de cartografía oficial: https://geoportal.cl/geoportal/catalog/32581/pisos-vegetacionales-de-luebert-y-pliscoff-2017. No fue posible descargar la capa de polígonos durante la preparación; el mapa no es una capa SIG de vegetación.

## Historial

## Mejoras 2.4.1
- Botón **Inicio** en la primera posición de la navegación de todos los módulos. Permanece accesible en el desplazamiento horizontal de pestañas.
- Diagrama de caja blanca ampliado en las vistas general y energía: productores agregados caracterizados con peumo, quillay, litre y boldo; consumidores primarios, secundarios y terciarios con ejemplos del inventario; radiación solar, clima mediterráneo, respiración, ruta detrital, suelo y salidas.
- Controles de producción primaria neta (PPN) y eficiencia de transferencia trófica (5–20 %, 10 % de referencia didáctica). La producción de cada nivel se calcula como la producción anterior multiplicada por la eficiencia elegida. El complemento no se identifica íntegramente como calor: incluye energía de materia no consumida, excretas y gasto metabólico, sin estimar el reparto.
- Los cinco escenarios ambientales existentes se mantienen. Cada escenario tiene un valor inicial de PPN meramente ilustrativo (referencia 10.000; sequía 6.000; incendio 5.000; pastoreo intenso 7.500; restauración 11.000 unidades arbitrarias), siempre modificable. Estos números no provienen de una calibración ni de estudios de productividad del bosque; solo representan la dirección postulada para el ejercicio.
- Barril de Weiner (1992), con selección de consumidores del inventario, nombre científico en cursiva y un balance de 100 unidades ingeridas. Fracción metabolizable, producción neta y reparto de gasto entre actividad y mantenimiento modificables; el gasto termina principalmente como calor y no se vuelve a contar como una salida adicional.
- Enlace directo **Ver presupuesto energético** en las fichas de consumidores primarios/secundarios/terciarios y carroñeros. La analogía fisiológica fue formulada para aves y mamíferos; se usa con otros animales únicamente con intención educativa.
- Conserva las vistas de agua, carbono, nutrientes, las comparaciones cualitativas, los escenarios, las referencias, el mapa y la red.
- Conserva los 104 taxones candidatos, 3 compartimentos fijos y 347 interacciones candidatas, incluido el guanaco y los filtros de animales de producción e introducidos.

## Interpretación
La red y la caja blanca son módulos independientes. La cadena de cuatro niveles es una representación simplificada, no una afirmación de dieta, jerarquía fija de cada especie ni balance de campo. En el ejemplo P(n+1) = P(n) × eficiencia: P es producción neta y no energía ingerida. El presupuesto individual es un ejercicio de asignación, no una estimación de requerimientos energéticos o nutricionales de cada especie. No predice abundancia, mortalidad, transmisión, biomasa ni intensidad de vínculos. La materia puede reciclarse; la energía se disipa. La evidencia de interacciones del inventario aún está pendiente de validación V2.5.

## Comprobaciones de esta entrega
- Sintaxis de JavaScript y rutas locales verificadas contra la estructura del sitio V2.4.1, con assets e inventario existentes.
- Prueba de lógica de selección de las siete regiones y sincronización entre mapa y lista con DOM simulado.
- El entorno no tenía un navegador gráfico funcional; queda pendiente la comprobación visual de la publicación real de GitHub Pages.
