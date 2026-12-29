/* EscleroNet V2.4.2. Localizador regional; no cartografía de cobertura actual. */
(() => {
  'use strict';
  const select = document.getElementById('forest-region');
  const panel = document.getElementById('forest-region-content');
  if (!select || !panel) return;
  const pins = [...document.querySelectorAll('.forest-pin[data-region]')];
  const ficha = (id, titulo, latin) => ({id, titulo, latin});
  const coastal42 = ficha(42,'Bosque costero de peumo y boldo','Cryptocarya alba – Peumus boldus');
  const coastal43 = ficha(43,'Bosque costero de litre y peumo','Lithraea caustica – Cryptocarya alba');
  const andean44 = ficha(44,'Bosque andino de quillay y litre','Quillaja saponaria – Lithraea caustica');
  const interior46 = ficha(46,'Bosque interior de litre y boldo','Lithraea caustica – Peumus boldus');
  const andean47 = ficha(47,'Bosque andino de litre y radal','Lithraea caustica – Lomatia hirsuta');
  const andean41 = ficha(41,'Bosque andino de frangel y guindillo','Kageneckia angustifolia – Guindilia trinervis');
  const data = {
    coquimbo: {name:'Coquimbo', text:'Extremo norte del ámbito descrito por las fuentes. Presenta transiciones hacia condiciones más secas; las formaciones esclerófilas ocupan sectores específicos de la costa y de las laderas.', examples:[coastal42,coastal43,andean41]},
    valparaiso: {name:'Valparaíso', text:'La cordillera de la Costa y las laderas andinas presentan distintas comunidades esclerófilas. El relieve y la exposición solar contribuyen a diferenciar ambientes.', examples:[coastal42,coastal43,andean44]},
    metropolitana: {name:'Metropolitana de Santiago', text:'Se reconocen formaciones en la cordillera de la Costa y en las laderas andinas. Los paisajes naturales forman mosaicos con áreas urbanas y agrícolas.', examples:[coastal42,coastal43,andean44,andean41]},
    ohiggins: {name:'Libertador General Bernardo O’Higgins', text:'Se describen pisos en ambas cordilleras y en el interior. La composición vegetal cambia con la altitud y la disponibilidad hídrica.', examples:[coastal42,interior46,andean44,andean47]},
    maule: {name:'Maule', text:'Las laderas interiores y andinas contienen pisos esclerófilos y comunidades de transición hacia condiciones más húmedas del centro-sur.', examples:[interior46,andean47]},
    nuble: {name:'Ñuble', text:'En este sector de transición, las fichas de pisos vegetacionales de 2017 utilizan la organización regional previa a la creación de Ñuble (antes parte de Biobío). Los ejemplos son referencias para el sector; los límites exactos deben verificarse en la cartografía oficial.', examples:[interior46,andean47]},
    biobio: {name:'Biobío', text:'El extremo sur de este ámbito incluye transiciones hacia otras formaciones vegetacionales. Las fichas consultadas describen sectores del norte de la antigua Región del Biobío; no implican presencia uniforme ni confirman cobertura remanente en toda la región actual.', examples:[interior46,andean47]}
  };
  function render(id) {
    const region = data[id];
    if (!region) return;
    select.value = id;
    pins.forEach(p => p.setAttribute('aria-pressed', String(p.dataset.region === id)));
    panel.replaceChildren();
    const h = document.createElement('h3'); h.textContent = region.name;
    const p = document.createElement('p'); p.textContent = region.text;
    const sub = document.createElement('h4'); sub.textContent = 'Ejemplos de pisos vegetacionales descritos';
    const ul = document.createElement('ul');
    region.examples.forEach(e => {
      const li = document.createElement('li');
      li.append(document.createTextNode(e.titulo + ' ('));
      const italics = document.createElement('i'); italics.textContent = e.latin; li.append(italics, document.createTextNode('). '));
      const a = document.createElement('a'); a.href = 'https://simbio.mma.gob.cl/Ecosistemas/' + (e.id === 42 ? 'Details/' : 'VistaImpresion/') + e.id;
      a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Ficha SIMBIO ↗'; li.append(a); ul.append(li);
    });
    panel.append(h,p,sub,ul);
  }
  select.addEventListener('change', () => render(select.value));
  pins.forEach(pin => pin.addEventListener('click', () => render(pin.dataset.region)));
  render(select.value);
})();
