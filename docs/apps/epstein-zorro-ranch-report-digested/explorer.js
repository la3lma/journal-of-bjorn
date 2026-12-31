'use strict';

const explorerStyle = document.createElement('style');
explorerStyle.textContent = `
.tools{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:15px}
.scope{display:flex;align-items:center;gap:8px;font-weight:600;color:var(--petrol);cursor:pointer}
.scope input{width:18px;height:18px;min-height:0;flex:none;accent-color:var(--petrol);margin:0}
.scope-note{font-size:14px;color:var(--muted);margin:0 0 14px}
button,input,select{font:inherit;color:inherit;min-height:40px}
button{cursor:pointer}
input,select,.clear{border:1px solid #afc1c4;background:white;border-radius:3px;padding:8px 12px}
input{flex:1 1 230px;min-width:0}
select{max-width:42%}
.clear{background:var(--navy);border-color:var(--navy);color:white;font-weight:600}
:focus-visible{outline:3px solid #ca7e16;outline-offset:-3px}
.workspace{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.45fr) minmax(0,1fr);gap:16px}
.workspace section{border:1px solid var(--line);background:white;min-width:0;border-radius:3px;overflow:hidden}
.workspace h2{font-size:17px;background:var(--navy);color:white;padding:11px 16px;display:flex;justify-content:space-between;align-items:baseline}
.workspace h2 small{font-size:13px;font-weight:500;color:#d1e3ec}
.workspace section:nth-child(2) h2{background:var(--petrol)}
.list{position:relative;height:clamp(280px,44vh,620px);overflow:auto;scrollbar-width:thin;overscroll-behavior:contain}
.item{position:relative;width:100%;text-align:left;display:block;border:0;border-bottom:1px solid #dfe6e6;background:white;padding:13px 15px;overflow-wrap:anywhere}
.item:hover{background:#eef4f4}
.item strong{font-size:15px;font-weight:650;display:block}
.item small{color:var(--muted);display:block;font-size:13.5px;line-height:1.4;margin-top:3px}
.item .tag{font-size:12.5px;line-height:1.4;color:var(--petrol);font-weight:600;margin-top:6px}
.item .relation{color:var(--muted);font-weight:500;display:block;font-size:13px}

.role-key,.role-line{display:flex;flex-wrap:wrap;align-items:center;gap:5px 7px}
.role-key{margin:0 0 14px;font-size:13px;color:var(--muted)}
.role-key .key-label{font-weight:600;margin-right:4px}
.role-line{margin-top:7px}
.role-label{display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border-radius:4px;
  background:var(--role-bg);color:var(--role-ink);font-size:13px;line-height:1.35;font-weight:650}
.role-label:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--role-ink);flex:none}
.role-finding{--role-bg:#eee7fa;--role-ink:#593584}
.role-accused{--role-bg:#fbe7e7;--role-ink:#932a3d}
.role-indirect{--role-bg:#fff1d6;--role-ink:#81500b}
.role-witness{--role-bg:#e1efff;--role-ink:#16558c}
.role-context{--role-bg:#e9eeef;--role-ink:#4d606b}
.item .tag{color:#465b67}
.item[aria-pressed=true]{background:#f1f6f6;box-shadow:inset 0 0 0 2px var(--petrol)}
.item.related{box-shadow:inset 3px 0 #83b6b3;background:#f5faf9}
.item .role-line + small{margin-top:6px}
#people .item[aria-pressed=true] strong,#links .item[aria-pressed=true] .connection{color:var(--petrol)}
.item .connection{display:flex;align-items:center;gap:9px;color:var(--navy);font-weight:600;font-size:14px}
.connection span{flex:1}
.connection i{display:block;flex:none;width:18px;border-top:2px solid #84a9aa;position:relative}
.connection i:before,.connection i:after{position:absolute;content:"";height:6px;width:6px;border-radius:50%;background:#5f8d90;top:-4px;left:0}
.connection i:after{left:auto;right:0}
.empty{padding:18px;color:var(--muted)}
#detail{margin-top:16px;border-left:4px solid var(--gold);background:#fff;border-radius:3px;padding:18px 22px}
#detail h3{font:normal 23px/1.25 Georgia,serif;color:var(--navy);margin-bottom:10px}
#detail p{margin:5px 0}
#detail .info{display:grid;grid-template-columns:1fr 1fr;gap:16px 30px}
#detail .label{display:block;font-size:13px;color:var(--petrol);font-weight:650;margin-bottom:3px}
#detail .refs{margin-top:14px;font-size:14px}
#detail .profile-source{display:block;width:fit-content;margin-top:6px;font-size:14px}
#detail .info > div{min-width:0;overflow-wrap:anywhere}
.report-links{display:inline-flex;align-items:baseline;gap:.42rem;white-space:nowrap;font: .84rem/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.report-links .original{font-size:.78rem;color:var(--muted);font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}
.report-links .original:hover,.report-links .original:focus-visible{color:var(--petrol)}
#detail .refs{display:flex;align-items:baseline;flex-wrap:wrap;gap:.4rem .9rem}
#detail .report-links a{margin-right:0}

#detail a{display:inline-block;margin-right:12px}

@media(max-width:900px){
.workspace{grid-template-columns:1fr 1.3fr 1fr;gap:9px}
.item{padding:11px}
.item .connection{align-items:flex-start;flex-direction:column;gap:2px}
.connection i{display:none}
}
@media(max-width:700px){


.intro{font-size:14px;margin:10px 0}
.tools{flex-wrap:wrap;gap:8px}
input{flex:1 0 100%}
.scope{width:100%;min-height:36px}
select{max-width:100%;flex:1 1 155px;min-width:0}
.workspace{grid-template-columns:1fr;gap:11px}
.workspace section:nth-child(2){order:3}
.workspace h2{padding:7px 12px;font-size:16px}
.list{height:auto;display:flex;overflow:auto;scroll-snap-type:x proximity}
.item{scroll-snap-align:start;width:clamp(185px,59vw,285px);flex-shrink:0;border-right:1px solid var(--line)}
.item small{font-size:13px}
#links .item{width:clamp(220px,76vw,320px)}
#people .item:first-child:nth-last-child(2),#people .item:first-child:nth-last-child(2) + .item{width:50%}
#detail{padding:14px;margin-top:12px}
#detail .info{display:block}
#detail .info>div{margin-bottom:12px}
}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
`;
document.head.append(explorerStyle);

document.querySelector('#explorer').insertAdjacentHTML('beforeend', `
<div class="tools">
<input type="search" id="query" aria-label="Search by name, conduct or evidence" placeholder="Find a name, incident or evidence type">
<label class="scope"><input type="checkbox" id="ranch" aria-describedby="scopeNote">Direct abuse allegations at Zorro Ranch</label>
<select id="filter" aria-label="Filter associations by relationship"><option value="">All relationships</option></select>
<select id="strength" aria-label="Filter by evidence strength">
<option value="">All evidence strengths</option>
<option>Strong</option><option>Moderate</option><option>Limited</option>
</select>
<button class="clear" id="clear">Reset</button>
</div>
<p class="scope-note" id="scopeNote" hidden>Includes allegations and findings of sexual abuse specifically at the ranch. Excludes the separate allegation about photographs and accounts that specify only New Mexico. Strength applies to each association.</p>
<div class="role-key" id="roleKey"><span class="key-label">Roles in the visible records</span></div>
<div class="workspace">
<section><h2>People <small id="peopleCount"></small></h2><div class="list" id="people"></div></section>
<section><h2>Associations <small id="linksCount"></small></h2><div class="list" id="links"></div></section>
<section><h2>Crimes and allegations <small id="crimesCount"></small></h2><div class="list" id="crimes"></div></section>
</div>
<div id="detail" aria-live="polite"></div>
`);

const byId = id => document.getElementById(id);
const peopleById = new Map(data.people.map(row => [row.id,row]));
const crimesById = new Map(data.crimes.map(row => [row.id,row]));
const associations = data.links.map((row,i) => ({...row,id:String(i),p:peopleById.get(row.person),c:crimesById.get(row.crime)}));
const filter = byId('filter'), query = byId('query');
const ranch = byId('ranch'), strength = byId('strength');
// Match incident and role together. A witness may be linked to the same incident.
const ranchIncidents = new Set(['C01','C07','C09']);
const ranchAbuse = link => ranchIncidents.has(link.crime) &&
  ['Commission finding','Direct allegation'].includes(link.relation);

const escape = text => String(text ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fields = row => Object.entries(row).filter(([key,v])=>key!=='id'&&typeof v==='string').map(([,v])=>v).join(' ').toLowerCase();
for (const relation of [...new Set(associations.map(l=>l.relation))].sort()) filter.add(new Option(relation,relation));
// Roles describe the visible association, not a permanent classification of a person.
const roleLabels = {
  finding: 'Finding or conviction',
  accused: 'Directly accused',
  indirect: 'Facilitation or indirect role',
  witness: 'Survivor or witness',
  context: 'Context only'
};
const rolesByRelation = new Map([
  ['Commission finding','finding'], ['Convicted','finding'], ['Administrative finding','finding'],
  ['Direct allegation','accused'], ['Alleged recipient','accused'],
  ['Indirect involvement','indirect'], ['Alleged facilitation','indirect'],
  ['Witness or survivor','witness'], ['Context only','context'], ['Named without a specific act','context']
]);
const roleFor = link => rolesByRelation.get(link.relation);
const facilitationAlleged = link => roleFor(link)==='indirect' &&
  (link.crime==='C16' || link.person==='P10' || link.relation==='Alleged facilitation');
const badge = (role, text=roleLabels[role]) =>
  '<span class="role-label role-'+role+'">'+escape(text)+'</span>';
byId('roleKey').insertAdjacentHTML('beforeend',Object.keys(roleLabels).map(role=>badge(role)).join(''));
function personBadges(person, visibleLinks){
  const records = visibleLinks.filter(link=>link.person===person.id);
  const roles = new Set(records.map(roleFor));
  if (!roles.size) roles.add('context');
  if (roles.size>1) roles.delete('context');
  return Object.keys(roleLabels).filter(role=>roles.has(role)).map(role=>{
    const related = records.filter(link=>roleFor(link)===role);
    if (role==='finding' && related.every(link=>link.relation===related[0].relation)) {
      return badge(role,related[0].relation);
    }
    if (role==='indirect' && related.every(facilitationAlleged)) return badge(role,'Facilitation alleged');
    return badge(role);
  }).join('');
}
function associationRow(link){
  const role = roleFor(link);
  let label = link.relation;
  if (role==='accused') label = roleLabels.accused;
  if (facilitationAlleged(link)) label = 'Facilitation alleged';
  const detail = role==='accused' && link.relation!=='Direct allegation' ? link.relation : '';
  return '<div class="connection"><span>'+escape(link.p.name)+'</span><i aria-hidden="true"></i><span>'+
    escape(link.c.name)+'</span></div><div class="role-line">'+badge(role,label)+
    (detail?'<span class="relation">'+escape(detail)+'</span>':'')+
    '</div><small class="tag">'+escape(link.strength)+'</small>';
}
let selected = {person:null,crime:null,link:null};
const clearSelection = () => selected = {person:null,crime:null,link:null};
function refs(source){
  return String(source).split(/[,;]/).map(part=>{
    const page = part.match(/\d+/);
    return page ? reportLinks(page[0], 'p. '+escape(part.trim())+' ↗') : escape(part);
  }).join(' ');
}
function panel(title,items,source){
  byId('detail').innerHTML = '<h3>'+escape(title)+'</h3><div class="info">'+items.map(([label,value])=>'<div><span class="label">'+escape(label)+'</span>'+escape(value)+'</div>').join('')+'</div><p class="refs">Report '+refs(source)+'</p>';
}
function personDetails(person){
  const profile = profiles.get(person.id);
  const items = [[person.role,person.note]];
  if (profile) items.push(['Background',profile.background]);
  panel(person.name,items,person.source);
  if (profile) {
    const anchor = document.createElement('a');
    anchor.className = 'profile-source';
    anchor.href = profile.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = profile.source + ' ↗';
    anchor.setAttribute('aria-label',person.name+' on '+profile.source);
    byId('detail').querySelector('.info > div:last-child').append(anchor);
  }
}
function detailView(shown){
  const link = associations.find(l=>l.id===selected.link);
  const p = peopleById.get(selected.person), c = crimesById.get(selected.crime);
  if (link) {
    panel(link.p.name+' / '+link.c.name,[[link.relation,link.detail],['Evidence type',link.type],['Support in the report',link.strength],['Limits and outcome',link.limit]],link.source);
  } else if (p) {
    personDetails(p);
  } else if (c?.id==='C01') {
    panel(c.name,[
      ['Scope','This selection includes the childhood abuse account and the alleged assault by an unnamed assistant. Select an association for the individual evidence.'],
      ['Findings and allegations','The commission identified Epstein and Maxwell. One woman separately named Clinton, Wexner and Goodman. The report gives no independent corroboration for that account.']
    ],'107–127, 128, 135–136');
  } else if (c) {
    panel(c.name,[[c.place,c.detail],['Status',c.status]],c.source);
  } else if (!shown.length) {
    byId('detail').textContent='No associations match these filters.';
  } else if (ranch.checked || strength.value || filter.value || query.value.trim()) {
    const incidents = [...new Set(shown.map(l=>l.crime))].map(id=>crimesById.get(id));
    const pages = [...new Set(incidents.flatMap(c=>c.source.split(', ')))].join(', ');
    panel(ranch.checked?'Direct allegations at Zorro Ranch':'Matching incidents',incidents.map(c=>[c.name,c.status]),pages);
  } else {
    panel('How to read the evidence',[['What the commission found','The commission identified Epstein and Maxwell in its discussion of possible New Mexico charges. It left other potential participants unspecified.'],['What an allegation establishes','The report records testimony, complaints and tips. Its inclusion of an account does not establish that the events occurred as described.']], '4, 107, 135–136');
  }
}
function list(name,rows,active,involved,content){
  const host = byId(name);
  const previous = host.scrollTop, x = host.scrollLeft;
  host.replaceChildren();
  byId(name+'Count').textContent = rows.length;
  if (!rows.length) host.innerHTML='<p class="empty">No matching entries.</p>';
  for (const row of rows) {
    const el = document.createElement('button');
    el.type='button';
    el.className='item';
    el.setAttribute('aria-pressed',String(row.id===active));
    if (involved.has(row.id) && row.id!==active) el.classList.add('related');
    el.innerHTML=content(row);
    el.onclick=()=>{
      if (name==='links') {
        selected.link = selected.link===row.id ? null : row.id;
      } else {
        const key=name==='people'?'person':'crime';
        const next=selected[key]===row.id ? null : row.id;
        clearSelection();
        selected[key]=next;
      }
      render(name,row.id);
    };
    host.append(el);
  }
  host.scrollTop=previous;
  host.scrollLeft=x;
}
function render(origin,clicked){
  const term=query.value.trim().toLowerCase();
  const matches=row=>fields(row).includes(term);
  const scoped = ranch.checked || strength.value || filter.value;
  const candidates=associations.filter(l=>
    (!ranch.checked || ranchAbuse(l)) &&
    (!strength.value || l.strength===strength.value) &&
    (!filter.value || l.relation===filter.value) &&
    (matches(l)||matches(l.p)||matches(l.c)));
  const selectedLink=associations.find(l=>l.id===selected.link);
  const matchesCrime = l => !selected.crime || l.crime===selected.crime ||
    (selected.crime==='C01' && ranchIncidents.has(l.crime));
  const shown=candidates.filter(l=>(!selected.person||l.person===selected.person)&&matchesCrime(l));
  if (selected.crime==='C01') shown.sort((a,b)=>Number(ranchAbuse(b))-Number(ranchAbuse(a)));
  const relatedPeople=new Set(shown.map(l=>l.person));
  const relatedCrimes=new Set(shown.map(l=>l.crime));
  const pRows=data.people.filter(p=>selected.crime ? relatedPeople.has(p.id) : candidates.some(l=>l.person===p.id)||(!scoped&&matches(p)));
  const cRows=data.crimes.filter(c=>{
    const includes = l=>l.crime===c.id || (c.id==='C01' && ranchIncidents.has(l.crime));
    return (selected.person ? shown : candidates).some(includes) || (!selected.person && !scoped && matches(c));
  });
  const pActive=selectedLink?.person||selected.person;
  const cActive=selected.crime||selectedLink?.crime;
  const relevantLinks = selected.crime ? shown : candidates;
  const peopleRow=p=>'<strong>'+escape(p.name)+'</strong><div class="role-line">'+
    personBadges(p,relevantLinks)+'</div><small>'+escape(p.role)+'</small>';
  const crimeRow=c=>'<strong>'+escape(c.name)+'</strong><small>'+escape(c.place)+'</small>'+
    (c.id==='C01'?'<small class="tag">Includes two specific accounts</small>':'');
  if (selected.crime==='C01') {
    const directPeople = new Set(shown.filter(ranchAbuse).map(l=>l.person));
    pRows.sort((a,b)=>Number(directPeople.has(b.id))-Number(directPeople.has(a.id)));
  }
  list('people',pRows,pActive,selected.crime?relatedPeople:new Set(),peopleRow);
  list('crimes',cRows,cActive,selected.person||selected.crime==='C01'?relatedCrimes:new Set(),crimeRow);
  list('links',shown,selected.link,new Set(),associationRow);
  detailView(shown);
  for (const id of ['people','links','crimes']){
    const host=byId(id);
    if (origin!==id) {
      host.scrollTop=host.scrollLeft=0;
      const target=host.querySelector('[aria-pressed=true]');
      if (target) {
        host.scrollTop=target.offsetTop-host.offsetTop;
        host.scrollLeft=target.offsetLeft-host.offsetLeft;
      }
    }
  }
  if(origin){
    const rows={people:pRows,crimes:cRows,links:shown}[origin];
    const active=byId(origin).children[rows.findIndex(r=>r.id===clicked)];
    active?.focus({preventScroll:true});
    if((origin==='links' && selected.link) || (origin==='people' && selected.person)) byId('detail').scrollIntoView({block:'nearest'});
  }
}
function updateFilters(){
  byId('scopeNote').hidden=!ranch.checked;
  filter.hidden=ranch.checked;
  if(ranch.checked) filter.value='';
  clearSelection();
  render();
}
query.oninput=filter.onchange=strength.onchange=ranch.onchange=updateFilters;
byId('clear').onclick=()=>{
  query.value=filter.value=strength.value='';
  ranch.checked=false;
  updateFilters();
};
render();
