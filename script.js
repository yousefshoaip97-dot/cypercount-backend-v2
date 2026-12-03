/* ===== إعدادات إرسال الفورم ===== */
const API_URL = 'https://cypercount-backend.vercel.app/api/contact';
const REQUEST_TIMEOUT_MS = 15000;

const contactForm = document.getElementById('f');

if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const form = this;
    const btn = form.querySelector('button[type="submit"]');
    const d = new FormData(form);

    const name = String(d.get('name') || '').trim();
    const type = String(d.get('type') || '').trim();
    const msg = String(d.get('msg') || '').trim();
    const email = String(d.get('email') || '').trim() || 'visitor@cypercount.local';

    const payload = {
      name: name,
      email: email,
      message: 'النوع: ' + type + ' | التفاصيل: ' + msg,
      type: type,
      msg: msg,
      contact: String(d.get('contact') || '').trim(),
      website: String(d.get('website') || '')
    };

    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, REQUEST_TIMEOUT_MS);
    if (btn) btn.disabled = true;

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      let data = {};
      try { data = await res.json(); } catch (_) { data = {}; }

      if (res.ok) {
        alert(data.message || 'تم الإرسال');
        form.reset();
      } else {
        alert(data.error || data.message || 'حصل خطأ، حاول مرة أخرى.');
      }
    } catch (err) {
      alert('تعذر الاتصال بالسيرفر، حاول مرة أخرى.');
    } finally {
      clearTimeout(timer);
      if (btn) btn.disabled = false;
    }
  });
}

(function(){
  var home=document.getElementById('view-home'),eng=document.getElementById('view-engineers'),svc=document.getElementById('view-service'),link=document.querySelector('.eng-link'),hlink=document.querySelector('.home-link');
  var origTitle=document.title;
  var SV={
    custom:{d:['كتير من الشركات بتشتغل بإكسل وورق ورسايل واتساب متفرّقة، ومع الوقت ده بيضيّع وقت وبيسبب أخطاء. الحل المخصص معناه إننا نبني لك نظام واحد على قد شغلك، بيعمل اللي إنت محتاجه بالظبط ومن غير مميزات مش هتستخدمها.','بنبدأ بإننا نفهم طريقة شغلك الحالية: مين بيعمل إيه، وإيه اللي بياخد وقت، وإيه اللي نفسك يبقى أسهل. بعدها بنصمم النظام ونعرضه عليك قبل البرمجة، وبنبنيه على مراحل وإنت بتتابع التقدم.','وبعد التسليم، النظام بيفضل قابل للتطوير: لو شغلك كبر أو احتجت ميزة جديدة، بنضيفها عليه بدل ما تبدأ من الصفر.'],t:'حلول برمجية مخصصة',i:'نظام مبني على طريقة شغلك بالظبط، مش حل جاهز تتأقلم معاه.',l:['لوحات تحكم تتابع منها شغلك وأرقامك في مكان واحد','أنظمة حجز وإدارة للعملاء والمواعيد','ربط مع أنظمة وخدمات خارجية عن طريق API','بوابات دفع لاستلام المدفوعات أونلاين','نسلّمك النظام شغال ونفضل جنبك بعد التسليم'],f:'الشركات والأنشطة اللي شغلها محتاج نظام مخصوص ومفيش حل جاهز بيغطي احتياجها.'},
    teachers:{d:['كمدرس غالباً شغلك موزّع: فيديوهات على مكان، وحجز الحصص على واتساب، والامتحانات على حتة تانية، والمدفوعات بتتابعها بإيدك. المنصة بتجمع ده كله في موقع واحد باسمك وهويتك، فطلابك يدخلوا من مكان واحد وإنت تتابع كل حاجة من لوحة تحكم واحدة.','الطالب بيسجّل ويدخل على كورساته ويحجز حصصه ويحل الامتحانات أونلاين، وإنت بتشوف مين حضر ومين متابع ومين متأخر من غير ما تعمل ده يدوي.','وبنظبط المنصة على شكل شغلك: المواد والمراحل وطريقة الدفع، علشان تبقى منصة بتخدمك إنت مش قالب جاهز.'],t:'مواقع ومنصات للمدرسين',i:'منصة خاصة بيك كمدرس تنظّم شغلك كله في مكان واحد.',l:['رفع الكورسات والفيديوهات','حجز الحصص','امتحانات أونلاين','متابعة الطلاب والحضور','استلام المدفوعات'],f:'المدرسين اللي عاوزين منصة باسمهم بدل ما شغلهم يكون موزّع على كذا تطبيق.'},
    store:{d:['المتجر الإلكتروني بيخلي منتجاتك متاحة للعميل في أي وقت، من غير ما ترد على كل استفسار بإيدك. العميل بيشوف المنتجات ويختار ويطلب ويدفع، وإنت بتستلم الطلب جاهز.','من لوحة التحكم بتضيف المنتجات وتعدّل الأسعار وتتابع الطلبات وحالة كل طلب في مكان واحد، وبنربط الدفع الأونلاين علشان العملية تبقى سهلة للعميل.','بنسلّمك المتجر جاهز للبيع، ونفضل جنبك لو حبيت تزوّد منتجات أو تطوّر فيه بعد كده.'],t:'متاجر إلكترونية',i:'متجر جاهز للبيع أونلاين من أول يوم.',l:['إدارة المنتجات','متابعة الطلبات','الدفع أونلاين','نسلّمك المتجر جاهز للبيع'],f:'أي نشاط عاوز يبيع منتجاته أونلاين.'},
    seo:{d:['الموقع الحلو مش كفاية لو بيفتح ببطء أو مش بيظهر لما العميل يدوّر في جوجل. الناس بتسيب الموقع البطيء بسرعة، ومحركات البحث بتفضّل المواقع السريعة والمنظمة.','بنفحص موقعك ونشوف إيه اللي بيبطّئه، ونضبط الصور والملفات وطريقة تحميل الصفحات، ونرتّب هيكل الصفحات والعناوين والوصف علشان محركات البحث تفهم موقعك وتعرضه للناس المناسبة.','وبنتأكد إن الموقع بيفتح كويس وسريع على الموبايل، لأن كتير من الزوّار بيدخلوا منه.'],t:'تحسين محركات البحث والسرعة',i:'نضبط سرعة الموقع وهيكله علشان يظهر أحسن في جوجل.',l:['ضبط سرعة الموقع','تنظيم هيكل الموقع علشان محركات البحث تفهمه','فتح سريع على الموبايل'],f:'أصحاب المواقع اللي بتفتح بطيء أو مش بتظهر في نتائج البحث.'},
    support:{d:['تسليم الموقع مش آخر المطاف، لأن أي موقع بيحتاج متابعة: تحديثات لازم تتعمل، ومشاكل بتظهر فجأة، وبيانات لازم تتحمي. الصيانة والدعم معناها إن في حد مسؤول عن موقعك بعد التسليم وإنت مش لوحدك.','بنعمل تحديثات دورية ونسخ احتياطية علشان لو حصل أي مشكلة نقدر نرجّع الموقع زي ما كان، ولو ظهر عطل أو حاجة مش شغالة بنحلها.','وبتقدر تطلب تعديلات صغيرة على الموقع من وقت لتاني من غير ما تدوّر على حد جديد يفهم شغله.'],t:'صيانة ودعم',i:'علشان موقعك يفضل شغال بعد التسليم.',l:['تحديثات','نسخ احتياطي','حل المشاكل اللي تظهر بعد التسليم'],f:'أي موقع شغال ومحتاج حد يتابعه ويحميه من المشاكل.'}
  };
  function renderService(id){
    var d=SV[id];
    if(!d){svc.hidden=true;home.hidden=false;return;}
    document.getElementById('sv-title').textContent=d.t;
    document.getElementById('sv-intro').textContent=d.i;
    document.getElementById('sv-for').textContent=d.f;
    var dd=document.getElementById('sv-desc');dd.textContent='';
    (d.d||[]).forEach(function(x){var p=document.createElement('p');p.textContent=x;dd.appendChild(p);});
    var ul=document.getElementById('sv-list');ul.textContent='';
    d.l.forEach(function(x){var li=document.createElement('li');li.textContent=x;ul.appendChild(li);});
    document.getElementById('sv-cta').href='https://wa.me/201092425455?text='+encodeURIComponent('أهلاً، عاوز أعرف أكتر عن خدمة: '+d.t);
    document.title=d.t+' | Cypercount سايبر كونت';
  }
  function show(isE,target){
    var isS=!isE&&!!target&&target.indexOf('service-')===0;
    home.hidden=isE||isS;eng.hidden=!isE;svc.hidden=!isS;
    if(isE||isS)hlink.removeAttribute('aria-current');else hlink.setAttribute('aria-current','page');
    if(isE){link.setAttribute('aria-current','page');window.scrollTo(0,0);document.title='المهندسين المتاحين | Cypercount سايبر كونت';}
    else if(isS){link.removeAttribute('aria-current');window.scrollTo(0,0);renderService(target.slice(8));}
    else{link.removeAttribute('aria-current');document.title=origTitle;
      var el=target&&target!=='top'?document.getElementById(target):null;
      if(el)el.scrollIntoView();else window.scrollTo(0,0);}
  }
  function fromHash(){var h=''; try{h=location.hash}catch(e){} show(h==='#engineers',h.length>1?h.slice(1):'');}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]');
    if(!a)return;
    var h=a.getAttribute('href');
    if(h==='#')return;
    e.preventDefault();
    show(h==='#engineers',h.slice(1));
    try{history.replaceState(null,'',h)}catch(err){try{location.hash=h}catch(e2){}}
  });
  document.addEventListener('click',function(e){
    var c=e.target.closest&&e.target.closest('.svc[data-svc]');
    if(!c||e.target.closest('a'))return;
    var h='#service-'+c.getAttribute('data-svc');
    show(false,h.slice(1));
    try{history.replaceState(null,'',h)}catch(err){try{location.hash=h}catch(e2){}}
  });
  window.addEventListener('hashchange',fromHash);
  fromHash();
})();