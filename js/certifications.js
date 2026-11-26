(() => {
 const cfg=window.SURYA_CONFIG||{}; const grid=document.getElementById('certificationGrid'); if(!grid)return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 grid.innerHTML=(cfg.certifications||[]).map(c=>{
   const logoKey = c.id === "amateurRadio" ? "governmentOfIndia" : c.id;
   const logoSize = cfg.imageDisplay?.logos?.[logoKey] || cfg.imageDisplay?.certificationLogos || {width:"68px",height:"68px"};
   const logo=c.logo?`<img src="${esc(c.logo)}" alt="${esc(c.issuer)} logo" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">`:'';
   const id=c.credentialId?`<p class="credential-id"><strong>Credential ID</strong><span>${esc(c.credentialId)}</span></p>`:'';
   const skills=(c.skills||[]).map(s=>`<span>${esc(s)}</span>`).join('');
   const thumb=cfg.images?.certifications?.[c.id];
   return `<article class="certification-card rv" data-cert="${esc(c.id)}"><div class="cert-card-top"><div class="cert-provider-logo" style="width:${esc(logoSize.width||"68px")};height:${esc(logoSize.height||"68px")};min-width:${esc(logoSize.width||"68px")}">${logo}<b hidden>${esc(c.logoText||c.issuer)}</b></div></div><h3>${esc(c.title)}</h3><p class="cert-issuer">${esc(c.issuer)}</p><div class="cert-dates"><span>Issued ${esc(c.issued)}</span>${c.expires&&c.expires!=='No expiry'?`<span>Expires ${esc(c.expires)}</span>`:''}</div>${id}${c.credentialLabel?`<p class="credential-label">${esc(c.credentialLabel)}</p>`:''}<div class="cert-skills"><strong>Skills</strong><div>${skills}</div></div>${thumb?`<a class="credential-link" href="${esc(thumb)}" target="_blank" rel="noopener">View credential ↗</a>`:''}</article>`;
 }).join('');
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});grid.querySelectorAll('.rv').forEach(el=>io.observe(el));
 // Apply editable social targets and image sizing from the central config.
 Object.entries(cfg.social||{}).forEach(([key,v])=>{const a=document.querySelector(`[data-social="${key}"]`);if(a&&v){a.href=v.href||'#';if(v.newTab){a.target='_blank';a.rel='noopener noreferrer'}}});
 const portrait=cfg.imageDisplay?.standingPortrait; if(portrait){const img=document.querySelector('.standing-portrait img');if(img){Object.entries(portrait).forEach(([k,v])=>img.style[k]=v)}}
 Object.entries(cfg.imageDisplay?.logos||{}).forEach(([key,size])=>{const map={phone:'phone',gmail:'email',instagram:'instagram',contactLinkedin:'linkedin'};const img=document.querySelector(`[data-social="${map[key]||key}"] img`);if(img){img.style.width=size.width||'58px';img.style.height=size.height||'58px';}});
 const glow=document.getElementById('glow');if(glow&&cfg.effects){glow.style.width=cfg.effects.glowSize||'340px';glow.style.height=cfg.effects.glowSize||'340px';glow.style.opacity=String(cfg.effects.glowIntensity??1)}
})();
