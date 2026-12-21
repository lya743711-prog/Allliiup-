/* منطق التطبيق والبيانات التجريبية — عدّل هنا الأسماء والأسعار والأرقام والروابط. */
const ICON = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  grid: "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6",
  sliders: "M4 7h10 M18 7h2 M4 17h2 M10 17h10 M14 5v4 M6 15v4",
  wallet: "M3 7a2 2 0 0 1 2-2h13v4 M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z M16 14h2",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  eyeOff: "M3 3l18 18 M10.6 6.1A9.8 9.8 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.8 M6.6 6.7C3.9 8.5 2 12 2 12s4 7 10 7c1.6 0 3-.4 4.3-1 M9.9 9.9a3 3 0 0 0 4.2 4.2",
  copy: "M9 9h11v11H9z M5 15V5h10",
  check: "M5 12.5 10 17.5 19 7",
  user: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21a8 8 0 0 1 16 0",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5L15.5 9.5",
  medal: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z",
  gift: "M4 10h16v10H4z M3 7h18v3H3z M12 7v13 M12 7C9 7 8 3 10.5 3 12.5 3 12 7 12 7z M12 7c3 0 4-4 1.5-4C11.5 3 12 7 12 7z",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
  moon: "M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 21h4",
  flag: "M5 21V4 M5 5h12l-2 4 2 4H5",
  headset: "M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v5H4z M17 14h3v5h-3z",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 11v5 M12 8v.01",
  game: "M6 8h12a3 3 0 0 1 3 3v3a3 3 0 0 1-5 2l-1-1H9l-1 1a3 3 0 0 1-5-2v-3a3 3 0 0 1 3-3z M8 11v3 M6.5 12.5h3 M16 12h.01 M18 13h.01",
  coin: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M9 10h6 M9 14h6",
  bot: "M5 8h14v10H5z M12 4v4 M9 13h.01 M15 13h.01",
  send: "M21 3 10 14 M21 3l-7 18-4-7-7-4z",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  wifi: "M5 12a10 10 0 0 1 14 0 M8 15a6 6 0 0 1 8 0 M12 19h.01",
  bank: "M3 10l9-6 9 6 M5 10v8 M10 10v8 M14 10v8 M19 10v8 M3 21h18",
  bolt: "M13 3 5 13h6l-1 8 8-10h-6z",
  card: "M3 6h18v12H3z M3 10h18 M6 15h4"
};
const GRADS = [
  'linear-gradient(135deg,#3b82f6,#1d4ed8)','linear-gradient(135deg,#f59e0b,#b45309)','linear-gradient(135deg,#10b981,#047857)',
  'linear-gradient(135deg,#14b8a6,#0f766e)','linear-gradient(135deg,#6366f1,#4338ca)','linear-gradient(135deg,#ec4899,#be185d)',
  'linear-gradient(135deg,#06b6d4,#0e7490)','linear-gradient(135deg,#f97316,#c2410c)'
];
const SERVICES = [
  { id:'pubg', name:'شحن ببجي موبايل', cat:'games', d:ICON.game, g:0 },
  { id:'ff', name:'شحن فري فاير', cat:'games', d:ICON.bolt, g:7 },
  { id:'gpt', name:'اشتراكات ChatGPT', cat:'subs', d:ICON.bot, g:2 },
  { id:'usdt', name:'شحن USDT', cat:'crypto', d:ICON.coin, g:3 },
  { id:'star', name:'فواتير ستارلينك', cat:'subs', d:ICON.wifi, g:4 },
  { id:'sona', name:'شحن حساب سونابايي', cat:'crypto', d:ICON.wallet, g:4 },
  { id:'tgs', name:'شحن نجوم تيليجرام', cat:'subs', d:ICON.star, g:1 },
  { id:'tgp', name:'اشتراك تيليجرام المميز', cat:'subs', d:ICON.send, g:6 },
  { id:'ai', name:'اشتراك كلود AI', cat:'subs', d:ICON.bot, g:7 },
  { id:'king', name:'كينغ شوت', cat:'games', d:ICON.game, g:5 },
  { id:'jwk', name:'شحن توكنز جواكر', cat:'games', d:ICON.card, g:1 },
  { id:'ludo', name:'شحن يلا ليدو', cat:'games', d:ICON.game, g:2 }
];
const CATS = [ ['all','الكل'], ['games','ألعاب'], ['subs','اشتراكات'], ['crypto','رقمية'] ];
const PACKS = [ ['أساسية',500], ['قياسية',1500], ['متقدمة',3000], ['بريميوم',6000] ];
const GATEWAYS = [
  { name:'المحفظة البنكية', note:'تأكيد خلال دقائق', d:ICON.bank },
  { name:'الإيداع الفوري', note:'من حسابك مباشرة', d:ICON.bolt },
  { name:'بطاقة الدفع', note:'بطاقات محلية', d:ICON.card }
];
const METHODS = [
  { name:'بنك الخرطوم (بنكك)', d:ICON.bank, grad:'linear-gradient(135deg,#d62839,#8f1424)', vo:true },
  { name:'محفظة كاشي لايت', d:ICON.wallet, grad:'linear-gradient(135deg,#6d3fc9,#45228f)' },
  { name:'محفظة برافو', d:ICON.wallet, grad:'linear-gradient(135deg,#2a2550,#17142f)' }
];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const VDOCS = ['البطاقة القومية / الهوية الوطنية','جواز السفر'];
const ACCENTS = [ ['violet','بنفسجي','#9b30d9'], ['blue','أزرق','#2457e6'], ['teal','فيروزي','#0b7f70'], ['amber','برتقالي','#bf5400'] ];
const NOTIFS = [
  ['حالة الطلبات','عند الموافقة أو الرفض',ICON.receipt],
  ['الإيداعات','عند إضافة الرصيد',ICON.wallet],
  ['العروض والمكافآت','أخبار وعروض الإحالة',ICON.gift],
  ['تنبيهات الأمان','تسجيلات الدخول الجديدة',ICON.shield]
];
const pad = (n) => String(n).padStart(2,'0');
const stamp = (d) => d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes());

const JOBS = [
  ['wallet', 'وكيل شحن محفظة', 'يراجع طلبات الإيداع في المحفظة فقط'],
  ['support', 'موظف دعم فني', 'يردّ على رسائل الزبائن فقط'],
  ['orders', 'موظف طلبات', 'يُكمل طلبات الخدمات فقط']
];
const jobName = (j) => (JOBS.find((x) => x[0] === j) || ['', 'موظف'])[1];
const METHODS_DEFAULT = [
  { name:'بنك الخرطوم (بنكك)', d:ICON.bank, grad:'linear-gradient(135deg,#d62839,#8f1424)', vo:true, on:true, acc:'1000 2000 3000', owner:'حساب Alliiup التجريبي' },
  { name:'محفظة كاشي لايت', d:ICON.wallet, grad:'linear-gradient(135deg,#6d3fc9,#45228f)', vo:false, on:true, acc:'1000 2000 4000', owner:'حساب Alliiup التجريبي' },
  { name:'محفظة برافو', d:ICON.wallet, grad:'linear-gradient(135deg,#2a2550,#17142f)', vo:false, on:true, acc:'1000 2000 5000', owner:'حساب Alliiup التجريبي' }
];
const hashStr = (str) => { let h = 7; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; };
const mkUser = (o, n) => Object.assign({
  role:'customer', job:null, banned:false, date:stamp(new Date()), verified:false, vpending:false, balance:0, deposited:0, items:[], notifs:[], vinfo:null,
  wid:'ALU-' + (100200 + n * 37), ref:'ALLIIUP-' + hashStr(o.email).toString(36).toUpperCase().padStart(8, '7').slice(0, 8)
}, o);
const seedUsers = () => [
  mkUser({ email:'admin@alliiup.app', pass:'admin123', name:'المدير', role:'admin', date:'2026-12-01 09:00' }, 0),
  mkUser({ email:'demo@alliiup.app', pass:'123456', name:'عميل تجريبي', date:'2026-12-08 10:00', balance:12500,
    items:[
      { id:1, title:'تغذية المحفظة', ref:'DEP-20261210-A81F03C2', date:'2026-12-10 12:27', amount:5000, st:'ok', kind:'dep' },
      { id:2, title:'شحن فري فاير', ref:'ORD-20261211-5D90B7E1', date:'2026-12-11 19:05', amount:1500, st:'ok', kind:'ord' }
    ],
    notifs:[{ id:'n1', text:'أهلاً بك في Alliiup! ابدأ بتغذية محفظتك.', date:'2026-12-08 10:00', read:false }] }, 1),
  mkUser({ email:'ahmed@example.com', pass:'123456', name:'أحمد محمد', date:'2026-12-12 14:20', balance:20000 }, 2),
  mkUser({ email:'sara@example.com', pass:'123456', name:'سارة علي', date:'2026-12-13 16:45', balance:3000 }, 3),
  mkUser({ email:'mohamed@example.com', pass:'123456', name:'محمد كمال', date:'2026-12-14 08:10', balance:4000, vpending:true }, 4)
];
const seedReqs = () => [
  { id:'r1', type:'dep', email:'ahmed@example.com', user:'أحمد محمد', line:'محفظة برافو', amount:150000, net:147750, ref:'DEP-20261217-1A2B3C4D', txn:'BRV-88231907', img:null, date:'2026-12-17 18:12', status:'pending' },
  { id:'r2', type:'dep', email:'sara@example.com', user:'سارة علي', line:'محفظة كاشي لايت', amount:40000, net:39400, ref:'DEP-20261217-9F8E7D6C', txn:'CSH-5521048', img:null, date:'2026-12-17 20:40', status:'pending' },
  { id:'r3', type:'ver', email:'mohamed@example.com', user:'محمد كمال', line:'جواز السفر', amount:5000, net:0, ref:'VER-20261216-77AA11BB', date:'2026-12-16 11:05', status:'pending',
    vinfo:{ doc:'جواز السفر', name:'محمد كمال أحمد', no:'P0123456', dob:'1990-05-20', p1:null, p2:null, face:null } },
  { id:'r4', type:'ord', email:'ahmed@example.com', user:'أحمد محمد', line:'شحن ببجي موبايل · قياسية', amount:1500, net:0, ref:'ORD-20261218-4C3B2A1D', target:'5123456789', date:'2026-12-18 09:30', status:'pending' }
];
const seedTickets = () => [
  { id:'t1', email:'sara@example.com', user:'سارة علي', subject:'رصيد ببجي', date:'2026-12-17 21:02', status:'open',
    msgs:[{ from:'user', name:'سارة علي', text:'لم يصلني رصيد شحن ببجي حتى الآن، أرجو المراجعة.', date:'2026-12-17 21:02' }] },
  { id:'t2', email:'ahmed@example.com', user:'أحمد محمد', subject:'حد الإيداع', date:'2026-12-15 09:30', status:'closed',
    msgs:[{ from:'user', name:'أحمد محمد', text:'كيف أرفع حد الإيداع؟', date:'2026-12-15 09:30' }, { from:'staff', name:'الدعم', text:'وثّق حسابك من الإعدادات لرفع الحدود.', date:'2026-12-15 10:05' }] }
];
const STORE_KEY = 'alliiup_data_v2', SAVED_KEY = 'alliiup_saved';
const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const lsDel = (k) => { try { localStorage.removeItem(k); } catch (e) {} };
/* إرسال كود الاستعادة بالبريد. بدون إعداد في config.js يعمل الوضع التجريبي (يعرض الكود على الشاشة). */
function sendResetMail(to, name, code) {
  const c = window.ALLIIUP_EMAIL || {};
  if (!c.serviceId || !c.templateId || !c.publicKey) return Promise.resolve({ demo:true });
  return fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method:'POST', headers:{ 'Content-Type':'application/json' },
    body: JSON.stringify({ service_id:c.serviceId, template_id:c.templateId, user_id:c.publicKey,
      template_params:{ to_email:to, user_name:name, code:code, app_name:'Alliiup' } })
  }).then((r) => ({ ok:r.ok })).catch(() => ({ ok:false }));
}
const genCode = () => { try { const a = new Uint32Array(1); crypto.getRandomValues(a); return String(100000 + (a[0] % 900000)); } catch (e) { return String(100000 + Math.floor(Math.random() * 900000)); } };
const genPass = () => { const ch = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789'; let o = ''; for (let i = 0; i < 9; i++) o += ch[Math.floor(Math.random() * ch.length)]; return o; };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GUEST = { email:'', name:'ضيف', role:'customer', job:null, balance:0, deposited:0, items:[], notifs:[], verified:false, vpending:false, vinfo:null, wid:'', ref:'' };

class Component extends DCLogic {
  constructor(...args) {
    super(...args);
    this.timers = [];
    this.uid = '';
    const saved = lsGet(STORE_KEY) || {};
    const rem = lsGet(SAVED_KEY);
    this.state = {
      screen:'login', tab:'home', sub:null, sheet:null, acc:'violet', cur:null,
      users: saved.users || seedUsers(), reqs: saved.reqs || seedReqs(), tickets: saved.tickets || seedTickets(),
      svcs: saved.svcs || SERVICES.map((x) => Object.assign({ active:true, needVerify: x.id === 'usdt' || x.id === 'sona', packs: PACKS.map((p) => p.slice()) }, x)),
      mcfg: saved.mcfg || METHODS_DEFAULT.map((m) => Object.assign({}, m)),
      /* login */
      authMode:'login', fName:'', fEmail:'', fPass:'', fPass2:'', remember: !!rem, authShake:false, fgStep:1, fgCode:'', fgNew:'', fgNew2:'', fgBusy:false, demoMail:null, pEmPass:'', acctOpen:null, aeEmail:'', aePass:'',
      showPw:false, logging:false,
      /* customer */
      hideBal:false, unreadAtOpen:[], viewImg:null,
      cat:'all', sQuery:'', svcId:'pubg', pack:1, svcLoading:false, svcShake:false, uidText:'',
      hQuery:'', open:null, delShake:false, last:null, copied:0,
      notif:[true,true,false,true], twofa:false, applock:true, toast:'', toastOn:false,
      dstep:0, dm:0, dAmt:0, dAmtInput:'', dLim:false, dInst:false, dTxn:'', dProofImg:null, dAgree:false, depLoading:false, ctaShake:false,
      vstep:0, vdoc:-1, vName:'', vNo:'', vDob:'', pdY:2000, pdM:1, pdD:1, vP1:null, vP2:null, vFace:null, vLoading:false,
      supText:'', supSel:null, drafts:{},
      /* admin / staff */
      atab:'req', rtab:'dep', sfilter:'all', newProd:'', ncat:'games', aEdit:null, tOpen:null,
      pEmail:'', pOld:'', pNew:'', pNew2:'', pMsg:'', confirmReset:false
    };
    const ru = rem && this.state.users.find((x) => x.email === rem.email);
    if (ru && !ru.banned) this.later(() => this.enter(ru), 60);
  }
  componentWillUnmount() { this.timers.forEach(clearTimeout); }
  later(fn, ms) { this.timers.push(setTimeout(fn, ms)); }
  setState(p) {
    super.setState(p);
    if (p && (p.users || p.reqs || p.tickets || p.svcs || p.mcfg)) {
      clearTimeout(this.saveT);
      this.saveT = setTimeout(() => lsSet(STORE_KEY, { users:this.state.users, reqs:this.state.reqs, tickets:this.state.tickets, svcs:this.state.svcs, mcfg:this.state.mcfg }), 250);
    }
  }
  fmt(n) { return Number(n).toLocaleString('en-US'); }
  toggleLang() {
    const en = window.__getLang() === 'en';
    window.__setLang(en ? 'ar' : 'en');
    this.setState({ lang: en ? 'ar' : 'en' });
    this.say(en ? 'تم التبديل إلى العربية' : 'تم التبديل إلى الإنجليزية');
  }
  say(msg) {
    this.setState({ toast: msg, toastOn: true });
    clearTimeout(this.toastT);
    this.toastT = setTimeout(() => this.setState({ toastOn:false }), 2600);
  }
  tryCopy(text) { try { navigator.clipboard && navigator.clipboard.writeText(text); } catch (e) {} }
  flash(key) { this.setState({ copied:key }); this.later(() => this.setState({ copied:0 }), 1800); }
  cu() { const s = this.state, u = s.users.find((x) => x.email === s.cur) || GUEST; return u.role === 'admin' && !u.verified ? Object.assign({}, u, { verified:true }) : u; }
  patchUser(email, fn) { this.setState({ users: this.state.users.map((u) => u.email === email ? Object.assign({}, u, typeof fn === 'function' ? fn(u) : fn) : u) }); }
  notify(email, text) {
    const n = { id:'n' + Date.now() + Math.random().toString(16).slice(2, 6), text, date:stamp(new Date()), read:false };
    this.patchUser(email, (u) => ({ notifs:[n].concat(u.notifs || []) }));
  }
  perm(u) {
    if (u.role === 'admin') return { dep:true, ver:true, ord:true, sup:true, prod:true, team:true, cfg:true };
    return { dep:u.job === 'wallet', ver:false, ord:u.job === 'orders', sup:u.job === 'support', prod:false, team:false, cfg:false };
  }
  firstTab(u) { const p = this.perm(u); return (p.dep || p.ver || p.ord) ? 'req' : (p.sup ? 'sup' : 'set'); }
  firstChip(u) { const p = this.perm(u); return p.dep ? 'dep' : (p.ver ? 'ver' : 'ord'); }
  svc(id) { return this.state.svcs.find((s) => s.id === id) || this.state.svcs[0] || SERVICES[0]; }
  openSvc(id) {
    const x = this.svc(id);
    if (x.needVerify && !this.cu().verified) {
      this.say('هذه الخدمة تتطلب توثيق الحساب أولاً');
      this.setState({ sub:'verify', vstep:0 });
      return;
    }
    this.uid = ''; this.setState({ svcId:id, pack:1, svcLoading:false, sheet:'svc', uidText:'' });
  }
  readImg(file, cb) {
    if (!file) return;
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, 900 / Math.max(img.width, img.height));
        const w = Math.round(img.width * k), h = Math.round(img.height * k);
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        cb(c.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = () => this.say('تعذّر قراءة الصورة، جرّب صورة أخرى');
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  onFile(setter) {
    return (e) => {
      const f = e.target.files && e.target.files[0];
      this.readImg(f, (url) => { setter(url); this.say('تم التقاط الصورة'); });
      try { e.target.value = ''; } catch (x) {}
    };
  }
  authFail(msg) { this.setState({ authShake:true }); this.later(() => this.setState({ authShake:false }), 500); this.say(msg); }
  doLogin() {
    const s = this.state;
    if (s.logging) return;
    const email = s.fEmail.trim().toLowerCase();
    if (!EMAIL_RE.test(email)) return this.authFail('اكتب بريداً إلكترونياً صحيحاً');
    if (!s.fPass) return this.authFail('اكتب كلمة المرور');
    this.setState({ logging:true });
    this.later(() => {
      const st = this.state;
      const u = st.users.find((x) => x.email === email);
      if (!u) { this.setState({ logging:false }); return this.authFail('البريد أو كلمة المرور غير صحيحة'); }
      if (u.pass !== st.fPass) { this.setState({ logging:false }); return this.authFail('البريد أو كلمة المرور غير صحيحة'); }
      if (u.banned) { this.setState({ logging:false }); return this.authFail('تم حظر هذا الحساب. تواصل مع الدعم الفني.'); }
      if (st.remember) lsSet(SAVED_KEY, { email }); else lsDel(SAVED_KEY);
      this.enter(u);
    }, 900);
  }
  enter(u) {
    const staff = u.role === 'admin' || u.role === 'staff';
    this.uid = '';
    this.setState({ logging:false, cur:u.email, screen: staff ? 'admin' : 'main', tab:'home', sub:null, sheet:null,
      atab: this.firstTab(u), rtab: this.firstChip(u), pEmail:u.email, pOld:'', pNew:'', pNew2:'', pEmPass:'', acctOpen:null, pMsg:'', confirmReset:false, dstep:0 });
  }
  doSignup() {
    const s = this.state;
    if (s.logging) return;
    const name = s.fName.trim(), email = s.fEmail.trim().toLowerCase();
    if (name.length < 2) return this.authFail('اكتب اسمك الكامل');
    if (!EMAIL_RE.test(email)) return this.authFail('اكتب بريداً إلكترونياً صحيحاً');
    if (s.fPass.length < 6) return this.authFail('كلمة المرور يجب ألا تقل عن 6 أحرف');
    if (s.fPass !== s.fPass2) return this.authFail('كلمتا المرور غير متطابقتين');
    if (s.users.some((x) => x.email === email)) return this.authFail('هذا البريد مسجّل من قبل، سجّل الدخول');
    this.setState({ logging:true });
    this.later(() => {
      const st = this.state;
      const u = mkUser({ email, pass:st.fPass, name, notifs:[{ id:'n' + Date.now(), text:'أهلاً بك في Alliiup! ابدأ بتغذية محفظتك ثم وثّق حسابك لفتح كل الخدمات.', date:stamp(new Date()), read:false }] }, st.users.length);
      this.setState({ users: st.users.concat([u]) });
      if (st.remember) lsSet(SAVED_KEY, { email }); else lsDel(SAVED_KEY);
      this.enter(u);
      this.say('تم إنشاء حسابك بنجاح');
    }, 1000);
  }
  logout() {
    lsDel(SAVED_KEY);
    this.uid = '';
    this.setState({ screen:'login', cur:null, sub:null, sheet:null, tab:'home', authMode:'login', fPass:'', fEmail:'', remember:false, fPass2:'', fName:'', showPw:false });
  }

  /* ---------- deposits / verification / orders (customer side) ---------- */
  submitDeposit() {
    const s = this.state;
    if (s.depLoading) return;
    this.setState({ depLoading:true });
    this.later(() => {
      const st = this.state, u = this.cu(), m = st.mcfg[st.dm];
      const now = new Date();
      const fee = Math.round(st.dAmt * 0.015), net = st.dAmt - fee;
      const ref = 'DEP-' + now.getFullYear() + pad(now.getMonth()+1) + pad(now.getDate()) + '-' + Math.random().toString(16).slice(2,10).toUpperCase();
      const last = { amt:st.dAmt, fee, net, ref, txn:st.dTxn.trim(), d0:stamp(now), d1:stamp(new Date(now.getTime() + 3*60000)), gw:m.name };
      const req = { id:'q' + Date.now(), type:'dep', email:u.email, user:u.name, line:m.name, amount:st.dAmt, net, ref, txn:last.txn, img:st.dProofImg, date:last.d0, status:'pending' };
      this.patchUser(u.email, (x) => ({ items:[{ id:Date.now(), title:'إيداع في المحفظة', ref, date:last.d0, amount:net, st:'rev', kind:'dep' }].concat(x.items) }));
      this.setState({ depLoading:false, sub:'success', last, dstep:0, dAmt:0, dAmtInput:'', dTxn:'', dProofImg:null, dAgree:false, reqs:[req].concat(st.reqs) });
    }, 1200);
  }
  submitVerify(fail) {
    const s = this.state, u = this.cu();
    if (s.vLoading) return;
    if (u.balance < 5000) { fail('الرصيد غير كافٍ لرسوم التوثيق، اشحن محفظتك أولاً'); return; }
    this.setState({ vLoading:true });
    this.later(() => {
      const st = this.state, now = new Date();
      const ref = 'VER-' + now.getFullYear() + pad(now.getMonth()+1) + pad(now.getDate()) + '-' + Math.random().toString(16).slice(2,10).toUpperCase();
      const vinfo = { doc:VDOCS[Math.max(0, st.vdoc)], name:st.vName.trim(), no:st.vNo.trim(), dob:st.vDob, p1:st.vP1, p2:st.vdoc === 1 ? null : st.vP2, face:st.vFace };
      const nz = (v) => String(v || '').replace(/[\s-]/g, '').toLowerCase();
      const dup = [];
      st.users.forEach((x) => { if (x.email !== u.email && x.vinfo && nz(x.vinfo.no) === nz(vinfo.no) && dup.indexOf(x.email) < 0) dup.push(x.email); });
      st.reqs.forEach((x) => { if (x.type === 'ver' && x.email !== u.email && x.status !== 'no' && x.vinfo && nz(x.vinfo.no) === nz(vinfo.no) && dup.indexOf(x.email) < 0) dup.push(x.email); });
      const req = { id:'q' + Date.now(), type:'ver', email:u.email, user:u.name, line:vinfo.doc, amount:5000, net:0, ref, date:stamp(now), status:'pending', vinfo, dupOf:dup };
      this.patchUser(u.email, (x) => ({ vpending:true, vinfo, balance:x.balance - 5000, items:[{ id:Date.now(), title:'رسوم توثيق الحساب', ref, date:stamp(now), amount:5000, st:'rev', kind:'ord' }].concat(x.items) }));
      this.setState({ vLoading:false, vstep:6, reqs:[req].concat(st.reqs), vP1:null, vP2:null, vFace:null, vName:'', vNo:'', vDob:'' });
    }, 1400);
  }
  confirmService() {
    const s = this.state, u = this.cu();
    if (s.svcLoading) return;
    const sv = this.svc(s.svcId), pk = sv.packs[Math.min(s.pack, sv.packs.length - 1)], price = pk[1];
    const fail = (m) => { this.setState({ svcShake:true }); this.later(() => this.setState({ svcShake:false }), 500); this.say(m); };
    if (sv.needVerify && !u.verified) { fail('هذه الخدمة تتطلب توثيق الحساب'); return; }
    if (!s.uidText.trim()) { fail('أدخل معرّف الحساب أولاً'); return; }
    if (price > u.balance) { fail('الرصيد غير كافٍ، اشحن محفظتك أولاً'); return; }
    this.setState({ svcLoading:true });
    this.later(() => {
      const st = this.state, now = new Date();
      const ref = 'ORD-' + now.getFullYear() + pad(now.getMonth()+1) + pad(now.getDate()) + '-' + Math.random().toString(16).slice(2,10).toUpperCase();
      const req = { id:'q' + Date.now(), type:'ord', email:u.email, user:u.name, line:sv.name + ' · ' + pk[0], amount:price, net:0, ref, target:st.uidText.trim(), date:stamp(now), status:'pending' };
      this.patchUser(u.email, (x) => ({ balance:x.balance - price, items:[{ id:Date.now(), title:sv.name, ref, date:stamp(now), amount:price, st:'rev', kind:'ord' }].concat(x.items) }));
      this.setState({ svcLoading:false, sheet:null, reqs:[req].concat(st.reqs) });
      this.say('تم إرسال طلبك وهو قيد التنفيذ');
    }, 1200);
  }

  /* ---------- admin / staff ---------- */
  decide(id, ok) {
    const st = this.state, me = this.cu(), r = st.reqs.find((x) => x.id === id);
    if (!r || r.status !== 'pending') return;
    if (!this.perm(me)[r.type]) { this.say('ليست لديك صلاحية لهذا الطلب'); return; }
    this.setState({ reqs: st.reqs.map((x) => x.id === id ? Object.assign({}, x, { status: ok ? 'ok' : 'no', by:me.name, decided:stamp(new Date()) }) : x) });
    const setItem = (u) => u.items.map((x) => x.ref === r.ref ? Object.assign({}, x, { st: ok ? 'ok' : 'rej' }) : x);
    if (r.type === 'dep') {
      this.patchUser(r.email, (u) => Object.assign({ items:setItem(u) }, ok ? { balance:u.balance + r.net, deposited:u.deposited + r.amount } : {}));
      this.notify(r.email, ok ? 'تمت الموافقة على إيداعك وأُضيف ' + this.fmt(r.net) + ' ج.س إلى محفظتك.' : 'تم رفض طلب الإيداع (' + r.ref + '). تواصل مع الدعم إن كان هناك خطأ.');
    } else if (r.type === 'ver') {
      this.patchUser(r.email, (u) => Object.assign({ items:setItem(u), vpending:false }, ok ? { verified:true } : { balance:u.balance + 5000 }));
      this.notify(r.email, ok ? 'تم توثيق حسابك! فُتحت لك جميع الخدمات وطرق الإيداع.' : 'تم رفض طلب التوثيق وأُعيدت الرسوم 5,000 ج.س إلى محفظتك.');
    } else {
      this.patchUser(r.email, (u) => Object.assign({ items:setItem(u) }, ok ? {} : { balance:u.balance + r.amount }));
      this.notify(r.email, ok ? 'تم تنفيذ طلبك: ' + r.line + '.' : 'تعذّر تنفيذ طلبك (' + r.line + ') وأُعيد المبلغ إلى محفظتك.');
    }
    this.say(ok ? 'تمت الموافقة على الطلب' : 'تم رفض الطلب');
  }
  upd(id, fn) { this.setState({ svcs: this.state.svcs.map((x) => x.id === id ? fn(x) : x) }); }
  setPrice(id, j, v, typing) {
    const val = typing ? Math.min(9999999, Math.max(0, v)) : Math.min(9999999, Math.max(100, v));
    this.upd(id, (x) => Object.assign({}, x, { packs: x.packs.map((k, i) => i === j ? [k[0], val] : k) }));
    if (!typing) this.say('تم تعديل السعر إلى ' + this.fmt(val) + ' ج.س');
  }
  updM(i, patch) { this.setState({ mcfg: this.state.mcfg.map((m, k) => k === i ? Object.assign({}, m, patch) : m) }); }
  setJob(email, job) {
    this.patchUser(email, { role:'staff', job });
    this.notify(email, 'تم تعيينك: ' + jobName(job) + '. سجّل الخروج ثم الدخول لتفتح لوحة العمل.');
    this.say('تم التعيين: ' + jobName(job));
  }
  fire(email) { this.patchUser(email, { role:'customer', job:null }); this.notify(email, 'تم إنهاء تعيينك كموظف، عاد حسابك حساب عميل.'); this.say('تمت إزالة الصلاحيات'); }
  addMsg(id, from, text, status) {
    const me = this.cu();
    this.setState({ tickets: this.state.tickets.map((t) => t.id === id ? Object.assign({}, t, { status, msgs:t.msgs.concat([{ from, name: from === 'staff' ? me.name : t.user, text, date:stamp(new Date()) }]) }) : t) });
  }
  /* ---------- نسيت كلمة المرور (كود على البريد) ---------- */
  startForgot() { this.reset = null; this.setState({ authMode:'forgot', fgStep:1, fgCode:'', fgNew:'', fgNew2:'', demoMail:null, fgBusy:false }); }
  sendResetCode() {
    const s = this.state, email = s.fEmail.trim().toLowerCase();
    if (s.fgBusy) return;
    if (!EMAIL_RE.test(email)) return this.authFail('اكتب بريداً إلكترونياً صحيحاً');
    if (this.resetAt && Date.now() - this.resetAt < 30000) return this.authFail('انتظر 30 ثانية قبل طلب كود جديد');
    this.resetAt = Date.now();
    this.setState({ fgBusy:true, demoMail:null });
    const u = s.users.find((x) => x.email === email);
    const next = (extra) => this.setState(Object.assign({ fgBusy:false, fgStep:2, fgCode:'', fgNew:'', fgNew2:'' }, extra || {}));
    if (!u) { this.reset = null; return this.later(() => { next(); this.say('تحقق من بريدك الإلكتروني'); }, 800); }
    const code = genCode();
    this.reset = { email, code, exp: Date.now() + 10 * 60 * 1000, tries: 0 };
    sendResetMail(email, u.name, code).then((r) => {
      if (r.demo) { next({ demoMail:{ to:email, code } }); this.say('تحقق من بريدك الإلكتروني'); }
      else if (r.ok) { next(); this.say('تحقق من بريدك الإلكتروني'); }
      else { this.reset = null; this.resetAt = 0; this.setState({ fgBusy:false }); this.authFail('تعذّر إرسال البريد، حاول لاحقاً'); }
    });
  }
  doReset() {
    const s = this.state, email = s.fEmail.trim().toLowerCase(), r = this.reset;
    if (!r || r.email !== email) return this.authFail('اطلب كوداً أولاً');
    if (!/^\d{6}$/.test(s.fgCode.trim())) return this.authFail('اكتب الكود المكوّن من 6 أرقام');
    if (Date.now() > r.exp || r.tries >= 5) { this.reset = null; return this.authFail('انتهت صلاحية الكود أو المحاولات، اطلب كوداً جديداً'); }
    if (s.fgCode.trim() !== r.code) { r.tries++; return this.authFail('الكود غير صحيح'); }
    if (s.fgNew.length < 6) return this.authFail('كلمة المرور يجب ألا تقل عن 6 أحرف');
    if (s.fgNew !== s.fgNew2) return this.authFail('كلمتا المرور غير متطابقتين');
    this.reset = null;
    this.patchUser(email, (u) => ({ pass:s.fgNew, notifs:[{ id:'n' + Date.now(), text:'تم تغيير كلمة مرور حسابك بعد استعادتها بالكود.', date:stamp(new Date()), read:false }].concat(u.notifs || []) }));
    this.setState({ authMode:'login', fPass:'', fgStep:1, fgCode:'', fgNew:'', fgNew2:'', demoMail:null });
    this.say('تم تغيير كلمة المرور، سجّل الدخول بكلمتك الجديدة');
  }
  /* ---------- تعديل الحساب بواسطة المدير ---------- */
  adminSetEmail(old) {
    const s = this.state, nw = s.aeEmail.trim().toLowerCase();
    if (this.cu().role !== 'admin') return this.say('تغيير الحساب للمدير فقط');
    if (!EMAIL_RE.test(nw)) return this.say('اكتب بريداً صحيحاً');
    if (nw === old) return this.say('هذا هو بريده الحالي');
    if (s.users.some((x) => x.email === nw)) return this.say('هذا البريد مستخدم لحساب آخر');
    this.setState({
      users: s.users.map((x) => x.email === old ? Object.assign({}, x, { email:nw, notifs:[{ id:'n' + Date.now(), text:'غيّرت الإدارة بريد حسابك إلى ' + nw, date:stamp(new Date()), read:false }].concat(x.notifs || []) }) : x),
      reqs: s.reqs.map((x) => x.email === old ? Object.assign({}, x, { email:nw }) : x),
      tickets: s.tickets.map((x) => x.email === old ? Object.assign({}, x, { email:nw }) : x),
      acctOpen:nw, aeEmail:nw
    });
    const rem = lsGet(SAVED_KEY); if (rem && rem.email === old) lsSet(SAVED_KEY, { email:nw });
    this.say('تم تغيير بريد الحساب');
  }
  adminSetPass(email) {
    const s = this.state;
    if (this.cu().role !== 'admin') return this.say('تغيير الحساب للمدير فقط');
    if (s.aePass.length < 6) return this.say('كلمة المرور يجب ألا تقل عن 6 أحرف');
    this.patchUser(email, (u) => ({ pass:s.aePass, notifs:[{ id:'n' + Date.now(), text:'غيّرت الإدارة كلمة مرور حسابك. إن لم تطلب ذلك تواصل مع الدعم.', date:stamp(new Date()), read:false }].concat(u.notifs || []) }));
    this.setState({ aePass:'' });
    this.say('تم تغيير كلمة مرور الحساب');
  }
  saveEmail() {
    const s = this.state, me = this.cu(), nw = s.pEmail.trim().toLowerCase();
    if (!EMAIL_RE.test(nw)) return this.setState({ pMsg:'اكتب بريداً صحيحاً' });
    if (s.pEmPass !== me.pass) return this.setState({ pMsg:'كلمة المرور الحالية غير صحيحة' });
    if (nw === me.email) return this.setState({ pMsg:'هذا هو بريدك الحالي' });
    if (s.users.some((x) => x.email === nw)) return this.setState({ pMsg:'هذا البريد مستخدم لحساب آخر' });
    const old = me.email;
    this.setState({
      users: s.users.map((x) => x.email === old ? Object.assign({}, x, { email:nw }) : x),
      reqs: s.reqs.map((x) => x.email === old ? Object.assign({}, x, { email:nw }) : x),
      tickets: s.tickets.map((x) => x.email === old ? Object.assign({}, x, { email:nw }) : x),
      cur:nw, pEmPass:'', pMsg:'تم تغيير البريد إلى ' + nw
    });
    const rem = lsGet(SAVED_KEY); if (rem && rem.email === old) lsSet(SAVED_KEY, { email:nw });
    this.say('تم تغيير البريد الإلكتروني');
  }
  savePass() {
    const s = this.state, me = this.cu();
    if (s.pOld !== me.pass) return this.setState({ pMsg:'كلمة المرور الحالية غير صحيحة' });
    if (s.pNew.length < 6) return this.setState({ pMsg:'كلمة المرور الجديدة يجب ألا تقل عن 6 أحرف' });
    if (s.pNew !== s.pNew2) return this.setState({ pMsg:'كلمتا المرور الجديدتان غير متطابقتين' });
    this.patchUser(me.email, { pass:s.pNew });
    const rem = lsGet(SAVED_KEY); if (rem && rem.email === me.email) lsSet(SAVED_KEY, { email:me.email });
    this.setState({ pOld:'', pNew:'', pNew2:'', pMsg:'تم تغيير كلمة المرور' });
    this.say('تم تغيير كلمة المرور');
  }
  resetAll() {
    if (!this.state.confirmReset) { this.setState({ confirmReset:true }); this.say('اضغط مرة أخرى للتأكيد، سيُمسح كل شيء'); return; }
    lsDel(STORE_KEY); lsDel(SAVED_KEY);
    this.setState({ users:seedUsers(), reqs:seedReqs(), tickets:seedTickets(), mcfg:METHODS_DEFAULT.map((m) => Object.assign({}, m)),
      svcs:SERVICES.map((x) => Object.assign({ active:true, needVerify: x.id === 'usdt' || x.id === 'sona', packs: PACKS.map((p) => p.slice()) }, x)),
      screen:'login', cur:null, confirmReset:false, fEmail:'', fPass:'', remember:false });
    this.say('أُعيدت البيانات التجريبية');
  }

  /* ---------- حظر الحسابات (للمدير فقط) ---------- */
  banAccount(email, ban) {
    const me = this.cu();
    if (me.role !== 'admin') { this.say('الحظر للمدير فقط'); return; }
    const t = this.state.users.find((x) => x.email === email);
    if (!t || t.role === 'admin' || t.email === me.email) { this.say('لا يمكن حظر هذا الحساب'); return; }
    this.patchUser(email, { banned: !!ban });
    this.setState({ banAsk:null });
    this.say(ban ? 'تم حظر الحساب ولن يستطيع تسجيل الدخول' : 'تم رفع الحظر عن الحساب');
  }
  askBan(email) {
    const t = this.state.users.find((x) => x.email === email);
    if (t && t.banned) return this.banAccount(email, false);
    if (this.state.banAsk === email) return this.banAccount(email, true);
    this.setState({ banAsk:email });
    this.later(() => { if (this.state.banAsk === email) this.setState({ banAsk:null }); }, 4000);
  }

  /* ---------- اختيار تاريخ الميلاد ---------- */
  dobStr(y, m, d) { return y + '-' + pad(m) + '-' + pad(d); }
  dobText(str) { const a = String(str).split('-'); if (a.length !== 3) return str; return Number(a[2]) + ' ' + MONTHS[Number(a[1]) - 1] + ' ' + a[0]; }
  age(str) { const a = str.split('-').map(Number), n = new Date(); let g = n.getFullYear() - a[0]; if (n.getMonth() + 1 < a[1] || (n.getMonth() + 1 === a[1] && n.getDate() < a[2])) g--; return g; }
  openDob() {
    const a = (this.state.vDob || '2000-01-01').split('-').map(Number);
    this.setState({ pdY:a[0], pdM:a[1], pdD:a[2], sheet:'dob' });
    this.later(() => { document.querySelectorAll('.wcol').forEach((col) => { const el = col.querySelector('.wi.on'); if (el) col.scrollTop = el.offsetTop - col.clientHeight / 2 + el.clientHeight / 2; }); }, 120);
  }
  pickDob(k, v) {
    const s = this.state, p = { pdY:s.pdY, pdM:s.pdM, pdD:s.pdD };
    p[k] = v;
    const max = new Date(p.pdY, p.pdM, 0).getDate();
    if (p.pdD > max) p.pdD = max;
    this.setState(p);
  }
  dobCols() {
    const s = this.state, now = new Date().getFullYear();
    const max = new Date(s.pdY, s.pdM, 0).getDate();
    const years = [], days = [];
    for (let y = now - 16; y >= now - 90; y--) years.push(y);
    for (let d = 1; d <= max; d++) days.push(d);
    const mk = (title, list, key, cur, fmt) => ({ title, items: list.map((v) => ({ txt: fmt ? fmt(v) : String(v), cls: v === cur ? 'wi on' : 'wi', tap: () => this.pickDob(key, v) })) });
    return [mk('اليوم', days, 'pdD', s.pdD), mk('الشهر', [1,2,3,4,5,6,7,8,9,10,11,12], 'pdM', s.pdM, (m) => MONTHS[m - 1]), mk('السنة', years, 'pdY', s.pdY)];
  }
  confirmDob() {
    const s = this.state, str = this.dobStr(s.pdY, s.pdM, s.pdD);
    if (this.age(str) < 18) { this.say('يجب ألا يقل العمر عن 18 سنة'); return; }
    this.setState({ vDob:str, sheet:null });
  }

  renderVals() {
    const s = this.state;
    const u = this.cu();
    const P = this.perm(u);
    const sv = this.svc(s.svcId);
    const h = new Date().getHours();
    const name = u.name || 'ضيف';
    const unread = (u.notifs || []).filter((n) => !n.read).length;
    const mkSvc = (x, i) => ({ name:x.name, d:x.d, grad:GRADS[x.g % GRADS.length], delay:i*55, locked: !!x.needVerify && !u.verified, open:() => this.openSvc(x.id) });
    const q = s.sQuery.trim();
    const activeSvcs = s.svcs.filter((x) => x.active);
    const svcList = activeSvcs.filter((x) => (s.cat === 'all' || x.cat === s.cat) && (!q || x.name.indexOf(q) > -1)).map(mkSvc);
    const hq = s.hQuery.trim();
    const hist = u.items.filter((x) => !hq || (x.title + x.ref + x.amount + x.date).indexOf(hq) > -1).map((x, i) => {
      const ok = x.st === 'ok', isOpen = s.open === x.id;
      return {
        title:x.title, ref:x.ref, date:x.date, d:x.kind === 'dep' ? ICON.wallet : ICON.game,
        amountText:this.fmt(x.amount) + '.00', delay:i*70,
        chipText: ok ? 'تمت الموافقة' : (x.st === 'rej' ? 'مرفوض' : 'قيد المراجعة'),
        chipBg: ok ? '#1f3a2a' : (x.st === 'rej' ? '#3a1c20' : '#3b2f14'), chipFg: ok ? '#7fdc98' : (x.st === 'rej' ? '#ff8a8a' : '#ffc766'),
        rot: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', rows: isOpen ? '1fr' : '0fr',
        toggle:() => this.setState({ open: isOpen ? null : x.id })
      };
    });
    const mkRows = (arr) => arr.map((r, i) => Object.assign({}, r, { bd: i === arr.length - 1 ? '0' : '1px solid #2b2b35' }));
    const tabNames = ['home','services','history','settings'];
    const tabDefs = [['home','الرئيسية',ICON.home],['services','الخدمات',ICON.grid],['history','السجل',ICON.receipt],['settings','الإعدادات',ICON.sliders]];
    const L = s.last || { amt:0, fee:0, net:0, ref:'', txn:'', d0:'', d1:'', gw:'' };
    const score = Math.min(100, 35 + (s.twofa ? 35 : 0) + (s.applock ? 20 : 0) + 10);
    const lim = (label, max, used) => {
      const left = Math.max(0, max - used);
      return { label, max:this.fmt(max), used:this.fmt(used), left:this.fmt(left), pct:Math.max(2, Math.min(100, used / max * 100)).toFixed(1), usedLabel:'المستخدم', leftLabel:'المتبقي' };
    };
    const limits = [lim('الإيداع اليومي', 800000, u.deposited), lim('الإيداع الشهري', 10000000, u.deposited), lim('أقصى رصيد للمحفظة', 800000, u.balance)];
    limits[2].leftLabel = 'يمكن إضافته';
    limits.forEach((l, i) => { l.bd = i === limits.length - 1 ? '0' : '1px solid #2b2b35'; });
    const sheetOpen = s.sheet !== null;
    const meth = s.mcfg[s.dm] || s.mcfg[0];
    const dMax = Math.min(300000, Math.max(0, 800000 - u.balance));
    const dOk1 = s.dAmt >= 1000 && s.dAmt <= dMax;
    const dFee = Math.round(s.dAmt * 0.015);
    const txnOk = s.dTxn.trim().length >= 4;
    const failCta = (m) => { this.setState({ ctaShake:true }); this.later(() => this.setState({ ctaShake:false }), 500); this.say(m); };
    const cp = (k) => (s.copied === k ? ICON.check : ICON.copy);
    const chip = (st) => st === 'pending' ? ['بانتظار القرار', '#3b2f14', '#ffc766'] : (st === 'ok' ? ['تمت الموافقة', '#1f3a2a', '#7fdc98'] : ['مرفوض', '#3a1c20', '#ff8a8a']);
    const typeLabel = { dep:'إيداع', ver:'توثيق', ord:'طلب' };

    /* ---- admin: requests ---- */
    const pend = (type) => s.reqs.filter((x) => x.type === type && x.status === 'pending').length;
    const openT = s.tickets.filter((x) => x.status === 'open').length;
    const reqCard = (x, i) => {
      const c = chip(x.status);
      const lines = [['البريد', x.email]];
      const imgs = [];
      const show = (src, label) => { if (src) imgs.push({ src, label, open:() => this.setState({ viewImg:src }) }); };
      if (x.type === 'dep') {
        lines.push(['رقم العملية (من الزبون)', x.txn || '—'], ['المرجع', x.ref], ['الصافي بعد الرسوم', this.fmt(x.net) + ' ج.س']);
        show(x.img, 'إيصال الإيداع');
      } else if (x.type === 'ver') {
        const v = x.vinfo || {};
        lines.push(['الاسم في المستند', v.name || '—'], ['نوع المستند', v.doc || x.line], [v.doc === VDOCS[1] ? 'رقم الجواز' : 'الرقم الوطني', v.no || '—'], ['تاريخ الميلاد', v.dob ? this.dobText(v.dob) : (v.exp || '—')], ['المرجع', x.ref]);
        if (x.dupOf && x.dupOf.length) lines.push(['⚠ رقم مكرر', 'مستخدم في: ' + x.dupOf.join('، ')]);
        show(v.p1, v.doc === VDOCS[1] ? 'صفحة بيانات الجواز' : 'البطاقة (الوجه الأمامي)'); show(v.p2, 'البطاقة (الوجه الخلفي)'); show(v.face, 'صورة الوجه');
      } else {
        lines.push(['معرّف الحساب المطلوب شحنه', x.target || '—'], ['المرجع', x.ref]);
      }
      if (x.by) lines.push(['تم القرار بواسطة', x.by + ' · ' + (x.decided || '')]);
      const approveLabel = x.type === 'dep' ? 'قبول وإضافة الرصيد' : (x.type === 'ver' ? 'اعتماد التوثيق' : 'تم تنفيذ الطلب');
      const rejectLabel = x.type === 'dep' ? 'رفض' : 'رفض واسترداد المبلغ';
      return { user:x.user, line:x.line, date:x.date, amountText:this.fmt(x.amount), delay:Math.min(i, 8)*50, pending:x.status === 'pending',
        chipText:c[0], chipBg:c[1], chipFg:c[2], lines: lines.map((a) => ({ k:a[0], v:a[1] })), imgs, noImg: imgs.length === 0 && x.type !== 'ord', approveLabel, rejectLabel,
        flagged: !!(x.dupOf && x.dupOf.length), canBan: x.type === 'ver' && x.status === 'pending' && this.cu().role === 'admin', rejectBan: () => { this.decide(x.id, false); this.banAccount(x.email, true); },
        approve:() => this.decide(x.id, true), reject:() => this.decide(x.id, false) };
    };
    const sortReq = (a, b) => (a.status === 'pending' ? 0 : 1) - (b.status === 'pending' ? 0 : 1);
    const reqList = s.reqs.filter((x) => x.type === s.rtab).slice().sort(sortReq).map(reqCard);
    const chips = [['dep','إيداعات المحفظة'],['ver','التوثيق'],['ord','طلبات الخدمات']].filter((c) => P[c[0]]).map((c) => ({
      label:c[1], n:pend(c[0]), hasN:pend(c[0]) > 0, cls: s.rtab === c[0] ? 'on' : '', tap:() => this.setState({ rtab:c[0] }) }));
    const reqPend = (P.dep ? pend('dep') : 0) + (P.ver ? pend('ver') : 0) + (P.ord ? pend('ord') : 0);
    const stats = [];
    if (P.dep) stats.push({ n:pend('dep'), label:'إيداعات معلّقة', color:'#ffc766' });
    if (P.ver) stats.push({ n:pend('ver'), label:'توثيق معلّق', color:'#ffc766' });
    if (P.ord) stats.push({ n:pend('ord'), label:'طلبات معلّقة', color:'#ffc766' });
    if (P.sup) stats.push({ n:openT, label:'تذاكر مفتوحة', color:'#ff8a8a' });
    if (P.prod) stats.push({ n:s.svcs.filter((x) => x.active).length, label:'منتجات فعّالة', color:'#7fdc98' });
    if (P.team) stats.push({ n:s.users.filter((x) => x.role === 'staff').length, label:'موظفون', color:'#7fdc98' });
    const showStats = stats.slice(0, 4);

    /* ---- admin: tabs ---- */
    const allTabs = [
      ['req','الطلبات',ICON.receipt, P.dep || P.ver || P.ord, reqPend],
      ['sup','الدعم',ICON.headset, P.sup, openT],
      ['prod','المنتجات',ICON.grid, P.prod, 0],
      ['team','الفريق',ICON.user, P.team, 0],
      ['set','الإعدادات',ICON.sliders, true, 0]
    ].filter((t) => t[3]);
    const aTabs = allTabs.map((t) => ({ label:t[1], d:t[2], badge:t[4], hasBadge:t[4] > 0, cls: s.atab === t[0] ? 'on' : '', go:() => { this.setState({ atab:t[0] }); setTimeout(() => { const e = document.getElementById('ascroll'); if (e) e.scrollTop = 0; }, 0); } }));
    const alerts = [];
    if (P.dep && pend('dep')) alerts.push({ text:pend('dep') + ' طلب إيداع بانتظار المراجعة', go:() => this.setState({ sheet:null, atab:'req', rtab:'dep' }) });
    if (P.ver && pend('ver')) alerts.push({ text:pend('ver') + ' طلب توثيق بانتظار المراجعة', go:() => this.setState({ sheet:null, atab:'req', rtab:'ver' }) });
    if (P.ord && pend('ord')) alerts.push({ text:pend('ord') + ' طلب خدمة بانتظار التنفيذ', go:() => this.setState({ sheet:null, atab:'req', rtab:'ord' }) });
    if (P.sup && openT) alerts.push({ text:openT + ' تذكرة دعم بانتظار الرد', go:() => this.setState({ sheet:null, atab:'sup' }) });
    const alertCount = alerts.length ? alerts.reduce((a, b) => a + parseInt(b.text, 10), 0) : 0;

    /* ---- support ---- */
    const thread = (t) => t.msgs.map((m) => ({ text:m.text, date:m.date, who: m.from === 'staff' ? 'الدعم · ' + m.name : m.name, mine: m.from === 'staff',
      bg: m.from === 'staff' ? '#14291c' : '#26222f', bc: m.from === 'staff' ? '#1f6b3a' : '#3a3447', al: m.from === 'staff' ? 'flex-end' : 'flex-start' }));
    const stChip = (st) => st === 'open' ? ['بانتظار الرد', '#3b2f14', '#ffc766'] : (st === 'answered' ? ['تم الرد', '#1f3a2a', '#7fdc98'] : ['مغلقة', '#2a2a33', '#a8a8b8']);
    const sf = [['all','الكل'],['open','بانتظار الرد'],['answered','تم الرد'],['closed','مغلقة']];
    const supList = s.tickets.filter((t) => s.sfilter === 'all' || t.status === s.sfilter);
    const draftOf = (id) => s.drafts[id] || '';
    const setDraft = (id) => (e) => this.setState({ drafts:Object.assign({}, this.state.drafts, { [id]:e.target.value }) });
    const clearDraft = (id) => Object.assign({}, this.state.drafts, { [id]:'' });
    const aTickets = supList.map((t, i) => {
      const c = stChip(t.status), last = t.msgs[t.msgs.length - 1], isOpen = s.supOpen === t.id;
      const doSend = (close) => {
        const txt = draftOf(t.id).trim();
        if (!txt) { this.say('اكتب الرد أولاً'); return; }
        this.addMsg(t.id, 'staff', txt, close ? 'closed' : 'answered');
        this.setState({ drafts:clearDraft(t.id) });
        this.notify(t.email, 'ردّ الدعم على تذكرتك «' + t.subject + '»: ' + txt.slice(0, 60));
        this.say(close ? 'تم الرد وإغلاق التذكرة' : 'تم إرسال الرد');
      };
      return { user:t.user, email:t.email, subject:t.subject, date:last.date, preview:last.text, delay:Math.min(i, 8)*50,
        chipText:c[0], chipBg:c[1], chipFg:c[2], thread:thread(t), draft:draftOf(t.id), onDraft:setDraft(t.id),
        rows: isOpen ? '1fr' : '0fr', rot: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', toggle:() => this.setState({ supOpen: isOpen ? null : t.id }),
        canReply: t.status !== 'closed', isClosed: t.status === 'closed',
        sendOnly:() => doSend(false), sendClose:() => doSend(true),
        closeIt:() => { this.setState({ tickets:this.state.tickets.map((x) => x.id === t.id ? Object.assign({}, x, { status:'closed' }) : x) }); this.say('تم إغلاق التذكرة'); },
        reopen:() => { this.setState({ tickets:this.state.tickets.map((x) => x.id === t.id ? Object.assign({}, x, { status:'open' }) : x) }); this.say('أُعيد فتح التذكرة'); } };
    });
    const supFilters = sf.map((f) => ({ label:f[1], n: f[0] === 'all' ? s.tickets.length : s.tickets.filter((t) => t.status === f[0]).length, cls: s.sfilter === f[0] ? 'on' : '', tap:() => this.setState({ sfilter:f[0] }) }));
    const myT = s.tickets.filter((t) => t.email === u.email).map((t, i) => {
      const c = stChip(t.status), isOpen = s.supSel === t.id;
      return { subject:t.subject, date:t.msgs[t.msgs.length - 1].date, delay:Math.min(i, 8)*50, chipText: t.status === 'open' ? 'قيد المعالجة' : c[0], chipBg:c[1], chipFg:c[2],
        thread:thread(t), rows: isOpen ? '1fr' : '0fr', rot: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', toggle:() => this.setState({ supSel: isOpen ? null : t.id }),
        canReply: t.status !== 'closed', draft:draftOf(t.id), onDraft:setDraft(t.id),
        send:() => {
          const txt = draftOf(t.id).trim();
          if (!txt) { this.say('اكتب ردك أولاً'); return; }
          this.addMsg(t.id, 'user', txt, 'open');
          this.setState({ drafts:clearDraft(t.id) });
          this.say('أُرسل ردك إلى الدعم');
        } };
    });

    /* ---- team ---- */
    const jobChips = (email, cur) => JOBS.map((j) => ({ label:j[1], cls: cur === j[0] ? 'on' : '', tap:() => this.setJob(email, j[0]) }));
    const staffRows = s.users.filter((x) => x.role === 'staff').map((x, i) => ({
      name:x.name, email:x.email, jobLabel:jobName(x.job), delay:i*50, acctRows: s.acctOpen === x.email ? '1fr' : '0fr', acctBtn: s.acctOpen === x.email ? 'إغلاق التعديل' : 'تعديل الحساب',
      acctToggle:() => this.setState({ acctOpen: s.acctOpen === x.email ? null : x.email, aeEmail:x.email, aePass:'' }),
      aeEmail: s.aeEmail, aePass: s.aePass, onAeEmail:(e) => this.setState({ aeEmail:e.target.value }), onAePass:(e) => this.setState({ aePass:e.target.value }),
      genPass:() => this.setState({ aePass:genPass() }), saveAeEmail:() => this.adminSetEmail(x.email), saveAePass:() => this.adminSetPass(x.email),
       chips:jobChips(x.email, x.job), fire:() => this.fire(x.email), banned:!!x.banned, ban:() => this.askBan(x.email), banLabel: x.banned ? 'رفع الحظر' : (s.banAsk === x.email ? 'تأكيد الحظر؟' : 'حظر الحساب'), banBg: x.banned ? '#1f3a2a' : '#3a1c20', banFg: x.banned ? '#7fdc98' : '#ff8a8a',
      rows: s.tOpen === x.email ? '1fr' : '0fr', toggle:() => this.setState({ tOpen: s.tOpen === x.email ? null : x.email }), btn: s.tOpen === x.email ? 'تم' : 'تغيير الوظيفة' }));
    const regRows = s.users.filter((x) => x.role === 'customer').map((x, i) => ({
      name:x.name, email:x.email, date:x.date, verified:x.verified, acctRows: s.acctOpen === x.email ? '1fr' : '0fr', acctBtn: s.acctOpen === x.email ? 'إغلاق التعديل' : 'تعديل الحساب',
      acctToggle:() => this.setState({ acctOpen: s.acctOpen === x.email ? null : x.email, aeEmail:x.email, aePass:'' }),
      aeEmail: s.aeEmail, aePass: s.aePass, onAeEmail:(e) => this.setState({ aeEmail:e.target.value }), onAePass:(e) => this.setState({ aePass:e.target.value }),
      genPass:() => this.setState({ aePass:genPass() }), saveAeEmail:() => this.adminSetEmail(x.email), saveAePass:() => this.adminSetPass(x.email),
      banned:!!x.banned, ban:() => this.askBan(x.email), banLabel: x.banned ? 'رفع الحظر' : (s.banAsk === x.email ? 'تأكيد الحظر؟' : 'حظر الحساب'), banBg: x.banned ? '#1f3a2a' : '#3a1c20', banFg: x.banned ? '#7fdc98' : '#ff8a8a', delay:Math.min(i, 10)*40, chips:jobChips(x.email, null),
      rows: s.tOpen === x.email ? '1fr' : '0fr', toggle:() => this.setState({ tOpen: s.tOpen === x.email ? null : x.email }), btn: s.tOpen === x.email ? 'إغلاق' : 'تعيين موظف' }));

    return {
      acc: s.acc,
      isLogin: s.screen === 'login', isMain: s.screen === 'main', isAdmin: s.screen === 'admin',
      ctaShk: s.ctaShake ? 'shk' : '',

      /* ---------- login / signup ---------- */
      authLogin: s.authMode === 'login', authSignup: s.authMode === 'signup',
      authTitle: s.authMode === 'login' ? 'مرحباً بعودتك' : (s.authMode === 'forgot' ? 'استعادة كلمة المرور' : 'إنشاء حساب جديد'),
      authShk: s.authShake ? 'shk' : '',
      fName: s.fName, fEmail: s.fEmail, fPass: s.fPass, fPass2: s.fPass2,
      onFName: (e) => this.setState({ fName:e.target.value }), onFEmail: (e) => this.setState({ fEmail:e.target.value }),
      onFPass: (e) => this.setState({ fPass:e.target.value }), onFPass2: (e) => this.setState({ fPass2:e.target.value }),
      pwType: s.showPw ? 'text' : 'password', eyeD: s.showPw ? ICON.eye : ICON.eyeOff, togglePw: () => this.setState({ showPw: !s.showPw }),
      rememberCls: s.remember ? 'on' : '', toggleRemember: () => this.setState({ remember: !s.remember }),
      logging: s.logging, loginLabel: s.logging ? 'جارٍ تسجيل الدخول…' : 'تسجيل الدخول', signupLabel: s.logging ? 'جارٍ إنشاء الحساب…' : 'إنشاء الحساب',
      doLogin: () => this.doLogin(), doSignup: () => this.doSignup(),
      goSignup: () => this.setState({ authMode:'signup' }), goLogin: () => this.setState({ authMode:'login' }),
      toastLang: () => this.toggleLang(),
      dir: (window.__getLang && window.__getLang() === 'en') ? 'ltr' : 'rtl',
      langBtn: (window.__getLang && window.__getLang() === 'en') ? 'العربية' : 'English',
      toastForgot: () => this.startForgot(),
      authForgot: s.authMode === 'forgot', authNormal: s.authMode !== 'forgot', fgStep1: s.fgStep === 1, fgStep2: s.fgStep === 2,
      fgCode: s.fgCode, fgNew: s.fgNew, fgNew2: s.fgNew2,
      onFgCode: (e) => this.setState({ fgCode:e.target.value.replace(/\D/g, '').slice(0, 6) }), onFgNew: (e) => this.setState({ fgNew:e.target.value }), onFgNew2: (e) => this.setState({ fgNew2:e.target.value }),
      sendResetCode: () => this.sendResetCode(), doReset: () => this.doReset(),
      fgSendLabel: s.fgBusy ? 'جارٍ الإرسال…' : 'إرسال الكود', fgBusy: s.fgBusy,
      hasDemoMail: !!s.demoMail, demoCode: s.demoMail ? s.demoMail.code : '', demoTo: s.demoMail ? s.demoMail.to : '',
      backLogin: () => this.setState({ authMode:'login', fgStep:1, demoMail:null }),
      toastGoogle: () => this.say('الدخول عبر Google غير متاح في هذا النموذج'),

      /* ---------- customer: home ---------- */
      greet: h < 12 ? 'صباح الخير' : 'مساء الخير', name, initial: (window.__tr ? window.__tr(name) : name).charAt(0), emailText: u.email, joinDate: (u.date || '').slice(0, 10),
      tabHome: s.tab === 'home', tabServices: s.tab === 'services', tabHistory: s.tab === 'history', tabSettings: s.tab === 'settings',
      tabIdx: tabNames.indexOf(s.tab),
      tabs: tabDefs.map((t) => ({ label:t[1], d:t[2], cls: s.tab === t[0] ? 'on' : '', go:() => this.setState({ tab:t[0], open:null }) })),
      unread: unread > 9 ? '9+' : String(unread), badgeCls: unread ? '' : 'off',
      ringBell: () => {
        const ids = (u.notifs || []).filter((n) => !n.read).map((n) => n.id);
        this.setState({ sheet:'inbox', unreadAtOpen:ids });
        if (ids.length) this.patchUser(u.email, (x) => ({ notifs:x.notifs.map((n) => Object.assign({}, n, { read:true })) }));
      },
      inbox: (u.notifs || []).slice(0, 30).map((n) => ({ text:n.text, date:n.date, cls: s.unreadAtOpen.indexOf(n.id) > -1 ? 'new' : '' })),
      noInbox: (u.notifs || []).length === 0,
      balanceText: this.fmt(u.balance) + ' ج.س', balCls: s.hideBal ? 'hid' : '', balEyeD: s.hideBal ? ICON.eyeOff : ICON.eye,
      toggleBal: () => this.setState({ hideBal: !s.hideBal }),
      openDeposit: () => this.setState({ sub:'dep', dstep:0, sheet:null }),
      goServices: () => this.setState({ tab:'services' }),
      featured: ['usdt','sona','pubg'].map((id) => activeSvcs.find((x) => x.id === id)).filter(Boolean).concat(activeSvcs.filter((x) => ['usdt','sona','pubg'].indexOf(x.id) < 0)).slice(0, 3).map((x, i) => mkSvc(x, i)),
      wide: mkSvc(activeSvcs.find((x) => x.id === 'ff') || activeSvcs[0] || SERVICES[1], 4),
      copyLabel: s.copied === 1 ? 'تم النسخ ✓' : 'شارك الكود', refCode: u.ref,
      copyInvite: () => { this.tryCopy(u.ref); this.flash(1); this.say('تم نسخ كود الإحالة'); },

      /* services / history */
      cats: CATS.map((c) => ({ label:c[1], cls: s.cat === c[0] ? 'on' : '', tap:() => this.setState({ cat:c[0] }) })),
      svcList, noSvc: svcList.length === 0, onSearch: (e) => this.setState({ sQuery: e.target.value }),
      hist, noHist: hist.length === 0, onHSearch: (e) => this.setState({ hQuery: e.target.value, open:null }),

      /* settings */
      walletId: u.wid, walletCopyD: cp(2),
      copyWallet: () => { this.tryCopy(u.wid); this.flash(2); this.say('تم نسخ رقم المحفظة'); },
      toastPoints: () => this.say('اجمع النقاط مع كل عملية شحن'),
      toastVerify: () => this.setState({ sub:'verify', vstep:0 }),
      verifyTitle: u.verified ? 'حسابك موثّق' : (u.vpending ? 'طلب التوثيق قيد المراجعة' : 'توثيق الحساب'),
      verifySub: u.verified ? 'جميع الخدمات وطرق الإيداع مفتوحة لحسابك' : u.vpending ? 'بانتظار موافقة الإدارة' : 'وثّق حسابك لفتح كل الخدمات وحدود أعلى',
      levelText: u.verified ? 'موثّق' : 'عادي',
      acctRows: mkRows([
        { label:'الملف الشخصي', d:ICON.user, go:() => this.setState({ sub:'profile', pMsg:'', pOld:'', pNew:'', pNew2:'', pEmPass:'', pEmail:u.email }) },
        { label:'الأمان', d:ICON.shield, go:() => this.setState({ sub:'security' }) },
        { label:'مستوى الحساب والحدود', d:ICON.medal, go:() => this.setState({ sub:'limits' }) },
        { label:'ادعُ أصدقاءك واكسب', d:ICON.gift, go:() => { this.tryCopy(u.ref); this.flash(1); this.say('تم نسخ كود الإحالة، شاركه مع أصدقائك'); } }
      ]),
      prefRows: mkRows([
        { label:'اللغة', d:ICON.globe, go:() => this.toggleLang() },
        { label:'مظهر التطبيق', d:ICON.moon, go:() => this.setState({ sheet:'app' }) },
        { label:'تخصيص الإشعارات', d:ICON.bell, go:() => this.setState({ sheet:'notif' }) }
      ]),
      helpRows: mkRows([
        { label:'الدعم الفني', d:ICON.headset, go:() => this.setState({ sub:'support', supText:'' }) },
        { label:'عن التطبيق', d:ICON.info, go:() => this.say('Alliiup — الإصدار 2.0 (نموذج تفاعلي)') }
      ]),
      logout: () => this.logout(),

      /* ---------- sub pages ---------- */
      subSuccess: s.sub === 'success', subProfile: s.sub === 'profile', subSecurity: s.sub === 'security', subLimits: s.sub === 'limits',
      subDep: s.sub === 'dep', subVerify: s.sub === 'verify', subSupport: s.sub === 'support',
      closeSub: () => this.setState({ sub:null, tab:'home' }),
      lastAmt: this.fmt(L.amt), lastFee: this.fmt(L.fee), lastNet: this.fmt(L.net), lastRef: L.ref, lastTxn: L.txn, lastDate: L.d0, lastGw: L.gw,
      refCopyD: cp(3), copyRef: () => { this.tryCopy(L.ref); this.flash(3); this.say('تم نسخ رقم العملية'); },
      timeline: [
        { title:'تم إرسال إشعار الإيداع', text:'وصل طلبك مع رقم العملية والإيصال إلى الإدارة.', time:L.d0, color:'#f59e0b', line:'#4a3a1a', delay:900 },
        { title:'مراجعة الإدارة', text:'ستطابق الإدارة رقم العملية والإيصال مع المبلغ.', time:L.d1, color:'#f59e0b', line:'#4a3a1a', delay:1150 },
        { title:'إضافة الرصيد', text:'يُضاف الرصيد إلى محفظتك فور الموافقة وسيصلك إشعار.', time:'بعد الموافقة', color:'#6b7280', line:'transparent', delay:1400 }
      ],
      delCls: s.delShake ? 'shk' : '',
      tryDelete: () => { this.setState({ delShake:true }); this.later(() => this.setState({ delShake:false }), 500); this.say('تواصل مع الدعم الفني لحذف الحساب'); },
      toastEdit: () => this.setState({ sub:'support', supText:'' }),
      score, ringOff: (339.3 * (1 - score / 100)).toFixed(1),
      twofa: s.twofa, twofaCls: s.twofa ? 'on' : '', toggle2fa: () => this.setState({ twofa: !s.twofa }),
      applock: s.applock, lockCls: s.applock ? 'on' : '', toggleLock: () => this.setState({ applock: !s.applock }),
      toastPw: () => this.setState({ sub:null, sheet:null }),
      toastDevices: () => this.say('جهاز واحد متصل: هذا الجهاز'),
      openNotif: () => this.setState({ sheet:'notif' }), limits,

      /* ---------- customer support ---------- */
      closeSup: () => this.setState({ sub:null, tab:'settings' }),
      supText: s.supText, onSup: (e) => this.setState({ supText: e.target.value }),
      sendSup: () => {
        const txt = s.supText.trim();
        if (!txt) return failCta('اكتب رسالتك أولاً');
        const now = stamp(new Date());
        const t = { id:'t' + Date.now(), email:u.email, user:u.name, subject:txt.slice(0, 32), date:now, status:'open', msgs:[{ from:'user', name:u.name, text:txt, date:now }] };
        this.setState({ tickets:[t].concat(s.tickets), supText:'', supSel:t.id });
        this.say('وصلت رسالتك إلى فريق الدعم');
      },
      noMyT: myT.length === 0, myTickets: myT,

      /* ---------- deposit flow ---------- */
      depLoading: s.depLoading, vLoading: s.vLoading,
      dBack: () => (s.dstep > 0 ? this.setState({ dstep: s.dstep - 1 }) : this.setState({ sub:null })),
      dTitle: s.dstep === 0 ? 'تغذية المحفظة' : meth.name,
      d0: s.dstep === 0, dWiz: s.dstep > 0, d1: s.dstep === 1, d2: s.dstep === 2, d3: s.dstep === 3, d23: s.dstep >= 2,
      canAdd: this.fmt(Math.max(0, 800000 - u.balance)), dailyLeft: this.fmt(Math.max(0, 800000 - u.deposited)),
      limRot: s.dLim ? 'rotate(180deg)' : 'rotate(0deg)', limRows: s.dLim ? '1fr' : '0fr', toggleLim: () => this.setState({ dLim: !s.dLim }),
      methods: s.mcfg.map((m, i) => ({ m, i })).filter((x) => x.m.on).map((x, k) => {
        const locked = x.m.vo && !u.verified;
        return { name:x.m.name, d:x.m.d, grad:x.m.grad, delay:140 + k*80, locked, border: locked ? '#6b2c33' : '#2f2f3a',
          tap:() => { if (locked) { this.say('هذه الطريقة للحسابات الموثّقة فقط'); this.setState({ sub:'verify', vstep:0 }); } else { this.setState({ dm:x.i, dstep:1 }); } } };
      }),
      noMethods: s.mcfg.filter((m) => m.on).length === 0,
      mName: meth.name, mD: meth.d, mGrad: meth.grad,
      dSteps: ['المبلغ','الإيداع','الإثبات'].map((label, i) => {
        const done = i < s.dstep - 1, active = i === s.dstep - 1;
        return { n:i + 1, label, done, todo:!done, bg:(done || active) ? 'var(--ac)' : '#2c2c36', sc: active ? '1.12' : '1',
          fg:(done || active) ? 'var(--tx)' : '#a8a8b8', flex: i < 2 ? '1 1 0' : '0 0 auto', line: i < 2, fill: i < s.dstep - 1 ? '1' : '0' };
      }),
      dAmtInput: s.dAmtInput, dAmtText: this.fmt(s.dAmt),
      onDAmt: (e) => { const raw = e.target.value.replace(/[^0-9]/g, '').slice(0, 7); this.setState({ dAmtInput: raw ? this.fmt(raw) : '', dAmt: raw ? parseInt(raw, 10) : 0 }); },
      dChips: [50000, 100000, 250000].map((v) => ({ label:this.fmt(v), cls: s.dAmt === v ? 'on' : '', tap:() => this.setState({ dAmt:v, dAmtInput:this.fmt(v) }) })),
      dMaxText: this.fmt(dMax), dHintColor: (s.dAmt > 0 && !dOk1) ? '#ff8a8a' : '#a8a8b8',
      dFeeText: this.fmt(dFee), dNetText: this.fmt(Math.max(0, s.dAmt - dFee)),
      dEdit: () => this.setState({ dstep:1 }),
      dAcc: meth.acc, dOwner: meth.owner,
      accCopyD: cp(4), accCopyLabel: s.copied === 4 ? 'تم' : 'نسخ', nmCopyD: cp(5), nmCopyLabel: s.copied === 5 ? 'تم' : 'نسخ',
      copyAcc: () => { this.tryCopy(meth.acc); this.flash(4); }, copyNm: () => { this.tryCopy(meth.owner); this.flash(5); },
      instRot: s.dInst ? 'rotate(180deg)' : 'rotate(0deg)', instRows: s.dInst ? '1fr' : '0fr', toggleInst: () => this.setState({ dInst: !s.dInst }),
      dTxn: s.dTxn, onDTxn: (e) => this.setState({ dTxn:e.target.value }),
      noProof: !s.dProofImg, hasProof: !!s.dProofImg, dProofImg: s.dProofImg || '',
      onProofFile: this.onFile((url) => this.setState({ dProofImg:url })),
      removeProof: () => this.setState({ dProofImg:null }),
      viewProof: () => this.setState({ viewImg:s.dProofImg }),
      agreeCls: s.dAgree ? 'on' : '', toggleAgree: () => this.setState({ dAgree: !s.dAgree }),
      dCtaLabel: s.depLoading ? 'جارٍ الإرسال…' : ['','التالي: بيانات الإيداع','أودعت المبلغ – التالي: إثبات الدفع','إرسال إشعار الإيداع'][s.dstep],
      dCtaOp: ((s.dstep === 1 && !dOk1) || (s.dstep === 3 && !(s.dProofImg && s.dAgree && txnOk))) ? '.55' : '1',
      dCta: () => {
        if (s.depLoading) return;
        if (s.dstep === 1) { if (!dOk1) return failCta(s.dAmt > dMax ? 'المبلغ أعلى من الحد المسموح' : 'أدخل مبلغاً لا يقل عن 1,000 ج.س'); this.setState({ dstep:2 }); }
        else if (s.dstep === 2) this.setState({ dstep:3 });
        else if (s.dstep === 3) {
          if (!txnOk) return failCta('اكتب رقم العملية كما يظهر في إيصالك');
          if (!s.dProofImg) return failCta('أرفق صورة الإيصال أولاً');
          if (!s.dAgree) return failCta('وافق على الشروط للمتابعة');
          this.submitDeposit();
        }
      },

      /* ---------- verification flow ---------- */
      vBack: () => (s.vstep === 0 || s.vstep === 6 ? this.setState({ sub:null }) : this.setState({ vstep: s.vstep - 1 })),
      v0: s.vstep === 0, v1: s.vstep === 1, v2: s.vstep === 2, v3: s.vstep === 3, v4: s.vstep === 4, v5: s.vstep === 5, v6: s.vstep === 6,
      vWiz: s.vstep >= 1 && s.vstep <= 5, vStepText: 'الخطوة ' + s.vstep + ' من 5',
      vIntroTitle: u.verified ? 'حسابك موثّق' : (u.vpending ? 'طلبك قيد المراجعة' : 'توثيق الحساب'),
      vDoneTitle: 'تم إرسال طلب التوثيق', vDoneText: 'تم خصم الرسوم وأُرسل طلبك مع المستندات إلى الإدارة. ستُفتح جميع الخدمات فور اعتماد الطلب وسيصلك إشعار.',
      vSeg: ['المستند','الصور','البيانات','الوجه','المراجعة'].map((label, i) => ({ label, bg: i < s.vstep ? 'var(--ac2)' : '#2a2433', fg: i === s.vstep - 1 ? 'var(--tx)' : '#a8a8b8' })),
      vRules: [
        { t:'المستندات المقبولة: البطاقة القومية / الهوية الوطنية، جواز السفر.' },
        { t:'أن يكون عمرك 18 سنة أو أكثر.' },
        { t:'أن يكون المستند سارياً لمدة 30 يوماً على الأقل.' },
        { t:'مستند أصلي تصوّره الآن بالكاميرا، وكل البيانات واضحة.' }
      ],
      vDocs: [
        { label:'البطاقة القومية / الهوية الوطنية', d:'M3 5h18v14H3z M7 10h4 M7 14h6 M15 10h2' },
        { label:'جواز السفر', d:ICON.globe }
      ].map((d, i) => ({ label:d.label, d:d.d, cls: s.vdoc === i ? 'on' : '', tap:() => this.setState({ vdoc:i }) })),
      vDocName: VDOCS[Math.max(0, s.vdoc)],
      vPhotos: (s.vdoc === 1 ? [['صفحة بيانات الجواز (التي فيها صورتك واسمك)','vP1']] : [['البطاقة: الوجه الأمامي','vP1'],['البطاقة: الوجه الخلفي','vP2']]).map((p) => {
        const img = s[p[1]];
        return { label: img ? 'تم التقاط ' + p[0] : 'تصوير: ' + p[0], sub: img ? 'اضغط لإعادة التصوير' : 'يفتح الكاميرا (أو اختر صورة)', img: img || '', has: !!img, none: !img,
          onFile: this.onFile((url) => this.setState({ [p[1]]: url })), view:() => this.setState({ viewImg:img }),
          bc: img ? '#1f6b3a' : '#5a5a70', bs: img ? 'solid' : 'dashed' };
      }),
      vNoLabel: s.vdoc === 1 ? 'رقم الجواز' : 'الرقم الوطني', vNoPh: s.vdoc === 1 ? 'رقم الجواز كما في الصفحة' : 'الرقم الوطني كما في البطاقة', vPhotoHint: s.vdoc === 1 ? 'صوّر صفحة البيانات في الجواز فقط (صورة واحدة). تأكد من وضوح كل البيانات.' : 'صوّر البطاقة من الجهتين: الأمامي ثم الخلفي. تأكد من وضوح كل البيانات.',
      vDobText: s.vDob ? this.dobText(s.vDob) : 'اختر تاريخ الميلاد', vDobHas: !!s.vDob, vDobNone: !s.vDob, openDob: () => this.openDob(),
      dobCls: s.sheet === 'dob' ? 'open' : '', dobCols: this.dobCols(), dobPreview: this.dobText(this.dobStr(s.pdY, s.pdM, s.pdD)), confirmDob: () => this.confirmDob(),
      vWarn: 'تنبيه: إدخال رقم وطني أو رقم جواز مزوّر أو مكرر (مستخدم في حساب آخر) يؤدي إلى تعليق حسابك أو حظره نهائياً.',
      vName: s.vName, onVName: (e) => this.setState({ vName:e.target.value }),
      vNo: s.vNo, onVNo: (e) => this.setState({ vNo:e.target.value }),
      faceImg: s.vFace || '', faceOn: !!s.vFace, faceOff: !s.vFace, faceCls: s.vFace ? '' : 'pulse',
      faceBc: s.vFace ? '#1f6b3a' : '#5a5a70', faceLabel: s.vFace ? 'إعادة الالتقاط' : 'التقاط صورة الوجه',
      onFaceFile: this.onFile((url) => this.setState({ vFace:url })),
      balanceText: this.fmt(u.balance) + ' ج.س',
      vCtaLabel: s.vLoading ? 'جارٍ الإرسال…' : (s.vstep === 0 && (u.verified || u.vpending) ? 'رجوع' : ['ابدأ التوثيق','التالي','التالي','التالي','التالي','إرسال الطلب (5,000 ج.س)','العودة للإعدادات'][s.vstep]),
      vCtaOp: ((s.vstep === 1 && s.vdoc < 0) || (s.vstep === 2 && !(s.vP1 && (s.vdoc === 1 || s.vP2))) || (s.vstep === 4 && !s.vFace)) ? '.55' : '1',
      vCta: () => {
        if (s.vLoading) return;
        const st = s.vstep;
        if (st === 0) { if (u.verified || u.vpending) this.setState({ sub:null }); else this.setState({ vstep:1 }); }
        else if (st === 1) { if (s.vdoc < 0) return failCta('اختر نوع المستند أولاً'); this.setState({ vstep:2 }); }
        else if (st === 2) { if (!s.vP1) return failCta(s.vdoc === 1 ? 'صوّر صفحة بيانات الجواز أولاً' : 'صوّر الوجه الأمامي للبطاقة أولاً'); if (s.vdoc !== 1 && !s.vP2) return failCta('صوّر الوجه الخلفي للبطاقة أولاً'); this.setState({ vstep:3 }); }
        else if (st === 3) {
          if (s.vName.trim().length < 3) return failCta('اكتب الاسم الكامل كما في المستند');
          if (s.vNo.trim().length < 4) return failCta(s.vdoc === 1 ? 'اكتب رقم الجواز' : 'اكتب الرقم الوطني');
          if (!s.vDob) return failCta('اختر تاريخ الميلاد'); if (this.age(s.vDob) < 18) return failCta('يجب ألا يقل العمر عن 18 سنة');
          this.setState({ vstep:4 });
        }
        else if (st === 4) { if (!s.vFace) return failCta('التقط صورة الوجه أولاً'); this.setState({ vstep:5 }); }
        else if (st === 5) this.submitVerify(failCta);
        else this.setState({ sub:null, tab:'settings' });
      },
      vReview: [['الاسم', s.vName.trim() || '—'], [s.vdoc === 1 ? 'رقم الجواز' : 'الرقم الوطني', s.vNo.trim() || '—'], ['تاريخ الميلاد', s.vDob ? this.dobText(s.vDob) : '—']].map((r) => ({ k:r[0], v:r[1] })),

      /* ---------- image viewer ---------- */
      viewOn: !!s.viewImg, viewImg: s.viewImg || '', closeView: () => this.setState({ viewImg:null }),

      /* ---------- admin / staff ---------- */
      aRole: u.role === 'admin' ? 'وضع المدير' : jobName(u.job), aName: u.name,
      canSwitch: u.role === 'admin' || u.role === 'staff', switchLabel: u.role === 'admin' ? 'لوحة التحكم' : 'لوحة العمل',
      toStore: () => this.setState({ screen:'main', tab:'home', sub:null, sheet:null }),
      toPanel: () => this.setState({ screen:'admin', sub:null, sheet:null }),
      aTabs, aN: aTabs.length, aIdx: Math.max(0, aTabs.findIndex((t) => t.cls === 'on')),
      aStats: showStats.map((t, i) => Object.assign(t, { delay:i*60 })), aCols: Math.max(1, showStats.length),
      aReq: s.atab === 'req', aSup: s.atab === 'sup', aProd: s.atab === 'prod', aTeam: s.atab === 'team', aSet: s.atab === 'set',
      rChips: chips, showChips: chips.length > 1,
      reqList, reqEmpty: reqList.length === 0,
      aBellN: alertCount ? String(alertCount) : '', aBellCls: alertCount ? '' : 'off',
      openABell: () => this.setState({ sheet:'abell' }), alerts, noAlerts: alerts.length === 0,

      supFilters, aTickets, supEmpty: aTickets.length === 0,

      newProd: s.newProd, onNewProd: (e) => this.setState({ newProd: e.target.value }),
      newCats: CATS.filter((c) => c[0] !== 'all').map((c) => ({ label:c[1], cls: s.ncat === c[0] ? 'on' : '', tap:() => this.setState({ ncat:c[0] }) })),
      addProd: () => {
        const nm = s.newProd.trim();
        if (!nm) return failCta('اكتب اسم المنتج أولاً');
        const p = { id:'p' + Date.now(), name:nm, cat:s.ncat, d:ICON.star, g: s.svcs.length % GRADS.length, active:true, needVerify:false, packs: PACKS.map((p) => p.slice()) };
        this.setState({ svcs: s.svcs.concat([p]), newProd:'' });
        this.say('تمت إضافة المنتج وظهر للعملاء');
      },
      prodRows: s.svcs.map((p, i) => ({
        name:p.name, d:p.d, grad:GRADS[p.g % GRADS.length], delay:Math.min(i, 8)*40, op: p.active ? '1' : '.55',
        catLabel:(CATS.find((c) => c[0] === p.cat) || ['', ''])[1], state: (p.active ? 'ظاهر للعملاء' : 'موقوف') + (p.needVerify ? ' · يتطلب توثيق' : ''), cls: p.active ? 'on' : '',
        nvCls: p.needVerify ? 'on' : '', nvTog:() => this.upd(p.id, (x) => Object.assign({}, x, { needVerify: !x.needVerify })),
        tog:() => this.upd(p.id, (x) => Object.assign({}, x, { active: !x.active })),
        edit:() => this.setState({ aEdit: s.aEdit === p.id ? null : p.id }),
        cats: CATS.filter((c) => c[0] !== 'all').map((c) => ({ label:c[1], cls: p.cat === c[0] ? 'on' : '', tap:() => this.upd(p.id, (x) => Object.assign({}, x, { cat:c[0] })) })),
        editLabel: s.aEdit === p.id ? 'تم' : 'تعديل', rows: s.aEdit === p.id ? '1fr' : '0fr',
        addPack:() => this.upd(p.id, (x) => Object.assign({}, x, { packs: x.packs.concat([['باقة جديدة', 1000]]) })),
        onName:(e) => this.upd(p.id, (x) => Object.assign({}, x, { name:e.target.value })),
        packs: p.packs.map((k, j) => ({
          label:k[0], val:String(k[1]),
          onLabel:(e) => this.upd(p.id, (x) => Object.assign({}, x, { packs: x.packs.map((q, i2) => i2 === j ? [e.target.value, q[1]] : q) })),
          del:() => { if (p.packs.length <= 1) { this.say('يجب أن يبقى منتج داخلي واحد على الأقل'); return; } this.upd(p.id, (x) => Object.assign({}, x, { packs: x.packs.filter((q, i2) => i2 !== j) })); },
          dec:() => this.setPrice(p.id, j, k[1] - 100), inc:() => this.setPrice(p.id, j, k[1] + 100),
          onVal:(e) => { const v = parseInt(e.target.value.replace(/[^0-9]/g, '') || '0', 10); this.setPrice(p.id, j, v, true); }
        })),
        del:() => { this.setState({ svcs: this.state.svcs.filter((x) => x.id !== p.id) }); this.say('تم حذف المنتج'); }
      })),

      staffRows, noStaff: staffRows.length === 0, regRows, noReg: regRows.length === 0, jobsInfo: JOBS.map((j) => ({ label:j[1], note:j[2] })),
      regCount: regRows.length,

      pName: u.name, pEmail: s.pEmail, onPEmail: (e) => this.setState({ pEmail:e.target.value, pMsg:'' }), saveEmail: () => this.saveEmail(),
      pEmPass: s.pEmPass, onPEmPass: (e) => this.setState({ pEmPass:e.target.value, pMsg:'' }),
      pOld: s.pOld, onPOld: (e) => this.setState({ pOld:e.target.value, pMsg:'' }),
      pNew: s.pNew, onPNew: (e) => this.setState({ pNew:e.target.value, pMsg:'' }),
      pNew2: s.pNew2, onPNew2: (e) => this.setState({ pNew2:e.target.value, pMsg:'' }),
      savePass: () => this.savePass(), pMsg: s.pMsg, hasPMsg: !!s.pMsg,
      isSuper: P.cfg,
      mcfgRows: s.mcfg.map((m, i) => ({
        title:m.name, name:m.name, acc:m.acc, owner:m.owner, onCls: m.on ? 'on' : '', voCls: m.vo ? 'on' : '', grad:m.grad, d:m.d,
        onName:(e) => this.updM(i, { name:e.target.value }), onAcc:(e) => this.updM(i, { acc:e.target.value }), onOwner:(e) => this.updM(i, { owner:e.target.value }),
        togOn:() => this.updM(i, { on: !m.on }), togVo:() => this.updM(i, { vo: !m.vo }) })),
      resetLabel: s.confirmReset ? 'اضغط للتأكيد — سيُمسح كل شيء' : 'إعادة البيانات التجريبية', resetData: () => this.resetAll(),

      /* ---------- sheets ---------- */
      scrimCls: sheetOpen ? 'on' : '', closeSheet: () => this.setState({ sheet:null }),
      svcCls: s.sheet === 'svc' ? 'open' : '', appCls: s.sheet === 'app' ? 'open' : '', notCls: s.sheet === 'notif' ? 'open' : '',
      inboxCls: s.sheet === 'inbox' ? 'open' : '', abellCls: s.sheet === 'abell' ? 'open' : '',
      curName: sv.name, curD: sv.d, curGrad: GRADS[sv.g % GRADS.length],
      uidText: s.uidText, onUid: (e) => this.setState({ uidText:e.target.value }),
      packs: sv.packs.map((p, i) => ({ label:p[0], priceText:this.fmt(p[1]), cls: Math.min(s.pack, sv.packs.length - 1) === i ? 'on' : '', tap:() => this.setState({ pack:i }) })),
      svcLoading: s.svcLoading, svcLabel: s.svcLoading ? 'جارٍ إرسال الطلب…' : 'اشحن الآن', svcShake: s.svcShake ? 'shk' : '',
      confirmService: () => this.confirmService(),
      accents: ACCENTS.map((a) => ({ name:a[1], color:a[2], cls: s.acc === a[0] ? 'on' : '', tick: s.acc === a[0] ? '1' : '0', tap:() => this.setState({ acc:a[0] }) })),
      notifs: NOTIFS.map((n, i) => ({ label:n[0], note:n[1], d:n[2], on:s.notif[i], cls: s.notif[i] ? 'on' : '', bd: i === NOTIFS.length - 1 ? '0' : '1px solid #2b2b35',
        tap:() => { const next = this.state.notif.slice(); next[i] = !next[i]; this.setState({ notif:next }); } })),
      toastCls: s.toastOn ? 'on' : '', toastText: s.toast
    };
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new Component();
  mountApp(app, '#app', '#tpl');
});
