const lessons=[
['🌐','Как устроена сеть','Узлы и линии связи','Представь, что отправляешь фото другу. Телефон — отправитель, устройство друга — получатель. Между ними работают промежуточные узлы. Они соединены линиями связи.','Коммутация — это организация передачи данных между узлами сети. Способ коммутации определяет, когда выбирается путь и какими частями передаются данные.','Что соединяет два соседних узла?','Линия связи','Заголовок','Очередь','Кабель или радиоканал обеспечивает связь между узлами.'],
['☎️','Коммутация каналов','Выделенный путь','В классической телефонной сети перед разговором устанавливают соединение. На каждом участке пути резервируется часть пропускной способности. Затем идёт разговор, а после отбоя ресурсы освобождаются.','Даже в паузах выделенная ёмкость остаётся за абонентами. Если свободных ресурсов не хватает, новый вызов может не состояться.','Что происходит с ресурсом во время паузы в разговоре?','Остаётся за соединением','Сразу освобождается','Удваивается','Резерв действует до завершения соединения.'],
['📦','Коммутация пакетов','Деление данных на части','Большой файл делят на пакеты. Каждый получает заголовок со служебной информацией. В IP-сети маршрутизаторы используют адрес назначения, чтобы выбрать следующий узел.','Пакеты разных пользователей делят линию. Очереди могут вызвать задержки и потери. В IP-сети пакеты могут идти разными путями. TCP помогает восстановить порядок данных и повторно передать потерянные части.','Где маршрутизатор ищет IP-адрес назначения?','В заголовке IP-пакета','В имени файла','В тексте письма','Заголовок содержит служебные поля для доставки.'],
['✉️','Коммутация сообщений','Хранение и пересылка','При коммутации сообщений (переключении сообщений) каждый промежуточный узел принимает сообщение целиком, сохраняет его и ждёт возможности передать дальше. Сквозной канал заранее не резервируют.','Например, узел получил только 9 МБ из 10 МБ. Даже если следующая линия свободна, он ждёт последний мегабайт. Для больших сообщений нужны ёмкие буферы.','Когда узел может начать пересылку?','После приёма всего сообщения','После первого байта','Только после звонка','Единица хранения и пересылки здесь — целое сообщение.'],
['🚀','Сравнение способов','Задержка и загрузка сети','Пусть есть две одинаковые линии подряд. Передача файла целиком по одной линии занимает 6 секунд. При коммутации сообщений узел сначала принимает файл за 6 секунд, затем передаёт ещё за 6. Всего 12 секунд.','Разделим файл на три равных пакета по 2 секунды. Пока второй идёт к узлу, первый уже движется дальше. Получатель увидит пакеты через 4, 6 и 8 секунд. Не учитываем заголовки, очереди, обработку и время распространения сигнала.','Почему в примере хватило 8 секунд?','Линии работали одновременно с разными пакетами','Размер файла уменьшился','Вторую линию отключили','Пересылка первого пакета начинается до получения последнего.']]
const exam=[
['Что происходит первым при коммутации каналов?','Устанавливается соединение','Передаётся весь файл','Освобождаются ресурсы','Сначала резервируют ресурсы по пути.'],
['Какой способ требует хранить целое сообщение на промежуточном узле?','Коммутация сообщений','Коммутация каналов','Коммутация пакетов','Узел ждёт все данные сообщения перед отправкой.'],
['Как разные пользователи используют одну линию в обычной IP-сети?','Их пакеты чередуются','Каждый навсегда получает отдельный кабель','Передают только по одному файлу в день','Пакеты передаются по мере доступности линии.'],
['Пакет № 3 пришёл раньше № 2. Возможно ли это в IP-сети?','Да, задержки могут различаться','Нет, IP гарантирует порядок','Да, только если файлы одинаковые','IP не гарантирует порядок доставки.'],
['Какой протокол обеспечивает упорядоченный поток байтов поверх IP?','TCP','IP','Ни один','TCP использует номера последовательности.'],
['Все каналы классической телефонной станции заняты. Что возможно?','Новый вызов будет отклонён','Любой вызов обязательно пройдёт','Связь станет быстрее','Для нового соединения нужен свободный ресурс.'],
['Файл передают целиком через две линии по 5 секунд каждая. Узел ждёт весь файл. Других задержек нет. Сколько нужно времени?','10 секунд','5 секунд','15 секунд','Два последовательных этапа по 5 секунд.'],
['Два пакета идут через две свободные линии подряд. Каждый переход занимает 1 секунду. Узел сразу пересылает каждый принятый пакет. Когда придёт второй?','Через 3 секунды','Через 2 секунды','Через 4 секунды','Первый пакет приходит через 2 секунды, второй — ещё через секунду.'],
['Какой ресурс особенно важен узлу, который хранит крупные сообщения в очереди?','Память','Разрешение экрана','Количество абонентских номеров','Для очереди нужен буфер.'],
['Что освобождается после завершения сеанса при коммутации каналов?','Зарезервированная пропускная способность','Адрес получателя','Заголовок каждого файла','Ресурсы снова доступны для других соединений.']]
const main=document.querySelector('main'),nav=document.querySelector('nav')
const pages=[['home','Курс','M3 4Q8 2 12 5Q16 2 21 4V20Q16 18 12 21Q8 18 3 20ZM12 5V21'],['lab','Практика','M9 3H15M10 3V10L4 20Q4 21 6 21H18Q20 21 20 20L14 10V3M8 14H16'],['test','Тест','M5 3H19V21H5ZM8 12L11 15L16 9'],['cert','Сертификат','M18 9A6 6 0 1 1 6 9A6 6 0 1 1 18 9M8 14L7 22L12 19L17 22L16 14']]
let data={done:[],best:0},memory=false
try{Object.assign(data,JSON.parse(localStorage.getItem('netlab1')))}catch{memory=true}
function save(){try{localStorage.setItem('netlab1',JSON.stringify(data))}catch{memory=true}header()}
let route
function header(){
nav.innerHTML=pages.map(([id,title,path])=>`<a href="#${id}" class="${route===id||route.startsWith('lesson')&&id==='home'?'active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="${path}"/></svg>${title}</a>`).join('')
document.querySelector('#score').textContent='⚡ '+(data.done.length*20+data.best*5)+' XP'
if(memory)document.querySelector('footer').innerText='Прогресс доступен только до перезагрузки. Проект сделал ученик 11А класса Русинов Давид'}
const link=(id,title)=>`<a class="btn" href="#${id}">${title}　→</a>`,bar=n=>`<div class="bar"><div style="width:${n}%"></div></div>`
function home(){
let n=data.done.length,next=lessons.findIndex((l,i)=>!data.done.includes(i))
main.innerHTML=`<section class="hero"><img src="robot.svg" alt=""><div class="tag">Информатика　•　11 класс</div><h1>Коммутация каналов,<br>пакетов и сообщений</h1><p>Разберись, как данные путешествуют по сети.</p>${link(n===5?data.best>=8?'cert':'test':'lesson'+next,n===5?data.best>=8?'Сертификат':'Пройти тест':n?'Продолжить':'Начать курс')}</section>
<div class="grid"><section><div class="between"><h2>Маршрут курса</h2><small>5 уроков</small></div>${lessons.map(([icon,title,sub],i)=>`<a class="row ${i===next?'current':''}" href="#lesson${i}"><div class="badge" style="background:${['#ebe6ff','#dbf5ff','#ffefce','#ffe4ef','#d9faec'][i]}">${icon}</div><div><span class="tag">Урок 0${i+1}</span><b>${title}</b><small>${sub}</small></div><i>${data.done.includes(i)?'✓':'›'}</i></a>`).join('')}</section>
<aside><div class="card"><div class="between"><h3>Мой прогресс</h3><span><b>${20*n}%</b></span></div>${bar(n*20)}<small>Пройдено уроков　${n} из 5</small><div class="stats"><div><b>⚡ ${n*20+data.best*5}</b><small>Очки XP</small></div><div><b>🏆 ${data.best}/10</b><small>Лучший тест</small></div></div></div><div class="card lab"><h3>🧪　Лаборатория</h3><p>Отправь данные по сети и сравни три способа передачи.</p><a href="#lab">К практике　→</a></div></aside></div>`}
function page(content){main.innerHTML='<div class="page"><a class="back" href="#home">← К курсу</a>'+content+'</div>';window.scrollTo(0,0)}
function question(q,finish){
const box=document.querySelector('#quiz')
box.innerHTML='<h3>'+q[0]+'</h3>'
let choices=[1,2,3]
for(let i=2;i;i--){let j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]]}
choices.forEach(k=>{let b=document.createElement('button');b.className='option';b.textContent=q[k];box.append(b)
b.onclick=()=>{box.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.textContent===q[1])x.classList.add('good')});if(k!==1)b.classList.add('bad')
box.insertAdjacentHTML('beforeend','<p role="status"><b>'+(k===1?'Верно! ':'Ошибка. ' )+'</b>'+q[4]+'</p>');finish(k===1,box);box.scrollIntoView({block:'nearest'})}})}
function lesson(i){
let [icon,title,sub,a,b,...q]=lessons[i]
page(`<article class="card"><span class="tag">Урок ${i+1} из 5 · +20 XP за первое прохождение</span><h1>${icon} ${title}</h1><img class="photo" src="${i%2?'server':'network'}.jpg" alt="Сетевое оборудование"><p>${a}</p><p>${b}</p><div id="quiz"></div></article>`)
function ask(){question(q,(ok,box)=>{if(ok){if(!data.done.includes(i))data.done.push(i);save();let next=lessons.findIndex((_,j)=>!data.done.includes(j));box.insertAdjacentHTML('beforeend',next<0?link('test','К тесту'):link('lesson'+next,'Следующий урок'))}else{let b=document.createElement('button');b.textContent='Попробовать ещё';b.onclick=ask;box.append(b)}})}ask()}
function test(){
page('<section class="card"><h1>Итоговый тест</h1><p>10 вопросов без таймера. Для сертификата набери минимум 8 баллов. Можно пересдавать. Сохраняется лучший результат, за каждый балл в нём начисляется 5 XP.</p><button>Начать тест</button></section>')
let i=0,total=0
function step(){
if(i===10){page(`<section class="card"><h1>${total>=8?'🏆 Тест пройден':'Ещё немного практики'} · ${total}/10</h1><p>Лучший результат — ${data.best}/10.</p>${data.best>=8?link('cert','Открыть сертификат'):link('home','Повторить уроки')} <button class="soft">Пройти снова</button></section>`);main.querySelector('button').onclick=test;return}
page(`<section class="card"><span class="tag">Вопрос ${i+1} из 10</span>${bar((i+1)*10)}<div id="quiz"></div></section>`)
question(exam[i],(ok,box)=>{if(ok)total++;i++;if(i===10&&total>data.best){data.best=total;data.date=new Date().toLocaleDateString('ru-RU');save()}
let b=document.createElement('button');b.textContent=i===10?'Результат':'Дальше →';b.onclick=step;box.append(b);b.scrollIntoView({block:'nearest'})})}
main.querySelector('button').onclick=step}
function cert(){
if(data.best<8)return page('<div class="card"><h1>🏅 Сертификат</h1><p>Набери 8 из 10 баллов в итоговом тесте. Твой лучший результат — '+data.best+'/10.</p>'+link('test','К тесту')+'</div>')
page(`<form class="card controls"><h3>Укажи имя для сертификата</h3><input required maxlength="65" placeholder="Имя и фамилия" aria-label="Имя и фамилия"><button>Оформить сертификат</button></form><div id="result"></div>`)
let input=main.querySelector('input');input.value=data.name||''
function show(){document.querySelector('#result').innerHTML=`<section class="cert"><span class="tag">⚡ NetLab · Информатика</span><h1>Сертификат</h1><p>Сертификат получает</p><h2></h2><p>за успешное прохождение итогового теста по теме</p><h3>«Коммутация каналов, пакетов и сообщений»</h3><p>Результат — ${data.best} из 10　•　${data.date}</p><small>Учебный проект · Русинов Давид · 11А</small></section><button class="controls" onclick="window.print()">Печать / Сохранить в PDF</button>`;main.querySelector('.cert h2').textContent=data.name}
if(data.name)show()
main.querySelector('form').onsubmit=e=>{e.preventDefault();if(!input.value.trim()){input.value='';input.reportValidity();return}data.name=input.value.trim();save();show();main.querySelector('.cert').scrollIntoView()}}
function lab(m=0,t=0){
const steps=[['Выбери способ и начни передачу.','Установлено соединение. Обе линии зарезервированы.','Данные идут по выделенному пути.','Пауза. Ресурс по-прежнему занят.','Сеанс завершён. Ресурсы свободны.'],['Делим сообщение на три пакета.','Пакет 1 у узла.','Пакет 1 доставлен, пакет 2 у узла.','Пакеты 1 и 2 доставлены, пакет 3 у узла.','Все три пакета доставлены и собраны.'],['Передаём одно сообщение из трёх частей.','Узел принял 1/3.','Узел принял 2/3.','Всё сообщение у узла. Теперь можно пересылать.','Получатель принял 1/3.','Получатель принял 2/3.','Всё сообщение доставлено.']][m]
page(`<section class="card"><h1>Лаборатория</h1><p>Отправь одно и то же сообщение тремя способами. Жёлтым отмечены активные узлы или выделенный путь.</p>${['Каналы','Пакеты','Сообщения'].map((s,i)=>`<button class="soft ${m===i?'chosen':''}" onclick="lab(${i})">${s}</button>`).join('')}<div class="track">${['💻','🖧','📱'].map((s,i)=>`<b class="${(!t?i===0:t===steps.length-1?i===2:m===0||i===1||i===2&&t>(m===1?1:3))?'lit':''}">${s}</b>`).join('')}</div><div class="between"><small>Отправитель</small><small>Узел</small><small>Получатель</small></div>${bar(t*100/(steps.length-1))}<h3>Шаг ${t} из ${steps.length-1}</h3><p aria-live="polite">${steps[t]}</p><button onclick="lab(${m},${(t+1)%steps.length})">${!t?'Отправить':t===steps.length-1?'Повторить':'Следующий шаг'}</button><p>В режимах «Пакеты» и «Сообщения» шаг занимает 2 секунды. Без дополнительных задержек доставка занимает 8 и 12 секунд соответственно. Для каналов показаны этапы сеанса без привязки ко времени.</p>${link('test','Проверить знания')}</section>`)}
function render(){route=location.hash.slice(1)||'home';header();if(/^lesson[0-4]$/.test(route))lesson(+route.at(-1));else if(route==='test')test();else if(route==='cert')cert();else if(route==='lab')lab();else home();window.scrollTo(0,0);document.title=main.querySelector('h1').innerText+' | NetLab'}
window.onhashchange=render;render()

