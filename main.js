const ano = document.getElementById('ano');
if (ano) ano.textContent = new Date().getFullYear();

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.troca-btn');
  if (!btn) return;
  const troca = btn.closest('.troca-wrap').querySelector('.troca');
  const ativo = troca.classList.toggle('alt');
  btn.setAttribute('aria-pressed', ativo);
});
