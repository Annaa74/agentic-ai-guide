/* Approved sculptural art family. Decorative illustrations never carry lesson data. */
const ART_ASSETS={loops:'assets/idea-loops.webp',book:'assets/idea-book.webp',path:'assets/idea-path.webp'};
const ART_ROUTES={home:'loops',plan:'book',library:'book',roadmap:'path',glossary:'book',research:'book',newsletter:'book',method:'loops',visual:'loops',playground:'loops',revision:'loops',practice:'book',activities:'path',progress:'path',materials:'book',must:'loops',designlab:'loops'};
function artImage(kind='loops',className='',lazy=false){return `<span class="sculpture-art ${className}" aria-hidden="true"><img src="${ART_ASSETS[kind]||ART_ASSETS.loops}" width="1254" height="1254" alt="" decoding="async" ${lazy?'loading="lazy"':''}></span>`;}
function artHeading(title,kind='loops'){return `<header class="sculpture-heading"><h1>${title}</h1>${artImage(kind,'page-art')}</header>`;}
