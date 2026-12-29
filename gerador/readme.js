const fs=require('fs'),d=process.argv[2],P='painel';
const alt=n=>fs.readFileSync(`${d}/${P}/${n}.svg`,'utf8').match(/<title>(.*?)<\/title>/)[1].replace(/"/g,'&quot;');
const pic=n=>`<picture><source media="(max-width: 767px)" srcset="${P}/${n}-celular.svg"><img src="${P}/${n}.svg" width="100%" alt="${alt(n)}"></picture>`;
const L=n=>`<p align="center">${pic(n)}</p>\n`,H=n=>`<h3>${pic('titulo-'+n)}</h3>\n`;
const D=(...a)=>`<p align="center">\n${a.map(n=>`<img src="${P}/${n}.svg" width="415" alt="${alt(n)}">`).join('\n')}\n</p>\n`;
fs.writeFileSync(d+'/README.md',[L('capa-processador'),H('sobre'),L('sobre'),H('tecnologias'),D('tec-interface','tec-servidor','tec-automacao','tec-infra'),H('projetos'),L('projeto-crm'),D('projeto-campanhas','projeto-monitoramento'),H('entregas'),D('entrega-automacao','entrega-agentes','entrega-integracoes','entrega-roteador'),H('resultados'),L('resultados'),H('registro'),L('registro-dezembro'),`<details>\n<summary><b>Ver meses anteriores</b></summary>\n<br>\n`,...['novembro','outubro','setembro','agosto'].map(m=>L('registro-'+m)),`</details>\n`].join('\n'));
