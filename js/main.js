(() => {
  const langButton = document.querySelector('#language');
  const choices = document.querySelector('#choices');
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');
  const query = new URLSearchParams(location.search).get('lang');
  let lang = query;
  try { lang ||= localStorage.getItem('hgs.lang'); } catch {}
  function showLanguage(code) {
    lang = code === 'vi' ? 'vi' : 'en';
    document.documentElement.lang = lang;
    document.title = document.body.dataset[lang];
    document.querySelectorAll('[data-vi]:not(body)').forEach(el => {
      el.dataset.en ??= el.textContent;
      el.textContent = el.dataset[lang];
    });
    document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', el.dataset.lang === lang));
    document.querySelectorAll('[data-alt]').forEach(el => {
      el.dataset.original ??= el.alt;
      el.alt = lang === 'vi' ? el.dataset.alt : el.dataset.original;
    });
    if (langButton) {
      langButton.querySelector('span').textContent = lang.toUpperCase();
      langButton.ariaLabel = lang==='vi'?'Ngôn ngữ':'Language';
      menu.ariaLabel = lang==='vi'?'Điều hướng':'Navigation';
    }
    document.querySelectorAll('a[data-page]').forEach(a => {
      const u = new URL(a.href);
      u.searchParams.set('lang',lang);
      a.href=u;
    });
  }
  showLanguage(lang);
  if (!langButton) return;
  function closeMenus() {
    choices.hidden=true;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    langButton.setAttribute('aria-expanded','false');
  }
  document.addEventListener('click', e => {
    const languageOpen = !choices.hidden;
    const navOpen = nav.classList.contains('open');
    closeMenus();
    if(langButton.contains(e.target) && !languageOpen){
      choices.hidden=false;
      langButton.setAttribute('aria-expanded','true');
    } else if (menu.contains(e.target) && !navOpen){
      nav.classList.add('open');
      menu.setAttribute('aria-expanded','true');
    } else if(e.target.closest('[data-lang]')){
      showLanguage(e.target.closest('[data-lang]').dataset.lang);
      try {
        localStorage.setItem('hgs.lang',lang);
        const url=new URL(location.href);
        url.searchParams.set('lang',lang);
        history.replaceState(null,'',url);
      } catch {}
      langButton.focus();
    }
  });
  document.addEventListener('keydown', e => {
    if(e.key==='Escape'){
      if(!choices.hidden) langButton.focus();
      if(nav.classList.contains('open')) menu.focus();
      closeMenus();
    }
  });
  const copy=document.querySelector('#copy');
  if(copy)copy.addEventListener('click',async()=>{
    const email=document.querySelector('#email');
    const report=document.querySelector('#notice');
    try {
      await navigator.clipboard.writeText(email.textContent);
      report.textContent=lang==='vi'?'Đã sao chép email':'Email copied';
    } catch {
      const range=document.createRange();
      range.selectNodeContents(email);
      const selection=getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      report.textContent=lang==='vi'?'Chọn Sao chép để lưu địa chỉ':'Select Copy to save the address';
    }
    setTimeout(()=>report.textContent='',3500);
  });
  const dialog=document.querySelector('dialog');
  if(dialog){
    document.querySelector('#preview').onclick=()=>dialog.showModal();
    dialog.onclick=e=>{if(e.target===dialog||e.target.closest('button')) dialog.close()};
  }
})();
