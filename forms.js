/* Dokumentų blankai (priėmimo, grįžimo, išėjimo, pašalinimo, pokalbio lapai).
   Tekstai redaguojami skiltyje Įrankiai → Dokumentai ir saugomi serveryje; čia – numatytieji tekstai ir formatavimas.
   Tekstų žymėjimas: "## " pavadinimas, "### " paantraštė, "# " skyrius, "- " punktas, "~ " parašo eilutė, "^ " centruota eilutė, "---" naujas lapas, **paryškinta**.
   Kintamieji: {vardas} {pavarde_vardas} {klase} {komitetai} {el_pastas} {lankomumas} {data} {data_iso} {taryba} {pirmininkas} {rengejas}. Nežinoma reikšmė paliekama kaip ______ (užpildoma ranka). */
const Forms = (() => {
  const LINE = '_'.repeat(78);
  const DOCS = [['join', 'Priėmimo lapas'], ['rejoin', 'Grįžimo (priėmimo atgal) lapas'], ['leave', 'Išėjimo lapas'], ['warn', 'Įspėjimo lapas'], ['remove', 'Pašalinimo lapas'], ['talk', 'Pokalbio lapas'], ['cert', 'Pažyma apie dalyvavimą Taryboje'], ['minutes', 'Posėdžio protokolas'], ['plan', 'Renginio / projekto planas']];
  const GROUP = ['minutes', 'plan']; /* dokumentai ne vienam nariui: sukuriamas vienas lapas */
  const isGroup = (k) => GROUP.includes(k);
  const WHO = `Narys: **{vardas}**
Klasė: **{klase}**
Komitetas (-ai): **{komitetai}**
El. paštas: **{el_pastas}**`;
  const HEAD = (title) => `## {taryba}
### ${title}
^ {data_iso}   Nr. {nr}
`;
  const DEFAULTS = {
    org: 'Mokinių taryba',
    chair: '',
    join: `${HEAD('Nario priėmimo forma')}
${WHO}
Prašymo data: **{data}**

# Informacija
Prisijungimo / veiklos pradžios data: ______________________

# Susitarimas
Narys patvirtina, kad susipažino su organizacijos veiklos tvarka ir sutinka dalyvauti jos veikloje.

~ Narys (-ė) {vardas}, parašas
~ Atsakingas asmuo {pirmininkas}, parašas`,
    rejoin: `${HEAD('Pakartotinio prisijungimo forma')}
${WHO}
Prašymo data: **{data}**

# Prašymas
Prašau leisti vėl dalyvauti organizacijos veikloje.

# Sprendimas
☐ Patvirtinta  ☐ Patvirtinta su sąlygomis  ☐ Nepatvirtinta
Pastabos: ${'_'.repeat(60)}

~ Narys (-ė) {vardas}, parašas
~ Atsakingas asmuo {pirmininkas}, parašas`,
    leave: `${HEAD('Narystės pabaigos forma')}
${WHO}
Pranešimo data: **{data}**

# Pranešimas
Informuoju, kad nuo ______________________ nebedalyvausiu organizacijos veikloje.

# Perdavimas
Perduodami darbai, dokumentai ar prieigos:
${'_'.repeat(78)}

~ Narys (-ė) {vardas}, parašas
~ Atsakingas asmuo {pirmininkas}, parašas`,
    warn: `${HEAD('Pokalbio / įspėjimo forma')}
${WHO}
Data: **{data}**

# Aptariama situacija
{aprasymas}

# Sutarti veiksmai
${'_'.repeat(78)}
Atsakingas asmuo: ______________________    Terminas: ______________________

~ Narys (-ė) {vardas}, parašas
~ Atsakingas asmuo {pirmininkas}, parašas`,
    remove: `${HEAD('Narystės nutraukimo sprendimas')}
${WHO}
Lankomumo rodiklis: **{lankomumas}**
Sprendimo data: **{data}**

# Sprendimo pagrindas
{aprasymas}

# Sprendimas
☐ Narystė nutraukiama  ☐ Narystė tęsiama
Pastabos: ${'_'.repeat(60)}

~ Atsakingas asmuo {pirmininkas}, parašas
~ Susipažinau. Narys (-ė) {vardas}, parašas`,
    talk: `${HEAD('Pokalbio forma')}
${WHO}
Pokalbio data: **{data}**
Dalyvavo: {dalyviai}

# Aptariami klausimai
${'_'.repeat(78)}
${'_'.repeat(78)}

# Susitarimai ir kiti žingsniai
${'_'.repeat(78)}
Peržiūros data: ______________________

~ Narys (-ė) {vardas}, parašas
~ Pokalbį vedęs asmuo, parašas`,
    cert: `${HEAD('Pažyma apie dalyvavimą')}
Pažymima, kad **{vardas}**, {klase} klasės mokinys (-ė), dalyvavo organizacijos **{taryba}** veikloje nuo ______________________ iki ______________________.

Lankomumo rodiklis: **{lankomumas}**
Pagrindinė veikla: ${'_'.repeat(54)}

~ Atsakingas asmuo {pirmininkas}, parašas`,
    minutes: `${HEAD('Susitikimo protokolas')}
Data: **{data}**    Vieta: ${'_'.repeat(40)}
Pirmininkas (-ė): **{pirmininkas}**
Sekretorius (-ė): ______________________

# Dalyviai
{dalyviai}

# Darbotvarkė
1. ${'_'.repeat(70)}
2. ${'_'.repeat(70)}
3. ${'_'.repeat(70)}

# Aptarta ir sutarta
${'_'.repeat(78)}

# Veiksmai
Kas: ____________________  Ką: ____________________  Iki: ____________________

~ Susitikimo pirmininkas (-ė), parašas
~ Sekretorius (-ė), parašas`,
    plan: `${HEAD('Veiklos / projekto planas')}
Pavadinimas: ${'_'.repeat(62)}
Atsakingi: **{komitetai}**    Data: **{data}**

# Tikslas
${'_'.repeat(78)}

# Užduotys
1. ${'_'.repeat(70)}
2. ${'_'.repeat(70)}
3. ${'_'.repeat(70)}

# Ištekliai ir vieta
${'_'.repeat(78)}

# Patvirtinimas
☐ Patvirtinta  ☐ Reikia pakeitimų
Pastabos: ${'_'.repeat(60)}

~ Parengė: {rengejas}, parašas
~ Patvirtino: {pirmininkas}, parašas`,
  };

  let saved = {};
  const set = (f) => { saved = f && typeof f === 'object' ? f : {}; };
  const text = (k) => (typeof saved[k] === 'string' && saved[k].trim() ? saved[k] : DEFAULTS[k]);
  const org = () => (typeof saved.org === 'string' && saved.org.trim() ? saved.org.trim() : DEFAULTS.org);
  const chair = () => (typeof saved.chair === 'string' && saved.chair.trim() ? saved.chair.trim() : DEFAULTS.chair);
  const isCustom = (k) => typeof saved[k] === 'string' && saved[k].trim() && saved[k] !== DEFAULTS[k];

  const MONTHS = ['sausio', 'vasario', 'kovo', 'balandžio', 'gegužės', 'birželio', 'liepos', 'rugpjūčio', 'rugsėjo', 'spalio', 'lapkričio', 'gruodžio'];
  const dateLong = (iso) => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || ''); return m ? `${m[1]} m. ${MONTHS[+m[2] - 1]} ${+m[3]} d.` : ''; };
  const BLANK = '______________';
  const stamp = () => { const n = new Date(), p = (x) => String(x).padStart(2, '0'); return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())} ${p(n.getHours())}:${p(n.getMinutes())}`; };

  /* Kintamųjų reikšmės vienam mokiniui (arba tuščias blankas, kai s == null). */
  function vars(s, o) {
    const v = (x) => (x ? String(x) : BLANK);
    return {
      vardas: s ? v([s.first, s.last].filter(Boolean).join(' ')) : BLANK.repeat(2),
      pavarde_vardas: s ? v([s.last, s.first].filter(Boolean).join(' ')) : BLANK.repeat(2),
      klase: v(s && s.grade), komitetai: v(o.coms), el_pastas: v(s && s.email),
      lankomumas: s && o.rate != null ? o.rate + ' %' : BLANK, data: v(dateLong(o.date)), data_iso: v(o.date), taryba: org(),
      nr: o.nr || BLANK, aprasymas: o.details || '_'.repeat(64), galioja_iki: o.validUntil ? dateLong(o.validUntil) : BLANK,
      c1: o.reasons && o.reasons.includes(0) ? '☒' : '☐', c2: o.reasons && o.reasons.includes(1) ? '☒' : '☐', c3: o.reasons && o.reasons.includes(2) ? '☒' : '☐',
      pirmininkas: chair() || BLANK, rengejas: o.author || BLANK, dalyviai: o.names && o.names.length ? o.names.join(', ') : BLANK.repeat(5),
    };
  }
  const fill = (t, vs) => t.replace(/\{(\w+)\}/g, (m, k) => (k in vs ? vs[k] : m));

  /* Tekstas → blokai (bendri .docx ir ekrano / spausdinimo vaizdui). */
  function blocks(key, s, o) {
    const vs = vars(s, o), out = [];
    fill(text(key), vs).split(/\r?\n/).forEach((raw) => {
      const l = raw.replace(/\s+$/, '');
      if (!l.trim()) return;
      if (l === '---') out.push({ t: 'pb' });
      else if (l.startsWith('### ')) out.push({ t: 'sub', text: l.slice(4).toLocaleUpperCase('lt') });
      else if (l.startsWith('## ')) out.push({ t: 'title', text: l.slice(3).toLocaleUpperCase('lt') });
      else if (l.startsWith('# ')) out.push({ t: 'h', text: l.slice(2) });
      else if (l.startsWith('- ')) out.push({ t: 'li', text: l.slice(2) });
      else if (l.startsWith('~ ')) out.push({ t: 'sig', text: l.slice(2) });
      else if (l.startsWith('^ ')) out.push({ t: 'c', text: l.slice(2) });
      else out.push({ t: 'p', text: l });
    });
    if (o.author) out.push({ t: 'note', text: 'Dokumentą parengė: ' + o.author + ', ' + stamp() });
    return out;
  }
  const label = (k) => (DOCS.find((d) => d[0] === k) || [0, k])[1];

  /* Keli mokiniai → vienas dokumentas, kiekvienas naujame lape. */
  function many(key, list, o) {
    if (isGroup(key)) return blocks(key, null, Object.assign({}, o(null), { names: list.map((s) => [s.last, s.first].filter(Boolean).join(' ')).sort((a, b) => a.localeCompare(b, 'lt')) }));
    const all = [];
    (list.length ? list : [null]).forEach((s, i) => {
      if (i) all.push({ t: 'pb' });
      all.push(...blocks(key, s, s ? o(s) : o(null)));
    });
    return all;
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const inline = (t) => esc(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  function html(bl) {
    let out = '<section class="form-sheet">';
    bl.forEach((b) => {
      if (b.t === 'pb') out += '</section><section class="form-sheet">';
      else if (b.t === 'title') out += `<h1 class="f-title">${inline(b.text)}</h1>`;
      else if (b.t === 'c') out += `<p class="f-c">${inline(b.text)}</p>`;
      else if (b.t === 'sub') out += `<p class="f-sub">${inline(b.text)}</p>`;
      else if (b.t === 'h') out += `<h2 class="f-h">${inline(b.text)}</h2>`;
      else if (b.t === 'li') out += `<p class="f-li">${inline(b.text)}</p>`;
      else if (b.t === 'sig') out += `<p class="f-sig">${inline(b.text)} <span class="f-fill"></span></p>`;
      else if (b.t === 'note') out += `<p class="f-note">${inline(b.text)}</p>`;
      else out += `<p>${inline(b.text)}</p>`;
    });
    return out + '</section>';
  }

  return { DOCS, isGroup, DEFAULTS, set, text, org, chair, isCustom, label, blocks, many, html, dateLong };
})();
