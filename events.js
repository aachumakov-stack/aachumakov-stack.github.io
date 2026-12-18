// Контакты и подписи для галереи
const telegram = 'https://t.me/chureya'
const email = 'aa_chumakov@mail.ru'
const galleries = [
  {
    title:'Где я выступал',cover:'Очный слёт «Аномалии»',
    subtitle:'Форумы, дискуссии и встречи со студентами',
    slides:[
      {photo:'MAX_2123.webp',title:'Восточный экономический форум',role:'Ведущий сессии · 2026',text:'Провёл сессию «AI Swap: взаимоопыление AI-практиками».'},
      {photo:'DSC_0337.webp',title:'Академия инноваторов',role:'Спикер · 2026',text:'Выступил с темой «Value Proposition: как сформулировать ценностное предложение».'},
      {photo:'spief.jpg',title:'Петербургский международный экономический форум',role:'Модератор · 2025',text:'Модерировал сессию «Молодое поколение: драйвер или заложник глобальных трендов».'},
      {photo:'anomalia.jpg',alt:'Андрей с микрофоном на сцене бизнес-батла',title:'Очный слёт «Аномалии»',role:'Спикер · 2025',text:'Выступил в бизнес-батле студентов и предпринимателей. За несколько минут на сцене нужно было предложить, как масштабировать бизнес.'},
      {photo:'future.jpg',title:'Создавая будущее',role:'Приглашённый эксперт · 2024',text:'Участвовал в форсайт-сессии всероссийского форума.'},
      {photo:'BAR08139.webp',focus:'50% 0%',title:'Бизнес-молодых',role:'Спикер · 2024',text:'Выступил с темой «Как развивать свою карьеру до 20 лет».'},
      {photo:'mipt.jpg',title:'МФТИ',role:'Спикер · 2024',text:'Рассказал о развитии проектов и работе с кейсами.'},
      {photo:'move.jpg',focus:'50% 64%',title:'Большая перемена',role:'Спикер и модератор · 2022–2023',text:'Выступал на молодёжных мероприятиях и модерировал встречи.'},
      {photo:'inspire.jpg',focus:'50% 37%',title:'Вдохновители',role:'Спикер · 2021–2023',text:'Провёл больше пяти выступлений для школьников и студентов колледжей по всей стране.'}
    ]
  },
  {
    title:'Что я организовал',cover:'МШУ «Сколково»',
    subtitle:'Интенсивы, стратегические сессии и программы форумов',
    slides:[
      {photo:'rwb.svg',title:'Выезд RWB',role:'Организатор и ведущий · 2026',text:'Провёл двухдневный интенсив «Как упаковать свой продукт для рынка?».'},
      {photo:'letovo.png',title:'Точка Летово',role:'Куратор лидерского трека · 2026',text:'Курировал лидерский трек форума и провёл игру по лидерству.'},
      {photo:'andrey-chumakov-skolkovo.jpg',focus:'50% 10%',alt:'Андрей Чумаков выступает с микрофоном в МШУ «Сколково»',title:'МШУ «Сколково»',role:'Спикер, модератор и организатор · 2023–2026',text:'Выступал и модерировал встречи по командной работе, личной эффективности и внедрению ИИ. В 2024–2026 годах организовывал и модерировал конкурс грантов, интенсив и кейс-чемпионат Skolkovo Start.'},
      {photo:'cmt.png',focus:'50% 10%',title:'Центр международной торговли',role:'Ведущий стратегической сессии · 2025',text:'Провёл стратегическую сессию о том, как улучшить клиентский опыт.'},
      {photo:'kmu.jpg',focus:'80% 35%',title:'Конгресс молодых учёных',role:'Наставник и модератор · 2024–2025',text:'Работал с участниками молодёжной программы Точки.Юниор и модерировал мероприятия конгресса.'},
      {photo:'DSC07599.webp',title:'botali',role:'Основатель и главный тренер · 2024',text:'Провёл более 40 тренингов по личной эффективности в МФТИ, ВШЭ, МАИ, МГТУ и других вузах.'},
      {photo:'ros.svg',title:'Росмолодёжь.Бизнес',role:'Организатор · 2024',text:'Организовал слёт молодых предпринимателей и государственных служащих.'},
      {photo:'debate.svg',title:'ГК «Самолёт»',role:'Организатор и модератор · 2023',text:'Организовал и модерировал образовательные дебаты.'},
      {photo:'city.jpg',vertical:true,title:'Умный город',role:'Организатор и модератор · 2022',text:'Организовал молодёжную секцию форума и модерировал её работу.'},
      {photo:'alfa.jpg',vertical:true,title:'Альфа-Банк',role:'Тренер · 2025',text:'Провёл тренинги по применению искусственного интеллекта для топ-менеджеров банка.'},
      {photo:'westlink.svg',title:'Westlink',role:'Ведущий сессии · 2026',text:'Провёл стратегическую сессию для команды Westlink.'}
    ]
  },
  {
    title:'Преподавание',
    subtitle:'Университет IThub и технопарк при ФТЛ им. Капицы',
    slides:[
      {photo:'ithub.svg',title:'Университет IThub',role:'Автор курсов и преподаватель · 2025–2026',text:'Разработал и преподавал два курса — «Экономика продукта» и «Управление и командная работа».'},
      {photo:'kapitsa.svg',title:'Технопарк при ФТЛ им. Капицы',role:'Преподаватель',text:'Вёл курсы по технологическому предпринимательству.'}
    ]
  },
  {
    title:'Подкасты и эфиры',
    subtitle:'Разговоры об олимпиадах, карьере и грантах',
    slides:[
      {photo:'event4.jpg',title:'Как школьнику заработать миллионы и при чём тут физика?',role:'Лютая физика · 29 июля 2024',text:'О подготовке к олимпиадам, выборе вуза и учёбе в МФТИ и Сколково.',views:'3 286',url:'https://www.youtube.com/watch?v=vzutp1DWItY'},
      {photo:'event5.jpg',title:'Как достичь ВСЕГО в 18 лет?',role:'Подкаст Орешкина · 18 октября 2023',text:'О первых проектах, достижениях и выборе своего пути в 18 лет.',views:'7 290',url:'https://www.youtube.com/watch?v=yu_eyr5Xjd0'},
      {photo:'event6.jpg',title:'Как финансировать в себя без рисков?',role:'Проект «Поколение» · май 2025',text:'Где искать гранты на свой проект, как подать заявку и отчитаться за полученные средства.',url:'https://t.me/pokolenie_charity/359'}
    ]
  }
]
const $=s=>document.querySelector(s)
const nav=$('nav'),menu=$('#menu'),modal=$('dialog'),inside=$('#inside')
document.querySelectorAll('.tg').forEach(a=>{a.href=telegram;a.target='_blank';a.rel='noopener noreferrer'})
$('#mail').title=email
$('#mail').href='mailto:'+email
function toggle(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
}
const story=$(".star-story")
if(story){
const star=story.querySelector('.logo'), note=$('#star-note')
let pinned=false, hideTimer
function setStory(open,lock=false){
 clearTimeout(hideTimer)
 pinned=open&&lock
 note.hidden=!open
 star.setAttribute('aria-expanded',String(open))
 if(open)toggle(false)
}
star.addEventListener('pointerenter',e=>{
 if(e.pointerType==='mouse'&&!pinned)setStory(true)
})
story.addEventListener('pointerenter',()=>clearTimeout(hideTimer))
story.addEventListener('pointerleave',()=>{
 if(!pinned)hideTimer=setTimeout(()=>setStory(false),180)
})
star.onclick=()=>setStory(!pinned,true)
function dismissStory(){
 setStory(false)
 star.focus({preventScroll:true})
}
$('.star-dismiss').onclick=dismissStory
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!note.hidden)dismissStory()
})
function outsideStory(e){
 if(!note.hidden&&!story.contains(e.target))setStory(false)
}
document.addEventListener('pointerdown',outsideStory)
document.addEventListener('focusin',outsideStory)
window.addEventListener('scroll',()=>{if(!note.hidden)setStory(false)},{passive:true})
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
 if(modal.open&&modal.classList.contains('gallery')&&['ArrowLeft','ArrowRight'].includes(e.key))showPhoto(active+(e.key==='ArrowRight'?1:-1))
})
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&e.clientX!==0){const b=modal.getBoundingClientRect();if(e.clientX<b.x||e.clientX>b.right||e.clientY<b.y||e.clientY>b.bottom)modal.close()}}
let active=0, gallery
function showPhoto(index){
 const {slides}=gallery
 active=(index+slides.length)%slides.length
 const slide=slides[active]
 const image=$('#inside img')
 const frame=image.parentElement
 frame.classList.toggle('portrait-shot',!!slide.vertical)
 frame.classList.toggle('poster',slide.photo.endsWith('.svg')||slide.photo.startsWith('data:image/svg'))
 frame.style.backgroundImage=slide.vertical?'url("'+slide.photo+'")':''
 image.src=slide.photo
 image.alt=slide.alt || ''
 image.style.objectPosition=slide.focus || '50% 35%'
 const link=$('#inside .watch'),meta=$('#inside .demo')
 link.hidden=!slide.url
 if(slide.url){
   link.href=slide.url
   link.textContent=slide.views?'Смотреть на YouTube ↗':'Открыть эфир в Telegram ↗'
 }else link.removeAttribute('href')
 meta.textContent=slide.views?slide.views+' просмотров на 17.12.2026':''
 meta.hidden=!meta.textContent
 modal.classList.toggle('media',Boolean(slide.url))
 modal.scrollTop=0
 $('#inside h3').textContent=slide.title
 $('#inside .role').textContent=slide.role
 $('#inside p').textContent=slide.text
 $('#inside .counter').textContent=(active+1)+' / '+slides.length
}
function openGallery(group){
 gallery=group
 modal.setAttribute('aria-label',group.title)
 modal.classList.add('gallery')
 inside.innerHTML=`
   <div class="gallery-top"><span></span><div><button class="switch" aria-label="Предыдущая карточка">←</button><button class="switch" aria-label="Следующая карточка">→</button></div></div>
   <div aria-live="polite" aria-atomic="true">
     <div class="shot"><img draggable="false"><span class="counter"></span></div>
     <h3></h3><small class="role"></small><p></p>
   </div>
   <a class="watch textlink" target="_blank" rel="noopener noreferrer" hidden></a><small class="demo"></small>`
 $('#inside .gallery-top span').textContent=group.title
 inside.querySelectorAll('button').forEach((button,j)=>button.onclick=()=>showPhoto(active+(j?1:-1)))
 showPhoto(0)
 modal.showModal()
 modal.scrollTop=0
}
document.querySelectorAll('.events .event').forEach((b,i)=>{b.onclick=()=>openGallery(galleries[i])})
let touch
inside.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
inside.addEventListener('touchend',e=>{
 if(!touch||!modal.classList.contains('gallery'))return
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.3))showPhoto(active-Math.sign(dx))
 touch=null
},{passive:true})
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px 45px'})
 document.querySelectorAll('section,footer').forEach(s=>{s.classList.add('reveal');io.observe(s)})
}
