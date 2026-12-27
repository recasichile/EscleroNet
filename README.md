# EscleroNet V2.4
Laboratorio virtual del bosque esclerófilo chileno · Medicina Veterinaria.
Desarrollado por Jorge Leichtle © 2026.

## Instalar en GitHub Pages
1. Extraer el ZIP. Contiene todos los archivos necesarios: no es un parche.
2. Abrir el repositorio EscleroNet, rama y carpeta utilizadas por GitHub Pages (habitualmente `main` y raíz).
3. Subir los archivos de la raíz y las carpetas `assets/` y `data/`, **conservando su estructura y reemplazando las versiones anteriores**. No subir el ZIP comprimido ni crear una carpeta V2.4 dentro del repositorio.
4. Confirmar los cambios (commit). Esperar la publicación de Pages y actualizar la página (Ctrl+F5).
5. Abrir `index.html`, `bosque.html` y `ecosistema.html` a través del mismo sitio.

También puede probarse localmente con `python -m http.server 8000` en la raíz de los archivos extraídos y abriendo http://localhost:8000. No abrir el HTML por doble clic: la red usa fetch de archivos JSON.

## Qué cambia
- Nueva pestaña **Funcionamiento del ecosistema**: modelo conceptual de caja blanca con entradas de energía y materia, procesos y almacenamiento internos, salidas y transferencias.
- Cinco vistas interactivas: visión general, energía, agua, carbono y nutrientes (rutas de N y P).
- Cinco condiciones: referencia, sequía prolongada, incendio reciente, pastoreo intenso, restauración ecológica exitosa hipotética. Selección de compartimentos y comparación de seis indicadores cualitativos.
- Preguntas de reflexión, mecanismos de cada vínculo conceptual, citas y supuestos.
- Página introductoria: acceso al módulo nuevo y ajustes puntuales de referencias y enlaces a pisos vegetacionales oficiales. Se mantiene el mapa ilustrativo original y sus advertencias.
- Inventario integrado: 104 taxones candidatos más 3 compartimentos fijos, 347 interacciones candidatas. Incluye guanaco (nativo y presente de inicio) y cuatro animales de producción con controles independientes.
- No se altera la matriz de interacciones V2.3 ni la estética principal.

## Interpretación y límites
La red trófica y la caja blanca son módulos independientes. Cambiar escenarios ambientales no elimina especies automáticamente ni predice abundancia, mortalidad, transmisión de patógenos o intensidad de enlaces. Las flechas no están ponderadas, las direcciones son hipótesis didácticas, no resultados de una ecuación calibrada. El mapa no es cartografía oficial. La revisión taxonómica, de distribución, estado de conservación y evidencia por vínculo corresponde a la V2.5.

## Archivos
- index.html, app.js, styles.css: red, pirámide, catálogo, filtros y análisis
- bosque.html: módulo introductorio
- ecosistema.html, ecosistema.js, ecosistema.css: caja blanca y escenarios
- data/species.json, data/interactions.json: inventario y matriz candidatos
- assets/logo.webp, assets/mapa-bosque-esclerofilo.webp: identidad y mapa

## Comprobaciones de entrega
- JavaScript: sintaxis de ambos módulos y pruebas de lógica con DOM simulado.
- Comprobación de identificadores, integridad de 347 vínculos, filtros de ganado e introducidas, inclusión del guanaco, selección focal del puma y restauración.
- Se probaron las 25 combinaciones de vistas × escenarios y la selección de todos los compartimentos, las tarjetas de comparación, los identificadores de citas y el reinicio del módulo.
- Se verificaron las rutas locales de HTML y que las flechas no crucen compartimentos no conectados en sus coordenadas de diseño.
- No fue posible ejecutar un navegador gráfico en el entorno de desarrollo. Queda pendiente la comprobación visual y funcional en GitHub Pages, especialmente en móvil.
