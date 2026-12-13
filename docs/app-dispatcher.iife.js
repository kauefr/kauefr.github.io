(function(){var e=[{name:`Angular 14`,basePath:`/apps/angular14/`,entryPoint:`/apps/angular14/index.html`},{name:`TypeScript`,basePath:`/apps/ts/`,entryPoint:`/apps/ts/index.html`}];function t(e,t){return t.find(t=>n(e,t.basePath))}function n(e,t){let n=t.replace(/\/+$/,``);return e===n||e.startsWith(`${n}/`)}async function r(e){if(!e.ok)throw Error(`A resposta retornou HTTP ${e.status}.`);let t=e.headers.get(`content-type`)??``;if(!t.toLowerCase().includes(`text/html`))throw Error(`A resposta retornou Content-Type "${t||`desconhecido`}".`);let n=await e.text();if(!n.trim())throw Error(`A resposta retornou conteúdo vazio.`);return n}var i=1e4,a=`dispatcher-status`;async function o(){let n=t(location.pathname,e);if(!n)l();else{d(`<p>Carregando ${n.name}…</p>`),document.title=`${n.name} | kauefr.github.io`;try{c(await s(n.entryPoint))}catch(e){console.error(`Não foi possível carregar o app "${n.name}" em ${n.entryPoint}.`,e),u(n)}}}async function s(e){return r(await fetch(e,{cache:`no-cache`,headers:{Accept:`text/html`},signal:AbortSignal.timeout(i)}))}function c(e){document.open(),document.write(e),document.close()}function l(){document.title=`Página não encontrada | kauefr.github.io`,d(`
    <h1>Página não encontrada</h1>
    <p>Nenhum app corresponde a este endereço.</p>
    <p>Apps disponíveis:</p>
    <ul>${e.map(e=>`<li><a href="${e.basePath}">${e.name}</a></li>`).join(``)}</ul>
  `)}function u(e){document.title=`Erro ao carregar app | kauefr.github.io`,d(`
    <h1>Não foi possível abrir o app</h1>
    <p>O shell de <strong>${e.name}</strong> não carregou. Verifique a conexão e tente de novo.</p>
    <p><a href="${e.basePath}">Abrir a página inicial do app</a></p>
  `)}function d(e){let t=document.getElementById(a);t&&(t.innerHTML=e)}o()})();