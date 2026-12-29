// Gera as imagens do perfil. Uso: npm i opentype.js@1.3.4 && node gerar.js <pasta de saída>
const fs=require('fs'),path=require('path'),ot=require('opentype.js');
const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
const load=f=>{const b=fs.readFileSync(path.join(__dirname,'fontes',f));return ot.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))};
const FT={r:load('plex-400.woff'),m:load('plex-500.woff'),b:load('plex-600.woff')};
const AZUL='#7fa8d9',CLARO='#eef1f5',TEXTO='#b4bcc8',LINHA='#2f3640',FUNDO='#151920';
let G;
const larg=(s,z,f)=>FT[f].getAdvanceWidth(s,z);
function T(s,x,y,z,f,cor){const F=FT[f],k=z/F.unitsPerEm,gl=F.stringToGlyphs(s);let px=0,o='';
 gl.forEach((g,i)=>{if(!g.index)console.log('FALTA GLIFO em',s);const id=f+g.index;if(!G.has(id))G.set(id,g.getPath(0,0,F.unitsPerEm).toPathData(0));if(G.get(id))o+=`<use href="#${id}" x="${Math.round(px)}"/>`;px+=g.advanceWidth+(gl[i+1]?F.getKerningValue(g,gl[i+1]):0)});
 return `<g fill="${cor}" transform="translate(${x} ${y}) scale(${k.toFixed(5)})">${o}</g>`}
function quebra(s,z,f,w){const r=[];let l='';for(const p of s.split(' ')){const n=l?l+' '+p:p;if(larg(n,z,f)>w&&l){r.push(l);l=p}else l=n}r.push(l);return r}
const P=(s,x,y,z,f,cor,w,lh)=>quebra(s,z,f,w).map((l,i)=>T(l,x,y+i*lh,z,f,cor)).join('');
const painel=(w,h)=>`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="10" fill="${FUNDO}" stroke="${LINHA}" stroke-width="1.5"/>`;
function salva(n,w,h,t,fn){G=new Map();const c=fn(),gl=[...G].filter(e=>e[1]).map(([k,d])=>`<path id="${k}" d="${d}"/>`).join('');const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${t}</title><defs>${gl}</defs>${c}</svg>`;fs.writeFileSync(path.join(out,n+'.svg'),s);console.log(n,w+'x'+h,Math.round(s.length/1024)+'KB')}

// Capa
const FRASE='Desenvolvo sistemas web de atendimento, vendas e automação, do banco de dados à interface.';
const LOCAL='Pontual Consignados, Brasília DF';
const ALT=`Bruno Reis, desenvolvedor full stack. ${FRASE} ${LOCAL}.`;
// Camadas de um sistema, da interface ao banco
function camadas(cx,cy,e){const L=(y,op,cor)=>`<path d="M${cx} ${cy+y-38*e}L${cx+92*e} ${cy+y}L${cx} ${cy+y+38*e}L${cx-92*e} ${cy+y}Z" fill="${FUNDO}" stroke="${cor}" stroke-width="2" stroke-linejoin="round" opacity="${op}"/>`;
 return L(52*e,1,'#4b5563')+L(17*e,1,'#66717f')+L(-18*e,1,'#8a95a5')+`<path d="M${cx} ${cy-91*e}L${cx+92*e} ${cy-53*e}L${cx} ${cy-15*e}L${cx-92*e} ${cy-53*e}Z" fill="${AZUL}"/>`}
salva('capa',860,250,ALT,()=>painel(860,250)+T('Bruno Reis',44,92,58,'b',CLARO)+T('Desenvolvedor full stack',46,130,25,'m',AZUL)+P(FRASE,46,170,18.5,'r',TEXTO,500,26)+T(LOCAL,46,224,15.5,'r','#8a95a5')+camadas(710,134,.98));
salva('capa-celular',415,300,ALT,()=>painel(415,300)+T('Bruno Reis',26,78,52,'b',CLARO)+T('Desenvolvedor full stack',27,116,25,'m',AZUL)+P(FRASE,27,160,20,'r',TEXTO,362,29)+T(LOCAL,27,266,17,'r','#8a95a5'));

// Tecnologias por camada
const S=[['Interface',[['javascript','JavaScript'],['html5','HTML5'],['css3','CSS3']]],
['Servidor',[['nodedotjs','Node.js'],['express','Express'],['socketdotio','Socket.IO']]],
['Dados e filas',[['postgresql','PostgreSQL'],['redis','Redis']]],
['Automação',[['puppeteer','Puppeteer'],['googleappsscript','Apps Script'],['googlesheets','Google Sheets']]],
['Infraestrutura',[['docker','Docker'],['pm2','PM2'],['git','Git'],['github','GitHub']]]];
const logo=n=>fs.readFileSync(path.join(__dirname,'icones',n+'.svg'),'utf8').match(/ d="([^"]+)"/)[1];
const item=(n,t,x,y,z)=>`<path transform="translate(${x} ${y-17})" d="${logo(n)}" fill="${AZUL}"/>`+T(t,x+34,y+1,z,'m',CLARO);
const ALTS=S.map(([a,l])=>`${a}: ${l.map(x=>x[1]).join(', ')}`).join('. ')+'.';
salva('tecnologias',860,5*58+12,ALTS,()=>painel(860,5*58+12)+S.map(([a,l],i)=>{const y=41+i*58;return (i?`<path d="M28 ${y-35}H832" stroke="${LINHA}"/>`:'')+T(a,32,y+1,18.5,'r',TEXTO)+l.map(([n,t],j)=>item(n,t,206+j*158,y,18)).join('')}).join(''));
let alt=14;const blocos=S.map(([a,l])=>{const y=alt;alt+=48+Math.ceil(l.length/2)*42+10;return [a,l,y]});
salva('tecnologias-celular',415,alt,ALTS,()=>painel(415,alt)+blocos.map(([a,l,y],i)=>(i?`<path d="M24 ${y-3}H391" stroke="${LINHA}"/>`:'')+T(a,26,y+30,18.5,'r',TEXTO)+l.map(([n,t],j)=>item(n,t,26+(j%2)*186,y+68+(j>>1)*42,19.5)).join('')).join(''));
