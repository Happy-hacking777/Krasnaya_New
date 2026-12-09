(function(){

  /* ================= DATA =================
     Add a new object to COLLECTIONS or SHOP to have it appear
     automatically on the homepage and get its own page — nothing
     else in this file needs to change.

     Images are picked up automatically from the /images folder
     based on each item's slug — see README.md for the exact file
     list. You don't need to add an "image" field here; just save
     the photo with the right filename. */

  var COLLECTIONS = [
    {
      slug:'back-to-the-world',
      title:'Dialogue with the Wall',
      years:'2024–2025',
      palette:'pal-d',
      teaser:'The moment when a person becomes tired of constant communication with the outside world.',
      description:
        "In this series, the artist explores the moment when a person becomes tired of constant communication with the outside world and of seeing themselves through the eyes, reactions and expectations of others.\n\n"+
        "The figures turned away seem to choose a space of silence, where nothing needs to be explained or displayed. The wall becomes a boundary between the outer and inner worlds, the visible and the hidden.\n\n"+
        "It becomes the moment when a person stops being a reflection of the world around them and is left alone with themselves.",
      works:[
        {title:'Gala in white', size:'170 × 55 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:'€6,700', palette:'pal-a', images:4},
        {title:'Girls in Blue', size:'150 × 150 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:'€5,300', palette:'pal-d', images:5},
        {title:'Woman in Pink and Green', size:'120 × 120 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:'€3,700', palette:'pal-f', images:5},
        {title:'Boy in Blue', size:'160 × 110 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:'€4,500', palette:'pal-e'},
        {title:'Man in Green', size:'120 × 120 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:'€3,700', palette:'pal-d', images:5},
        {title:'Man in Yellow', size:'120 × 120 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:'€3,900', palette:'pal-a', images:4},
        {title:'Boy in Purple', size:'180 × 100 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:'€5,700', palette:'pal-b', images:3}
      ]
    },
    {
      slug:'patina-of-childhood',
      title:'The Patina of Childhood',
      years:'2014–2026',
      palette:'pal-a',
      teaser:'Childhood never truly disappears. It remains within us, changing and accumulating layers of experience as we grow older.',
      description:
        "Childhood never truly disappears. It remains within us, changing and accumulating layers of experience as we grow older. Memories gradually lose their clarity and become almost physical, like old toys marked by cracks, worn surfaces and traces of time.\n\n"+
        "In this series, Katya Krasnaya turns to toys as vessels of memory. Horses, dogs, bears and other familiar figures seem to have lived lives of their own. They have aged, yet they have not lost the essence of what they once were.\n\n"+
        "Their weathered surfaces become a metaphor for human memory and the passage of time. We change and grow older, gathering our own layers of experience, while continuing to carry within us the part of ourselves that once encountered these toys for the first time.\n\n"+
        "Childhood is not the past here. It is a state that continues to live within us, acquiring its own patina with time.",
      works:[
        {title:'Baby Toy Horse Zina', size:'100 × 100 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:null, palette:'pal-a'},
        {title:'Baby Horse Emma', size:'120 × 100 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:null, palette:'pal-b'},
        {title:'Toys Friendship', size:'100 × 100 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:'€2,700', palette:'pal-c'},
        {title:'Baby Doll Horse Manu', size:'100 × 100 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:null, palette:'pal-d'},
        {title:'Baby Dog Toy', size:'100 × 100 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:null, palette:'pal-e'},
        {title:'Zebra Girl Toy', size:'100 × 100 cm', medium:'Oil on canvas', location:'Lisbon', year:'2026', price:'€2,800', palette:'pal-f'},
        {title:'Rabbit Tom', size:'120 × 100 cm', medium:'Oil on canvas', location:'Lisbon', year:'2025', price:'€2,300', palette:'pal-a'},
        {title:'Rider Alice', size:'120 × 100 cm', medium:'Oil on canvas', location:'Lisbon', year:'2025', price:null, palette:'pal-b'},
        {title:'Llama Mamma', size:'120 × 100 cm', medium:'Oil on canvas', location:'Saint Petersburg', year:'2014', price:null, palette:'pal-c'},
        {title:'Bear Doll I', size:'100 × 80 cm', medium:'Oil on canvas', location:'Saint Petersburg', year:'2024', price:null, palette:'pal-d'},
        {title:'Bear Dolls II', size:'100 × 80 cm', medium:'Oil on canvas', location:'Moscow', year:'2021', price:null, palette:'pal-e'},
        {title:'Bear Dolls III', size:'100 × 80 cm', medium:'Oil on canvas', location:'Moscow', year:'2021', price:null, palette:'pal-f'},
        {title:'Bear Dolls IV', size:'100 × 80 cm', medium:'Oil on canvas', location:'Moscow', year:'2021', price:null, palette:'pal-a'},
        {title:'Bear Dolls V', size:'100 × 80 cm', medium:'Oil on canvas', location:'Moscow', year:'2021', price:null, palette:'pal-b'},
        {title:'Bear Dolls VI', size:'100 × 80 cm', medium:'Oil on canvas', location:'Moscow', year:'2021', price:null, palette:'pal-c'}
      ]
    },
    {
      slug:'in-between',
      title:'In Between',
      years:'2024–2025',
      palette:'pal-f',
      teaser:'Not every piece belongs to a single story. These are smaller studies made in the space between larger bodies of work.',
      description:
        "Not every piece belongs to a single story. In Between brings together works that live outside of a fixed series, including smaller studies, one-off ideas, and pieces made in the space between larger bodies of work.\n\n"+
        "Loosely connected by process rather than theme, they capture moments of experimentation: a form tested, a colour explored, an idea followed simply to see where it leads.\n\n"+
        "Together they form a quieter, more open kind of collection, one that keeps growing alongside the more defined series.",
      works:[
        {title:'Study I', size:'40 × 30 cm', year:'2025', price:null, palette:'pal-c'},
        {title:'Fragment', size:'30 × 30 cm', year:'2024', price:null, palette:'pal-b'},
        {title:'Sketch for a Larger Work', size:'50 × 40 cm', year:'2025', price:null, palette:'pal-a'},
        {title:'Untitled', size:'60 × 45 cm', year:'2024', price:null, palette:'pal-d'},
        {title:'Study II', size:'35 × 30 cm', year:'2025', price:null, palette:'pal-e'}
      ]
    },
    {
      slug:'house-in-khaos',
      title:'House/Chaos',
      years:'2025',
      palette:'pal-b',
      teaser:'A home is meant to be a place of order and shelter, until chaos finds its way inside.',
      description:
        "A home is meant to be a place of order and shelter. In this series, Katya Krasnaya looks at the moments when that order begins to shift, when objects, rooms and the people within them lose their fixed places.\n\n"+
        "Chaos here is more than destruction. It is also a new kind of freedom, a space where familiar things are rearranged and seen again for the first time.",
      works:[
        {title:'Marginalia', size:'30 × 30 cm', year:'2025', price:null, palette:'pal-c'},
        {title:'Echo', size:'50 × 40 cm', year:'2024', price:null, palette:'pal-e'},
        {title:'Interlude', size:'45 × 35 cm', year:'2024', price:null, palette:'pal-a'},
        {title:'Passage', size:'50 × 45 cm', year:'2024', price:null, palette:'pal-c'},
        {title:'Study III', size:'40 × 35 cm', year:'2025', price:null, palette:'pal-f'},
        {title:'Trace', size:'35 × 25 cm', year:'2025', price:null, palette:'pal-d'},
        {title:'Untitled II', size:'55 × 40 cm', year:'2025', price:null, palette:'pal-b'}
      ]
    }
  ];

  var SHOP = [
    {
      slug:'prints',
      name:'Prints',
      palette:'pal-b',
      teaser:'Archival giclée prints of original paintings, produced in small numbered editions.',
      description:'Archival giclée prints of original paintings, produced in small numbered editions on 300gsm cotton paper. Each print ships signed and rolled.',
      products:[
        {name:'Horse Giclée Print, A3', price:'€45', edition:'Edition of 50', palette:'pal-a', note:'Archival giclée on 300gsm cotton paper, signed and numbered.'},
        {name:'The Wall Giclée Print, A3', price:'€45', edition:'Edition of 50', palette:'pal-d'},
        {name:'Bear Giclée Print, A2', price:'€65', edition:'Edition of 30', palette:'pal-c'}
      ]
    },
    {
      slug:'t-shirts',
      name:'T-shirts',
      palette:'pal-c',
      teaser:'Original artwork printed on heavyweight cotton, wearable pieces from the studio.',
      description:'Original artwork printed on heavyweight cotton, cut for an easy, everyday fit.',
      products:[
        {name:'Horse Tee', price:'€35', edition:null, palette:'pal-a'},
        {name:'Studio Tee', price:'€30', edition:null, palette:'pal-f'},
        {name:'Turned Away Tee', price:'€35', edition:null, palette:'pal-d'}
      ]
    }
  ];

  var ABOUT = {
    lede:'b. 1985, Leningrad. Lives and works in Lisbon',
    body:[
      "Katya Krasnaya is a self-taught artist born in 1985 in Leningrad, now Saint Petersburg, Russia. Her interest in art began early, growing out of a natural curiosity about objects, forms and visual expression.",
      "Her practice moves between painting, sculpture and object-making, exploring unexpected forms and visually striking characters that attract attention and invite closer looking.",
      "Over the past several years, Krasnaya has exhibited extensively in Moscow and Saint Petersburg and worked on projects across Europe. She has been based in Lisbon, Portugal, for the past five years, where she continues to develop her artistic practice from her own studio."
    ],
    tags:['Painting','Sculpture','Objects']
  };

  /* ================= HELPERS ================= */

  function paras(text){ return text.split('\n\n').map(function(p){ return '<p>'+p+'</p>'; }).join(''); }

  function slugify(s){
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')
      .trim().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
  }

  // Builds the one-line "size · medium · location, year" caption shown
  // under a painting's title, in the same small font throughout.
  // medium/location are optional — plain works (no medium/location set)
  // still render as the original "size · year".
  function dimsLine(w){
    var parts = [];
    if(w.size) parts.push(w.size);
    if(w.medium) parts.push(w.medium);
    if(w.location) parts.push(w.location + (w.year ? ', '+w.year : ''));
    else if(w.year) parts.push(w.year);
    return parts.join(' · ');
  }

  // Where a real photo is expected to live for a given collection/
  // shop cover, or for one specific work/product — as a path with
  // no extension. See README.md for the base filenames; the exact
  // extension (.jpg / .JPG / .jpeg / .png …) doesn't matter, the
  // browser tries several automatically — see imgFallback() below.
  function coverImg(kind, slug){ return 'images/'+kind+'/'+slug+'/cover'; }
  function pieceImg(kind, parentSlug, pieceSlug){ return 'images/'+kind+'/'+parentSlug+'/'+pieceSlug; }

  // Tries each of these extensions in turn for a given base path,
  // so it doesn't matter whether a photo was saved as .jpg, .JPG,
  // .jpeg or .png — whichever one exists is used automatically.
  var IMG_EXTENSIONS = ['jpg','JPG','jpeg','JPEG','png','PNG'];
  window.imgFallback = function(img){
    var queue = (img.getAttribute('data-fallbacks') || '').split('|').filter(Boolean);
    if(queue.length){
      var next = queue.shift();
      img.setAttribute('data-fallbacks', queue.join('|'));
      img.src = next;
    } else {
      img.style.display = 'none'; // no matching file found — placeholder stays visible
    }
  };

  // Flips between the photos of a multi-image piece (main shot, detail
  // fragments, in-room views). dir is -1 (prev) or 1 (next).
  window.pieceNav = function(btn, dir){
    var wrap = btn.closest('.gallery-wrap');
    if(!wrap) return;
    var frames = wrap.querySelectorAll('.gallery-frame');
    if(frames.length < 2) return;
    var idx = parseInt(wrap.getAttribute('data-index') || '0', 10);
    idx = (idx + dir + frames.length) % frames.length;
    setPieceFrame(wrap, idx);
  };

  window.pieceGoto = function(btn, idx){
    var wrap = btn.closest('.gallery-wrap');
    if(!wrap) return;
    setPieceFrame(wrap, idx);
  };

  function setPieceFrame(wrap, idx){
    var frames = wrap.querySelectorAll('.gallery-frame');
    var dots = wrap.querySelectorAll('.gallery-dot');
    frames.forEach(function(f, i){ f.classList.toggle('active', i === idx); });
    dots.forEach(function(dt, i){ dt.classList.toggle('active', i === idx); });
    wrap.setAttribute('data-index', String(idx));
  }

  // Touch/swipe support for the piece gallery (mobile): a horizontal
  // swipe on the image flips to the next/previous photo, same as the
  // arrow buttons. A short vertical or tiny drag is ignored so normal
  // page scrolling still works.
  window.galleryTouchStart = function(e, el){
    var t = e.changedTouches[0];
    el._swipeX = t.clientX;
    el._swipeY = t.clientY;
  };
  window.galleryTouchEnd = function(e, el){
    if(el._swipeX == null) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - el._swipeX;
    var dy = t.clientY - el._swipeY;
    el._swipeX = null;
    if(Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy)) return;
    var wrap = el.closest('.gallery-wrap');
    if(!wrap) return;
    var frames = wrap.querySelectorAll('.gallery-frame');
    if(frames.length < 2) return;
    var idx = parseInt(wrap.getAttribute('data-index') || '0', 10);
    var dir = dx < 0 ? 1 : -1;
    idx = (idx + dir + frames.length) % frames.length;
    setPieceFrame(wrap, idx);
  };

  var arrowSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';

  function swatch(paletteClass, ratio, caption, imgBasePath, animClass){
    var img = '';
    if(imgBasePath){
      var candidates = IMG_EXTENSIONS.map(function(ext){ return imgBasePath+'.'+ext; });
      var first = candidates[0];
      var rest = candidates.slice(1).join('|');
      var isHero = ratio === 'ratio-hero';
      var loadAttrs = isHero ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
      img = '<img class="swatch-photo" src="'+first+'" data-fallbacks="'+rest+'" alt="" '+loadAttrs+' '+
            'onload="this.classList.add(\'is-loaded\');this.parentElement.classList.add(\'has-photo\')" onerror="imgFallback(this)">';
    }
    return '<div class="swatch '+paletteClass+' '+ratio+' '+(animClass||'')+'">'+
      '<span class="blob"></span>'+
      img+
      (caption ? '<span class="swatch-caption">'+caption+'</span>' : '')+
      '</div>';
  }

  // Hero image for a piece's detail page. Most pieces have a single
  // photo (falls back to plain swatch()). A piece with w.images > 1
  // (extra fragments / in-room shots, named base-2, base-3, ...) gets
  // a small flip-through gallery with prev/next arrows instead.
  function pieceGallery(w, kind, parentSlug, pieceSlug){
    var base = pieceImg(kind, parentSlug, pieceSlug);
    var count = w.images || 1;
    if(count <= 1){
      return swatch(w.palette, 'ratio-hero', null, base);
    }
    var frames = '';
    for(var i = 1; i <= count; i++){
      var imgBasePath = i === 1 ? base : base + '-' + i;
      var candidates = IMG_EXTENSIONS.map(function(ext){ return imgBasePath+'.'+ext; });
      var first = candidates[0];
      var rest = candidates.slice(1).join('|');
      var loadAttrs = i === 1 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
      frames += '<div class="gallery-frame'+(i===1?' active':'')+'">'+
        '<img class="swatch-photo" src="'+first+'" data-fallbacks="'+rest+'" alt="" '+loadAttrs+' '+
        'onload="this.classList.add(\'is-loaded\');this.closest(\'.swatch\').classList.add(\'has-photo\')" onerror="imgFallback(this)">'+
      '</div>';
    }
    var dots = '';
    for(var d = 0; d < count; d++){
      dots += '<button type="button" class="gallery-dot'+(d===0?' active':'')+'" aria-label="Photo '+(d+1)+' of '+count+'" onclick="pieceGoto(this,'+d+')"></button>';
    }
    return '<div class="gallery-wrap" data-index="0">'+
      '<div class="swatch '+w.palette+' ratio-hero gallery" ontouchstart="galleryTouchStart(event,this)" ontouchend="galleryTouchEnd(event,this)">'+
        '<span class="blob"></span>'+
        frames+
        '<button type="button" class="gallery-arrow prev" aria-label="Previous photo" onclick="pieceNav(this,-1)"><svg width="34" height="14" viewBox="0 0 34 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M33 7H3M11 1L3 7l8 6"/></svg></button>'+
        '<button type="button" class="gallery-arrow next" aria-label="Next photo" onclick="pieceNav(this,1)"><svg width="34" height="14" viewBox="0 0 34 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7h30M23 1l8 6-8 6"/></svg></button>'+
      '</div>'+
      '<div class="gallery-dots">'+dots+'</div>'+
      '</div>';
  }

  // Homepage hero: 1-3 studio photos that auto-advance (always
  // shifting left, looping seamlessly via a cloned first slide) and
  // can also be swiped manually on touch devices. Falls back to a
  // single static image if only banner.jpg exists.
  var HERO_IMAGES = ['images/banner/banner.jpg','images/banner/banner-2.jpg','images/banner/banner-3.jpg'];

  function heroBanner(){
    if(HERO_IMAGES.length <= 1){
      return '<div class="hero-banner enter"><img src="'+HERO_IMAGES[0]+'" alt="Katya Krasnaya, paintings in the studio" width="2400" height="1180"></div>';
    }
    var slides = HERO_IMAGES.map(function(src, i){
      return '<div class="hero-slide"><img src="'+src+'" alt="Katya Krasnaya, paintings in the studio" '+
        (i===0 ? 'width="2400" height="1180" loading="eager" fetchpriority="high"' : 'loading="lazy"')+'></div>';
    }).join('');
    var clone = '<div class="hero-slide" aria-hidden="true"><img src="'+HERO_IMAGES[0]+'" alt="" loading="lazy"></div>';
    return '<div class="hero-banner enter">'+
      '<div class="hero-track" data-index="0" data-count="'+HERO_IMAGES.length+'" '+
        'ontouchstart="heroTouchStart(event,this)" ontouchend="heroTouchEnd(event,this)">'+
        slides + clone +
      '</div>'+
    '</div>';
  }

  function setHeroTransform(track, idx, animated){
    if(!animated){
      track.classList.add('no-anim');
      track.style.transform = 'translateX(-'+(idx*100)+'%)';
      void track.offsetWidth; // force reflow so the jump is committed before re-enabling the transition
      track.classList.remove('no-anim');
    } else {
      track.style.transform = 'translateX(-'+(idx*100)+'%)';
    }
  }

  function heroNext(track){
    var count = parseInt(track.getAttribute('data-count')||'3', 10);
    var idx = parseInt(track.getAttribute('data-index')||'0', 10) + 1;
    setHeroTransform(track, idx, true);
    track.setAttribute('data-index', String(idx));
    if(idx === count){
      var onEnd = function(e){
        if(e.propertyName && e.propertyName !== 'transform') return;
        track.removeEventListener('transitionend', onEnd);
        setHeroTransform(track, 0, false);
        track.setAttribute('data-index', '0');
      };
      track.addEventListener('transitionend', onEnd);
    }
  }

  function heroPrev(track){
    var count = parseInt(track.getAttribute('data-count')||'3', 10);
    var idx = parseInt(track.getAttribute('data-index')||'0', 10);
    if(idx === 0){
      // Jump to the cloned slide first (visually identical to slide 0),
      // then animate backward from there — looks like a normal "previous".
      setHeroTransform(track, count, false);
      requestAnimationFrame(function(){
        requestAnimationFrame(function(){
          var next = count - 1;
          setHeroTransform(track, next, true);
          track.setAttribute('data-index', String(next));
        });
      });
      return;
    }
    idx -= 1;
    setHeroTransform(track, idx, true);
    track.setAttribute('data-index', String(idx));
  }

  var heroTimer = null;
  function initHeroBanner(){
    if(heroTimer){ clearInterval(heroTimer); heroTimer = null; }
    var track = document.querySelector('.hero-track');
    if(!track) return;
    heroTimer = setInterval(function(){ heroNext(track); }, 5200);
  }

  window.heroTouchStart = function(e, track){
    track._heroTouchX = e.changedTouches[0].clientX;
  };
  window.heroTouchEnd = function(e, track){
    if(track._heroTouchX == null) return;
    var dx = e.changedTouches[0].clientX - track._heroTouchX;
    track._heroTouchX = null;
    if(Math.abs(dx) < 40) return;
    if(dx < 0){ heroNext(track); } else { heroPrev(track); }
    initHeroBanner(); // restart the auto-advance timer after a manual swipe
  };

  /* ================= VIEWS ================= */

  function viewHome(){
    var artRows = COLLECTIONS.map(function(c,i){
      return '<div class="checker-row'+(i===0?' enter':'')+'">'+
        '<a class="row-media" href="#/art/'+c.slug+'" aria-label="'+c.title+'">'+swatch(c.palette,'ratio-natural','Study, '+c.years, coverImg('art', c.slug))+'</a>'+
        '<div class="row-content">'+
          '<h3>'+c.title+'</h3>'+
          '<p class="row-teaser">'+c.teaser+'</p>'+
          '<a class="explore" href="#/art/'+c.slug+'">Explore '+arrowSvg+'</a>'+
        '</div>'+
      '</div>';
    }).join('');

    var shopRows = SHOP.map(function(s,i){
      return '<div class="checker-row">'+
        '<a class="row-media" href="#/shop/'+s.slug+'" aria-label="'+s.name+'">'+swatch(s.palette,'ratio-tall',s.name, coverImg('shop', s.slug))+'</a>'+
        '<div class="row-content">'+
          '<div class="eyebrow">Shop</div>'+
          '<h3>'+s.name+'</h3>'+
          '<p class="row-teaser">'+s.teaser+'</p>'+
          '<a class="explore" href="#/shop/'+s.slug+'">Explore '+arrowSvg+'</a>'+
        '</div>'+
      '</div>';
    }).join('');

    return ''+
    heroBanner()+
    '<section class="section section--gallery" id="art">'+
      '<div class="section-head section-head--center">'+
        '<h2 class="enter">gallery</h2>'+
        '<p class="section-note enter enter-2">Artworks, gathered into ongoing collections.</p>'+
      '</div>'+
      '<div class="checker">'+artRows+'</div>'+
    '</section>'+

    /* Shop section hidden on the homepage for now — the code and data
       are untouched (shopRows above, SHOP array, viewShop/viewProduct),
       so it's a one-line change to bring back later: just re-add the
       '<section id="shop">'... block here. */

    '<section class="section" id="about">'+
      '<div class="section-head"><h2>About</h2></div>'+
      '<div class="about-grid">'+
        '<div class="about-media">'+swatch('pal-d','ratio-square','Portrait, studio', 'images/about/portrait')+'</div>'+
        '<div class="about-body">'+
          '<div class="eyebrow" style="margin-bottom:.9rem">'+ABOUT.lede+'</div>'+
          paras(ABOUT.body.join('\n\n'))+
        '</div>'+
      '</div>'+
    '</section>';
  }

  function viewCollection(slug){
    var c = COLLECTIONS.filter(function(x){ return x.slug===slug; })[0];
    if(!c) return notFound('art');
    var cards = c.works.map(function(w){
      var wSlug = slugify(w.title);
      return '<a class="card-link" href="#/art/'+c.slug+'/'+wSlug+'">'+
        swatch(w.palette,'ratio-natural', null, pieceImg('art', c.slug, wSlug))+
        '<div class="card-meta">'+
          '<span class="card-title">'+w.title+'</span>'+
          '<span class="card-price'+(w.price?'':' sold')+'">'+(w.price||'Sold')+'</span>'+
        '</div>'+
        '<div class="card-dims">'+(w.size?w.size+' · ':'')+w.year+'</div>'+
      '</a>';
    }).join('');

    return ''+
    '<div class="section" style="padding-top:var(--sp-4)">'+
      backLink('art','Art')+
      '<div class="detail-head enter">'+
        '<h1>'+c.title+'</h1>'+
      '</div>'+
      '<div class="detail-body enter enter-2">'+paras(c.description)+'</div>'+
      '<div class="grid">'+cards+'</div>'+
    '</div>';
  }

  function viewShop(slug){
    var s = SHOP.filter(function(x){ return x.slug===slug; })[0];
    if(!s) return notFound('shop');
    var cards = s.products.map(function(p){
      var pSlug = slugify(p.name);
      return '<a class="card-link" href="#/shop/'+s.slug+'/'+pSlug+'">'+
        swatch(p.palette,'ratio-square', null, pieceImg('shop', s.slug, pSlug))+
        '<div class="card-meta">'+
          '<span class="card-title">'+p.name+'</span>'+
          '<span class="card-price">'+p.price+'</span>'+
        '</div>'+
        (p.edition ? '<div class="card-edition">'+p.edition+'</div>' : '')+
      '</a>';
    }).join('');

    return ''+
    '<div class="section" style="padding-top:var(--sp-4)">'+
      backLink('shop','Shop')+
      '<div class="detail-head enter">'+
        '<div class="eyebrow" style="margin-bottom:.9rem">Shop</div>'+
        '<h1>'+s.name+'</h1>'+
      '</div>'+
      '<div class="detail-body enter enter-2">'+paras(s.description)+'</div>'+
      '<div class="grid">'+cards+'</div>'+
    '</div>';
  }

  function viewArtwork(collectionSlug, workSlug){
    var c = COLLECTIONS.filter(function(x){ return x.slug===collectionSlug; })[0];
    if(!c) return notFound('art');
    var w = c.works.filter(function(x){ return slugify(x.title)===workSlug; })[0];
    if(!w) return notFound('art');

    return ''+
    '<div class="section" style="padding-top:var(--sp-4)">'+
      '<a class="back-link" href="#/art/'+c.slug+'" aria-label="Back to '+c.title+'">'+
        '<svg width="26" height="14" viewBox="0 0 34 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M33 7H3M11 1L3 7l8 6"/></svg>'+
      '</a>'+
      '<div class="stage enter">'+pieceGallery(w, 'art', c.slug, workSlug)+'</div>'+
      '<div class="detail-head enter enter-2" style="margin-bottom:var(--sp-3)">'+
        '<div class="eyebrow" style="margin-bottom:.9rem">'+c.title+'</div>'+
        '<h1>'+w.title+'</h1>'+
      '</div>'+
      '<div class="piece-meta enter enter-2">'+
        '<span class="dims">'+dimsLine(w)+'</span>'+
        '<span class="price'+(w.price?'':' sold')+'">'+(w.price||'Sold')+'</span>'+
      '</div>'+
      (w.note ? '<p class="piece-note detail-body">'+w.note+'</p>' : '')+
    '</div>';
  }

  function viewProduct(categorySlug, productSlug){
    var s = SHOP.filter(function(x){ return x.slug===categorySlug; })[0];
    if(!s) return notFound('shop');
    var p = s.products.filter(function(x){ return slugify(x.name)===productSlug; })[0];
    if(!p) return notFound('shop');

    return ''+
    '<div class="section" style="padding-top:var(--sp-4)">'+
      '<a class="back-link" href="#/shop/'+s.slug+'" aria-label="Back to '+s.name+'">'+
        '<svg width="26" height="14" viewBox="0 0 34 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M33 7H3M11 1L3 7l8 6"/></svg>'+
      '</a>'+
      '<div class="stage enter">'+swatch(p.palette,'ratio-hero',null, pieceImg('shop', s.slug, productSlug))+'</div>'+
      '<div class="detail-head enter enter-2" style="margin-bottom:var(--sp-3)">'+
        '<div class="eyebrow" style="margin-bottom:.9rem">Shop · '+s.name+'</div>'+
        '<h1>'+p.name+'</h1>'+
      '</div>'+
      '<div class="piece-meta enter enter-2">'+
        '<span class="dims">'+(p.edition||'')+'</span>'+
        '<span class="price">'+p.price+'</span>'+
      '</div>'+
      (p.note ? '<p class="piece-note detail-body">'+p.note+'</p>' : '')+
    '</div>';
  }

  function backLink(section,label){
    return '<button class="back-link" data-goto="'+section+'">'+
      '<svg width="26" height="14" viewBox="0 0 34 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M33 7H3M11 1L3 7l8 6"/></svg>'+
      label+
    '</button>';
  }

  function notFound(section){
    return '<div class="section" style="padding-top:var(--sp-4)">'+backLink(section,'Home')+'<p>That page could not be found.</p></div>';
  }

  /* ================= ROUTER ================= */

  var app = document.getElementById('app');

  function goHome(sectionId){
    // Some targets (like the footer's #contact) are static markup that
    // exists on every page, not just the homepage — if it's already in
    // the DOM, just scroll straight to it. Targets that only exist
    // inside the homepage view (like #art/#about) fall through to the
    // old behaviour: navigate home first, then scroll once rendered.
    var t = document.getElementById(sectionId);
    if(t){ t.scrollIntoView({behavior:'smooth', block:'start'}); return; }
    window.__scrollTarget = sectionId;
    location.hash = '/';
  }

  function render(){
    var hash = location.hash.replace(/^#/,'') || '/';
    var parts = hash.split('/').filter(Boolean);
    var html;
    if(parts.length === 0){
      html = viewHome();
    } else if(parts[0] === 'art' && parts[2]){
      html = viewArtwork(parts[1], parts[2]);
    } else if(parts[0] === 'art' && parts[1]){
      html = viewCollection(parts[1]);
    } else if(parts[0] === 'shop' && parts[2]){
      html = viewProduct(parts[1], parts[2]);
    } else if(parts[0] === 'shop' && parts[1]){
      html = viewShop(parts[1]);
    } else {
      html = viewHome();
    }
    app.innerHTML = html;
    initHeroBanner();

    if(window.__scrollTarget){
      var id = window.__scrollTarget; window.__scrollTarget = null;
      requestAnimationFrame(function(){
        var t = document.getElementById(id);
        if(t) t.scrollIntoView({behavior:'smooth', block:'start'});
      });
    } else if(parts.length){
      window.scrollTo(0,0);
    }
  }

  document.addEventListener('click', function(e){
    var goto = e.target.closest('[data-goto]');
    if(goto){ e.preventDefault(); goHome(goto.getAttribute('data-goto')); }
  });

  function renderWithTransition(){
    app.classList.add('is-leaving');
    window.setTimeout(function(){
      render();
      app.classList.remove('is-leaving');
    }, 220);
  }

  window.addEventListener('hashchange', renderWithTransition);
  document.getElementById('year').textContent = new Date().getFullYear();
  render();

})();
