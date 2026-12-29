const graphs={
 nov:['S:40,147,10 A:181,48,8 B:181,248,6 C:335,48,5 D:335,156,4 E:335,258,3 F:495,88,2 G:655,150,0','SA2 SB5 AC3 AD6 BD2 BE4 CF4 DF3 DG8 EG3 FG2'],
 apr:['S:42,143,11 A:180,49,10 D:180,230,9 B:335,49,6 E:335,230,7 C:488,49,4 F:488,230,3.5 G:642,142,0','SA3 SD4 AB4 AD5 BC4 BE5 DE2 EF4 FG3.5'],
 med:['S:70,150,9 B:217,47,7 C:270,156,10 D:173,263,7 E:371,47,1 F:533,47,1 G:533,171,0','SB2 SC1 SD10 BE7 CG15 EF1 EG2 FG3',true],
 ha:['A:60,50,4 B:215,165,3 G:370,50,0','AB2 AG6 BG3'],
 hb:['A:60,50,4 B:215,165,1 G:370,50,0','AB2 AG6 BG3'],
 tsp:['1:196,30 2:35,229 3:357,229 4:196,136','124 132 141 2313 249 348',true],
 tsp2:['1:50,40 2:306,40 3:306,238 4:50,238','123 234 342 415 137 246',true],
 search:['S:310,35 A:151,124 B:310,124 C:486,124 D:84,218 E:219,218 F:310,218 H:430,218 I:540,218 G:219,307','SA4 SB1 SC3 AD2 AE5 BF6 CH2 CI5 EG2'],
 gp:['S:43,150,6 A:205,46,7 B:205,150,4 C:205,268,1 D:396,68,2 E:396,193,5 G:560,157,0','SA2 SB3 SC5 AD5 BD2 BE6 DG3 EG7 CG4'],
 gc:['S:35,126 A:201,35 B:201,208 G:376,126','SA1 SB4 AB2 AG6 BG3'],
 review:['S:41,240,5 A:176,134,3 B:320,48,4 C:320,160,2 D:478,109,6 G:612,240,0','SA1 SG10 AB2 AC1 BD5 CD3 CG4 DG6'],
 old:['S:265,33 A:135,127 B:265,127 C:395,127 D:48,235 E:135,235 G:265,235','SA3 SB1 SC8 AD3 AE7 AG15 BG20 CG5'],
 oldA:['S:40,144,6 A:171,50,4 B:171,238,4 C:327,50,4 D:327,238,3.5 E:483,50,1 F:483,238,1 G:607,144,0','SA2 SB3 AC3 BC1 BD3 CD1 CE3 DF2 EG2 FG1'],
 sheet:['A:45,161,7 B:176,68,6 C:176,250,2 D:307,68,5 E:307,196,2 F:307,307,2 G:444,45,4 H:444,132,4 I:444,213,0 J:444,307,1 K:577,307,0','AB1 AC2 BD6 CE1 CF2 DG2 DH1 EI5 FJ1 JK1']
}
const trees={
 tn:['A',['B',['D',-4,0,-9],['E',5,-7,3]],['C',['F',-7,-4,-3],['G',2,8,5]]],
 tm:['A',['B','E:3','F:2','G:1'],['C','H:7','I:8','J:9'],['D','K:4','L:6','M:5']],
 ta:['A',['B',['E','K:2','L:3'],['F','M:5','N:7']],['C',['G','O:0'],['H','P:4','R:5']],['D',['I','S:2','T:1'],['J','U:7','V:6']]],
 tp:['A',['B',['D',3,5],['E',6,9]],['C',['F',1,2],['G',7,4]]],
 tu:['A',['B',8,5,7],['C',4,10,12],['D',9,6,7]],
 final:['A',['B',['D',8,3],['E',8,9,5]],['C',['F',7,10],['G',5,3],['H',13,6]]],
 t24:['R',['A',['A₁',6],['A₂',4,8,3,2],['A₃',2,4,7,9]],['B',['B₁',8],['B₂',4,2,3,4],['B₃',1,5,9,8]],['C',['C₁',3],['C₂',9,4,3,2],['C₃',1,9,6,2]]],
 newtree:['A',['B',['D',6,2],['E',7,9]],['C',['F',4,3],['G',10,2]]],
 e4:['A',['B',3,12,8],['C',2,4,6],['D',14,5,2]]
}
const tables={
 students:['Student S = (8, 3.2)','Hours,GPA,Grade','2,2.4,C','6,3.0,B','10,3.6,A','9,2.8,B','7,3.3,A'],
 tumor:['Positive = Malignant','Actual / Predicted,Malignant,Benign','Malignant,8,2','Benign,3,17'],
 conf:['Positive = Yes','Actual / Predicted,No,Yes','No,55,15','Yes,10,105'],
 drinks:['X = (8, 2)','Sweetness,Fizziness,Drink type','7,8,Energy booster','9,1,Health drink','4,8,Cold drink','8,9,Energy booster','9,2,Health drink'],
 tours:['Distances (km)','City,A,B,C,D','A,0,4,6,8','B,4,0,3,5','C,6,3,0,2','D,8,5,2,0'],
 macro:['Confusion matrix','Actual / Predicted,C1,C2,C3','C1,3,0,1','C2,0,3,1','C3,1,0,1'],
 three:['X = (6, 130, 8)','Height,Weight,Foot size,Label','6,180,12,Male','5.92,190,11,Male','5.58,170,12,Male','5.92,165,10,Male','5,100,6,Female','5.5,150,8,Female','5.42,130,7,Female','5.75,150,9,Female'],
 puzzle:['Start • Goal','2,8,3, ,1,2,3','1,6,4, ,8,–,4','7,–,5, ,7,6,5'],
 queens:['One queen per column','1,2,3,4','·,·,·,Q','Q,·,Q,·','·,·,·,·','·,Q,·,·']
}
const txt=(x,y,s,cls='')=>'<text x="'+x+'" y="'+y+'" class="'+cls+'">'+s+'</text>'
function svg(w,h,s,label){return '<svg class="graph" role="img" aria-label="'+label+'" viewBox="0 0 '+w+' '+h+'" style="max-width:'+w+'px">'+s+'</svg>'}
function graph(key,sequence='',highlight=false){
 const [nodes,edges,both]=graphs[key],pos={};let w=0,h=0,lines='',costs='',labels=''
 for(const word of nodes.split(' ')){
  const [name,xy]=word.split(':'),[x,y,v]=xy.split(',').map(Number)
  pos[name]=[x,y];w=Math.max(w,x+43);h=Math.max(h,y+34)
  const order=sequence.indexOf(name),first=['ten','branch','ha','hb','sheet'].includes(key)?'A':'S',goal=key==='ten'?'J':key==='branch'?'F':key==='sheet'?'':'G'
  if(order>=0)labels+='<circle class="visited" r="24" cx="'+x+'" cy="'+y+'"/>'+txt(x+26,y-11,order+1,'ord')
  labels+='<circle class="'+(name===first?'start':name===goal||v===0?'goal':'')+'" cx="'+x+'" cy="'+y+'" r="19"/>'+txt(x,y+6,name)+(v!=null?txt(x,y-27,'h='+v,'heur'):'')
 }
 for(const edge of edges.split(' ')){
  const [a,b]=edge,[x,y]=pos[a],[u,v]=pos[b],f=Math.atan2(v-y,u-x),X=u-21*Math.cos(f),Y=v-21*Math.sin(f),ratio=key==='tsp2'?.37:.5
  lines+='<path class="'+(highlight&&sequence.includes(a+b)?'pathline':'')+'" d="M'+x+' '+y+' L'+X+' '+Y+'"/>'+(both?'':'<path class="point" transform="translate('+X+' '+Y+') rotate('+f*180/Math.PI+')" d="M0 0L-9 -4L-9 4Z"/>')
  costs+=txt(x+(u-x)*ratio,y+(v-y)*ratio+5,edge.slice(2),'cost')
 }
 return svg(w,h,lines+costs+labels,edges)
}
function tree(key,solved){
 let lines='',labels='',items=[],cur=63,depth=0
 function walk(n,d){
  const term=!Array.isArray(n),kids=term?[]:n.slice(1).map(z=>walk(z,d+1)),[name,num]=String(term?n:n[0]).split(':'),x=term?cur:(kids[0].x+kids.at(-1).x)/2,y=35+d*89
  if(term)cur+=key==='t24'?34:54
  depth=Math.max(depth,d)
  const value=term?Number(num??name):(d%2?Math.min:Math.max)(...kids.map(c=>c.value))
  let t={x,y,kids,term,name,num,value,d};items.push(t);return t
 }
 const root=walk(trees[key],0)
 function mark(t,lo,hi,cut=false){
  t.cut=cut
  for(const kid of (key.startsWith('rtl')?[...t.kids].reverse():t.kids)){
   mark(kid,lo,hi,cut||lo>=hi)
   if(t.d%2)hi=Math.min(hi,kid.value);else lo=Math.max(lo,kid.value)
  }
 }
 if(solved)mark(root,-Infinity,Infinity)
 for(const t of items){
  const {x,y,name,num,term,kids,d,value,cut}=t
  for(const c of kids)lines+='<path class="'+(c.cut?'prune':'')+'" d="M'+x+' '+y+'L'+c.x+' '+c.y+'"/>'
  labels+='<g class="'+(cut?'cross':'')+'">'+(term&&!num?'':'<circle cx="'+x+'" cy="'+y+'" r="19" class="'+(d%2?'':'start')+'"/>')+txt(x,y+6,name)+(num?txt(x,y+42,num):'')+(solved&&!term&&!cut?txt(x+24,y-12,value,'cost'):'')+(cut?'<path class="prune" d="M'+(x-11)+' '+(y+11)+'l22 -22"/>':'')+'</g>'
 }
 for(let d=0;d<depth;d++)labels+=txt(22,41+d*89,d%2?'MIN':'MAX','heur')
 return svg(cur,93+depth*89,lines+labels,'Game tree '+JSON.stringify(trees[key]).replaceAll('"',''))
}
function figure(key,solved=false){
 if(!key)return ''
 let content=''
 if(trees[key])content=tree(key,solved)
 else if(graphs[key])content=graph(key)
 else if(tables[key]){
  const [title,...rows]=tables[key]
  content='<table class="'+key+'"><caption>'+title+'</caption>'+rows.map((r,i)=>'<tr>'+r.split(',').map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table>'
 }else{
  const h=key==='hill'
  content=svg(490,212,'<path d="M28 10V183H476"/><path class="curve" d="'+(h?'M30 164 Q85 158 106 95H137C161 95 150 25 180 25S204 173 260 169 S298 91 330 91 S351 157 384 145 S410 98 456 165':'M30 169Q69 132 101 84 Q119 60 170 146 Q205 147 232 104 H275 Q296 101 315 46 Q338 5 366 111 H415 Q429 115 459 156')+'"/>'+(h?txt(180,16,1)+txt(332,81,2)+txt(119,84,3)+txt(295,202,'Current','heur')+'<path d="M295 180V148"/>':txt(109,63,'A')+txt(255,94,'B')+txt(334,24,'C')+txt(396,100,'D')+txt(55,181,'Start','heur')+'<path d="M55 162v-20"/>')+txt(413,201,'State space','heur'),'Objective value versus state')
 }
 const desc=trees[key]?(solved?'Minimax values · Red = pruned':key.startsWith('rtl')?'MAX root · Right to left':'MAX root · Left to right'):graphs[key]?(key==='branch'?'Start A · Goal F':key==='ten'?'Start A · Goal J':key==='sheet'?'Start A · Goals I, K':key==='tsp'||key==='tsp2'?'Edge weights':key==='ha'||key==='hb'?'Start A · Goal G':'Start S · Goal G · Alphabetical ties unless stated'):''
 return '<div dir="ltr" class="fig"><div class="art">'+content+'</div>'+(desc?'<div class="cap">'+desc+'</div>':'')+'</div>'
}

Object.assign(graphs,{
 branch:['A:40,148 B:150,148 C:286,256 D:432,185 E:437,74 F:557,74 G:274,74 H:239,187','AB BG GH BC BD CD DE EG EF'],
 cheap:['S:45,218 A:169,112 B:305,39 C:305,168 D:464,110 G:578,218','SA1 SG12 AB3 AC1 BD3 CD1 DG3 CG2'],
 ten:['A:224,50 B:50,141 C:120,242 D:215,150 E:227,336 F:446,57 G:362,140 H:581,170 I:427,235 J:413,354','AB6 AF3 BD2 BC3 CD1 CE5 DE8 EI5 EJ5 FG1 FH7 GI3 HI2 IJ3',true]
})
Object.assign(trees,{
 mm23:['A',['L',3,5,10],['M',2,0],['R',2,7,3]],
 rtlmed:['A',['L',2,3],['M',1,2],['R',4,6]],
 rtlsci:['A',['B','D:3','E:5'],['C',['F',['I',0,7],'J:5'],['G','K:7','L:1'],'H:4']]
})
Object.assign(tables,{
 bmi:['K = 3 • Test points (13,22) and (22,48)','BMI,Age,Sugar','33,50,1','26,31,0','23,32,1','28,21,0','43,33,1'],
 credit:['X = (48, 142000)','Age,Loan,Default','25,40000,N','35,60000,N','45,80000,N','20,20000,N','35,120000,N','52,18000,N','23,95000,Y','40,62000,Y','60,100000,Y','48,220000,Y','33,150000,Y']
})
const traces={
 nov17:['SACBDFG','SACFG'],nov18:['SACBDFG','SACFG'],trace:['SACBDFG','SACFG'],
 '2.10':['SABCEFG','SABEFG'],apr19:['SADBEFG','SDEFG'],'3.9':['SADBEFG','SDEFG'],
 a24:['SABCEDFG','SBCDFG'],arcap24Q1:['ABGHCDEF','ABCDEF'],arcap24Q2:['SACDBG','SACG'],
 'arcs24Q5A':['SABCDEFG','SBCDFG'],'arcs24Q5B':['SABDFG','SBDFG'],
 'arcn24Q39·adapted':['SABCDEFG','SACEG'],'arcn24Q40·adapted':['SABCDEFG','SBCDFG'],
 'arcn24Q41·adapted':['SABDFG','SBDFG'],'arcn24Q42·adapted':['SABCEDFG','SBCDFG']
}
function traceBlock(id,key,mode=0,step=0){
 const seq=traces[id][mode],n=step||seq.length,part=seq.slice(0,n)
 const picker='<div class="seg" dir="ltr">'+['Visit order','Final path'].map((v,i)=>button('trace:'+i,v,mode===i?'picked':'')).join('')+'</div>'
 const controls=button('trace:'+mode+':'+(n-1),'السابق','outline','',n===1?'disabled':'')+'<b dir="ltr">'+n+' / '+seq.length+'</b>'+button('trace:'+mode+':'+(n+1),'التالي','outline','',n===seq.length?'disabled':'')
 return '<section id="traceVis"><h4>قارن ترتيب الزيارة بالمسار النهائي</h4>'+picker+'<div class="fig" dir="ltr"><div class="art">'+graph(key,part,mode)+'</div><strong dir="ltr">'+Array.from(part).join(mode?' → ':' , ')+'</strong></div><div class="row">'+controls+'</div><p class="muted">'+(mode?'الخط الملوّن بيربط كل عقدة بالأب اللي اتاخدت منه في الحل.':'الأرقام بتمثّل الترتيب. الزيارة اللي بعد كده ممكن تبدأ بعد رجوعك من فرع مسدود.')+'</p></section>'
}
