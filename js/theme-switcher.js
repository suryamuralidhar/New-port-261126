(() => {
  const cfg = window.SURYA_CONFIG || {};
  const themes = cfg.themes || {};
  const selects = () => Array.from(document.querySelectorAll('.theme-select'));
  function populateSelects(){
    selects().forEach(select=>{
      const current=select.value;
      select.innerHTML='';
      Object.entries(themes).forEach(([key,t],index)=>{const option=document.createElement('option');option.value=key;option.textContent=String(index+1).padStart(2,'0')+' · '+t.name;select.appendChild(option);});
      if(current && themes[current]) select.value=current;
    });
  }
  function applyTheme(key){
    const t=themes[key]||themes.forest; if(!t)return;
    const root=document.documentElement;
    Object.entries(t).forEach(([k,v])=>{if(k!=='name')root.style.setProperty('--'+k,v);});
    root.dataset.theme=key;
    window.dispatchEvent(new CustomEvent('surya-theme-change',{detail:t}));
    try{localStorage.setItem('surya-portfolio-theme',key)}catch(e){}
    selects().forEach(s=>{if(s.value!==key)s.value=key});
  }
  populateSelects();
  let saved='forest';try{saved=localStorage.getItem('surya-portfolio-theme')||'forest'}catch(e){}
  applyTheme(saved);
  document.addEventListener('change',e=>{if(e.target.matches('.theme-select'))applyTheme(e.target.value)});
  window.SuryaPortfolioThemes={themes,applyTheme};
})();
