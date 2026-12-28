'use strict';
(() => {
const $=id=>document.getElementById(id);
const S={A:[160,64],B:[480,64],C:[800,64],D:[160,182],E:[480,182],F:[800,182],G:[160,326],H:[480,326],I:[800,326],J:[160,497],K:[480,497],L:[800,497]};
const colors={energy:'#bf7833',matter:'#739c3c',water:'#5188ac',carbon:'#657b64',nutrients:'#9272ac',organisms:'#a16b4b'};
const names={energy:'Energía',matter:'Materia orgánica / inorgánica',water:'Agua',carbon:'Carbono',nutrients:'Nutrientes',organisms:'Movimiento de organismos'};
const refs=[
 ['OpenStax. Biology 2e. §46.2, Energy Flow through Ecosystems.','https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems','Principios de transferencia de energía y niveles tróficos.'],
 ['OpenStax. Biology 2e. §46.3, Biogeochemical Cycles.','https://openstax.org/books/biology-2e/pages/46-3-biogeochemical-cycles','Ciclos del agua, carbono, nitrógeno y fósforo.'],
 ['Miranda, A., Lara, A., Altamirano, A., Di Bella, C., González, M. E. y Camarero, J. J. (2020). Forest browning trends in response to drought in a highly threatened mediterranean landscape of South America. Ecological Indicators, 115, 106401.','https://doi.org/10.1016/j.ecolind.2020.106401','Chile central: algunos bosques mostraron pérdida de verdor durante la megasequía; la respuesta no fue uniforme.'],
 ['Castillo, M. E., Garfias, R. y Plaza, Á. (2021). Effects of fire on forest communities and sclerophyllous scrubs in Central Chile as a basis for the formulation of restoration guidelines. Forestist, 71(1), 9–17.','https://doi.org/10.5152/forestist.2020.20042','Daños iniciales de vegetación, suelo y transporte de agua, con recuperación variable.'],
 ['Gómez-Fernández, N. A., Smith-Ramírez, C., Delpiano, C. A., Miranda, A., Vásquez, I. A. y Becerra, P. I. (2023). Facilitation by pioneer trees and herbivore exclusion allow regeneration of woody species in the semiarid ecosystem of central Chile. Applied Vegetation Science, 26, e12741.','https://doi.org/10.1111/avsc.12741','Experimento de exclusión de herbívoros y facilitación por árboles pioneros en sabanas degradadas cercanas a bosque nativo: evidencia contextual para regeneración, no para todos los sitios ni exclusivamente ganado.'],
 ['Espinoza, S. E., Yañez, M. A., Martínez, E. E., Carrasco-Benavides, M. R., Vaswani, S. A., Gajardo, J. y Magni, C. R. (2021). Influence of provenance origin on the early performance of two sclerophyllous Mediterranean species established in burned drylands. Scientific Reports, 11, 6212.','https://doi.org/10.1038/s41598-021-85599-3','Establecimiento de plantas en secano incendiado bajo manejo experimental; la recuperación depende de las condiciones locales.'],
 ['SIMBIO. Ecosistema terrestre: bosque esclerófilo mediterráneo costero de <i>Cryptocarya alba</i> – <i>Peumus boldus</i>.','https://simbio.mma.gob.cl/Ecosistemas/Details/42','Contexto territorial y piso vegetacional; no es un mapa de cobertura actual continua.'],
 ['SIMBIO. Ecosistema terrestre: bosque esclerófilo mediterráneo andino de <i>Lithraea caustica</i> – <i>Lomatia hirsuta</i>.','https://simbio.mma.gob.cl/Ecosistemas/VistaImpresion/47','Ejemplo de formación esclerófila del centro-sur.'],
 ['Weiner, J. (1992). Physiological limits to sustainable energy budgets in birds and mammals: Ecological implications. Trends in Ecology &amp; Evolution, 7(11), 384–388.','https://doi.org/10.1016/0169-5347(92)90009-Z','Modelo de asignación energética individual: ingreso, procesamiento, reservas, calor, trabajo y tejidos. Adaptación didáctica, sin parámetros fisiológicos específicos.']
];
const R=ids=>ids.map(id=>'<a class="eco-reference-link" href="#eco-ref-'+id+'">['+id+']</a>').join('');
// Slots represent locations on the conceptual diagram, not physical habitat positions.
const n=(slot,label,icon,type,key,description,refs=[])=>({slot,label,icon,type,key,description,refs});
const e=(from,to,type,mechanism,path)=>({from,to,type,mechanism,path});
const layers={
 overview:{label:'Visión general',description:'Conecta las entradas del ambiente con los compartimentos vivos, los recursos del suelo y las salidas hacia el exterior.',default:'D',types:['energy','matter','organisms'],nodes:[
  n('A','Radiación solar','☀️','energy','solar','La luz es la principal fuente de energía de este ecosistema terrestre; su energía no vuelve al sol.',[1]),
  n('B','Agua, CO₂ y minerales','🌧️','matter','matterInput','Precipitación, intercambios de gases y aportes de sustancias desde el exterior. El agua y los nutrientes condicionan la productividad.',[2]),
  n('C','Ingreso de organismos','🦋','organisms','arrival','Inmigración, dispersión de semillas o entrada de animales. La conectividad del paisaje condiciona estos movimientos.'),
  n('D','Vegetación basal','🌳','matter','production','La vegetación fotosintetiza y transforma energía solar en energía química incorporada a biomasa; toma agua y nutrientes del ambiente. Se mantiene como compartimento agregado, no como catálogo de plantas.',[1,2]),
  n('E','Consumidores y carroñeros','🐇','organisms','food','Herbívoros, omnívoros, depredadores y carroñeros incorporan energía y elementos al comer. Estos recursos sostienen metabolismo, crecimiento y reproducción; dependen de acceso y dieta.',[1]),
  n('F','Descomponedores','🍄','nutrients','decomp','Hongos y bacterias degradan materia orgánica; los detritívoros fragmentan restos y facilitan su procesamiento.',[2]),
  n('G','Suelo: agua y nutrientes','🪨','nutrients','soil','El suelo almacena agua, minerales y materia orgánica. La disponibilidad de estos recursos varía según humedad, estructura y actividad biológica.',[2]),
  n('H','Restos y excretas','🍂','matter','litter','Hojarasca, cadáveres y excretas transfieren materia y energía química a las rutas detritales. Las reservas pueden acumularse o perderse según las entradas y la descomposición.',[1,2]),
  n('I','Metabolismo y respiración','🫁','energy','respiration','Productores, consumidores y descomponedores respiran: intercambian gases y liberan calor. La respuesta del metabolismo total depende de organismos y condiciones.',[1,2]),
  n('J','Exportación de materia','💧','matter','erosion','Agua, sedimentos y materiales disueltos pueden salir del área; también se exporta materia en biomasa que abandona el sistema.',[2]),
  n('K','Salida de organismos','🦅','organisms','movement','Los organismos pueden abandonar el área por desplazamiento o dispersión; transportan materia y energía química.'),
  n('L','Calor y gases','🌡️','energy','respiration','El calor se disipa hacia el ambiente; el CO₂ producido por respiración vuelve a la atmósfera. No significa que el calor se recicle como nutriente.',[1,2])
 ],edges:[
  e('A','D','energy','Radiación → fotosíntesis','M160 103 V143'),
  e('B','D','matter','CO₂ y aportes hídricos → vegetación','M445 103 V125 H208 V143'),
  e('B','G','matter','Aporte hídrico y mineral → suelo','M515 103 V117 H45 V326 H62'),
  e('C','E','organisms','Ingreso de organismos al compartimento animal','M800 103 V127 H555 V143'),
  e('D','E','energy','Consumo vegetal: energía química y materia (color de la flecha según flujo dominante representado)','M258 182 H382'),
  e('D','H','matter','Hojarasca y restos vegetales','M210 221 V248 H410 V287'),
  e('E','H','matter','Excretas y mortalidad','M480 221 V287'),
  e('H','F','matter','Restos orgánicos → descomposición y detritivoría','M578 310 H645 V182 H702'),
  e('F','G','matter','Mineralización → nutrientes disponibles','M800 221 V264 H160 V287'),
  e('G','D','matter','Absorción radicular: agua y nutrientes','M160 287 V221'),
  e('F','I','energy','Respiración de descomponedores; también respiran productores y consumidores','M835 221 V287'),
  e('E','K','organisms','Salida por movimiento y dispersión','M520 221 V238 H610 V435 H480 V458'),
  e('G','J','matter','Escorrentía, lixiviación y sedimentos','M160 365 V458'),
  e('I','L','energy','Disipación de calor y retorno de gases al exterior','M800 365 V458')
 ]},
 energy:{label:'⚡ Energía',description:'La energía entra principalmente como luz, se transfiere químicamente en la red y termina disipándose como calor; no forma un ciclo.',default:'D',types:['energy'],nodes:[
  n('A','Luz solar','☀️','energy','solar','Radiación disponible para los productores. No representa energía absorbida en unidades físicas.',[1]),
  n('C','Biomasa importada','🦋','energy','arrival','El ingreso de organismos y materia orgánica puede transportar energía química al sistema.',[1]),
  n('D','Producción primaria','🌿','energy','production','La fotosíntesis fija carbono utilizando energía solar; parte de la energía incorporada se utiliza en respiración y la restante queda en producción neta.',[1]),
  n('E','Consumo y depredación','🐆','energy','food','La energía química de los alimentos sostiene la actividad, el mantenimiento y la producción de biomasa animal.',[1]),
  n('F','Materia orgánica muerta','🍂','energy','litter','Restos de plantas y animales, cadáveres y excretas conservan energía química aprovechable por detritívoros y descomponedores.',[1]),
  n('H','Respiración y metabolismo','🫁','energy','respiration','Todos los niveles tróficos usan energía química y liberan calor. La energía disponible para el siguiente nivel depende de asimilación y producción, no de una regla fija del 10 %.',[1]),
  n('I','Descomposición','🍄','energy','decomp','Descomponedores y detritívoros procesan materia orgánica y usan parte de su energía para metabolismo y crecimiento.',[1]),
  n('J','Biomasa exportada','🦅','energy','movement','Organismos y materiales orgánicos pueden transportar energía química fuera del límite del bosque.'),
  n('K','Calor al ambiente','🌡️','energy','respiration','El calor se disipa y no es reutilizado como energía química por los productores.',[1])
 ],edges:[
  e('A','D','energy','Entrada de energía solar','M160 103 V143'),
  e('C','E','energy','Importación de biomasa o alimentos','M800 103 V126 H480 V143'),
  e('D','E','energy','Herbivoría y consumo de productos vegetales','M258 182 H382'),
  e('D','F','energy','Restos vegetales que conservan energía química','M190 221 V253 H765 V221'),
  e('E','F','energy','Mortalidad y excretas con energía química','M578 182 H702'),
  e('F','I','energy','Consumo y degradación de materia orgánica muerta','M800 221 V287'),
  e('D','H','energy','Respiración vegetal','M160 221 V326 H382'),
  e('E','H','energy','Respiración de consumidores','M480 221 V287'),
  e('I','H','energy','Respiración de descomponedores','M702 326 H578'),
  e('E','J','energy','Exportación de biomasa animal','M420 221 V270 H290 V417 H160 V458'),
  e('H','K','energy','Disipación de calor','M480 365 V458')
 ]},
 water:{label:'💧 Agua',description:'Sigue el agua desde la precipitación, su almacenamiento y uso por organismos, hasta el retorno a la atmósfera o la salida del bosque.',default:'G',types:['water'],nodes:[
  n('A','Precipitación','🌧️','water','waterInput','La lluvia aporta agua principalmente durante la estación fría en el clima mediterráneo chileno.',[2,7]),
  n('D','Intercepción vegetal','🌳','water','production','Una parte de la lluvia queda retenida en hojas y ramas; otra llega al suelo. La proporción depende de la estructura de la cubierta y de la lluvia.',[2]),
  n('E','Absorción y uso biológico','🌱','water','waterUptake','Las raíces toman agua del suelo; los animales la obtienen de alimento y bebida y la pierden por respiración, excreción y otros procesos.',[2]),
  n('F','Agua en superficie','🏞️','water','runoff','El agua presente en la superficie puede evaporarse, infiltrarse o escurrir.',[2]),
  n('G','Humedad del suelo','💧','water','soil','El agua se infiltra y ocupa poros del suelo. La humedad disponible depende del ingreso, la retención y las pérdidas.',[2]),
  n('H','Evaporación y transpiración','🌬️','water','evapotrans','Agua de la vegetación, superficies y suelo retorna al aire como vapor. La transpiración puede disminuir durante sequía aunque aumente la demanda atmosférica.',[2]),
  n('I','Drenaje profundo','🪨','water','recharge','Parte del agua infiltrada percola; puede contribuir a recarga fuera del límite superficial del bosque.',[2]),
  n('J','Vapor a la atmósfera','☁️','water','evapotrans','Fuera del bosque ocurre transporte atmosférico, condensación y nuevas precipitaciones: el ciclo del agua continúa a escala regional.',[2]),
  n('K','Recarga / flujo subterráneo','💦','water','recharge','El agua puede salir de la zona radicular y seguir trayectorias subterráneas.',[2]),
  n('L','Escorrentía hacia cauces','🌊','water','runoff','La escorrentía exporta agua y puede transportar sedimentos y nutrientes. Depende de intensidad de lluvia, suelo y cobertura.',[2,4])
 ],edges:[
  e('A','D','water','Precipitación interceptada por el dosel','M160 103 V143'),
  e('A','F','water','Lluvia directa a la superficie','M208 103 V122 H800 V143'),
  e('D','G','water','Goteo / flujo de tronco e infiltración','M160 221 V287'),
  e('F','G','water','Infiltración desde la superficie','M760 221 V250 H210 V287'),
  e('G','E','water','Absorción radicular','M258 310 H326 V182 H382'),
  e('E','H','water','Transpiración y otras pérdidas de agua','M480 221 V287'),
  e('D','H','water','Evaporación del agua interceptada','M195 221 V268 H445 V287'),
  e('G','H','water','Evaporación del suelo','M258 326 H382'),
  e('G','I','water','Percolación a capas profundas','M160 365 V389 H800 V365'),
  e('H','J','water','Vapor retorna a la atmósfera','M445 365 V430 H160 V458'),
  e('I','K','water','Recarga / flujo subterráneo','M775 365 V438 H480 V458'),
  e('F','L','water','Escorrentía fuera del sistema','M898 182 H926 V497 H898')
 ]},
 carbon:{label:'🌿 Carbono',description:'La fotosíntesis incorpora carbono; se almacena en biomasa y suelo, se transfiere en la red y vuelve a la atmósfera o sale en materia.',default:'D',types:['carbon'],nodes:[
  n('A','CO₂ atmosférico','☁️','carbon','atmosphere','La atmósfera aporta CO₂. El ecosistema puede actuar como fuente o sumidero neto dependiendo del balance de flujos.',[2]),
  n('C','Materia orgánica entrante','🍂','carbon','arrival','Organismos y material orgánico que llegan pueden aportar carbono al área.',[2]),
  n('D','Fotosíntesis y biomasa vegetal','🌳','carbon','production','El carbono del CO₂ se incorpora a compuestos orgánicos por fotosíntesis, y parte se almacena en tejidos.',[2]),
  n('E','Biomasa animal','🐇','carbon','food','El carbono orgánico se incorpora a tejidos animales a través de la alimentación y se transfiere mediante depredación y carroñeo.',[2]),
  n('F','Restos y excretas','🍂','carbon','litter','Mortalidad, hojarasca y excreción trasladan carbono de biomasa a materia orgánica muerta.',[2]),
  n('G','Carbono del suelo','🪨','carbon','soilCarbon','Parte del carbono permanece como materia orgánica del suelo; el stock depende de entradas, descomposición, erosión y tiempo.',[2]),
  n('H','Respiración biológica','🫁','carbon','respiration','La respiración de vegetación, fauna y microorganismos devuelve CO₂ a la atmósfera.',[2]),
  n('I','Descomposición','🍄','carbon','decomp','Los microorganismos procesan materia orgánica; una fracción del carbono se libera por respiración y otra puede permanecer en el suelo.',[2]),
  n('J','Carbono exportado','💧','carbon','erosion','El carbono puede salir en sedimentos, compuestos disueltos y biomasa exportada.',[2]),
  n('K','CO₂ a la atmósfera','🌫️','carbon','co2','La respiración libera CO₂; durante un incendio también se emite carbono por combustión. No se calcula aquí un balance neto.',[2,4]),
  n('L','Emisiones por incendio','🔥','carbon','combustion','Vía adicional durante un incendio: la combustión dentro del bosque libera parte del carbono orgánico en gases y partículas hacia el exterior. En referencia sin fuego activo esta ruta está inactiva.',[2,4])
 ],edges:[
  e('A','D','carbon','Fijación de CO₂ en la fotosíntesis','M160 103 V143'),
  e('C','F','carbon','Ingreso de materia orgánica','M800 103 V143'),
  e('D','E','carbon','Transferencia de carbono mediante alimentación','M258 182 H382'),
  e('D','F','carbon','Hojarasca y mortalidad vegetal','M190 221 V250 H750 V221'),
  e('E','F','carbon','Restos y excreción animal','M578 182 H702'),
  e('F','I','carbon','Descomposición de materia orgánica','M800 221 V287'),
  e('I','G','carbon','Incorporación y retención de carbono orgánico en el suelo','M800 365 V393 H160 V365'),
  e('D','H','carbon','Respiración vegetal','M160 221 V270 H430 V287'),
  e('E','H','carbon','Respiración animal','M480 221 V287'),
  e('I','H','carbon','Respiración microbiana','M702 326 H578'),
  e('G','J','carbon','Transporte fuera del bosque','M160 365 V458'),
  e('H','K','carbon','Retorno del CO₂ a la atmósfera','M480 365 V458'),
  e('F','L','carbon','Combustión de biomasa y restos si ocurre fuego','M898 182 H926 V497 H898')
 ]},
 nutrients:{label:'🍄 Nutrientes',description:'Nitrógeno y fósforo circulan en el suelo y los seres vivos, con entradas y pérdidas. Se representan rutas simplificadas, no todos los estados químicos.',default:'G',types:['nutrients'],nodes:[
  n('A','Deposición y fijación de N','🌧️','nutrients','notAssessed','El nitrógeno entra por deposición y fijación biológica; no todas las plantas fijan nitrógeno. La fijación la realizan ciertos microorganismos.',[2]),
  n('C','Material parental / aportes','🪨','nutrients','notAssessed','El fósforo puede liberarse por meteorización de minerales; otros aportes incluyen material trasladado desde el exterior.',[2]),
  n('D','Absorción por vegetación','🌱','nutrients','production','Las plantas incorporan formas disponibles de nitrógeno y fósforo, necesarias para crecimiento y funciones celulares.',[2]),
  n('E','Consumidores','🐭','nutrients','food','Nutrientes pasan de las plantas a herbívoros y de éstos a otros consumidores. Regresan al ambiente mediante excreción y mortalidad.',[2]),
  n('F','Restos y excretas','🍂','nutrients','litter','La materia orgánica contiene nitrógeno y fósforo que pueden volver al suelo durante su transformación.',[2]),
  n('G','Nutrientes disponibles','🧪','nutrients','nutrientPool','Reservorio de formas minerales accesibles a plantas y microorganismos. Su disponibilidad depende de mineralización, absorción, inmovilización y pérdidas.',[2]),
  n('I','Mineralización','🍄','nutrients','decomp','Hongos y bacterias transforman materia orgánica; liberan nutrientes, mientras otros microorganismos también pueden inmovilizarlos.',[2]),
  n('J','Pérdida por erosión / lixiviación','💧','nutrients','erosion','Nutrientes se exportan disueltos o unidos a partículas; nitratos y fosfatos tienen movilidad diferente.',[2,4]),
  n('K','Pérdidas gaseosas de N','🌬️','nutrients','notAssessed','Procesos como la desnitrificación pueden devolver nitrógeno a la atmósfera. No se representa un ciclo gaseoso equivalente para el fósforo.',[2]),
  n('L','Exportación de biomasa','🦅','nutrients','movement','El movimiento de organismos y extracción de biomasa puede exportar nutrientes. No se estima cantidad.')
 ],edges:[
  e('A','G','nutrients','Deposición y fijación: entradas de nitrógeno al sistema','M85 103 V120 H45 V326 H62'),
  e('C','G','nutrients','Aporte mineral por meteorización y deposición','M800 103 V122 H930 V390 H160 V365'),
  e('G','D','nutrients','Absorción por las raíces','M160 287 V221'),
  e('D','E','nutrients','Transferencia a consumidores','M258 182 H382'),
  e('D','F','nutrients','Hojarasca y mortalidad vegetal','M210 221 V250 H755 V221'),
  e('E','F','nutrients','Mortalidad y excreción','M578 182 H702'),
  e('F','I','nutrients','Descomposición de restos','M800 221 V287'),
  e('I','G','nutrients','Mineralización y retorno al suelo','M702 326 H258'),
  e('G','J','nutrients','Exportación por escorrentía, erosión o lixiviación','M160 365 V458'),
  e('G','K','nutrients','Transformaciones microbianas y salida de gases de nitrógeno','M200 365 V417 H480 V458'),
  e('E','L','nutrients','Exportación de organismos con nutrientes','M480 221 V270 H630 V432 H800 V458')
 ]}
};
const labels={down:'↓ Disminución probable',up:'↑ Aumento probable',uncertain:'? Variable / incierto',base:'— Referencia / sin hipótesis'};
const h=(direction,explanation,refs=[])=>({direction,explanation,refs});
const metrics=[
 ['production','Producción vegetal','Biomasa nueva y captura de energía solar.'],
 ['soil','Humedad del suelo','Agua disponible para la biota.'],
 ['food','Recursos para fauna','Disponibilidad potencial de alimento; no abundancia animal.'],
 ['decomp','Actividad descomponedora','Procesamiento biológico de materia orgánica.'],
 ['soilCarbon','Carbono almacenado en suelo','Reserva, no flujo; depende del horizonte temporal.'],
 ['erosion','Exportación erosiva de materia','Pérdida de sedimentos y materiales asociados.']
];
const scenarios={
 reference:{label:'Bosque de referencia',short:'Condiciones habituales',icon:'🌳',assumption:'Bosque conceptual con estacionalidad mediterránea, sin perturbación excepcional. No representa un sitio ideal, una situación medida ni una condición prístina.',refs:[7,8],question:'¿Por qué la energía requiere una entrada continua, mientras que los nutrientes pueden volver a estar disponibles para los productores?',responses:{}},
 drought:{label:'Sequía prolongada',short:'Déficit hídrico',icon:'☀️',assumption:'Menor precipitación durante un periodo prolongado, sin incendio simultáneo. El efecto depende de la humedad local, duración, refugios y tolerancia de las especies.',refs:[3],question:'Si disminuye la producción vegetal, ¿cómo cambiarían los recursos de consumidores primarios? ¿Qué datos necesitarías para evaluar después a los depredadores?',responses:{
 waterInput:h('down','Menor ingreso de agua por el supuesto del escenario.',[3]),soil:h('down','Menor recarga de humedad y mayor estrés hídrico.', [3]),waterUptake:h('down','La menor disponibilidad de agua puede limitar la absorción.',[2,3]),production:h('down','El estrés hídrico puede reducir crecimiento y actividad fotosintética; no ocurre igual en todos los lugares.',[3]),food:h('down','Puede disminuir la oferta de tejidos, frutos y semillas dependientes de productividad; la respuesta de presas y depredadores no se calcula.',[3]),decomp:h('uncertain','La humedad limita la actividad microbiana, pero pueden ocurrir pulsos de descomposición al rehumedecerse el suelo.',[2]),litter:h('uncertain','Puede aumentar la caída de hojas y mortalidad, pero reducirse la producción nueva y variar la tasa de acumulación.',[3]),respiration:h('uncertain','El efecto neto depende de temperatura, biomasa y disponibilidad de humedad.',[2]),runoff:h('uncertain','Menos lluvia puede disminuir el volumen anual; los eventos intensos pueden mantener o incrementar escorrentía puntual.',[2]),recharge:h('down','Bajo el supuesto de menor precipitación y sin compensación por otros ingresos, se espera menor recarga.',[2]),evapotrans:h('uncertain','La demanda atmosférica puede aumentar mientras la transpiración real disminuye por falta de agua.',[2]),soilCarbon:h('uncertain','Menores entradas vegetales y posible ralentización de la descomposición tienen efectos contrapuestos.',[2,3]),erosion:h('uncertain','Menor cobertura puede exponer suelo; el arrastre efectivo depende de tormentas, pendiente y estructura.',[2,3]),co2:h('uncertain','No se conoce el balance de respiración, fotosíntesis y otros flujos.',[2]),nutrientPool:h('uncertain','La humedad modifica mineralización, absorción y pérdidas; no se supone un cambio neto universal.',[2])
 }},
 fire:{label:'Incendio reciente',short:'Pérdida de cobertura',icon:'🔥',assumption:'Incendio que consume parte de la cubierta y hojarasca. Se considera el periodo inmediatamente posterior y primeras lluvias; no una trayectoria de recuperación definida.',refs:[4],question:'¿Por qué aumenta la posibilidad de pérdida de suelo después de un incendio y por qué la ceniza no equivale necesariamente a mayor fertilidad a largo plazo?',responses:{
 production:h('down','Pérdida de biomasa fotosintética y cubierta tras el fuego; rebrote y regeneración pueden cambiar el efecto con el tiempo.',[4]),soil:h('uncertain','La menor cobertura puede aumentar exposición y alterar infiltración; la humedad posterior depende de lluvia, suelo y severidad.',[4]),food:h('down','La pérdida inmediata de cobertura y recursos puede reducir alimento y refugio para parte de la fauna; algunas especies aprovechan áreas abiertas.',[4]),decomp:h('uncertain','La severidad del fuego, el suelo y la humedad condicionan la comunidad descomponedora.',[4]),litter:h('uncertain','El fuego consume hojarasca, pero la mortalidad posterior puede aportar nuevos restos.',[4]),soilCarbon:h('uncertain','La combustión y erosión pueden reducir reservas; la formación de carbón y los daños variables impiden fijar una respuesta universal.',[2,4]),erosion:h('up','Con lluvias posteriores, la pérdida de cubierta puede aumentar la susceptibilidad a erosión y arrastre.',[4]),runoff:h('up','Tras incendios con daño al suelo, las lluvias pueden generar mayor escorrentía; depende de severidad, repelencia al agua y pendiente.',[4]),recharge:h('uncertain','La alteración inicial de infiltración y la menor transpiración pueden producir respuestas distintas.',[4]),waterUptake:h('down','Menor cubierta viva puede reducir absorción y uso vegetal inmediatos.',[4]),evapotrans:h('uncertain','Puede disminuir la transpiración por pérdida de dosel y modificar la evaporación del suelo expuesto.',[4]),co2:h('uncertain','La emisión de combustión aumenta durante el fuego; el flujo neto posterior no se estima.',[2,4]),combustion:h('up','Se activa la vía de emisión durante el fuego; la pérdida es dependiente de severidad.',[4]),respiration:h('uncertain','Las emisiones de combustión no equivalen a respiración; el metabolismo posterior depende de biomasa y daño.',[4]),nutrientPool:h('uncertain','Las cenizas pueden aportar formas minerales, mientras volatilización, erosión y lixiviación pueden causar pérdidas.',[2,4])
 }},
 grazing:{label:'Pastoreo intenso',short:'Presión de ganado',icon:'🐐',assumption:'Presión sostenida de herbívoros domésticos en un sitio con escasa recuperación vegetal. Es un supuesto separado del filtro de ganado de la red, no una evaluación de toda ganadería.',refs:[5],question:'¿Cómo distinguirías los beneficios de las excretas de los riesgos de sobrepastoreo? ¿Qué medirías antes de sugerir una reducción de carga ganadera?',responses:{
 production:h('down','El consumo y ramoneo sostenidos pueden limitar el establecimiento y la regeneración de plantas; no se asume el mismo efecto en toda intensidad de pastoreo.',[5]),soil:h('uncertain','El pisoteo puede compactar el suelo y alterar la infiltración; la respuesta depende del sustrato y la carga.'),food:h('uncertain','La extracción vegetal puede reducir recursos para herbívoros nativos, pero la disponibilidad de presas y subsidios domésticos puede variar.'),decomp:h('uncertain','Las excretas agregan recursos orgánicos, mientras cambios de humedad y compactación pueden modificar su procesamiento.',[2]),litter:h('uncertain','Hay aporte de heces pero también reducción posible de restos vegetales; no se estima el balance.'),soilCarbon:h('uncertain','Entradas de excretas, reducción de vegetación y cambios de suelo pueden generar efectos contrapuestos.'),erosion:h('up','Bajo el supuesto de pérdida de cobertura y pisoteo intenso, aumenta el riesgo de arrastre en lluvias; no se cuantifica.'),runoff:h('uncertain','Puede aumentar en suelos compactados; la respuesta depende de cobertura, pendiente y lluvia.'),recharge:h('uncertain','Depende de cambios de infiltración, demanda vegetal y condiciones de lluvia.'),nutrientPool:h('uncertain','Las excretas pueden concentrar nutrientes localmente; también hay extracción y pérdidas.'),movement:h('uncertain','Los desplazamientos de fauna y ganado dependen de manejo, cercos y acceso al agua; no se deducen automáticamente.')
 }},
 restoration:{label:'Restauración ecológica',short:'Recuperación gradual',icon:'🌱',assumption:'Escenario hipotético de restauración exitosa a mediano plazo: protección de regeneración, reducción de presión intensa y establecimiento de vegetación nativa adecuada. No es garantía de éxito.',refs:[5,6],question:'¿Qué indicadores de vegetación, suelo y fauna permitirían comprobar que una intervención realmente recuperó funciones del ecosistema?',responses:{
 production:h('up','Si sobreviven las plantas y se recupera la cubierta, se espera aumentar gradualmente la producción vegetal.',[5,6]),soil:h('uncertain','Mayor cobertura puede favorecer estructura e infiltración, pero la vegetación también usa agua; la humedad neta depende del sitio.',[6]),food:h('up','Una recuperación efectiva de vegetación puede aumentar oferta de recursos y refugios, sin garantizar recuperación poblacional de fauna.',[5,6]),decomp:h('uncertain','La disponibilidad de restos y microclimas favorables puede facilitar actividad; depende del estado del suelo y la humedad.',[2]),litter:h('up','Una mayor cobertura establecida puede incrementar aportes de restos vegetales con el tiempo.',[2]),soilCarbon:h('uncertain','El stock podría aumentar a largo plazo si las entradas superan pérdidas; la recuperación del carbono del suelo requiere mediciones.',[2]),erosion:h('down','Si se recupera cobertura del suelo, disminuye su exposición y puede reducirse la exportación erosiva; depende del terreno.',[4,6]),runoff:h('uncertain','La recuperación de infiltración puede reducir escorrentía, pero el volumen anual depende de precipitación y evapotranspiración.'),recharge:h('uncertain','Mejor infiltración y mayor uso vegetal de agua pueden compensarse.'),waterUptake:h('uncertain','La mayor cubierta podría aumentar el uso de agua, pero la disponibilidad estacional puede restringirlo.',[2,6]),co2:h('uncertain','Una mayor fotosíntesis no asegura que el bosque actúe como sumidero neto de carbono.',[2]),nutrientPool:h('uncertain','Los aportes orgánicos y la mineralización pueden aumentar, junto a la absorción e inmovilización.',[2])
 }}
};
let current='reference',layer='overview',selected='D';
const state=key=>scenarios[current].responses[key]||h('base',current==='reference'?'Condición de referencia cualitativa; no medida.':'No se propone un cambio direccional para este componente: faltan datos o supuestos adicionales.');
const stateFor=node=>node.key==='combustion'&&current!=='fire'?h('base','Ruta de combustión inactiva: el escenario seleccionado no incluye fuego activo.'):state(node.key);
const iconFor={down:'↓',up:'↑',uncertain:'?',base:'—'};
const escape=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function drawControls(){
 $('scenario-options').innerHTML=Object.entries(scenarios).map(([id,s])=>'<button type="button" class="scenario-button" data-scenario="'+id+'" aria-pressed="'+(id===current)+'"><span class="scenario-icon" aria-hidden="true">'+s.icon+'</span><span>'+s.label+'<small>'+s.short+'</small></span></button>').join('');
 $('scenario-options').querySelectorAll('button').forEach(b=>b.onclick=()=>{current=b.dataset.scenario;render();$('scenario-options').querySelector('[data-scenario="'+current+'"]').focus({preventScroll:true})});
 $('layer-options').innerHTML=Object.entries(layers).map(([id,l])=>'<button type="button" data-layer="'+id+'" aria-pressed="'+(id===layer)+'">'+l.label+'</button>').join('');
 $('layer-options').querySelectorAll('button').forEach(b=>b.onclick=()=>{layer=b.dataset.layer;selected=layers[layer].default;render();$('layer-options').querySelector('[data-layer="'+layer+'"]').focus({preventScroll:true})});
}
function drawDiagram(){
 const l=layers[layer];
 if(layer==='overview'||layer==='energy'){window.EscleroEnergia.render({current,layer,state,labels,R});return;}
 window.EscleroEnergia.hide();
 $('layer-description').textContent=l.description;
 $('diagram-legend').innerHTML=l.types.map(t=>'<span style="--flow:'+colors[t]+'">'+names[t]+'</span>').join('')+'<span class="system-key">Límite del bosque esclerófilo</span>';
 const defs=Object.entries(colors).map(([c,v])=>'<marker id="arrow-'+c+'" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="'+v+'"/></marker>').join('');
 const inactive=link=>layer==='carbon'&&current!=='fire'&&(link.from==='L'||link.to==='L');
 const lines=l.edges.map(link=>'<path d="'+link.path+'" stroke="'+colors[link.type]+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" marker-end="url(#arrow-'+link.type+')" '+(inactive(link)?'stroke-dasharray="5 5" opacity=".3"':'')+'><title>'+escape(link.mechanism)+(inactive(link)?' (inactiva sin incendio)':'')+'</title></path>').join('');
 const nodes=l.nodes.map(node=>{
  const st=stateFor(node),[x,y]=S[node.slot],external='ABCJKL'.includes(node.slot);
  return '<button type="button" class="eco-node '+(external?'external':'')+'" data-node="'+node.slot+'" aria-pressed="'+(selected===node.slot)+'" aria-label="'+escape(node.label+', '+labels[st.direction])+'" style="left:'+(x/960*100)+'%;top:'+(y/552*100)+'%;--node:'+colors[node.type]+'"><span class="eco-node-icon" aria-hidden="true">'+node.icon+'</span><span class="eco-node-label">'+node.label+'</span><span class="node-state '+st.direction+'" aria-hidden="true">'+iconFor[st.direction]+'</span></button>';
 }).join('');
 $('eco-diagram').innerHTML='<div class="eco-boundary"></div><div class="eco-zone-title inputs">ENTRADAS</div><div class="eco-zone-title outputs">SALIDAS</div><svg class="eco-arrows" aria-hidden="true" viewBox="0 0 960 552" preserveAspectRatio="none"><defs>'+defs+'</defs>'+lines+'</svg>'+nodes;
 $('eco-diagram').querySelectorAll('button').forEach(b=>b.onclick=()=>{selected=b.dataset.node;$('eco-diagram').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.node===selected)));drawDetail()});
 $('route-list').innerHTML=l.edges.map(link=>'<li><strong>'+l.nodes.find(x=>x.slot===link.from).label+' → '+l.nodes.find(x=>x.slot===link.to).label+':</strong> '+escape(link.mechanism)+(inactive(link)?' <em>(inactiva en este escenario)</em>':'')+'</li>').join('');
 drawDetail();
}
function drawDetail(){
 const node=layers[layer].nodes.find(x=>x.slot===selected), st=stateFor(node);
 $('node-detail').innerHTML='<div class="eco-detail-icon" style="--node:'+colors[node.type]+'" aria-hidden="true">'+node.icon+'</div><div><h4>'+node.label+'</h4><p>'+node.description+R(node.refs)+'</p><p><span class="state-pill '+st.direction+'">'+labels[st.direction]+'</span>'+st.explanation+R(st.refs)+'</p></div>';
}
function drawComparison(){
 const scenario=scenarios[current];
 $('scenario-assumption').innerHTML='<strong>Supuesto del escenario</strong><br>'+scenario.assumption+R(scenario.refs);
 $('current-scenario').textContent=scenario.icon+' '+scenario.label;
 $('compare-description').textContent=current==='reference'?'Explora las condiciones de referencia. Elige otro escenario para identificar cambios potenciales.':'Referencia cualitativa → '+scenario.label.toLowerCase()+'. Se evalúa la dirección esperada, no su magnitud.';
 $('comparison-cards').innerHTML=metrics.map(([id,title,desc])=>{const st=state(id);return '<article class="comparison-card"><h4>'+title+'</h4><div class="reference-label">Referencia: '+desc+'</div><span class="state-pill '+st.direction+'">'+labels[st.direction]+'</span><p>'+st.explanation+R(st.refs)+'</p></article>'}).join('');
 $('scenario-question').innerHTML='<strong>Pregunta para reflexionar</strong><br>'+scenario.question;
}
function render(){drawControls();drawDiagram();drawComparison()}
$('eco-reset').onclick=()=>{current='reference';layer='overview';selected='D';window.EscleroEnergia.reset();render();};
$('eco-references').innerHTML=refs.map(([title,url,context],i)=>'<li id="eco-ref-'+(i+1)+'">'+title+' <a href="'+url+'" target="_blank" rel="noopener noreferrer">Consultar fuente</a>. <span class="muted">'+context+'</span></li>').join('');
render();
})();
