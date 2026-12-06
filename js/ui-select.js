/* Themed <select> bottom-sheet. */
(function(){
  var open = null;
  function close(){
    var b = document.getElementById('tsd-backdrop');
    if(!b) return;
    b.classList.remove('show');
    setTimeout(function(){ b.remove(); }, 180);
    open = null;
  }
  function esc(s){ var d=document.createElement('div'); d.textContent=s; return d.innerHTML; }
  function titleFor(sel){
    var al = sel.getAttribute('aria-label');
    if (al) return al;
    var p = sel.parentElement;
    for (var i=0; p && i<4; i++, p=p.parentElement){
      var l = p.querySelector('label');
      if (l && l.textContent.trim()) return l.textContent.trim();
    }
    return sel.getAttribute('aria-label') || '';
  }
  function show(sel){
    if (open || sel.disabled) return;
    open = sel;
    var kids = Array.prototype.slice.call(sel.children);
    var opts = [];
    kids.forEach(function(k){
      if (k.tagName === 'OPTGROUP'){
        opts.push({group:k.label});
        Array.prototype.forEach.call(k.children, function(o){ opts.push({o:o}); });
      } else if (k.tagName === 'OPTION'){ opts.push({o:k}); }
    });
    var bd = document.createElement('div');
    bd.id = 'tsd-backdrop';
    var title = titleFor(sel);
    var many = sel.options.length > 12;
    bd.innerHTML = '<div id="tsd-sheet"><div id="tsd-grab"></div>' +
      (title ? '<div id="tsd-title">'+esc(title)+'</div>' : '') +
      (many ? '<input id="tsd-search" type="text" placeholder="Search..." autocomplete="off">' : '') +
      '<div id="tsd-list"></div></div>';
    document.body.appendChild(bd);
    var list = bd.querySelector('#tsd-list');
    function render(q){
      q = (q||'').toLowerCase(); list.innerHTML=''; var n=0;
      opts.forEach(function(it){
        if (it.group !== undefined){
          var g=document.createElement('div'); g.className='tsd-group'; g.textContent=it.group; list.appendChild(g); return;
        }
        var o = it.o; var txt = o.textContent.trim();
        if (q && txt.toLowerCase().indexOf(q) === -1) return;
        n++;
        var row = document.createElement('div');
        row.className = 'tsd-item' + (o.index === sel.selectedIndex ? ' sel' : '') + (o.disabled ? ' dis' : '');
        row.innerHTML = '<span class="tsd-txt">'+esc(txt)+'</span><span class="tsd-radio"></span>';
        row.addEventListener('click', function(){
          sel.selectedIndex = o.index;
          sel.dispatchEvent(new Event('input', {bubbles:true}));
          sel.dispatchEvent(new Event('change', {bubbles:true}));
          close();
        });
        list.appendChild(row);
      });
      if(!n){ list.innerHTML='<div class="tsd-empty">No results</div>'; }
    }
    render('');
    var s = bd.querySelector('#tsd-search');
    if (s) s.addEventListener('input', function(){ render(s.value); });
    bd.addEventListener('click', function(e){ if (e.target === bd) close(); });
    requestAnimationFrame(function(){
      bd.classList.add('show');
      var cur = list.querySelector('.sel');
      if (cur) cur.scrollIntoView({block:'center'});
    });
  }
  // block native popup
  document.addEventListener('mousedown', function(e){
    var s = e.target.closest && e.target.closest('select');
    if (s){ e.preventDefault(); s.blur(); }
  }, true);
  document.addEventListener('click', function(e){
    var s = e.target.closest && e.target.closest('select');
    if (s){ e.preventDefault(); e.stopPropagation(); show(s); }
  }, true);
  document.addEventListener('keydown', function(e){
    var s = e.target && e.target.tagName === 'SELECT' ? e.target : null;
    if (s && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown')){ e.preventDefault(); show(s); }
    if (e.key === 'Escape' && open) close();
  }, true);
  window.addEventListener('popstate', close);
})();
