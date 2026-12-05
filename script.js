const modal = document.querySelector('#example');
document.querySelectorAll('.frames').forEach(button => {
  button.addEventListener('click', () => {
    modal.querySelector('h3').textContent = button.parentElement.querySelector('h3').textContent;
    modal.querySelector('p').textContent = button.dataset.caption;
    for (const prop of ['--x', '--y']) modal.style.setProperty(prop, button.style.getPropertyValue(prop));
    modal.showModal();
  });
});
modal.addEventListener('click', event => {
  const rect = modal.getBoundingClientRect();
  if (event.target === modal && (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom)) modal.close();
});
const copy = document.querySelector('[data-copy]');
copy.addEventListener('click', async () => {
  const source = document.getElementById('bibtex');
  try {
    await navigator.clipboard.writeText(source.textContent.trim());
    copy.textContent = 'Copied';
  } catch {
    source.closest('details').open = true;
    const range = document.createRange();
    range.selectNodeContents(source);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = 'Text selected';
  }
  setTimeout(() => { copy.textContent = 'Copy BibTeX'; }, 2200);
});
