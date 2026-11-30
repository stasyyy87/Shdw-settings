(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var root=document.documentElement;
  var UK={"nav_settings": "Налаштування", "keybinds": "Клавіші", "nav_setup": "Сетап", "nav_routine": "Тренування", "nav_social": "Соцмережі", "tagline": "Змагальний гравець Fortnite", "btn_settings": "Переглянути налаштування", "btn_routine": "Тренування", "sens_h": "Сенса та налаштування", "sens_p": "Поточні налаштування миші та продуктивності. Скопіюйте одне значення або всі одразу.", "copy_all_settings": "Копіювати всі налаштування", "l_x": "Чутливість X", "l_y": "Чутливість Y", "l_render": "Режим рендерингу", "v_off": "Вимкнено", "keys_p": "Клавіші для білду обведені на розкладці. Натисніть будь-яку клавішу, і вона підсвітиться тут.", "copy_all_keys": "Копіювати всі клавіші", "mouse": "Миша", "keyboard": "Клавіатура", "forward": "Вперед", "rear": "Назад", "b_fwd": "Передня бокова кнопка миші", "b_rear": "Задня бокова кнопка миші", "hw_h": "Обладнання та сетап", "hw_p": "Обладнання, на якому працюють ці налаштування. Відеокарта й оперативна пам’ять показані ілюстраціями.", "main": "Головний пристрій", "monitor": "Монітор", "mousepad": "Килимок", "laptop": "Ноутбук", "gpu": "Відеокарта", "ram": "Оперативна пам’ять", "rt_h": "Моє тренування", "rt_p": "Порядок тренування: від механіки до реальних матчів.", "s1": "Механіка", "s2": "Турніри", "d1": "40–50 хвилин", "d2": "1 година", "d3": "2 години", "opt": "За бажанням", "li2": "Приблизно одна година турнірних тренувань і токенів.", "li3": "Дві години Ranked для практики в реальних матчах.", "li4": "Наприкінці можна пограти в Noble, якщо є бажання та час.", "tr_p": "Відкрийте профіль на Fortnite Tracker, щоб побачити результати івентів.", "soc_h": "Соцмережі", "soc_p": "Підписуйтесь на SHDW на цих платформах.", "watch_v": "Дивитися відео", "watch_s": "Дивитися стріми", "watch_c": "Дивитися кліпи", "read_p": "Читати пости", "foot": "Змагальний гравець Fortnite, EU", "copy": "Копіювати", "open_profile": "Відкрити профіль", "region": "Регіон", "prefs_h": "Параметри сайту", "p_lang": "Мова", "p_rm": "Менше анімацій", "p_hl": "Підсвітка клавіш", "p_reset": "Скинути"};
  var EN={copied:'Copied',blocked:'Copy is blocked here. Select the text and copy it manually.',press:'Press any key',last:'Last key',m_fwd:'Mouse forward',m_rear:'Mouse back'};
  UK.copied='Скопійовано';UK.blocked='Копіювання тут заблоковано. Виділіть текст і скопіюйте вручну.';UK.press='Натисніть будь-яку клавішу';UK.last='Остання клавіша';UK.m_fwd='Миша: вперед';UK.m_rear='Миша: назад';

  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
  var osReduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  var st={
    theme:ls('shdw-theme')==='light'?'light':'dark',
    lang:ls('shdw-lang')==='uk'?'uk':'en',
    rm:ls('shdw-rm')===null?osReduce:ls('shdw-rm')==='1',
    hl:ls('shdw-hl')!=='0'
  };
  function t(k){return st.lang==='uk'?(UK[k]||EN[k]||k):(EN[k]||k)}
  $$('[data-i18n]').forEach(function(el){el.dataset.en=el.textContent});
  function lab(el){return st.lang==='uk'&&UK[el.dataset.i18n]?UK[el.dataset.i18n]:el.dataset.en}

  /* toast */
  var toast=$('#toast'),tt;
  function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},1800)}

  /* copy */
  function fallback(text){
    var ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}document.body.removeChild(ta);return ok;
  }
  function copy(text,btn){
    var finish=function(ok){
      if(ok){
        say(t('copied'));
        if(btn){btn.textContent=t('copied');btn.classList.add('done');setTimeout(function(){btn.textContent=lab(btn);btn.classList.remove('done')},1500)}
      }else say(t('blocked'));
    };
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){finish(true)},function(){finish(fallback(text))})}
      else finish(fallback(text));
    }catch(e){finish(fallback(text))}
  }
  var sets={
    settings:['DPI: 800','X Sensitivity: 4.1%','Y Sensitivity: 4.9%','FPS: 200','Rendering Mode: Performance Mode','NVIDIA Reflex: Off'],
    keys:['Wall: Forward Side Mouse Button','Ramp: Rear Side Mouse Button','Cone: C','Floor: Q']
  };
  $$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){copy(b.getAttribute('data-copy'),b)})});
  $$('[data-copy-all]').forEach(function(b){b.addEventListener('click',function(){copy(sets[b.getAttribute('data-copy-all')].join('\n'),b)})});

  /* interactive keyboard */
  var layout=[
    [['Escape','Esc',1.4],['Digit1','1'],['Digit2','2'],['Digit3','3'],['Digit4','4'],['Digit5','5'],['Digit6','6'],['Digit7','7'],['Digit8','8'],['Digit9','9'],['Digit0','0'],['Backspace','⌫',2]],
    [['Tab','Tab',1.6],['KeyQ','Q'],['KeyW','W'],['KeyE','E'],['KeyR','R'],['KeyT','T'],['KeyY','Y'],['KeyU','U'],['KeyI','I'],['KeyO','O'],['KeyP','P'],['Backslash','\\',1.8]],
    [['CapsLock','Caps',1.8],['KeyA','A'],['KeyS','S'],['KeyD','D'],['KeyF','F'],['KeyG','G'],['KeyH','H'],['KeyJ','J'],['KeyK','K'],['KeyL','L'],['Enter','↵',2.6]],
    [['ShiftLeft|ShiftRight','Shift',3.4],['KeyZ','Z'],['KeyX','X'],['KeyC','C'],['KeyV','V'],['KeyB','B'],['KeyN','N'],['KeyM','M'],['Comma',','],['Period','.'],['ArrowUp','↑']],
    [['ControlLeft|ControlRight','Ctrl',1.3],['MetaLeft|MetaRight','Win',1.3],['AltLeft|AltRight','Alt',1.3],['Space','',6.5],['ArrowLeft','←'],['ArrowDown','↓'],['ArrowRight','→']]
  ];
  var bound={KeyQ:'Floor',KeyC:'Cone'},byCode={},kb=$('#kb'),last=$('#last'),lastTxt='';
  layout.forEach(function(r){
    var row=document.createElement('div');row.className='kb-row';
    r.forEach(function(k){
      var d=document.createElement('div');d.className='k';d.style.setProperty('--w',k[2]||1);
      var main=document.createElement('span');main.textContent=k[1];d.appendChild(main);
      if(bound[k[0]]){d.classList.add('bound');var em=document.createElement('em');em.textContent=bound[k[0]];d.appendChild(em)}
      k[0].split('|').forEach(function(c){(byCode[c]=byCode[c]||[]).push(d)});
      d.addEventListener('pointerdown',function(){if(!st.hl)return;d.classList.add('on');lastTxt=k[1]||'Space';renderLast()});
      ['pointerup','pointerleave','pointercancel'].forEach(function(ev){d.addEventListener(ev,function(){d.classList.remove('on')})});
      row.appendChild(d);
    });
    kb.appendChild(row);
  });
  function renderLast(){
    last.textContent='';
    if(!lastTxt){last.textContent=t('press');return}
    last.appendChild(document.createTextNode(t('last')+': '));
    var b=document.createElement('b');b.textContent=lastTxt;last.appendChild(b);
  }
  function clearKeys(){$$('.k.on,.sb.on').forEach(function(el){el.classList.remove('on')})}
  var keysInView=false;
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){keysInView=es[0].isIntersecting},{threshold:.15}).observe($('#keys'))}
  window.addEventListener('keydown',function(e){
    if(!st.hl)return;
    if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||''))return;
    var els=byCode[e.code];
    if(els)els.forEach(function(el){el.classList.add('on')});
    lastTxt=e.code==='Space'?'Space':(e.key&&e.key.length>1?e.key:String(e.key||e.code).toUpperCase());
    renderLast();
    if(e.code==='Space'&&keysInView&&(!document.activeElement||document.activeElement===document.body))e.preventDefault();
  });
  window.addEventListener('keyup',function(e){var els=byCode[e.code];if(els)els.forEach(function(el){el.classList.remove('on')})});
  window.addEventListener('blur',clearKeys);

  /* mouse side buttons */
  function side(e,down){
    if(!st.hl)return;
    var id=e.button===4?'sb-fwd':e.button===3?'sb-rear':null;
    if(!id)return;
    var el=document.getElementById(id);if(el)el.classList.toggle('on',down);
    if(down){lastTxt=t(id==='sb-fwd'?'m_fwd':'m_rear');renderLast()}
    if(keysInView)e.preventDefault();
  }
  window.addEventListener('mousedown',function(e){side(e,true)});
  window.addEventListener('mouseup',function(e){side(e,false)});
  window.addEventListener('auxclick',function(e){if(st.hl&&keysInView&&(e.button===3||e.button===4))e.preventDefault()});

  /* theme, language, preferences */
  var themeBtn=$('#themeBtn'),prefsBtn=$('#prefsBtn'),prefs=$('#prefs'),swRm=$('#swRm'),swHl=$('#swHl');
  function applyTheme(){
    root.setAttribute('data-theme',st.theme);
    themeBtn.setAttribute('aria-checked',st.theme==='dark');
    themeBtn.setAttribute('aria-label',st.lang==='uk'?(st.theme==='dark'?'Темна тема':'Світла тема'):(st.theme==='dark'?'Dark theme':'Light theme'));
    var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',st.theme==='dark'?'#000000':'#ffffff');
  }
  function applyLang(){
    root.lang=st.lang;
    $$('[data-i18n]').forEach(function(el){if(!el.classList.contains('done'))el.textContent=lab(el)});
    $$('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lang')===st.lang)});
    document.title=st.lang==='uk'?'SHDW — Змагальний гравець Fortnite':'SHDW — Fortnite Competitive Player';
    renderLast();applyTheme();
    prefsBtn.setAttribute('aria-label',st.lang==='uk'?'Параметри сайту':'Preferences');
    prefs.setAttribute('aria-label',st.lang==='uk'?'Параметри сайту':'Preferences');
  }
  function applyFlags(){
    root.classList.toggle('rm',st.rm);
    swRm.setAttribute('aria-checked',st.rm);
    swHl.setAttribute('aria-checked',st.hl);
    if(!st.hl)clearKeys();
  }
  themeBtn.addEventListener('click',function(){st.theme=st.theme==='dark'?'light':'dark';ls('shdw-theme',st.theme);applyTheme()});
  $$('[data-lang]').forEach(function(b){b.addEventListener('click',function(){st.lang=b.getAttribute('data-lang');ls('shdw-lang',st.lang);applyLang()})});
  swRm.addEventListener('click',function(){st.rm=!st.rm;ls('shdw-rm',st.rm?'1':'0');applyFlags()});
  swHl.addEventListener('click',function(){st.hl=!st.hl;ls('shdw-hl',st.hl?'1':'0');applyFlags()});
  $('#prefsReset').addEventListener('click',function(){
    st.lang='en';st.rm=osReduce;st.hl=true;ls('shdw-lang',null);ls('shdw-rm',null);ls('shdw-hl',null);applyLang();applyFlags();
  });
  function openPrefs(o){
    prefs.hidden=!o;prefsBtn.setAttribute('aria-expanded',o);
    if(o)closeMenu();
  }
  prefsBtn.addEventListener('click',function(e){e.stopPropagation();openPrefs(prefs.hidden)});
  document.addEventListener('click',function(e){if(!prefs.hidden&&!prefs.contains(e.target))openPrefs(false)});

  /* nav + smooth scroll */
  var burger=$('.burger'),menu=$('#menu');
  function closeMenu(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu')}
  burger.addEventListener('click',function(){
    var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');
    if(o)openPrefs(false);
  });
  $$('[data-go]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href').slice(1),el=document.getElementById(id);
      if(!el)return;e.preventDefault();closeMenu();
      try{el.scrollIntoView({behavior:st.rm?'auto':'smooth',block:'start'})}catch(x){el.scrollIntoView()}
    });
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeMenu();openPrefs(false)}});

  /* active section + timeline progress */
  var map={};$$('.links a').forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
  var secs=Object.keys(map).map(function(id){return document.getElementById(id)}).filter(Boolean);
  var tl=$('#tl'),fill=$('#tlfill'),steps=$$('.step',tl);
  function onScroll(){
    var vh=window.innerHeight,y=vh*.55,r=tl.getBoundingClientRect();
    fill.style.height=Math.max(0,Math.min(r.height-16,y-r.top-8))+'px';
    steps.forEach(function(s){s.classList.toggle('on',s.getBoundingClientRect().top+28<y)});
    var cur=null;secs.forEach(function(s){if(s.getBoundingClientRect().top<vh*.4)cur=s.id});
    Object.keys(map).forEach(function(k){map[k].classList.toggle('on',k===cur)});
  }
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);

  applyLang();applyFlags();onScroll();
})();
