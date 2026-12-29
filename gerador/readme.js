const fs=require('fs'),d=process.argv[2];
const alt=n=>fs.readFileSync(`${d}/imagens/${n}.svg`,'utf8').match(/<title>(.*?)<\/title>/)[1].replace(/"/g,'&quot;');
const pic=n=>`<picture><source media="(max-width: 767px)" srcset="imagens/${n}-celular.svg"><img src="imagens/${n}.svg" width="100%" alt="${alt(n)}"></picture>`;
const L=n=>`<p align="center">${pic(n)}</p>\n`,H=n=>`<h3>${pic('titulo-'+n)}</h3>\n`;
const D=(...a)=>`<p align="center">\n${a.map(n=>`<img src="imagens/${n}.svg" width="415" alt="${alt(n)}">`).join('\n')}\n</p>\n`;
fs.writeFileSync(d+'/README.md',[L('capa-processador'),H('tecnologias'),D('tec-interface','tec-motor','tec-robos','tec-pulso'),H('projetos'),L('projeto-nucleo'),D('projeto-vetor','projeto-orbita'),H('pessoais'),D('projeto-radar','projeto-cofre'),L('projeto-sentinela'),H('registro'),L('registro')].join('\n'));
