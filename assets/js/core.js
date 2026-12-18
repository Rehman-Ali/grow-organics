
const KEY='grow-organics-erp-modular-v3';
let db=JSON.parse(localStorage.getItem(KEY)||'null')||seed;
// Convert the old production-batch list into one permanent record per physical bed.
if(!db.bedRecordsV2){const old=db.production||[], grouped=[];old.forEach((x,i)=>{const key=String(x.bed||('Bed '+(i+1))).trim().toLowerCase();let bed=grouped.find(v=>String(v.bed).trim().toLowerCase()===key);const cycle={start:x.start||'',worms:Number(x.worms)||0,status:(x.status==='Harvested'?'Empty':(x.status||'Active')),harvestDate:x.harvestDate||'',layers:[]};if(!bed){bed={id:x.id||('bed-'+i),bed:String(x.bed||('Bed '+(i+1))).trim(),start:cycle.start,worms:cycle.worms,status:cycle.status,harvestDate:cycle.harvestDate,layers:[],history:[]};grouped.push(bed)}else{bed.history.push({start:bed.start,worms:bed.worms,status:bed.status,harvestDate:bed.harvestDate,layers:bed.layers||[]});Object.assign(bed,cycle);bed.layers=[];}});db.production=grouped;db.bedRecordsV2=true;}
(db.production||[]).forEach(b=>{b.layers=Array.isArray(b.layers)?b.layers:[];b.history=Array.isArray(b.history)?b.history:[];b.wormAdditions=Array.isArray(b.wormAdditions)?b.wormAdditions:[];delete b.batch;delete b.feed;delete b.harvest;});
// Separate operating expense, employee salary and capital investment records.
db.employees=db.employees||[];db.archivedEmployees=db.archivedEmployees||[];db.salaryPayments=db.salaryPayments||[];db.capitalInvestments=db.capitalInvestments||[];db.otherExpenses=db.otherExpenses||[];
// Preserve optional product costs from an imported full-data backup.
if((db.products||[]).some(p=>Object.prototype.hasOwnProperty.call(p,'cost')))localStorage.setItem('grow-organics-optional-product-cost-v1','1');
// One-time cleanup: remove old demo cost values; costs are now optional and entered per product by the user.
if(!localStorage.getItem('grow-organics-optional-product-cost-v1')){(db.products||[]).forEach(p=>delete p.cost);localStorage.setItem('grow-organics-optional-product-cost-v1','1');}
// Remove legacy harvest/production-kg fields from older versions.
(db.production||[]).forEach(x=>{delete x.harvest;});
localStorage.setItem(KEY,JSON.stringify(db));

const nav=[['dashboard','⌂','Dashboard'],['sales','▣','Sales'],['customers','♙','Customers'],['products','◈','Products'],['production','♻','Bed Records'],['expenses','₨','Expenses'],['inventory','▤','Inventory'],['suppliers','♧','Suppliers'],['reports','◫','Reports'],['settings','⚙','Settings']];
let page='dashboard';
const app=document.getElementById('app');
const money=n=>`${db.settings.currency||'PKR'} ${Number(n||0).toLocaleString()}`;
const save=()=>{localStorage.setItem(KEY,JSON.stringify(db));render()};
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));



const sum=(arr,key)=>arr.reduce((a,x)=>a+Number(x[key]||0),0);





let chartRange=6;






































let expenseTab='production';
let salaryMonth=new Date().toISOString().slice(0,7);






const productionCategories=['Cow dung','Transportation','Bed filling','Daily wages labour','Packing','Electricity / water','Machinery repair','Marketing','Other'];







let salaryHistoryPage=1,salaryHistoryEmployeeFilter='';




























































const pages={dashboard,sales,customers,products,expenses,production,inventory,suppliers,reports,settings};

















render();

