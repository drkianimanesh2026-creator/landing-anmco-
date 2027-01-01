(()=>{
"use strict";
const entries=[
{title:"دوره حرکات اصلاحی و ارزیابی پاسچر",url:"/courses/corrective-exercise",type:"دوره آموزشی",desc:"آشنایی با ارزیابی حرکت و طراحی تمرین اصلاحی؛ شهریه اعلام‌شده ۸ میلیون تومان.",terms:"حرکات اصلاحی حرکات اصلاحی ورزشی پاسچر پوسچر آناتومی عملکردی کینزیولوژی ارزیابی حرکت تمرین اصلاحی ناهنجاری"},
{title:"دوره آزمایش‌خوانی و آشنایی با گزارش آزمایشگاهی",url:"/courses/lab-reading",type:"دوره آموزشی",desc:"معرفی مباحث، شهریه ۵٫۵ میلیون تومان و پرداخت سه‌قسطی؛ شرایط برگزاری با استعلام.",terms:"آزمایش خوانی آزمایش‌خوانی تفسیر آزمایش گزارش آزمایشگاهی CBC خون ادرار قند کبد کلیه تیروئید"},
{title:"دوره نسخه‌خوانی و تکنسین داروخانه",url:"/courses/pharmacy-technician",type:"کارگاه آموزشی",desc:"معرفی کامل کارگاه، تصاویر، اهداف، مهارت‌های پایه و شرایط ثبت‌نام.",terms:"دوره نسخه خوانی آموزش نسخه خوانی در تهران کلاس نسخه خوانی تکنسین داروخانه تکنسین دارویی نسخه خوانی شناخت دارو داروشناسی اشکال دارویی قرص کپسول شربت قطره پماد نگهداری دارو انبارداری چیدمان قفسه تاریخ انقضا نرم افزار داروخانه ارتباط با مراجعه کننده ایمنی اخلاق حرفه ای مسئول فنی"},
{title:"آشنایی با ساختار داروخانه",url:"/courses/pharmacy-technician#syllabus",type:"سرفصل کارگاه",desc:"بخش‌های مختلف داروخانه، نقش اعضای تیم و گردش کار روزانه.",terms:"ساختار داروخانه محیط داروخانه گردش کار"},
{title:"مبانی نسخه‌خوانی",url:"/courses/pharmacy-technician#syllabus",type:"سرفصل کارگاه",desc:"اجزای نسخه، نام دارو، شکل و مقدار مصرف درج‌شده و اختصارات متداول.",terms:"نسخه خوانی نسخه‌پیچی نسخه نویسی اختصارات نسخه"},
{title:"شناخت گروه‌های اصلی دارویی",url:"/courses/pharmacy-technician#syllabus",type:"سرفصل کارگاه",desc:"آشنایی کلی با گروه‌های دارویی رایج و کاربردهای عمومی آن‌ها.",terms:"گروه دارویی داروها شناخت دارو داروشناسی"},
{title:"اشکال دارویی و راه‌های مصرف",url:"/courses/pharmacy-technician#syllabus",type:"سرفصل کارگاه",desc:"قرص، کپسول، شربت، قطره، پماد، کرم و فرآورده‌های موضعی.",terms:"اشکال دارویی قرص کپسول شربت قطره پماد کرم"},
{title:"اصول نگهداری دارو",url:"/courses/pharmacy-technician#syllabus",type:"سرفصل کارگاه",desc:"شرایط دمایی و محیطی، برچسب نگهداری و تاریخ انقضا.",terms:"نگهداری دارو دما یخچال تاریخ انقضا"},
{title:"چیدمان و انبارداری داروخانه",url:"/courses/pharmacy-technician#syllabus",type:"سرفصل کارگاه",desc:"دسته‌بندی، قفسه‌بندی، نظم موجودی و گردش کالا.",terms:"چیدمان انبارداری قفسه بندی موجودی کالا"},
{title:"تجهیزات و نرم‌افزارهای داروخانه",url:"/courses/pharmacy-technician#syllabus",type:"سرفصل کارگاه",desc:"معرفی ابزارهای ثبت اطلاعات و نرم‌افزارهای متداول داروخانه.",terms:"تجهیزات کامپیوتر نرم افزار سیستم داروخانه"},
{title:"ارتباط حرفه‌ای با مراجعه‌کننده",url:"/courses/pharmacy-technician#syllabus",type:"سرفصل کارگاه",desc:"پاسخ‌گویی محترمانه، حفظ محرمانگی و ارجاع پرسش تخصصی به داروساز.",terms:"ارتباط مشتری مراجعه کننده بیمار محرمانگی داروساز"},
{title:"ایمنی و پیشگیری از خطا",url:"/courses/pharmacy-technician#syllabus",type:"سرفصل کارگاه",desc:"دقت در شناسایی اقلام، کنترل اطلاعات و بهداشت محیط.",terms:"ایمنی خطا بهداشت کنترل اقلام"},
{title:"حدود مسئولیت و اخلاق حرفه‌ای",url:"/courses/pharmacy-technician#syllabus",type:"سرفصل کارگاه",desc:"رعایت مقررات و فعالیت در چارچوب وظایف و زیر نظر مسئول فنی.",terms:"مسئولیت اخلاق حرفه ای قوانین مسئول فنی"},
{title:"دوره امداد و فوریت‌های پزشکی (کمک‌های اولیه)",url:"/courses/first-aid",type:"دوره آموزشی",desc:"آموزش مبانی امداد، کمک‌های اولیه و اقدامات اولیه در شرایط اضطراری.",terms:"دوره امداد و فوریت های پزشکی آموزش فوریت های پزشکی در تهران کلاس امداد دوره کمک های اولیه امداد کمک های اولیه کمکهای اولیه فوریت اضطراری احیا CPR خونریزی پانسمان شکستگی سوختگی خفگی مصدوم حادثه"} ,
{title:"دوره یک‌ساله کمک‌پرستاری",url:"/courses/assistant-nursing",type:"دوره آموزشی",desc:"چهار ماه آموزش حضوری پنجشنبه و جمعه در تهران و سپس کارآموزی بیمارستانی.",terms:"کمک پرستاری کمکپرستاری پرستار مراقبت بیمار بیمارستان کارآموزی آموزش حضوری مدرک وزارت بهداشت"},
{title:"تماس و ثبت‌نام مؤسسه جهان سلامت",url:"/courses/pharmacy-technician#register",type:"ثبت‌نام و مشاوره",desc:"دریافت اطلاعات زمان شروع، شهریه، ظرفیت و شرایط برگزاری کارگاه.",terms:"ثبت نام مشاوره تماس تلفن شماره شهریه هزینه زمان شروع ظرفیت واتساپ"},
{"title":"فهرست دوره‌های آموزشی جهان سلامت","url":"/courses","type":"فهرست دوره‌ها","desc":"مشاهده همه دوره‌ها و کارگاه‌های آموزشی مؤسسه جهان سلامت.","terms":"فهرست دوره ها همه دوره ها علوم پزشکی کارگاه"},
{"title":"نسخه‌پیچی و تحویل دارو","url":"/courses#general","type":"دوره آموزشی","desc":"آشنایی با گردش نسخه و فرایندهای داروخانه در چارچوب وظایف مجاز.","terms":"نسخه پیچی تحویل دارو داروخانه نسخه خوانی"},
{"title":"سالمندیاری و مراقبت از سالمند","url":"/courses#general","type":"دوره آموزشی","desc":"اصول مراقبت روزمره و ایمنی سالمند.","terms":"سالمندیاری سالمند مراقبت سالمندان"},
{"title":"دستیار دندان‌پزشک","url":"/courses#general","type":"دوره آموزشی","desc":"آشنایی با محیط مطب، کنترل عفونت و پشتیبانی درمانی.","terms":"دستیار دندانپزشک دندانپزشکی"},
{"title":"متصدی پذیرش آزمایشگاه","url":"/courses#general","type":"دوره آموزشی","desc":"پذیرش، ثبت اطلاعات و راهنمایی مراجعان آزمایشگاه.","terms":"پذیرش آزمایشگاه متصدی آزمایشگاه"},
{"title":"مهمانداری بیمارستانی","url":"/courses#general","type":"دوره آموزشی","desc":"خدمات پشتیبانی و ارتباط حرفه‌ای در محیط بیمارستان.","terms":"مهمانداری بیمارستان"},
{"title":"منشی بخش‌های بالینی","url":"/courses#general","type":"دوره آموزشی","desc":"مهارت‌های اداری و هماهنگی امور در بخش‌های درمانی.","terms":"منشی بخش بالینی منشی بیمارستان"},
{"title":"مراقبت و پرستاری در منزل","url":"/courses#general","type":"دوره آموزشی","desc":"مبانی مراقبت در منزل برای مخاطبان واجد شرایط.","terms":"پرستاری در منزل مراقبت منزل"},
{"title":"تربیت مربی علوم پزشکی و توسعه فردی","url":"/courses#general","type":"دوره آموزشی","desc":"اصول یادگیری بزرگسالان، طراحی طرح درس، فن بیان، مدیریت کلاس، ارزشیابی، خودآگاهی، هدف‌گذاری، مدیریت زمان و رشد حرفه‌ای.","terms":"تربیت مربی علوم پزشکی توسعه فردی مربی آموزش تدریس فن بیان طرح درس یادگیری بزرگسالان مدیریت کلاس ارزشیابی خودآگاهی اعتماد به نفس هدف گذاری برنامه ریزی مدیریت زمان حل مسئله کار تیمی هوش هیجانی رشد حرفه ای"},
{"title":"تربیت مربی آموزشی مهارتی","url":"/courses#general","type":"دوره آموزشی","desc":"طراحی جلسه آموزشی، روش تدریس و ارزیابی یادگیری.","terms":"تربیت مربی آموزشی مهارتی"},
{"title":"دوره دیالیز","url":"/courses#medical","type":"دوره تخصصی","desc":"مبانی همودیالیز و مراقبت‌های مرتبط.","terms":"دیالیز همودیالیز کادر درمان"},
{"title":"دوره CRRT","url":"/courses#medical","type":"دوره تخصصی","desc":"آشنایی با درمان جایگزینی مداوم کلیه.","terms":"CRRT سی آر آر تی درمان جایگزینی کلیه"},
{"title":"پلاسمافرزیس و درمان‌های برون‌پیکری","url":"/courses#medical","type":"دوره تخصصی","desc":"مبانی روش‌های برون‌پیکری و ملاحظات مراقبتی.","terms":"پلاسمافرزیس درمان برون پیکری"},
{"title":"مراقبت و مدیریت زخم","url":"/courses#medical","type":"دوره تخصصی","desc":"مبانی ارزیابی آموزشی زخم و اصول مراقبت.","terms":"مراقبت زخم مدیریت زخم پانسمان"},
{"title":"مراقبت‌های ویژه ICU","url":"/courses#medical","type":"دوره تخصصی","desc":"مباحث مراقبت ویژه و پایش بیمار.","terms":"ICU آی سی یو مراقبت ویژه"},
{"title":"مراقبت‌های قلبی CCU","url":"/courses#medical","type":"دوره تخصصی","desc":"مباحث تکمیلی مراقبت قلبی و پایش.","terms":"CCU سی سی یو مراقبت قلبی"},
{"title":"آنژیوگرافی و مراقبت‌های کت‌لب","url":"/courses#medical","type":"دوره تخصصی","desc":"آشنایی نظری با کت‌لب، تجهیزات و فرایندهای مراقبتی.","terms":"آنژیوگرافی کت لب آنژیوپلاستی"},
{"title":"مراقبت‌های پرستاری انکولوژی","url":"/courses#medical","type":"دوره تخصصی","desc":"مباحث تکمیلی مراقبت از بیماران مبتلا به سرطان.","terms":"آنکولوژی انکولوژی سرطان پرستاری"},
{"title":"سرویس و نگهداری تجهیزات پایه اتاق عمل","url":"/courses#equipment","type":"دوره تخصصی","desc":"اصول نگهداری و ایمنی تجهیزات پایه اتاق عمل.","terms":"تجهیزات پزشکی اتاق عمل سرویس نگهداری"},
{"title":"اصول نگهداشت تجهیزات پزشکی","url":"/courses#equipment","type":"دوره تخصصی","desc":"مبانی مدیریت نگهداشت و فرایندهای خدمات تجهیزات پزشکی.","terms":"نگهداشت تجهیزات پزشکی شرکت ثالث"},
{"title":"تفسیر نوار قلب ECG","url":"/courses#workshops","type":"کارگاه آموزشی","desc":"مبانی آموزشی خواندن نوار قلب و الگوهای متداول.","terms":"تفسیر نوار قلب ECG الکتروکاردیوگرام"},
{"title":"تفسیر رادیوگرافی قفسه سینه","url":"/courses#workshops","type":"کارگاه آموزشی","desc":"اصول مشاهده و شناخت یافته‌های تصویربرداری قفسه سینه.","terms":"رادیوگرافی قفسه سینه عکس ریه تفسیر"},
{"title":"کارگاه مباحث تکمیلی آنکولوژی","url":"/courses#workshops","type":"کارگاه آموزشی","desc":"مرور موضوعات منتخب مراقبت و حمایت از بیماران مبتلا به سرطان.","terms":"کارگاه آنکولوژی سرطان"},
{"title":"وبینار تازه‌های دیالیز","url":"/courses#workshops","type":"وبینار","desc":"مرور دانش روز و موضوعات منتخب حوزه دیالیز.","terms":"وبینار دیالیز تازه های دیالیز"}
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