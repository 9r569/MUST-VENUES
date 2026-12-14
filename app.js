const buildings=[
{name:'Computer Laboratory Wing',desc:'Official campus section · placeholder image',image:'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=700&auto=format&fit=crop&q=80'},
{name:'Workshop',desc:'Official campus section · placeholder image',image:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&auto=format&fit=crop&q=80'},
{name:'Theatre Zone',desc:'Official campus section · placeholder image',image:'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&auto=format&fit=crop&q=80'},
{name:'Central Hall Wing',desc:'Official campus section · placeholder image',image:'https://images.unsplash.com/photo-1562774053-701939374585?w=700&auto=format&fit=crop&q=80'},
{name:'COSTE and Laboratory Zone',desc:'Official campus section · placeholder image',image:'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=700&auto=format&fit=crop&q=80'},
{name:'Civil Wing / ARCH Wing',desc:'Official campus section · placeholder image',image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&auto=format&fit=crop&q=80'},
{name:'Mechanical Wing',desc:'Official campus section · placeholder image',image:'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700&auto=format&fit=crop&q=80'},
{name:'Electrical Wing',desc:'Official campus section · placeholder image',image:'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=700&auto=format&fit=crop&q=80'},
{name:'Academic Block',desc:'Official campus section · placeholder image',image:'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&auto=format&fit=crop&q=80'},
{name:'Dr Magufuli Library',desc:'Official campus section · placeholder image',image:'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700&auto=format&fit=crop&q=80'}];
const venues=[
{id:'MUST-VEN-001',title:'Lecture Hall A',desc:'Sample lecture space for the UI demo; not an official campus record.',building:'Academic Block',category:'Academic',lat:-8.8947,lng:33.4448,image:'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-002',title:'Lecture Hall B',desc:'Sample lecture space for the UI demo; not an official campus record.',building:'Academic Block',category:'Academic',lat:-8.8947,lng:33.4448,image:'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-003',title:'Computer Laboratory',desc:'Sample computer lab for the UI demo; not an official campus record.',building:'Academic Block',category:'Computer Labs',lat:-8.8947,lng:33.4448,image:'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-004',title:'Seminar Room',desc:'Sample seminar space for the UI demo; not an official campus record.',building:'Academic Block',category:'Academic',lat:-8.8947,lng:33.4448,image:'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-005',title:'Admissions Office',desc:'Sample administration venue for the UI demo; not an official campus record.',building:'Administration',category:'Administration',lat:-8.8955,lng:33.4456,image:'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-006',title:'Examinations Office',desc:'Sample administration venue for the UI demo; not an official campus record.',building:'Administration',category:'Administration',lat:-8.8955,lng:33.4456,image:'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-007',title:'Finance Office',desc:'Sample administration venue for the UI demo; not an official campus record.',building:'Administration',category:'Administration',lat:-8.8955,lng:33.4456,image:'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-008',title:'Records Office',desc:'Sample administration venue for the UI demo; not an official campus record.',building:'Administration',category:'Administration',lat:-8.8955,lng:33.4456,image:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-009',title:'Reading Room',desc:'The Library demo venue; confirm official details before publishing.',building:'Dr Magufuli Library',category:'Library',lat:-8.8960,lng:33.4442,image:'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MW',title:'Mechanical workshop',capacity:50,desc:'Workshop venue · placeholder image',building:'Workshop',category:'Workshops',image:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'EW',title:'Electrical workshop',capacity:60,desc:'Workshop venue · placeholder image',building:'Workshop',category:'Workshops',image:'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-012',title:'Civil Engineering Workshop',desc:'Sample workshop venue for the UI demo; not an official campus record.',building:'Workshop',category:'Workshops',lat:-8.8942,lng:33.4460,image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-013',title:'COSTE Lecture Room',desc:'Sample college venue for the UI demo; not an official campus record.',building:'COSTE',category:'Colleges',lat:-8.8965,lng:33.4451,image:'https://images.unsplash.com/photo-1562774053-701939374585?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-014',title:'COSTE Computer Lab',desc:'Sample college venue for the UI demo; not an official campus record.',building:'COSTE',category:'Computer Labs',lat:-8.8965,lng:33.4451,image:'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-015',title:'COSTE Project Room',desc:'Sample college venue for the UI demo; not an official campus record.',building:'COSTE',category:'Colleges',lat:-8.8965,lng:33.4451,image:'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-016',title:'Estate Office',desc:'Sample estate venue for the UI demo; not an official campus record.',building:'Estate Wing',category:'Administration',lat:-8.8939,lng:33.4440,image:'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'MUST-VEN-017',title:'Maintenance Office',desc:'Sample estate venue for the UI demo; not an official campus record.',building:'Estate Wing',category:'Administration',lat:-8.8939,lng:33.4440,image:'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=700&auto=format&fit=crop&q=80',distance:'Sample location'},
{id:'Comp Lab 01',title:'Central computer lab 1',capacity:50,desc:'Computer laboratory · placeholder image',building:'Computer Laboratory Wing',category:'Computer Labs',image:'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'Comp Lab 02',title:'Central computer lab 2',capacity:50,desc:'Computer laboratory · placeholder image',building:'Computer Laboratory Wing',category:'Computer Labs',image:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'WCL03',title:'workshop computer lab 03',capacity:50,desc:'Workshop venue · placeholder image',building:'Workshop',category:'Computer Labs',image:'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'NLH4',title:'New Lecture hall 4',capacity:378,desc:'Workshop venue · placeholder image',building:'Workshop',category:'Academic',image:'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'NLH5',title:'New Lecture hall 5',capacity:378,desc:'Workshop venue · placeholder image',building:'Workshop',category:'Academic',image:'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'AW',title:'Automotive workshop',capacity:50,desc:'Workshop venue · placeholder image',building:'Workshop',category:'Workshops',image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'RAC',title:'Refrigeration and Aircondition',capacity:50,desc:'Workshop venue · placeholder image',building:'Workshop',category:'Workshops',image:'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'TH 01',title:'THEATRE 1',capacity:110,desc:'Theatre Zone venue · placeholder image',building:'Theatre Zone',category:'Academic',image:'https://images.unsplash.com/photo-1503095396549-807759245b35?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'TH 02',title:'THEATRE 2',capacity:110,desc:'Theatre Zone venue · placeholder image',building:'Theatre Zone',category:'Academic',image:'https://images.unsplash.com/photo-1503095396549-807759245b35?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'C.BSMT',title:'Central Basement Hall',capacity:250,desc:'Central Hall Wing venue · placeholder image',building:'Central Hall Wing',category:'Academic',image:'https://images.unsplash.com/photo-1562774053-701939374585?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'NYERR.HL',title:'Nyerere Hall',capacity:500,desc:'Central Hall Wing venue · placeholder image',building:'Central Hall Wing',category:'Academic',image:'https://images.unsplash.com/photo-1562774053-701939374585?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'SP. HL',title:'SPORTS HALL',capacity:500,desc:'Central Hall Wing venue · placeholder image',building:'Central Hall Wing',category:'Sports & Playgrounds',image:'https://images.unsplash.com/photo-1562774053-701939374585?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'coste comp . 004',title:'coste computer lab 204(004)',capacity:40,desc:'COSTE and Laboratory Zone venue · placeholder image',building:'COSTE and Laboratory Zone',category:'Computer Labs',image:'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'CLR 1',title:'Coste Lecture Room 1',capacity:120,desc:'COSTE and Laboratory Zone venue · placeholder image',building:'COSTE and Laboratory Zone',category:'Academic',image:'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'CLR 2',title:'Coste Lecture Room 2',capacity:120,desc:'COSTE and Laboratory Zone venue · placeholder image',building:'COSTE and Laboratory Zone',category:'Academic',image:'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'CLR 3',title:'Coste Lecture Room 3',capacity:120,desc:'COSTE and Laboratory Zone venue · placeholder image',building:'COSTE and Laboratory Zone',category:'Academic',image:'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'},
{id:'BIOW',title:'Biomedical workshop (Coste Laboratory)',capacity:120,desc:'COSTE and Laboratory Zone venue · placeholder image',building:'COSTE and Laboratory Zone',category:'Workshops',image:'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&auto=format&fit=crop&q=85',distance:'Location not verified'}
];
let saved=JSON.parse(localStorage.getItem('mustDemoSaved')||'[]'),favorites=JSON.parse(localStorage.getItem('mustDemoFavorites')||'[]'),often=JSON.parse(localStorage.getItem('mustOften')||'[]'),map=null,bLayer=null,vLayer=null,routeLayer=null,heroIndex=0,heroTimer=null,previousBuildingScreen='home',previousBuildingScroll=0,currentBuilding=null;
saved=saved.map(x=>venues.find(v=>v.id===x||v.title===x)?.id).filter(Boolean);favorites=favorites.map(x=>venues.find(v=>v.id===x||v.title===x)?.id).filter(Boolean);often=often.map(x=>venues.find(v=>v.id===x||v.title===x)?.id).filter(Boolean);
const heroSlides=[
{type:'Campus',title:'Explore MUST Campus',desc:'Find campus buildings, discover venues and explore the places you need.',image:'https://images.unsplash.com/photo-1562774053-701939374585?w=1500&auto=format&fit=crop&q=85',action:'Explore Campus Map',run:()=>go('map')},
{type:'Featured Venue',title:'Dr Magufuli Library',desc:'Discover the library and its study facilities at MUST.',image:'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1500&auto=format&fit=crop&q=85',action:'View Venue',run:()=>openVenue('Reading Room')},
{type:'Featured Venue',title:'Academic Block',desc:'Explore academic facilities and learning spaces.',image:'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1500&auto=format&fit=crop&q=85',action:'View Venue',run:()=>openVenue('Lecture Hall A')},
{type:'Featured Venue',title:'Workshop',desc:'Find technical workshop facilities around the campus.',image:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1500&auto=format&fit=crop&q=85',action:'View Venue',run:()=>openVenue('MW')}
];
function renderHero(){const s=heroSlides[heroIndex];document.getElementById('heroImage').src=s.image;document.getElementById('heroImage').alt=s.title;document.getElementById('heroEyebrow').textContent=s.type;document.getElementById('heroTitle').textContent=s.title;document.getElementById('heroDescription').textContent=s.desc;const a=document.getElementById('heroAction');a.textContent=s.action;a.onclick=s.run;document.getElementById('heroDots').innerHTML=heroSlides.map((x,i)=>'<i role="button" aria-label="Go to slide '+(i+1)+'" onclick="setHero('+i+')" style="opacity:'+(i===heroIndex?'1':'.45')+'"></i>').join('')}
function setHero(i){heroIndex=(i+heroSlides.length)%heroSlides.length;renderHero();restartHero()}
function moveHero(n){setHero(heroIndex+n)}
function restartHero(){clearInterval(heroTimer);heroTimer=setInterval(()=>{heroIndex=(heroIndex+1)%heroSlides.length;renderHero()},6000)}

function toast(s){let t=document.getElementById('toast');t.textContent=s;t.style.display='block';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.style.display='none',2600)}
function notice(s){toast(s)}
function go(tab){document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));document.getElementById(tab==='home'?'home':tab+'Screen').classList.add('active');document.body.classList.toggle('building-detail-open',tab==='buildingDetail');document.querySelectorAll('.bottom button').forEach(x=>x.classList.toggle('active',x.dataset.tab===tab));document.getElementById('results').style.display='none';if(tab==='map')setTimeout(initMap,120);if(tab==='saved')renderSaved();window.scrollTo({top:0,behavior:'smooth'})}
function buildingCardMarkup(b){
  const button=document.createElement('button');button.type='button';button.className='directorycard';
  button.addEventListener('click',()=>openBuilding(b.name));
  const img=document.createElement('img');img.src=b.image;img.alt=b.name;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
  img.addEventListener('error',()=>{img.alt=b.name+' image unavailable';img.classList.add('image-unavailable')},{once:true});
  const info=document.createElement('span');const title=document.createElement('b');title.textContent=b.name;const desc=document.createElement('small');desc.textContent=b.desc;info.append(title,desc);
  const arrow=document.createElementNS('http://www.w3.org/2000/svg','svg');arrow.setAttribute('viewBox','0 0 24 24');arrow.setAttribute('aria-hidden','true');
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','m9 18 6-6-6-6');arrow.append(path);
  button.append(img,info,arrow);return button;
}
function renderBuildings(){
  const homeRail=document.getElementById('buildings');homeRail.replaceChildren();
  buildings.forEach(b=>{
    const card=document.createElement('article');card.className='buildingcard';card.tabIndex=0;card.setAttribute('role','button');
    card.addEventListener('click',()=>openBuilding(b.name));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openBuilding(b.name)}});
    const img=document.createElement('img');img.src=b.image;img.alt=b.name;img.loading='eager';img.decoding='async';img.referrerPolicy='no-referrer';
    img.addEventListener('error',()=>{img.alt=b.name+' image unavailable';img.classList.add('image-unavailable')},{once:true});
    const info=document.createElement('div');const title=document.createElement('b');title.textContent=b.name;const desc=document.createElement('small');desc.textContent=b.desc;info.append(title,desc);
    card.append(img,info);homeRail.append(card);
  });
  const directory=document.getElementById('buildingDirectory');directory.replaceChildren();
  buildings.forEach(b=>directory.append(buildingCardMarkup(b)));
}
function card(v){return '<article class="venuecard" role="button" tabindex="0" onclick="openVenue(\''+v.id+'\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openVenue(\''+v.id+'\')}"><img src="'+v.image+'" alt="'+v.title+'"><div class="vbody"><h3>'+v.title+'</h3><p>'+v.building+' · '+v.desc+'</p><small class="venue-reference">'+v.id+'</small><div class="vactions"><button onclick="event.stopPropagation();openVenue(\''+v.id+'\')">View Venue</button><button onclick="event.stopPropagation();focusVenue(\''+v.id+'\')">View on Map</button></div></div></article>'}
function renderVenues(list,id){document.getElementById(id).innerHTML=list.length?list.map(card).join(''):'<div class="empty">No matching demo venues.</div>'}
function openSheet(title,sub,rows,buttons){document.getElementById('detailTitle').textContent=title;document.getElementById('detailSub').textContent=sub;document.getElementById('detailRows').innerHTML=rows.map(r=>'<div class="detail"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>').join('');let a=document.getElementById('detailActions');a.innerHTML='';buttons.forEach((x,i)=>{let b=document.createElement('button');b.textContent=x[0];if(i===buttons.length-1)b.className='alt';b.onclick=x[1];a.appendChild(b)});document.getElementById('overlay').classList.add('show')}
function closeSheet(){document.getElementById('overlay').classList.remove('show')}
function venueActionButton(label,path,fn,active=false){const b=document.createElement('button');b.type='button';b.className='venue-icon-action'+(active?' is-active':'');b.setAttribute('aria-label',label);b.title=label;b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg>';b.addEventListener('click',fn);return b}
function toggleFavorite(reference,button){const v=resolveVenue(reference);if(!v)return;const id=v.id;favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem('mustDemoFavorites',JSON.stringify(favorites));if(button){button.classList.toggle('is-active',favorites.includes(id));button.setAttribute('aria-label',favorites.includes(id)?'Remove from favourites':'Add to favourites');button.title=favorites.includes(id)?'Remove from favourites':'Add to favourites'}toast(favorites.includes(id)?'Added to Favourites':'Removed from Favourites')}
let activeVenueGallery=[],activeVenueGalleryIndex=0;
function venueGallery(v){
 const extras={
  'Library':['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&auto=format&fit=crop&q=85','https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=900&auto=format&fit=crop&q=85'],
  'Administration':['https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=85','https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&auto=format&fit=crop&q=85'],
  'Workshops':['https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&auto=format&fit=crop&q=85','https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&auto=format&fit=crop&q=85'],
  'Computer Labs':['https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=85','https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&auto=format&fit=crop&q=85'],
  'Academic':['https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&auto=format&fit=crop&q=85','https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=900&auto=format&fit=crop&q=85'],
  'Colleges':['https://images.unsplash.com/photo-1562774053-701939374585?w=900&auto=format&fit=crop&q=85','https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&auto=format&fit=crop&q=85']
 };
 return [v.image,...(extras[v.category]||extras.Academic)].slice(0,3);
}
function renderVenueGallery(images,index,title){
 const frame=document.getElementById('venueGallery');
 frame.ontouchstart=e=>{window.venueTouchStartX=e.changedTouches[0].clientX};
 frame.ontouchend=e=>{const delta=e.changedTouches[0].clientX-window.venueTouchStartX;if(Math.abs(delta)>45)moveVenueGallery(delta<0?1:-1)};
 activeVenueGallery=images;activeVenueGalleryIndex=(index+images.length)%images.length;
 const image=document.getElementById('detailImage');image.src=images[activeVenueGalleryIndex];image.alt=title+' photo '+(activeVenueGalleryIndex+1);image.hidden=false;
 document.getElementById('venueGalleryCount').textContent=(activeVenueGalleryIndex+1)+' / '+images.length;
 document.getElementById('venueGalleryDots').innerHTML=images.map((_,i)=>'<button type="button" class="venue-gallery-dot'+(i===activeVenueGalleryIndex?' active':'')+'" aria-label="Show photo '+(i+1)+'" onclick="showVenueGallery('+i+')"></button>').join('');
}
function showVenueGallery(index){const title=document.getElementById('detailTitle').textContent;renderVenueGallery(activeVenueGallery,index,title)}
function moveVenueGallery(direction){showVenueGallery(activeVenueGalleryIndex+direction)}
function resolveVenue(reference){return venues.find(x=>x.id===reference||x.title===reference)||null}
function openVenue(reference){let v=resolveVenue(reference);if(!v)return;often=[v.id,...often.filter(x=>x!==v.id)].slice(0,10);localStorage.setItem('mustOften',JSON.stringify(often));const gallery=venueGallery(v);renderVenueGallery(gallery,0,v.title);
document.getElementById('detailTitle').textContent=v.title;document.getElementById('detailSub').textContent=v.building+' · '+v.category;document.getElementById('detailRows').innerHTML=[['Venue Reference',v.id],...(v.code?[['Venue Code',v.code]]:[]),['Building / Wing',v.building],...(v.capacity?[['Capacity',v.capacity+' people']]:[]),['Floor','Not provided'],['Location','Not verified']].map(r=>'<div class="detail"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>').join('');const actions=document.getElementById('detailActions');actions.replaceChildren();const heart='<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"/>';const bookmark='<path d="M6 3h12v18l-6-4-6 4z"/>';const download='<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>';const share='<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.7 6.6-4.4m-6.6 7 6.6 4.4"/>';const mapPath='<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>';const route='<path d="M5 20V7a3 3 0 1 1 3 3H5m14 4v3a3 3 0 1 1-3-3h3m-8-3 3 3-3 3"/>';actions.append(venueActionButton('Save',bookmark,()=>save(v.id),saved.includes(v.id)),venueActionButton('Favourite',heart,e=>toggleFavorite(v.id,e.currentTarget),favorites.includes(v.id)),venueActionButton('Download',download,()=>downloadVenue(v)),venueActionButton('Share',share,()=>shareVenue(v)),venueActionButton('View on Map',mapPath,()=>{closeSheet();focusVenue(v.id)}),venueActionButton('Get Directions',route,()=>startRoute(v)));document.getElementById('overlay').classList.add('show')}
function openBuilding(name){
  const b=buildings.find(x=>x.name===name);if(!b)return;
  previousBuildingScreen=document.querySelector('.screen.active')?.id.replace('Screen','')||'home';
  if(previousBuildingScreen==='buildingDetail')previousBuildingScreen='home';
  previousBuildingScroll=window.scrollY;currentBuilding=b;
  const image=document.getElementById('buildingDetailImage');image.src=b.image;image.alt=b.name;image.referrerPolicy='no-referrer';
  document.getElementById('buildingDetailTitle').textContent=b.name;
  document.getElementById('buildingDetailDescription').textContent=b.desc;
  const list=venues.filter(v=>v.building===name);const target=document.getElementById('buildingVenueList');target.replaceChildren();
  if(list.length){list.forEach(v=>{
    const card=document.createElement('article');card.className='building-venue-card';card.tabIndex=0;card.setAttribute('role','button');card.addEventListener('click',()=>openVenue(v.id));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openVenue(v.id)}});
    const venueImage=document.createElement('img');venueImage.src=v.image;venueImage.alt=v.title;venueImage.loading='lazy';venueImage.decoding='async';venueImage.referrerPolicy='no-referrer';
    const info=document.createElement('div');info.className='building-venue-info';
    const title=document.createElement('b');title.textContent=v.title;
    const category=document.createElement('small');category.textContent=v.category+' · '+v.desc;const reference=document.createElement('small');reference.className='venue-reference';reference.textContent=v.id;
    info.append(title,category,reference);
    const actions=document.createElement('div');actions.className='building-venue-actions';
    const view=document.createElement('button');view.type='button';view.textContent='View Venue';view.addEventListener('click',e=>{e.stopPropagation();openVenue(v.id)});
    const mapButton=document.createElement('button');mapButton.type='button';mapButton.textContent='View on Map';mapButton.addEventListener('click',e=>{e.stopPropagation();focusVenue(v.id)});
    actions.append(view,mapButton);card.append(venueImage,info,actions);target.append(card);
  })}else{const empty=document.createElement('p');empty.className='note';empty.textContent='No venue records have been added yet.';target.append(empty)}
  go('buildingDetail');
}
function backFromBuilding(){let target=previousBuildingScreen||'home';go(target);requestAnimationFrame(()=>window.scrollTo({top:previousBuildingScroll,behavior:'instant'}))}
function focusCurrentBuilding(){if(currentBuilding)focusBuilding(currentBuilding)}
function save(reference){const v=resolveVenue(reference);if(!v)return;if(!saved.includes(v.id))saved.push(v.id);localStorage.setItem('mustDemoSaved',JSON.stringify(saved));toast('Saved to My Saved Venues');closeSheet();renderSaved()}
function removeSaved(reference){saved=saved.filter(x=>x!==reference);localStorage.setItem('mustDemoSaved',JSON.stringify(saved));renderSaved()}
function renderSaved(){const items=saved.map(resolveVenue).filter(Boolean);document.getElementById('savedList').innerHTML=items.length?items.map(v=>'<div class="saveditem"><b>'+v.title+'</b><small class="venue-reference">'+v.id+'</small><div><button onclick="openVenue(\''+v.id+'\')">View</button> <button onclick="removeSaved(\''+v.id+'\')">Remove</button></div></div>').join():'<div class="empty">Your saved venues will appear here.</div>'}
function downloadVenue(v){let blob=new Blob([JSON.stringify({demo:true,venue:v},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=v.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.json';a.click();URL.revokeObjectURL(url);toast('Demo venue data downloaded')}
function shareVenue(v){if(!navigator.onLine){toast('Sharing requires an internet connection.');return}if(navigator.share)navigator.share({title:v.title,text:'Explore '+v.title+' at MUST'}).catch(()=>{});else toast('Sharing is not supported by this browser.')}
function filterCategory(cat){let found=venues.filter(v=>v.category===cat||v.building===cat);renderVenues(found,'nearby');document.querySelector('#home .sectitle h2').textContent=cat+' Venues';document.querySelector('#home .sectitle h2').scrollIntoView({behavior:'smooth',block:'center'})}
function showBuildings(){go('buildings')}
function showPopular(){document.getElementById('popular').scrollIntoView({behavior:'smooth',block:'center'})}
function showOftenVisited(){let list=often.map(resolveVenue).filter(Boolean);renderVenues(list,'nearby');document.querySelector('#home .sectitle h2').textContent='Often Visited';document.querySelector('#home .sectitle h2').scrollIntoView({behavior:'smooth',block:'center'});if(!list.length)toast('Open venues to build your Often Visited list.')}
function startDestination(){openSheet('Get Directions','Choose a destination to preview a demo route.',venues.map(v=>['Destination',v.title]),[['Choose first venue',()=>{closeSheet();openVenue(venues[0].id)}],['Close',closeSheet]])}
function openAdmin(){openSheet('Admin Access','FOR ADMINISTRATION USE ONLY',[['Access','Demo preview'],['Authentication','Not connected']],[['Close',closeSheet]])}
function runSearch(q){q=(q||document.getElementById('search').value).trim().toLowerCase();if(!q)return;let v=venues.find(x=>(x.title+' '+x.building+' '+x.category).toLowerCase().includes(q));let b=buildings.find(x=>x.name.toLowerCase().includes(q));document.getElementById('results').style.display='none';if(v)openVenue(v.id);else if(b)openBuilding(b.name);else toast('No matching result found.')}
document.getElementById('search').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();runSearch()}});
document.getElementById('search').addEventListener('input',e=>{
  const q=e.target.value.toLowerCase().trim(),results=document.getElementById('results');
  results.replaceChildren();if(!q){results.style.display='none';return}
  const items=[...venues.map(v=>({name:v.title,type:'Venue',id:v.id})),...buildings.map(b=>({name:b.name,type:'Building'}))].filter(x=>(x.name+' '+x.type).toLowerCase().includes(q));
  items.forEach(item=>{const option=document.createElement('button');option.type='button';const name=document.createElement('b');name.textContent=item.name;const type=document.createElement('small');type.textContent=item.type;option.append(name,type);option.addEventListener('click',()=>{results.style.display='none';if(item.type==='Building')openBuilding(item.name);else openVenue(item.id)});results.append(option)});
  if(!items.length){const empty=document.createElement('button');empty.type='button';empty.textContent='No matching results';results.append(empty)}
  results.style.display='block';
});
function initMap(){if(map){map.invalidateSize();return}if(!window.L){document.getElementById('map').textContent='Map could not load. Check internet connection.';return}map=L.map('map').setView([-8.895,33.445],17);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:20,attribution:'© OpenStreetMap'}).addTo(map);bLayer=L.markerClusterGroup();vLayer=L.layerGroup();buildings.filter(b=>Number.isFinite(b.lat)&&Number.isFinite(b.lng)).forEach(b=>bLayer.addLayer(L.marker([b.lat,b.lng]).bindPopup('<b>'+b.name+'</b><br><button onclick="openBuilding(\''+b.name+'\')">View building</button>')));venues.filter(v=>Number.isFinite(v.lat)&&Number.isFinite(v.lng)).forEach(v=>L.marker([v.lat,v.lng]).bindPopup('<b>'+v.title+'</b><br><button onclick="openVenue(\''+v.id+'\')">View venue</button>').addTo(vLayer));map.addLayer(bLayer);map.addLayer(vLayer)}
function mapFilter(type,btn){document.querySelectorAll('.maptools button').forEach(x=>x.classList.remove('on'));btn.classList.add('on');initMap();if(!map)return;if(type==='all'){map.addLayer(bLayer);map.addLayer(vLayer)}if(type==='building'){map.addLayer(bLayer);map.removeLayer(vLayer)}if(type==='venue'){map.removeLayer(bLayer);map.addLayer(vLayer)}}
function focusVenue(reference){let v=resolveVenue(reference);if(!v)return;if(!Number.isFinite(v.lat)||!Number.isFinite(v.lng)){toast('Location has not been verified for this venue yet.');return}go('map');setTimeout(()=>{map.setView([v.lat,v.lng],19);L.popup().setLatLng([v.lat,v.lng]).setContent(v.title+' · sample coordinates').openOn(map)},250)}
function focusBuilding(b){closeSheet();go('map');setTimeout(()=>map.setView([b.lat,b.lng],18),250)}
function startRoute(reference){const v=typeof reference==='object'?reference:resolveVenue(reference);if(!v)return;closeSheet();go('map');setTimeout(()=>{if(!map)return;map.setView([v.lat,v.lng],18);if(routeLayer)map.removeLayer(routeLayer);routeLayer=L.polyline([[-8.895,33.445],[v.lat,v.lng]],{color:'#3D857D',weight:5,dashArray:'7 9'}).addTo(map);L.popup().setLatLng([v.lat,v.lng]).setContent(v.title+' · sample route only').openOn(map);toast('Demo route only; real walking paths are not connected.')},250)}
function locate(){if(!navigator.geolocation){toast('Location is not supported on this device.');return}navigator.geolocation.getCurrentPosition(p=>{go('map');setTimeout(()=>{map.setView([p.coords.latitude,p.coords.longitude],18);L.circleMarker([p.coords.latitude,p.coords.longitude],{radius:8,color:'#3D857D'}).addTo(map).bindPopup('Your location').openPopup()},250)},()=>toast('Please allow location permission.'),{enableHighAccuracy:true,timeout:12000})}
renderHero();restartHero();renderBuildings();renderVenues(venues,'nearby');renderVenues(venues.slice(0,4),'popular');renderSaved();
