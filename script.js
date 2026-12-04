// Keep the page dependency-free. External resources intentionally open directly.
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const target=document.querySelector(a.getAttribute('href'));
  if(target){
    e.preventDefault();
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
    history.replaceState(null,'',a.getAttribute('href'));
  }
}));

// Copy-to-clipboard for the BibTeX block.
document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{
  const text=document.getElementById(btn.dataset.copy).innerText.trim();
  try{
    await navigator.clipboard.writeText(text);
    btn.textContent='Copied';
  }catch(err){
    const range=document.createRange();
    range.selectNodeContents(document.getElementById(btn.dataset.copy));
    const sel=window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
    btn.textContent='Selected, press Ctrl+C';
  }
  setTimeout(()=>{btn.textContent='Copy';},2000);
}));
