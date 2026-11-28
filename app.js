(function(){var b=document.getElementById('burger'),m=document.getElementById('mobilemenu');if(!b||!m)return;
function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');}
b.addEventListener('click',function(){set(!m.classList.contains('open'));});
window.addEventListener('resize',function(){if(window.innerWidth>900)set(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});})();
