// ERP login and the principal, faculty and student dashboards

const C={'B.Sc Data Science':['Python','Statistics','Machine Learning','Big Data','English'],'B.Sc AI':['Python','Mathematics','Artificial Intelligence','Deep Learning','English'],'B.Sc IoT':['Electronics','Sensors','Embedded Systems','Networks','English'],'B.Sc':['Mathematics','Physics','Chemistry','Computer Science','English'],'B.Com':['Accounting','Economics','Business Law','Taxation','English'],'BBA':['Management','Marketing','Finance','HR','English']};
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const TIMES=['10:00–11:00','11:00–12:00','12:00–1:00','1:00–2:00 Lunch','2:00–3:00','3:00–4:00','4:00–5:00'];
const YEARS=['I','II','III'],HOD=['B.Sc Data Science','B.Sc AI','B.Sc IoT'],SIZE=[[40,40,30,250,240,100],[40,40,30,230,220,100],[42,40,30,213,220,100]];
const classes=[],teachers=[],students=[];
Object.keys(C).forEach((c,k)=>{C[c].forEach((m,j)=>teachers.push({name:c+' '+m+' lecturer',c,j}));
YEARS.forEach((y,n)=>{classes.push({name:c+' '+y,c,n});for(let i=0;i<SIZE[n][k];i++){if(n===2&&k===0&&[5,11,17,27,41].includes(i+1))continue;const id=students.length,r=(i*37+(k*3+n)*11)%100,f=(id*53)%100;
students.push({id,n,sid:(26-n)+['DS','AI','IOT','BSC','BCOM','BBA'][k]+String(i+1).padStart(2,'0'),name:'Student '+(i+1),cls:c+' '+y,att:r<55?75+r%23:r<80?50+r%25:r<92?30+r%20:8+r%22,fee:f<72?0:f<89?1:2})}})});
const SEMS=[[1,2],[3,4],[5]],passed=(x,sem)=>(x.id*37+sem*17)%100<80+sem*2;
const marksOf=(x,c,sem)=>C[c].map((m,j)=>{const v=!passed(x,sem)&&j===x.id%5?3:5+(x.id*7+j*13+sem*5)%51/10;return[m,v.toFixed(1),10,v<4?'Fail':'Pass']});
const sgpa=(x,c,sem)=>marksOf(x,c,sem).reduce((t,m)=>t+ +m[1],0)/5;
const cgpa=(x,c,last)=>(Array.from({length:last},(_,i)=>sgpa(x,c,i+1)).reduce((t,v)=>t+v,0)/last).toFixed(2);
const pct=(a,sem)=>Math.round(a.filter(x=>passed(x,sem)).length*100/a.length)+'%';
const sub=(n,d,p)=>(p+n+d)%5;
function grid(f){return table(['Day',...TIMES],DAYS.map((day,d)=>{let p=0;return[day,...TIMES.map(t=>t.includes('Lunch')?'Lunch':f(d,p++))]}))}
function table(h,rows,title){return '<div class="scroll"><table>'+(title?'<caption><h3>'+title+'</h3></caption>':'')+cells('th',h)+rows.map(r=>cells('td',r)).join('')+'</table></div>'}
const stats=a=>[a.length,a.filter(x=>x.att>=75).length,a.filter(x=>x.att>=50&&x.att<75).length,a.filter(x=>x.att>=30&&x.att<50).length,a.filter(x=>x.att<30).length];
const cards=a=>'<div class="people">'+a.map(c=>'<div>'+c[0]+'<div class="big">'+c[1]+'</div></div>').join('')+'</div>';
const pick=(label,list,i)=>'<label>'+label+' <select id="pick'+label+'">'+list.map((x,n)=>'<option value="'+n+'"'+(n===i?' selected':'')+'>'+x+'</option>').join('')+'</select></label>';
let sel={Class:0,Student:0,Faculty:0};
const HEAD=['Total','75%+','50–74%','30–49%','Below 30%'];
function view(){
let h;
const byYear=n=>students.filter(x=>x.n===n),inCls=name=>students.filter(x=>x.cls===name);
if(user==='principal'){h=cards([['Total students',students.length],...YEARS.map((y,n)=>[y+' year',byYear(n).length])])
+table(['Year',...HEAD],YEARS.map((y,n)=>[y+' year',...stats(byYear(n))]),'Attendance by year')
+table(['Year','Paid','Half paid','Not paid'],YEARS.map((y,n)=>[y+' year',...[0,1,2].map(f=>byYear(n).filter(x=>x.fee===f).length)]),'Fees by year')
+table(['Year','Semester','Students','Passed','Pass %'],SEMS.flatMap((l,n)=>l.map(m=>{const a=byYear(n);return[YEARS[n]+' year','Sem '+m,a.length,a.filter(x=>passed(x,m)).length,pct(a,m)]})),'Pass percentage by semester')
+'<p>6th semester is internship.</p>'+table(['Class',...HEAD],classes.map(c=>[c.name,...stats(inCls(c.name))]),'Attendance by class')}
else if(user==='faculty'){const names=['HOD, B.Sc Computer Science',...teachers.map(t=>t.name)];h=pick('Faculty',names,sel.Faculty);
if(!sel.Faculty){const list=classes.filter(c=>HOD.includes(c.c));
h+=table(['Class',...HEAD,'Latest pass %'],list.map(c=>[c.name,...stats(inCls(c.name)),pct(inCls(c.name),SEMS[c.n].at(-1))]),'Data Science, AI and IoT');
const c=list[sel.Class]||list[0],sem=SEMS[c.n].at(-1);
h+=pick('Class',list.map(c=>c.name),list.indexOf(c))+table(['Student ID','Name','Attendance','Sem '+sem+' SGPA','CGPA','Result'],inCls(c.name).map(x=>{return[x.sid,x.name,x.att+'%',sgpa(x,c.c,sem).toFixed(2),cgpa(x,c.c,sem),passed(x,sem)?'Pass':'Fail']}),c.name+' students')}
else{const t=teachers[sel.Faculty-1];h+='<h3>Weekly timetable</h3>'+grid((d,p)=>{const c=classes.find(c=>c.c===t.c&&sub(c.n,d,p)===t.j);return c?c.name+'<br>'+C[t.c][t.j]:'Free'})}}
else{const c=classes[sel.Class],list=inCls(c.name),st=list[sel.Student],sem=SEMS[c.n].at(-1),marks=marksOf(st,c.c,sem);
h='<h3>'+st.name+', '+c.name+'</h3>'+cards([['Student ID',st.sid],['Attendance',st.att+'%'],['Fees',['Paid','Half paid','Not paid'][st.fee]],['CGPA (out of 10)',cgpa(st,c.c,sem)],['Semester '+sem+' SGPA',sgpa(st,c.c,sem).toFixed(2)]])+table(['Subject','Grade points','Out of','Result'],marks,'Semester '+sem+' result')+'<h3>Class timetable</h3>'+grid((d,p)=>C[c.c][sub(c.n,d,p)])}
$('dash').dataset.r=user;$('dash').innerHTML='<h2>'+user[0].toUpperCase()+user.slice(1)+' dashboard</h2><p>Sample data</p>'+h+'<button type="button" id="out">Log out</button>';
$('out').onclick=()=>{user=null;sel={Class:0,Student:0,Faculty:0};$('dash').hidden=true;$('login').hidden=false;focusId()};
document.querySelectorAll('#dash select').forEach(e=>e.onchange=()=>{const k=e.id.slice(4);sel[k]=+e.value;if(k==='Class')sel.Student=0;if(k==='Faculty')sel.Class=0;view()})}
const $=i=>document.getElementById(i);let role='principal',user=null;
const cells=(t,a)=>'<tr>'+a.map(x=>'<'+t+'>'+x+'</'+t+'>').join('')+'</tr>';
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{role=b.dataset.r;document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
// password: show each typed character for 1 second, then a dot; the eye shows all
let pw='',shown=false,timer,start=0;
const box=$('f').querySelectorAll('input')[1],eye=$('eye');
const paint=(i,p)=>{box.value=shown?pw:[...pw].map((c,k)=>k===i?c:'•').join('');if(p!=null)box.setSelectionRange(p,p)};
box.addEventListener('beforeinput',()=>start=box.selectionStart);
box.addEventListener('input',e=>{const v=box.value,p=box.selectionStart,old=box.dataset.old||'';let a=0;
while(a<Math.min(start,p)&&v[a]===old[a])a++;
pw=pw.slice(0,a)+v.slice(a,p)+pw.slice(pw.length-(v.length-p));
clearTimeout(timer);paint(e.inputType&&e.inputType.startsWith('insert')?p-1:-1,p);box.dataset.old=box.value;
timer=setTimeout(()=>{paint(-1,document.activeElement===box?box.selectionStart:null);box.dataset.old=box.value},1000)});
function hidePw(){clearTimeout(timer);shown=false;paint(-1);box.dataset.old=box.value;eye.setAttribute('aria-pressed','false')}
eye.onclick=()=>{clearTimeout(timer);shown=!shown;paint(-1);box.dataset.old=box.value;eye.setAttribute('aria-pressed',shown);box.focus()};
$('go').onclick=()=>{const [i,w]=$('f').querySelectorAll('input'),id=i.value.replace(/\s+/g,'').toLowerCase();
const st=role==='student'&&students.find(x=>x.sid.toLowerCase()===id);
if(!(role==='student'?st:id===role+'@prgc')||pw!=='1234'){$('err').textContent='Wrong ID or password for this login type.';return}
if(st){const c=classes.findIndex(c=>c.name===st.cls);sel.Class=c;sel.Student=students.filter(x=>x.cls===st.cls).indexOf(st)}
$('err').textContent='';user=role;$('f').reset();pw='';hidePw();$('login').hidden=true;$('dash').hidden=false;view();scrollTo(0,0)};
$('f').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('go').click()}};
function focusId(){if(!$('erp').hidden&&!$('login').hidden)$('f').querySelector('input').focus()}
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{$('err').textContent='';focusId()}));
focusId();
