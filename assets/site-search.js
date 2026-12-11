(()=>{
"use strict";
const entries=[
{title:"کارگاه تکنسین داروخانه",url:"/courses/pharmacy-technician.html",type:"کارگاه آموزشی",desc:"معرفی کامل کارگاه، تصاویر، اهداف، مهارت‌های پایه و شرایط ثبت‌نام.",terms:"تکنسین داروخانه تکنسین دارویی نسخه خوانی نسخه خوانی شناخت دارو داروشناسی اشکال دارویی قرص کپسول شربت قطره پماد نگهداری دارو انبارداری چیدمان قفسه تاریخ انقضا نرم افزار داروخانه ارتباط با مراجعه کننده ایمنی اخلاق حرفه ای مسئول فنی"},
{title:"آشنایی با ساختار داروخانه",url:"/courses/pharmacy-technician.html#syllabus",type:"سرفصل کارگاه",desc:"بخش‌های مختلف داروخانه، نقش اعضای تیم و گردش کار روزانه.",terms:"ساختار داروخانه محیط داروخانه گردش کار"},
{title:"مبانی نسخه‌خوانی",url:"/courses/pharmacy-technician.html#syllabus",type:"سرفصل کارگاه",desc:"اجزای نسخه، نام دارو، شکل و مقدار مصرف درج‌شده و اختصارات متداول.",terms:"نسخه خوانی نسخه‌پیچی نسخه نویسی اختصارات نسخه"},
{title:"شناخت گروه‌های اصلی دارویی",url:"/courses/pharmacy-technician.html#syllabus",type:"سرفصل کارگاه",desc:"آشنایی کلی با گروه‌های دارویی رایج و کاربردهای عمومی آن‌ها.",terms:"گروه دارویی داروها شناخت دارو داروشناسی"},
{title:"اشکال دارویی و راه‌های مصرف",url:"/courses/pharmacy-technician.html#syllabus",type:"سرفصل کارگاه",desc:"قرص، کپسول، شربت، قطره، پماد، کرم و فرآورده‌های موضعی.",terms:"اشکال دارویی قرص کپسول شربت قطره پماد کرم"},
{title:"اصول نگهداری دارو",url:"/courses/pharmacy-technician.html#syllabus",type:"سرفصل کارگاه",desc:"شرایط دمایی و محیطی، برچسب نگهداری و تاریخ انقضا.",terms:"نگهداری دارو دما یخچال تاریخ انقضا"},
{title:"چیدمان و انبارداری داروخانه",url:"/courses/pharmacy-technician.html#syllabus",type:"سرفصل کارگاه",desc:"دسته‌بندی، قفسه‌بندی، نظم موجودی و گردش کالا.",terms:"چیدمان انبارداری قفسه بندی موجودی کالا"},
{title:"تجهیزات و نرم‌افزارهای داروخانه",url:"/courses/pharmacy-technician.html#syllabus",type:"سرفصل کارگاه",desc:"معرفی ابزارهای ثبت اطلاعات و نرم‌افزارهای متداول داروخانه.",terms:"تجهیزات کامپیوتر نرم افزار سیستم داروخانه"},
{title:"ارتباط حرفه‌ای با مراجعه‌کننده",url:"/courses/pharmacy-technician.html#syllabus",type:"سرفصل کارگاه",desc:"پاسخ‌گویی محترمانه، حفظ محرمانگی و ارجاع پرسش تخصصی به داروساز.",terms:"ارتباط مشتری مراجعه کننده بیمار محرمانگی داروساز"},
{title:"ایمنی و پیشگیری از خطا",url:"/courses/pharmacy-technician.html#syllabus",type:"سرفصل کارگاه",desc:"دقت در شناسایی اقلام، کنترل اطلاعات و بهداشت محیط.",terms:"ایمنی خطا بهداشت کنترل اقلام"},
{title:"حدود مسئولیت و اخلاق حرفه‌ای",url:"/courses/pharmacy-technician.html#syllabus",type:"سرفصل کارگاه",desc:"رعایت مقررات و فعالیت در چارچوب وظایف و زیر نظر مسئول فنی.",terms:"مسئولیت اخلاق حرفه ای قوانین مسئول فنی"},
{title:"دوره امداد و کمک‌های اولیه",url:"/courses/first-aid.html",type:"دوره آموزشی",desc:"آموزش مبانی امداد، کمک‌های اولیه و اقدامات اولیه در شرایط اضطراری.",terms:"امداد کمک های اولیه کمکهای اولیه فوریت اضطراری احیا CPR خونریزی پانسمان شکستگی سوختگی خفگی مصدوم حادثه"} ,
{title:"دوره یک‌ساله کمک‌پرستاری",url:"/courses/assistant-nursing.html",type:"دوره آموزشی",desc:"چهار ماه آموزش حضوری پنجشنبه و جمعه در تهران و سپس کارآموزی بیمارستانی.",terms:"کمک پرستاری کمکپرستاری پرستار مراقبت بیمار بیمارستان کارآموزی آموزش حضوری مدرک وزارت بهداشت"},
{title:"تماس و ثبت‌نام مؤسسه جهان سلامت",url:"/courses/pharmacy-technician.html#register",type:"ثبت‌نام و مشاوره",desc:"دریافت اطلاعات زمان شروع، شهریه، ظرفیت و شرایط برگزاری کارگاه.",terms:"ثبت نام مشاوره تماس تلفن شماره شهریه هزینه زمان شروع ظرفیت واتساپ"}
];
const norm=s=>(s||"").toString().toLowerCase().replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u064B-\u065F\u0670]/g,"").replace(/[\u200c\u200f\u200e]/g," ").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
function init(){
const root=document.querySelector("[data-site-search]");if(!root)return;
const input=root.querySelector("input"),results=root.querySelector("[data-search-results]"),status=root.querySelector("[data-search-status]"),clear=root.querySelector("[data-search-clear]");
const render=()=>{
const q=norm(input.value),tokens=q.split(" ").filter(Boolean);
results.replaceChildren();
if(!q){status.textContent="عبارت موردنظر را بنویسید؛ مثلاً نسخه‌خوانی، کمک‌پرستاری یا انبارداری.";return}
const ranked=entries.map(e=>{const title=norm(e.title),hay=norm([e.title,e.desc,e.terms,e.type].join(" "));let score=0;tokens.forEach(t=>{if(title.includes(t))score+=5;if(hay.includes(t))score+=2});if(title.includes(q))score+=8;return {...e,score}}).filter(e=>e.score>0).sort((a,b)=>b.score-a.score);
status.textContent=ranked.length?ranked.length+" نتیجه پیدا شد":"نتیجه‌ای پیدا نشد؛ عبارت دیگری را امتحان کنید.";
ranked.slice(0,12).forEach(e=>{const a=document.createElement("a");a.className="site-search-result";a.href=e.url;const top=document.createElement("span");top.className="site-search-type";top.textContent=e.type;const h=document.createElement("strong");h.textContent=e.title;const p=document.createElement("span");p.textContent=e.desc;a.append(top,h,p);results.append(a)});
};
input.addEventListener("input",render);
clear.addEventListener("click",()=>{input.value="";render();input.focus()});
input.addEventListener("keydown",e=>{if(e.key==="Escape"){input.value="";render()}if(e.key==="Enter"){const first=results.querySelector("a");if(first)location.href=first.href}});
render();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();