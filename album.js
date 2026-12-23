(function(){
  var KEY='goodday30.v1';
  var S={days:{},apps:{}};
  try{var raw=localStorage.getItem(KEY); if(raw){var p=JSON.parse(raw); if(p&&p.days)S.days=p.days; if(p&&p.apps)S.apps=p.apps;}}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
  var D=window.GD_DAYS||[], P=window.GD_PLATES||{};
  function pad(n){return (n<10?'0':'')+n;}
  function isoToday(){var d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
  function nice(iso){var m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];var a=iso.split('-');return a[2].replace(/^0/,'')+' '+m[(+a[1])-1];}
  function byN(n){for(var i=0;i<D.length;i++)if(D[i].n==n)return D[i];return null;}
  function plateDays(key){return D.filter(function(d){return d.proj===key;});}
  function doneCount(key){return plateDays(key).filter(function(d){return S.days[d.n];}).length;}
  function plateComplete(key){var ds=plateDays(key);return ds.length>0&&doneCount(key)===ds.length;}

  function apply(){
    var q=function(s,r){return (r||document).querySelectorAll(s);};
    q('[data-day]').forEach(function(el){
      var n=el.getAttribute('data-day'), done=!!S.days[n];
      el.classList.toggle('done',done);
      var b=el.querySelector('.stick');
      if(b){ b.innerHTML = done ? ('stuck in \u00b7 '+nice(S.days[n])+' \u2014 tap to undo') : 'stick this card in'; }
      var c=el.querySelector('.dt2'); if(c){ c.textContent = done ? nice(S.days[n]) : ''; }
    });
    q('[data-cell]').forEach(function(el){
      var n=el.getAttribute('data-cell'), done=!!S.days[n];
      el.classList.toggle('earned',done);
      var dt=el.querySelector('.dt'); if(dt) dt.textContent = done ? nice(S.days[n]) : '';
    });
    q('[data-plate]').forEach(function(el){
      var k=el.getAttribute('data-plate'), ds=plateDays(k), d=doneCount(k);
      el.classList.toggle('earned', ds.length>0 && d===ds.length);
      var bar=el.querySelector('.fill'); if(bar) bar.style.width=(ds.length?Math.round(100*d/ds.length):0)+'%';
      var st=el.querySelector('.st'); if(st) st.innerHTML = d===0 ? 'four proofs' : (d===ds.length? '<span class="foildot"></span>plate earned' : '<span class="foildot"></span>'+d+' of '+ds.length);
    });
    q('[data-chip]').forEach(function(el){
      var need=(el.getAttribute('data-days')||'').split(',').filter(Boolean).map(Number);
      var on=need.length>0 && need.every(function(n){return !!S.days[n];});
      el.classList.toggle('on',on);
    });
    var pins=[1,2,3], keys=Object.keys(P);
    q('[data-pin]').forEach(function(el,i){
      var k=keys[i], on=k?plateComplete(k):false;
      el.classList.toggle('locked',!on);
      el.textContent = on ? 'ready \u00b7 '+P[k].name : 'needs '+ (P[k]?P[k].name:'a plate');
    });
    // slipped card: counted from the learner's own first day, never from the calendar,
    // so a set nobody has started is ready rather than late.
    var t=isoToday(), slip=null, start=null;
    Object.keys(S.days).forEach(function(k){ var v=S.days[k]; if(v && (!start || v<start)) start=v; });
    if(start){
      var elapsed=Math.floor((Date.parse(t+'T00:00:00')-Date.parse(start+'T00:00:00'))/86400000);
      for(var i=0;i<D.length;i++){ if(!S.days[D[i].n] && i<elapsed){ slip=D[i]; break; } }
    }
    var sl=document.getElementById('slip');
    if(sl){ if(slip){ sl.hidden=false; var dn=sl.querySelector('.dn'), sn=sl.querySelector('.sn'), nn=sl.querySelector('.slipnote');
        if(dn)dn.textContent=pad(slip.n); if(sn)sn.textContent=slip.name; if(nn)nn.textContent='day '+pad(slip.n)+' \u00b7 '+nice(slip.date)+' \u00b7 still yours, later'; }
      else sl.hidden=true; }
    // tracker
    var today=isoToday(), cnt=S.apps[today]||0;
    q('[data-slot]').forEach(function(el){
      var i=+el.getAttribute('data-slot');
      el.classList.toggle('logged',cnt>i);
      var b=el.querySelector('.logb');
      if(b){ b.disabled = cnt>i || cnt>=3; b.textContent = cnt>i ? 'logged' : (cnt>=3?'day full':'log one'); }
      var co=el.querySelector('.count'); if(co) co.textContent = (cnt>i?'1':'0')+' / 1';
    });
    var tl=document.getElementById('todaycount'); if(tl) tl.textContent = cnt+' of 3 logged';
    var hs=document.getElementById('apphist');
    if(hs){
      var out='';
      for(var i=13;i>=0;i--){
        var dt=new Date(); dt.setDate(dt.getDate()-i);
        var k=dt.getFullYear()+'-'+pad(dt.getMonth()+1)+'-'+pad(dt.getDate());
        var v=S.apps[k]||0;
        out+='<div class="hbar" data-v="'+v+'" title="'+k+'"><i style="height:'+(v*33+4)+'%"></i></div>';
      }
      hs.innerHTML=out;
    }
    var nd=Object.keys(S.days).length, np=keys.filter(plateComplete).length;
    var nc=0, seen={}; q('[data-chip]').forEach(function(el){ if(el.classList.contains('on')){ var ck=el.getAttribute('data-days')||''; if(!seen[ck]){ seen[ck]=1; nc++; } } });
    var st=document.getElementById('setstats');
    if(st){ st.textContent = nd+' day cards stuck in \u00b7 '+np+' of 5 plates \u00b7 '+nc+' of 6 proof chips \u00b7 '+Math.min(np,3)+' of 3 pins'; }
    var e1=document.getElementById('st-days'); if(e1) e1.textContent=nd;
    var e2=document.getElementById('st-plates'); if(e2) e2.textContent=np;
    var e3=document.getElementById('st-chips'); if(e3) e3.textContent=nc;
    var e4=document.getElementById('st-pins'); if(e4) e4.textContent=Math.min(np,3)+' / 3';
  }
  function toggleDay(n){ if(S.days[n]) delete S.days[n]; else S.days[n]=isoToday(); save(); apply(); }
  document.addEventListener('click',function(e){
    var t=e.target.closest?e.target.closest('[data-stick]'):null;
    if(t){ e.preventDefault(); toggleDay(t.getAttribute('data-stick')); return; }
    var l=e.target.closest?e.target.closest('.logb'):null;
    if(l){ e.preventDefault(); var k=isoToday(); var c=S.apps[k]||0; if(c<3){ S.apps[k]=c+1; save(); apply(); } return; }
    var g=e.target.closest?e.target.closest('[data-view]'):null;
    if(g){ e.preventDefault();
      var v=g.getAttribute('data-view');
      document.querySelectorAll('[data-view]').forEach(function(b){b.classList.toggle('on',b===g);});
      var real=document.getElementById('setReal'), demo=document.getElementById('setDemo');
      if(real&&demo){ real.hidden = v!=='real'; demo.hidden = v!=='demo'; }
    }
  });
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',apply); else apply();
})();
