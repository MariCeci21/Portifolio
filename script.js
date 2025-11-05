const cabecalho = document.getElementById('cabecalho');
const alturaCabecalho = () => (cabecalho ? cabecalho.offsetHeight : 0);


const seletores = '.navegacao__link[href^="#"], .botao[href^="#"], a[href^="#"]';
document.querySelectorAll(seletores).forEach(link => {
  link.addEventListener('click', (e) => {
    const alvoId = link.getAttribute('href');
    if (!alvoId || alvoId === '#') return;

    const alvo = document.querySelector(alvoId);
    if (!alvo) return;

    e.preventDefault();

    const topo = Math.max(
      0,
      alvo.getBoundingClientRect().top + window.pageYOffset - alturaCabecalho() - 6
    );

    window.scrollTo({ top: topo, behavior: 'smooth' });

  
    const botaoMenu = document.getElementById('botao-menu');
    const navegacao = document.getElementById('navegacao');
    botaoMenu?.classList.remove('aberto');
    botaoMenu?.setAttribute('aria-expanded', 'false');
    navegacao?.classList.remove('aberta');
  });
});


const botaoCurriculo = document.getElementById('botao-curriculo');

if (botaoCurriculo) {
  botaoCurriculo.addEventListener('click', (e) => {
    e.preventDefault();

  
    const arquivo = 'Curriculo.pdf';


    const link = document.createElement('a');
    link.href = arquivo;
    link.download = 'Curriculo.pdf'; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}
