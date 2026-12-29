const $=s=>document.querySelector(s), main=$('#main'),dlg=$('#dlg')
const paths={
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
 test:'M9 5H5v16h14V5h-4 M9 3h6v4H9zM8 12h8M8 16h5',
 retry:'M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l3 2',
 bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1z',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 moon:'M20.8 14A9 9 0 0 1 10 3a9 9 0 1 0 10.8 11Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 bars:'M4 19V9m8 10V4m8 15v-7',
 filter:'M3 6h6m4 0h8M3 12h12m4 0h2M3 18h3m4 0h11M9 4v4m6 2v4m-5 2v4',
 down:'M6 9l6 6 6-6',
 check:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M8 12l3 3 5-6',
 cross:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9l6 6m0-6-6 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 cap:'M1 9l11-5 11 5-11 5zM5 11v5q7 6 14 0v-5m3 0v6',
 pen:'M4 16L17 3l4 4-13 13-5 1 1-5zM14 6l4 4',
 close:'M5 5l14 14M19 5L5 19',
 shuffle:'M3 6h3q2 0 4 3l4 6q2 3 4 3h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
 list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
 lamp:'M9 21h6M10 17h4c0-4 5-5 5-9a7 7 0 0 0-14 0c0 4 5 5 5 9Z',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
 file:'M14 3H5v18h14V8l-5-5v5h5M9 12h6m-6 4h5',
 target:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 12h.1',
 globe:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z',
 loader:'M12 2v4m0 12v4M4.9 4.9l2.8 2.8m8.6 8.6 2.8 2.8M2 12h4m12 0h4M4.9 19.1l2.8-2.8m8.6-8.6 2.8-2.8'
}
function icon(n,sz=20){return '<svg aria-hidden="true" width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key='miran-ai-v1',trKey='miran-ai-tr-v1',byId=Object.fromEntries(QUESTIONS.map(q=>[q.id,q])),ids=qs=>qs.map(q=>q.id)
const duas=[
 'اللهم لا سهل إلا ما جعلته سهلًا، وأنت تجعل الحزن إذا شئت سهلًا',
 'اللهم افتح علينا فتوح العارفين، وارزقنا فهم النبيين وحفظ المرسلين',
 'اللهم علّمنا ما ينفعنا وانفعنا بما علّمتنا، ولا تُضيّع لنا تعبًا ولا سهرًا',
 'اللهم إني أستودعك ما قرأت وما حفظت وما تعلّمت، فردّه إليّ عند حاجتي إليه',
 'اللهم ارزقنا صفاء الذهن، وسرعة الفهم، وثبات الحفظ، وحسن الإجابة',
 'اللهم بارك في وقتنا وجهدنا، واجعل كل ساعة مذاكرة في ميزان حسناتنا',
 'ربِّ اشرح لي صدري، ويسّر لي أمري، واحلل عقدةً من لساني يفقهوا قولي',
 'اللهم وفّقنا في امتحاناتنا، واهدنا للصواب، ولا تكلنا إلى أنفسنا طرفة عين',
 'اللهم ارزقنا الدرجات العالية في الدنيا والآخرة، وقرّ أعيننا بالنجاح',
 'اللهم اجعل هذا العمل خالصًا لوجهك الكريم، ونافعًا لكل من يذاكر منه',
 'دعوة بظهر الغيب: ربّنا يسّر لعمر ولكل زمايله، وارزقهم التوفيق والستر والرضا',
 'يا حي يا قيّوم برحمتك نستغيث، أصلح لنا شأننا كله ووفّقنا لما تحب وترضى'
]
const nav={practice:['book','بنك الأسئلة'],papers:['file','الامتحانات'],mock:['test','محاكاة الفاينل'],wrong:['retry','أخطائي'],saved:['bookmark','المحفوظات'],notes:['layers','الشرح']}
const defaults=()=>({type:'all',l:'',source:'',status:'',query:'',pos:0,mix:false})
let st={p:defaults(),results:{},marks:{},dark:false,mock:null,history:[],lang:'ar'},blocked=false,trCache={}
try{Object.assign(st,JSON.parse(localStorage.getItem(key)||'{}'))}catch{blocked=true}
try{trCache=JSON.parse(localStorage.getItem(trKey)||'{}')||{}}catch{trCache={}}
let page,queue=[],at=0,selection=null,showSolution=false,reviewIndex=-1,toastTimer,revisionSet=[],revPage='',trOpen=false,trBusy=false,trErr='',duaIdx=0,notesMode='guide',guideL=1,enBusy=false,enCache={},enRun=0
const origText=new WeakMap(),origAttr=new WeakMap(),enKey='miran-ai-en-v1',origTitle=document.title
const isEn=()=>st.lang==='en'
try{enCache=JSON.parse(localStorage.getItem(enKey)||'{}')||{}}catch{enCache={}}
function saveEn(){try{localStorage.setItem(enKey,JSON.stringify(enCache))}catch{}}
function updatePageTrBtn(){
 const b=$('#trPageBtn');if(!b)return
 b.classList.toggle('active',isEn())
 b.setAttribute('aria-pressed',String(isEn()))
 b.disabled=enBusy
 b.title=isEn()?'التبديل إلى العربية':'Switch whole page to English'
 b.setAttribute('aria-label',b.title)
 b.innerHTML=(enBusy?'<svg class="spin" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="'+paths.loader+'"/></svg>':icon('globe',16))+(enBusy?'…':isEn()?'عربي':'EN')
}
function hasArabic(s){return /[\u0600-\u06FF]/.test(s||'')}
function applyDictOrCache(raw){
 const hit=mapDynamicArEn(raw)
 if(hit!=null)return hit
 const t=raw.trim()
 if(enCache[t])return raw.replace(t,enCache[t])
 return null
}
function applyEnglishAttrs(root){
 root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el=>{
  if(el.id==='trPageBtn'||el.closest('.tr-box,.tr-opt'))return
  for(const attr of ['placeholder','title','aria-label']){
   const cur=el.getAttribute(attr);if(!cur)continue
   let map=origAttr.get(el);if(!map){map={};origAttr.set(el,map)}
   if(!(attr in map))map[attr]=cur
   const src=map[attr]
   if(isEn()){
    const tr=hasArabic(src)?applyDictOrCache(src):null
    if(tr!=null)el.setAttribute(attr,tr)
   }else{
    el.setAttribute(attr,src)
   }
  }
 })
}
function collectArNodes(root){
 const nodes=[],skip='svg,script,style,textarea,#trPageBtn,.tr-box,.tr-opt,.qinside h2,.answers,.model,.sec-num'
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
  acceptNode(n){
   if(!n.nodeValue||!n.parentElement)return NodeFilter.FILTER_REJECT
   if(n.parentElement.closest(skip))return NodeFilter.FILTER_REJECT
   const src=origText.get(n)??n.nodeValue
   return hasArabic(src)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT
  }
 })
 let cur;while((cur=walk.nextNode()))nodes.push(cur)
 return nodes
}
function restoreAllArabic(root=document.body){
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 let n;while((n=walk.nextNode())){if(origText.has(n))n.nodeValue=origText.get(n)}
 applyEnglishAttrs(root)
}
async function translateBatchArEn(list){
 const uniq=[...new Set(list.filter(s=>s&&!enCache[s]&&mapDynamicArEn(s)==null))]
 if(!uniq.length)return
 const sep='\n@@@\n',batches=[]
 let cur=[],len=0
 for(const s of uniq){
  if(cur.length&&(len+sep.length+s.length>420)){batches.push(cur);cur=[];len=0}
  cur.push(s);len+=(cur.length>1?sep.length:0)+s.length
 }
 if(cur.length)batches.push(cur)
 const runBatch=async b=>{
  try{
   const out=await translateText(b.join(sep),'ar','en')
   const parts=out.split(/\s*@+\s*/).map(x=>x.trim())
   if(parts.length===b.length){b.forEach((src,i)=>{if(parts[i])enCache[src]=parts[i]})}
   else{
    await Promise.all(b.map(async src=>{try{const o=await translateText(src,'ar','en');if(o)enCache[src]=o}catch{}}))
   }
  }catch{}
 }
 for(let i=0;i<batches.length;i+=4){
  await Promise.all(batches.slice(i,i+4).map(runBatch))
 }
 saveEn()
}
async function applySiteLang(root=document.body){
 const runId=++enRun
 document.documentElement.lang=isEn()?'en':'ar'
 document.documentElement.dir=isEn()?'ltr':'rtl'
 document.title=isEn()?(UI_AR_EN[origTitle]||'Miran | AI Final Practice'):origTitle
 updatePageTrBtn()
 if(!isEn()){restoreAllArabic(root);return}
 // Pass 1: Instant UI dictionary + cached translations
 const nodes=collectArNodes(root),missing=[]
 for(const n of nodes){
  if(!origText.has(n))origText.set(n,n.nodeValue)
  const src=origText.get(n)
  const hit=applyDictOrCache(src)
  if(hit!=null)n.nodeValue=hit
  else missing.push(src.trim())
 }
 applyEnglishAttrs(root)
 if(!missing.length)return
 // Pass 2: Translate remaining Arabic sentences (explanations, lecture guides, duas, paper notes)
 enBusy=true;updatePageTrBtn()
 try{
  await translateBatchArEn(missing)
  if(runId!==enRun||!isEn())return
  for(const n of collectArNodes(root)){
   const src=origText.get(n)??n.nodeValue
   if(!origText.has(n))origText.set(n,src)
   const hit=applyDictOrCache(src)
   if(hit!=null)n.nodeValue=hit
  }
  applyEnglishAttrs(root)
 }catch{}finally{
  if(runId===enRun){enBusy=false;updatePageTrBtn()}
 }
}
async function togglePageTranslate(){
 st.lang=isEn()?'ar':'en'
 save()
 enRun++;enBusy=false
 if(isEn()){trOpen=false;trErr=''}
 renderRaw()
 if(!isEn()){
  document.documentElement.lang='ar'
  document.documentElement.dir='rtl'
  document.title=origTitle
  restoreAllArabic(document.body)
  updatePageTrBtn()
  toast('تم الرجوع للعربية')
  return
 }
 toast('Switching page to English…')
 await applySiteLang(document.body)
}
function saveTr(){try{localStorage.setItem(trKey,JSON.stringify(trCache))}catch{}}
async function fetchWithTimeout(url,ms=6500){
 const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),ms)
 try{return await fetch(url,{signal:ctl.signal})}finally{clearTimeout(t)}
}
async function translateGoogle(text,sl='en',tl='ar'){
 const r=await fetchWithTimeout('https://translate.googleapis.com/translate_a/single?client=gtx&sl='+sl+'&tl='+tl+'&dt=t&q='+encodeURIComponent(text))
 if(!r.ok)throw new Error('HTTP '+r.status)
 const d=await r.json()
 return (d?.[0]||[]).map(x=>x?.[0]||'').join('')
}
async function translateMyMemory(text,sl='en',tl='ar'){
 const r=await fetchWithTimeout('https://api.mymemory.translated.net/get?langpair='+sl+'|'+tl+'&q='+encodeURIComponent(text))
 if(!r.ok)throw new Error('HTTP '+r.status)
 const d=await r.json()
 const out=d?.responseData?.translatedText
 if(Number(d?.responseStatus)!==200||!out||/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(out))throw new Error('limit')
 return out
}
async function translateText(text,sl='en',tl='ar'){
 if(!text.trim())return ''
 if(text.length>450){
  try{const a=await translateGoogle(text,sl,tl);if(a.trim())return a}catch{}
  const chunks=text.match(/.{1,420}(?:\s|$)/g)||[text]
  return (await Promise.all(chunks.map(c=>translateMyMemory(c.trim(),sl,tl)))).join(' ')
 }
 try{const a=await translateMyMemory(text,sl,tl);if(a.trim())return a}catch{}
 return translateGoogle(text,sl,tl)
}
async function toggleTranslate(){
 const q=current();if(!q||trBusy)return
 if(trOpen){trOpen=false;trErr='';render();return}
 if(trCache[q.id]?.q){trOpen=true;trErr='';render();return}
 trBusy=true;trErr='';trOpen=true;render()
 const sep='\n@@@\n',parts=[q.q,...q.o],joined=parts.join(sep)
 try{
  let lines
  if(joined.length<=450){
   const out=await translateText(joined,'en','ar')
   lines=out.split(/\s*@+\s*/).map(s=>s.trim())
  }
  if(!lines||lines.length!==parts.length){
   lines=await Promise.all(parts.map(t=>translateText(t,'en','ar')))
  }
  if(current()?.id===q.id){
   trCache[q.id]={...(trCache[q.id]||{}),q:lines[0],o:lines.slice(1)}
   saveTr()
  }
 }catch{
  if(current()?.id===q.id)trErr='تعذّرت الترجمة حاليًا. تأكد من اتصالك بالإنترنت وجرّب تاني.'
 }finally{
  trBusy=false
  if(current()?.id===q.id)render()
 }
}
const count=q=>q.o.length>0
const totalMC=QUESTIONS.filter(count).length
const pick=a=>a[Math.floor(Math.random()*a.length)]
const shuffled=items=>{let a=[...items];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function save(){try{localStorage.setItem(key,JSON.stringify(st))}catch{blocked=true}}
function toast(t){$('#toast').textContent=(isEn()&&mapDynamicArEn(t))||t;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2300)}
function navBar(){
 document.documentElement.dataset.theme=st.dark?'dark':'light'
 $('#theme').innerHTML=icon(st.dark?'sun':'moon')
 $('#nav').innerHTML=Object.entries(nav).map(([k,[i,t]])=>'<a href="#'+k+'" '+(page===k?'aria-current="page"':'')+'>'+icon(i,19)+t+'</a>').join('')
}
$('#theme').onclick=()=>{st.dark=!st.dark;save();navBar();if(isEn())applySiteLang(document.querySelector('header'))}
$('#trPageBtn')?.addEventListener('click',()=>togglePageTranslate())
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})
function button(action,label,cls='',symbol='',attr=''){
 return '<button type="button" class="'+cls+'" data-action="'+action+'" '+attr+'>'+(symbol?icon(symbol,18):'')+label+'</button>'
}
function select(name,aria,options,value){
 return '<div class="select">'+icon('down',17)+'<select aria-label="'+aria+'" id="'+name+'">'+Object.entries(options).map(([v,t])=>'<option value="'+v+'" '+(String(value)===v?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></div>'
}
function modal(title,body){
 dlg.innerHTML='<div class="row modalhead"><b>'+title+'</b>'+button('close','','square','close','aria-label="إغلاق"')+'</div>'+body
 if(!dlg.open)dlg.showModal()
 if(isEn())applySiteLang(dlg)
}
function intro(title,caption){
 return '<section class="hero"><div><h1>'+title+'</h1><div class="caption">'+caption+'</div></div><img src="mascot.svg" alt=""></section>'
}
function source(q,full=false){
 const show=Object.keys(q.r),s=page==='practice'?st.p.source:''
 const order=[s,...groupRefs(s),'nov','bs','jun','apr','med','jan','old',...Object.keys(archiveSources),'repair','sheet1','sheet2','sheet3','sf','own','practice','p1','quiz','blind','slide','extra','rev']
 const sorted=[...new Set([...order,...show].filter(t=>show.includes(t)))]
 const label=k=>esc(sources[k])+' <bdi dir="ltr">'+(typeof q.r[k]==='number'?'Q':'')+esc(q.r[k])+'</bdi>'
 return full?sorted.map(t=>'<p>'+label(t)+'</p>').join(''):'<button class="source" data-action="sources">'+icon('file',16)+'<span>'+label(sorted[0])+'</span>'+(sorted.length>1?'<b>+'+(sorted.length-1)+'</b>':'')+'</button>'
}
function filterQ(){
 const p=st.p,src=p.source
 let ar=QUESTIONS.filter(b=>hasSource(b,src)&&(!p.l||b.l==p.l)&&(p.type==='all'||Boolean(count(b))===(p.type==='mc'))&&(!p.query||[b.q,...b.o,b.x,b.model,lectures[b.l],...Object.keys(b.r).map(k=>sources[k])].join(' ').toLowerCase().includes(p.query.trim().toLowerCase())))
 if(src){
  const keys=collections[src]?groupRefs(src):[src], order=q=>keys.findIndex(k=>q.r[k]!=null)
  ar.sort((a,b)=>order(a)-order(b)||String(a.r[keys[order(a)]]).localeCompare(String(b.r[keys[order(b)]]),'en',{numeric:true}))
 }
 if(p.status==='paths')ar=ar.filter(q=>traces[q.id])
 if(p.status==='archive')ar=ar.filter(q=>Object.keys(q.r).some(t=>archiveSources[t]))
 if(p.status==='optional')ar=ar.filter(q=>q.opt)
 if(p.status==='core')ar=ar.filter(q=>!q.opt&&!q.r.repair)
 if(p.status==='logic')ar=ar.filter(q=>q.l==7&&/CNF|resolution/i.test(q.q))
 if(p.status==='new')ar=ar.filter(q=>!st.results[q.id])
 if(p.status==='tf')ar=ar.filter(q=>q.o.length===2)
 if(p.status==='issues')ar=ar.filter(q=>q.w)
 if(p.status==='fig')ar=ar.filter(q=>q.g)
 if(p.status==='repeat')ar=ar.filter(q=>Object.keys(q.r).filter(t=>['nov','apr','med','jun','jan','bs','old',...Object.keys(archiveSources)].includes(t)).length>1)
 if(p.mix){let order=new Map(p.mix.map((k,i)=>[k,i]));ar.sort((a,b)=>(order.get(a.id)??1e5)-(order.get(b.id)??1e5))}
 return ar
}
function prepare(reset=false){
 if(page==='practice'){
  queue=filterQ();if(reset)st.p.pos=0
  at=Math.min(st.p.pos,Math.max(0,queue.length-1));save()
 }else if(page==='saved'||page==='wrong'){
  if(revPage!==page||reset){
   revisionSet=QUESTIONS.filter(q=>page==='saved'?st.marks[q.id]:st.results[q.id]?.ok===false)
   at=0;revPage=page
  }
  queue=revisionSet
 }else if(page==='mock'&&st.mock){
  queue=st.mock.ids.map(k=>byId[k]);at=reviewIndex>=0?reviewIndex:st.mock.pos
 }else queue=[]
}
function sidebar(){
 const p=st.p
 const names={...Object.fromEntries(groupKeys.map(k=>[k,'ورق '+collections[k].title])),...sources}
 const sizes=Object.fromEntries(Object.entries(names).map(([t,name])=>[t,name+' ('+QUESTIONS.filter(q=>hasSource(q,t)).length+')']))
 return '<section class="card options"><div class="row"><h3>'+icon('filter')+'تخصيص التدريب</h3>'+button('clear','إعادة ضبط','link')+'</div><div class="seg">'+Object.entries({all:'الكل',mc:'اختياري',essay:'مقالي'}).map(([k,t])=>button('type:'+k,t,k===p.type?'picked':'')).join('')+'</div><label for="l">المحاضرة</label>'+select('l','المحاضرة',{},p.l).replace('</select>', '<option value="">كل المحاضرات</option>'+Object.entries(lectures).map(([i,l])=>'<option dir="ltr" value="'+i+'" '+(i==p.l?'selected':'')+'>L'+i+' · '+l+'</option>').join('')+'</select>')+
 '<label for="source">مصدر الأسئلة</label>'+select('source','مصدر الأسئلة',{'':'كل المصادر',...sizes},p.source)+
 '<div class="toggleRow"><button class="toggle '+(p.mix?'on':'')+'" data-action="mix" role="switch" aria-checked="'+!!p.mix+'" aria-label="ترتيب عشوائي"><i></i></button>'+icon('shuffle',17)+'ترتيب عشوائي</div>'+
 button('filter',({logic:'فلتر CNF وResolution',paths:'الزيارة والمسار',core:'تدريب المقرر',archive:'أرشيف الامتحانات',optional:'توسّع من الورق القديم'})[p.status]||'بحث وفلاتر إضافية'+(p.query||p.status?' •':''),'more','list')+'</section>'
}
function progress(){
 const done=queue.filter(q=>st.results[q.id]),correct=done.filter(q=>st.results[q.id].ok).length
 return '<section class="card stats"><div class="row"><h3>'+icon('bars')+'تقدّمك</h3><span class="percent">'+(queue.length?Number((done.length/queue.length*100).toFixed(1)):0)+'%</span></div><div class="track"><i style="width:'+(100*done.length/(queue.length||1))+'%"></i></div><div class="row muted"><span>حلّيت '+done.length+' من '+queue.length+'</span><span class="green">'+correct+' صح</span><span class="red">'+(done.length-correct)+' غلط</span></div></section>'
}
function isExam(){return page==='mock'&&st.mock&&!st.mock.done}
function isReview(){return page==='mock'&&st.mock?.done}
function current(){return queue[at]}
function showMap(){
 const exam=isExam(),review=isReview(),m=st.mock
 const map=queue.map((q,i)=>{
  let val=m?.ans[q.id],status=exam?(m.paper[q.id]||val!=null&&val!==''?'answered':''):review?(q.o.length?(q.a===val?'right':'bad'):m.grades[q.id]!=null?'answered':''):st.results[q.id]?(st.results[q.id].ok?'right':'bad'):''
  return (exam||review?i===m.n?'<h4>المقالي</h4>':'':'')+button('go:'+i,i+1,'loc '+status+(i===at?' current':'')+(st.marks[q.id]?' fav':''))
 }).join('')
 return '<div class="mapping" dir="ltr">'+map+'</div>'
}
function refreshChoices(){
 document.querySelectorAll('.answer').forEach((el,i)=>{el.classList.toggle('chosen',i===selection);el.setAttribute('aria-pressed',String(i===selection))})
 const c=$('#confirm');if(c)c.disabled=selection==null
}
function explain(q){
 const treeAnswer=(['game','t24','customG','e4-4'].includes(q.id)||q.g.startsWith('rtl'))&&q.g
 const trM=trOpen&&!trBusy&&!trErr&&trCache[q.id]?.model?trCache[q.id].model:''
 return '<section class="explain"><h3>'+icon('lamp')+'فكرة الحل</h3><p>'+esc(q.x)+'</p>'+(q.w?'<div class="notice">'+esc(q.w)+'</div>':'')+(q.model?'<h4>الإجابة النموذجية</h4><div class="model" dir="ltr">'+esc(q.model)+'</div>'+(trM?'<div class="tr-box" dir="rtl"><div class="tr-head"><span>ترجمة الإجابة النموذجية</span></div>'+esc(trM)+'</div>':''):'')+(treeAnswer?figure(q.g,true):'')+(traces[q.id]?traceBlock(q.id,q.g):'')+'</section>'
}
function question(){
 const q=current(),m=st.mock,exam=isExam(),review=isReview(),locked=review||showSolution,mc=count(q)
 const res=st.results[q.id],val=exam||review?m.ans[q.id]:selection
 const letters='ABCDE'
 const tr=trOpen&&!trBusy&&!trErr?trCache[q.id]:null
 let opts=''
 if(mc){
  opts='<div class="answers" dir="ltr">'+q.o.map((a,i)=>{
   let good=i===q.a,selected=val===i,cl=locked?(good?'right':selected?'bad':''):selected?'chosen':''
   const trOpt=tr?.o?.[i]?'<small class="tr-opt" dir="rtl">'+esc(tr.o[i])+'</small>':''
   return '<button class="answer '+cl+'" data-action="answer:'+i+'" aria-pressed="'+selected+'" '+(locked?'disabled':'')+'><b>'+letters[i]+'</b><span class="ans-wrap"><span>'+esc(a)+'</span>'+trOpt+'</span>'+(locked&&(good||selected)?icon(good?'check':'cross',22):'<i></i>')+'</button>'
  }).join('')+'</div>'
 }else{
  opts='<label class="write" for="draft">'+(review?'إجابتك':'اكتب إجابتك هنا أو حلّ على ورقة')+'</label><textarea id="draft" rows="5" dir="auto" '+(locked?'readonly':'')+' placeholder="ابدأ الحل من هنا…">'+esc(exam||review?val:st.drafts?.[q.id])+'</textarea>'
  if(exam)opts+=button('paper',m.paper?.[q.id]?'تم الحل على ورقة':'علّم إني حلّيت على ورقة','soft','check')
 }
 const correct=mc&&val===q.a
 let footer=''
 if(exam){
  footer=button('back','السابق','outline','',!at?'disabled':'')+button('submit','تسليم الامتحان','link')+button(at===queue.length-1?'submit':'next',at===queue.length-1?'مراجعة وتسليم':'التالي','primary')
 }else if(review){
  footer=button('back','السابق','outline','',!at?'disabled':'')+button('summary','النتيجة','link')+button(at===queue.length-1?'summary':'next',at===queue.length-1?'عرض النتيجة':'التالي','primary')
 }else{
  footer=button('back','السابق','outline','',!at?'disabled':'')+
  (!locked?button('next',at===queue.length-1?'إنهاء':'تخطّي','link muted')+button('check',mc?'تأكيد الإجابة':'عرض الحل','primary',mc?'check':'book','id="confirm" '+(mc&&val==null?'disabled':'')):button('again','جرّب تاني','link','retry')+button('next',at===queue.length-1?'عرض التقدّم':'السؤال التالي','primary'))
 }
 const feedback=mc&&locked?'<div role="status" class="feedback '+(correct?'green':'red')+'">'+icon(correct?'check':'cross')+(correct?'إجابة صحيحة':(val==null?'بدون إجابة':'إجابة غير صحيحة')+' · الصح '+letters[q.a])+'</div>':''
 const grade=review&&!mc?'<div class="scorebox">قيّم إجابتك من 5<div class="grades">'+[0,1,2,3,4,5].map(i=>button('grade:'+i,i,m.grades[q.id]===i?'primary':'outline')).join('')+'</div></div>':!mc&&locked?'<div class="scorebox">إجابتك كانت إيه؟ '+button('self:yes','صح',res?.ok?'right':'outline','check')+button('self:no','محتاجة مراجعة',res?.ok===false?'bad':'outline','cross')+'</div>':''
 const trBtn='<button type="button" class="tr-btn '+(trOpen&&!trErr?'active':'')+'" data-action="translate" aria-pressed="'+trOpen+'" '+(trBusy?'disabled':'')+' title="اختصار: T">'+(trBusy?'<svg class="spin" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="'+paths.loader+'"/></svg>جاري الترجمة…':icon('globe',15)+(trOpen&&!trErr?'إخفاء الترجمة':'ترجمة للعربي'))+'</button>'
 const trBox=trOpen?(trBusy?'<div class="tr-box" dir="rtl"><div class="tr-head"><span>الترجمة العربية</span></div>جاري ترجمة السؤال والاختيارات…</div>':trErr?'<div class="tr-box tr-err" dir="rtl">'+esc(trErr)+' '+button('retrytr','حاول تاني','link')+'</div>':tr?.q?'<div class="tr-box" dir="rtl"><div class="tr-head"><span>الترجمة العربية</span><span class="tr-note">مساعدة آلية · اعتمد على النص الإنجليزي</span></div>'+esc(tr.q)+'</div>':''):''
 return '<article class="card question" id="question"><div class="qhead row"><div class="qtags"><strong>سؤال '+(at+1)+' <span>من '+queue.length+'</span></strong><span class="tag">'+(mc?(q.o.length===2?'صح وغلط':'اختياري'):'مقالي')+'</span>'+(exam||review?'<span class="tag">'+(mc?(m.n===50?'نصف درجة':'درجة واحدة'):'5 درجات')+'</span>':'')+'</div><div class="actions">'+trBtn+button('map','','square','grid','aria-label="خريطة الأسئلة" title="خريطة الأسئلة"')+button('mark','','square '+(st.marks[q.id]?'marked':''),'bookmark','aria-pressed="'+!!st.marks[q.id]+'" aria-label="حفظ السؤال" title="حفظ السؤال"')+'</div></div>'+
 '<div class="qinside"><div class="meta">'+source(q)+(q.opt?'<span class="tag">توسّع من ورق قديم · خارج المحاكاة</span>':'')+'<span class="topic" dir="ltr">L'+q.l+' · '+lectures[q.l]+'</span></div><h2 dir="ltr" lang="en">'+esc(q.q)+'</h2>'+trBox+(q.r.repair?'<div class="notice">الرسم مقصوص في الأصل. ده تدريب على نفس الفكرة برسم فاينل علوم يناير 2024، والاختيارات معاد صياغتها.</div>':'')+(q.g?'<div class="zoom" data-action="zoom" role="button" tabindex="0" aria-label="تكبير الرسم">'+figure(q.g)+'</div>':'')+opts+
 feedback+(locked?explain(q):'')+grade+'</div><div class="qfooter">'+footer+'</div></article>'
}
function practice(){
 const p=st.p,regular=page==='practice',isSaved=page==='saved'
 let title=regular?'بنك أسئلة الذكاء الاصطناعي':nav[page][1],label=regular?'<span>'+icon('check',18)+totalMC+' سؤال اختياري</span><span>'+icon('pen',18)+(QUESTIONS.length-totalMC)+' سؤال مقالي</span><span>'+icon('layers',18)+'7 محاضرات</span>':isSaved?'ارجع للأسئلة اللي علّمت عليها في أي وقت.':'حلّ الأسئلة اللي غلطت فيها من جديد. لما تجاوب صح هتخرج من قائمة الأخطاء.'
 const blank=regular?'مفيش أسئلة مطابقة للاختيارات دي.':isSaved?'لسه مفيش أسئلة محفوظة. اضغط علامة الحفظ جنب أي سؤال عشان تضيفه هنا.':'مفيش أخطاء مستنية مراجعة.'
 main.innerHTML=intro(title,label)+'<div class="layout"><aside>'+(regular?sidebar():'')+progress()+(regular?'':button('home','بنك الأسئلة','outline','book'))+'</aside><div class="stage">'+(queue.length?question():'<div class="card empty"><h3>'+blank+'</h3>'+button(regular?'clear':'home',regular?'عرض كل الأسئلة':'ابدأ التدريب','primary')+'</div>')+'</div></div>'
}
function startMock(){
 const n=Number($('#count').value),time=Number($('#duration').value),mode=$('#variant').value
 const pools=[['game','review','kb','conf','drinks'],['customG','a24','springkb','cm2','student'],['e4-4','trace','e7-5','macro','customK']]
 const essay=mode==='mix'?pools[0].map((_,j)=>pick(pools.map(v=>v[j]))):pools[Number(mode)]
 if(mode==='mix')essay[1]=pick(['trace','dfs','ga','tours','a24','review','tt','chain'])
 const chosen=[],seen=new Set(),candidate=shuffled(QUESTIONS.filter(q=>q.o.length>=4&&!q.opt&&!q.w&&!essay.some(id=>byId[id].g&&byId[id].g===q.g)))
 const order=[1,2,3,4,6,7,8]
 for(let i=0;i<n;i++){
  const choose=q=>!seen.has(q.id)&&!chosen.some(a=>a.q===q.q&&a.g===q.g)
  const q=candidate.find(q=>q.l===order[i%7]&&choose(q))||candidate.find(choose)
  chosen.push(q);seen.add(q.id)
 }
 st.mock={ids:[...ids(shuffled(chosen)),...essay],n,pos:0,ans:{},grades:{},paper:{},done:false,deadline:time?Date.now()+time*60000:0}
 reviewIndex=-1;save();prepare();render(true)
}
function clock(){
 const m=st.mock
 if(!m||m.done)return
 if(m.deadline&&Date.now()>=m.deadline){finish(true);return}
 const el=$('#timer')
 if(el)el.textContent=m.deadline?new Date(Math.max(0,m.deadline-Date.now())).toISOString().slice(11,19):'بدون مؤقت'
}
setInterval(clock,1000)
function answered(m){return m.ids.filter(id=>m.paper[id]||String(m.ans[id]??'').trim()!=='').length}
function score(m){
 const correct=m.ids.slice(0,m.n).filter(id=>m.ans[id]===byId[id].a).length
 const mc=25*correct/m.n,essay=Object.values(m.grades).reduce((a,b)=>a+b,0)
 return {mc,essay,correct,all:mc+essay,graded:Object.keys(m.grades).length}
}
function finish(timeout=false){
 const m=st.mock;if(!m||m.done)return
 m.done=true;m.timeout=timeout;m.date=new Date().toLocaleDateString('ar-EG')
 m.ids.slice(0,m.n).forEach(id=>{if(m.ans[id]!=null)st.results[id]={ok:m.ans[id]===byId[id].a,answer:m.ans[id]}})
 reviewIndex=-1;dlg.close();save();if(page==='mock')render(true);else toast('وقت الامتحان انتهى. النتيجة موجودة في المحاكاة.')
}
function setup(){
 return '<section class="card setup"><h2>ابدأ امتحان تجريبي</h2><p>الاختياري عليه 25 درجة، والمقالي 5 مسائل كل واحدة بـ 5 درجات. توزيع الأسئلة والوقت للتدريب، وتقدر تغيّرهم قبل البداية.</p><div class="config"><label>عدد أسئلة الاختياري'+select('count','عدد أسئلة الاختياري',{'50':'50 سؤال × نصف درجة','25':'25 سؤال × درجة'},50)+'</label><label>مدة الامتحان'+select('duration','مدة الامتحان',{'120':'ساعتين','90':'ساعة ونص','60':'ساعة','0':'من غير مؤقت'},120)+'</label><label>نموذج المقالي'+select('variant','نموذج المقالي',{'0':'نموذج 1 · المراجعة والفاينل','1':'نموذج 2 · مسائل متنوعة','2':'نموذج 3 · تدريب إضافي',mix:'نموذج عشوائي'},0)+'</label></div><p>الاختياري بيتغيّر مع كل محاولة. حلّ المقالي هنا أو على ورقة، وبعد التسليم قارن بالنموذج وحط درجتك. المؤقت بيكمّل حتى لو قفلت الصفحة.</p>'+button('begin','ابدأ الامتحان','primary','clock')+'</section>'
}
function mock(){
 const m=st.mock
 if(!m){main.innerHTML=intro('محاكاة الفاينل','50 درجة · 25 اختياري و25 مقالي')+setup()+(st.history.length?'<section class="card setup"><div class="hist-head"><h3>محاولات سابقة</h3>'+button('clearhist','مسح السجل','link')+'</div>'+st.history.map(h=>'<p>'+esc(h)+'</p>').join('')+'</section>':'');return}
 const s=score(m)
 if(!m.done||reviewIndex>=0){
  main.innerHTML='<div class="mockhead row"><h2>'+(m.done?'مراجعة الإجابات':'محاكاة الفاينل')+'</h2>'+(m.done?button('summary','رجوع للنتيجة','outline'):'<div class="timer">'+icon('clock')+'<b id="timer" dir="ltr"></b></div>')+'</div><div class="layout test"><aside><section class="card examcard"><div class="row"><h3>خريطة الأسئلة</h3><b dir="ltr">'+answered(m)+' / '+m.ids.length+'</b></div>'+showMap()+'</section>'+(m.done?button('summary','النتيجة','outline'):button('submit','تسليم الامتحان','primary'))+'</aside><div class="stage">'+question()+'</div></div>'
  clock();return
 }
 main.innerHTML=intro('نتيجة المحاكاة',m.timeout?'انتهى الوقت واتسلّمت إجاباتك تلقائيًا.':'اتسلّمت الإجابات. راجع كل سؤال وشوف فكرة الحل.')+'<section class="card setup"><div class="row summary"><div>الاختياري <h2 dir="ltr">'+s.mc+' / 25</h2>'+s.correct+' صح من '+m.n+'</div><div>المقالي <h2 dir="ltr">'+s.essay+' / 25</h2>قيّمت '+s.graded+' من 5</div><div>'+(s.graded===5?'درجتك النهائية':'المجموع المبدئي')+'<h2 dir="ltr">'+s.all+' / 50</h2></div></div><p>'+(s.graded<5?'افتح كل سؤال مقالي وقارن حلك بالإجابة النموذجية، وادّي لنفسك درجة من 5.':'اكتمل التقييم الذاتي للمقالي.')+'</p><div class="flex">'+button('go:'+Math.max(m.n,m.ids.findIndex((v,i)=>i>=m.n&&m.grades[v]==null)),'تقييم المقالي','primary','pen')+button('go:0','مراجعة الاختياري','outline','book')+button('newmock','محاولة جديدة','outline','retry')+'</div>'+showMap()+'</section>'
}
function renderGuideCard(l){
 const srcGuide=isEn()?GUIDE_EN:GUIDE
 const g=srcGuide[l],keys=Object.keys(srcGuide).map(Number),idx=keys.indexOf(Number(l))
 const qCount=QUESTIONS.filter(q=>q.l==l).length
 const mcCount=QUESTIONS.filter(q=>q.l==l&&count(q)).length
 const esCount=qCount-mcCount
 const prev=keys[idx-1],next=keys[idx+1]
 const secs=g.sections.map((s,i)=>'<section class="guide-sec"><h3><span class="sec-num">'+(i+1)+'</span>'+s.h+'</h3>'+(s.p||[]).map(t=>'<p>'+t+'</p>').join('')+(s.list?'<ul class="guide-list">'+s.list.map(li=>'<li>'+li+'</li>').join('')+'</ul>':'')+(s.table?'<div class="guide-table-wrap"><table class="guide-table"><thead><tr>'+s.table.head.map(th=>'<th>'+th+'</th>').join('')+'</tr></thead><tbody>'+s.table.rows.map(row=>'<tr>'+row.map(td=>'<td>'+td+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'')+(s.code?'<pre dir="ltr">'+esc(s.code)+'</pre>':'')+'</section>').join('')
 const traps=g.traps?.length?'<section class="guide-traps"><h3>'+icon('lamp',19)+'أهم تريكات وفخوخ الامتحان</h3><ul>'+g.traps.map(t=>'<li>'+t+'</li>').join('')+'</ul></section>':''
 return '<article class="card guide-card" id="guideCard"><div class="guide-head"><div><div class="guide-eyebrow"><b dir="ltr">L'+l+'</b><span dir="ltr">'+esc(g.en)+'</span></div><h2>'+esc(g.title)+'</h2><div class="muted guide-meta">'+qCount+' سؤال ('+mcCount+' اختياري · '+esCount+' مقالي)</div></div><div class="flex">'+button('lesson:'+l,'حل أسئلة المحاضرة','primary','book')+(l==3?button('compare','الزيارة والمسار','soft','target'):'')+(l==7?button('logic','تدريب CNF','soft','pen'):'')+'</div></div><div class="guide-tldr"><strong>الفكرة ببساطة:</strong> '+g.tldr+'</div>'+secs+traps+'<div class="qfooter guide-foot">'+button('guide:'+prev,prev?'المحاضرة السابقة (L'+prev+')':'السابقة','outline','',prev?'':'disabled')+button('lesson:'+l,'جرّب '+qCount+' سؤال','soft','book')+button('guide:'+next,next?'المحاضرة التالية (L'+next+')':'النهاية','primary','',next?'':'disabled')+'</div></article>'
}
function notesPage(){
 const srcGuide=isEn()?GUIDE_EN:GUIDE,srcNotes=isEn()?NOTES_EN:notes
 const keys=Object.keys(srcGuide).map(Number)
 const switcher='<div class="seg guide-mode">'+button('nmode:guide','شرح المحاضرات المفصّل',notesMode==='guide'?'picked':'')+button('nmode:quick','مراجعة سريعة والمصادر',notesMode==='quick'?'picked':'')+'</div>'
 if(notesMode==='guide'){
  const pills='<nav class="lec-pills" aria-label="اختر المحاضرة">'+keys.map(k=>'<button type="button" class="lec-pill '+(Number(guideL)===k?'active':'')+'" data-action="guide:'+k+'"><b dir="ltr">L'+k+'</b><span>'+srcGuide[k].title+'</span></button>').join('')+'</nav>'
  main.innerHTML=intro('شرح المحاضرات','شرح مبسّط ومنظّم لكل محاضرة بأمثلة محلولة وتريكات الامتحان (المحاضرة 5 مستبعدة).')+switcher+pills+renderGuideCard(guideL)
  return
 }
 main.innerHTML=intro('مراجعة سريعة','أهم القواعد والأفكار اللي هتحتاجها وإنت بتحل.')+switcher+'<div class="notes">'+Object.entries(srcNotes).map(([l,[t,...p]])=>'<details class="card"><summary><b dir="ltr">L'+l+'</b>'+t+icon('down')+'</summary><div>'+p.map(s=>s.includes('\n')?'<pre dir="ltr">'+s+'</pre>':'<p>'+s+'</p>').join('')+'<div class="flex">'+button('guidego:'+l,'شرح المحاضرة','soft','book')+button('lesson:'+l,'حل أسئلة المحاضرة','outline','target')+(l==='3'?button('compare','جرّب الزيارة والمسار','primary','target'):'')+(l==='7'?button('logic','تدريب CNF وResolution','primary','pen'):'')+'</div>'+'</div></details>').join('')+'<section class="card material"><h3>المصادر الأصلية</h3><p>الخامسة (CSP) مستبعدة. أسئلة CNF وResolution ضمن المحاضرة السابعة. ملف المراجعة فيه 47 سؤال اختياري بأرقامه الأصلية من غير 19–21. صور يونيو بتعرض 40 سؤال اختياري وسؤالين مقالي من الصفحات المتاحة.</p><p>نسخة يونيو 2024 في الأرشيف فيها نسختين من الصفحة التانية، وبتنتقل للسؤال 38 من غير الصفحة اللي فيها الرسم. الأسئلة من 38 إلى 50 تدريبات معاد بناؤها على رسم علوم، ومستبعدة من المحاكاة. أسئلة التوسّع القديمة متعلّمة ومستبعدة برضه.</p><p>بعض الصياغات مختصرة. لو السؤال متكرر، افتح اسم المصدر عشان تعرف أماكن ظهوره. ترتيب الاختيارات ممكن يختلف بين النسخ.</p><div class="flex">'+resources.map(([t,id,f])=>'<a rel="noopener noreferrer" target="_blank" href="https://drive.google.com/'+(f?'file/d/'+id+'/view':'drive/folders/'+id)+'">'+t+'</a>').join('')+'</div></section></div>'
}
function footerHtml(){
 return '<footer class="dua-footer"><button type="button" class="dua-pill" data-action="cycledua" title="اضغط لتغيير الدعوة"><span class="dua-ic" aria-hidden="true">🤲</span><span class="dua-txt" id="footerDua">'+esc(duas[duaIdx])+'</span><span class="dua-tag" id="footerDuaTag">دعوة '+(duaIdx+1)+'/'+duas.length+' · اضغط للتغيير</span></button><div class="dua-bottom"><span>التقدّم والترجمات بتتحفظ تلقائيًا على المتصفح ده</span><span>اختصارات: Enter · A–E · T ترجمة · B حفظ</span></div></footer>'
}
function renderRaw(top=false){
 navBar()
 updatePageTrBtn()
 if(page==='mock')mock();else if(page==='papers')papersPage();else if(page==='notes')notesPage();else practice()
 if(blocked)main.insertAdjacentHTML('afterbegin','<div class="notice">التخزين المحلي غير متاح. التقدم هيفضل معاك لحد ما تقفل الصفحة.</div>')
 main.insertAdjacentHTML('beforeend',footerHtml())
 if(top)window.scrollTo(0,0)
}
function render(top=false){
 renderRaw(top)
 if(isEn())applySiteLang(document.body)
}
function resetView(){selection=null;showSolution=false;trOpen=false;trBusy=false;trErr=''}
function route(){
 page=location.hash.slice(1)
 if(page==='noha'){
  st.p={...defaults(),source:'noha'};page='practice'
  try{history.replaceState(null,'','#practice')}catch{}
 }
 if(page==='paths'){
  st.p={...defaults(),status:'paths'};page='practice'
  try{history.replaceState(null,'','#practice')}catch{}
 }
 if(page==='logic'){
  st.p={...defaults(),l:'7',status:'logic'};page='practice'
  try{history.replaceState(null,'','#practice')}catch{}
 }
 if(!Object.hasOwn(nav,page))page='practice'
 reviewIndex=-1;revPage='';dlg.close();resetView();prepare();render(true)
}
window.addEventListener('hashchange',route)
function go(i){
 if(i<0)return
 if(i>=queue.length){
  if(isExam()){submit();return}
  if(isReview()){reviewIndex=-1;render(true);return}
  modal('نهاية المجموعة',progress()+button('nextnew','حلّ أول سؤال متبقّي','primary')+button('go:0','ارجع للبداية','outline'));return
 }
 dlg.close();at=i
 if(page==='practice')st.p.pos=i
 if(isExam())st.mock.pos=i
 if(isReview())reviewIndex=i
 save();resetView();render()
 if(innerWidth<820||$('#question')?.getBoundingClientRect().top<0)$('#question')?.scrollIntoView({block:'start'})
}
function filterChange(p){
 Object.assign(st.p,{mix:false},p);resetView();prepare(true);render()
}
function submit(){
 const m=st.mock
 modal('تسليم الامتحان','<p>جاوبت على '+answered(m)+' من '+m.ids.length+' سؤال. بعد التسليم هتظهر الحلول ومش هتقدر تغيّر إجابات المحاولة.</p><div class="flex">'+button('finish','تأكيد التسليم','primary')+button('close','كمّل الحل','outline')+'</div>')
}
document.addEventListener('change',e=>{
 if(['l','source'].includes(e.target.id))filterChange({[e.target.id]:e.target.value,...(e.target.id==='l'&&st.p.status==='logic'?{status:''}:{})})
})
document.addEventListener('input',e=>{
 if(e.target.id!=='draft')return
 const q=current()
 if(isExam()){st.mock.ans[q.id]=e.target.value;const a=$('.examcard .row b');if(a)a.textContent=answered(st.mock)+' / '+queue.length;$('.examcard .mapping')?.replaceWith(document.createRange().createContextualFragment(showMap()))}
 else{st.drafts??={};st.drafts[q.id]=e.target.value}
 save()
})
function act(raw){
 const [action,value]=raw.split(':'),v=Number(value),q=current(),m=st.mock
 if(action==='close'){dlg.close();return}
 if(isExam()&&m.deadline&&m.deadline<=Date.now()){finish(true);return}
 switch(action){
 case 'trace':{const sp=raw.split(':')[2];$('#traceVis').outerHTML=traceBlock(q.id,q.g,v,sp?Number(sp):0);break}
 case 'translate':toggleTranslate();break
 case 'retrytr':trErr='';trOpen=false;toggleTranslate();break
 case 'cycledua':{
  duaIdx=(duaIdx+1)%duas.length
  const tag='دعوة '+(duaIdx+1)+'/'+duas.length+' · اضغط للتغيير'
  if($('#footerDua')){$('#footerDua').textContent=duas[duaIdx];if($('#footerDua').firstChild)origText.set($('#footerDua').firstChild,duas[duaIdx])}
  if($('#footerDuaTag')){$('#footerDuaTag').textContent=tag;if($('#footerDuaTag').firstChild)origText.set($('#footerDuaTag').firstChild,tag)}
  if(isEn())applySiteLang($('.dua-footer')||document.body)
  break
 }
 case 'clearhist':st.history=[];save();render();toast('اتمسح سجل المحاولات');break
 case 'paperSet':st.p={...defaults(),source:value};save();location.hash='practice';break
 case 'home':location.hash='practice';break
 case 'type':filterChange({type:value});break
 case 'mix':filterChange({mix:st.p.mix?false:ids(shuffled(queue))});break
 case 'clear':st.p=defaults();filterChange({});break
 case 'filter':modal('بحث وفلاتر إضافية','<label for="query">ابحث بكلمة من السؤال أو الشرح</label><input id="query" dir="auto" value="'+esc(st.p.query)+'" placeholder="مثلاً A* أو CNF">'+select('status','حالة الأسئلة',{'':'كل الأسئلة',core:'تدريب المقرر من غير التوسّع',archive:'أرشيف امتحانات 2023 و2024',optional:'توسّع من الامتحانات القديمة',new:'اللي لسه محلّتهاش',tf:'صح وغلط',issues:'أسئلة عليها ملاحظات',fig:'رسومات وجداول',repeat:'المتكرر في الامتحانات',logic:'CNF وResolution',paths:'ترتيب الزيارة والمسار النهائي'},st.p.status)+button('apply','تطبيق','primary'));break
 case 'apply':filterChange({query:$('#query').value,status:$('#status').value});dlg.close();break
 case 'sources':modal('مصادر السؤال',source(q,true)+'<p class="muted">لو طريقة العرض أو ترتيب الاختيارات اختلف بين النسخ، اعتمد على نص الإجابة.</p>');break
 case 'map':modal('خريطة الأسئلة',showMap());$('.current')?.scrollIntoView({block:'center'});break
 case 'mark':st.marks[q.id]=!st.marks[q.id];save();toast(st.marks[q.id]?'اتحفظ السؤال':'اتشال من المحفوظات');if(page==='saved'){const i=at;prepare(true);at=Math.max(0,Math.min(i,queue.length-1));resetView()}render();break
 case 'zoom':modal('الرسم المرفق',figure(q.g));break
 case 'answer':
  if(showSolution||isReview()||!q||v<0||v>=q.o.length)return
  selection=v;refreshChoices()
  if(isExam()){m.ans[q.id]=v;save();render()}break
 case 'check':
  if(isExam()||isReview()||!q||showSolution||q.o.length&&selection==null)return
  if(q.o.length)st.results[q.id]={ok:q.a===selection,answer:selection}
  showSolution=true;save();render();$('.feedback,.explain')?.scrollIntoView({block:'nearest'});break
 case 'self':st.results[q.id]={ok:value==='yes'};save();render();toast('تم تسجيل تقييمك');break
 case 'again':resetView();render();$('#question').scrollIntoView({block:'nearest'});break
 case 'go':go(v);break
 case 'back':go(at-1);break
 case 'next':go(at+1);break
 case 'nextnew':{const i=queue.findIndex(item=>!st.results[item.id]);if(i<0){dlg.close();toast('خلصت المجموعة كلها')}else go(i);break}
 case 'begin':startMock();break
 case 'submit':submit();break
 case 'finish':finish();break
 case 'summary':reviewIndex=-1;render(true);break
 case 'paper':m.paper[q.id]=!m.paper[q.id];save();render();break
 case 'grade':m.grades[q.id]=v;st.results[q.id]={ok:v>=3};save();render();toast('اتسجلت الدرجة');break
 case 'newmock':modal('محاولة جديدة','<p>هنحتفظ بدرجتك في سجل المحاولات ونستبدل إجابات المحاولة دي.'+(score(m).graded!==5?' لسه فيه مقالي متقيّمش.':'')+'</p>'+button('replace','ابدأ من جديد','primary'));break
 case 'replace':{const s=score(m);st.history.unshift(m.date+' · '+Number(s.all.toFixed(2))+' / 50'+(s.graded<5?' (تقييم غير مكتمل)':''));st.mock=null;save();dlg.close();render(true);break}
 case 'compare':location.hash='paths';break
 case 'logic':location.hash='logic';break
 case 'lesson':st.p={...defaults(),l:value};save();location.hash='practice';break
 case 'nmode':notesMode=value;render();break
 case 'guide':if(GUIDE[v]){guideL=v;render();$('#guideCard')?.scrollIntoView({behavior:'smooth',block:'start'})}break
 case 'guidego':if(GUIDE[v]){notesMode='guide';guideL=v;render(true)}break
 }
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-action]');if(el&&!el.disabled)act(el.dataset.action)})
document.addEventListener('keydown',e=>{
 if(dlg.open){if(e.key==='Enter'&&e.target.id==='query')act('apply');return}
 if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.closest('input,textarea,select'))return
 if(e.key==='Enter'&&e.target.classList.contains('zoom')){act('zoom');return}
 if(!$('#question'))return
 if(/^[1-5a-eA-E]$/.test(e.key))act('answer:'+('abcde'.includes(e.key.toLowerCase())?'abcde'.indexOf(e.key.toLowerCase()):Number(e.key)-1))
 if(e.key.toLowerCase()==='t')act('translate')
 if(e.key.toLowerCase()==='b')act('mark')
 if(e.key==='ArrowLeft')act('next')
 if(e.key==='ArrowRight')act('back')
 if(e.key==='Enter'&&!e.target.closest('a,button'))act(isExam()||isReview()||showSolution?'next':'check')
})
route()
;(function showWelcomeDua(){
 try{if(sessionStorage.getItem('miran-wd-shown'))return;sessionStorage.setItem('miran-wd-shown','1')}catch{}
 const el=document.createElement('div')
 el.className='welcome-dua'
 el.setAttribute('role','status')
 const en=isEn()
 el.setAttribute('dir',en?'ltr':'rtl')
 el.innerHTML='<span class="wd-ic" aria-hidden="true">🤲</span><span class="wd-txt">'+(en?'If this site helped you, keep <strong>Omar</strong> in your prayers — wishing us all success 🤍':'لو الموقع فادك بحاجة، افتكر <strong>عمر</strong> بدعوة حلوة — ربنا يوفقنا جميعًا 🤍')+'</span><button type="button" class="wd-x" aria-label="'+(en?'Close':'إغلاق')+'">×</button><span class="wd-bar"><i></i></span>'
 document.body.appendChild(el)
 let timer,left=4800,started=0,closed=false
 const hide=()=>{if(closed)return;closed=true;clearTimeout(timer);el.classList.remove('show');setTimeout(()=>el.remove(),380)}
 const start=()=>{started=Date.now();timer=setTimeout(hide,left)}
 el.addEventListener('click',hide)
 el.addEventListener('mouseenter',()=>{clearTimeout(timer);left=Math.max(400,left-(Date.now()-started))})
 el.addEventListener('mouseleave',()=>{if(!closed)start()})
 setTimeout(()=>{el.classList.add('show');start()},280)
})()

function papersPage(){
 const exam=(id,[name,note])=>{
  const qs=QUESTIONS.filter(q=>q.r[id]),mc=qs.filter(count).length,es=qs.length-mc,done=qs.filter(q=>st.results[q.id]).length
  return '<button class="paperrow" data-action="paperSet:'+id+'"><span class="paperico">'+icon('file',23)+'</span><div><b>'+name+'</b><div class="muted">'+note+'</div></div><div class="paperinfo"><strong>'+[mc&&mc+' اختياري',es&&es+' مقالي'].filter(Boolean).join(' · ')+'</strong><div class="muted">حلّيت '+done+' من '+qs.length+'</div></div><span class="papergo">'+icon('down',19)+'</span></button>'
 }
 const group=(k,g)=>'<section class="card paperlist"><div class="row"><h3>'+icon('layers',18)+g.title+'</h3><div class="flex">'+(g.folder?'<a target="_blank" rel="noopener noreferrer" href="https://drive.google.com/drive/folders/'+g.folder+'">الورق الأصلي</a>'+button('paperSet:'+k,'حلّ الكل','soft'):'')+'</div></div>'+Object.entries(g.items).map(([id,item])=>exam(id,item)).join('')+'</section>'
 main.innerHTML=intro('الامتحانات السابقة','اختار الورقة اللي عايز تحلّها أو اتدرّب على كل أسئلة الدكتور.')+Object.entries(collections).map(([k,g])=>group(k,g)).join('')+'<p class="muted">التصنيف حسب فولدر الامتحانات اللي شاركته. ورقة المراجعة منفصلة لأن المتاح هو اسم اللي شرحها. بنحسب السؤال المتكرر مرة واحدة في «حلّ الكل»، ورقمه الأصلي موجود في المصدر.</p>'
}
