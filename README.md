# EscleroNet V2.4.1
Laboratorio virtual del bosque esclerófilo chileno · Medicina Veterinaria.
Desarrollado por Jorge Leichtle © 2026.

## Instalar en GitHub Pages
1. Extraer el ZIP. El paquete contiene el sitio completo, incluidas las carpetas `data/` y `assets/`.
2. Abrir el repositorio https://github.com/recasichile/EscleroNet, rama y carpeta que utiliza GitHub Pages (habitualmente `main` y raíz).
3. Subir los archivos y carpetas descomprimidos **a la raíz del repositorio**, conservando su estructura y reemplazando las versiones anteriores. No subir el ZIP ni crear otra carpeta V2.4.1 dentro del repositorio.
4. Confirmar los cambios (commit). Esperar la publicación y actualizar el navegador (Ctrl+F5).
5. Abrir https://recasichile.github.io/EscleroNet/ y comprobar que el botón **Inicio** y la pestaña **Funcionamiento del ecosistema** funcionan.

Si se actualiza desde la V2.4 y se prefiere subir únicamente los cambios: reemplazar `index.html`, `bosque.html`, `ecosistema.html`, `app.js`, `styles.css`, `ecosistema.js` y `README.md`; añadir `energia.js` y `energia.css`. No modificar ni borrar las carpetas `assets/` y `data/`, ni el archivo `ecosistema.css`.

También puede probarse localmente con `python -m http.server 8000` en la raíz extraída y abriendo http://localhost:8000. No abrir los HTML por doble clic porque utilizan fetch de JSON. El botón Inicio lleva deliberadamente a la URL pública especificada.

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

## Comprobaciones de entrega
- Sintaxis de los tres archivos JavaScript y rutas HTML locales; botón de inicio presente en las tres páginas.
- Pruebas de lógica con DOM simulado: 25 combinaciones de vistas y escenarios, 17 compartimentos de la nueva caja blanca, sliders, selección de consumidor, enlace desde ficha, reinicio y referencias.
- Pruebas de conservación del presupuesto de 100 unidades para todas las combinaciones de los incrementos de los tres controles.
- Verificación de datos sin cambios respecto de la V2.4: 104 taxones, 347 conexiones candidatas, filtros, guanaco y pestañas de red.
- No se dispuso de navegador gráfico en el entorno de desarrollo. Queda pendiente comprobar la presentación visual y la experiencia en GitHub Pages (incluido móvil).

## Archivos
- `index.html`, `app.js`, `styles.css`: red, pirámide, catálogo, filtros y análisis.
- `bosque.html`: descripción del bosque esclerófilo.
- `ecosistema.html`, `ecosistema.js`, `ecosistema.css`: caja blanca, escenarios y ciclos.
- `energia.js`, `energia.css`: caja blanca ampliada y presupuesto energético.
- `data/species.json`, `data/interactions.json`: inventario y matriz candidata.
- `assets/logo.webp`, `assets/mapa-bosque-esclerofilo.webp`: identidad y mapa.
