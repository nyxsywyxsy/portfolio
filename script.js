/* PORTFOLIO ENGINE v1.2 — normally DO NOT EDIT.
   Content is in settings.js, projects.js, journal.js; colours in style.css.
   This file uses the same data contract the separate editor will export.
   No database, server, credentials or publishing actions are used. */
(() => {
  'use strict';
  const S = window.PORTFOLIO_SETTINGS;
  const $ = id => document.getElementById(id);
  const main = $('main');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const arr = value => Array.isArray(value) ? value : [];
  if (!S || !Array.isArray(window.PORTFOLIO_PROJECTS) || !Array.isArray(window.PORTFOLIO_JOURNAL)) {
    main.textContent = S?.labels?.dataError || 'Content could not be loaded. Check settings.js, projects.js and journal.js.';
    return;
  }
  const L = S.labels;
  const label = key => L[key] ?? key;
  const fmt = (key, values) => label(key).replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ''));
  const validId = id => typeof id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id);
  const unique = values => [...new Set(values.filter(x => typeof x === 'string' && x.trim()))];
  function entries(data) {
    const seen = new Set();
    return arr(data).filter(item => {
      if (!item || item.published === false) return false;
      if (!validId(item.id) || !item.title || seen.has(item.id)) {
        console.warn('Skipped invalid or duplicate portfolio entry:', item?.id);
        return false;
      }
      seen.add(item.id);
      return true;
    });
  }
  const projects = entries(window.PORTFOLIO_PROJECTS);
  const posts = entries(window.PORTFOLIO_JOURNAL).sort((a,b) => String(b.date||'').localeCompare(String(a.date||'')));
  const categoriesOf = p => unique(arr(p.categories)).length ? unique(arr(p.categories)) : [label('noCategory')];
  const categoryNames = unique([...arr(S.categories), ...projects.flatMap(categoriesOf)]);
  const categories = S.showEmptyCategories === false ? categoryNames.filter(c => projects.some(p => categoriesOf(p).includes(c))) : categoryNames;
  let order = [...projects].sort((a,b) => Number(!!b.featured)-Number(!!a.featured));
  let filter = null, tag = null, query = '', view = S.defaultView === 'list' ? 'list' : 'grid';
  let current = {kind:'works'};
  const route = (kind,id) => '#' + kind + (id ? '/' + encodeURIComponent(id) : '');
  const scrollBehavior = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  function readRoute() {
    let [kind,id] = location.hash.slice(1).split('/');
    if (!kind) kind = 'works';
    if (kind === 'project' || (kind === 'journal' && id)) {
      try { id = decodeURIComponent(id||''); } catch { id = ''; }
      const item = (kind === 'project' ? projects : posts).find(p => p.id === id);
      return item ? {kind,id,item} : {kind:'missing'};
    }
    return ['works','journal','about'].includes(kind) ? {kind} : {kind:'missing'};
  }
  // Only ordinary links and local asset paths are accepted. Never inject raw HTML.
  function safeUrl(value, media=false) {
    if (typeof value !== 'string' || !value.trim()) return '';
    const raw=value.trim();
    // Embedded raster images are supported for offline editor previews.
    if (media && /^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(raw)) return raw;
    if (raw.startsWith('#')) return media ? '' : raw;
    try {
      const u=new URL(raw,document.baseURI);
      if (['http:','https:'].includes(u.protocol)) return raw;
      if (!media && ['mailto:','tel:'].includes(u.protocol)) return raw;
      if (u.protocol==='file:' && location.protocol==='file:' && !/^[a-z][a-z0-9+.-]*:/i.test(raw)) return raw;
    } catch {}
    return '';
  }
  const mediaObj = m => typeof m === 'string' ? {src:m,alt:''} : (m && typeof m==='object' ? m : {});
  const targetAttrs = url => /^https?:\/\//i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : '';
  function link(m, cls='pill') {
    const url=safeUrl(m?.url);
    return url ? `<a class="${cls}${m.primary?' active':''}"${fontAttr(m.font)} href="${esc(url)}"${targetAttrs(url)}>${esc(m.text || url)}</a>` : `<span class="notice">${esc(label('invalidLink'))}</span>`;
  }
  function nav(kind, text, id, cls='pill', active=false) {
    return `<a class="${cls}${active?' active':''}" href="${route(kind,id)}"${active?' aria-current="page"':''}>${esc(text)}</a>`;
  }
  function thumb(m, hover) {
    m=mediaObj(m); hover=mediaObj(hover);
    const url=safeUrl(m.src,true), h=safeUrl(hover.src,true);
    if (!url) return `<div class="thumb"><div class="placeholder"><span class="fileicon" aria-hidden="true">◇</span><span>${esc(label('imagePlaceholder'))}</span></div></div>`;
    return `<div class="thumb"><img class="cover" src="${esc(url)}" alt="${esc(m.alt)}" loading="lazy">${h?`<img class="cover hover-image" src="${esc(h)}" alt="" aria-hidden="true" loading="lazy">`:''}</div>`;
  }
  // V1.1 OPTIONAL PLACEMENT FIELDS — older data works without these.
  // align: left / center / right; captionAlign: independent text alignment.
  // width: small / medium / full; ratio: 30:70 / 50:50 / 70:30.
  // V1.2 — fixed font allowlist; optional settings, entry and block overrides.
  const FONTS = {"arial": "Arial, Helvetica, sans-serif", "georgia": "Georgia, 'Times New Roman', serif", "mono": "monospace", "chakra": "'Chakra Petch', Arial, sans-serif", "vt323": "'VT323', monospace", "space": "'Space Mono', monospace"};
  const fontChoice = v => typeof v==='string' && Object.hasOwn(FONTS,v) ? v : '';
  const fontAttr = v => fontChoice(v) ? ' data-portfolio-font="'+v+'"' : '';
  const typeRoles = {
    galleryHeading:'.intro h1', galleryDescription:'.intro p', cardTitle:'.cardbody h3,.journalentry h2',
    entryTitle:'.detailtitle', entryDescription:'.detaillead', sectionHeading:'.contentsection h2',
    subheading:'.contentsection h3,.related h3', body:'.contentsection p:not(.label),.contentsection blockquote,.journalentry p,.journaltease p',
    caption:'.main figcaption,.contentsection p.label', code:'.contentsection pre,.contentsection pre code',
    journalHeading:'.detailtitle', journalDescription:'.detaillead', aboutHeading:'.detailtitle', aboutDescription:'.detaillead',
    teaserHeading:'.journaltease h3', sidebarName:'.identity h2', sidebarIndex:'.indexgroup h3,.index-empty,.sidefoot,.identity p,.indexbtn small',
    sidebarEntry:'.indexbtn', navigation:'.toolbar .pill,.main .pill,.main .tag', titlebar:'.titlebar b', statusbar:'.status', labels:'.main .label:not(.contentsection .label),.detailmeta,.cardtop,.stamp,.sample-label'
  };
  function applyTypography() {
    const settings=S.typography||{}, entry=current.item?.typography||{};
    let external=false;
    const apply=(el,id)=>{if(!fontChoice(id))return;el.style.fontFamily=FONTS[id];if(['chakra','vt323','space'].includes(id))external=true;};
    const role=(key,id)=>{if(typeRoles[key]&&fontChoice(id))document.querySelectorAll(typeRoles[key]).forEach(el=>apply(el,id));};
    for(const key of Object.keys(typeRoles)){
      if(['journalHeading','journalDescription'].includes(key)&&!(current.kind==='journal'&&!current.item))continue;
      if(['aboutHeading','aboutDescription'].includes(key)&&current.kind!=='about')continue;
      role(key,settings[key]);
    }
    if(current.item)for(const key of ['entryTitle','entryDescription','sectionHeading','subheading','body','caption','code','navigation','labels']){if(!fontChoice(entry[key]))continue;main.querySelectorAll(key==='navigation'?'.pill,.tag':typeRoles[key]).forEach(el=>apply(el,entry[key]));}
    main.querySelectorAll('[data-portfolio-font]').forEach(el=>{apply(el,el.dataset.portfolioFont);if(el.tagName==='PRE')el.querySelectorAll('code').forEach(c=>apply(c,el.dataset.portfolioFont));});
    if(external&&!document.getElementById('portfolio-font-families')){
      const link=document.createElement('link');link.id='portfolio-font-families';link.rel='stylesheet';link.href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=Space+Mono:wght@400;700&family=VT323&display=swap";document.head.append(link);
    }
  }
  const alignment = value => ['left','center','right'].includes(value) ? value : '';
  const alignClass = (value, prefix='align') => alignment(value) ? ' '+prefix+'-'+value : '';
  const widthClass = value => ['small','medium','full'].includes(value) ? ' '+value : '';
  const ratioClass = value => ['30:70','50:50','70:30'].includes(value) ? ' ratio-'+value.replace(':','-') : '';
  function imageBlock(m, cls='media-block') {
    m=mediaObj(m);
    const url=safeUrl(m.src,true);
    const width=['small','medium','full'].includes(m.width)?m.width:'full';
    if (!url) return `<div class="notice">${esc(m.caption||label('imagePlaceholder'))}</div>`;
    const image=`<img src="${esc(url)}" alt="${esc(m.alt)}" loading="lazy">`;
    return `<figure class="${cls} ${width}${alignClass(m.align,'place')}${m.width && cls==='detailhero' ? ' explicit-width' : ''}">${url.startsWith('data:')?image:`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(label('imageLink')+(m.alt?' — '+m.alt:''))}">${image}</a>`}${m.caption?`<figcaption${alignment(m.captionAlign)?` class="${alignClass(m.captionAlign).trim()}"`:``}${fontAttr(m.captionFont)}>${esc(m.caption)}</figcaption>`:''}</figure>`;
  }
  function videoUrl(value) {
    try {
      const u=new URL(value);
      if (!['https:','http:'].includes(u.protocol)) return '';
      const host=u.hostname.toLowerCase().replace(/^www\./,'');
      let id;
      if (host==='youtu.be') id=u.pathname.split('/')[1];
      else if (['youtube.com','m.youtube.com','youtube-nocookie.com'].includes(host)) {
        id=u.searchParams.get('v');
        if(!id && /^\/(shorts|embed|live)\//.test(u.pathname)) id=u.pathname.split('/')[2];
      }
      if (id && /^[A-Za-z0-9_-]{11}$/.test(id)) return 'https://www.youtube-nocookie.com/embed/'+id;
      if (['vimeo.com','player.vimeo.com'].includes(host)) {
        const match=u.pathname.match(/^\/(?:video\/)?(\d+)(?:\/([a-z0-9]+))?\/?$/i);
        if(match) {
          const token=u.searchParams.get('h')||match[2];
          return 'https://player.vimeo.com/video/'+match[1]+(token&&/^[a-z0-9]+$/i.test(token)?'?h='+token:'');
        }
      }
    } catch {}
    return '';
  }
  // Each block is data only. Same renderer works on a project, journal or About page.
  function blocks(list, prefix='block') {
    return arr(list).map((b,i) => {
      if(!b || typeof b!=='object') return '';
      const key=prefix+'-'+i;
      switch(b.type) {
        case 'heading': return b.level===3 ? `<h3 class="${alignClass(b.align).trim()}"${fontAttr(b.font)}>${esc(b.text)}</h3>` : `<h2 id="${key}" class="${alignClass(b.align).trim()}"${fontAttr(b.font)}>${esc(b.text)}</h2>`;
        case 'text': return `<p class="${alignClass(b.align).trim()}"${fontAttr(b.font)}>${esc(b.text)}</p>`;
        case 'image': return imageBlock(b);
        case 'gallery': return `<div class="media-grid${widthClass(b.width)}${alignClass(b.align,'place')}" style="--columns:${Math.min(4,Math.max(1,Math.round(Number(b.columns)||2)))}">${arr(b.images).map(x=>imageBlock(x)).join('')}</div>`;
        case 'columns': return `<div class="two-columns${ratioClass(b.ratio)}"><div>${blocks(b.left,key+'-left')}</div><div>${blocks(b.right,key+'-right')}</div></div>`;
        case 'video': {
          const url=videoUrl(b.url);
          if(!url) return `<div class="notice">${esc(b.caption||label('videoPlaceholder'))}</div>`;
          const player=`<div class="video-block"><button class="pill active" type="button" data-video="${esc(url)}" aria-label="${esc(label('playVideo'))}">▶ ${esc(label('playVideo'))}</button></div>${b.caption?`<p class="label${alignClass(b.captionAlign)}"${fontAttr(b.captionFont)}>${esc(b.caption)}</p>`:''}`;
          return alignment(b.align)||widthClass(b.width)?`<div class="video-placement${widthClass(b.width)}${alignClass(b.align,'place')}">${player}</div>`:player;
        }
        case 'link': return `<p class="${alignment(b.align)?'link-placement'+alignClass(b.align):''}">${link(b)}</p>`;
        case 'quote': return `<blockquote class="${alignClass(b.align).trim()}"${fontAttr(b.font)}>${esc(b.text)}${b.credit?`<footer>— ${esc(b.credit)}</footer>`:''}</blockquote>`;
        case 'code': return `<pre class="${alignClass(b.align).trim()}"${fontAttr(b.font)}><code>${esc(b.text)}</code></pre>`;
        case 'divider': return '<hr>';
        default: return '';
      }
    }).join('');
  }
  function groupedBlocks(content) {
    let sections=[], group={heading:null,blocks:[]};
    for (const b of arr(content)) {
      if (b?.type==='heading' && b.level!==3) {
        if (group.heading||group.blocks.length) sections.push(group);
        group={heading:b,blocks:[]};
      } else group.blocks.push(b);
    }
    if (group.heading||group.blocks.length) sections.push(group);
    const body=sections.map((g,i)=>`<section class="contentsection" id="section-${i}">${g.heading?`<h2 class="${alignClass(g.heading.align).trim()}"${fontAttr(g.heading.font)}>${esc(g.heading.text)}</h2>`:''}${blocks(g.blocks,'section-'+i+'-block')}</section>`).join('');
    const buttons=sections.map((g,i)=>g.heading?`<button type="button" class="pill" data-section="section-${i}">${esc(g.heading.text)}</button>`:'').join('');
    return {body,buttons};
  }
  function setStatus(s) { $('status').textContent=s; }
  function tagsHtml(values, clickable=true) {
    return unique(arr(values)).length?`<div class="tags" aria-label="${esc(label('tags'))}">${unique(arr(values)).map(t=>clickable?`<button class="tag" type="button" data-tag="${esc(t)}">${esc(t)}</button>`:`<span class="tag">${esc(t)}</span>`).join('')}</div>`:'';
  }
  function renderIndex() {
    const kind=current.kind==='project'?'works':current.kind;
    const mainLinks=[['works','allWorks'],['journal','journal'],['about','about']];
    $('toolbar').innerHTML=mainLinks.map(([k,l])=>nav(k,label(k==='works'?'works':l),null,'pill',kind===k)).join('')+`<button type="button" class="pill mobileindex" data-index>${esc(label('index'))}</button><span class="path">${esc('/ '+S.archiveName+' / '+(current.kind==='project'?label('works')+' / ':current.kind==='journal'&&current.item?label('journal')+' / ':'')+(current.item?.title||label(current.kind)))}</span>`;
    $('index').innerHTML=`<div class="indexgroup"><h3>${esc(label('navigation'))}</h3>${mainLinks.map(([k,l])=>`<a class="indexbtn${kind===k&&!current.item?' active':''}" href="${route(k)}"><span class="folder" aria-hidden="true"></span>${esc(label(l))}</a>`).join('')}</div>`+categories.map(cat=>{
      const items=projects.filter(p=>categoriesOf(p).includes(cat));
      return `<div class="indexgroup"><h3><button type="button" class="category-heading" data-filter="${esc(cat)}">${esc(cat)}</button></h3>${items.map(p=>`<a class="indexbtn${current.kind==='project'&&current.id===p.id?' active':''}" href="${route('project',p.id)}"${current.kind==='project'&&current.id===p.id?' aria-current="page"':''}><span class="folder" aria-hidden="true"></span>${esc(p.title)}<small>${esc(p.year)}</small></a>`).join('')||`<div class="index-empty">${esc(label('emptyCategory'))}</div>`}</div>`;
    }).join('');
  }
  function gallery() {
    const matches=order.filter(p=>(!filter||categoriesOf(p).includes(filter))&&(!tag||arr(p.tags).includes(tag))&&[p.title,p.year,p.format,p.description,...categoriesOf(p),...arr(p.tags)].join(' ').toLowerCase().includes(query.toLowerCase()));
    main.innerHTML=`<div class="intro"><div><div class="label">${esc(label('galleryIndex'))}</div><h1>${esc(S.galleryHeading)} <em>${esc(S.galleryHeadingAccent)}</em></h1><p>${esc(S.galleryDescription)}</p></div><div class="stamp">${esc(S.siteTitle)}<br>${esc(S.yearRange)}</div></div>
      <div class="gallerybar"><div class="filters"><button type="button" class="pill${!filter&&!tag?' active':''}" data-all aria-pressed="${!filter&&!tag}">${esc(label('all'))}</button>${categories.map(c=>`<button type="button" class="pill${filter===c?' active':''}" data-filter="${esc(c)}" aria-pressed="${filter===c}">${esc(c)}</button>`).join('')}</div><div class="viewtools">${['grid','list'].map(v=>`<button type="button" class="pill${view===v?' active':''}" data-view="${v}" aria-pressed="${view===v}">${esc(label(v))}</button>`).join('')}${S.showShuffle!==false?`<button type="button" class="pill" data-shuffle>${esc(label('shuffle'))}</button>`:''}</div></div>
      ${tag?`<div class="tags"><span class="tag">${esc(label('filterTag'))}: ${esc(tag)}</span><button class="tag" data-clear-tag>${esc(label('clearTag'))}</button></div>`:''}
      <div class="cards${view==='list'?' list':''}">${matches.map(p=>`<a class="card" href="${route('project',p.id)}"><div class="cardtop"><span>${esc([p.year,p.format].filter(Boolean).join(' / '))}</span><span aria-hidden="true">↗</span></div>${thumb(p.thumbnail,p.hoverImage)}<div class="cardbody"><span class="open" aria-hidden="true">↗</span><h3${fontAttr(p.typography?.cardTitle)}>${esc(p.title)}</h3><p>${esc([...categoriesOf(p),p.year].filter(Boolean).join(' · '))}</p>${p.sample?`<span class="sample-label">${esc(label('sample'))}</span>`:p.featured?`<span class="sample-label">${esc(label('featured'))}</span>`:''}</div></a>`).join('')||`<div class="empty">${esc(label('noWorks'))}</div>`}</div>
      ${S.showJournalTeaser!==false?`<div class="journaltease"><div><div class="label">${esc(S.journalTeaserLabel)}</div><h3>${esc(S.journalTeaserTitle)}</h3><p>${esc(S.journalTeaserText)}</p></div>${nav('journal',label('openJournal'))}</div>`:''}`;
    applyTypography();
    setStatus(fmt('worksStatus',{shown:matches.length,total:projects.length,view:label(view)}));
  }
  function related(items,ids,kind) {
    const found=items.filter(x=>arr(ids).includes(x.id));
    return found.length?`<section class="related"><h3>${esc(label('related'))}</h3>${found.map(p=>nav(kind,p.title,p.id,'related-link')).join('')}</section>`:'';
  }
  function detail(p,isPost=false) {
    const {body,buttons}=groupedBlocks(p.content);
    const back=isPost?'journal':'works';
    main.innerHTML=`<div class="label">${esc(isPost?label('journal'):label('works'))} / ${esc(isPost?p.category||'':categoriesOf(p).join(' · '))}</div>
      <h1 class="detailtitle${alignClass(p.titleAlign)}">${esc(p.title)}</h1><div class="detailmeta${alignClass(p.titleAlign)}">${esc(isPost?[p.date,p.category].filter(Boolean).join(' · '):[p.year,p.format].filter(Boolean).join(' · '))}</div>
      ${p.sample?`<span class="sample-label">${esc(label('sample'))}</span>`:''}<p class="detaillead${alignClass(p.descriptionAlign)}">${esc(p.description)}</p>${tagsHtml(p.tags,!isPost)}
      <div class="detailnav" aria-label="${esc(label('sectionNav'))}">${arr(p.links).map(x=>link(x)).join('')}${buttons}</div>
      ${p.hero?imageBlock(p.hero,'detailhero'):isPost&&p.thumbnail?imageBlock(p.thumbnail,'detailhero'):''}${body}
      ${isPost?related(projects,p.relatedProjects,'project'):related(posts,p.relatedPosts,'journal')}
      ${nav(back,label(isPost?'backJournal':'backWorks'))}`;
    setStatus(fmt(isPost?'postStatus':'projectStatus',{title:p.title}));
  }
  function journal() {
    main.innerHTML=`<div class="label">${esc(label('journalIndex'))}</div><h1 class="detailtitle${alignClass(S.journalHeadingAlign)}">${esc(S.journalHeading)}</h1><p class="detaillead${alignClass(S.journalDescriptionAlign)}">${esc(S.journalDescription)}</p>${posts.map(p=>{
      const m=mediaObj(p.thumbnail), u=safeUrl(m.src,true);
      return `<article class="journalentry"><a href="${route('journal',p.id)}">${u?`<img src="${esc(u)}" alt="${esc(m.alt)}" loading="lazy">`:''}<div class="label">${esc([p.date,p.category].filter(Boolean).join(' / '))}</div><h2${fontAttr(p.typography?.cardTitle)}>${esc(p.title)} ↗</h2>${p.sample?`<span class="sample-label">${esc(label('sample'))}</span>`:''}<p>${esc(p.description)}</p>${tagsHtml(p.tags,false)}<span class="read-entry">${esc(label('readEntry'))} ↗</span></a></article>`;
    }).join('')||`<div class="empty">${esc(label('noPosts'))}</div>`}`;
    setStatus(fmt('journalStatus',{count:posts.length}));
  }
  function about() {
    main.innerHTML=`<div class="label">${esc(label('aboutIndex'))}</div><h1 class="detailtitle${alignClass(S.aboutHeadingAlign)}">${esc(S.aboutHeading)}</h1><p class="detaillead${alignClass(S.aboutTextAlign)}">${esc(S.aboutText)}</p>${groupedBlocks(S.aboutContent).body}<div class="detailnav">${arr(S.contactLinks).map(x=>link(x)).join('')}</div>${nav('works',label('explore'))}`;
    setStatus(label('aboutStatus'));
  }
  function render(focus=false) {
    current=readRoute();
    renderIndex();
    document.title=current.item?current.item.title+' — '+S.siteTitle:S.browserTitle;
    if(current.kind==='works') gallery();
    else if(current.kind==='project') detail(current.item);
    else if(current.kind==='journal') current.item?detail(current.item,true):journal();
    else if(current.kind==='about') about();
    else {main.innerHTML=`<div class="empty">${esc(label('notFound'))}</div>${nav('works',label('backWorks'))}`;setStatus(label('notFound'));}
    if(current.kind!=='works')applyTypography();
    if(focus && document.activeElement!==$('search')) { window.scrollTo(0,0); main.focus({preventScroll:true}); }
  }
  function showWorks() {
    if(current.kind==='works') gallery();
    else location.hash='works';
  }
  // UI events. Browser-native hash links preserve back/forward and direct project links.
  document.addEventListener('click',event=>{
    const a=event.target.closest('a[href="#works"]');
    if(a){filter=tag=null;query='';$('search').value='';if(current.kind==='works'){event.preventDefault();gallery();window.scrollTo(0,0);}return;}
    const b=event.target.closest('button');
    if(!b) return;
    if(b.hasAttribute('data-all')) {filter=tag=null;query='';$('search').value='';showWorks();}
    else if(b.hasAttribute('data-filter')) {filter=b.dataset.filter;tag=null;query='';$('search').value='';showWorks();}
    else if(b.hasAttribute('data-tag')) {tag=b.dataset.tag;filter=null;query='';$('search').value='';showWorks();}
    else if(b.hasAttribute('data-clear-tag')) {tag=null;showWorks();}
    else if(b.dataset.view) {view=b.dataset.view;gallery();}
    else if(b.hasAttribute('data-shuffle')) {for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}gallery();}
    else if(b.dataset.section) $(b.dataset.section)?.scrollIntoView({behavior:scrollBehavior(),block:'start'});
    else if(b.hasAttribute('data-index')) $('sidebar').scrollIntoView({behavior:scrollBehavior(),block:'start'});
    else if(b.dataset.video) {
      const iframe=document.createElement('iframe');
      iframe.src=b.dataset.video;iframe.title=label('videoTitle');iframe.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';
      b.parentElement.replaceChildren(iframe);
    }
  });
  // Broken paths show a useful message rather than a blank image.
  document.addEventListener('error',event=>{
    const img=event.target;if(img.tagName!=='IMG') return;
    if(img.classList.contains('hover-image')){img.remove();return;}
    const message=document.createElement('div');message.className='notice';message.textContent=label('missingImage');img.replaceWith(message);
  },true);
  $('skip').addEventListener('click',event=>{event.preventDefault();main.focus();main.scrollIntoView();});
  $('search').addEventListener('input',()=>{query=$('search').value;filter=tag=null;showWorks();});
  window.addEventListener('hashchange',()=>render(true));
  $('brand').textContent=S.siteTitle+' / '+label('works');
  $('creator').textContent=S.creatorName;$('subtitle').textContent=S.subtitle;
  $('sidefoot').textContent=S.sideNote;$('footer').textContent=S.footerText;
  $('skip').textContent=label('skip');$('search').placeholder=label('search');$('search').setAttribute('aria-label',label('search'));
  $('search').hidden=S.showSearch===false;$('toolbar').setAttribute('aria-label',label('mainNav'));$('index').setAttribute('aria-label',label('indexNav'));
  document.querySelector('meta[name="description"]').content=S.description;
  render();
})();
