// Home page: menus, submenu pages and photo slider
const $=i=>document.getElementById(i);
const M={"about-us":["18",[["Founders","32"],["History","33"],["Principal’s Message","34"],["List of Principals","36"],["NAAC Certificate","37"],["AISHE Certificates","38"],["ISO Certificates","39"],["NIRF","40"],["University Affiliation Certificate","41"],["UGC 2(f) & 12(B)","42"]]],"administration":["19",[["Organogram","45"],["College Staff","46"],["Statutory Bodies","49"],["Staff Council","50"],["CPDC","51"],["College Committees","52"],["Monthly Newsletter","53"],["Annual Magazine","142"],["Student Council","146"],["Handbooks","169"]]],"academics":["20",[["Departments","56"],["Programmes Offered","60"],["Certificate Courses","61"],["Academic Calendar","62"],["Time Tables","63"],["Outcomes","64"],["Feedback","65"],["Board of Studies","148"],["College Activities","154"],["LMS / E-tools Developed by Faculty","167"],["Admissions Category-wise","168"],["Graduate Attributes","177"]]],"academic-cell":["21",[["Audit Reports","164"],["Community Service Projects","165"],["Internships","166"],["CCE SOPs","170"],["Student Handbooks","179"]]],"research":["22",[["Research Publications","68"],["Consultancy / MoUs & Collaborations","69"],["Facilities","70"],["Research Projects","71"],["MRP","72"],["Research Achievements","73"],["Patents Published","140"],["Workshops and Seminars","143"],["Research Policy","145"],["Research Guides","147"],["Research Scholars","155"],["Books Published","181"]]],"infrastructure":["23",[["Class Rooms","74"],["Labs","75"],["Maintenance of Infrastructure","76"],["Digital and Virtual Class Rooms","77"],["Other Facilities","151"],["ICT","152"],["RO Plants","183"]]],"iqac":["25",[["About IQAC","96"],["IQAC Structure","97"],["AQARs","99"],["IQAC Meetings and Action Taken Reports","101"],["Accreditation Details","102"],["Committee","126"],["Activities","180"]]],"naac":["28",[["NAAC Fourth Cycle","131"],["SSR","141"]]],"best-practices":["29",[["Best Practices","132"],["Institutional Distinctiveness","133"],["E-Waste Management","134"],["Energy Conservation","135"],["Earn While Learn","136"],["Extended Facilities to Differently Abled Students","137"],["IESDF (Career Guidance)","178"]]],"support-services":["30",[["Anti-Ragging","139"],["Jawahar Knowledge Center","156"],["NSS","157"],["NCC","158"],["WEC","159"],["Library","160"],["Sports and Games","161"],["Alumni","162"],["Health Club","171"],["Innovation and Incubation Center","173"],["Career Guidance Cell","174"],["Skill Development Centre","175"],["Cultural Club","176"]]],"rti":["31",[["RTI","127"]]]};
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// Add entries here, e.g. 'academics/departments':['Name of department']
const CONTENT={};
function show(){
const h=location.hash.slice(1);
const [top,sub]=h.split('/');
const link=[...document.querySelectorAll('nav a')].find(e=>e.hash==='#'+top),isPage=!!sub||(!!link&&h!=='home');
$('site').hidden=isPage;$('page').hidden=!isPage;
document.querySelectorAll('nav a').forEach(e=>e===link?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'));
if(isPage){
const m=M[top],item=sub&&m&&m[1].find(x=>slug(x[0])===sub),list=CONTENT[h]||[];
$('ptitle').textContent=item?item[0]:link?link.textContent:sub.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
const menu=!sub&&m;
$('sub').hidden=!menu&&!list.length;$('soon').hidden=!!menu||!!list.length;
$('sub').innerHTML=menu?m[1].map(x=>'<div><a href="#'+top+'/'+slug(x[0])+'">'+x[0]+'</a></div>').join(''):list.map(x=>'<div>'+x+'</div>').join('');
$('back').href=sub&&link?'#'+top:'#home';$('back').textContent=sub&&link?'Back to '+link.textContent:'Back to home';
scrollTo(0,0);return}
const t=$(h);if(t)t.scrollIntoView();else scrollTo(0,0)}
addEventListener('hashchange',show);show();
const figs=document.querySelectorAll('.slider figure'),dots=document.querySelectorAll('.dots button');let cur=0;
function slide(n){cur=n;figs.forEach((f,i)=>f.hidden=i!==n);dots.forEach((d,i)=>d.setAttribute('aria-pressed',i===n))}
dots.forEach((d,i)=>d.onclick=()=>slide(i));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>slide((cur+1)%figs.length),5000);
