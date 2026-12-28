'use strict';
/* EscleroNet 2.4.1. Ejercicio energético independiente de la red de vínculos candidatos. */
(() => {
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString('es-CL',{maximumFractionDigits:2});
const defaults={reference:10000,drought:6000,fire:5000,grazing:7500,restoration:11000};
const scenarioText={reference:'Referencia hipotética',drought:'Sequía: ejemplo de menor PPN',fire:'Incendio: ejemplo de pérdida de cobertura',grazing:'Pastoreo intenso: ejemplo de menor PPN',restoration:'Restauración: ejemplo de mayor PPN'};
const palette={energy:'#bf7833',heat:'#ae5140',matter:'#739c3c',water:'#5188ac',organisms:'#9a7350',nutrients:'#9272ac'};
const node=(id,x,y,w,h,icon,title,body,tone,key,desc,refs=[],animal=null)=>({id,x,y,w,h,icon,title,body,tone,key,desc,refs,animal});
const nodes=[
 node('solar',35,35,286,90,'☀️','Radiación solar','Entrada de energía lumínica','sun','solar','La energía solar sostiene la fotosíntesis. No toda la radiación incidente se fija en biomasa; hay reflexión, transmisión y disipación. No se cuantifica aquí.',[1]),
 node('climate',357,35,286,90,'🌧️','Clima mediterráneo','Lluvia, CO₂ y aportes minerales','water','waterInput','En Chile central, las lluvias predominan en la estación fría y el verano es seco. Humedad, temperatura, luz, suelo y nutrientes condicionan la fotosíntesis y la actividad biológica. El agua es un recurso limitante frecuente, no el único.',[2,3,7,8]),
 node('arrival',679,35,286,90,'🦋','Intercambio biológico','Organismos, semillas y materia','earth','arrival','La dispersión, la inmigración y la entrada de materia orgánica conectan el bosque con el paisaje. Pueden importar energía química y elementos; no están incluidos en el ejemplo de cadena lineal.'),
 node('plants',348,190,304,120,'🌳 🌿 🌱','Productores · vegetación basal','Peumo · Quillay · Litre · Boldo','forest','production','La producción primaria bruta (PPB) es la energía fijada por fotosíntesis. Restando la respiración autotrófica (Rₐ) se obtiene la producción primaria neta (PPN), disponible como nueva biomasa vegetal. La vegetación sigue representada como compartimento agregado.',[1,3,7,8]),
 node('plantresp',35,206,245,98,'🌡️','Respiración vegetal','PPN = PPB − Rₐ; calor y CO₂','heat','respiration','La respiración vegetal utiliza energía química y libera calor y CO₂. Ya está descontada de PPN, por eso no se resta nuevamente del ejemplo numérico.',[1,2]),
 node('season',720,190,240,115,'🍃','Estacionalidad y suelo','Invierno lluvioso · verano seco','water','soil','Las hojas coriáceas y otras estrategias ayudan a tolerar veranos secos, pero no evitan todo estrés por sequía. La disponibilidad de agua depende del suelo, la topografía y la estación.',[3,7,8]),
 node('primary',348,370,304,91,'🐇 🦙 🐭','Consumidores primarios','Conejo · Guanaco · Degú','primary',null,'Herbívoros incorporan materia y energía desde la vegetación; la energía retenida en nueva biomasa se representa como producción del nivel. El guanaco se incluye como componente histórico nativo en el inventario.',[1],'CP01'),
 node('secondary',348,520,304,91,'🦎 🐸 🐦','Consumidores secundarios','Lagartija · Sapito · Tenca','secondary',null,'Consumidores de invertebrados y otros animales; algunos son omnívoros. Las posiciones aquí son simplificaciones didácticas consistentes con el inventario candidato, no niveles fijos para toda dieta.',[1],'CS06'),
 node('tertiary',348,670,304,91,'🐆 🦅 🦊','Consumidores terciarios','Puma · Águila mora · Culpeo','tertiary',null,'Depredadores que pueden consumir fauna de varios niveles. El esquema ilustra una cadena idealizada, no demuestra que un puma se alimente exclusivamente de consumidores secundarios.',[1],'DS01'),
 node('heat',35,402,245,143,'🌡️','Calor metabólico','Respiración · mantenimiento\nActividad y termorregulación','heat','respiration','En cada transferencia, parte de la energía consumida se utiliza para metabolismo y se disipa. Trabajo y mantenimiento generan calor; no deben sumarse dos veces. No se estima la proporción específica de calor.',[1,9]),
 node('untransferred',35,610,245,136,'↘','No transferido a la biomasa','Incluye calor y materia orgánica;\nno se cuantifica su reparto.','earth',null,'La diferencia Pₙ − Pₙ₊₁ representa energía que no se incorpora a producción neta del nivel siguiente. Incluye biomasa no consumida, restos o egesta, otros egresos y gasto respiratorio del consumidor. No equivale íntegramente a calor ni es energía destruida.',[1]),
 node('detritus',720,397,240,109,'🍂','Restos y excretas','Hojarasca · Cadáveres · Heces','earth','litter','La hojarasca, los restos y las heces contienen materia y energía química. Pueden alimentar rutas detritales o abandonar el sistema. No se asigna una fracción numérica a este destino.',[1,2]),
 node('decompose',720,537,240,102,'🍄 🪱 🦅','Ruta detrital','Hongos, bacterias, detritívoros\ny carroñeros (funciones distintas)','purple','decomp','Los carroñeros consumen tejidos muertos, los detritívoros fragmentan restos y hongos y bacterias mineralizan materia orgánica. Todos respiran y parte de su energía se disipa como calor; el reciclaje de nutrientes no es reciclaje de energía.',[1,2]),
 node('soil',720,679,240,88,'🪨 🌱','Nutrientes del suelo','Nitrógeno y fósforo disponibles','primary','nutrientPool','La mineralización libera formas inorgánicas de nutrientes. Las raíces pueden absorberlas nuevamente. La disponibilidad depende de humedad, absorción, inmovilización y pérdidas.',[2]),
 node('outheat',35,871,286,58,'🌡️','Calor al ambiente','CO₂ por respiración: materia','heat','respiration','Calor: energía disipada fuera del sistema. CO₂: materia que intercambia el bosque con la atmósfera. La respiración de plantas, animales y descomponedores contribuye a ambos flujos.',[1,2]),
 node('outbio',357,871,286,58,'🦅','Organismos y biomasa','Exportación al paisaje','earth','movement','Los organismos que se desplazan y los materiales exportados transportan energía química y elementos. Este flujo no está cuantificado por el ejemplo trófico.'),
 node('outmatter',679,871,286,58,'💧','Agua y sedimentos','Escorrentía, lixiviación y erosión','water','erosion','Agua, nutrientes y sedimentos pueden salir del bosque hacia cauces y otros compartimentos. No se estima caudal ni pérdida de suelo.',[2,4])
];
const paths=[
 ['energy','M178 125 V137 H325 V173 H405 V187','Radiación solar hacia fotosíntesis'],
 ['water','M500 125 V187','Aportes hídricos y materia desde el exterior'],
 ['organisms','M822 125 V157','Intercambio de organismos a través del límite'],
 ['heat','M348 252 H282','Respiración autotrófica, descontada antes de PPN'],
 ['heat','M35 253 H21 V900 H33','Calor y gases por respiración vegetal'],
 ['heat','M35 474 H21','Calor y gases por metabolismo de consumidores'],
 ['energy','M500 310 V367','Transferencia a consumidores primarios'],
 ['energy','M500 461 V517','Transferencia a consumidores secundarios'],
 ['energy','M500 611 V667','Transferencia a consumidores terciarios'],
 ['heat','M500 343 H314 V643','Gasto metabólico en cada transferencia',false,true],
 ['heat','M500 493 H314','Gasto metabólico en cada transferencia',false,true],
 ['heat','M500 643 H314','Gasto metabólico en cada transferencia',false,true],
 ['heat','M314 474 H282','Gasto respiratorio y disipación'],
 ['matter','M500 343 H686 V643','Biomasa no consumida, residuos y excretas',false,true],
 ['matter','M500 493 H686','Materia orgánica no transferida',false,true],
 ['matter','M500 643 H686','Materia orgánica no transferida',false,true],
 ['matter','M686 450 H718','Derivación hacia la ruta detrital'],
 ['matter','M652 720 H686 V643','Mortalidad y restos de consumidores superiores',true,true],
 ['matter','M840 506 V534','Consumo de carroña y transformación de detritos'],
 ['matter','M840 639 V676','Mineralización y disponibilidad de nutrientes',true],
 ['matter','M960 725 H980 V315 H665 V260 H655','Retorno mineral hacia las raíces; no transporta energía química reutilizable',true],
 ['heat','M720 588 H703 V807 H148 V869','Respiración de los participantes de la ruta detrital'],
 ['organisms','M500 761 V869','Exportación biológica desde el sistema',true],
 ['water','M840 767 V869','Agua, material arrastrado y nutrientes']
];
const energyModel=(ppn,eff)=>[0,1,2,3].map(i=>ppn*Math.pow(eff/100,i));
const budgetModel=(met,ret,activity)=>{
 const p=met*ret/100, gasto=met-p, work=gasto*activity/100;
 return {input:100,nonMet:100-met,met,production:p,work,maintenance:gasto-work,gasto};
};
let ppn=10000,eff=10,scenario='reference',selected='plants',lastContext=null;
let animalId='DS01',animalList=[
 {id:'DS01',name:'Puma',scientific:'Puma concolor',icon:'🐆',group:'tertiary',guild:'Carnívoro'},
 {id:'CP01',name:'Degú',scientific:'Octodon degus',icon:'🐭',group:'primary',guild:'Herbívoro'},
 {id:'CP05',name:'Conejo europeo',scientific:'Oryctolagus cuniculus',icon:'🐇',group:'primary',guild:'Herbívoro'},
 {id:'NAT01',name:'Guanaco',scientific:'Lama guanicoe',icon:'🦙',group:'primary',guild:'Herbívoro'},
 {id:'CS06',name:'Lagartija esbelta',scientific:'Liolaemus tenuis',icon:'🦎',group:'secondary',guild:'Insectívoro'},
 {id:'CS11',name:'Sapito de cuatro ojos',scientific:'Pleurodema thaul',icon:'🐸',group:'secondary',guild:'Insectívoro'},
 {id:'CS14',name:'Tenca',scientific:'Mimus thenca',icon:'🐦',group:'secondary',guild:'Omnívoro'},
 {id:'CT14',name:'Zorro culpeo',scientific:'Lycalopex culpaeus',icon:'🦊',group:'tertiary',guild:'Omnívoro'},
 {id:'DS02',name:'Águila mora',scientific:'Geranoaetus melanoleucus',icon:'🦅',group:'tertiary',guild:'Carnívoro'},
 {id:'CA01',name:'Cóndor andino',scientific:'Vultur gryphus',icon:'🦅',group:'scavenger',guild:'Carroñero'}
];
const groupLabels={primary:'Consumidores primarios',secondary:'Consumidores secundarios',tertiary:'Consumidores terciarios',scavenger:'Carroñeros'};
let met=65,ret=20,activity=40,animalInteracted=false;
function statePill(key){
 if(!lastContext||!key)return '';
 const st=lastContext.state(key);
 if(st.direction==='base')return '';
 return '<span class="energy-state '+st.direction+'" title="'+esc(lastContext.labels[st.direction])+'">'+({up:'↑',down:'↓',uncertain:'?'}[st.direction]||'—')+'</span>';
}
function renderDiagram(){
 if(!lastContext)return;
 const {layer}=lastContext;
 const vals=energyModel(ppn,eff);
 $('ppn-slider').value=ppn;$('eff-slider').value=eff;
 $('ppn-value').textContent=fmt(ppn)+' u.';$('eff-value').textContent=eff+'%';
 $('energy-model-note').textContent=scenarioText[scenario]+'. Valores arbitrarios de demostración; cambia ambos controles. La eficiencia se aplica igual a los tres pasos por simplicidad, no es una constante biológica.';
 const d=$('eco-diagram');d.classList.add('energy-expanded');d.classList.toggle('energy-only',layer==='energy');
 $('layer-description').textContent=layer==='energy'?'Sigue la energía fijada como PPN, su transferencia a nueva biomasa y su disipación. La materia que retorna al suelo se muestra atenuada.':'Caja blanca del bosque esclerófilo mediterráneo: entradas, productores, fauna, rutas de descomposición y exportación. Las posiciones de los consumidores son didácticas.';
 $('diagram-legend').innerHTML='<span style="--flow:'+palette.energy+'">Flujo de energía</span><span style="--flow:'+palette.heat+'">Gasto y calor</span><span style="--flow:'+palette.matter+'">Materia / ruta detrital</span><span style="--flow:'+palette.water+'">Agua y materia</span><span style="--flow:'+palette.organisms+'">Organismos</span><span class="system-key">Límite del sistema</span>';
 const defs=Object.entries(palette).map(([k,v])=>'<marker id="en-arrow-'+k+'" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="'+v+'"/></marker>').join('');
 const lines=paths.map(([k,coords,title,dashed=false,noArrow=false])=>'<path class="'+(dashed?'return-line':'')+'" d="'+coords+'" stroke="'+palette[k]+'" stroke-width="'+(k==='energy'?3.5:2.2)+'" stroke-linecap="round" stroke-linejoin="round" fill="none" '+(dashed?'stroke-dasharray="6 4" ':'')+(!noArrow?'marker-end="url(#en-arrow-'+k+')"':'')+'><title>'+esc(title)+'</title></path>').join('');
 const idx={plants:0,primary:1,secondary:2,tertiary:3};
 const makeCard=n=>{
  const i=idx[n.id],isLevel=i!==undefined;
  return '<button type="button" class="energy-card tone-'+n.tone+(isLevel?' energy-tier':'')+(['outheat','outbio','outmatter'].includes(n.id)?' energy-output':'')+'" data-energy-node="'+n.id+'" aria-pressed="'+(selected===n.id)+'" style="left:'+n.x/10+'%;top:'+n.y/9.6+'%;width:'+n.w/10+'%;height:'+n.h/9.6+'%" aria-label="'+esc(n.title+(isLevel?', '+fmt(vals[i])+' unidades':''))+'">'+statePill(n.key)+'<span class="energy-card-icon" aria-hidden="true">'+n.icon+'</span><strong>'+esc(n.title)+'</strong><span class="energy-card-body">'+esc(n.body).replace(/\n/g,'<br>')+'</span>'+(n.id==='plants'?'<small class="tier-caption">Producción primaria neta (PPN)</small>':'')+(isLevel?'<b class="energy-qty">'+fmt(vals[i])+' <small>u.</small></b>':n.id==='untransferred'?'<b class="energy-loss">'+(100-eff)+'% por paso</b>':'')+'</button>';
 };
 const tags=[{y:343,i:0},{y:493,i:1},{y:643,i:2}].map(({y,i})=>'<div class="energy-step-tag" style="top:'+y/9.6+'%"><span class="energy-step-loss">'+fmt(vals[i]-vals[i+1])+' u. no transferidas</span><span class="energy-step-eff">'+eff+'% → nueva biomasa</span></div>').join('');
 d.innerHTML='<div class="energy-boundary"></div><div class="energy-zone-title energy-input-title">ENTRADAS</div><div class="energy-boundary-title">BOSQUE ESCLERÓFILO CHILENO</div><div class="energy-zone-title energy-output-title">SALIDAS Y EXPORTACIÓN</div><svg class="energy-arrows" viewBox="0 0 1000 960" preserveAspectRatio="none" aria-hidden="true"><defs>'+defs+'</defs>'+lines+'</svg>'+nodes.map(makeCard).join('')+tags;
 d.querySelectorAll('[data-energy-node]').forEach(b=>b.onclick=()=>{
  selected=b.dataset.energyNode;
  for(const x of d.querySelectorAll('[data-energy-node]'))x.setAttribute('aria-pressed',String(x.dataset.energyNode===selected));
  const n=nodes.find(x=>x.id===selected);if(n.animal)chooseAnimal(n.animal);
  drawEnergyDetail();
 });
 $('route-list').innerHTML=[
  'Radiación → PPB → PPN tras descontar respiración vegetal.',
  'PPN → consumidores primarios → secundarios → terciarios: producción siguiente = producción anterior × eficiencia.',
  'En cada transferencia, la diferencia respecto de la producción del nivel anterior se distribuye entre materia no consumida, residuos, excretas y gasto metabólico; no se calcula un reparto.',
  'Hojarasca, heces y cadáveres → carroñeros, detritívoros y descomponedores. La mineralización retorna nutrientes al suelo; los microorganismos y demás consumidores respiran.',
  'El calor se disipa. El agua, CO₂, sedimentos y organismos pueden atravesar el límite del bosque.',
  'La cadena es una simplificación: no mide enlaces de la red real ni determina poblaciones.'
 ].map(x=>'<li>'+esc(x)+'</li>').join('');
 drawEnergyDetail();
}
function drawEnergyDetail(){
 const n=nodes.find(x=>x.id===selected)||nodes.find(x=>x.id==='plants');
 const {state,labels,R}=lastContext;
 const detail=n.key?state(n.key):null;
 $('node-detail').innerHTML='<div class="eco-detail-icon" style="--node:'+({sun:palette.energy,water:palette.water,forest:palette.matter,heat:palette.heat,purple:palette.nutrients}[n.tone]||palette.matter)+'" aria-hidden="true">'+n.icon+'</div><div><h4>'+esc(n.title)+'</h4><p>'+esc(n.desc)+R(n.refs)+'</p>'+(detail?'<p><span class="state-pill '+detail.direction+'">'+esc(labels[detail.direction])+'</span>'+esc(detail.explanation)+R(detail.refs)+'</p>':'')+(n.animal?'<a class="energy-weiner-link" href="#weiner">⚡ Explorar presupuesto individual →</a>':'')+'</div>';
}
function render(context){
 lastContext=context;
 if(context.current!==scenario){scenario=context.current;ppn=defaults[scenario]??10000}
 $('energy-controls').hidden=false;
 $('ppn-slider').oninput=()=>{ppn=Number($('ppn-slider').value);renderDiagram()};
 $('eff-slider').oninput=()=>{eff=Number($('eff-slider').value);renderDiagram()};
 $('reset-energy').onclick=()=>{ppn=defaults[scenario]??10000;eff=10;renderDiagram()};
 renderDiagram();
}
function hide(){
 $('energy-controls').hidden=true;
 $('eco-diagram').classList.remove('energy-expanded','energy-only');
 lastContext=null;
}
function chooseAnimal(id){
 if(!animalList.some(a=>a.id===id))return;
 animalId=id;animalInteracted=true;
 $('weiner-animal').value=id;
 drawWeiner();
}
function fillAnimalSelect(){
 const select=$('weiner-animal');
 select.innerHTML=Object.entries(groupLabels).map(([group,label])=>'<optgroup label="'+esc(label)+'">'+animalList.filter(a=>a.group===group).sort((a,b)=>a.name.localeCompare(b.name,'es')).map(a=>'<option value="'+esc(a.id)+'">'+esc(a.name)+'</option>').join('')+'</optgroup>').join('');
 if(!animalList.some(a=>a.id===animalId))animalId='DS01';
 select.value=animalId;select.onchange=()=>chooseAnimal(select.value);
 drawWeiner();
}
function drawWeiner(){
 const a=animalList.find(x=>x.id===animalId)||animalList[0];
 const b=budgetModel(met,ret,activity);
 $('weiner-identity').innerHTML='<span class="weiner-animal-icon" aria-hidden="true">'+esc(a.icon)+'</span><div><strong>'+esc(a.name)+'</strong><i>'+esc(a.scientific)+'</i><small>'+esc(groupLabels[a.group])+' · '+esc(a.guild||'')+'</small></div>';
 $('met-value').textContent=met+'%';$('prod-value').textContent=ret+'%';$('work-value').textContent=activity+'%';
 $('weiner-met').value=met;$('weiner-prod').value=ret;$('weiner-work').value=activity;
 $('weiner-diagram').innerHTML=`<svg viewBox="0 0 460 510" role="img" aria-label="Barril de Weiner, de 100 unidades ingeridas, ${fmt(b.met)} metabolizables, ${fmt(b.production)} retenidas y ${fmt(b.gasto)} de gasto metabólico." xmlns="http://www.w3.org/2000/svg">
 <defs><marker id="w-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#6b714f"/></marker><linearGradient id="w-wood" x1="0" x2="1"><stop offset="0%" stop-color="#c29c70"/><stop offset="50%" stop-color="#e9d1ab"/><stop offset="100%" stop-color="#b38759"/></linearGradient></defs>
 <g font-family="system-ui, sans-serif" text-anchor="middle">
 <rect x="101" y="10" width="258" height="49" rx="9" fill="#fff" stroke="#739c3c"/><text x="230" y="31" font-size="14" font-weight="700" fill="#123d2b">Alimento ingerido</text><text x="230" y="49" font-size="15" font-weight="750" fill="#123d2b">100 unidades</text>
 <path d="M230 59V76" stroke="#739c3c" stroke-width="2.3" marker-end="url(#w-arr)"/>
 <path d="M138 77H322L264 105V116H196V105Z" fill="#739c3c" stroke="#567b32"/><text x="230" y="94" font-size="12.5" fill="white" font-weight="650">Digestión</text>
 <path d="M230 116V133" stroke="#739c3c" stroke-width="2.3" marker-end="url(#w-arr)"/>
 <path d="M151 134H309L257 163V177H203V163Z" fill="#d2a65e" stroke="#a98242"/><text x="230" y="151" font-size="12.5" fill="#483820" font-weight="650">Absorción y metabolismo</text>
 <path d="M309 146H377V173" stroke="#9a7350" stroke-width="2" fill="none" marker-end="url(#w-arr)"/><rect x="321" y="177" width="128" height="73" rx="8" fill="#f2e6d5" stroke="#b08f67"/><text x="385" y="196" font-size="11.5" fill="#705333" font-weight="700">Egresos no</text><text x="385" y="210" font-size="11.5" fill="#705333">metabolizables</text><text x="385" y="230" font-size="15" fill="#705333" font-weight="750">${fmt(b.nonMet)} u.</text><text x="385" y="242" font-size="9.5" fill="#705333">Heces y otros egresos</text>
 <path d="M230 177V197" stroke="#c5703b" stroke-width="2.5" marker-end="url(#w-arr)"/>
 <path d="M151 220Q230 191 309 220L301 321Q230 348 159 321Z" fill="url(#w-wood)" stroke="#805b37" stroke-width="2"/>
 <ellipse cx="230" cy="220" rx="79" ry="22" fill="#e5c7a0" stroke="#805b37" stroke-width="2"/>
 <path d="M170 231L177 326 M198 239V335 M230 242V341 M262 239V335 M290 231L283 326" stroke="#a27a4c" stroke-width="1.5" fill="none"/>
 <path d="M153 249Q230 273 307 249 M156 303Q230 327 304 303" stroke="#7b6951" stroke-width="8" fill="none"/>
 <rect x="176" y="254" width="108" height="51" rx="7" fill="#fff9ee" stroke="#a27a4c"/>
 <text x="230" y="269" font-size="11" fill="#123d2b">Energía metabolizable</text><text x="230" y="287" font-size="17" fill="#123d2b" font-weight="750">${fmt(b.met)} u.</text><text x="230" y="299" font-size="10.5" fill="#536556">Asignación y reserva</text>
 <path d="M230 341V359H82V379 M230 341V379 M230 359H378V379" stroke="#6b714f" stroke-width="2.4" fill="none"/>
 <g><rect x="11" y="379" width="142" height="79" rx="10" fill="#f8e5df" stroke="#ae5140"/><text x="82" y="397" font-size="13" font-weight="700" fill="#914332">🌡️ Mantenimiento</text><text x="82" y="415" font-size="10.5" fill="#914332">y termorregulación</text><text x="82" y="436" fill="#914332" font-weight="750" font-size="16">${fmt(b.maintenance)} u.</text></g>
 <g><rect x="159" y="379" width="142" height="79" rx="10" fill="#f9eedb" stroke="#c5703b"/><text x="230" y="397" font-size="13" font-weight="700" fill="#895322">🐾 Trabajo</text><text x="230" y="415" font-size="10.5" fill="#895322">Actividad física</text><text x="230" y="436" fill="#895322" font-weight="750" font-size="16">${fmt(b.work)} u.</text></g>
 <g><rect x="307" y="379" width="142" height="79" rx="10" fill="#e4efd9" stroke="#739c3c"/><text x="378" y="397" font-size="13" font-weight="700" fill="#123d2b">🌱 Producción neta</text><text x="378" y="415" font-size="10.5" fill="#123d2b">Tejidos, reservas, crías</text><text x="378" y="436" fill="#123d2b" font-weight="750" font-size="16">${fmt(b.production)} u.</text></g>
 <path d="M82 458V471H230V458 M156 471V480" stroke="#ae5140" stroke-width="1.8" fill="none"/>
 <text x="156" y="495" font-size="12" fill="#914332" font-weight="650">Gasto total: ${fmt(b.gasto)} u.</text>
 </g></svg>`;
 const parts=[['nonMet','Egresos no metabolizables','#ab8961'],['maintenance','Mantenimiento / termorregulación','#ae5140'],['work','Actividad física','#c5703b'],['production','Producción neta','#739c3c']];
 $('weiner-budget').innerHTML='<div class="weiner-budget-head"><strong>Destino de 100 unidades ingeridas</strong><span>Total: 100 u.</span></div><div class="weiner-budget-bar" role="img" aria-label="'+esc(parts.map(([key,label])=>label+': '+fmt(b[key])+' unidades').join('; '))+'">'+parts.map(([key,label,color])=>'<div style="width:'+b[key]+'%;background:'+color+'" title="'+esc(label)+': '+fmt(b[key])+' u."></div>').join('')+'</div>'+parts.map(([key,label,color])=>'<div class="weiner-budget-row"><span style="--swatch:'+color+'">'+esc(label)+'</span><strong>'+fmt(b[key])+' u.</strong></div>').join('')+'<p class="muted">Balance del ejercicio = 100 u. El gasto se disipa principalmente como calor; una parte puede realizar trabajo mecánico. La producción neta no equivale a eficiencia trófica, que también depende del consumo de la producción del nivel anterior.</p>';
}
function initWeiner(){
 const requested=new URLSearchParams(location.search).get('animal');
 if(requested&&animalList.some(a=>a.id===requested))animalId=requested;
 fillAnimalSelect();
 for(const [id,set] of [['weiner-met',v=>met=v],['weiner-prod',v=>ret=v],['weiner-work',v=>activity=v]])$(id).oninput=()=>{set(Number($(id).value));drawWeiner()};
 $('reset-weiner').onclick=()=>{met=65;ret=20;activity=40;drawWeiner()};
 fetch('data/species.json?v=2.4.1').then(r=>{if(!r.ok)throw new Error('Inventario no disponible');return r.json()}).then(all=>{
  const consumers=all.filter(s=>s.kind==='species'&&groupLabels[s.group]);if(!consumers.length)return;
  animalList=consumers;
  if(!animalInteracted&&requested&&consumers.some(a=>a.id===requested))animalId=requested;
  fillAnimalSelect();
 }).catch(()=>{/* Los ejemplos locales siguen disponibles sin el inventario externo. */});
}
function reset(){ppn=10000;eff=10;scenario='reference';selected='plants';met=65;ret=20;activity=40;animalId='DS01';animalInteracted=true;if($('weiner-animal')){ $('weiner-animal').value=animalId;drawWeiner()}}
window.EscleroEnergia={render,hide,reset,energyModel,budgetModel};
initWeiner();
})();
