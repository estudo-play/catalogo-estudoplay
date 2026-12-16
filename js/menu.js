const cabecalho = document.querySelector('.cabecalho');
const links = document.querySelectorAll('nav a');
let linkAtivo = null;

function destacarSecao() {
    // Antecipa o destaque quando a seção se aproxima do cabeçalho.
    const limite = cabecalho.offsetHeight + 100;
    const fimDaPagina = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let linkAtual = null;

    for (const link of links) {
        const secao = document.getElementById(link.hash.slice(1));
        if (secao && secao.getBoundingClientRect().top <= limite) {
            linkAtual = link;
        }
    }

    // O rodapé pode ser curto demais para alcançar o cabeçalho.
    if (fimDaPagina) {
        linkAtual = links[links.length - 1];
    }

    if (linkAtual === linkAtivo) return;

    if (linkAtivo) {
        linkAtivo.removeAttribute('aria-current');
    }
    if (linkAtual) {
        linkAtual.setAttribute('aria-current', 'location');
    }
    linkAtivo = linkAtual;
}

window.addEventListener('scroll', destacarSecao, { passive: true });
window.addEventListener('resize', destacarSecao);
destacarSecao();
