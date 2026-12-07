document.getElementById('ano').textContent = new Date().getFullYear();

document.querySelectorAll('.troca-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const troca = btn.previousElementSibling;
    const ativo = troca.classList.toggle('alt');
    btn.setAttribute('aria-pressed', ativo);
  });
});
