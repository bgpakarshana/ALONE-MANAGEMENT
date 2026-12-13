/* Themed alert/confirm/prompt dialogs (window.uiConfirm etc.). Must load before user actions need them. */
(function(){
  var L = {
    en:{ok:'OK',cancel:'Cancel',del:'Delete'},
    si:{ok:'හරි',cancel:'අවලංගුයි',del:'මකන්න'},
    ar:{ok:'موافق',cancel:'إلغاء',del:'حذف'}
  };
  function dialog(msg, o){
    o = o || {};
    return new Promise(function(resolve){
      var t = L[o.lang] || L.en;
      var bd = document.createElement('div');
      bd.id = 'tdl-backdrop';
      var icon = o.kind==='prompt' ? 'fa-pen' : (o.danger ? 'fa-triangle-exclamation' : (o.kind==='alert' ? 'fa-circle-info' : 'fa-circle-question'));
      bd.innerHTML = '<div id="tdl-box"><div id="tdl-ico" class="'+(o.danger?'danger':'')+'"><i class="fa-solid '+icon+'"></i></div>'+
        '<div id="tdl-msg"></div>'+
        (o.kind==='prompt' ? '<input id="tdl-input" type="'+(o.inputType==='password'?'password':'text')+'" autocomplete="off">' : '')+
        '<div id="tdl-btns">'+(o.kind==='alert'?'':'<button id="tdl-cancel" type="button">'+t.cancel+'</button>')+
        '<button id="tdl-ok" type="button" class="'+(o.danger?'danger':'')+'">'+(o.danger?t.del:t.ok)+'</button></div></div>';
      bd.querySelector('#tdl-msg').textContent = msg == null ? '' : String(msg);
      document.body.appendChild(bd);
      var inp = bd.querySelector('#tdl-input');
      var done = false;
      function finish(v){
        if (done) return; done = true;
        document.removeEventListener('keydown', onKey, true);
        bd.classList.remove('show');
        setTimeout(function(){ bd.remove(); }, 170);
        resolve(v);
      }
      var cancelVal = o.kind==='prompt' ? null : (o.kind==='alert' ? undefined : false);
      function okVal(){ return o.kind==='prompt' ? inp.value : (o.kind==='alert' ? undefined : true); }
      function onKey(e){
        if (e.key==='Escape'){ e.preventDefault(); finish(cancelVal); }
        else if (e.key==='Enter'){ e.preventDefault(); finish(okVal()); }
      }
      document.addEventListener('keydown', onKey, true);
      bd.querySelector('#tdl-ok').addEventListener('click', function(){ finish(okVal()); });
      var c = bd.querySelector('#tdl-cancel');
      if (c) c.addEventListener('click', function(){ finish(cancelVal); });
      bd.addEventListener('click', function(e){ if (e.target===bd) finish(cancelVal); });
      requestAnimationFrame(function(){ bd.classList.add('show'); if (inp) inp.focus(); });
    });
  }
  window.uiConfirm = function(m,o){ o=o||{}; o.kind='confirm'; return dialog(m,o); };
  window.uiPrompt  = function(m,o){ o=o||{}; o.kind='prompt';  return dialog(m,o); };
  window.uiAlert   = function(m,o){ o=o||{}; o.kind='alert';   return dialog(m,o); };
  // any leftover native alert() calls also get themed (non-blocking)
  window.alert = function(m){ window.uiAlert(m); };

  // Casual DevTools / View-Source deterrent on web (keeps copy/paste working in inputs)
  if (typeof document !== 'undefined') {
    document.addEventListener('contextmenu', function(e) {
      if (e.target && e.target.closest && e.target.closest('input, textarea, [contenteditable="true"]')) return;
      e.preventDefault();
    });
    document.addEventListener('keydown', function(e) {
      var k = (e.key || '').toUpperCase();
      var ctrl = e.ctrlKey || e.metaKey;
      if (
        k === 'F12' ||
        (ctrl && e.shiftKey && (k === 'I' || k === 'J' || k === 'C' || k === 'K')) ||
        (ctrl && e.altKey && (k === 'I' || k === 'J' || k === 'C')) ||
        (ctrl && (k === 'U' || k === 'S'))
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }
})();
