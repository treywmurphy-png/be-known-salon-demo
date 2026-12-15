(function(){
var SMS='sms:+12706921700';
var b=document.querySelector('.burger'),m=document.getElementById('mnav');
if(b&&m){
 b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
 m.addEventListener('click',function(e){if(e.target.closest('a')){m.classList.remove('open');b.setAttribute('aria-expanded','false')}});
}
/* ?stylist=Name preselects that stylist in the booking form */
var sel=document.getElementById('f-sty');
if(sel){
 var q=new URLSearchParams(location.search).get('stylist');
 if(q){[].forEach.call(sel.options,function(o){if(o.value.toLowerCase()===q.trim().toLowerCase())sel.value=o.value});
  if(sel.value){var p=document.getElementById('picked');p.textContent='Booking with '+sel.value;p.classList.add('show');}}
}
var f=document.getElementById('form');
if(f){f.addEventListener('submit',function(ev){ev.preventDefault();
var g=function(id){var e=document.getElementById(id);return e?e.value.trim():''};
var d=g('f-date');if(d){var p=d.split('-');if(p.length===3)d=(+p[1])+'/'+(+p[2])+'/'+p[0]}
var t=g('f-time');if(t){var tp=t.split(':'),h=+tp[0];t=(h%12||12)+':'+tp[1]+(h>=12?' PM':' AM')}
var L=['Be Known Salon booking request',''];
if(g('f-sty'))L.push('Stylist: '+g('f-sty'));
if(g('f-name'))L.push('Name: '+g('f-name'));
if(g('f-phone'))L.push('Phone: '+g('f-phone'));
if(g('f-svc'))L.push('Service: '+g('f-svc'));
if(d)L.push('Preferred date: '+d);
if(t)L.push('Preferred time: '+t);
if(g('f-msg'))L.push('Notes: '+g('f-msg'));
var body=L.join('\n'),url=SMS+'?&body='+encodeURIComponent(body);
var fb=document.getElementById('fb');fb.classList.add('show');
fb.querySelector('.go').setAttribute('href',url);
fb.querySelector('.copy').onclick=function(e){e.preventDefault();if(navigator.clipboard){navigator.clipboard.writeText(body).then(function(){e.target.textContent='Copied \u2713'})}};
window.location.href=url;});}
})();
