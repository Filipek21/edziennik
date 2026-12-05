// === USTAWIENIA: wklej dane ze Supabase (Project Settings -> API) ===
const SUPABASE_URL = 'https://xbotwmirenikikfzmilh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_CZMSuI07O1k4k9J6CUQJVQ_da1rHXlY';
// Konto, na które loguje PIN (utwórz je w Supabase: Authentication -> Users; hasło tego konta = Twój PIN)
const SUPABASE_EMAIL = 'filipgluch1305@gmail.com';
// ====================================================================
let sb = null, sbErr = '';
try { sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY); } catch (e) { sbErr = 'Nie można połączyć z Supabase: ' + e.message + '. Sprawdź SUPABASE_URL i SUPABASE_KEY oraz połączenie z internetem.'; }
// ---------- Ikony, opisy zakładek, plakietki statusów ----------
const ICONS = {
 start:'M3 11l9-8 9 8M5 10v10h14V10', calendar:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4', stats:'M4 20V10M10 20V4M16 20v-7M22 20H2',
 grades:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z', attendance:'M5 12l4 4 10-10M3 20h18',
 lessons:'M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM8 7h7M8 11h7', changes:'M7 7h12l-3-3M17 17H5l3 3',
 timetable:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2', notes:'M5 3h14v18H5zM9 8h6M9 12h6M9 16h4',
 discipline:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4', penalties:'M12 21a9 9 0 100-18 9 9 0 000 18zM9 12h6M12 8v8',
 events:'M5 4h14v17l-7-4-7 4zM9 9h6', students:'M16 19v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1M10 11a3 3 0 100-6 3 3 0 000 6zM20 19v-1a3 3 0 00-2-2.8M16 5.2a3 3 0 010 5.6',
 classes:'M3 10l9-5 9 5-9 5zM7 12.5V17c0 1 2.5 2 5 2s5-1 5-2v-4.5', subjects:'M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z', templates:'M4 5h16v11H9l-5 4z',
 grade_categories:'M3 12V4h8l10 10-8 8zM7.5 8h.01', history:'M3 12a9 9 0 109-9 9 9 0 00-6.5 2.8L3 8M3 3v5h5M12 7v5l3 2', settings:'M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4',
 search:'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3', moon:'M21 13A9 9 0 1111 3a7 7 0 0010 10z', lock:'M6 11h12v10H6zM8 11V8a4 4 0 018 0v3',
 key:'M14 10a4 4 0 10-3.9 4L14 18h3v3h3v-3l-5-5M7 10h.01', menu:'M4 6h16M4 12h16M4 18h16', x:'M6 6l12 12M18 6L6 18', plus:'M12 5v14M5 12h14',
 book:'M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM8 7h7M8 11h7',
 alert:'M12 9v4M12 17h.01M10.3 3.9L2.4 18a2 2 0 001.7 3h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z'
};
const ic = (n, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n] || ''}"/></svg>`;
const GROUPS = [['Przegląd',['start','calendar','stats']],['Dziennik',['grades','attendance','lessons','changes','timetable','notes']],['Dyscyplina i kary',['discipline','penalties']],['Organizacja',['events','students','classes','subjects','templates']],['System',['grade_categories','history','settings']]];
const PT = {
 start:['Pulpit','Najważniejsze sprawy na dziś i najbliższe dni'], calendar:['Kalendarz','Lekcje, wydarzenia i terminy kar w widoku miesiąca'], stats:['Statystyki','Średnie, frekwencja, dyscyplina i karty uczniów'],
 grades:['Oceny','Oceny cząstkowe, semestralne i końcowe z wagami i poprawami'], attendance:['Frekwencja','Obecności, nieobecności i spóźnienia. Można wpisać całą klasę naraz'], lessons:['Tematy lekcji','Tematy, statusy i notatki z lekcji'],
 changes:['Zastępstwa i odwołania','Lekcje odwołane i prowadzone w zastępstwie'], timetable:['Plan lekcji','Tygodniowy plan zajęć. Kliknij komórkę, aby dodać, edytować lub usunąć lekcję'], notes:['Uwagi i wiadomości','Uwagi, pochwały i wiadomości dotyczące uczniów'],
 discipline:['Dyscyplina','Upomnienia, nagany, zawieszenia i automatyczne przeliczniki'], penalties:['Kary administracyjne','Grzywny, kary finansowe, prace, areszt i terminy wykonania'],
 events:['Terminarz','Odpowiedzi ustne, sprawdziany, prace klasowe, egzaminy, wycieczki i wydarzenia'], students:['Uczniowie','Lista uczniów w klasach'], classes:['Klasy','Zarządzanie klasami'], subjects:['Przedmioty','Zarządzanie przedmiotami'],
 templates:['Szablony uwag','Gotowe teksty uwag i pochwał'], grade_categories:['Kategorie ocen','Kategorie ocen i przypisane im wagi'], history:['Historia i kosz','Przywracaj usunięte wpisy i cofaj zmiany'], settings:['Ustawienia','Rok szkolny, limity, kopia zapasowa i bezpieczeństwo']
};
const BDM = {'obecny':'ok','wykonana':'ok','odbyta':'ok','pochwała':'ok','nieobecny':'er','odwołana':'er','wyrzucony':'er','wyrzucenie ze szkoły':'er','bezterminowo':'er','spóźniony':'wa','w trakcie':'wa','nałożona':'wa','aktywne':'wa','uwaga':'wa','zastępstwo':'wa','zawieszenie':'wa','usprawiedliwiony':'in','wiadomość':'in','umorzona':'mu','zakończone':'mu','odpowiedź ustna':'in','kartkówka':'in','sprawdzian':'wa','praca klasowa':'wa','egzamin semestralny':'er','egzamin końcowy':'er','wycieczka':'ok','zebranie':'mu','wydarzenie':'mu'};
function fmt(v) {
  const s = String(v ?? ''), k = BDM[s] || (/po terminie/.test(s) ? 'er' : /^wykonana/.test(s) ? 'ok' : /^przeliczone/.test(s) ? 'mu' : /^trwa do/.test(s) ? 'wa' : /^wpis z/.test(s) ? 'in' : '');
  return k ? `<span class="bd ${k}">${esc(s)}</span>` : esc(s);
}
const STAT = ['obecny','nieobecny','spóźniony','usprawiedliwiony'];
const DAYS = ['1|Poniedziałek','2|Wtorek','3|Środa','4|Czwartek','5|Piątek'];
const LS = ['odbyta','odwołana','zastępstwo'];
const GK = ['cząstkowa','semestralna','końcowa'];
const EK = ['odpowiedź ustna','sprawdzian','kartkówka','praca klasowa','egzamin semestralny','egzamin końcowy','wycieczka','zebranie','wydarzenie'];
const ASSESS = ['odpowiedź ustna','sprawdzian','kartkówka','praca klasowa','egzamin semestralny','egzamin końcowy'];
const NOCOUNT = ['zawieszenie','wyrzucenie ze szkoły'];
const NK = ['uwaga','pochwała','wiadomość'];
const DK = ['upomnienie wychowawcy','nagana wychowawcy','upomnienie dyrektora','nagana dyrektora','zawieszenie','wyrzucenie ze szkoły'];
// kary administracyjne
const PK = [
  'grzywna','kara finansowa','odszkodowanie za zniszczone mienie','opłata za zgubiony sprzęt lub podręcznik',
  'areszt','dodatkowa praca domowa','dodatkowe zadanie / referat','praca na rzecz szkoły','praca porządkowa (sprzątanie)','praca społeczna','zajęcia wyrównawcze (obowiązkowe)',
  'pisemne przeprosiny','pisemne wyjaśnienie','list do rodziców','wezwanie rodziców',
  'rozmowa z wychowawcą','rozmowa z pedagogiem','rozmowa z dyrektorem',
  'zakaz udziału w wydarzeniu','zakaz udziału w wycieczce','zakaz reprezentowania szkoły','zakaz korzystania z telefonu','odebranie telefonu na czas lekcji','szlaban (zakaz wyjść na przerwach)','zmiana miejsca w klasie',
  'inna kara'];
const MONEY = ['grzywna','kara finansowa','odszkodowanie za zniszczone mienie','opłata za zgubiony sprzęt lub podręcznik'];
// kary z czasem w godzinach oraz kary z okresem obowiązywania (od–do)
const HOURS_K = ['areszt','praca na rzecz szkoły','praca porządkowa (sprzątanie)','praca społeczna','zajęcia wyrównawcze (obowiązkowe)'];
const PERIOD_K = ['areszt','zakaz udziału w wydarzeniu','zakaz udziału w wycieczce','zakaz reprezentowania szkoły','zakaz korzystania z telefonu','odebranie telefonu na czas lekcji','szlaban (zakaz wyjść na przerwach)','zmiana miejsca w klasie'];
const PS = ['nałożona','w trakcie','wykonana','umorzona'];
// przeliczniki dyscyplinarne: [rodzaj źródłowy, ile sztuk, rodzaj docelowy]
const RULES = [['upomnienie wychowawcy',3,'nagana wychowawcy'],['nagana wychowawcy',2,'upomnienie dyrektora'],['upomnienie dyrektora',2,'nagana dyrektora']];
const DABB = {'upomnienie wychowawcy':'up. wych.','nagana wychowawcy':'nag. wych.','upomnienie dyrektora':'up. dyr.','nagana dyrektora':'nag. dyr.'};
const MN = ['Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'];
// pola: [kolumna, etykieta, typ, domyślnie]; typ: text|number|fnum (liczba dziesiętna, opcjonalna)|date|odate (data opcjonalna)|check|ref:tabela|oref:tabela (opcjonalna)|sel:a,b,c ; x = kolumny tylko do podglądu
const poprawa = r => {
  if (r.correction_of) { const o = D.grades.find(x => x.id === r.correction_of); return 'poprawa oceny ' + (o ? o.value : '?'); }
  const c = D.grades.find(x => x.correction_of === r.id);
  if (c) return 'poprawiona (' + c.value + ')';
  return r.can_correct ? 'można poprawić' : '';
};
const discSt = r => {
  if (!r.active) { const t = D.discipline.find(x => x.id === r.converted_into); return 'przeliczone' + (t ? ' → ' + t.kind : ''); }
  if (r.kind === 'zawieszenie') return r.indefinite ? 'bezterminowo' : !r.until ? 'bez daty' : r.until >= today() ? 'trwa do ' + r.until : 'zakończone';
  if (r.kind === 'wyrzucenie ze szkoły') return 'wyrzucony';
  return 'aktywne';
};
// kary administracyjne: pomocnicze
const zl = v => (+v || 0).toFixed(2).replace('.', ',') + ' zł';
const isMoney = r => MONEY.includes(r.kind);
const pOpen = r => r.status === 'nałożona' || r.status === 'w trakcie';
const pDue = r => isMoney(r) ? Math.max(0, (+r.amount || 0) - (+r.paid || 0)) : 0;
const pSt = r => {
  if (r.status === 'wykonana') return 'wykonana' + (r.done_date ? ' (' + r.done_date + ')' : '');
  if (r.status === 'umorzona') return 'umorzona';
  return r.due && r.due < today() ? r.status + ' – po terminie' : r.status;
};
const OPT = ['note','room','description','topic','reason','details','substitute','place'];   // opcjonalne pola tekstowe
const AREQ = ['content','text'];                                                            // wymagane duże pola tekstowe
// pola wypełniane naraz dla wielu klas lub uczniów (przy dodawaniu nowego wpisu)
const MULTI = {lessons:'class_id', changes:'class_id', events:'class_id', timetable:'class_id', notes:'student_id', discipline:'student_id', penalties:'student_id'};
const T = {
 lessons:{l:'Tematy lekcji',s:['date','lesson_no'],f:[['date','Data','date'],['lesson_no','Nr lekcji','number'],['class_id','Klasa','ref:classes'],['subject_id','Przedmiot','ref:subjects'],['topic','Temat lekcji','area'],['status','Status','sel:'+LS,'odbyta'],['substitute','Nauczyciel zastępujący','text',undefined,g=>g('status')==='zastępstwo'],['note','Notatka / powód odwołania','area']]},
 changes:{l:'Zastępstwa i odwołania',t:'lessons',fl:r=>r.status!=='odbyta',s:['date','lesson_no'],f:[['date','Data','date'],['lesson_no','Nr lekcji','number'],['class_id','Klasa','ref:classes'],['subject_id','Przedmiot','ref:subjects'],['status','Status','sel:odwołana,zastępstwo','odwołana'],['substitute','Nauczyciel zastępujący','text',undefined,g=>g('status')==='zastępstwo'],['note','Powód / notatka','area']]},
 events:{l:'Terminarz',asc:1,s:['date'],f:[['kind','Rodzaj','sel:'+EK,'sprawdzian'],['date','Data','date'],['title','Tytuł','text'],['class_id','Klasa','oref:classes'],['subject_id','Przedmiot','oref:subjects',undefined,g=>ASSESS.includes(g('kind'))],['student_id','Uczeń (odpowiedź ustna)','oref:students',undefined,g=>g('kind')==='odpowiedź ustna'],['place','Miejsce','text',undefined,g=>['wycieczka','zebranie','wydarzenie'].includes(g('kind'))],['note','Opis / zakres materiału','area']]},
 grades:{l:'Oceny',s:['date'],f:[['student_id','Uczeń','ref:students'],['subject_id','Przedmiot','ref:subjects'],['kind','Rodzaj','sel:'+GK,'cząstkowa'],['category_id','Kategoria (waga)','ref:grade_categories',undefined,g=>g('kind')==='cząstkowa'],['value','Ocena','text'],['description','Za co','text'],['date','Data','date'],['can_correct','Można poprawić','check',undefined,g=>g('kind')==='cząstkowa']],x:[['Waga',r=>r.weight],['Poprawa',poprawa]]},
 discipline:{l:'Dyscyplina',s:['date','at'],f:[['student_id','Uczeń','ref:students'],['kind','Rodzaj','sel:'+DK,'upomnienie wychowawcy'],['date','Data','date'],['indefinite','Zawieszenie bezterminowe','check',undefined,g=>g('kind')==='zawieszenie'],['until','Zawieszony do','odate',undefined,g=>g('kind')==='zawieszenie'&&!g('indefinite')],['reason','Powód / opis zdarzenia','area'],['skip_rules','Nie wliczaj do automatycznych przeliczeń','check',undefined,g=>!NOCOUNT.includes(g('kind'))]],x:[['Status',discSt],['Źródło',r=>r.auto?'automatycznie':'ręcznie']]},
 penalties:{l:'Kary administracyjne',s:['date'],f:[['student_id','Uczeń','ref:students'],['kind','Rodzaj kary','sel:'+PK,'grzywna'],['date','Data nałożenia','date'],['due','Termin wykonania / zapłaty','odate'],['amount','Kwota (zł)','fnum',undefined,g=>MONEY.includes(g('kind'))],['paid','Wpłacono (zł)','fnum',0,g=>MONEY.includes(g('kind'))],['arrest_from','Od (data) – areszt / okres obowiązywania','odate',undefined,g=>PERIOD_K.includes(g('kind'))],['arrest_to','Do (data, opcjonalnie)','odate',undefined,g=>PERIOD_K.includes(g('kind'))],['hours','Czas (godz.)','fnum',undefined,g=>HOURS_K.includes(g('kind'))],['status','Status','sel:'+PS,'nałożona'],['done_date','Data wykonania','odate',undefined,g=>g('status')==='wykonana'],['reason','Powód','area'],['details','Opis kary / zadanie (np. treść pracy domowej)','area']],x:[['Do zapłaty',r=>isMoney(r)?zl(pDue(r)):''],['Stan',pSt],['Wpis',r=>{const n=caseN(r);return n>1?'wpis z '+n+' kar':''}]]},
 attendance:{l:'Frekwencja',s:['date','lesson_no'],f:[['student_id','Uczeń','ref:students'],['date','Data','date'],['lesson_no','Nr lekcji','number'],['status','Status','sel:'+STAT,'nieobecny'],['note','Uwaga / powód nieobecności','area',undefined,g=>g('status')!=='obecny']]},
 timetable:{l:'Plan lekcji',asc:1,s:['weekday','lesson_no'],f:[['weekday','Dzień','sel:'+DAYS],['lesson_no','Nr lekcji','number'],['class_id','Klasa','ref:classes'],['subject_id','Przedmiot','ref:subjects'],['room','Sala','text']]},
 notes:{l:'Uwagi i wiadomości',s:['date'],f:[['student_id','Uczeń','ref:students'],['kind','Rodzaj','sel:'+NK],['date','Data','date'],['content','Treść','area']]},
 templates:{l:'Szablony uwag i pochwał',asc:1,s:['kind','text'],f:[['kind','Rodzaj','sel:'+NK],['text','Treść szablonu','area']]},
 students:{l:'Uczniowie',asc:1,s:['last_name'],f:[['class_id','Klasa','ref:classes'],['last_name','Nazwisko','text'],['first_name','Imię','text']]},
 classes:{l:'Klasy',asc:1,s:['name'],f:[['name','Nazwa klasy','text']]},
 subjects:{l:'Przedmioty',asc:1,s:['name'],f:[['name','Nazwa przedmiotu','text']]},
 grade_categories:{l:'Kategorie ocen',asc:1,s:['name'],f:[['name','Nazwa kategorii','text'],['weight','Waga','number',1]]}
};
const TABLES = ['classes','subjects','students','timetable','lessons','grade_categories','grades','attendance','notes','discipline','penalties','events','templates','history','settings'];
const BK = ['classes','subjects','students','grade_categories','timetable','lessons','grades','attendance','notes','discipline','penalties','events','templates'];
// zależności używane do przywracania usuniętych wpisów razem z powiązanymi danymi
const DEP = {classes:[['students','class_id'],['timetable','class_id'],['lessons','class_id']],students:[['grades','student_id'],['attendance','student_id'],['notes','student_id'],['discipline','student_id'],['penalties','student_id']],subjects:[['grades','subject_id'],['timetable','subject_id'],['lessons','subject_id']],grades:[['grades','correction_of']]};
let D = {}, tab = 'start', Fl = {q:'',c:''}, month = new Date(), SC = '', SS = '', LE = [], SEM = '', unlocked = false, idle = null, lastAct = 0;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ymd = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today = () => ymd(new Date());
const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
const MAXW = () => (D.settings && D.settings[0] && D.settings[0].max_weight) || 6;
const dirLimit = () => (D.settings && D.settings[0] && D.settings[0].dir_limit) || 2;
const lbl = (t, id) => { const r = (D[t]||[]).find(x => x.id === id); return r ? (t === 'students' ? r.last_name+' '+r.first_name : t === 'grade_categories' ? r.name+' (waga '+r.weight+')' : r.name) : '—'; };
// tb: tabela podglądowa; acts[i] = [klucz_tabeli, id] dodaje przyciski Edytuj/Usuń do wiersza
const tb = (h, r, acts) => r.length ? `<div class="w"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}${acts?'<th class="np"></th>':''}</tr>${r.map((x,i)=>`<tr>${x.map(c=>`<td>${fmt(c)}</td>`).join('')}${acts&&acts[i]?`<td class="np ra"><button class="e" data-ea="${acts[i][0]}|${acts[i][1]}">Edytuj</button><button class="d" data-da="${acts[i][0]}|${acts[i][1]}">Usuń</button></td>`:''}</tr>`).join('')}</table></div>` : '<div class="w em">Brak danych.</div>';
const mean = a => a.length ? a.reduce((x,y)=>x+y,0)/a.length : null;
const f2 = v => v === null ? '—' : v.toFixed(2);
const clean = r => { const x = {...r}; delete x.owner; return x; };
const dl = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; a.click(); };

/* ---------- Dyscyplina i kary: podsumowania ---------- */
const dirNag = sid => D.discipline.filter(r => r.student_id === sid && r.kind === 'nagana dyrektora' && r.active && !r.skip_rules);
function discSum(sid) {
  const a = D.discipline.filter(r => r.student_id === sid && r.active), p = [];
  Object.entries(DABB).forEach(([k, ab]) => { const n = a.filter(r => r.kind === k).length; if (n) p.push(n + ' ' + ab); });
  if (a.some(r => r.kind === 'wyrzucenie ze szkoły')) p.push('WYRZUCONY');
  else if (a.some(r => r.kind === 'zawieszenie' && (r.indefinite || !r.until || r.until >= today()))) p.push('zawieszony');
  return p.join(', ') || '—';
}
// uczniowie, którzy osiągnęli limit nagan dyrektora i czekają na decyzję
const needDec = () => D.students.filter(s => dirNag(s.id).length >= dirLimit() && !D.discipline.some(r => r.student_id === s.id && r.active && r.kind === 'wyrzucenie ze szkoły'));
// otwarte kary administracyjne ucznia: liczba i kwota do zapłaty
function penSum(sid) {
  const o = D.penalties.filter(r => r.student_id === sid && pOpen(r));
  return o.length ? o.length + ' (' + zl(o.reduce((s, r) => s + pDue(r), 0)) + ')' : '—';
}

/* ---------- Areszt: automatyczne usprawiedliwianie nieobecności ---------- */
const ARR_NOTE = 'Usprawiedliwione: pobyt w areszcie';
// czy uczeń w danym dniu odbywa areszt (kara nieumorzona, data mieści się w przedziale od–do)
const inArrest = (sid, d) => D.penalties.some(p => p.student_id === sid && p.kind === 'areszt' && p.status !== 'umorzona' && p.arrest_from && p.arrest_from <= d && d <= (p.arrest_to || p.arrest_from));
// zamienia istniejące nieobecności ucznia z dni aresztu na usprawiedliwione; zwraca liczbę zmienionych wpisów
async function excuseArrest(sid) {
  const ps = D.penalties.filter(p => p.student_id === sid && p.kind === 'areszt' && p.status !== 'umorzona' && p.arrest_from);
  const ids = D.attendance.filter(a => a.student_id === sid && a.status === 'nieobecny' && ps.some(p => p.arrest_from <= a.date && a.date <= (p.arrest_to || p.arrest_from))).map(a => a.id);
  if (!ids.length) return 0;
  const { error } = await sb.from('attendance').update({status: 'usprawiedliwiony', note: ARR_NOTE}).in('id', ids);
  if (error) { msg('Nie udało się usprawiedliwić nieobecności z dni aresztu: ' + error.message); return 0; }
  return ids.length;
}

/* ---------- Kary administracyjne: wiele kar w jednym wpisie ---------- */
const uid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
// ile kar należy do tego samego wpisu (case_id)
const caseN = r => r.case_id ? D.penalties.filter(x => x.case_id === r.case_id).length : 1;

/* ---------- Semestry i rok szkolny (daty ustawiasz sam w zakładce „Ustawienia”) ---------- */
function semR() {
  const s = (D.settings && D.settings[0]) || {}, n = new Date(), y = n.getMonth() >= 8 ? n.getFullYear() : n.getFullYear() - 1;
  const a = s.year_start || y+'-09-01', b = s.sem2_start || (y+1)+'-02-01', c = s.year_end || (y+1)+'-08-31';
  let e = s.sem1_end;
  if (!e) { const d = new Date(b + 'T12:00:00'); d.setDate(d.getDate() - 1); e = ymd(d); }
  return {a, e, b, c, own: !!(s.year_start && s.sem1_end && s.sem2_start && s.year_end)};
}
const okSem = r => { if (!SEM || !r.date) return true; const q = semR(); return SEM === '1' ? (r.date >= q.a && r.date <= q.e) : (r.date >= q.b && r.date <= q.c); };

/* ---------- Motyw jasny / ciemny ---------- */
function setTheme(t) { document.documentElement.dataset.theme = t; ls('theme', t); }
(function () {
  const t = ls('theme');
  setTheme(t || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
})();
const toggleTheme = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

/* ---------- Modale, powiadomienia ---------- */
function modal(t, b, oc) {
  const o = document.createElement('div');
  o.className = 'ov np';
  const big = /id="bl"|id="gr2"|id="pbs"|<table/.test(b);
  o.innerHTML = `<div class="md${big ? ' lg' : ''}" role="dialog" aria-modal="true" aria-label="${esc(String(t).replace(/<[^>]*>/g, ''))}"><div class="mh"><h3>${t}</h3><button type="button" class="icb mx" aria-label="Zamknij">${ic('x', 18)}</button></div><div class="mb">${b}</div></div>`;
  o._c = oc;
  o._f = document.activeElement;
  o.onmousedown = e => { o._dn = e.target === o; };
  o.onclick = e => { if (e.target === o && o._dn) closeM(o); };
  o.querySelector('.mx').onclick = () => closeM(o);
  document.body.appendChild(o);
  document.body.classList.add('lockscroll');
  const first = o.querySelector('.mb input:not([type=checkbox]):not([type=file]),.mb select,.mb textarea');
  (first || o.querySelector('.mb button.p') || o.querySelector('.mx')).focus();
  return o;
}
function closeM(o) {
  o = o || [...document.querySelectorAll('.ov')].pop();
  if (!o) return;
  o.remove();
  if (!document.querySelector('.ov')) document.body.classList.remove('lockscroll');
  if (o._f && o._f.isConnected && o._f.focus) { try { o._f.focus(); } catch (e) {} }
  if (o._c) o._c();
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeM();
  if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'k' && unlocked) { e.preventDefault(); if (!document.querySelector('.ov')) searchModal(); }
  if (e.key === 'Tab') {
    const ov = [...document.querySelectorAll('.ov')].pop();
    if (!ov) return;
    const f = [...ov.querySelectorAll('button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled])')].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});
function msg(t) {
  const o = modal('Informacja', `<p class="mtxt">${esc(t)}</p><div class="ma"><button class="p" id="ok">OK</button></div>`);
  o.querySelector('#ok').onclick = () => closeM(o);
  o.querySelector('#ok').focus();
}
function ask(t, yes, btn = 'Tak, usuń') {
  const o = modal('Potwierdzenie', `<p class="mtxt">${esc(t)}</p><div class="ma"><button class="g" id="no">Anuluj</button><button class="${btn === 'Tak, usuń' ? 'danger' : 'p'}" id="yes">${esc(btn)}</button></div>`);
  o.querySelector('#no').onclick = () => closeM(o);
  o.querySelector('#yes').onclick = async () => { closeM(o); await yes(); };
}
function toast(t, kind = 'ok') {
  let box = document.getElementById('toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'np'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
  const x = document.createElement('div');
  x.className = 'toast ' + kind; x.textContent = t; box.appendChild(x);
  setTimeout(() => { x.classList.add('out'); setTimeout(() => x.remove(), 300); }, 3500);
}

async function load(t) {
  let q = sb.from(t).select('*');
  if (t === 'history') q = q.order('at', {ascending: false}).limit(300);
  const { data, error } = await q;
  if (error) { LE.push(t + ': ' + error.message); D[t] = D[t] || []; return; }
  D[t] = data;
}

/* ---------- PIN, autoblokada ---------- */
function pinView(m = '') {
  const cfg = sbErr || (/TWOJ-PROJEKT|TWOJ_PUBLICZNY|twojadomena/.test(SUPABASE_URL + SUPABASE_KEY + SUPABASE_EMAIL) ? 'W pliku app.js nie uzupełniono SUPABASE_URL, SUPABASE_KEY lub SUPABASE_EMAIL.' : '');
  $('#app').innerHTML = `<div class="auth"><form class="auth-card" id="lf"><span class="logo">${ic('book', 28)}</span><h1>E-dziennik</h1><p class="sub">Wpisz kod PIN, aby odblokować dziennik</p>
   <label><span class="sr">Kod PIN</span><input name="p" type="password" inputmode="text" autocomplete="current-password" placeholder="••••••" required autofocus></label>
   <label class="ck" style="justify-content:center"><input type="checkbox" id="sp">Pokaż PIN</label>
   <div class="er" role="alert">${esc(cfg || m)}</div><button class="p lg">Odblokuj</button>
   <button type="button" class="g" id="th">${ic('moon', 16)}Zmień motyw</button></form></div>`;
  $('#th').onclick = toggleTheme;
  $('#sp').onchange = e => { $('#lf').p.type = e.target.checked ? 'text' : 'password'; };
  $('#lf').onsubmit = async e => {
    e.preventDefault();
    if (!sb) return pinView(cfg);
    const btn = e.target.querySelector('button.p'); btn.disabled = true; btn.textContent = 'Logowanie…';
    try {
      const { error } = await sb.auth.signInWithPassword({ email: SUPABASE_EMAIL.trim(), password: e.target.p.value });
      if (error) {
        const t = String(error.message || '');
        return pinView(/invalid login/i.test(t) ? 'Błędny PIN albo adres e-mail konta. Sprawdź SUPABASE_EMAIL w app.js oraz hasło użytkownika w Supabase.'
          : /confirm/i.test(t) ? 'Konto nie jest potwierdzone. W Supabase (Authentication → Users) potwierdź użytkownika.'
          : /fetch|network/i.test(t) ? 'Brak połączenia z Supabase. Sprawdź SUPABASE_URL, SUPABASE_KEY i internet.'
          : 'Błąd logowania: ' + t);
      }
      await start();
    } catch (err) { pinView('Błąd: ' + (err && err.message || err)); }
  };
}
const lockMin = () => { const v = ls('lock'); return v === null ? 10 : +v; };
function arm() {
  clearTimeout(idle);
  if (unlocked && lockMin() > 0) idle = setTimeout(() => lock('Zablokowano po bezczynności.'), lockMin() * 60000);
}
async function lock(m) {
  unlocked = false; clearTimeout(idle);
  document.querySelectorAll('.ov').forEach(o => o.remove());
  document.body.classList.remove('lockscroll', 'nav-open');
  await sb.auth.signOut(); D = {}; pinView(m);
}
['click','keydown','touchstart','mousemove'].forEach(ev => addEventListener(ev, () => { if (unlocked && Date.now() - lastAct > 1000) { lastAct = Date.now(); arm(); } }, {passive: true}));
async function start() {
  LE = [];
  $('#app').innerHTML = '<div class="loading"><div class="spin"></div><p>Wczytywanie danych…</p></div>';
  await Promise.all(TABLES.map(load));
  unlocked = true; arm();
  view();
  remind();
  if (LE.length) { msg('Błąd pobierania danych: ' + LE.join('; ') + '. Czy uruchomiono aktualizacje bazy (schema_update_v4.sql, v5, v6 i v7)?'); LE = []; }
}
function pinChange() {
  const o = modal('Zmień PIN', `<form id="pf" class="mf"><label>Nowy PIN (min. 6 cyfr)<input name="a" type="password" inputmode="numeric" pattern="[0-9]{6,}" required></label>
  <label>Powtórz PIN<input name="b" type="password" inputmode="numeric" pattern="[0-9]{6,}" required></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz PIN</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#pf').onsubmit = async e => {
    e.preventDefault();
    if (e.target.a.value !== e.target.b.value) return msg('PIN-y nie są takie same.');
    const { error } = await sb.auth.updateUser({ password: e.target.a.value });
    if (error) return msg('Nie udało się zmienić PIN-u: ' + error.message);
    closeM(o); toast('PIN został zmieniony.');
  };
}

function navBadge(k) {
  const n = k === 'penalties' ? D.penalties.filter(r => pOpen(r) && r.due && r.due < today()).length : k === 'discipline' ? needDec().length : 0;
  return n ? `<em class="nb" title="Wymaga uwagi">${n}</em>` : '';
}
function view() {
  const [ttl, sub] = PT[tab] || [tab, ''];
  const nav = GROUPS.map(([g, ks]) => `<div class="ng"><div class="nt">${g}</div>${ks.map(k => `<button class="ni${k === tab ? ' on' : ''}" data-t="${k}"${k === tab ? ' aria-current="page"' : ''}>${ic(k)}<span>${PT[k][0]}</span>${navBadge(k)}</button>`).join('')}</div>`).join('');
  $('#app').innerHTML = `<div class="shell"><aside class="side np" id="side"><div class="brand"><span class="logo">${ic('book', 20)}</span><b>E-dziennik</b></div><nav aria-label="Menu główne">${nav}</nav></aside><div class="scrim np" id="scrim"></div>
  <div class="wrap"><header class="top np"><button class="icb mnu" id="mnu" aria-label="Menu">${ic('menu', 20)}</button>
   <button class="srch" id="srch">${ic('search')}<span>Szukaj w dzienniku…</span><kbd>Ctrl K</kbd></button>
   <div class="seg" role="group" aria-label="Okres">${[['', 'Rok'], ['1', 'I sem.'], ['2', 'II sem.']].map(([v, t]) => `<button data-s="${v}" class="${SEM === v ? 'on' : ''}">${t}</button>`).join('')}</div>
   <button class="icb" id="thm" title="Zmień motyw" aria-label="Zmień motyw">${ic('moon', 20)}</button>
   <button class="icb" id="dane" title="Dane i ustawienia" aria-label="Dane i ustawienia">${ic('settings', 20)}</button>
   <button class="icb" id="pinb" title="Zmień PIN" aria-label="Zmień PIN">${ic('key', 20)}</button>
   <button class="icb" id="out" title="Zablokuj" aria-label="Zablokuj">${ic('lock', 20)}</button></header>
  <div class="content"><div class="ph"><h1>${ttl}</h1><p>${sub}</p></div><main id="mn"></main></div></div></div>`;
  document.querySelectorAll('.ni').forEach(b => b.onclick = () => { tab = b.dataset.t; Fl = {q:'',c:''}; document.body.classList.remove('nav-open'); scrollTo(0, 0); view(); });
  document.querySelectorAll('.seg button').forEach(b => b.onclick = () => { SEM = b.dataset.s; view(); });
  $('#mnu').onclick = () => document.body.classList.toggle('nav-open');
  $('#scrim').onclick = () => document.body.classList.remove('nav-open');
  $('#out').onclick = () => lock();
  $('#thm').onclick = toggleTheme;
  $('#pinb').onclick = pinChange;
  $('#srch').onclick = searchModal;
  $('#dane').onclick = settingsModal;
  const m = $('#mn');
  if (tab === 'start') { m.innerHTML = startV(); bindActs(); }
  else if (tab === 'calendar') calV(m);
  else if (tab === 'stats') statsV(m);
  else if (tab === 'history') histV(m);
  else if (tab === 'settings') setV(m);
  else gen(m);
}

function setV(m) {
  const q = semR();
  m.innerHTML = `<div class="grid2">
  <section class="card"><h2>Rok szkolny i semestry</h2>${tb(['Termin','Data'], [['Początek roku szkolnego', q.a], ['Koniec I semestru', q.e], ['Początek II semestru', q.b], ['Koniec roku szkolnego', q.c]])}
   <div class="row"><span class="mu">${q.own ? 'Daty ustawione przez Ciebie.' : 'Używane są daty domyślne. Ustaw własne.'}</span><button class="p" id="sm">Ustaw daty semestrów i końca roku</button></div></section>
  <section class="card"><h2>Dyscyplina</h2><p>Limit nagan dyrektora do decyzji o zawieszeniu lub wyrzuceniu: <b>${dirLimit()}</b></p>
   <div class="row"><span class="mu">Przeliczniki: 3 / 2 / 2 (na stałe w kodzie)</span><button class="p" id="lim">Zmień limit (2 lub 3)</button></div></section>
  <section class="card"><h2>Oceny</h2><p>Maksymalna waga oceny: <b>${MAXW()}</b></p>
   <div class="row"><button class="g" id="cat">Kategorie ocen i wagi</button><button class="g" id="mw">Maksymalna waga oceny</button></div></section>
  <section class="card"><h2>Dane i bezpieczeństwo</h2><p>Kopia zapasowa, autoblokada (obecnie: ${lockMin() ? lockMin() + ' min' : 'wyłączona'}), powiadomienia i PIN.</p>
   <div class="row"><button class="g" id="dn">Kopia zapasowa i autoblokada</button><button class="g" id="pn">Zmień PIN</button></div></section></div>`;
  $('#sm').onclick = semModal;
  $('#lim').onclick = limModal;
  $('#cat').onclick = () => { tab = 'grade_categories'; Fl = {q:'',c:''}; view(); };
  $('#mw').onclick = maxModal;
  $('#dn').onclick = settingsModal;
  $('#pn').onclick = pinChange;
}

/* ---------- Edycja / usuwanie z dowolnego widoku, historia i kosz ---------- */
function bindActs() {
  document.querySelectorAll('[data-ea]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.ea.split('|'); openForm(k, id); });
  document.querySelectorAll('[data-da]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.da.split('|'); delRec(k, id); });
  document.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => decisionModal(b.dataset.dec));
}
function collect(t, id, out = []) {
  (DEP[t] || []).forEach(([dt, col]) => (D[dt] || []).filter(r => r[col] === id).forEach(r => { out.push({t: dt, row: r}); collect(dt, r.id, out); }));
  return out;
}
const desc = (t, r) => cellsOf(r, t).join(' · ').slice(0, 140);
const logH = (t, action, id, row, deps) => sb.from('history').insert({tbl: t, action, rec_id: id, label: desc(t, row), data: {row: clean(row), deps: (deps||[]).map(d => ({t: d.t, row: clean(d.row)}))}});
function delRec(key, id) {
  const t = T[key].t || key, r = (D[t]||[]).find(x => x.id === id);
  const warn = {classes:' Usunie to też powiązanych uczniów, plan, lekcje, oceny, frekwencję, uwagi, wpisy dyscyplinarne i kary.', students:' Usunie to też oceny, frekwencję, uwagi, wpisy dyscyplinarne i kary administracyjne tego ucznia.', subjects:' Usunie to też powiązane oceny, plan i lekcje.', grades:' Jeśli ocena ma poprawę, zostanie usunięta razem z nią.', discipline:' Jeśli wpis powstał z automatycznego przeliczenia, wcześniejsze wpisy znów staną się aktywne.'}[t] || '';
  ask('Na pewno usunąć ten wpis?' + warn + (t === 'penalties' && r && caseN(r) > 1 ? ' Pozostałe kary z tego wpisu zostaną zachowane.' : '') + ' Możesz go przywrócić w zakładce „Historia i kosz”.', async () => {
    const deps = collect(t, id);
    if (t === 'discipline') {
      const src = D.discipline.filter(x => x.converted_into === id);
      if (src.length) {
        const { error } = await sb.from('discipline').update({active: true, converted_into: null}).in('id', src.map(x => x.id));
        if (error) return msg('Nie udało się przywrócić wcześniejszych wpisów: ' + error.message);
      }
    }
    const { error } = await sb.from(t).delete().eq('id', id);
    if (error) return msg('Nie udało się usunąć: ' + error.message);
    if (r) await logH(t, 'usunięto', id, r, deps);
    toast('Usunięto wpis. Możesz go przywrócić w „Historia i kosz”.');
    await Promise.all(TABLES.map(load)); view();
  });
}
async function restore(h) {
  if (h.action === 'edycja') {
    const { error } = await sb.from(h.tbl).update(h.data.row).eq('id', h.rec_id);
    if (error) return msg('Nie udało się cofnąć zmiany: ' + error.message);
  } else {
    const all = [{t: h.tbl, row: h.data.row}, ...(h.data.deps || [])].sort((a, b) => (a.row.converted_into ? 1 : 0) - (b.row.converted_into ? 1 : 0));
    for (const x of all) {
      const { error } = await sb.from(x.t).upsert(x.row, {onConflict: 'id'});
      if (error) return msg('Nie udało się przywrócić: ' + error.message);
    }
  }
  await sb.from('history').delete().eq('id', h.id);
  await Promise.all(TABLES.map(load)); view(); toast('Przywrócono.');
}
function histV(m) {
  const hs = D.history || [];
  m.innerHTML = `<div class="f np"><span class="mu">Ostatnie zmiany i usunięte wpisy (do 300). Usunięte wpisy można przywrócić, a edycje cofnąć.</span><button class="g" id="hc">Wyczyść historię</button></div>
  ${hs.length ? `<div class="w"><table><tr><th>Kiedy</th><th>Tabela</th><th>Akcja</th><th>Opis</th><th class="np"></th></tr>${hs.map(h=>`<tr><td>${esc(new Date(h.at).toLocaleString('pl'))}</td><td>${esc((T[h.tbl]||{}).l||h.tbl)}</td><td>${esc(h.action)}</td><td style="white-space:normal">${esc(h.label)}</td><td class="np ra"><button class="e" data-r="${h.id}">${h.action==='edycja'?'Cofnij zmianę':'Przywróć'}</button><button class="d" data-x="${h.id}">Usuń wpis</button></td></tr>`).join('')}</table></div>` : '<div class="w empty">' + ic('history', 28) + '<b>Historia jest pusta</b><span>Tu pojawią się usunięte wpisy i edycje.</span></div>'}`;
  m.querySelectorAll('[data-r]').forEach(b => b.onclick = () => restore(hs.find(h => h.id === b.dataset.r)));
  m.querySelectorAll('[data-x]').forEach(b => b.onclick = () => ask('Usunąć ten wpis z historii? Nie będzie można go już przywrócić.', async () => { await sb.from('history').delete().eq('id', b.dataset.x); await load('history'); view(); }));
  $('#hc').onclick = () => ask('Wyczyścić całą historię? Usuniętych wpisów nie będzie można już przywrócić.', async () => {
    const { error } = await sb.from('history').delete().not('id', 'is', null);
    if (error) return msg('Nie udało się wyczyścić: ' + error.message);
    await load('history'); view();
  }, 'Tak, wyczyść');
}
// groups: [{key, rows, defs, add}]
function listModal(title, groups) {
  const any = groups.some(g => g.rows.length);
  const body = (any ? `<div class="w"><table>${groups.map(g => g.rows.map(r => `<tr><td style="white-space:normal">${esc(cellsOf(r,g.key).join(' · '))}</td><td class="ra"><button class="e" data-e="${g.key}|${r.id}">Edytuj</button><button class="d" data-d="${g.key}|${r.id}">Usuń</button></td></tr>`).join('')).join('')}</table></div>` : '<p class="mtxt mu">Brak wpisów w tym dniu.</p>')
    + `<div class="ma"><button class="g" id="cl">Zamknij</button>${groups.map((g,i)=>`<button class="p" data-a="${i}">${ic('plus', 16)}${g.add.replace(/^\+ /, '')}</button>`).join('')}</div>`;
  const o = modal(title, body);
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const g = groups[+b.dataset.a]; closeM(o); openForm(g.key, null, g.defs); });
  o.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.e.split('|'); closeM(o); openForm(k, id); });
  o.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.d.split('|'); closeM(o); delRec(k, id); });
}

/* ---------- Pulpit (z przypomnieniami) ---------- */
function startV() {
  const t = today(), tm = ymd(new Date(Date.now()+864e5)), wd = new Date().getDay(), end = ymd(new Date(Date.now()+7*864e5)), soon = ymd(new Date(Date.now()+3*864e5));
  const ch = D.lessons.filter(l => l.date === t);
  const pl = D.timetable.filter(r => r.weekday === wd).sort((a,b)=>a.lesson_no-b.lesson_no);
  const plan = pl.map(r => {
    const x = ch.find(l => l.class_id === r.class_id && l.lesson_no === r.lesson_no);
    return [r.lesson_no, lbl('subjects',r.subject_id), lbl('classes',r.class_id), r.room||'', x ? x.status + (x.topic ? ': '+x.topic : '') : '—'];
  });
  const ev = D.events.filter(e => e.date >= t && e.date <= end).sort((a,b)=>a.date.localeCompare(b.date));
  const evn = D.events.filter(e => e.date === t || e.date === tm);
  const al = txt => `<div class="al" role="status">${ic('alert', 20)}<div>${txt}</div></div>`;
  const banner = evn.length ? al(`<b>Przypomnienie:</b> ${evn.map(e=>esc((e.date===t?'dziś':'jutro')+' – '+e.kind+': '+e.title)).join('; ')}`) : '';
  const nd = needDec();
  const banner2 = nd.length ? al(`<b>Wymagana decyzja dyscyplinarna</b> (limit nagan dyrektora: ${dirLimit()}):${nd.map(s=>` ${esc(s.last_name+' '+s.first_name)} (${dirNag(s.id).length}) <button class="p sm np" data-dec="${s.id}">Podejmij decyzję</button>`).join('')}`) : '';
  const pen = D.penalties.filter(r => pOpen(r) && r.due && r.due <= soon).sort((a,b)=>a.due.localeCompare(b.due));
  const penOver = pen.filter(r => r.due < t);
  const banner3 = penOver.length ? al(`<b>Kary administracyjne po terminie:</b> ${penOver.length}. Do zapłaty łącznie: ${esc(zl(penOver.reduce((s,r)=>s+pDue(r),0)))}.`) : '';
  const ul = D.lessons.filter(l => l.status !== 'odbyta' && l.date > t && l.date <= end).sort((a,b)=>a.date.localeCompare(b.date));
  const up = ul.map(l => [l.date, l.lesson_no||'', lbl('classes',l.class_id), lbl('subjects',l.subject_id), l.status, l.note||'']);
  const gl = [...D.grades].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  const gr = gl.map(g => [g.date, lbl('students',g.student_id), lbl('subjects',g.subject_id), g.value, g.kind]);
  const nl = [...D.notes].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  const nt = nl.map(n => [n.date, lbl('students',n.student_id), n.kind, n.content]);
  const cards = [
    ['Lekcje dziś', plan.length, 'według planu zajęć', ''],
    ['Terminy w tym tygodniu', ev.length, evn.length ? evn.length + ' dziś lub jutro' : 'nic pilnego', ''],
    ['Kary otwarte', D.penalties.filter(pOpen).length, penOver.length ? penOver.length + ' po terminie' : 'wszystkie w terminie', penOver.length ? 'er' : ''],
    ['Do decyzji', nd.length, 'nagany dyrektora ≥ ' + dirLimit(), nd.length ? 'er' : '']];
  const stats = `<div class="stats">${cards.map(c => `<div class="sc ${c[3]}"><div class="v">${c[1]}</div><div class="l">${c[0]}</div><div class="s">${c[2]}</div></div>`).join('')}</div>`;
  const sec = (h, body) => `<section class="sec"><h2>${h}</h2>${body}</section>`;
  return `${banner}${banner2}${banner3}${stats}
  <div class="grid2">${sec('Dziś, ' + t + ' – lekcje', tb(['Nr','Przedmiot','Klasa','Sala','Zmiany / temat'],plan,pl.map(r=>['timetable',r.id])))}
  ${sec('Terminarz na najbliższy tydzień', tb(['Data','Rodzaj','Tytuł','Klasa','Przedmiot'],ev.map(e=>[e.date,e.kind,e.title,e.class_id?lbl('classes',e.class_id):'',e.subject_id?lbl('subjects',e.subject_id):'']),ev.map(e=>['events',e.id])))}</div>
  ${sec('Kary administracyjne: termin w ciągu 3 dni lub po terminie', tb(['Termin','Uczeń','Rodzaj','Do zapłaty','Stan'],pen.map(r=>[r.due,lbl('students',r.student_id),r.kind,isMoney(r)?zl(pDue(r)):'',pSt(r)]),pen.map(r=>['penalties',r.id])))}
  <div class="grid2">${sec('Zastępstwa i odwołania w najbliższym tygodniu', tb(['Data','Nr','Klasa','Przedmiot','Status','Notatka'],up,ul.map(l=>['lessons',l.id])))}
  ${sec('Ostatnie oceny', tb(['Data','Uczeń','Przedmiot','Ocena','Rodzaj'],gr,gl.map(g=>['grades',g.id])))}</div>
  ${sec('Ostatnie uwagi i wiadomości', tb(['Data','Uczeń','Rodzaj','Treść'],nt,nl.map(n=>['notes',n.id])))}`;
}
function remind() {
  const t = today(), tm = ymd(new Date(Date.now()+864e5));
  const ev = D.events.filter(e => e.date === t || e.date === tm);
  const pe = D.penalties.filter(p => pOpen(p) && p.due && (p.due === t || p.due === tm));
  if ((!ev.length && !pe.length) || !('Notification' in window) || Notification.permission !== 'granted' || ls('rem') === t) return;
  ls('rem', t);
  const lines = ev.map(e => (e.date === t ? 'Dziś' : 'Jutro') + ': ' + e.kind + ' ' + e.title).concat(pe.map(p => (p.due === t ? 'Dziś' : 'Jutro') + ' termin kary: ' + p.kind + ' – ' + lbl('students', p.student_id)));
  try { new Notification('E-dziennik – terminarz', {body: lines.join('\n')}); } catch (e) {}
}

/* ---------- Kalendarz miesięczny (kliknij dzień: lekcje, wydarzenia i terminy kar; dodawanie, edycja, usuwanie) ---------- */
function calV(m) {
  const y = month.getFullYear(), mo = month.getMonth(), n = new Date(y,mo+1,0).getDate(), off = (new Date(y,mo,1).getDay()+6)%7;
  let h = `<div class="bar np"><div class="bl"><button class="g" id="pm">‹ Poprzedni</button><b>${MN[mo]} ${y}</b><button class="g" id="nm">Następny ›</button></div><div class="br"><button class="g" id="pr">Drukuj / PDF</button></div></div>
  <div class="w"><table class="cal"><tr>${['Pn','Wt','Śr','Cz','Pt','So','Nd'].map(d=>`<th>${d}</th>`).join('')}</tr><tr>`;
  for (let i = 0; i < off; i++) h += '<td></td>';
  for (let d = 1; d <= n; d++) {
    const ds = ymd(new Date(y,mo,d));
    h += `<td tabindex="0" data-day="${ds}" class="${ds===today()?'td':''}"><b>${d}</b>`
      + D.events.filter(e=>e.date===ds).map(e=>`<div class="ev">★ ${esc(e.kind+': '+e.title)}</div>`).join('')
      + D.penalties.filter(p=>p.due===ds&&pOpen(p)).map(p=>`<div class="ev">⚖ termin: ${esc(p.kind+' – '+lbl('students',p.student_id))}</div>`).join('')
      + D.lessons.filter(l=>l.date===ds).sort((a,b)=>(a.lesson_no||0)-(b.lesson_no||0)).map(l =>
      `<div class="${l.status!=='odbyta'?'ch':''}">${l.lesson_no||''} ${esc(lbl('subjects',l.subject_id))} ${esc(lbl('classes',l.class_id))}${l.status!=='odbyta'?' ('+l.status+')':''}</div>`).join('') + '</td>';
    if ((off+d)%7 === 0 && d < n) h += '</tr><tr>';
  }
  m.innerHTML = h + '</tr></table></div>';
  $('#pm').onclick = () => { month = new Date(y,mo-1,1); view(); };
  $('#nm').onclick = () => { month = new Date(y,mo+1,1); view(); };
  $('#pr').onclick = () => print();
  const dayM = ds => listModal('Dzień: ' + ds, [
    {key:'lessons', rows:D.lessons.filter(l => l.date === ds).sort((a,b)=>(a.lesson_no||0)-(b.lesson_no||0)), defs:{date:ds}, add:'+ Lekcja'},
    {key:'events', rows:D.events.filter(e => e.date === ds), defs:{date:ds}, add:'+ Wydarzenie'},
    {key:'penalties', rows:D.penalties.filter(p => p.due === ds), defs:{due:ds}, add:'+ Kara (termin)'}]);
  m.querySelectorAll('td[data-day]').forEach(td => { td.onclick = () => dayM(td.dataset.day); td.onkeydown = e => { if (e.key === 'Enter') dayM(td.dataset.day); }; });
}

/* ---------- Obliczenia (oceny i poprawy liczą się wszystkie, każda ze swoją wagą; respektują wybrany semestr) ---------- */
function num(v) { let n = parseFloat(v); if (isNaN(n)) return null; if (/\+/.test(v)) n += .5; if (/-/.test(v)) n -= .25; return n; }
const subjAvg = sid => { const g = {}; D.grades.filter(r => r.student_id === sid && (r.kind||'cząstkowa') === 'cząstkowa' && okSem(r)).forEach(r => { const n = num(r.value); if (n === null) return; (g[r.subject_id] ||= {s:0,w:0}); g[r.subject_id].s += n*r.weight; g[r.subject_id].w += r.weight; }); return Object.entries(g).map(([k,v]) => [k, v.s/v.w]); };
const att = sid => { const a = D.attendance.filter(r => r.student_id === sid && okSem(r)), p = a.filter(r => r.status==='obecny'||r.status==='spóźniony').length; return {n:a.length, pct:a.length?Math.round(100*p/a.length):null, cnt:STAT.map(s=>a.filter(r=>r.status===s).length)}; };

/* ---------- Wykresy (SVG) ---------- */
const svgW = (inner, W, H, label) => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" style="width:100%;max-width:560px;height:auto">${inner}</svg>`;
function lineSvg(pts, lo, hi, label) {
  if (!pts.length) return '<div class="em">Brak danych do wykresu.</div>';
  const W = 520, H = 170, p = 30, xs = i => pts.length > 1 ? p + i*(W-2*p)/(pts.length-1) : W/2, ys = v => H-p-(v-lo)*(H-2*p)/(hi-lo);
  let g = '';
  for (let v = lo; v <= hi; v++) g += `<line x1="${p}" x2="${W-p}" y1="${ys(v)}" y2="${ys(v)}" style="stroke:var(--bd)"/><text x="${p-6}" y="${ys(v)+4}" text-anchor="end" font-size="11" style="fill:var(--mu)">${v}</text>`;
  const d = pts.map((q,i) => (i?'L':'M') + xs(i).toFixed(1) + ' ' + ys(q.y).toFixed(1)).join('');
  const dots = pts.map((q,i) => `<circle cx="${xs(i).toFixed(1)}" cy="${ys(q.y).toFixed(1)}" r="4" style="fill:var(--ac)"><title>${esc(q.t)}</title></circle>`).join('');
  return svgW(g + `<path d="${d}" fill="none" stroke-width="2" style="stroke:var(--ac)"/>` + dots, W, H, label);
}
function barSvg(items, max, label, unit) {
  if (!items.length) return '<div class="em">Brak danych do wykresu.</div>';
  const W = 520, H = 170, p = 30, bw = (W-2*p)/items.length;
  const b = items.map((q,i) => { const h = (H-2*p)*q.v/max, x = p + i*bw + bw*.15; return `<rect x="${x.toFixed(1)}" y="${(H-p-h).toFixed(1)}" width="${(bw*.7).toFixed(1)}" height="${h.toFixed(1)}" rx="3" style="fill:var(--ac)"><title>${esc(q.l+': '+q.v+(unit||''))}</title></rect><text x="${(x+bw*.35).toFixed(1)}" y="${H-p+14}" text-anchor="middle" font-size="10" style="fill:var(--mu)">${esc(String(q.l).slice(0,7))}</text>`; }).join('');
  return svgW(`<line x1="${p}" x2="${W-p}" y1="${H-p}" y2="${H-p}" style="stroke:var(--bd)"/>` + b, W, H, label);
}

/* ---------- Statystyki (z wykresami, dyscypliną, karami i kartą ucznia) ---------- */
function statsV(m) {
  if (!SC || !D.classes.find(c => c.id === SC)) SC = (D.classes[0]||{}).id || '';
  const st = D.students.filter(s => s.class_id === SC).sort((a,b)=>a.last_name.localeCompare(b.last_name,'pl'));
  const rows = st.map(s => { const a = att(s.id), av = mean(subjAvg(s.id).map(x=>x[1])); return {s, av, a, n: D.notes.filter(n=>n.student_id===s.id).length}; });
  const tot = rows.reduce((x,r)=>[x[0]+r.a.n, x[1]+(r.a.pct===null?0:Math.round(r.a.n*r.a.pct/100))],[0,0]);
  const cb = rows.filter(r => r.av !== null).map(r => ({l: r.s.last_name, v: +r.av.toFixed(2)}));
  let h = `<div class="f np"><label>Klasa<select id="sc">${D.classes.map(c=>`<option value="${c.id}"${c.id===SC?' selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
   <label>Uczeń (szczegóły)<select id="ss"><option value="">—</option>${st.map(s=>`<option value="${s.id}"${s.id===SS?' selected':''}>${esc(s.last_name+' '+s.first_name)}</option>`).join('')}</select></label><button class="g" id="pr">Drukuj / PDF</button></div>
  <h2>Klasa: ${esc(lbl('classes',SC))}</h2><p>Uczniów: <b>${st.length}</b>. Średnia klasy: <b>${f2(mean(rows.map(r=>r.av).filter(v=>v!==null)))}</b>. Frekwencja klasy: <b>${tot[0]?Math.round(100*tot[1]/tot[0])+'%':'—'}</b>.</p>
  ${tb(['Uczeń','Średnia','Frekwencja','Uwagi/wiadomości','Dyscyplina (aktywne)','Kary otwarte'], rows.map(r=>[r.s.last_name+' '+r.s.first_name, f2(r.av), r.a.pct===null?'—':r.a.pct+'%', r.n, discSum(r.s.id), penSum(r.s.id)]), rows.map(r=>['students',r.s.id]))}
  <h2>Średnie uczniów w klasie</h2><div class="w" style="padding:8px">${barSvg(cb, 6, 'Średnie uczniów w klasie')}</div>`;
  if (SS && st.find(s => s.id === SS)) {
    const a = att(SS), sa = subjAvg(SS);
    const gp = D.grades.filter(g => g.student_id === SS && (g.kind||'cząstkowa') === 'cząstkowa' && okSem(g) && num(g.value) !== null).sort((x,y)=>x.date.localeCompare(y.date)).map(g => ({y: num(g.value), t: g.date+' '+lbl('subjects',g.subject_id)+': '+g.value}));
    const am = {};
    D.attendance.filter(r => r.student_id === SS && okSem(r)).forEach(r => { const k = r.date.slice(0,7); (am[k] ||= {n:0,p:0}).n++; if (r.status === 'obecny' || r.status === 'spóźniony') am[k].p++; });
    const ab = Object.keys(am).sort().map(k => ({l: k, v: Math.round(100*am[k].p/am[k].n)}));
    const dr = D.discipline.filter(r => r.student_id === SS && okSem(r)).sort((x,y)=>x.date.localeCompare(y.date));
    const pr = D.penalties.filter(r => r.student_id === SS && okSem(r)).sort((x,y)=>x.date.localeCompare(y.date));
    h += `<h2>Uczeń: ${esc(lbl('students',SS))} <button class="p sm np" id="kt">Karta ucznia (PDF)</button></h2><p>Średnia ogólna: <b>${f2(mean(sa.map(x=>x[1])))}</b>. Frekwencja: <b>${a.pct===null?'—':a.pct+'%'}</b>. Dyscyplina (aktywne): <b>${esc(discSum(SS))}</b>. Kary otwarte: <b>${esc(penSum(SS))}</b>.</p>
    ${tb(['Przedmiot','Średnia ważona'], sa.map(x=>[lbl('subjects',x[0]), x[1].toFixed(2)]))}
    ${tb(STAT, [a.cnt])}
    ${tb(['Przedmiot','Rodzaj','Ocena'], D.grades.filter(g=>g.student_id===SS&&g.kind&&g.kind!=='cząstkowa'&&okSem(g)).map(g=>[lbl('subjects',g.subject_id),g.kind,g.value]))}
    <h2>Wpisy dyscyplinarne</h2>${tb(['Data','Rodzaj','Status','Powód'], dr.map(r=>[r.date,r.kind,discSt(r),r.reason||'']), dr.map(r=>['discipline',r.id]))}
    <h2>Kary administracyjne</h2>${tb(['Data','Rodzaj','Termin','Do zapłaty','Stan','Powód'], pr.map(r=>[r.date,r.kind,r.due||'',isMoney(r)?zl(pDue(r)):'',pSt(r),r.reason||'']), pr.map(r=>['penalties',r.id]))}
    <h2>Oceny cząstkowe w czasie</h2><div class="w" style="padding:8px">${lineSvg(gp, 1, 6, 'Oceny cząstkowe w czasie')}</div>
    <h2>Frekwencja według miesięcy (%)</h2><div class="w" style="padding:8px">${barSvg(ab, 100, 'Frekwencja według miesięcy', '%')}</div>`;
  }
  m.innerHTML = h;
  $('#sc').onchange = e => { SC = e.target.value; SS = ''; statsV(m); };
  $('#ss').onchange = e => { SS = e.target.value; statsV(m); };
  $('#pr').onclick = () => print();
  if ($('#kt')) $('#kt').onclick = () => card(SS);
  bindActs();
}
window.onafterprint = () => { document.body.classList.remove('pc'); $('#pc').innerHTML = ''; };
function card(sid) {
  const s = D.students.find(x => x.id === sid); if (!s) return;
  const a = att(sid), sa = subjAvg(sid), q = semR();
  const per = SEM === '1' ? 'I semestr (' + q.a + ' – ' + q.e + ')' : SEM === '2' ? 'II semestr (' + q.b + ' – ' + q.c + ')' : 'cały rok (' + q.a + ' – ' + q.c + ')';
  const gs = D.grades.filter(g => g.student_id === sid && okSem(g)).sort((x,y)=>x.date.localeCompare(y.date));
  $('#pc').innerHTML = `<h1>Karta ucznia: ${esc(s.last_name+' '+s.first_name)}</h1><p>Klasa: ${esc(lbl('classes',s.class_id))}. Okres: ${esc(per)}. Wydruk: ${today()}.</p>
  <h2>Średnie ważone</h2>${tb(['Przedmiot','Średnia'], sa.map(x=>[lbl('subjects',x[0]), x[1].toFixed(2)]))}<p>Średnia ogólna: ${f2(mean(sa.map(x=>x[1])))}</p>
  <h2>Oceny</h2>${tb(['Data','Przedmiot','Kategoria','Rodzaj','Ocena','Waga','Poprawa'], gs.map(g=>[g.date,lbl('subjects',g.subject_id),g.category_id?lbl('grade_categories',g.category_id):'',g.kind,g.value,g.weight,poprawa(g)]))}
  <h2>Frekwencja</h2><p>Frekwencja: ${a.pct===null?'—':a.pct+'%'}.</p>${tb(STAT,[a.cnt])}
  <h2>Dyscyplina</h2><p>Aktywne: ${esc(discSum(sid))}</p>${tb(['Data','Rodzaj','Status','Powód'], D.discipline.filter(r=>r.student_id===sid&&okSem(r)).sort((x,y)=>x.date.localeCompare(y.date)).map(r=>[r.date,r.kind,discSt(r),r.reason||'']))}
  <h2>Kary administracyjne</h2><p>Otwarte: ${esc(penSum(sid))}</p>${tb(['Data','Rodzaj','Termin','Kwota','Wpłacono','Stan','Opis'], D.penalties.filter(r=>r.student_id===sid&&okSem(r)).sort((x,y)=>x.date.localeCompare(y.date)).map(r=>[r.date,r.kind,r.due||'',isMoney(r)?zl(r.amount):'',isMoney(r)?zl(r.paid):'',pSt(r),r.details||r.reason||'']))}
  <h2>Uwagi i wiadomości</h2>${tb(['Data','Rodzaj','Treść'], D.notes.filter(n=>n.student_id===sid&&okSem(n)).sort((x,y)=>x.date.localeCompare(y.date)).map(n=>[n.date,n.kind,n.content]))}`;
  document.body.classList.add('pc');
  setTimeout(() => print(), 150);
}

/* ---------- Widoki z tabelą (dodawanie, edycja, usuwanie w modalach; filtry; eksport) ---------- */
function cell(r, f) {
  const [k,, ty] = f, v = r[k];
  if (ty === 'check') return v ? 'tak' : '';
  if (ty.startsWith('ref:') || ty.startsWith('oref:')) return v || ty.startsWith('ref:') ? lbl(ty.split(':')[1], v) : '';
  if (ty.includes('|')) return (ty.slice(4).split(',').find(o => o.startsWith(v+'|')) || '').split('|')[1] || v;
  return v ?? '';
}
const cellsOf = (r, key = tab) => { const c = T[key]; return c.f.map(f => cell(r,f)).concat((c.x||[]).map(x => x[1](r) ?? '')); };
function input(f, er, key, defs) {
  const [k, l, ty, d] = f, v = er ? er[k] : (defs && k in defs ? defs[k] : d), at = `data-f="${k}"`;
  if (ty === 'check') return `<label class="ck" ${at}><input type="checkbox" name="${k}" ${v?'checked':''}>${l}</label>`;
  if (ty === 'area') return `<label class="full" ${at}>${l}<textarea name="${k}" rows="4" ${AREQ.includes(k)?'required':''}>${esc(v ?? '')}</textarea></label>`;
  let h;
  if (ty.startsWith('ref:') || ty.startsWith('oref:')) {
    const rt = ty.split(':')[1], opt = ty.startsWith('oref:');
    h = `<select name="${k}" ${opt?'':'required'}>${opt?'<option value="">—</option>':''}${(D[rt]||[]).slice().sort((a,b)=>lbl(rt,a.id).localeCompare(lbl(rt,b.id),'pl')).map(r=>`<option value="${r.id}"${r.id===v?' selected':''}>${esc(lbl(rt,r.id))}</option>`).join('')}</select>`;
  } else if (ty.startsWith('sel:')) {
    h = `<select name="${k}">${ty.slice(4).split(',').map(o=>{const [x,t]=o.split('|');return `<option value="${esc(x)}"${String(x)===String(v)?' selected':''}>${esc(t||x)}</option>`}).join('')}</select>`;
  } else {
    const req = ty === 'date' || (ty === 'text' && !OPT.includes(k)) || (ty === 'number' && !['lessons','changes','attendance'].includes(key));
    const rng = key === 'grade_categories' && k === 'weight' ? `min="1" max="${MAXW()}"` : ty === 'fnum' ? 'step="0.01" min="0"' : '';
    h = `<input name="${k}" type="${ty==='odate'?'date':ty==='fnum'?'number':ty}" value="${esc(v ?? (ty==='date'?today():''))}" ${req?'required':''} ${rng}>`;
  }
  return `<label ${at}>${l}${h}</label>`;
}

/* ---------- Sortowanie i grupowanie (wg dodania, uczniów, klas, rodzaju…) ---------- */
const has = (c, ...ks) => ks.some(k => c.f.some(f => f[0] === k));
const clsOf = r => r.class_id || (D.students.find(s => s.id === r.student_id) || {}).class_id;
const gkey = {
  student: r => r.student_id ? lbl('students', r.student_id) : (r.last_name ? r.last_name + ' ' + r.first_name : '— bez ucznia —'),
  class: r => { const id = clsOf(r); return id ? lbl('classes', id) : '— bez klasy —'; },
  subject: r => r.subject_id ? lbl('subjects', r.subject_id) : '— bez przedmiotu —',
  kind: r => r.kind || '—',
  status: r => r.status || '—',
  month: r => (r.date || '').slice(0, 7) || '—',
  case: r => { if (!r.case_id) return 'Pojedyncze kary'; const n = caseN(r); return lbl('students', r.student_id) + ' · ' + r.date + ' · ' + n + (n === 1 ? ' kara' : n < 5 ? ' kary' : ' kar'); }
};
const added = r => String(r.created_at || r.at || '');
const sorters = {
  added: (a, b) => added(b).localeCompare(added(a)),
  added_asc: (a, b) => added(a).localeCompare(added(b)),
  date: (a, b) => String(b.date || '').localeCompare(String(a.date || '')),
  date_asc: (a, b) => String(a.date || '').localeCompare(String(b.date || '')),
  student: (a, b) => gkey.student(a).localeCompare(gkey.student(b), 'pl'),
  class: (a, b) => gkey.class(a).localeCompare(gkey.class(b), 'pl'),
  kind: (a, b) => String(a.kind || a.status || '').localeCompare(String(b.kind || b.status || ''), 'pl')
};
function sortOpts(c) {
  const o = [['','Sortuj: domyślnie'],['added','Sortuj: ostatnio dodane'],['added_asc','Sortuj: najdawniej dodane']];
  if (has(c, 'date')) o.push(['date','Sortuj: data (najnowsze)'], ['date_asc','Sortuj: data (najstarsze)']);
  if (has(c, 'student_id', 'last_name')) o.push(['student','Sortuj: uczeń A–Z']);
  if (has(c, 'class_id', 'student_id')) o.push(['class','Sortuj: klasa A–Z']);
  if (has(c, 'kind', 'status')) o.push(['kind','Sortuj: rodzaj / status']);
  return o;
}
function groupOpts(c) {
  const o = [['','Grupuj: bez grupowania']];
  if (has(c, 'student_id', 'last_name')) o.push(['student','Grupuj: uczniowie']);
  if (has(c, 'class_id', 'student_id')) o.push(['class','Grupuj: klasy']);
  if (has(c, 'subject_id')) o.push(['subject','Grupuj: przedmioty']);
  if (has(c, 'kind')) o.push(['kind','Grupuj: rodzaj']);
  if (has(c, 'status')) o.push(['status','Grupuj: status']);
  if (has(c, 'date')) o.push(['month','Grupuj: miesiące']);
  if (c === T.penalties) o.push(['case','Grupuj: wpisy (zbiorcze)']);
  return o;
}
function rowsF() {
  const c = T[tab], t = c.t || tab;
  const rs = (D[t]||[]).filter(c.fl || (() => 1)).filter(okSem).filter(r => {
    const cl = r.class_id || (D.students.find(s => s.id === r.student_id)||{}).class_id;
    return (!Fl.c || cl === undefined || cl === Fl.c) && (!Fl.q || cellsOf(r).join(' ').toLowerCase().includes(Fl.q.toLowerCase()));
  });
  if (Fl.s && sorters[Fl.s]) return rs.sort(sorters[Fl.s]);
  return rs.sort((a,b) => { for (const k of c.s) { if (a[k] === b[k]) continue; const r = (a[k] ?? '') > (b[k] ?? '') ? 1 : -1; return c.asc ? r : -r; } return 0; });
}
function gen(m) {
  const c = T[tab];
  m.innerHTML = `<div class="bar np"><div class="bl"><button class="p" id="add">${ic('plus', 16)}Dodaj wpis</button>${tab==='grades'||tab==='attendance'?'<button class="g" id="bk">Wstawianie seryjne</button>':''}${tab==='students'?'<button class="g" id="imp">Import z CSV</button>':''}${tab==='discipline'?'<button class="g" id="dec">Decyzja: zawieszenie / wyrzucenie</button>':''}</div>
  <div class="br"><label class="sf">${ic('search', 16)}<input id="q" type="search" placeholder="Szukaj w tabeli…" aria-label="Szukaj w tabeli" value="${esc(Fl.q)}"></label>
  <select id="cf" aria-label="Klasa"><option value="">Wszystkie klasy</option>${D.classes.map(x=>`<option value="${x.id}"${Fl.c===x.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select>
  <select id="so" aria-label="Sortowanie" title="Sortowanie">${sortOpts(c).map(([v,t])=>`<option value="${v}"${(Fl.s||'')===v?' selected':''}>${t}</option>`).join('')}</select>
  <select id="gb" aria-label="Grupowanie" title="Grupowanie">${groupOpts(c).map(([v,t])=>`<option value="${v}"${(Fl.g||'')===v?' selected':''}>${t}</option>`).join('')}</select>
  <button type="button" class="g" id="csv">Eksport CSV</button><button type="button" class="g" id="pr">Drukuj / PDF</button></div></div>
  <div class="rc np" id="rc"></div><div id="gr"></div><div class="w" id="tb"></div><div id="ex"></div>`;
  $('#add').onclick = () => openForm(tab, null);
  if ($('#bk')) $('#bk').onclick = tab === 'attendance' ? bulkAtt : bulk;
  if ($('#imp')) $('#imp').onclick = importStudents;
  if ($('#dec')) $('#dec').onclick = decPick;
  $('#q').oninput = e => { Fl.q = e.target.value; draw(); };
  $('#cf').onchange = e => { Fl.c = e.target.value; draw(); };
  $('#so').onchange = e => { Fl.s = e.target.value; draw(); };
  $('#gb').onchange = e => { Fl.g = e.target.value; draw(); };
  $('#csv').onclick = csv;
  $('#pr').onclick = () => print();
  draw();
}
// pole wielokrotnego wyboru (klasy lub uczniowie) – przy dodawaniu nowego wpisu
function multiHtml(f, defs) {
  const k = f[0], pre = defs && defs[k] ? [defs[k]] : [];
  if (k === 'class_id') return `<fieldset class="chk full"><legend>Klasy (zaznacz jedną lub więcej)</legend>${D.classes.slice().sort((a,b)=>a.name.localeCompare(b.name,'pl')).map(c => `<label class="ck"><input type="checkbox" name="mc" value="${c.id}"${pre.includes(c.id)?' checked':''}>${esc(c.name)}</label>`).join('')}</fieldset>`;
  return `<fieldset class="chk full"><legend>Uczniowie (zaznacz jednego lub wielu)</legend>${D.classes.slice().sort((a,b)=>a.name.localeCompare(b.name,'pl')).map(c => {
    const st = D.students.filter(s => s.class_id === c.id).sort((a,b)=>a.last_name.localeCompare(b.last_name,'pl'));
    return st.length ? `<div class="cg"><label class="ck"><input type="checkbox" data-cls="${c.id}"><b>${esc(c.name)}</b> <span class="mu">(cała klasa)</span></label><div class="cs">${st.map(s => `<label class="ck"><input type="checkbox" name="mc" value="${s.id}" data-c="${c.id}"${pre.includes(s.id)?' checked':''}>${esc(s.last_name+' '+s.first_name)}</label>`).join('')}</div></div>` : '';
  }).join('')}</fieldset>`;
}
function openForm(key, id, defs) {
  if (key === 'penalties' && !id) return penaltyForm(defs);
  const c = T[key], t = c.t || key, er = id && (D[t]||[]).find(r => r.id === id);
  if (key === 'grades' && !D.grade_categories.length) return msg('Najpierw dodaj kategorie ocen w zakładce „Kategorie ocen”.');
  const mk = !er && MULTI[key];
  const tp = key === 'notes' && D.templates.length ? `<label class="full">Szablon<select id="tpl"><option value="">— wybierz szablon —</option>${D.templates.map(x=>`<option value="${x.id}">${esc(x.kind+': '+x.text)}</option>`).join('')}</select></label>` : '';
  const dh = key === 'discipline' ? `<p class="em full hint">Możesz dodać dowolny wpis niezależnie od historii ucznia. Dodatkowe pola (np. data zawieszenia) pojawiają się po wybraniu rodzaju.</p>`
    : key === 'penalties' ? `<p class="em full hint">Pola kwoty, aresztu i czasu pojawiają się po wybraniu rodzaju kary. Uczeń w areszcie ma nieobecności z tych dni automatycznie usprawiedliwione.</p>`
    : mk ? `<p class="em full hint">Zaznaczenie kilku pozycji doda ten sam wpis każdej z nich.</p>` : '';
  const body = c.f.map(f => mk && f[0] === mk ? multiHtml(f, defs) : input(f, er, key, defs)).join('');
  const o = modal(er ? 'Edytuj wpis' : 'Dodaj wpis', `<form id="af" class="mf">${tp}${body}${dh}<div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">${er?'Zapisz zmiany':'Dodaj'}</button></div></form>`);
  const f = o.querySelector('#af');
  f.onsubmit = e => save(e, key, id);
  o.querySelector('#cx').onclick = () => closeM(o);
  // pola warunkowe: pojawiają się po wybraniu odpowiedniej opcji
  const upd = () => {
    const g = k => { const el = f.elements[k]; return !el ? undefined : el.type === 'checkbox' ? el.checked : el.value; };
    c.f.forEach(fd => {
      if (!fd[4]) return;
      const ok = !!fd[4](g), lab = f.querySelector(`[data-f="${fd[0]}"]`);
      if (!lab) return;
      lab.hidden = !ok;
      lab.querySelectorAll('input,select,textarea').forEach(x => { x.disabled = !ok; });
    });
  };
  f.addEventListener('input', upd); f.addEventListener('change', upd); upd();
  f.querySelectorAll('[data-cls]').forEach(x => x.onchange = () => f.querySelectorAll(`[data-c="${x.dataset.cls}"]`).forEach(y => { y.checked = x.checked; }));
  const sel = o.querySelector('#tpl');
  if (sel) sel.onchange = () => { const x = D.templates.find(q => q.id === sel.value); if (x) { f.elements.content.value = x.text; f.elements.kind.value = x.kind; upd(); } };
}
function draw() {
  const c = T[tab], rs = rowsF();
  const rc = $('#rc'); if (rc) rc.textContent = 'Wpisów: ' + rs.length;
  const cols = c.f.length + (c.x || []).length + 1;
  const rowHtml = r => `<tr>${cellsOf(r).map((v, i) => `<td${c.f[i] && c.f[i][2] === 'area' ? ' class="lt"' : ''}>${fmt(v)}</td>`).join('')}<td class="np ra">${tab==='penalties'?`<button class="e" data-pa="${r.id}" title="Dodaj kolejną karę do tego wpisu">+ Kara do wpisu</button>${caseN(r)>1?`<button class="d" data-pc="${r.id}" title="Usuń wszystkie kary z tego wpisu">Usuń cały wpis</button>`:''}`:''}${tab==='penalties'&&pOpen(r)?`<button class="e" data-pd="${r.id}">Wykonana</button>${isMoney(r)?`<button class="e" data-pp="${r.id}">Wpłata</button>`:''}`:''}${tab==='grades'&&r.can_correct&&!r.correction_of&&!D.grades.some(x=>x.correction_of===r.id)?`<button class="e" data-c="${r.id}">Popraw</button>`:''}<button class="e" data-e="${r.id}">Edytuj</button><button class="d" data-d="${r.id}">Usuń</button></td></tr>`;
  let body;
  if (Fl.g && gkey[Fl.g]) {
    const gs = {};
    rs.forEach(r => { (gs[gkey[Fl.g](r)] ||= []).push(r); });
    const names = Object.keys(gs).sort((a, b) => Fl.g === 'month' ? b.localeCompare(a) : a.localeCompare(b, 'pl'));
    body = names.map(n => `<tr class="gh"><td colspan="${cols}"><b>${esc(n)}</b> <span class="bd mu">${gs[n].length}</span></td></tr>` + gs[n].map(rowHtml).join('')).join('');
  } else body = rs.map(rowHtml).join('');
  $('#tb').innerHTML = rs.length ? `<table><tr>${c.f.map(f=>`<th>${f[1]}</th>`).join('')}${(c.x||[]).map(x=>`<th>${x[0]}</th>`).join('')}<th class="np"></th></tr>${body}</table>` : '<div class="empty">' + ic('plus', 28) + '<b>Brak wpisów</b><span>Dodaj pierwszy przyciskiem „Dodaj wpis”.</span></div>';
  $('#gr').innerHTML = tab === 'timetable' ? grid() : '';
  let ex = '';
  if (tab === 'grades') {
    const g = {};
    rs.filter(r => (r.kind||'cząstkowa') === 'cząstkowa').forEach(r => { const n = num(r.value); if (n === null) return; const k = r.student_id+'|'+r.subject_id; (g[k] ||= {s:0,w:0}); g[k].s += n*r.weight; g[k].w += r.weight; });
    ex = '<h2>Średnie ważone (oceny cząstkowe, poprawy liczone razem z ocenami poprawianymi)</h2>' + tb(['Uczeń','Przedmiot','Średnia'], Object.entries(g).map(([k,v]) => { const [a,b] = k.split('|'); return [lbl('students',a), lbl('subjects',b), (v.s/v.w).toFixed(2)]; }).sort((x,y)=>x[0].localeCompare(y[0],'pl')||x[1].localeCompare(y[1],'pl')));
  }
  if (tab === 'discipline') {
    const nd = needDec();
    ex = `<h2>Przeliczniki (automatyczne)</h2><div class="f np"><span>3 upomnienia wychowawcy → nagana wychowawcy. 2 nagany wychowawcy → upomnienie dyrektora. 2 upomnienia dyrektora → nagana dyrektora. ${dirLimit()} nagany dyrektora → decyzja o zawieszeniu (na czas określony lub nieokreślony) albo wyrzuceniu ze szkoły. Przeliczone wpisy zostają w historii ze statusem „przeliczone”.</span><button class="g" id="lim">Zmień limit nagan dyrektora</button></div>`
      + (nd.length ? `<h2>Wymagana decyzja</h2><div class="f alert">${nd.map(s=>`<span>${esc(s.last_name+' '+s.first_name)} (nagany dyrektora: ${dirNag(s.id).length})</span><button class="p sm np" data-dec="${s.id}">Podejmij decyzję</button>`).join(' ')}</div>` : '');
  }
  if (tab === 'penalties') {
    const op = rs.filter(pOpen), od = op.filter(r => r.due && r.due < today()), by = {};
    op.forEach(r => { (by[r.student_id] ||= {n:0,s:0}); by[r.student_id].n++; by[r.student_id].s += pDue(r); });
    ex = `<h2>Podsumowanie</h2><p>Otwarte kary: <b>${op.length}</b>. Po terminie: <b>${od.length}</b>. Do zapłaty łącznie: <b>${esc(zl(op.reduce((s,r)=>s+pDue(r),0)))}</b>.</p>`
      + (od.length ? '<h2>Po terminie</h2>' + tb(['Uczeń','Rodzaj','Termin','Do zapłaty'], od.map(r=>[lbl('students',r.student_id),r.kind,r.due,isMoney(r)?zl(pDue(r)):'']), od.map(r=>['penalties',r.id])) : '')
      + '<h2>Otwarte kary według uczniów</h2>' + tb(['Uczeń','Liczba otwartych kar','Do zapłaty'], Object.entries(by).map(([k,v]) => [lbl('students',k), v.n, zl(v.s)]).sort((x,y)=>x[0].localeCompare(y[0],'pl')));
  }
  if (tab === 'grade_categories') {
    ex = `<h2>Maksymalna waga oceny</h2><div class="f np"><span>Waga kategorii może wynosić od 1 do <b>${MAXW()}</b>.</span><button class="g" id="mw">Zmień maksymalną wagę</button></div>`;
  }
  if (tab === 'templates' && !D.templates.length) ex = '<div class="f np"><span>Brak szablonów.</span><button class="p" id="seed">Dodaj przykładowe szablony</button></div>';
  $('#ex').innerHTML = ex;
  if ($('#mw')) $('#mw').onclick = maxModal;
  if ($('#lim')) $('#lim').onclick = limModal;
  if ($('#seed')) $('#seed').onclick = async () => {
    const r = [['uwaga','Brak zeszytu lub przyborów'],['uwaga','Przeszkadza w prowadzeniu lekcji'],['uwaga','Brak zadania domowego'],['pochwała','Aktywność na lekcji'],['pochwała','Bardzo dobra praca na lekcji'],['pochwała','Pomoc koledze'],['wiadomość','Proszę o kontakt w sprawie postępów dziecka']].map(([kind,text]) => ({kind,text}));
    const { error } = await sb.from('templates').insert(r);
    if (error) return msg('Nie udało się dodać: ' + error.message);
    await load('templates'); view();
  };
  document.querySelectorAll('#tb [data-e]').forEach(b => b.onclick = () => openForm(tab, b.dataset.e));
  document.querySelectorAll('#tb [data-c]').forEach(b => b.onclick = () => correct(b.dataset.c));
  document.querySelectorAll('#tb [data-d]').forEach(b => b.onclick = () => delRec(tab, b.dataset.d));
  document.querySelectorAll('#tb [data-pd]').forEach(b => b.onclick = () => markDone(b.dataset.pd));
  document.querySelectorAll('#tb [data-pp]').forEach(b => b.onclick = () => payModal(b.dataset.pp));
  document.querySelectorAll('#tb [data-pa]').forEach(b => b.onclick = () => penaltyForm({add_to: b.dataset.pa}));
  document.querySelectorAll('#tb [data-pc]').forEach(b => b.onclick = () => delCase(b.dataset.pc));
  document.querySelectorAll('#ex [data-dec]').forEach(b => b.onclick = () => decisionModal(b.dataset.dec));
  bindActs();
  document.querySelectorAll('#gr td[data-n]').forEach(td => td.onclick = () => {
    const wd = +td.dataset.d, n = +td.dataset.n;
    listModal(['','Poniedziałek','Wtorek','Środa','Czwartek','Piątek'][wd] + ', lekcja ' + n, [{key:'timetable', rows:D.timetable.filter(r => r.weekday === wd && r.lesson_no === n && (!Fl.c || r.class_id === Fl.c)), defs:{weekday: wd, lesson_no: n, class_id: Fl.c || undefined}, add:'+ Dodaj lekcję'}]);
  });
}
function grid() {
  const rs = D.timetable.filter(r => !Fl.c || r.class_id === Fl.c);
  let h = '<tr><th></th>' + DAYS.map(d => `<th>${d.split('|')[1]}</th>`).join('') + '</tr>';
  for (let n = 1; n <= 8; n++) h += `<tr><td><b>${n}</b></td>` + [1,2,3,4,5].map(d => `<td class="gc" data-d="${d}" data-n="${n}" title="Kliknij, aby dodać, edytować lub usunąć">${rs.filter(r=>r.weekday===d&&r.lesson_no===n).map(r=>esc(lbl('subjects',r.subject_id)+(Fl.c?'':' '+lbl('classes',r.class_id))+(r.room?' (s. '+r.room+')':''))).join('<br>')}</td>`).join('') + '</tr>';
  return `<div class="w"><table>${h}</table></div>`;
}
async function save(e, key, id) {
  e.preventDefault();
  const c = T[key], t = c.t || key, o = {}, er = id && (D[t]||[]).find(r => r.id === id), mk = !id && MULTI[key];
  c.f.forEach(([k,,ty]) => {
    if (k === mk) return;
    const el = e.target.elements[k];
    if (!el || el.disabled) { o[k] = ty === 'check' ? false : null; return; }   // pola ukryte (warunkowe) nie są zapisywane
    o[k] = ty === 'check' ? el.checked : el.value === '' ? null : (ty === 'number' || ty === 'fnum' || ty.includes('|')) ? +el.value : el.value;
  });
  let ids = [null];
  if (mk) {
    ids = [...e.target.querySelectorAll('input[name=mc]:checked')].map(x => x.value);
    if (!ids.length) {
      if (c.f.find(f => f[0] === mk)[2].startsWith('oref:')) ids = [null];
      else return msg(mk === 'class_id' ? 'Zaznacz co najmniej jedną klasę.' : 'Zaznacz co najmniej jednego ucznia.');
    }
  }
  let auto = false;
  if (key === 'grades') {
    if (o.kind === 'cząstkowa') {
      const cat = D.grade_categories.find(x => x.id === o.category_id);
      if (!cat) return msg('Wybierz kategorię oceny.');
      o.weight = er && er.category_id === o.category_id ? er.weight : cat.weight;
    } else { o.category_id = null; o.weight = 1; o.can_correct = false; }
  }
  if (key === 'grade_categories' && (o.weight < 1 || o.weight > MAXW())) return msg('Waga musi mieścić się w zakresie od 1 do ' + MAXW() + '.');
  if (key === 'discipline') {
    if (o.kind === 'zawieszenie') {
      if (!o.until && !o.indefinite) return msg('Przy zawieszeniu podaj datę końca albo zaznacz zawieszenie bezterminowe.');
    } else { o.until = null; o.indefinite = false; }
  }
  if (key === 'penalties') {
    if (MONEY.includes(o.kind)) {
      if (!(o.amount > 0)) return msg('Podaj kwotę kary (większą od zera).');
      if (o.paid == null) o.paid = 0;
      if (o.paid > o.amount) return msg('Wpłacono więcej, niż wynosi kara.');
      if (o.status !== 'umorzona' && o.paid >= o.amount) o.status = 'wykonana';
      if (o.status === 'wykonana') o.paid = o.amount;
    } else { o.amount = null; o.paid = 0; }
    if (PERIOD_K.includes(o.kind)) {
      if (o.kind === 'areszt' && !o.arrest_from) return msg('Podaj datę rozpoczęcia aresztu.');
      if (o.arrest_from && o.arrest_to && o.arrest_to < o.arrest_from) return msg('Data „do” nie może być wcześniejsza niż „od”.');
    } else { o.arrest_from = null; o.arrest_to = null; }
    if (!HOURS_K.includes(o.kind)) o.hours = null;
    if (o.status === 'wykonana' && !o.done_date) o.done_date = today();
    if (o.status === 'nałożona' || o.status === 'w trakcie') o.done_date = null;
  }
  if (key === 'attendance' && o.status === 'nieobecny' && inArrest(o.student_id, o.date)) {
    o.status = 'usprawiedliwiony'; o.note = (o.note ? o.note + ' – ' : '') + ARR_NOTE; auto = true;
  }
  const out = mk ? ids.map(i => ({...o, [mk]: i})) : [o];
  const { error } = await (id ? sb.from(t).update(o).eq('id', id) : sb.from(t).insert(out));
  if (error) return msg('Nie udało się zapisać: ' + error.message);
  if (id && er) await logH(t, 'edycja', id, er);
  closeM(e.target.closest('.ov'));
  const sids = (key === 'discipline' || key === 'penalties') ? (mk ? ids : [o.student_id]) : [];
  let notes = [], ex = 0;
  if (key === 'discipline' && !o.skip_rules) for (const sid of sids) notes.push(...await applyRules(sid));
  if (key === 'penalties' && o.kind === 'areszt') {
    await load('penalties');
    for (const sid of sids) ex += await excuseArrest(sid);
    if (ex) await load('attendance');
  }
  await Promise.all([load(t), load('history')]); view();
  toast((id ? 'Zapisano zmiany.' : out.length > 1 ? 'Dodano wpisów: ' + out.length + '.' : 'Dodano wpis.')
    + (ex ? ' Nieobecności z dni aresztu (' + ex + ') oznaczono jako usprawiedliwione.' : '')
    + (auto ? ' Nieobecność usprawiedliwiona pobytem w areszcie.' : ''));
  if (notes.length) msg(notes.join(' '));
}
async function saveSet(p) {
  const s = D.settings[0];
  const { error } = await (s ? sb.from('settings').update(p).eq('owner', s.owner) : sb.from('settings').insert(p));
  if (error) { msg('Nie udało się zapisać ustawień: ' + error.message + '. Czy uruchomiono schema_update_v5.sql i schema_update_v6.sql?'); return false; }
  await load('settings'); return true;
}
function maxModal() {
  const o = modal('Maksymalna waga oceny', `<form id="mf" class="mf"><label>Waga od 1 do<input type="number" name="mx" min="1" max="50" value="${MAXW()}" required></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#mf').onsubmit = async e => {
    e.preventDefault();
    const mx = +e.target.mx.value, big = Math.max(0, ...D.grade_categories.map(x => x.weight));
    if (mx < big) return msg('Istnieje kategoria z wagą ' + big + '. Najpierw zmień jej wagę.');
    if (!(await saveSet({max_weight: mx}))) return;
    closeM(o); view(); toast('Zapisano. Maksymalna waga: ' + mx + '.');
  };
}
// Ty wyznaczasz: początek roku, koniec I semestru, początek II semestru i koniec roku szkolnego
function semModal() {
  const q = semR();
  const o = modal('Daty semestrów i końca roku', `<form id="sf" class="mf"><label>Początek roku szkolnego<input type="date" name="a" value="${q.a}" required></label>
  <label>Koniec I semestru<input type="date" name="e" value="${q.e}" required></label>
  <label>Początek II semestru<input type="date" name="b" value="${q.b}" required></label>
  <label>Koniec roku szkolnego<input type="date" name="c" value="${q.c}" required></label>
  <p class="em full hint">Wybór „I sem.” lub „II sem.” u góry ogranicza listy, średnie, statystyki i kartę ucznia do tego okresu.</p>
  <div class="ma"><button type="button" class="g" id="df">Przywróć domyślne</button><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#df').onclick = () => ask('Przywrócić domyślne daty (1 września, 1 lutego, 31 sierpnia)?', async () => {
    if (!(await saveSet({year_start: null, sem1_end: null, sem2_start: null, year_end: null}))) return;
    closeM(o); view();
  }, 'Przywróć');
  o.querySelector('#sf').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    if (!(f.a.value < f.e.value && f.e.value < f.b.value && f.b.value < f.c.value)) return msg('Daty muszą być w kolejności: początek roku, koniec I semestru, początek II semestru, koniec roku.');
    if (!(await saveSet({year_start: f.a.value, sem1_end: f.e.value, sem2_start: f.b.value, year_end: f.c.value}))) return;
    closeM(o); view(); toast('Zapisano daty semestrów i końca roku.');
  };
}

/* ---------- Kary administracyjne: szybkie akcje (wykonana, wpłata) ---------- */
function markDone(id) {
  const r = D.penalties.find(x => x.id === id);
  if (!r) return;
  ask('Oznaczyć karę „' + r.kind + '” (' + lbl('students', r.student_id) + ') jako wykonaną' + (isMoney(r) ? ' i w pełni opłaconą' : '') + '?', async () => {
    await logH('penalties', 'edycja', id, r);
    const p = {status: 'wykonana', done_date: today()};
    if (isMoney(r)) p.paid = r.amount;
    const { error } = await sb.from('penalties').update(p).eq('id', id);
    if (error) return msg('Nie udało się zapisać: ' + error.message);
    await Promise.all([load('penalties'), load('history')]); view();
    toast('Kara oznaczona jako wykonana.');
  }, 'Oznacz jako wykonaną');
}
function payModal(id) {
  const r = D.penalties.find(x => x.id === id);
  if (!r) return;
  const left = pDue(r);
  const o = modal('Wpłata: ' + esc(lbl('students', r.student_id)), `<form id="pf2" class="mf"><label>Kwota wpłaty (zł)<input type="number" name="a" step="0.01" min="0.01" max="${left}" value="${left}" required></label>
  <label>Data wpłaty<input type="date" name="d" value="${today()}" required></label>
  <p class="em full hint">Kara: ${esc(r.kind)}, kwota ${esc(zl(r.amount))}, wpłacono ${esc(zl(r.paid))}, pozostało ${esc(zl(left))}.</p>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz wpłatę</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#pf2').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, a = +f.a.value;
    if (a > left + 0.001) return msg('Wpłata nie może przekraczać kwoty pozostałej do zapłaty (' + zl(left) + ').');
    await logH('penalties', 'edycja', id, r);
    const np = Math.round(((+r.paid || 0) + a) * 100) / 100, p = {paid: np};
    if (np >= +r.amount - 0.001) { p.status = 'wykonana'; p.done_date = f.d.value; p.paid = r.amount; }
    else if (r.status === 'nałożona') p.status = 'w trakcie';
    const { error } = await sb.from('penalties').update(p).eq('id', id);
    if (error) return msg('Nie udało się zapisać wpłaty: ' + error.message);
    closeM(o); await Promise.all([load('penalties'), load('history')]); view();
    toast('Zapisano wpłatę.');
  };
}

/* ---------- Formularz: kilka kar w jednym wpisie (dla jednego lub wielu uczniów) ---------- */
function penBlock(defs) {
  return `<fieldset class="pb"><legend>Kara</legend><button type="button" class="d pbx">Usuń tę karę</button>
  <div class="mf">
   <label>Rodzaj kary<select name="kind">${PK.map(k => `<option>${esc(k)}</option>`).join('')}</select></label>
   <label>Termin wykonania / zapłaty<input type="date" name="due" value="${esc((defs && defs.due) || '')}"></label>
   <label data-w="amount">Kwota (zł)<input type="number" name="amount" step="0.01" min="0"></label>
   <label data-w="from">Od (data) – areszt / okres obowiązywania<input type="date" name="arrest_from" value="${today()}"></label>
   <label data-w="to">Do (data, opcjonalnie)<input type="date" name="arrest_to"></label>
   <label data-w="hours">Czas (godz.)<input type="number" name="hours" step="0.01" min="0"></label>
   <label class="full">Opis kary / zadanie (np. treść pracy domowej)<textarea name="details" rows="3"></textarea></label>
  </div></fieldset>`;
}
function penaltyForm(defs) {
  defs = defs || {};
  const base = defs.add_to ? D.penalties.find(r => r.id === defs.add_to) : null;
  const shared = base
    ? `<p class="mtxt full">Uczeń: <b>${esc(lbl('students', base.student_id))}</b>, data nałożenia: <b>${esc(base.date)}</b>. Dodajesz kolejne kary do tego samego wpisu.</p>`
    : `${multiHtml(['student_id'], defs)}<label>Data nałożenia<input type="date" name="date" value="${today()}" required></label><label class="full">Powód / opis zdarzenia<textarea name="reason" rows="3"></textarea></label>`;
  const o = modal(base ? 'Dodaj kary do wpisu' : 'Dodaj kary (jeden wpis, kilka kar)', `<form id="pnf" class="mf">${shared}
    <h4 class="full pbh">Kary w tym wpisie</h4><div class="full" id="pbs"></div>
    <button type="button" class="g full" id="pba">${ic('plus', 16)}Dodaj kolejną karę</button>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz kary</button></div></form>`);
  const f = o.querySelector('#pnf'), box = o.querySelector('#pbs');
  const updB = b => {
    const k = b.querySelector('[name=kind]').value, vis = {amount: MONEY.includes(k), from: PERIOD_K.includes(k), to: PERIOD_K.includes(k), hours: HOURS_K.includes(k)};
    b.querySelectorAll('[data-w]').forEach(l => { const ok = vis[l.dataset.w]; l.hidden = !ok; l.querySelectorAll('input').forEach(x => { x.disabled = !ok; }); });
  };
  const renum = () => { const bs = box.querySelectorAll('.pb'); bs.forEach((b, i) => { b.querySelector('legend').textContent = 'Kara ' + (i + 1); b.querySelector('.pbx').hidden = bs.length < 2; }); };
  const addB = () => {
    const w = document.createElement('div'); w.innerHTML = penBlock(defs);
    const b = w.firstElementChild; box.appendChild(b);
    b.addEventListener('input', () => updB(b)); b.addEventListener('change', () => updB(b));
    b.querySelector('.pbx').onclick = () => { b.remove(); renum(); };
    updB(b); renum();
  };
  addB();
  o.querySelector('#pba').onclick = addB;
  f.querySelectorAll('[data-cls]').forEach(x => x.onchange = () => f.querySelectorAll(`[data-c="${x.dataset.cls}"]`).forEach(y => { y.checked = x.checked; }));
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    let sids, date, reason;
    if (base) { sids = [base.student_id]; date = base.date; reason = base.reason; }
    else {
      sids = [...f.querySelectorAll('input[name=mc]:checked')].map(x => x.value);
      if (!sids.length) return msg('Zaznacz co najmniej jednego ucznia.');
      date = f.elements.date.value; reason = f.elements.reason.value || null;
    }
    const items = [];
    for (const b of box.querySelectorAll('.pb')) {
      const g = n => { const el = b.querySelector(`[name=${n}]`); return !el || el.disabled || el.value === '' ? null : el.value; };
      const kind = g('kind'), num2 = n => g(n) === null ? null : +g(n);
      const it = {kind, due: g('due'), amount: num2('amount'), hours: num2('hours'), arrest_from: g('arrest_from'), arrest_to: g('arrest_to'), details: g('details')};
      if (MONEY.includes(kind) && !(it.amount > 0)) return msg('Kara „' + kind + '”: podaj kwotę większą od zera.');
      if (kind === 'areszt' && !it.arrest_from) return msg('Areszt: podaj datę rozpoczęcia.');
      if (it.arrest_from && it.arrest_to && it.arrest_to < it.arrest_from) return msg('Kara „' + kind + '”: data „do” nie może być wcześniejsza niż „od”.');
      items.push(it);
    }
    const rows = [];
    sids.forEach(sid => {
      const cid = base ? (base.case_id || uid()) : uid();
      if (base && !base.case_id) base.case_id = cid;
      items.forEach(it => rows.push({student_id: sid, date, reason, kind: it.kind, due: it.due, amount: MONEY.includes(it.kind) ? it.amount : null, paid: 0, hours: it.hours, status: 'nałożona', details: it.details, arrest_from: it.arrest_from, arrest_to: it.arrest_to, case_id: cid}));
    });
    if (base && base.case_id) { const { error: e0 } = await sb.from('penalties').update({case_id: base.case_id}).eq('id', base.id); if (e0) return msg('Nie udało się połączyć kar w jeden wpis: ' + e0.message); }
    const { error } = await sb.from('penalties').insert(rows);
    if (error) return msg('Nie udało się zapisać: ' + error.message);
    closeM(o);
    let ex = 0;
    if (items.some(it => it.kind === 'areszt')) { await load('penalties'); for (const sid of sids) ex += await excuseArrest(sid); if (ex) await load('attendance'); }
    await Promise.all([load('penalties'), load('history')]); view();
    toast('Dodano kar: ' + rows.length + (sids.length > 1 ? ' (uczniów: ' + sids.length + ')' : '') + '.' + (ex ? ' Nieobecności z dni aresztu (' + ex + ') oznaczono jako usprawiedliwione.' : ''));
  };
}
// usuwa wszystkie kary należące do jednego wpisu
function delCase(id) {
  const r = D.penalties.find(x => x.id === id);
  if (!r || !r.case_id) return;
  const rows = D.penalties.filter(x => x.case_id === r.case_id);
  ask('Usunąć cały wpis, czyli wszystkie kary (' + rows.length + ') ucznia ' + lbl('students', r.student_id) + ' z dnia ' + r.date + '? Możesz je przywrócić w zakładce „Historia i kosz”.', async () => {
    const { error } = await sb.from('penalties').delete().eq('case_id', r.case_id);
    if (error) return msg('Nie udało się usunąć: ' + error.message);
    for (const x of rows) await logH('penalties', 'usunięto', x.id, x, []);
    toast('Usunięto cały wpis (kar: ' + rows.length + ').');
    await Promise.all(TABLES.map(load)); view();
  });
}

/* ---------- Dyscyplina: automatyczne przeliczniki, limit, decyzje ---------- */
// Po dodaniu/edycji wpisu: 3 upomnienia wychowawcy → nagana wychowawcy, 2 nagany wychowawcy → upomnienie dyrektora,
// 2 upomnienia dyrektora → nagana dyrektora (łańcuchowo). Nagany dyrektora tylko zgłaszają potrzebę decyzji.
async function applyRules(sid) {
  const out = [];
  await load('discipline');
  for (let guard = 0; guard < 10; guard++) {
    let changed = false;
    for (const [k, n, to] of RULES) {
      const src = D.discipline.filter(r => r.student_id === sid && r.kind === k && r.active && !r.skip_rules).sort((a, b) => a.date.localeCompare(b.date) || String(a.at).localeCompare(String(b.at)));
      if (src.length >= n) {
        const use = src.slice(0, n), d = use.map(r => r.date).sort().pop();
        const { data, error } = await sb.from('discipline').insert({student_id: sid, kind: to, date: d, reason: 'Automatycznie: ' + n + ' × ' + k, auto: true}).select().single();
        if (error) { msg('Nie udało się wykonać przeliczenia: ' + error.message); return out; }
        const { error: e2 } = await sb.from('discipline').update({active: false, converted_into: data.id}).in('id', use.map(r => r.id));
        if (e2) { msg('Nie udało się oznaczyć przeliczonych wpisów: ' + e2.message); return out; }
        out.push('Automatyczne przeliczenie: ' + n + ' × ' + k + ' → ' + to + '.');
        await load('discipline'); changed = true; break;
      }
    }
    if (!changed) break;
  }
  const cnt = dirNag(sid).length;
  if (cnt >= dirLimit()) out.push('Uczeń ' + lbl('students', sid) + ' ma nagany dyrektora: ' + cnt + ' (limit: ' + dirLimit() + '). Wymagana decyzja: zawieszenie (na czas określony lub nieokreślony) albo wyrzucenie ze szkoły.');
  return out;
}
function limModal() {
  const o = modal('Limit nagan dyrektora', `<form id="lf2" class="mf"><label class="full">Decyzja o zawieszeniu lub wyrzuceniu po<select name="n"><option value="2"${dirLimit()===2?' selected':''}>2 naganach dyrektora</option><option value="3"${dirLimit()===3?' selected':''}>3 naganach dyrektora</option></select></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#lf2').onsubmit = async e => {
    e.preventDefault();
    if (!(await saveSet({dir_limit: +e.target.n.value}))) return;
    closeM(o); view();
  };
}
function decPick() {
  if (!D.students.length) return msg('Najpierw dodaj uczniów.');
  const o = modal('Decyzja dyscyplinarna', `<form id="dp" class="mf"><label class="full">Uczeń<select name="s" required>${D.students.slice().sort((a,b)=>lbl('students',a.id).localeCompare(lbl('students',b.id),'pl')).map(s=>`<option value="${s.id}">${esc(lbl('students',s.id))} (nagany dyrektora: ${dirNag(s.id).length})</option>`).join('')}</select></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Dalej</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#dp').onsubmit = e => { e.preventDefault(); const id = e.target.s.value; closeM(o); decisionModal(id); };
}
// Zawieszenie na czas określony / nieokreślony albo wyrzucenie ze szkoły; opcjonalnie zamyka aktywne nagany dyrektora
function decisionModal(sid) {
  const cnt = dirNag(sid).length;
  const o = modal('Decyzja: ' + esc(lbl('students', sid)), `<form id="df2" class="mf"><label>Decyzja<select name="t"><option value="zaw">Zawieszenie na czas określony</option><option value="bez">Zawieszenie na czas nieokreślony</option><option value="wyr">Wyrzucenie ze szkoły</option></select></label>
  <label>Data decyzji<input type="date" name="date" value="${today()}" required></label>
  <label id="du">Zawieszony do<input type="date" name="until"></label>
  <label class="full">Powód<textarea name="reason" rows="3"></textarea></label>
  <label class="ck full"><input type="checkbox" name="cons" ${cnt?'checked':''}>Zamknij aktywne nagany dyrektora tego ucznia (${cnt}) jako przeliczone na tę decyzję</label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz decyzję</button></div></form>`);
  const f = o.querySelector('#df2');
  const tg = () => { o.querySelector('#du').style.display = f.t.value === 'zaw' ? '' : 'none'; };
  f.t.onchange = tg; tg();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    if (f.t.value === 'zaw' && !f.until.value) return msg('Podaj datę końca zawieszenia na czas określony.');
    const row = {student_id: sid, kind: f.t.value === 'wyr' ? 'wyrzucenie ze szkoły' : 'zawieszenie', date: f.date.value, reason: f.reason.value || null, until: f.t.value === 'zaw' ? f.until.value : null, indefinite: f.t.value === 'bez'};
    const { data, error } = await sb.from('discipline').insert(row).select().single();
    if (error) return msg('Nie udało się zapisać decyzji: ' + error.message);
    if (f.cons.checked && cnt) {
      const { error: e2 } = await sb.from('discipline').update({active: false, converted_into: data.id}).in('id', dirNag(sid).map(r => r.id));
      if (e2) return msg('Decyzję zapisano, ale nie udało się zamknąć nagan: ' + e2.message);
    }
    closeM(o); await load('discipline'); view(); toast('Zapisano decyzję: ' + row.kind + '.');
  };
}

/* ---------- Poprawa oceny (jednorazowa, tylko gdy zaznaczono „Można poprawić”) ---------- */
function correct(id) {
  const g = D.grades.find(x => x.id === id);
  if (!g || !g.can_correct || g.correction_of || D.grades.some(x => x.correction_of === id)) return msg('Tej oceny nie można już poprawić.');
  const o = modal('Popraw ocenę', `<p class="mtxt">${esc(lbl('students',g.student_id))}, ${esc(lbl('subjects',g.subject_id))}: ocena <b>${esc(g.value)}</b> (waga ${g.weight}). Poprawa doda drugą ocenę, obie będą liczone do średniej.</p><br>
  <form id="cf2" class="mf"><label>Nowa ocena<input name="value" required></label><label>Za co<input name="description" value="${esc(g.description||'')}"></label><label>Data<input name="date" type="date" value="${today()}" required></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Dodaj poprawę</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#cf2').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    const { error } = await sb.from('grades').insert({student_id:g.student_id, subject_id:g.subject_id, category_id:g.category_id, kind:g.kind, weight:g.weight, value:f.value.value, description:f.description.value||null, date:f.date.value, can_correct:false, correction_of:g.id});
    if (error) return msg('Nie udało się zapisać: ' + error.message);
    closeM(o); await load('grades'); view(); toast('Dodano poprawę oceny.');
  };
}

/* ---------- Wstawianie seryjne ocen (te same dla wszystkich albo osobno) ---------- */
function bulk() {
  if (!D.classes.length || !D.students.length) return msg('Najpierw dodaj klasę i uczniów.');
  if (!D.grade_categories.length || !D.subjects.length) return msg('Najpierw dodaj przedmioty oraz kategorie ocen.');
  const opt = (t) => D[t].map(x => `<option value="${x.id}">${esc(lbl(t,x.id))}</option>`).join('');
  const o = modal('Seryjne wstawianie ocen', `<form id="bf" class="mf">
    <label>Klasa<select name="cls">${opt('classes')}</select></label><label>Data<input name="date" type="date" value="${today()}" required></label>
    <label>Przedmiot<select name="subject_id" required>${opt('subjects')}</select></label>
    <label>Rodzaj<select name="kind">${GK.map(k=>`<option>${k}</option>`).join('')}</select></label>
    <label id="bcat">Kategoria (waga)<select name="category_id" required>${opt('grade_categories')}</select></label>
    <label class="ck" id="bcc"><input type="checkbox" name="can_correct">Można poprawić</label>
    <label class="full">Za co<textarea name="description" rows="2"></textarea></label>
    <label>Tryb<select name="mode"><option value="same">Ta sama ocena dla wszystkich</option><option value="each">Osobno dla każdego ucznia</option></select></label>
    <label id="gl">Ocena<input name="gv" type="text"></label>
    <div class="w full" id="bl"></div>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Wstaw</button></div></form>`);
  const f = o.querySelector('#bf');
  const list = () => {
    const st = D.students.filter(s => s.class_id === f.cls.value).sort((a,b)=>a.last_name.localeCompare(b.last_name,'pl'));
    o.querySelector('#bl').innerHTML = st.length ? `<table><tr><th></th><th>Uczeń</th><th class="iv">Ocena</th></tr>${st.map(s=>`<tr data-s="${s.id}"><td><input type="checkbox" class="ic" checked></td><td>${esc(s.last_name+' '+s.first_name)}</td><td class="iv"><input class="vi" type="text"></td></tr>`).join('')}</table>` : '<div class="em">Brak uczniów w tej klasie.</div>';
  };
  const mode = () => { const same = f.mode.value === 'same'; o.querySelector('#bl').classList.toggle('same', same); o.querySelector('#gl').style.display = same ? '' : 'none'; };
  const kd = () => { const par = f.kind.value === 'cząstkowa'; ['#bcat', '#bcc'].forEach(s => { const l = o.querySelector(s); l.hidden = !par; l.querySelectorAll('input,select').forEach(x => { x.disabled = !par; }); }); };
  f.cls.onchange = list; f.mode.onchange = mode; f.kind.onchange = kd; list(); mode(); kd();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const same = f.mode.value === 'same', rows = [], par = f.kind.value === 'cząstkowa', cat = par ? D.grade_categories.find(x => x.id === f.category_id.value) : null;
    o.querySelectorAll('#bl tr[data-s]').forEach(tr => {
      if (!tr.querySelector('.ic').checked) return;
      const v = same ? f.gv.value : tr.querySelector('.vi').value;
      if (v === '') return;
      rows.push({student_id:tr.dataset.s, subject_id:f.subject_id.value, category_id:cat?cat.id:null, kind:f.kind.value, value:v, weight:cat?cat.weight:1, description:f.description.value||null, date:f.date.value, can_correct:par?f.can_correct.checked:false});
    });
    if (!rows.length) return msg('Nie wpisano żadnych wartości.');
    const { error } = await sb.from('grades').insert(rows);
    if (error) return msg('Nie udało się zapisać: ' + error.message);
    closeM(o); await load('grades'); view(); toast('Dodano wpisów: ' + rows.length + '.');
  };
}

/* ---------- Wstawianie seryjne frekwencji (cała klasa naraz; istniejące wpisy są aktualizowane) ---------- */
function bulkAtt() {
  if (!D.classes.length || !D.students.length) return msg('Najpierw dodaj klasę i uczniów.');
  const o = modal('Seryjne wstawianie frekwencji', `<form id="ba" class="mf">
    <label>Klasa<select name="cls">${D.classes.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></label>
    <label>Data<input name="date" type="date" value="${today()}" required></label>
    <label>Nr lekcji<input name="ln" type="number" min="1" placeholder="opcjonalnie"></label>
    <label>Ustaw wszystkim<select name="all">${STAT.map(s => `<option${s === 'obecny' ? ' selected' : ''}>${s}</option>`).join('')}</select></label>
    <label class="full">Uwaga dla nieobecnych, spóźnionych i usprawiedliwionych (opcjonalnie)<textarea name="note" rows="3"></textarea></label>
    <div class="w full" id="bl"></div>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz frekwencję</button></div></form>`);
  const f = o.querySelector('#ba');
  const list = () => {
    const st = D.students.filter(s => s.class_id === f.cls.value).sort((a,b)=>a.last_name.localeCompare(b.last_name,'pl'));
    const ln = f.ln.value ? +f.ln.value : null;
    o.querySelector('#bl').innerHTML = st.length ? `<table><tr><th>Uczeń</th><th>Status</th></tr>${st.map(s => {
      const ex = D.attendance.find(r => r.student_id === s.id && r.date === f.date.value && (r.lesson_no ?? null) === ln), v = ex ? ex.status : f.all.value;
      return `<tr data-s="${s.id}"${ex ? ` data-id="${ex.id}"` : ''}><td>${esc(s.last_name+' '+s.first_name)}${ex ? ' <span class="bd mu">już wpisano</span>' : ''}${inArrest(s.id, f.date.value) ? ' <span class="bd wa">areszt</span>' : ''}</td><td><select class="st">${STAT.map(x => `<option${x === v ? ' selected' : ''}>${x}</option>`).join('')}</select></td></tr>`;
    }).join('')}</table>` : '<div class="em">Brak uczniów w tej klasie.</div>';
  };
  f.cls.onchange = list; f.date.onchange = list; f.ln.onchange = list;
  f.all.onchange = () => o.querySelectorAll('#bl select.st').forEach(x => { x.value = f.all.value; });
  list();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const d = f.date.value, ln = f.ln.value ? +f.ln.value : null, ins = [], upd = [];
    let auto = 0;
    o.querySelectorAll('#bl tr[data-s]').forEach(tr => {
      const sid = tr.dataset.s;
      let st = tr.querySelector('.st').value, note = st !== 'obecny' ? (f.note.value || null) : null;
      if (st === 'nieobecny' && inArrest(sid, d)) { st = 'usprawiedliwiony'; note = (note ? note + ' – ' : '') + ARR_NOTE; auto++; }
      const row = {student_id: sid, date: d, lesson_no: ln, status: st, note};
      if (tr.dataset.id) upd.push({...row, id: tr.dataset.id}); else ins.push(row);
    });
    if (!ins.length && !upd.length) return msg('Brak uczniów do zapisania.');
    if (ins.length) { const { error } = await sb.from('attendance').insert(ins); if (error) return msg('Nie udało się zapisać: ' + error.message); }
    if (upd.length) { const { error } = await sb.from('attendance').upsert(upd, {onConflict: 'id'}); if (error) return msg('Nie udało się zaktualizować: ' + error.message); }
    closeM(o); await load('attendance'); view();
    toast('Zapisano frekwencję: ' + (ins.length + upd.length) + ' uczniów.' + (auto ? ' Usprawiedliwiono pobytem w areszcie: ' + auto + '.' : ''));
  };
}

/* ---------- Import uczniów z CSV ---------- */
function importStudents() {
  if (!D.classes.length) return msg('Najpierw dodaj klasę.');
  const o = modal('Import uczniów z pliku CSV', `<form id="if" class="mf"><label>Klasa<select name="cls" required>${D.classes.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
  <label>Kolejność kolumn<select name="ord"><option value="ln">Nazwisko; Imię</option><option value="fn">Imię; Nazwisko</option></select></label>
  <label class="full">Plik CSV lub TXT<input type="file" name="file" accept=".csv,.txt,text/csv,text/plain"></label>
  <label class="full">Albo wklej listę (jeden uczeń w wierszu, kolumny rozdzielone średnikiem, przecinkiem lub tabulatorem)<textarea name="txt" placeholder="Kowalski;Jan&#10;Nowak;Anna"></textarea></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Importuj</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#if').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    let txt = f.txt.value;
    if (f.file.files[0]) txt = await f.file.files[0].text();
    const rows = [];
    txt.replace(/^\ufeff/, '').split(/\r?\n/).forEach((ln, i) => {
      const p = ln.split(/[;,\t]/).map(x => x.trim().replace(/^"|"$/g, '')).filter(Boolean);
      if (p.length < 2 || (i === 0 && /nazwisko|imi[ęe]/i.test(ln))) return;
      rows.push({class_id: f.cls.value, last_name: f.ord.value === 'ln' ? p[0] : p[1], first_name: f.ord.value === 'ln' ? p[1] : p[0]});
    });
    if (!rows.length) return msg('Nie znaleziono żadnych uczniów. Użyj formatu „Nazwisko;Imię” w każdym wierszu.');
    const { error } = await sb.from('students').insert(rows);
    if (error) return msg('Nie udało się zaimportować: ' + error.message);
    closeM(o); await load('students'); view(); toast('Zaimportowano uczniów: ' + rows.length + '.');
  };
}

/* ---------- Szukaj w całym dzienniku (Ctrl+K) ---------- */
function searchModal() {
  const o = modal('Szukaj w całym dzienniku', '<label>Szukaj<input id="gs" placeholder="Nazwisko, przedmiot, temat, powód…"></label><div id="gr2"></div><div class="ma"><button class="g" id="cl">Zamknij</button></div>');
  const run = () => {
    const q = o.querySelector('#gs').value.trim().toLowerCase(), box = o.querySelector('#gr2');
    if (q.length < 2) { box.innerHTML = '<p class="mtxt mu">Wpisz co najmniej 2 znaki.</p>'; return; }
    const out = [];
    for (const k of Object.keys(T)) { if (k === 'changes') continue; for (const r of (D[k] || [])) { const t = cellsOf(r, k).join(' · '); if (t.toLowerCase().includes(q)) out.push([k, r.id, t]); } }
    box.innerHTML = out.length ? `<br><div class="w"><table>${out.slice(0,60).map(x=>`<tr><td><span class="bd in">${esc(T[x[0]].l)}</span></td><td style="white-space:normal">${esc(x[2])}</td><td class="ra"><button class="e" data-e="${x[0]}|${x[1]}">Edytuj</button></td></tr>`).join('')}</table></div>${out.length>60?'<p class="mtxt mu">Pokazano 60 z '+out.length+'. Zawęź wyszukiwanie.</p>':''}` : '<p class="mtxt mu">Brak wyników.</p>';
    box.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.e.split('|'); closeM(o); openForm(k, id); });
  };
  o.querySelector('#gs').oninput = run; run();
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelector('#gs').focus();
}

/* ---------- Dane i ustawienia: kopia zapasowa, autoblokada, rok szkolny, powiadomienia ---------- */
function settingsModal() {
  const lm = lockMin();
  const o = modal('Dane i ustawienia', `<div class="mf">
   <button class="g" id="bx">Eksportuj kopię zapasową (JSON)</button>
   <label>Importuj kopię zapasową (JSON)<input type="file" id="bi" accept=".json,application/json"></label>
   <label>Autoblokada po bezczynności<select id="lk">${[[0,'wyłączona'],[5,'5 minut'],[10,'10 minut'],[15,'15 minut'],[30,'30 minut'],[60,'60 minut']].map(([v,t])=>`<option value="${v}"${v===lm?' selected':''}>${t}</option>`).join('')}</select></label>
   <button class="g" id="sm">Daty semestrów i końca roku</button>
   <button class="g" id="nt">Włącz powiadomienia o terminach</button>
   <p class="em full hint">Powiadomienia (terminarz i terminy kar) pojawiają się po otwarciu aplikacji (dziś i jutro). Kopia zapasowa nie zawiera historii zmian.</p>
   <div class="ma"><button class="g" id="cl">Zamknij</button></div></div>`);
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelector('#bx').onclick = () => { const x = {version: 7, at: new Date().toISOString(), data: {}}; BK.forEach(t => x.data[t] = D[t] || []); dl('e-dziennik-kopia-' + today() + '.json', JSON.stringify(x), 'application/json'); };
  o.querySelector('#bi').onchange = e => { if (e.target.files[0]) { closeM(o); backupImport(e.target.files[0]); } };
  o.querySelector('#lk').onchange = e => { ls('lock', e.target.value); arm(); };
  o.querySelector('#sm').onclick = () => { closeM(o); semModal(); };
  o.querySelector('#nt').onclick = async () => {
    if (!('Notification' in window)) return msg('Ta przeglądarka nie obsługuje powiadomień.');
    const p = await Notification.requestPermission();
    msg(p === 'granted' ? 'Powiadomienia włączone.' : 'Powiadomienia nie zostały włączone.');
  };
}
async function backupImport(file) {
  let j;
  try { j = JSON.parse(await file.text()); } catch (e) { return msg('To nie jest poprawny plik kopii.'); }
  if (!j.data) return msg('To nie jest plik kopii e-dziennika.');
  ask('Zaimportować kopię? Wpisy o tych samych identyfikatorach zostaną nadpisane, pozostałe wpisy zostaną zachowane.', async () => {
    let n = 0;
    for (const t of BK) {
      const rows = (j.data[t] || []).map(clean);
      if (!rows.length) continue;
      const fk = {grades: 'correction_of', discipline: 'converted_into'}[t];
      const parts = fk ? [rows.filter(r => !r[fk]), rows.filter(r => r[fk])] : [rows];
      for (const p of parts) for (let i = 0; i < p.length; i += 300) {
        const { error } = await sb.from(t).upsert(p.slice(i, i + 300), {onConflict: 'id'});
        if (error) return msg('Import przerwany na tabeli ' + t + ': ' + error.message);
        n += Math.min(300, p.length - i);
      }
    }
    await Promise.all(TABLES.map(load)); view(); toast('Zaimportowano rekordów: ' + n + '.');
  }, 'Importuj');
}

function csv() {
  const c = T[tab], q = s => '"' + String(s).replace(/"/g,'""') + '"';
  const txt = [c.f.map(f => q(f[1])).concat((c.x||[]).map(x => q(x[0]))).join(';'), ...rowsF().map(r => cellsOf(r).map(q).join(';'))].join('\n');
  dl(tab + '.csv', '\ufeff' + txt, 'text/csv');
}
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('./sw.js').catch(() => {});
pinView();
