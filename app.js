// === USTAWIENIA: wklej dane ze Supabase (Project Settings -> API) ===
const SUPABASE_URL = 'https://xbotwmirenikikfzmilh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_CZMSuI07O1k4k9J6CUQJVQ_da1rHXlY';
// Konto, na które loguje PIN (utwórz je w Supabase: Authentication -> Users; hasło tego konta = Twój PIN)
const SUPABASE_EMAIL = 'filipgluch1305@gmail.com';
// ====================================================================
// ---------- Wersja aplikacji: v1.XX.XX (XX pierwsze = funkcje, XX drugie = poprawki) ----------
const APP_VERSION = 'v1.01.00';
const CHANGELOG = [
  {v: 'v1.01.00', d: '2026-12-07', items: [
    'Nowy moduł Sąd Szkolny: odwołania od kar administracyjnych, uwag, upomnień i nagan (wychowawcy i dyrektora), zawieszeń i wyrzuceń. Odwołanie wnosisz w imieniu ucznia, a jako sędzia umarzasz, łagodzisz albo nic nie zmieniasz. Wyrok można wydrukować i cofnąć.',
    'Plan lekcji: widok tygodniowy, w którym każdy tydzień może być inny (własny plan tygodnia, kopiowanie planu na kolejne tygodnie, tygodnie A/B). Plan domyślny jest wzorcem.',
    'Zastępstwa i odwołania: szybkie odwoływanie lekcji i zastępstwa na cały okres (np. przerwa świąteczna lub wielkanocna), z możliwością anulowania.',
    'Tematy lekcji: grupowanie klasa → przedmiot, numer kolejny tematu, filtr przedmiotu i brakujących tematów, wpisywanie tematów z planu dnia.',
    'Szybsze wprowadzanie danych: przycisk „Dodaj” (skrót Alt+N), „Dodaj i następny”, „Kopiuj” wpis, zapamiętywanie ostatniej klasy i przedmiotu, zwijanie grup w tabelach.',
    'Numer wersji aplikacji widoczny w menu, na ekranie PIN i w ustawieniach.'
  ]}
];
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
 alert:'M12 9v4M12 17h.01M10.3 3.9L2.4 18a2 2 0 001.7 3h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  court:'M12 3v18M6 21h12M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z', copy:'M8 8h12v12H8zM4 16V4h12', info:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v6M12 7.5h.01', bolt:'M13 2L4 14h7l-1 8 9-12h-7z'
};
const ic = (n, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n] || ''}"/></svg>`;
const GROUPS = [['Przegląd',['start','calendar','stats']],['Dziennik',['grades','attendance','lessons','changes','timetable','notes']],['Dyscyplina i kary',['discipline','penalties']],['Sąd Szkolny',['court']],['Organizacja',['events','students','classes','subjects','templates']],['System',['grade_categories','history','settings']]];
const PT = {
 start:['Pulpit','Najważniejsze sprawy na dziś i najbliższe dni'], calendar:['Kalendarz','Lekcje, wydarzenia i terminy kar w widoku miesiąca'], stats:['Statystyki','Średnie, frekwencja, dyscyplina i karty uczniów'],
 grades:['Oceny','Oceny cząstkowe, semestralne i końcowe z wagami i poprawami'], attendance:['Frekwencja','Obecności, nieobecności i spóźnienia. Można wpisać całą klasę naraz'], lessons:['Tematy lekcji','Tematy pogrupowane według klas i przedmiotów, z numerem tematu. Tematy można wpisać też z planu dnia'],
 changes:['Zastępstwa i odwołania','Lekcje odwołane i prowadzone w zastępstwie. Przycisk „Odwołania / zastępstwa na okres” załatwia np. całą przerwę świąteczną'], timetable:['Plan lekcji','Widok tygodniowy (każdy tydzień może mieć inny plan) oraz plan domyślny. Kliknij komórkę, aby dodać, edytować, odwołać lub usunąć lekcję'], notes:['Uwagi i wiadomości','Uwagi, pochwały i wiadomości dotyczące uczniów'],
 discipline:['Dyscyplina','Upomnienia, nagany, zawieszenia i automatyczne przeliczniki'], penalties:['Kary administracyjne','Grzywny, kary finansowe, prace, areszt i terminy wykonania'],
 events:['Terminarz','Odpowiedzi ustne, sprawdziany, prace klasowe, egzaminy, wycieczki i wydarzenia'], students:['Uczniowie','Lista uczniów w klasach'], classes:['Klasy','Zarządzanie klasami'], subjects:['Przedmioty','Zarządzanie przedmiotami'],
 templates:['Szablony uwag','Gotowe teksty uwag i pochwał'], grade_categories:['Kategorie ocen','Kategorie ocen i przypisane im wagi'], history:['Historia i kosz','Przywracaj usunięte wpisy i cofaj zmiany'], settings:['Ustawienia','Rok szkolny, limity, kopia zapasowa i bezpieczeństwo'],
 court:['Sąd Szkolny','Odwołania od kar, uwag, upomnień, nagan, zawieszeń i wyrzuceń. Ty jesteś sędzią']
};
const BDM = {'obecny':'ok','wykonana':'ok','odbyta':'ok','pochwała':'ok','nieobecny':'er','odwołana':'er','wyrzucony':'er','wyrzucenie ze szkoły':'er','bezterminowo':'er','spóźniony':'wa','w trakcie':'wa','nałożona':'wa','aktywne':'wa','uwaga':'wa','zastępstwo':'wa','zawieszenie':'wa','usprawiedliwiony':'in','wiadomość':'in','umorzona':'mu','zakończone':'mu','odpowiedź ustna':'in','kartkówka':'in','sprawdzian':'wa','praca klasowa':'wa','egzamin semestralny':'er','egzamin końcowy':'er','wycieczka':'ok','zebranie':'mu','wydarzenie':'mu','umorzone':'mu','złożone':'wa','w rozpatrywaniu':'in','rozpatrzone':'ok','wycofane':'mu','umorzono':'ok','złagodzono':'in','utrzymano w mocy':'mu','odwołanie w toku':'wa','odwołanie wycofane':'mu'};
function fmt(v) {
  const s = String(v ?? ''), k = BDM[s] || (/po terminie/.test(s) ? 'er' : /^wykonana/.test(s) ? 'ok' : /^przeliczone/.test(s) ? 'mu' : /^trwa do/.test(s) ? 'wa' : /^wpis z/.test(s) ? 'in' : /^po odwołaniu: umorzono/.test(s) ? 'ok' : /^po odwołaniu: złagodzono/.test(s) ? 'in' : /^po odwołaniu: utrzymano/.test(s) ? 'mu' : '');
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
// Sąd Szkolny
const ASTAT = ['złożone','w rozpatrywaniu','rozpatrzone','wycofane'];
const ADEC = ['umorzono','złagodzono','utrzymano w mocy'];
const FILER = ['uczeń','rodzic / opiekun prawny','wychowawca','inna osoba'];
const REQK = ['umorzenie','złagodzenie'];
// o jaki stopień można złagodzić dany wpis dyscyplinarny
const LIGHTER = {'wyrzucenie ze szkoły':['zawieszenie','nagana dyrektora','upomnienie dyrektora'],'zawieszenie':['skrócenie','nagana dyrektora','upomnienie dyrektora'],'nagana dyrektora':['upomnienie dyrektora','nagana wychowawcy','upomnienie wychowawcy'],'upomnienie dyrektora':['nagana wychowawcy','upomnienie wychowawcy'],'nagana wychowawcy':['upomnienie wychowawcy'],'upomnienie wychowawcy':[]};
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
  if (r.annulled) return 'umorzone';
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
 lessons:{l:'Tematy lekcji',s:['date','lesson_no'],f:[['date','Data','date'],['lesson_no','Nr lekcji','number'],['class_id','Klasa','ref:classes'],['subject_id','Przedmiot','ref:subjects'],['topic','Temat lekcji','area'],['status','Status','sel:'+LS,'odbyta'],['substitute','Nauczyciel zastępujący','text',undefined,g=>g('status')==='zastępstwo'],['note','Notatka / powód odwołania','area']],x:[['Nr tematu',r=>r.status==='odbyta'?lessonSeq(r):'']]},
 changes:{l:'Zastępstwa i odwołania',t:'lessons',fl:r=>r.status!=='odbyta',s:['date','lesson_no'],f:[['date','Data','date'],['lesson_no','Nr lekcji','number'],['class_id','Klasa','ref:classes'],['subject_id','Przedmiot','ref:subjects'],['status','Status','sel:odwołana,zastępstwo','odwołana'],['substitute','Nauczyciel zastępujący','text',undefined,g=>g('status')==='zastępstwo'],['note','Powód / notatka','area']]},
 events:{l:'Terminarz',asc:1,s:['date'],f:[['kind','Rodzaj','sel:'+EK,'sprawdzian'],['date','Data','date'],['title','Tytuł','text'],['class_id','Klasa','oref:classes'],['subject_id','Przedmiot','oref:subjects',undefined,g=>ASSESS.includes(g('kind'))],['student_id','Uczeń (odpowiedź ustna)','oref:students',undefined,g=>g('kind')==='odpowiedź ustna'],['place','Miejsce','text',undefined,g=>['wycieczka','zebranie','wydarzenie'].includes(g('kind'))],['note','Opis / zakres materiału','area']]},
 grades:{l:'Oceny',s:['date'],f:[['student_id','Uczeń','ref:students'],['subject_id','Przedmiot','ref:subjects'],['kind','Rodzaj','sel:'+GK,'cząstkowa'],['category_id','Kategoria (waga)','ref:grade_categories',undefined,g=>g('kind')==='cząstkowa'],['value','Ocena','text'],['description','Za co','text'],['date','Data','date'],['can_correct','Można poprawić','check',undefined,g=>g('kind')==='cząstkowa']],x:[['Waga',r=>r.weight],['Poprawa',poprawa]]},
 discipline:{l:'Dyscyplina',s:['date','at'],f:[['student_id','Uczeń','ref:students'],['kind','Rodzaj','sel:'+DK,'upomnienie wychowawcy'],['date','Data','date'],['indefinite','Zawieszenie bezterminowe','check',undefined,g=>g('kind')==='zawieszenie'],['until','Zawieszony do','odate',undefined,g=>g('kind')==='zawieszenie'&&!g('indefinite')],['reason','Powód / opis zdarzenia','area'],['skip_rules','Nie wliczaj do automatycznych przeliczeń','check',undefined,g=>!NOCOUNT.includes(g('kind'))]],x:[['Status',discSt],['Źródło',r=>r.auto?'automatycznie':'ręcznie'],['Odwołanie',r=>apStr('discipline',r.id)]]},
 penalties:{l:'Kary administracyjne',s:['date'],f:[['student_id','Uczeń','ref:students'],['kind','Rodzaj kary','sel:'+PK,'grzywna'],['date','Data nałożenia','date'],['due','Termin wykonania / zapłaty','odate'],['amount','Kwota (zł)','fnum',undefined,g=>MONEY.includes(g('kind'))],['paid','Wpłacono (zł)','fnum',0,g=>MONEY.includes(g('kind'))],['arrest_from','Od (data) – areszt / okres obowiązywania','odate',undefined,g=>PERIOD_K.includes(g('kind'))],['arrest_to','Do (data, opcjonalnie)','odate',undefined,g=>PERIOD_K.includes(g('kind'))],['hours','Czas (godz.)','fnum',undefined,g=>HOURS_K.includes(g('kind'))],['status','Status','sel:'+PS,'nałożona'],['done_date','Data wykonania','odate',undefined,g=>g('status')==='wykonana'],['reason','Powód','area'],['details','Opis kary / zadanie (np. treść pracy domowej)','area']],x:[['Do zapłaty',r=>isMoney(r)?zl(pDue(r)):''],['Stan',pSt],['Wpis',r=>{const n=caseN(r);return n>1?'wpis z '+n+' kar':''}],['Odwołanie',r=>apStr('penalties',r.id)]]},
 attendance:{l:'Frekwencja',s:['date','lesson_no'],f:[['student_id','Uczeń','ref:students'],['date','Data','date'],['lesson_no','Nr lekcji','number'],['status','Status','sel:'+STAT,'nieobecny'],['note','Uwaga / powód nieobecności','area',undefined,g=>g('status')!=='obecny']]},
 timetable:{l:'Plan lekcji',asc:1,s:['weekday','lesson_no'],fl:r=>ttScope(r),f:[['weekday','Dzień','sel:'+DAYS],['lesson_no','Nr lekcji','number'],['class_id','Klasa','ref:classes'],['subject_id','Przedmiot','ref:subjects'],['room','Sala','text'],['week_start','Dotyczy tygodnia (data poniedziałku; puste = plan domyślny)','odate']]},
 notes:{l:'Uwagi i wiadomości',s:['date'],f:[['student_id','Uczeń','ref:students'],['kind','Rodzaj','sel:'+NK],['date','Data','date'],['content','Treść','area']],x:[['Stan',r=>r.annulled?'umorzona':''],['Odwołanie',r=>r.kind==='uwaga'?apStr('notes',r.id):'']]},
 templates:{l:'Szablony uwag i pochwał',asc:1,s:['kind','text'],f:[['kind','Rodzaj','sel:'+NK],['text','Treść szablonu','area']]},
 students:{l:'Uczniowie',asc:1,s:['last_name'],f:[['class_id','Klasa','ref:classes'],['last_name','Nazwisko','text'],['first_name','Imię','text']]},
 classes:{l:'Klasy',asc:1,s:['name'],f:[['name','Nazwa klasy','text']]},
 subjects:{l:'Przedmioty',asc:1,s:['name'],f:[['name','Nazwa przedmiotu','text']]},
 grade_categories:{l:'Kategorie ocen',asc:1,s:['name'],f:[['name','Nazwa kategorii','text'],['weight','Waga','number',1]]},
 appeals:{l:'Sąd Szkolny: odwołania',s:['filed_date'],f:[['case_no','Nr sprawy','text'],['student_id','Uczeń','ref:students'],['target_kind','Dotyczy (rodzaj decyzji)','text'],['target_label','Zaskarżona decyzja','area'],['filed_by','Wnoszący','sel:'+FILER],['filed_date','Data złożenia','date'],['request','Żądanie','sel:'+REQK],['reason','Uzasadnienie odwołania','area'],['hearing_date','Data rozprawy','odate'],['status','Status','sel:'+ASTAT,'złożone']],x:[['Wyrok',r=>r.decision||''],['Data wyroku',r=>r.decision_date||''],['Zmiany',r=>r.changes||''],['Uzasadnienie wyroku',r=>r.justification||'']]}
};
const TABLES = ['classes','subjects','students','timetable','lessons','grade_categories','grades','attendance','notes','discipline','penalties','events','appeals','templates','history','settings'];
const BK = ['classes','subjects','students','grade_categories','timetable','lessons','grades','attendance','notes','discipline','penalties','appeals','events','templates'];
// zależności używane do przywracania usuniętych wpisów razem z powiązanymi danymi
const DEP = {classes:[['students','class_id'],['timetable','class_id'],['lessons','class_id']],students:[['grades','student_id'],['attendance','student_id'],['notes','student_id'],['discipline','student_id'],['penalties','student_id'],['appeals','student_id']],subjects:[['grades','subject_id'],['timetable','subject_id'],['lessons','subject_id']],grades:[['grades','correction_of']]};
let D = {}, PROF = '', tab = 'start', Fl = {q:'',c:''}, month = new Date(), SC = '', SS = '', LE = [], SEM = '', unlocked = false, idle = null, lastAct = 0;
let COLL = new Set(), CF = {st: '', q: '', c: ''}, TW = {mode: 'week', mon: ''};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ymd = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today = () => ymd(new Date());
const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
const MAXW = () => (D.settings && D.settings[0] && D.settings[0].max_weight) || 6;
const dirLimit = () => (D.settings && D.settings[0] && D.settings[0].dir_limit) || 2;
const lbl = (t, id) => { const r = (D[t]||[]).find(x => x.id === id); return r ? (t === 'students' ? r.last_name+' '+r.first_name : t === 'grade_categories' ? r.name+' (waga '+r.weight+')' : r.name) : '—'; };
// tb: tabela podglądowa; acts[i] = [klucz_tabeli, id] dodaje przyciski Edytuj/Usuń do wiersza
const tb = (h, r, acts) => r.length ? `<div class="w"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}${acts?'<th class="np"></th>':''}</tr>${r.map((x,i)=>`<tr>${x.map(c=>`<td>${fmt(c)}</td>`).join('')}${acts&&acts[i]?`<td class="np ra">${acts[i][2]||''}<button class="e" data-ea="${acts[i][0]}|${acts[i][1]}">Edytuj</button><button class="d" data-da="${acts[i][0]}|${acts[i][1]}">Usuń</button></td>`:''}</tr>`).join('')}</table></div>` : '<div class="w em">Brak danych.</div>';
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
   <button type="button" class="g" id="th">${ic('moon', 16)}Zmień motyw</button><span class="mu ver2">${APP_VERSION}</span></form></div>`;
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
  if (LE.length) { msg('Błąd pobierania danych: ' + LE.join('; ') + '. Czy uruchomiono aktualizację bazy (schema_update_v10.sql albo 2_AKTUALIZACJA_istniejacej_bazy.sql)?'); LE = []; }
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
  const n = k === 'penalties' ? D.penalties.filter(r => pOpen(r) && r.due && r.due < today()).length : k === 'discipline' ? needDec().length : k === 'court' ? (D.appeals || []).filter(apOpen).length : 0;
  return n ? `<em class="nb" title="Wymaga uwagi">${n}</em>` : '';
}
function view() {
  const cur = tab === 'profile' ? 'students' : tab;
  const [ttl, sub] = tab === 'profile' ? profTitle() : (PT[tab] || [tab, '']);
  const nav = GROUPS.map(([g, ks]) => `<div class="ng"><div class="nt">${g}</div>${ks.map(k => `<button class="ni${k === cur ? ' on' : ''}" data-t="${k}"${k === cur ? ' aria-current="page"' : ''}>${ic(k)}<span>${PT[k][0]}</span>${navBadge(k)}</button>`).join('')}</div>`).join('');
  $('#app').innerHTML = `<div class="shell"><aside class="side np" id="side"><div class="brand"><span class="logo">${ic('book', 20)}</span><b>E-dziennik</b></div><nav aria-label="Menu główne">${nav}</nav><button class="ver" id="ver" title="Lista zmian">E-dziennik ${APP_VERSION}</button></aside><div class="scrim np" id="scrim"></div>
  <div class="wrap"><header class="top np"><button class="icb mnu" id="mnu" aria-label="Menu">${ic('menu', 20)}</button>
   <button class="srch" id="srch">${ic('search')}<span>Szukaj w dzienniku…</span><kbd>Ctrl K</kbd></button>
   <div class="seg" role="group" aria-label="Okres">${[['', 'Rok'], ['1', 'I sem.'], ['2', 'II sem.']].map(([v, t]) => `<button data-s="${v}" class="${SEM === v ? 'on' : ''}">${t}</button>`).join('')}</div>
   <button class="p qadd" id="qadd" title="Szybkie dodawanie (Alt+N)">${ic('plus', 18)}<span>Dodaj</span></button>
   <button class="icb" id="thm" title="Zmień motyw" aria-label="Zmień motyw">${ic('moon', 20)}</button>
   <button class="icb" id="dane" title="Dane i ustawienia" aria-label="Dane i ustawienia">${ic('settings', 20)}</button>
   <button class="icb" id="pinb" title="Zmień PIN" aria-label="Zmień PIN">${ic('key', 20)}</button>
   <button class="icb" id="out" title="Zablokuj" aria-label="Zablokuj">${ic('lock', 20)}</button></header>
  <div class="content"><div class="ph"><h1>${ttl}</h1><p>${sub}</p></div><main id="mn"></main></div></div></div>`;
  document.querySelectorAll('.ni').forEach(b => b.onclick = () => { tab = b.dataset.t; Fl = flDefault(tab); COLL = new Set(); document.body.classList.remove('nav-open'); scrollTo(0, 0); view(); });
  document.querySelectorAll('.seg button').forEach(b => b.onclick = () => { SEM = b.dataset.s; view(); });
  $('#mnu').onclick = () => document.body.classList.toggle('nav-open');
  $('#scrim').onclick = () => document.body.classList.remove('nav-open');
  $('#out').onclick = () => lock();
  $('#thm').onclick = toggleTheme;
  $('#pinb').onclick = pinChange;
  $('#srch').onclick = searchModal;
  $('#dane').onclick = settingsModal;
  $('#qadd').onclick = quickAdd;
  $('#ver').onclick = aboutModal;
  const m = $('#mn');
  if (tab === 'start') { m.innerHTML = startV(); bindActs(); }
  else if (tab === 'calendar') calV(m);
  else if (tab === 'stats') statsV(m);
  else if (tab === 'history') histV(m);
  else if (tab === 'settings') setV(m);
  else if (tab === 'profile') profV(m);
  else if (tab === 'court') courtV(m);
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
   <div class="row"><button class="g" id="dn">Kopia zapasowa i autoblokada</button><button class="g" id="pn">Zmień PIN</button></div></section>
  <section class="card"><h2>Sąd Szkolny</h2><p>Sędzia: <b>${esc(judgeName())}</b>. Odwołania do rozpatrzenia: <b>${(D.appeals || []).filter(apOpen).length}</b>.</p>
   <div class="row"><button class="g" id="jn">Ustaw imię i nazwisko sędziego</button><button class="p" id="gc">Otwórz Sąd Szkolny</button></div></section>
  <section class="card"><h2>O aplikacji</h2><p>E-dziennik <b>${esc(APP_VERSION)}</b>. Numeracja: v1.xx.xx.</p>
   <div class="row"><button class="g" id="ab">Lista zmian</button></div></section></div>`;
  $('#sm').onclick = semModal;
  $('#lim').onclick = limModal;
  $('#cat').onclick = () => { tab = 'grade_categories'; Fl = {q:'',c:''}; view(); };
  $('#mw').onclick = maxModal;
  $('#dn').onclick = settingsModal;
  $('#pn').onclick = pinChange;
  $('#jn').onclick = judgeNameModal;
  $('#gc').onclick = () => { tab = 'court'; view(); };
  $('#ab').onclick = aboutModal;
}

/* ---------- Edycja / usuwanie z dowolnego widoku, historia i kosz ---------- */
function bindActs() {
  document.querySelectorAll('[data-ea]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.ea.split('|'); openForm(k, id); });
  document.querySelectorAll('[data-da]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.da.split('|'); delRec(k, id); });
  document.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => decisionModal(b.dataset.dec));
  document.querySelectorAll('[data-ap]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.ap.split('|'); appealForm({student_id: ((D[k] || []).find(x => x.id === id) || {}).student_id, target_type: k, target_id: id}); });
  document.querySelectorAll('[data-ac]').forEach(b => b.onclick = () => judgeModal(b.dataset.ac));
  document.querySelectorAll('[data-court]').forEach(b => b.onclick = () => { tab = 'court'; view(); });
}
function collect(t, id, out = []) {
  (DEP[t] || []).forEach(([dt, col]) => (D[dt] || []).filter(r => r[col] === id).forEach(r => { out.push({t: dt, row: r}); collect(dt, r.id, out); }));
  return out;
}
const desc = (t, r) => cellsOf(r, t).join(' · ').slice(0, 140);
const logH = (t, action, id, row, deps) => sb.from('history').insert({tbl: t, action, rec_id: id, label: desc(t, row), data: {row: clean(row), deps: (deps||[]).map(d => ({t: d.t, row: clean(d.row)}))}});
function delRec(key, id) {
  const t = T[key].t || key, r = (D[t]||[]).find(x => x.id === id);
  const warn = {classes:' Usunie to też powiązanych uczniów, plan, lekcje, oceny, frekwencję, uwagi, wpisy dyscyplinarne i kary.', students:' Usunie to też oceny, frekwencję, uwagi, wpisy dyscyplinarne, kary administracyjne i odwołania do Sądu Szkolnego tego ucznia.', subjects:' Usunie to też powiązane oceny, plan i lekcje.', grades:' Jeśli ocena ma poprawę, zostanie usunięta razem z nią.', discipline:' Jeśli wpis powstał z automatycznego przeliczenia, wcześniejsze wpisy znów staną się aktywne.', appeals:' Usunięcie sprawy nie zmienia zaskarżonej decyzji ani wprowadzonych wyrokiem zmian.'}[t] || '';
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
function listModal(title, groups, extras) {
  const any = groups.some(g => g.rows.length);
  const body = (any ? `<div class="w"><table>${groups.map(g => g.rows.map(r => `<tr><td style="white-space:normal">${esc(cellsOf(r,g.key).join(' · '))}</td><td class="ra"><button class="e" data-e="${g.key}|${r.id}">Edytuj</button><button class="d" data-d="${g.key}|${r.id}">Usuń</button></td></tr>`).join('')).join('')}</table></div>` : '<p class="mtxt mu">Brak wpisów w tym dniu.</p>')
    + `<div class="ma"><button class="g" id="cl">Zamknij</button>${groups.map((g,i)=>`<button class="p" data-a="${i}">${ic('plus', 16)}${g.add.replace(/^\+ /, '')}</button>`).join('')}${(extras||[]).map((x,i)=>`<button class="g" data-xx="${i}">${esc(x.t)}</button>`).join('')}</div>`;
  const o = modal(title, body);
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelectorAll('[data-xx]').forEach(b => b.onclick = () => { closeM(o); extras[+b.dataset.xx].fn(); });
  o.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const g = groups[+b.dataset.a]; closeM(o); openForm(g.key, null, g.defs); });
  o.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.e.split('|'); closeM(o); openForm(k, id); });
  o.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.d.split('|'); closeM(o); delRec(k, id); });
}

/* ---------- Pulpit (z przypomnieniami) ---------- */
function startV() {
  const t = today(), tm = ymd(new Date(Date.now()+864e5)), wd = new Date().getDay(), end = ymd(new Date(Date.now()+7*864e5)), soon = ymd(new Date(Date.now()+3*864e5));
  const ch = D.lessons.filter(l => l.date === t);
  const pl = planFor(t).filter(r => r.weekday === wd).sort((a,b)=>a.lesson_no-b.lesson_no);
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
  const apo = (D.appeals || []).filter(apOpen), banner4 = apo.length ? al(`<b>Sąd Szkolny:</b> odwołania do rozpatrzenia: ${apo.length}. <button class="p sm np" data-court="1">Otwórz Sąd Szkolny</button>`) : '';
  const cards = [
    ['Lekcje dziś', plan.length, 'według planu zajęć', ''],
    ['Terminy w tym tygodniu', ev.length, evn.length ? evn.length + ' dziś lub jutro' : 'nic pilnego', ''],
    ['Kary otwarte', D.penalties.filter(pOpen).length, penOver.length ? penOver.length + ' po terminie' : 'wszystkie w terminie', penOver.length ? 'er' : ''],
    ['Do decyzji', nd.length, 'nagany dyrektora ≥ ' + dirLimit(), nd.length ? 'er' : ''],
    ['Odwołania w sądzie', apo.length, apo.length ? 'czekają na wyrok' : 'brak spraw w toku', apo.length ? 'er' : '']];
  const stats = `<div class="stats s5">${cards.map(c => `<div class="sc ${c[3]}"><div class="v">${c[1]}</div><div class="l">${c[0]}</div><div class="s">${c[2]}</div></div>`).join('')}</div>`;
  const sec = (h, body) => `<section class="sec"><h2>${h}</h2>${body}</section>`;
  return `${banner}${banner2}${banner3}${banner4}${stats}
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
  const hr = (D.appeals || []).filter(a => apOpen(a) && a.hearing_date && (a.hearing_date === t || a.hearing_date === tm));
  if ((!ev.length && !pe.length && !hr.length) || !('Notification' in window) || Notification.permission !== 'granted' || ls('rem') === t) return;
  ls('rem', t);
  const lines = ev.map(e => (e.date === t ? 'Dziś' : 'Jutro') + ': ' + e.kind + ' ' + e.title).concat(pe.map(p => (p.due === t ? 'Dziś' : 'Jutro') + ' termin kary: ' + p.kind + ' – ' + lbl('students', p.student_id))).concat(hr.map(a => (a.hearing_date === t ? 'Dziś' : 'Jutro') + ' rozprawa Sądu Szkolnego: ' + lbl('students', a.student_id)));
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
      + (D.appeals||[]).filter(a=>a.hearing_date===ds&&apOpen(a)).map(a=>`<div class="ev">⚖ rozprawa: ${esc(lbl('students',a.student_id))}</div>`).join('')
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
    {key:'penalties', rows:D.penalties.filter(p => p.due === ds), defs:{due:ds}, add:'+ Kara (termin)'},
    {key:'appeals', rows:(D.appeals||[]).filter(a => a.hearing_date === ds), defs:{}, add:'+ Odwołanie (Sąd)'}],
    [{t:'Odwołaj / zastępstwo tego dnia', fn:() => quickChanges({from:ds, to:ds})}, {t:'Tematy z planu tego dnia', fn:() => topicsFromPlan(ds)}]);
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
  const rows = st.map(s => { const a = att(s.id), av = mean(subjAvg(s.id).map(x=>x[1])); return {s, av, a, n: D.notes.filter(n=>n.student_id===s.id&&!n.annulled).length}; });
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
    h += `<h2>Uczeń: ${esc(lbl('students',SS))} <button class="p sm np" id="kt">Karta ucznia (PDF)</button> <button class="g sm np" id="kp">Profil ucznia</button></h2><p>Średnia ogólna: <b>${f2(mean(sa.map(x=>x[1])))}</b>. Frekwencja: <b>${a.pct===null?'—':a.pct+'%'}</b>. Dyscyplina (aktywne): <b>${esc(discSum(SS))}</b>. Kary otwarte: <b>${esc(penSum(SS))}</b>.</p>
    ${tb(['Przedmiot','Średnia ważona'], sa.map(x=>[lbl('subjects',x[0]), x[1].toFixed(2)]))}
    ${tb(STAT, [a.cnt])}
    ${tb(['Przedmiot','Rodzaj','Ocena'], D.grades.filter(g=>g.student_id===SS&&g.kind&&g.kind!=='cząstkowa'&&okSem(g)).map(g=>[lbl('subjects',g.subject_id),g.kind,g.value]))}
    <h2>Wpisy dyscyplinarne</h2>${tb(['Data','Rodzaj','Status','Powód'], dr.map(r=>[r.date,r.kind,discSt(r),r.reason||'']), dr.map(r=>['discipline',r.id,apBtn('discipline',r)]))}
    <h2>Kary administracyjne</h2>${tb(['Data','Rodzaj','Termin','Do zapłaty','Stan','Powód'], pr.map(r=>[r.date,r.kind,r.due||'',isMoney(r)?zl(pDue(r)):'',pSt(r),r.reason||'']), pr.map(r=>['penalties',r.id,apBtn('penalties',r)]))}
    <h2>Sąd Szkolny: odwołania</h2>${apTable(D.appeals.filter(a=>a.student_id===SS&&okSem({date:a.filed_date})))}
    <h2>Oceny cząstkowe w czasie</h2><div class="w" style="padding:8px">${lineSvg(gp, 1, 6, 'Oceny cząstkowe w czasie')}</div>
    <h2>Frekwencja według miesięcy (%)</h2><div class="w" style="padding:8px">${barSvg(ab, 100, 'Frekwencja według miesięcy', '%')}</div>`;
  }
  m.innerHTML = h;
  $('#sc').onchange = e => { SC = e.target.value; SS = ''; statsV(m); };
  $('#ss').onchange = e => { SS = e.target.value; statsV(m); };
  $('#pr').onclick = () => print();
  if ($('#kt')) $('#kt').onclick = () => card(SS);
  if ($('#kp')) $('#kp').onclick = () => openProfile(SS);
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
  <h2>Uwagi i wiadomości</h2>${tb(['Data','Rodzaj','Treść','Stan'], D.notes.filter(n=>n.student_id===sid&&okSem(n)).sort((x,y)=>x.date.localeCompare(y.date)).map(n=>[n.date,n.kind,n.content,n.annulled?'umorzona':'']))}
  <h2>Sąd Szkolny: odwołania</h2>${tb(['Nr sprawy','Złożono','Dotyczy','Zaskarżona decyzja','Status','Wyrok','Zmiany'], D.appeals.filter(a=>a.student_id===sid&&okSem({date:a.filed_date})).sort((x,y)=>String(x.filed_date).localeCompare(String(y.filed_date))).map(a=>[a.case_no||'',a.filed_date,a.target_kind||'',a.target_label||'',a.status,a.decision||'',a.changes||'']))}`;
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
  case: r => { if (!r.case_id) return 'Pojedyncze kary'; const n = caseN(r); return lbl('students', r.student_id) + ' · ' + r.date + ' · ' + n + (n === 1 ? ' kara' : n < 5 ? ' kary' : ' kar'); },
  class_subject: r => { const id = clsOf(r); return (id ? lbl('classes', id) : '— bez klasy —') + ' → ' + (r.subject_id ? lbl('subjects', r.subject_id) : '— bez przedmiotu —'); },
  week: r => { const m = monOf(r.date || today()); return 'Tydzień od ' + m + ' (nr ' + isoWeek(m) + ')'; },
  date: r => r.date ? r.date + ' · ' + WDN[wdOf(r.date)] : '—'
};
const added = r => String(r.created_at || r.at || '');
const sorters = {
  added: (a, b) => added(b).localeCompare(added(a)),
  added_asc: (a, b) => added(a).localeCompare(added(b)),
  date: (a, b) => String(b.date || '').localeCompare(String(a.date || '')),
  date_asc: (a, b) => String(a.date || '').localeCompare(String(b.date || '')),
  student: (a, b) => gkey.student(a).localeCompare(gkey.student(b), 'pl'),
  class: (a, b) => gkey.class(a).localeCompare(gkey.class(b), 'pl'),
  kind: (a, b) => String(a.kind || a.status || '').localeCompare(String(b.kind || b.status || ''), 'pl'),
  subject: (a, b) => gkey.subject(a).localeCompare(gkey.subject(b), 'pl') || String(a.date || '').localeCompare(String(b.date || ''))
};
function sortOpts(c) {
  const o = [['','Sortuj: domyślnie'],['added','Sortuj: ostatnio dodane'],['added_asc','Sortuj: najdawniej dodane']];
  if (has(c, 'date')) o.push(['date','Sortuj: data (najnowsze)'], ['date_asc','Sortuj: data (najstarsze)']);
  if (has(c, 'student_id', 'last_name')) o.push(['student','Sortuj: uczeń A–Z']);
  if (has(c, 'class_id', 'student_id')) o.push(['class','Sortuj: klasa A–Z']);
  if (has(c, 'kind', 'status')) o.push(['kind','Sortuj: rodzaj / status']);
  if (has(c, 'subject_id')) o.push(['subject','Sortuj: przedmiot A–Z']);
  return o;
}
function groupOpts(c) {
  const o = [['','Grupuj: bez grupowania']];
  if (has(c, 'student_id', 'last_name')) o.push(['student','Grupuj: uczniowie']);
  if (has(c, 'class_id', 'student_id')) o.push(['class','Grupuj: klasy']);
  if (has(c, 'subject_id')) o.push(['subject','Grupuj: przedmioty']);
  if (has(c, 'kind')) o.push(['kind','Grupuj: rodzaj']);
  if (has(c, 'status')) o.push(['status','Grupuj: status']);
  if (has(c, 'subject_id') && has(c, 'class_id', 'student_id')) o.push(['class_subject','Grupuj: klasa → przedmiot']);
  if (has(c, 'date')) o.push(['month','Grupuj: miesiące'], ['week','Grupuj: tygodnie'], ['date','Grupuj: dni']);
  if (c === T.penalties) o.push(['case','Grupuj: wpisy (zbiorcze)']);
  return o;
}
function rowsF() {
  const c = T[tab], t = c.t || tab;
  const rs = (D[t]||[]).filter(c.fl || (() => 1)).filter(okSem).filter(r => {
    const cl = r.class_id || (D.students.find(s => s.id === r.student_id)||{}).class_id;
    return (!Fl.c || cl === undefined || cl === Fl.c) && (!Fl.q || cellsOf(r).join(' ').toLowerCase().includes(Fl.q.toLowerCase()))
      && (!Fl.sub || r.subject_id === undefined || r.subject_id === Fl.sub) && (!Fl.t || (Fl.t === 'brak' ? (r.status === 'odbyta' && !r.topic) : !!r.topic));
  });
  if (Fl.s && sorters[Fl.s]) return rs.sort(sorters[Fl.s]);
  return rs.sort((a,b) => { for (const k of c.s) { if (a[k] === b[k]) continue; const r = (a[k] ?? '') > (b[k] ?? '') ? 1 : -1; return c.asc ? r : -r; } return 0; });
}
function gen(m) {
  const c = T[tab];
  m.innerHTML = `<div class="bar np"><div class="bl"><button class="p" id="add">${ic('plus', 16)}Dodaj wpis</button>${tab==='grades'||tab==='attendance'?'<button class="g" id="bk">Wstawianie seryjne</button>':''}${tab==='students'?'<button class="g" id="imp">Import z CSV</button>':''}${tab==='discipline'?'<button class="g" id="dec">Decyzja: zawieszenie / wyrzucenie</button>':''}${tab==='lessons'?'<button class="g" id="tfp">Tematy z planu</button>':''}${tab==='lessons'||tab==='changes'?'<button class="g" id="qcb">Odwołania / zastępstwa na okres</button>':''}</div>
  <div class="br"><label class="sf">${ic('search', 16)}<input id="q" type="search" placeholder="Szukaj w tabeli…" aria-label="Szukaj w tabeli" value="${esc(Fl.q)}"></label>
  <select id="cf" aria-label="Klasa"><option value="">Wszystkie klasy</option>${D.classes.map(x=>`<option value="${x.id}"${Fl.c===x.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select>
  ${has(c,'subject_id')?`<select id="sf2" aria-label="Przedmiot" title="Filtr przedmiotu"><option value="">Wszystkie przedmioty</option>${D.subjects.slice().sort((a,b)=>a.name.localeCompare(b.name,'pl')).map(x=>`<option value="${x.id}"${Fl.sub===x.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select>`:''}${tab==='lessons'?`<select id="tfl" aria-label="Tematy" title="Filtr tematów"><option value="">Wszystkie lekcje</option><option value="brak"${Fl.t==='brak'?' selected':''}>Bez tematu (do uzupełnienia)</option><option value="jest"${Fl.t==='jest'?' selected':''}>Z tematem</option></select>`:''}
  <select id="so" aria-label="Sortowanie" title="Sortowanie">${sortOpts(c).map(([v,t])=>`<option value="${v}"${(Fl.s||'')===v?' selected':''}>${t}</option>`).join('')}</select>
  <select id="gb" aria-label="Grupowanie" title="Grupowanie">${groupOpts(c).map(([v,t])=>`<option value="${v}"${(Fl.g||'')===v?' selected':''}>${t}</option>`).join('')}</select>
  <button type="button" class="g" id="csv">Eksport CSV</button><button type="button" class="g" id="pr">Drukuj / PDF</button></div></div>
  <div class="rc np"><span id="rc"></span> <span id="gct"></span></div><div id="gr"></div><div class="w" id="tb"></div><div id="ex"></div>`;
  $('#add').onclick = () => openForm(tab, null);
  if ($('#bk')) $('#bk').onclick = tab === 'attendance' ? bulkAtt : bulk;
  if ($('#imp')) $('#imp').onclick = importStudents;
  if ($('#dec')) $('#dec').onclick = decPick;
  $('#q').oninput = e => { Fl.q = e.target.value; draw(); };
  $('#cf').onchange = e => { Fl.c = e.target.value; draw(); };
  $('#so').onchange = e => { Fl.s = e.target.value; draw(); };
  $('#gb').onchange = e => { Fl.g = e.target.value; COLL = new Set(); draw(); };
  if ($('#sf2')) $('#sf2').onchange = e => { Fl.sub = e.target.value; draw(); };
  if ($('#tfl')) $('#tfl').onchange = e => { Fl.t = e.target.value; draw(); };
  if ($('#tfp')) $('#tfp').onclick = () => topicsFromPlan();
  if ($('#qcb')) $('#qcb').onclick = () => quickChanges();
  $('#csv').onclick = csv;
  $('#pr').onclick = () => print();
  draw();
}
// pole wielokrotnego wyboru (klasy lub uczniowie) – przy dodawaniu nowego wpisu
function multiHtml(f, defs) {
  const k = f[0], dv = defs && defs[k], pre = dv ? (Array.isArray(dv) ? dv : [dv]) : [];
  if (k === 'class_id') return `<fieldset class="chk full"><legend>Klasy (zaznacz jedną lub więcej)</legend>${D.classes.slice().sort((a,b)=>a.name.localeCompare(b.name,'pl')).map(c => `<label class="ck"><input type="checkbox" name="mc" value="${c.id}"${pre.includes(c.id)?' checked':''}>${esc(c.name)}</label>`).join('')}</fieldset>`;
  return `<fieldset class="chk full"><legend>Uczniowie (zaznacz jednego lub wielu)</legend>${D.classes.slice().sort((a,b)=>a.name.localeCompare(b.name,'pl')).map(c => {
    const st = D.students.filter(s => s.class_id === c.id).sort((a,b)=>a.last_name.localeCompare(b.last_name,'pl'));
    return st.length ? `<div class="cg"><label class="ck"><input type="checkbox" data-cls="${c.id}"><b>${esc(c.name)}</b> <span class="mu">(cała klasa)</span></label><div class="cs">${st.map(s => `<label class="ck"><input type="checkbox" name="mc" value="${s.id}" data-c="${c.id}"${pre.includes(s.id)?' checked':''}>${esc(s.last_name+' '+s.first_name)}</label>`).join('')}</div></div>` : '';
  }).join('')}</fieldset>`;
}
function openForm(key, id, defs) {
  if (key === 'penalties' && !id) return penaltyForm(defs);
  if (key === 'appeals' && !id) return appealForm(defs);
  const c = T[key], t = c.t || key, er = id && (D[t]||[]).find(r => r.id === id);
  if (!er) defs = {...lastDef(key), ...(defs || {})};
  if (key === 'grades' && !D.grade_categories.length) return msg('Najpierw dodaj kategorie ocen w zakładce „Kategorie ocen”.');
  const mk = !er && MULTI[key];
  const tp = key === 'notes' && D.templates.length ? `<label class="full">Szablon<select id="tpl"><option value="">— wybierz szablon —</option>${D.templates.map(x=>`<option value="${x.id}">${esc(x.kind+': '+x.text)}</option>`).join('')}</select></label>` : '';
  const dh = key === 'discipline' ? `<p class="em full hint">Możesz dodać dowolny wpis niezależnie od historii ucznia. Dodatkowe pola (np. data zawieszenia) pojawiają się po wybraniu rodzaju.</p>`
    : key === 'penalties' ? `<p class="em full hint">Pola kwoty, aresztu i czasu pojawiają się po wybraniu rodzaju kary. Uczeń w areszcie ma nieobecności z tych dni automatycznie usprawiedliwione.</p>`
    : mk ? `<p class="em full hint">Zaznaczenie kilku pozycji doda ten sam wpis każdej z nich.</p>` : '';
  const body = c.f.map(f => mk && f[0] === mk ? multiHtml(f, defs) : input(f, er, key, defs)).join('');
  const o = modal(er ? 'Edytuj wpis' : 'Dodaj wpis', `<form id="af" class="mf">${tp}${body}${dh}<div class="ma"><button type="button" class="g" id="cx">Anuluj</button>${er?'':'<button type="button" class="g" id="ag" title="Zapisz i otwórz kolejny formularz z tymi samymi danymi">Dodaj i następny</button>'}<button class="p">${er?'Zapisz zmiany':'Dodaj'}</button></div></form>`);
  const f = o.querySelector('#af');
  f.onsubmit = e => save(e, key, id);
  const ag = o.querySelector('#ag');
  if (ag) ag.onclick = () => { f.dataset.again = '1'; if (!f.reportValidity()) { delete f.dataset.again; return; } if (f.requestSubmit) f.requestSubmit(); else f.querySelector('button.p').click(); };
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
  const rowHtml = (r, gi) => `<tr${gi === undefined ? '' : ' data-gi="' + gi + '"' + (COLL.has(GN[gi]) ? ' hidden' : '')}>${cellsOf(r).map((v, i) => `<td${c.f[i] && c.f[i][2] === 'area' ? ' class="lt"' : ''}>${fmt(v)}</td>`).join('')}<td class="np ra">${tab==='students'?`<button class="p sm" data-pf="${r.id}">Profil</button>`:''}${tab==='penalties'?`<button class="e" data-pa="${r.id}" title="Dodaj kolejną karę do tego wpisu">+ Kara do wpisu</button>${caseN(r)>1?`<button class="d" data-pc="${r.id}" title="Usuń wszystkie kary z tego wpisu">Usuń cały wpis</button>`:''}`:''}${tab==='penalties'&&pOpen(r)?`<button class="e" data-pd="${r.id}">Wykonana</button>${isMoney(r)?`<button class="e" data-pp="${r.id}">Wpłata</button>`:''}`:''}${tab==='grades'&&r.can_correct&&!r.correction_of&&!D.grades.some(x=>x.correction_of===r.id)?`<button class="e" data-c="${r.id}">Popraw</button>`:''}${(tab==='penalties'||tab==='notes'||tab==='discipline')?apBtn(tab,r):''}${['penalties','appeals'].includes(tab)?'':`<button class="e" data-cp="${r.id}" title="Dodaj nowy wpis na podstawie tego">Kopiuj</button>`}<button class="e" data-e="${r.id}">Edytuj</button><button class="d" data-d="${r.id}">Usuń</button></td></tr>`;
  let body;
  if (Fl.g && gkey[Fl.g]) {
    const gs = {};
    rs.forEach(r => { (gs[gkey[Fl.g](r)] ||= []).push(r); });
    const names = Object.keys(gs).sort((a, b) => /^(month|week|date)$/.test(Fl.g) ? b.localeCompare(a) : a.localeCompare(b, 'pl'));
    GN = names;
    body = names.map((n, i) => `<tr class="gh" data-gh="${i}" tabindex="0"><td colspan="${cols}"><span class="gar">${COLL.has(n) ? '▸' : '▾'}</span> <b>${esc(n)}</b> <span class="bd mu">${gs[n].length}</span></td></tr>` + gs[n].map(r => rowHtml(r, i)).join('')).join('');
  } else { GN = []; body = rs.map(r => rowHtml(r)).join(''); }
  $('#tb').innerHTML = rs.length ? `<table><tr>${c.f.map(f=>`<th>${f[1]}</th>`).join('')}${(c.x||[]).map(x=>`<th>${x[0]}</th>`).join('')}<th class="np"></th></tr>${body}</table>` : '<div class="empty">' + ic('plus', 28) + '<b>Brak wpisów</b><span>Dodaj pierwszy przyciskiem „Dodaj wpis”.</span></div>';
  $('#gr').innerHTML = tab === 'timetable' ? ttView() : '';
  $('#tb').hidden = tab === 'timetable' && TW.mode === 'week';
  const gct = $('#gct'); if (gct) gct.innerHTML = Fl.g && gkey[Fl.g] && rs.length ? '<button class="g sm" id="gx1">Zwiń grupy</button> <button class="g sm" id="gx2">Rozwiń grupy</button>' : '';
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
  document.querySelectorAll('#tb [data-pf]').forEach(b => b.onclick = () => openProfile(b.dataset.pf));
  document.querySelectorAll('#tb [data-pa]').forEach(b => b.onclick = () => penaltyForm({add_to: b.dataset.pa}));
  document.querySelectorAll('#tb [data-pc]').forEach(b => b.onclick = () => delCase(b.dataset.pc));
  document.querySelectorAll('#ex [data-dec]').forEach(b => b.onclick = () => decisionModal(b.dataset.dec));
  bindActs();
  bindDrawExtra();
  document.querySelectorAll('#gr td[data-n]').forEach(td => td.onclick = () => {
    const wd = +td.dataset.d, n = +td.dataset.n;
    listModal(['','Poniedziałek','Wtorek','Środa','Czwartek','Piątek'][wd] + ', lekcja ' + n, [{key:'timetable', rows:D.timetable.filter(r => !r.week_start && r.weekday === wd && r.lesson_no === n && (!Fl.c || r.class_id === Fl.c)), defs:{weekday: wd, lesson_no: n, class_id: Fl.c || undefined}, add:'+ Dodaj lekcję'}]);
  });
}
function grid() {
  const rs = D.timetable.filter(r => !r.week_start && (!Fl.c || r.class_id === Fl.c));
  let h = '<tr><th></th>' + DAYS.map(d => `<th>${d.split('|')[1]}</th>`).join('') + '</tr>';
  for (let n = 1; n <= 8; n++) h += `<tr><td><b>${n}</b></td>` + [1,2,3,4,5].map(d => `<td class="gc" data-d="${d}" data-n="${n}" title="Kliknij, aby dodać, edytować lub usunąć">${rs.filter(r=>r.weekday===d&&r.lesson_no===n).map(r=>esc(lbl('subjects',r.subject_id)+(Fl.c?'':' '+lbl('classes',r.class_id))+(r.room?' (s. '+r.room+')':''))).join('<br>')}</td>`).join('') + '</tr>';
  return `<div class="w"><table>${h}</table></div>`;
}
async function save(e, key, id) {
  e.preventDefault();
  const c = T[key], t = c.t || key, o = {}, er = id && (D[t]||[]).find(r => r.id === id), mk = !id && MULTI[key];
  const again = !id && e.target.dataset && e.target.dataset.again === '1';
  if (e.target.dataset) delete e.target.dataset.again;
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
  if (key === 'timetable' && o.week_start) o.week_start = monOf(o.week_start);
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
  if (!id) rememberLast(key, o, ids, mk);
  if (again) {
    const keep = {};
    c.f.forEach(([k,, ty]) => {
      if (AGAIN_DROP.includes(k) || ty === 'area') return;
      if (k === mk) { if (mk === 'class_id') keep[k] = ids.filter(Boolean); return; }
      if (o[k] !== null && o[k] !== undefined && o[k] !== false) keep[k] = o[k];
    });
    if (key === 'lessons' && o.lesson_no) keep.lesson_no = o.lesson_no + 1;
    openForm(key, null, keep);
  }
  if (notes.length) msg(notes.join(' '));
}
async function saveSet(p) {
  const s = D.settings[0];
  const { error } = await (s ? sb.from('settings').update(p).eq('owner', s.owner) : sb.from('settings').insert(p));
  if (error) { msg('Nie udało się zapisać ustawień: ' + error.message + '. Czy uruchomiono schema_update_v10.sql (albo 2_AKTUALIZACJA_istniejacej_bazy.sql)?'); return false; }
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

/* ---------- Profil ucznia: wszystkie dane i pełna historia ---------- */
const withSem = (s, fn) => { const o = SEM; SEM = s; try { return fn(); } finally { SEM = o; } };
function openProfile(sid) {
  document.querySelectorAll('.ov').forEach(o => o.remove());
  document.body.classList.remove('lockscroll');
  tab = 'profile'; PROF = sid; Fl = {q:'',c:''};
  scrollTo(0, 0); view();
}
function profTitle() {
  const s = D.students.find(x => x.id === PROF);
  return [s ? esc(s.last_name + ' ' + s.first_name) : 'Profil ucznia', 'Profil ucznia: wszystkie dane i pełna historia (niezależnie od wybranego semestru)'];
}
const TLC = {Ocena:'in', Frekwencja:'mu', Uwaga:'wa', Dyscyplina:'er', Kara:'wa', Termin:'ok', Odwołanie:'wa'};
// wszystkie zdarzenia ucznia w jednej osi czasu (od najnowszych)
function timeline(sid) {
  const e = [];
  D.grades.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Ocena', text: lbl('subjects', r.subject_id) + ': ' + r.value + ' (' + r.kind + (r.kind === 'cząstkowa' ? ', waga ' + r.weight : '') + ')' + (r.description ? ' – ' + r.description : ''), st: poprawa(r), ts: r.created_at}));
  D.attendance.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Frekwencja', text: r.status + (r.lesson_no ? ' (lekcja ' + r.lesson_no + ')' : '') + (r.note ? ' – ' + r.note : ''), st: '', ts: r.created_at}));
  D.notes.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Uwaga', text: r.kind + ': ' + r.content, st: r.annulled ? 'umorzona' : '', ts: r.created_at}));
  D.discipline.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Dyscyplina', text: r.kind + (r.reason ? ' – ' + r.reason : ''), st: discSt(r), ts: r.at}));
  D.penalties.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Kara', text: r.kind + (isMoney(r) ? ' (' + zl(r.amount) + ')' : '') + (r.details ? ' – ' + r.details : r.reason ? ' – ' + r.reason : ''), st: pSt(r), ts: r.created_at}));
  D.events.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Termin', text: r.kind + ': ' + r.title, st: '', ts: r.created_at}));
  (D.appeals || []).filter(r => r.student_id === sid).forEach(r => e.push({d: r.filed_date, type: 'Odwołanie', text: (r.case_no ? r.case_no + ': ' : '') + 'odwołanie od: ' + (r.target_label || '') + (r.changes ? ' → ' + r.changes : ''), st: r.status === 'rozpatrzone' ? (r.decision || '') : r.status, ts: r.created_at}));
  return e.sort((a, b) => String(b.d).localeCompare(String(a.d)) || String(b.ts || '').localeCompare(String(a.ts || '')));
}
function profV(m) {
  const sid = PROF, s = D.students.find(x => x.id === sid);
  if (!s) { tab = 'students'; PROF = ''; return view(); }
  const desc2 = (a, b) => String(b.date).localeCompare(String(a.date));
  const g = D.grades.filter(r => r.student_id === sid).sort(desc2);
  const at = D.attendance.filter(r => r.student_id === sid).sort(desc2);
  const nt = D.notes.filter(r => r.student_id === sid).sort(desc2);
  const dr = D.discipline.filter(r => r.student_id === sid).sort(desc2);
  const pn = D.penalties.filter(r => r.student_id === sid).sort(desc2);
  const aps = (D.appeals || []).filter(r => r.student_id === sid).sort((a, b) => String(b.filed_date).localeCompare(String(a.filed_date)));
  const evs = D.events.filter(e => e.student_id === sid || (e.class_id === s.class_id && e.date >= today())).sort((a, b) => a.date.localeCompare(b.date));
  const a = withSem('', () => att(sid)), sa = withSem('', () => subjAvg(sid));
  const avs = {};
  ['', '1', '2'].forEach(sm => withSem(sm, () => subjAvg(sid)).forEach(([k, v]) => { (avs[k] ||= {})[sm || 'y'] = v; }));
  const last = (subj, kind) => g.filter(r => r.subject_id === subj && r.kind === kind).map(r => r.value).join(', ');
  const subjIds = [...new Set([...Object.keys(avs), ...g.filter(r => r.kind !== 'cząstkowa').map(r => r.subject_id)])];
  const subjRows = subjIds.map(k => [lbl('subjects', k), avs[k] && avs[k]['1'] != null ? avs[k]['1'].toFixed(2) : '—', avs[k] && avs[k]['2'] != null ? avs[k]['2'].toFixed(2) : '—', avs[k] && avs[k].y != null ? avs[k].y.toFixed(2) : '—', last(k, 'semestralna') || '—', last(k, 'końcowa') || '—']).sort((x, y) => x[0].localeCompare(y[0], 'pl'));
  const gp = g.filter(r => (r.kind || 'cząstkowa') === 'cząstkowa' && num(r.value) !== null).slice().reverse().map(r => ({y: num(r.value), t: r.date + ' ' + lbl('subjects', r.subject_id) + ': ' + r.value}));
  const am = {};
  at.forEach(r => { const k = r.date.slice(0, 7); (am[k] ||= {n: 0, p: 0}).n++; if (r.status === 'obecny' || r.status === 'spóźniony') am[k].p++; });
  const ab = Object.keys(am).sort().map(k => ({l: k, v: Math.round(100 * am[k].p / am[k].n)}));
  const hist = (D.history || []).filter(h => h.tbl === 'students' ? h.rec_id === sid : (h.data && h.data.row && h.data.row.student_id === sid));
  const tl = timeline(sid);
  const ds = discSum(sid);
  const badges = ds === '—' ? '<span class="bd ok">Brak aktywnych wpisów dyscyplinarnych</span>' : ds.split(', ').map(x => `<span class="bd ${/WYRZUCONY|zawieszony|nag\. dyr\./.test(x) ? 'er' : 'wa'}">${esc(x)}</span>`).join(' ');
  const cnt = {g: g.length, at: at.length, nt: nt.length, dr: dr.length, pn: pn.length, ev: evs.length};
  const sec = (id, h, body, extra = '') => `<section class="sec" id="ps-${id}"><div class="sh"><h2>${h}</h2>${extra}</div>${body}</section>`;
  const addBtn = (id, t) => `<button class="g sm np" data-qa="${id}">${ic('plus', 14)}${t}</button>`;
  const tiles = [
    ['Średnia ogólna', f2(mean(sa.map(x => x[1]))), 'oceny cząstkowe, cały okres', ''],
    ['Frekwencja', a.pct === null ? '—' : a.pct + '%', 'nieobecności: ' + (a.cnt[1] + a.cnt[3]) + ' (w tym usprawiedliwione: ' + a.cnt[3] + ')', a.pct !== null && a.pct < 70 ? 'er' : ''],
    ['Uwagi i wiadomości', nt.length, 'uwag: ' + nt.filter(x => x.kind === 'uwaga' && !x.annulled).length + ', pochwał: ' + nt.filter(x => x.kind === 'pochwała').length, ''],
    ['Dyscyplina (aktywne)', dr.filter(x => x.active).length, ds, ds !== '—' && /WYRZUCONY|zawieszony|nag\. dyr\./.test(ds) ? 'er' : ''],
    ['Kary otwarte', pn.filter(pOpen).length, penSum(sid) === '—' ? 'brak zaległości' : 'do zapłaty: ' + zl(pn.filter(pOpen).reduce((t, r) => t + pDue(r), 0)), pn.some(r => pOpen(r) && r.due && r.due < today()) ? 'er' : ''],
    ['Wszystkich wpisów', cnt.g + cnt.at + cnt.nt + cnt.dr + cnt.pn, 'ocen ' + cnt.g + ', frekwencji ' + cnt.at + ', kar ' + cnt.pn, '']];
  const chips = [['dane','Dane'],['przedmioty','Przedmioty'],['oceny','Oceny'],['frekwencja','Frekwencja'],['uwagi','Uwagi'],['dyscyplina','Dyscyplina'],['kary','Kary'],['sad','Sąd Szkolny'],['terminy','Terminy'],['os','Oś czasu'],['zmiany','Historia zmian']];
  m.innerHTML = `<div class="np"><button class="g sm" id="pfb">← Wróć do listy uczniów</button></div>
  <div class="card pf-h"><div class="av" aria-hidden="true">${esc((s.first_name[0] || '') + (s.last_name[0] || ''))}</div>
   <div class="pf-i"><h2 class="pf-n">${esc(s.last_name + ' ' + s.first_name)}</h2><div class="mu">Klasa ${esc(lbl('classes', s.class_id))}${s.created_at ? ' · w dzienniku od ' + esc(String(s.created_at).slice(0, 10)) : ''}</div><div class="pf-b">${badges}</div></div>
   <div class="pf-a np"><button class="p sm" id="pfk">Karta ucznia (PDF)</button><button class="g sm" id="pfp">Drukuj profil</button><button class="g sm" id="pfe">Edytuj dane</button><button class="d" id="pfd">Usuń ucznia</button></div></div>
  <div class="stats s6">${tiles.map(c => `<div class="sc ${c[3]}"><div class="v">${esc(String(c[1]))}</div><div class="l">${c[0]}</div><div class="s">${esc(String(c[2]))}</div></div>`).join('')}</div>
  <div class="chips np">${chips.map(c => `<button class="chip" data-go="${c[0]}">${c[1]}</button>`).join('')}</div>
  ${sec('dane', 'Dane ucznia', `<div class="card"><dl class="kv"><div><dt>Nazwisko</dt><dd>${esc(s.last_name)}</dd></div><div><dt>Imię</dt><dd>${esc(s.first_name)}</dd></div><div><dt>Klasa</dt><dd>${esc(lbl('classes', s.class_id))}</dd></div><div><dt>Dodano do dziennika</dt><dd>${esc(s.created_at ? String(s.created_at).slice(0, 10) : '—')}</dd></div><div><dt>Oceny</dt><dd>${cnt.g}</dd></div><div><dt>Wpisy frekwencji</dt><dd>${cnt.at}</dd></div><div><dt>Uwagi</dt><dd>${cnt.nt}</dd></div><div><dt>Wpisy dyscyplinarne</dt><dd>${cnt.dr}</dd></div><div><dt>Kary</dt><dd>${cnt.pn}</dd></div><div><dt>Odwołania</dt><dd>${aps.length}</dd></div><div><dt>Powiązane terminy</dt><dd>${cnt.ev}</dd></div></dl></div>`)}
  ${sec('przedmioty', 'Średnie i oceny semestralne według przedmiotów', tb(['Przedmiot', 'Średnia I sem.', 'Średnia II sem.', 'Średnia roczna', 'Oceny semestralne', 'Oceny końcowe'], subjRows))}
  ${sec('oceny', 'Wszystkie oceny', tb(['Data', 'Przedmiot', 'Kategoria', 'Rodzaj', 'Ocena', 'Waga', 'Poprawa', 'Za co'], g.map(r => [r.date, lbl('subjects', r.subject_id), r.category_id ? lbl('grade_categories', r.category_id) : '', r.kind, r.value, r.weight, poprawa(r), r.description || '']), g.map(r => ['grades', r.id])), addBtn('grades', 'Dodaj ocenę'))}
  <div class="grid2"><div><h2>Oceny cząstkowe w czasie</h2><div class="w" style="padding:8px">${lineSvg(gp, 1, 6, 'Oceny cząstkowe w czasie')}</div></div>
  <div><h2>Frekwencja według miesięcy (%)</h2><div class="w" style="padding:8px">${barSvg(ab, 100, 'Frekwencja według miesięcy', '%')}</div></div></div>
  ${sec('frekwencja', 'Frekwencja: wszystkie wpisy', tb(STAT, [a.cnt]) + tb(['Data', 'Nr lekcji', 'Status', 'Uwaga'], at.map(r => [r.date, r.lesson_no || '', r.status, r.note || '']), at.map(r => ['attendance', r.id])), addBtn('attendance', 'Dodaj frekwencję'))}
  ${sec('uwagi', 'Uwagi i wiadomości', tb(['Data', 'Rodzaj', 'Treść', 'Stan'], nt.map(r => [r.date, r.kind, r.content, r.annulled ? 'umorzona' : '']), nt.map(r => ['notes', r.id, apBtn('notes', r)])), addBtn('notes', 'Dodaj uwagę'))}
  ${sec('dyscyplina', 'Dyscyplina: upomnienia, nagany, zawieszenia', tb(['Data', 'Rodzaj', 'Status', 'Powód'], dr.map(r => [r.date, r.kind, discSt(r), r.reason || '']), dr.map(r => ['discipline', r.id, apBtn('discipline', r)])), addBtn('discipline', 'Dodaj wpis dyscyplinarny'))}
  ${sec('kary', 'Kary administracyjne', tb(['Data', 'Rodzaj', 'Termin', 'Do zapłaty', 'Stan', 'Wpis', 'Powód / opis'], pn.map(r => [r.date, r.kind, r.due || '', isMoney(r) ? zl(pDue(r)) : '', pSt(r), caseN(r) > 1 ? 'wpis z ' + caseN(r) + ' kar' : '', r.details || r.reason || '']), pn.map(r => ['penalties', r.id, apBtn('penalties', r)])), addBtn('penalties', 'Dodaj kary'))}
  ${sec('sad', 'Sąd Szkolny: odwołania ucznia', apTable(aps), addBtn('appeals', 'Złóż odwołanie w imieniu ucznia'))}
  ${sec('terminy', 'Terminy: odpowiedzi ustne ucznia i nadchodzące wydarzenia klasy', tb(['Data', 'Rodzaj', 'Tytuł', 'Przedmiot', 'Uczeń'], evs.map(e => [e.date, e.kind, e.title, e.subject_id ? lbl('subjects', e.subject_id) : '', e.student_id ? lbl('students', e.student_id) : '']), evs.map(e => ['events', e.id])))}
  ${sec('os', 'Oś czasu: cała historia ucznia', tl.length ? `<div class="w"><table><tr><th>Data</th><th>Rodzaj</th><th>Opis</th><th>Stan</th></tr>${tl.map(x => `<tr><td>${esc(x.d)}</td><td><span class="bd ${TLC[x.type]}">${x.type}</span></td><td class="lt" style="white-space:normal">${esc(x.text)}</td><td>${fmt(x.st)}</td></tr>`).join('')}</table></div>` : '<div class="w em">Brak zdarzeń.</div>')}
  ${sec('zmiany', 'Historia zmian: edycje i usunięte wpisy tego ucznia', hist.length ? `<div class="w"><table><tr><th>Kiedy</th><th>Tabela</th><th>Akcja</th><th>Opis</th><th class="np"></th></tr>${hist.map(h => `<tr><td>${esc(new Date(h.at).toLocaleString('pl'))}</td><td>${esc((T[h.tbl] || {}).l || h.tbl)}</td><td>${esc(h.action)}</td><td style="white-space:normal">${esc(h.label)}</td><td class="np ra"><button class="e" data-hr="${h.id}">${h.action === 'edycja' ? 'Cofnij zmianę' : 'Przywróć'}</button></td></tr>`).join('')}</table></div>` : '<div class="w em">Brak zapisanych zmian ani usuniętych wpisów.</div>')}`;
  $('#pfb').onclick = () => { tab = 'students'; PROF = ''; scrollTo(0, 0); view(); };
  $('#pfk').onclick = () => { const o = SEM; SEM = ''; card(sid); SEM = o; };
  $('#pfp').onclick = () => print();
  $('#pfe').onclick = () => openForm('students', sid);
  $('#pfd').onclick = () => delRec('students', sid);
  m.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const el = document.getElementById('ps-' + b.dataset.go); if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'}); });
  const qa = {grades: () => openForm('grades', null, {student_id: sid}), attendance: () => openForm('attendance', null, {student_id: sid}), notes: () => openForm('notes', null, {student_id: sid}), discipline: () => openForm('discipline', null, {student_id: sid}), penalties: () => penaltyForm({student_id: sid}), appeals: () => appealForm({student_id: sid})};
  m.querySelectorAll('[data-qa]').forEach(b => b.onclick = () => qa[b.dataset.qa]());
  m.querySelectorAll('[data-hr]').forEach(b => b.onclick = () => restore(D.history.find(h => h.id === b.dataset.hr)));
  bindActs();
}

/* ---------- Szukaj w całym dzienniku (Ctrl+K) ---------- */
function searchModal() {
  const o = modal('Szukaj w całym dzienniku', '<label>Szukaj<input id="gs" placeholder="Nazwisko, przedmiot, temat, powód…"></label><div id="gr2"></div><div class="ma"><button class="g" id="cl">Zamknij</button></div>');
  const run = () => {
    const q = o.querySelector('#gs').value.trim().toLowerCase(), box = o.querySelector('#gr2');
    if (q.length < 2) { box.innerHTML = '<p class="mtxt mu">Wpisz co najmniej 2 znaki.</p>'; return; }
    const out = [];
    for (const k of Object.keys(T)) { if (k === 'changes') continue; for (const r of (D[k] || [])) { const t = cellsOf(r, k).join(' · '); if (t.toLowerCase().includes(q)) out.push([k, r.id, t]); } }
    box.innerHTML = out.length ? `<br><div class="w"><table>${out.slice(0,60).map(x=>`<tr><td><span class="bd in">${esc(T[x[0]].l)}</span></td><td style="white-space:normal">${esc(x[2])}</td><td class="ra">${x[0]==='students'?`<button class="e" data-pf="${x[1]}">Profil</button>`:''}${x[0]==='appeals'?`<button class="e" data-ac="${x[1]}">Sprawa</button>`:''}<button class="e" data-e="${x[0]}|${x[1]}">Edytuj</button></td></tr>`).join('')}</table></div>${out.length>60?'<p class="mtxt mu">Pokazano 60 z '+out.length+'. Zawęź wyszukiwanie.</p>':''}` : '<p class="mtxt mu">Brak wyników.</p>';
    box.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.e.split('|'); closeM(o); openForm(k, id); });
    box.querySelectorAll('[data-pf]').forEach(b => b.onclick = () => { closeM(o); openProfile(b.dataset.pf); });
    box.querySelectorAll('[data-ac]').forEach(b => b.onclick = () => { closeM(o); judgeModal(b.dataset.ac); });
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
   <p class="em full hint">Powiadomienia (terminarz, terminy kar i rozprawy Sądu Szkolnego) pojawiają się po otwarciu aplikacji (dziś i jutro). Kopia zapasowa nie zawiera historii zmian.</p>
   <div class="ma"><button class="g" id="cl">Zamknij</button></div></div>`);
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelector('#bx').onclick = () => { const x = {version: 10, app: APP_VERSION, at: new Date().toISOString(), data: {}}; BK.forEach(t => x.data[t] = D[t] || []); dl('e-dziennik-kopia-' + today() + '.json', JSON.stringify(x), 'application/json'); };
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
/* =====================================================================
   v1.01.00 – NOWE MODUŁY
   Sąd Szkolny, plan tygodniowy (każdy tydzień może być inny), szybkie odwołania i zastępstwa,
   tematy lekcji z planu, szybsze wprowadzanie danych.
   ===================================================================== */

/* ---------- Daty i tygodnie ---------- */
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return ymd(d); };
const monOf = s => { const d = new Date((s || today()) + 'T12:00:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); };
const wdOf = s => new Date(s + 'T12:00:00').getDay();
const WDN = ['Niedziela','Poniedziałek','Wtorek','Środa','Czwartek','Piątek','Sobota'];
const dmy = s => s ? s.slice(8, 10) + '.' + s.slice(5, 7) + '.' + s.slice(0, 4) : '';
const dm = s => s ? s.slice(8, 10) + '.' + s.slice(5, 7) : '';
const cut = (s, n) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
function isoWeek(s) {
  const d = new Date(s + 'T12:00:00');
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const w1 = new Date(d.getFullYear(), 0, 4, 12);
  return 1 + Math.round(((d - w1) / 864e5 - 3 + ((w1.getDay() + 6) % 7)) / 7);
}
// w weekend „bieżący tydzień” w planie to najbliższy tydzień szkolny
const schoolMon = () => { const t = today(), w = wdOf(t); return monOf(w === 0 || w === 6 ? addDays(t, 2) : t); };
// Wielkanoc (kalendarz gregoriański)
function easterDate(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return y + '-' + String(mo).padStart(2, '0') + '-' + String(da).padStart(2, '0');
}

/* ---------- Plan lekcji: plan domyślny + własny plan każdego tygodnia ---------- */
// Wiersz planu z week_start = poniedziałek danego tygodnia należy tylko do tego tygodnia.
// Jeśli tydzień ma własne wiersze, całkowicie zastępują one plan domyślny (week_start puste) w tym tygodniu.
const weekRows = mon => D.timetable.filter(r => r.week_start === mon);
const ownWeek = mon => weekRows(mon).length > 0;
const defRows = () => D.timetable.filter(r => !r.week_start);
const planFor = ds => { const w = weekRows(monOf(ds)); return w.length ? w : defRows(); };
const ttScope = r => TW.mode === 'week' ? (ownWeek(TW.mon) ? r.week_start === TW.mon : !r.week_start) : !r.week_start;
TW.mode = ls('twmode') === 'default' ? 'default' : 'week';
TW.mon = schoolMon();
const lessonOf = (ds, r) => D.lessons.find(l => l.date === ds && l.class_id === r.class_id && l.lesson_no === r.lesson_no && l.subject_id === r.subject_id)
  || D.lessons.find(l => l.date === ds && l.class_id === r.class_id && l.lesson_no === r.lesson_no);
const sameRow = (x, r) => x.weekday === r.weekday && x.lesson_no === r.lesson_no && x.class_id === r.class_id && x.subject_id === r.subject_id && (x.room || '') === (r.room || '');
const ownRow = r => r.week_start === TW.mon ? r : weekRows(TW.mon).find(x => sameRow(x, r));

// tworzy własny plan tygodnia jako kopię planu domyślnego
async function materialize(mon) {
  if (ownWeek(mon)) return true;
  const rows = defRows().map(r => ({class_id: r.class_id, subject_id: r.subject_id, weekday: r.weekday, lesson_no: r.lesson_no, room: r.room, week_start: mon}));
  if (rows.length) {
    const { error } = await sb.from('timetable').insert(rows);
    if (error) { msg('Nie udało się utworzyć planu tygodnia: ' + error.message + '. Czy uruchomiono schema_update_v10.sql?'); return false; }
  }
  await load('timetable');
  return true;
}
// zmiana planu w widoku tygodnia: jeśli tydzień używa planu domyślnego, najpierw tworzy jego własną kopię
function needOwn(cb) {
  if (TW.mode !== 'week' || ownWeek(TW.mon)) return cb();
  ask('Ten tydzień (' + dm(TW.mon) + ' – ' + dm(addDays(TW.mon, 4)) + ') korzysta z planu domyślnego. Żeby zmienić go tylko w tym tygodniu, utworzę dla niego własny plan jako kopię planu domyślnego. Plan domyślny i inne tygodnie się nie zmienią. Kontynuować?',
    async () => { if (await materialize(TW.mon)) { view(); cb(); } }, 'Utwórz plan tygodnia');
}

function ttView() {
  const wk = TW.mode === 'week';
  const bar = `<div class="bar np"><div class="bl"><div class="sg2" role="group" aria-label="Widok planu"><button type="button" data-tm="week" class="${wk ? 'on' : ''}">Tydzień</button><button type="button" data-tm="default" class="${wk ? '' : 'on'}">Plan domyślny</button></div>`
    + (wk ? `<button type="button" class="g" id="tw-p">‹ Poprzedni</button><button type="button" class="g" id="tw-t">Bieżący tydzień</button><button type="button" class="g" id="tw-n">Następny ›</button><label class="inl"><span class="sr">Przejdź do daty</span><input type="date" id="tw-d" value="${TW.mon}" title="Przejdź do tygodnia z tą datą"></label>` : '')
    + `</div><div class="br">` + (wk ? `<button type="button" class="g" id="tw-c">${ic('copy', 16)}Kopiuj plan na kolejne tygodnie</button>${ownWeek(TW.mon) ? '<button type="button" class="g" id="tw-r">Wróć do planu domyślnego</button>' : ''}` : '') + `</div></div>`;
  if (!wk) return bar + '<p class="mu np ttn">Plan domyślny obowiązuje w każdym tygodniu, który nie ma własnego planu. Własny plan tygodnia ustawisz w widoku „Tydzień”.</p>' + grid();
  const own = ownWeek(TW.mon);
  const info = `<div class="wki"><b>Tydzień ${isoWeek(TW.mon)}</b><span>${dmy(TW.mon)} – ${dmy(addDays(TW.mon, 4))}</span><span class="bd ${own ? 'wa' : 'mu'}">${own ? 'własny plan tygodnia' : 'plan domyślny'}</span>${TW.mon === schoolMon() ? '<span class="bd ok">bieżący tydzień</span>' : ''}</div>`;
  return bar + info + weekGrid();
}
function weekGrid() {
  const mon = TW.mon, own = ownWeek(mon), src = own ? weekRows(mon) : defRows(), rs = src.filter(r => !Fl.c || r.class_id === Fl.c);
  const maxN = Math.max(8, ...src.map(r => r.lesson_no || 0));
  const days = [0, 1, 2, 3, 4].map(i => addDays(mon, i));
  let h = '<tr><th class="wn"></th>' + days.map((ds, i) => {
    const ev = D.events.filter(e => e.date === ds && (!Fl.c || !e.class_id || e.class_id === Fl.c));
    const ap = (D.appeals || []).filter(a => a.hearing_date === ds && apOpen(a));
    return `<th class="${ds === today() ? 'tdh' : ''}">${WDN[i + 1]}<br><span class="wd">${dm(ds)}</span>${ev.map(e => `<div class="wev" title="${esc(e.kind + ': ' + e.title)}">★ ${esc(cut(e.title, 28))}</div>`).join('')}${ap.map(a => `<div class="wev" title="Rozprawa Sądu Szkolnego">⚖ ${esc(lbl('students', a.student_id))}</div>`).join('')}</th>`;
  }).join('') + '</tr>';
  for (let n = 1; n <= maxN; n++) {
    h += `<tr><td class="wn"><b>${n}</b></td>` + days.map((ds, i) => {
      const cs = rs.filter(r => r.weekday === i + 1 && r.lesson_no === n);
      return `<td class="gc wc${ds === today() ? ' tdc' : ''}" data-wd="${i + 1}" data-wn="${n}" title="Kliknij, aby zarządzać lekcją">` + cs.map(r => {
        const l = lessonOf(ds, r), st = l && l.status !== 'odbyta' ? l.status : '';
        return `<div class="wl${st ? (st === 'odwołana' ? ' x' : ' s') : ''}"><b>${esc(lbl('subjects', r.subject_id))}</b>${Fl.c ? '' : ' <span class="mu">' + esc(lbl('classes', r.class_id)) + '</span>'}${r.room ? ' <span class="mu">s. ' + esc(r.room) + '</span>' : ''}${st ? `<br><span class="bd ${st === 'odwołana' ? 'er' : 'wa'}">${esc(st)}${l.substitute ? ': ' + esc(l.substitute) : ''}</span>` : ''}${l && l.topic ? `<div class="wt">${esc(cut(l.topic, 60))}</div>` : ''}</div>`;
      }).join('') + '</td>';
    }).join('') + '</tr>';
  }
  return `<div class="w"><table class="wk">${h}</table></div>`;
}
// kliknięcie komórki planu tygodnia: lekcje w tym terminie i akcje
function weekCell(wd, n) {
  const mon = TW.mon, ds = addDays(mon, wd - 1), src = ownWeek(mon) ? weekRows(mon) : defRows();
  const rs = src.filter(r => r.weekday === wd && r.lesson_no === n);
  const body = rs.length ? `<div class="w"><table>${rs.map((r, i) => { const l = lessonOf(ds, r);
    return `<tr><td style="white-space:normal"><b>${esc(lbl('subjects', r.subject_id))}</b> · ${esc(lbl('classes', r.class_id))}${r.room ? ' · sala ' + esc(r.room) : ''}<br>${l ? fmt(l.status) + (l.topic ? ' ' + esc(l.topic) : '') + (l.substitute ? ' (zastępca: ' + esc(l.substitute) + ')' : '') + (l.note ? ' – ' + esc(l.note) : '') : '<span class="mu">brak wpisu o tej lekcji w tym dniu</span>'}</td>
    <td class="ra"><button class="e" data-wt="${i}">Temat / status</button><button class="e" data-wc="${i}">Odwołaj / zastępstwo</button><button class="e" data-we="${i}">Edytuj plan</button><button class="d" data-wx="${i}">Usuń z planu</button></td></tr>`; }).join('')}</table></div>` : '<p class="mtxt mu">Brak lekcji w planie w tym terminie.</p>';
  const o = modal(WDN[wd] + ' ' + dmy(ds) + ', lekcja ' + n, body + `<div class="ma"><button class="g" id="cl">Zamknij</button><button class="p" id="wa">${ic('plus', 16)}Dodaj lekcję do planu</button></div>`);
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelectorAll('[data-wt]').forEach(b => b.onclick = () => { const r = rs[+b.dataset.wt], l = lessonOf(ds, r); closeM(o); l ? openForm('lessons', l.id) : openForm('lessons', null, {date: ds, class_id: r.class_id, subject_id: r.subject_id, lesson_no: n}); });
  o.querySelectorAll('[data-wc]').forEach(b => b.onclick = () => { const r = rs[+b.dataset.wc], l = lessonOf(ds, r); closeM(o); l ? openForm('changes', l.id) : openForm('changes', null, {date: ds, class_id: r.class_id, subject_id: r.subject_id, lesson_no: n, status: 'odwołana'}); });
  o.querySelectorAll('[data-we]').forEach(b => b.onclick = () => { const r = rs[+b.dataset.we]; closeM(o); needOwn(() => { const x = ownRow(r); if (!x) return msg('Nie znaleziono tej lekcji w planie tygodnia.'); openForm('timetable', x.id); }); });
  o.querySelectorAll('[data-wx]').forEach(b => b.onclick = () => { const r = rs[+b.dataset.wx]; closeM(o); needOwn(() => { const x = ownRow(r); if (!x) return msg('Nie znaleziono tej lekcji w planie tygodnia.'); delRec('timetable', x.id); }); });
  o.querySelector('#wa').onclick = () => { closeM(o); needOwn(() => openForm('timetable', null, {weekday: wd, lesson_no: n, class_id: Fl.c || undefined, week_start: TW.mon})); };
}
// usuwa własny plan tygodnia (tydzień wraca do planu domyślnego)
function resetWeek() {
  const rows = weekRows(TW.mon);
  ask('Usunąć własny plan tego tygodnia (lekcji: ' + rows.length + ') i wrócić do planu domyślnego? Możesz je przywrócić w „Historia i kosz”.', async () => {
    const { error } = await sb.from('timetable').delete().eq('week_start', TW.mon);
    if (error) return msg('Nie udało się usunąć: ' + error.message);
    for (const x of rows) await logH('timetable', 'usunięto', x.id, x, []);
    await Promise.all(TABLES.map(load)); view(); toast('Tydzień korzysta znów z planu domyślnego.');
  }, 'Tak, wróć do domyślnego');
}
// kopiuje plan oglądanego tygodnia na kolejne tygodnie (co tydzień, co drugi: A/B, itd.)
function copyWeekModal() {
  const own = ownWeek(TW.mon), src = own ? weekRows(TW.mon) : defRows();
  if (!src.length) return msg('Ten tydzień nie ma żadnych lekcji w planie. Najpierw dodaj lekcje.');
  const o = modal('Kopiuj plan tygodnia', `<form id="cwf" class="mf"><p class="mtxt full">Źródło: tydzień ${dmy(TW.mon)} – ${dmy(addDays(TW.mon, 4))} (lekcji: ${src.length}, ${own ? 'plan własny' : 'plan domyślny'}).</p>
   <label>Co ile tygodni<select name="step"><option value="1">co tydzień (każdy kolejny)</option><option value="2">co drugi tydzień (tygodnie A/B)</option><option value="3">co trzeci tydzień</option><option value="4">co czwarty tydzień</option></select></label>
   <label>Ile razy skopiować<input type="number" name="cnt" min="1" max="52" value="1" required></label>
   <label class="ck full"><input type="checkbox" name="ow">Nadpisz plany tygodni, które mają już własny plan</label>
   <p class="em full hint" id="cwp"></p>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Kopiuj</button></div></form>`);
  const f = o.querySelector('#cwf');
  const targets = () => { const st = +f.step.value, n = Math.max(1, Math.min(52, +f.cnt.value || 1)); return Array.from({length: n}, (_, i) => addDays(TW.mon, 7 * st * (i + 1))); };
  const pv = () => { const t = targets(), ex = t.filter(ownWeek).length; f.querySelector('#cwp').textContent = 'Plan zostanie skopiowany na tygodnie: ' + t.map(m => dm(m)).slice(0, 8).join(', ') + (t.length > 8 ? ' … ' + dm(t[t.length - 1]) : '') + ' (łącznie ' + t.length + ').' + (ex ? ' Własny plan ma już: ' + ex + ' z nich' + (f.ow.checked ? ' (zostaną nadpisane).' : ' (zostaną pominięte).') : ''); };
  f.addEventListener('input', pv); f.addEventListener('change', pv); pv();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    let done = 0, skip = 0;
    for (const mon of targets()) {
      const ex = weekRows(mon);
      if (ex.length) {
        if (!f.ow.checked) { skip++; continue; }
        const { error: e1 } = await sb.from('timetable').delete().eq('week_start', mon);
        if (e1) return msg('Nie udało się nadpisać tygodnia ' + dmy(mon) + ': ' + e1.message);
        for (const x of ex) await logH('timetable', 'usunięto', x.id, x, []);
      }
      const rows = src.map(r => ({class_id: r.class_id, subject_id: r.subject_id, weekday: r.weekday, lesson_no: r.lesson_no, room: r.room, week_start: mon}));
      const { error } = await sb.from('timetable').insert(rows);
      if (error) return msg('Nie udało się skopiować na tydzień ' + dmy(mon) + ': ' + error.message);
      done++;
    }
    closeM(o); await Promise.all([load('timetable'), load('history')]); view();
    toast('Skopiowano plan na tygodni: ' + done + (skip ? ' (pominięto: ' + skip + ')' : '') + '.');
  };
}

/* =====================================================================
   SĄD SZKOLNY
   Odwołania od: kar administracyjnych, uwag, upomnień i nagan (wychowawcy i dyrektora),
   zawieszeń i wyrzuceń. Odwołanie wnosisz w imieniu ucznia, a następnie jako sędzia
   umarzasz, łagodzisz albo utrzymujesz decyzję w mocy.
   ===================================================================== */
const judgeName = () => (D.settings && D.settings[0] && D.settings[0].judge_name) || 'Sędzia Sądu Szkolnego';
const apOpen = a => a.status === 'złożone' || a.status === 'w rozpatrywaniu';
const apFor = (t, id) => (D.appeals || []).filter(a => a.target_type === t && a.target_id === id).sort((x, y) => String(y.created_at).localeCompare(String(x.created_at)));
const apLast = (t, id) => apFor(t, id)[0];
const apStr = (t, id) => { const a = apLast(t, id); if (!a) return ''; if (apOpen(a)) return 'odwołanie w toku'; if (a.status === 'wycofane') return 'odwołanie wycofane'; return 'po odwołaniu: ' + (a.decision || '—'); };
// od czego można się odwołać
const canAppeal = (t, r) => t === 'penalties' ? r.status !== 'umorzona' : t === 'notes' ? r.kind === 'uwaga' && !r.annulled : t === 'discipline' ? !!r.active && !r.annulled : false;
// przycisk w wierszu: „Odwołanie” albo „Odwołanie: rozpatrz” (gdy sprawa jest w toku)
const apBtn = (t, r) => {
  const a = apLast(t, r.id);
  if (a && apOpen(a)) return `<button class="e" data-ac="${a.id}">Odwołanie: rozpatrz</button>`;
  return canAppeal(t, r) ? `<button class="e" data-ap="${t}|${r.id}">Odwołanie</button>` : '';
};
const apTargetRow = a => (D[a.target_type] || []).find(r => r.id === a.target_id);
const apTypeShort = t => ({penalties: 'Kara', notes: 'Uwaga', discipline: 'Dyscyplina'}[t] || t);
function apTargetLabel(t, r) {
  if (t === 'penalties') return r.kind + (isMoney(r) ? ' (' + zl(r.amount) + ')' : '') + (r.hours ? ', ' + r.hours + ' godz.' : '') + ' z dnia ' + r.date + (r.reason ? ' – ' + r.reason : '');
  if (t === 'notes') return 'uwaga z dnia ' + r.date + ': ' + r.content;
  return r.kind + ' z dnia ' + r.date + (r.kind === 'zawieszenie' ? (r.indefinite ? ' (bezterminowo)' : r.until ? ' (do ' + r.until + ')' : '') : '') + (r.reason ? ' – ' + r.reason : '');
}
function apCurrent(a) {
  const r = apTargetRow(a);
  if (!r) return 'wpis został usunięty';
  if (a.target_type === 'penalties') return pSt(r) + (isMoney(r) ? ', do zapłaty ' + zl(pDue(r)) : '');
  if (a.target_type === 'notes') return r.annulled ? 'umorzona' : 'obowiązuje';
  return discSt(r);
}
const stClass = sid => { const s = D.students.find(x => x.id === sid); return s ? lbl('classes', s.class_id) : '—'; };
const nextCaseNo = () => {
  const y = new Date().getFullYear(), n = (D.appeals || []).filter(a => String(a.case_no || '').startsWith('SS/' + y + '/')).map(a => +String(a.case_no).split('/')[2] || 0);
  return 'SS/' + y + '/' + String((n.length ? Math.max(...n) : 0) + 1).padStart(3, '0');
};
// tabela odwołań (profil ucznia, statystyki)
function apTable(list) {
  const L = list.slice().sort((x, y) => String(y.filed_date).localeCompare(String(x.filed_date)));
  return tb(['Nr sprawy', 'Złożono', 'Dotyczy', 'Zaskarżona decyzja', 'Status', 'Wyrok'],
    L.map(a => [a.case_no || '', a.filed_date, a.target_kind || '', cut(a.target_label, 90), a.status, a.decision || '']),
    L.map(a => ['appeals', a.id, `<button class="e" data-ac="${a.id}">${apOpen(a) ? 'Rozpatrz' : 'Szczegóły'}</button>`]));
}

/* ---------- Nowe odwołanie (wnoszone w imieniu ucznia) ---------- */
function appealForm(pre) {
  pre = pre || {};
  if (!D.students.length) return msg('Najpierw dodaj uczniów.');
  const opt = s => `<option value="${s.id}"${s.id === pre.student_id ? ' selected' : ''}>${esc(s.last_name + ' ' + s.first_name)}</option>`;
  const grp = D.classes.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(c => {
    const st = D.students.filter(s => s.class_id === c.id).sort((a, b) => a.last_name.localeCompare(b.last_name, 'pl'));
    return st.length ? `<optgroup label="${esc(c.name)}">${st.map(opt).join('')}</optgroup>` : '';
  }).join('');
  const orph = D.students.filter(s => !D.classes.some(c => c.id === s.class_id));
  const o = modal('Odwołanie do Sądu Szkolnego', `<form id="apf" class="mf">
   <p class="em full hint">Wnosisz odwołanie w imieniu ucznia. Potem, jako sędzia, rozpatrzysz je: możesz umorzyć decyzję, złagodzić ją albo nic nie zmieniać.</p>
   <label class="full">Uczeń<select name="s" required><option value="">— wybierz ucznia —</option>${grp}${orph.length ? `<optgroup label="— bez klasy —">${orph.map(opt).join('')}</optgroup>` : ''}</select></label>
   <fieldset class="chk full"><legend>Od jakiej decyzji wnosi odwołanie (wybierz jedną)</legend><div class="apl" id="apl"></div></fieldset>
   <label>Wnoszący<select name="by">${FILER.map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
   <label>Żądanie<select name="rq">${REQK.map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
   <label>Data złożenia<input type="date" name="d" value="${today()}" required></label>
   <label>Data rozprawy (opcjonalnie)<input type="date" name="h"></label>
   <label class="full">Uzasadnienie odwołania (co podaje uczeń)<textarea name="r" rows="5" required></textarea></label>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button type="button" class="g" id="go2">Złóż i rozpatrz od razu</button><button class="p">Złóż odwołanie</button></div></form>`);
  const f = o.querySelector('#apf');
  const lst = () => {
    const sid = f.s.value, box = o.querySelector('#apl');
    if (!sid) { box.innerHTML = '<span class="mu">Najpierw wybierz ucznia.</span>'; return; }
    const items = [];
    D.penalties.filter(r => r.student_id === sid && canAppeal('penalties', r)).forEach(r => items.push(['penalties', r]));
    D.notes.filter(r => r.student_id === sid && canAppeal('notes', r)).forEach(r => items.push(['notes', r]));
    D.discipline.filter(r => r.student_id === sid && canAppeal('discipline', r)).forEach(r => items.push(['discipline', r]));
    items.sort((a, b) => String(b[1].date).localeCompare(String(a[1].date)));
    box.innerHTML = items.length ? items.map(([t, r]) => {
      const last = apLast(t, r.id), open = last && apOpen(last);
      return `<label class="ck api"><input type="radio" name="tg" value="${t}|${r.id}"${open ? ' disabled' : ''}${pre.target_type === t && pre.target_id === r.id && !open ? ' checked' : ''}><span><span class="bd in">${esc(apTypeShort(t))}</span> ${esc(apTargetLabel(t, r))}${open ? ' <span class="bd wa">odwołanie w toku</span>' : last && last.status === 'rozpatrzone' ? ' <span class="bd mu">' + esc('po odwołaniu: ' + last.decision) + '</span>' : ''}</span></label>`;
    }).join('') : '<span class="mu">Ten uczeń nie ma decyzji, od których można się odwołać (kary, uwagi, upomnienia, nagany, zawieszenia, wyrzucenia).</span>';
  };
  f.s.onchange = lst; lst();
  o.querySelector('#cx').onclick = () => closeM(o);
  const run = async judgeNow => {
    if (!f.reportValidity()) return;
    const tg = f.querySelector('input[name=tg]:checked');
    if (!tg) return msg('Wybierz decyzję, od której składane jest odwołanie.');
    const [t, id] = tg.value.split('|'), r = (D[t] || []).find(x => x.id === id);
    if (!r) return msg('Nie znaleziono tej decyzji.');
    const prev = apFor(t, id).filter(a => a.status === 'rozpatrzone');
    const save2 = async () => {
      const row = {student_id: f.s.value, case_no: nextCaseNo(), target_type: t, target_id: id, target_kind: t === 'notes' ? 'uwaga' : r.kind, target_label: apTargetLabel(t, r),
        filed_by: f.by.value, filed_date: f.d.value, request: f.rq.value, reason: f.r.value.trim(), hearing_date: f.h.value || null, status: 'złożone'};
      const { data, error } = await sb.from('appeals').insert(row).select().single();
      if (error) return msg('Nie udało się zapisać odwołania: ' + error.message + '. Czy uruchomiono schema_update_v10.sql?');
      closeM(o); await load('appeals'); view(); toast('Złożono odwołanie ' + row.case_no + '.');
      if (judgeNow) judgeModal(data.id);
    };
    if (prev.length) ask('Od tej decyzji składano już odwołanie (wyrok: ' + prev[0].decision + '). Czy złożyć kolejne?', save2, 'Tak, złóż');
    else await save2();
  };
  f.onsubmit = e => { e.preventDefault(); run(false); };
  o.querySelector('#go2').onclick = () => run(true);
}

/* ---------- Złagodzenie: pola formularza zależne od rodzaju decyzji ---------- */
function mitHtml(a, tr) {
  if (a.target_type === 'penalties') {
    return `<label class="full">Rodzaj kary po złagodzeniu<select name="m_kind">${PK.map(k => `<option${k === tr.kind ? ' selected' : ''}>${esc(k)}</option>`).join('')}</select></label>
    <label data-w="amount">Kwota (zł), obecnie ${esc(zl(tr.amount))}<input type="number" name="m_amount" step="0.01" min="0" value="${tr.amount ?? ''}"></label>
    <label data-w="hours">Czas (godz.)<input type="number" name="m_hours" step="0.01" min="0" value="${tr.hours ?? ''}"></label>
    <label>Termin wykonania / zapłaty<input type="date" name="m_due" value="${esc(tr.due || '')}"></label>
    <label data-w="from">Od (okres obowiązywania)<input type="date" name="m_pfrom" value="${esc(tr.arrest_from || '')}"></label>
    <label data-w="to">Do (okres obowiązywania)<input type="date" name="m_pto" value="${esc(tr.arrest_to || '')}"></label>
    <label class="full">Opis kary po zmianie<textarea name="m_details" rows="3">${esc(tr.details || '')}</textarea></label>`;
  }
  if (a.target_type === 'notes') {
    return `<label>Rodzaj po złagodzeniu<select name="m_nkind"><option value="uwaga"${tr.kind === 'uwaga' ? ' selected' : ''}>uwaga</option><option value="wiadomość"${tr.kind === 'wiadomość' ? ' selected' : ''}>wiadomość (przestaje być uwagą)</option></select></label>
    <label class="full">Treść po złagodzeniu<textarea name="m_content" rows="4">${esc(tr.content || '')}</textarea></label>`;
  }
  const lab = k => k === 'skrócenie' ? 'Skrócić zawieszenie (podam nową datę końca)' : k === 'zawieszenie' ? 'Zamienić wyrzucenie na zawieszenie' : 'Zmienić na: ' + k;
  const opts = LIGHTER[tr.kind] || [];
  return `<label class="full">Sposób złagodzenia<select name="m_to">${opts.map(k => `<option value="${esc(k)}">${esc(lab(k))}</option>`).join('')}</select></label>
    <label data-dw="until">Zawieszony do (nowa data końca)<input type="date" name="m_until"></label>
    <label class="ck" data-dw="ind"><input type="checkbox" name="m_ind">Zawieszenie bezterminowe</label>
    <label class="ck full" data-dw="skip"><input type="checkbox" name="m_skip" checked>Nie wliczaj złagodzonego wpisu do automatycznych przeliczeń</label>`;
}
// oblicza zmianę, którą wywoła wyrok; zwraca {patch, changes, restore} albo {err}
function buildPatch(a, tr, dec, f) {
  const t = a.target_type, E = n => f.elements[n];
  const g = n => { const el = E(n); return !el || el.disabled || el.value === '' ? null : el.value; };
  const nn = n => g(n) === null ? null : +g(n);
  const res = {patch: {}, changes: '', restore: []};
  if (dec === 'umorzono') {
    if (t === 'penalties') { res.patch = {status: 'umorzona', done_date: null}; res.changes = 'Karę „' + tr.kind + '” umorzono.' + (isMoney(tr) && +tr.paid > 0 ? ' Wpłacono wcześniej ' + zl(tr.paid) + ': zwrot poza systemem.' : ''); }
    else if (t === 'notes') { res.patch = {annulled: true}; res.changes = 'Uwagę umorzono (przestaje być liczona).'; }
    else {
      res.patch = {annulled: true, active: false}; res.changes = 'Decyzję „' + tr.kind + '” umorzono.';
      const cb = E('m_restore');
      if (cb && !cb.disabled && cb.checked) { res.restore = D.discipline.filter(x => x.converted_into === tr.id).map(x => x.id); if (res.restore.length) res.changes += ' Przywrócono wcześniejsze wpisy: ' + res.restore.length + '.'; }
    }
    return res;
  }
  if (t === 'penalties') {
    const kind = E('m_kind').value, money = MONEY.includes(kind), per = PERIOD_K.includes(kind), hrs = HOURS_K.includes(kind), p = {kind};
    p.amount = money ? nn('m_amount') : null; p.hours = hrs ? nn('m_hours') : null; p.due = g('m_due');
    p.arrest_from = per ? g('m_pfrom') : null; p.arrest_to = per ? g('m_pto') : null; p.details = (E('m_details').value || '').trim() || null;
    if (money && !(p.amount > 0)) return {err: 'Podaj kwotę kary po złagodzeniu (większą od zera).'};
    if (kind === 'areszt' && !p.arrest_from) return {err: 'Areszt: podaj datę rozpoczęcia.'};
    if (p.arrest_from && p.arrest_to && p.arrest_to < p.arrest_from) return {err: 'Data „do” nie może być wcześniejsza niż „od”.'};
    if (kind === tr.kind && money && p.amount > +tr.amount + 0.001) return {err: 'Po złagodzeniu kwota nie może być wyższa niż obecna (' + zl(tr.amount) + ').'};
    if (kind === tr.kind && hrs && p.hours != null && tr.hours != null && p.hours > +tr.hours + 0.001) return {err: 'Po złagodzeniu liczba godzin nie może być większa niż obecna (' + tr.hours + ').'};
    const oldPaid = +tr.paid || 0;
    p.paid = money ? Math.min(oldPaid, p.amount) : 0;
    if (money && p.paid >= p.amount - 0.001 && pOpen(tr)) { p.status = 'wykonana'; p.done_date = today(); p.paid = p.amount; }
    const diffs = [], dv = (k, lab, fn) => { const x = fn ? fn(tr[k]) : (tr[k] ?? '—'), y = fn ? fn(p[k]) : (p[k] ?? '—'); if (String(x) !== String(y)) diffs.push(lab + ': ' + x + ' → ' + y); };
    dv('kind', 'rodzaj'); dv('amount', 'kwota', v => v == null ? '—' : zl(v)); dv('hours', 'godziny'); dv('due', 'termin'); dv('arrest_from', 'okres od'); dv('arrest_to', 'okres do');
    if ((tr.details || null) !== p.details) diffs.push('zmieniono opis kary');
    if (!diffs.length) return {err: 'Nie wprowadzono żadnej zmiany. Zmień karę albo wybierz „Nic nie zmieniać”.'};
    res.patch = p;
    res.changes = 'Złagodzono karę (' + diffs.join('; ') + ').' + (money && oldPaid > p.amount + 0.001 ? ' Nadpłata ' + zl(oldPaid - p.amount) + ' do zwrotu poza systemem.' : '') + (!money && isMoney(tr) && oldPaid > 0 ? ' Wpłacono wcześniej ' + zl(oldPaid) + ': zwrot poza systemem.' : '');
    return res;
  }
  if (t === 'notes') {
    const nk = E('m_nkind').value, txt = (E('m_content').value || '').trim();
    if (!txt) return {err: 'Treść nie może być pusta.'};
    if (nk === tr.kind && txt === tr.content) return {err: 'Nie wprowadzono żadnej zmiany. Zmień uwagę albo wybierz „Nic nie zmieniać”.'};
    res.patch = {kind: nk, content: txt};
    res.changes = 'Złagodzono uwagę' + (nk !== tr.kind ? ' (zamieniono na „' + nk + '”)' : '') + (txt !== tr.content ? '; zmieniono treść' : '') + '.';
    return res;
  }
  // dyscyplina
  const to = E('m_to') ? E('m_to').value : '';
  if (!to) return {err: 'Tego wpisu nie można złagodzić (najniższy stopień). Możesz go umorzyć albo utrzymać w mocy.'};
  const p = {};
  if (to === 'skrócenie') {
    const u = g('m_until');
    if (!u) return {err: 'Podaj nową datę końca zawieszenia.'};
    if (!tr.indefinite && tr.until && u >= tr.until) return {err: 'Nowa data końca musi być wcześniejsza niż obecna (' + tr.until + ').'};
    p.until = u; p.indefinite = false;
    res.changes = 'Skrócono zawieszenie' + (tr.indefinite ? ' (z bezterminowego)' : ' z ' + tr.until) + ' do ' + u + '.';
  } else if (to === 'zawieszenie') {
    const ind = !!(E('m_ind') && !E('m_ind').disabled && E('m_ind').checked), u = g('m_until');
    if (!ind && !u) return {err: 'Podaj datę końca zawieszenia albo zaznacz zawieszenie bezterminowe.'};
    Object.assign(p, {kind: 'zawieszenie', indefinite: ind, until: ind ? null : u, skip_rules: false});
    res.changes = 'Wyrzucenie ze szkoły zamieniono na zawieszenie ' + (ind ? 'bezterminowe' : 'do ' + u) + '.';
  } else {
    Object.assign(p, {kind: to, until: null, indefinite: false, skip_rules: !!(E('m_skip') && E('m_skip').checked)});
    res.changes = 'Złagodzono „' + tr.kind + '” na „' + to + '”.';
  }
  p.reason = (tr.reason ? tr.reason + ' ' : '') + '[Po odwołaniu ' + (a.case_no || '') + ': ' + res.changes.replace(/\.$/, '') + ']';
  res.patch = p;
  return res;
}

/* ---------- Wydanie wyroku ---------- */
async function verdictRun(a, dec, f, o) {
  const t = a.target_type, tr = apTargetRow(a);
  const dd = f.elements.dd.value || today(), just = (f.elements.just.value || '').trim() || null, hd = f.elements.hd.value || a.hearing_date || null;
  let patch = null, changes = '', restore = [];
  if (!tr) changes = 'Zaskarżony wpis już nie istnieje. Wyrok zapisano bez zmian w danych.';
  else if (dec === 'utrzymano w mocy') changes = 'Decyzję utrzymano w mocy. Bez zmian.';
  else { const r = buildPatch(a, tr, dec, f); if (r.err) return msg(r.err); patch = r.patch; changes = r.changes; restore = r.restore; }
  if (patch) {
    await logH(t, 'edycja', tr.id, tr);
    const { error } = await sb.from(t).update(patch).eq('id', tr.id);
    if (error) return msg('Nie udało się zmienić decyzji: ' + error.message + '. Czy uruchomiono schema_update_v10.sql?');
    if (restore.length) { const { error: e2 } = await sb.from('discipline').update({active: true, converted_into: null}).in('id', restore); if (e2) msg('Decyzję zmieniono, ale nie udało się przywrócić wcześniejszych wpisów: ' + e2.message); }
  }
  const { error: e3 } = await sb.from('appeals').update({status: 'rozpatrzone', decision: dec, decision_date: dd, justification: just, changes, hearing_date: hd, data: patch ? {before: clean(tr), restored: restore} : null}).eq('id', a.id);
  if (e3) return msg('Zmieniono decyzję, ale nie udało się zapisać wyroku: ' + e3.message);
  closeM(o);
  await Promise.all(TABLES.map(load)); view();
  toast('Wyrok wydany: ' + dec + '.');
  if (patch && t === 'discipline' && patch.kind && !patch.skip_rules && !NOCOUNT.includes(patch.kind)) {
    const n = await applyRules(tr.student_id);
    if (n.length) { view(); msg(n.join(' ')); }
  }
}
// cofa wyrok: decyzja wraca do stanu sprzed wyroku, sprawa do rozpatrzenia
function undoVerdict(id) {
  const a = (D.appeals || []).find(x => x.id === id);
  if (!a) return;
  ask('Cofnąć wyrok w sprawie ' + (a.case_no || '') + '? Zaskarżona decyzja wróci do stanu sprzed wyroku, a sprawa wróci do rozpatrzenia.', async () => {
    const t = a.target_type, d = a.data, tr = apTargetRow(a);
    if (d && d.before && tr) {
      await logH(t, 'edycja', tr.id, tr);
      const back = (t === 'notes' || t === 'discipline') ? {...d.before, annulled: !!d.before.annulled} : d.before;
      const { error } = await sb.from(t).update(back).eq('id', tr.id);
      if (error) return msg('Nie udało się przywrócić decyzji: ' + error.message);
      if (d.restored && d.restored.length) {
        const { error: e2 } = await sb.from('discipline').update({active: false, converted_into: tr.id}).in('id', d.restored);
        if (e2) return msg('Nie udało się ponownie zamknąć wcześniejszych wpisów: ' + e2.message);
      }
    }
    const { error } = await sb.from('appeals').update({status: 'złożone', decision: null, decision_date: null, justification: null, changes: null, data: null}).eq('id', id);
    if (error) return msg('Nie udało się cofnąć wyroku: ' + error.message);
    closeM(); await Promise.all(TABLES.map(load)); view(); toast('Cofnięto wyrok.' + (d && d.before && !tr ? ' Zaskarżony wpis już nie istnieje, więc przywrócono tylko sprawę.' : ''));
  }, 'Tak, cofnij wyrok');
}
async function apSetStatus(id, p, okMsg, o) {
  const { error } = await sb.from('appeals').update(p).eq('id', id);
  if (error) return msg('Nie udało się zapisać: ' + error.message);
  if (o) closeM(o);
  await load('appeals'); view(); toast(okMsg);
}

/* ---------- Karta sprawy i rozpatrzenie (sędzia) ---------- */
function judgeModal(id) {
  const a = (D.appeals || []).find(x => x.id === id);
  if (!a) return msg('Nie znaleziono sprawy.');
  const tr = apTargetRow(a), open = apOpen(a), kv = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  const sources = tr && a.target_type === 'discipline' ? D.discipline.filter(x => x.converted_into === tr.id) : [];
  const light = tr && a.target_type === 'discipline' ? (LIGHTER[tr.kind] || []) : ['x'];
  const head = `<dl class="kv">${kv('Nr sprawy', esc(a.case_no || '—'))}${kv('Uczeń', esc(lbl('students', a.student_id)))}${kv('Klasa', esc(stClass(a.student_id)))}${kv('Wnoszący', esc(a.filed_by || '—'))}${kv('Data złożenia', esc(a.filed_date || '—'))}${kv('Żądanie', esc(a.request || '—'))}${kv('Rozprawa', esc(a.hearing_date || '—'))}${kv('Status', fmt(a.status))}</dl>
   <p class="mu ap-n">Odwołanie wniesione do protokołu w imieniu ucznia.</p>
   <h4 class="ap-h">Zaskarżona decyzja</h4><p class="ap-t">${esc(a.target_label || '—')}</p><p class="ap-t mu">Obecny stan: ${esc(apCurrent(a))}</p>
   <h4 class="ap-h">Uzasadnienie odwołania</h4><p class="ap-t pre">${esc(a.reason || '—')}</p>`;
  let body = head;
  if (a.status === 'rozpatrzone') {
    body += `<h4 class="ap-h">Wyrok</h4><p class="ap-t">${fmt(a.decision)} <span class="mu">${esc(a.decision_date || '')}</span></p>${a.changes ? `<p class="ap-t pre">${esc(a.changes)}</p>` : ''}${a.justification ? `<h4 class="ap-h">Uzasadnienie wyroku</h4><p class="ap-t pre">${esc(a.justification)}</p>` : ''}
     <div class="ma"><button class="g" id="cl">Zamknij</button><button class="g" id="ed">Edytuj sprawę</button><button class="g" id="un">Cofnij wyrok</button><button class="p" id="pv">Wyrok (PDF)</button></div>`;
  } else if (a.status === 'wycofane') {
    body += `<h4 class="ap-h">Odwołanie wycofane</h4><p class="ap-t pre">${esc(a.changes || '')}</p><div class="ma"><button class="g" id="cl">Zamknij</button><button class="g" id="ed">Edytuj sprawę</button><button class="p" id="ro">Otwórz ponownie</button></div>`;
  } else {
    body += `<h4 class="ap-h">Rozstrzygnięcie sędziego</h4>
    <form id="jf" class="mf">
     <div class="dec3 full" role="radiogroup" aria-label="Rozstrzygnięcie">
      <label class="dcard"><input type="radio" name="dec" value="umorzono"><span><b>Umorzyć</b><small>decyzja przestaje obowiązywać</small></span></label>
      <label class="dcard"><input type="radio" name="dec" value="złagodzono"${light.length ? '' : ' disabled'}><span><b>Złagodzić</b><small>${light.length ? 'zmniejszasz karę lub stopień decyzji' : 'najniższy stopień, nie ma jak złagodzić'}</small></span></label>
      <label class="dcard"><input type="radio" name="dec" value="utrzymano w mocy"><span><b>Nic nie zmieniać</b><small>decyzja zostaje w mocy</small></span></label>
     </div>
     ${tr ? `<div class="mf full" id="mit" hidden>${mitHtml(a, tr)}</div>` : '<p class="em full hint">Zaskarżony wpis został usunięty, więc wyrok zostanie zapisany bez zmian w danych.</p>'}
     ${sources.length ? `<label class="ck full" id="rst" hidden><input type="checkbox" name="m_restore">Przywróć jako aktywne wcześniejsze wpisy, z których powstał ten wpis (${sources.length}). Przy kolejnym wpisie mogą zostać przeliczone ponownie</label>` : ''}
     <label>Data wyroku<input type="date" name="dd" value="${today()}" required></label>
     <label>Data rozprawy<input type="date" name="hd" value="${esc(a.hearing_date || '')}"></label>
     <label class="full">Uzasadnienie wyroku<textarea name="just" rows="4" placeholder="Dlaczego tak rozstrzygasz (pojawi się na wydruku wyroku)"></textarea></label>
     <div class="ma"><button type="button" class="g" id="cl">Zamknij</button><button type="button" class="g" id="wd">Wycofaj odwołanie</button><button type="button" class="g" id="hr">Zapisz jako „w rozpatrywaniu”</button><button class="p">Wydaj wyrok</button></div></form>`;
  }
  const o = modal('Sąd Szkolny: sprawa ' + esc(a.case_no || ''), body);
  const $$ = s => o.querySelector(s);
  if ($$('#cl')) $$('#cl').onclick = () => closeM(o);
  if ($$('#ed')) $$('#ed').onclick = () => { closeM(o); openForm('appeals', a.id); };
  if ($$('#un')) $$('#un').onclick = () => undoVerdict(a.id);
  if ($$('#pv')) $$('#pv').onclick = () => verdictPrint(a.id);
  if ($$('#ro')) $$('#ro').onclick = () => apSetStatus(a.id, {status: 'złożone', decision: null, decision_date: null, changes: null}, 'Sprawa otwarta ponownie.', o);
  const f = $$('#jf');
  if (f) {
    const upd = () => {
      const d = (f.querySelector('input[name=dec]:checked') || {}).value, mit = $$('#mit'), rst = $$('#rst');
      if (mit) {
        const on = d === 'złagodzono';
        mit.hidden = !on;
        mit.querySelectorAll('input,select,textarea').forEach(x => { x.disabled = !on; });
        if (on) {
          if (a.target_type === 'penalties') {
            const k = f.elements.m_kind.value, vis = {amount: MONEY.includes(k), hours: HOURS_K.includes(k), from: PERIOD_K.includes(k), to: PERIOD_K.includes(k)};
            mit.querySelectorAll('[data-w]').forEach(l => { const ok = vis[l.dataset.w]; l.hidden = !ok; l.querySelectorAll('input').forEach(x => { x.disabled = !ok; }); });
          } else if (a.target_type === 'discipline') {
            const to = f.elements.m_to.value, ind = f.elements.m_ind.checked;
            const vis = {until: to === 'skrócenie' || (to === 'zawieszenie' && !ind), ind: to === 'zawieszenie', skip: to !== 'skrócenie' && to !== 'zawieszenie'};
            mit.querySelectorAll('[data-dw]').forEach(l => { const ok = vis[l.dataset.dw]; l.hidden = !ok; l.querySelectorAll('input').forEach(x => { x.disabled = !ok; }); });
          }
        }
      }
      if (rst) { rst.hidden = d !== 'umorzono'; rst.querySelectorAll('input').forEach(x => { x.disabled = d !== 'umorzono'; }); }
    };
    f.addEventListener('change', upd); f.addEventListener('input', upd); upd();
    f.onsubmit = async e => {
      e.preventDefault();
      const d = f.querySelector('input[name=dec]:checked');
      if (!d) return msg('Wybierz rozstrzygnięcie: umorzyć, złagodzić albo nic nie zmieniać.');
      await verdictRun(a, d.value, f, o);
    };
    $$('#hr').onclick = () => apSetStatus(a.id, {status: 'w rozpatrywaniu', hearing_date: f.elements.hd.value || null}, 'Sprawa w rozpatrywaniu.', o);
    $$('#wd').onclick = () => ask('Odnotować wycofanie odwołania ' + (a.case_no || '') + '? Zaskarżona decyzja pozostanie bez zmian.', () => apSetStatus(a.id, {status: 'wycofane', decision: null, decision_date: today(), changes: 'Odwołanie zostało wycofane. Zaskarżona decyzja pozostaje bez zmian.'}, 'Odwołanie wycofane.', o), 'Tak, wycofaj');
  }
}

/* ---------- Wydruk wyroku ---------- */
function verdictPrint(id) {
  const a = (D.appeals || []).find(x => x.id === id);
  if (!a || a.status !== 'rozpatrzone') return;
  const pre = s => `<p style="white-space:pre-line">${esc(s)}</p>`;
  $('#pc').innerHTML = `<h1>Wyrok Sądu Szkolnego</h1><p>Sygnatura sprawy: <b>${esc(a.case_no || '—')}</b>. Data wyroku: <b>${esc(a.decision_date || '')}</b>. Wydruk: ${today()}.</p>
  <h2>Strony</h2><p>Uczeń: <b>${esc(lbl('students', a.student_id))}</b>, klasa ${esc(stClass(a.student_id))}.<br>Odwołanie złożono ${esc(a.filed_date || '')} (wnoszący: ${esc(a.filed_by || '—')}), wniesione do protokołu w imieniu ucznia. Żądanie: ${esc(a.request || '—')}.${a.hearing_date ? ' Rozprawa: ' + esc(a.hearing_date) + '.' : ''}</p>
  <h2>Zaskarżona decyzja</h2>${pre(a.target_label || '—')}
  <h2>Uzasadnienie odwołania</h2>${pre(a.reason || '—')}
  <h2>Rozstrzygnięcie</h2><p>Sąd Szkolny <b>${esc(a.decision || '')}</b>.</p>${a.changes ? pre(a.changes) : ''}
  ${a.justification ? '<h2>Uzasadnienie wyroku</h2>' + pre(a.justification) : ''}
  <p><br><br>Sędzia: <b>${esc(judgeName())}</b></p><p><br>Podpis: ........................................</p>`;
  document.body.classList.add('pc');
  setTimeout(() => print(), 150);
}

/* ---------- Widok: Sąd Szkolny (wokanda i rejestr spraw) ---------- */
function courtV(m) {
  const all = (D.appeals || []).filter(a => okSem({date: a.filed_date}));
  const open = all.filter(apOpen), done = all.filter(a => a.status === 'rozpatrzone'), wd = all.filter(a => a.status === 'wycofane');
  const cnt = d => done.filter(a => a.decision === d).length;
  const t = today(), tm = ymd(new Date(Date.now() + 864e5));
  const hear = open.filter(a => a.hearing_date === t || a.hearing_date === tm);
  const st = CF.st || (open.length ? 'open' : 'all');
  const cards = [['Do rozpatrzenia', open.length, 'w rozpatrywaniu: ' + open.filter(a => a.status === 'w rozpatrywaniu').length, open.length ? 'er' : ''], ['Umorzono', cnt('umorzono'), 'rozpatrzonych spraw: ' + done.length, ''], ['Złagodzono', cnt('złagodzono'), 'wycofanych odwołań: ' + wd.length, ''], ['Utrzymano w mocy', cnt('utrzymano w mocy'), 'wszystkich spraw: ' + all.length, '']];
  const kinds = [['penalties', 'Kary administracyjne'], ['notes', 'Uwagi'], ['discipline', 'Upomnienia, nagany, zawieszenia, wyrzucenia']];
  m.innerHTML = `${hear.length ? `<div class="al" role="status">${ic('alert', 20)}<div><b>Rozprawy:</b> ${hear.map(a => esc((a.hearing_date === t ? 'dziś' : 'jutro') + ' – ' + lbl('students', a.student_id) + ' (' + (a.case_no || '') + ')')).join('; ')}</div></div>` : ''}
  <div class="stats">${cards.map(c => `<div class="sc ${c[3]}"><div class="v">${c[1]}</div><div class="l">${c[0]}</div><div class="s">${c[2]}</div></div>`).join('')}</div>
  <div class="bar np"><div class="bl"><button class="p" id="cn">${ic('plus', 16)}Nowe odwołanie</button>
   <div class="sg2" role="group" aria-label="Filtr spraw">${[['open', 'Do rozpatrzenia (' + open.length + ')'], ['done', 'Rozpatrzone (' + done.length + ')'], ['wd', 'Wycofane (' + wd.length + ')'], ['all', 'Wszystkie (' + all.length + ')']].map(([v, l]) => `<button type="button" data-cs="${v}" class="${st === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
   <div class="br"><label class="sf">${ic('search', 16)}<input id="cq" type="search" placeholder="Szukaj w sprawach…" aria-label="Szukaj w sprawach" value="${esc(CF.q)}"></label>
   <select id="cc" aria-label="Klasa"><option value="">Wszystkie klasy</option>${D.classes.map(x => `<option value="${x.id}"${CF.c === x.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
   <button type="button" class="g" id="ccsv">Eksport CSV</button><button type="button" class="g" id="cpr">Drukuj / PDF</button></div></div>
  <div class="rc np" id="crc"></div><div class="w" id="ct"></div>
  <h2>Zestawienie spraw według rodzaju decyzji</h2>
  ${tb(['Rodzaj decyzji', 'Odwołań', 'W toku', 'Umorzono', 'Złagodzono', 'Utrzymano w mocy', 'Wycofane'], kinds.map(([k, l]) => { const x = all.filter(a => a.target_type === k); return [l, x.length, x.filter(apOpen).length, x.filter(a => a.decision === 'umorzono').length, x.filter(a => a.decision === 'złagodzono').length, x.filter(a => a.decision === 'utrzymano w mocy').length, x.filter(a => a.status === 'wycofane').length]; }))}
  <p class="mu np">Jak to działa: wnosisz odwołanie w imieniu ucznia (przycisk „Nowe odwołanie” albo „Odwołanie” przy karze, uwadze lub wpisie dyscyplinarnym), a potem jako sędzia rozpatrujesz je: umarzasz, łagodzisz albo nic nie zmieniasz. Wyrok możesz wydrukować i, w razie pomyłki, cofnąć.</p>`;
  const rows = () => {
    const qq = CF.q.toLowerCase();
    return all.filter(a => st === 'all' || (st === 'open' && apOpen(a)) || (st === 'done' && a.status === 'rozpatrzone') || (st === 'wd' && a.status === 'wycofane'))
      .filter(a => (!CF.c || (D.students.find(s => s.id === a.student_id) || {}).class_id === CF.c) && (!qq || [a.case_no, lbl('students', a.student_id), a.target_kind, a.target_label, a.reason, a.decision, a.justification, a.changes].join(' ').toLowerCase().includes(qq)))
      .sort((x, y) => (apOpen(x) ? 0 : 1) - (apOpen(y) ? 0 : 1) || (apOpen(x) ? String(x.hearing_date || '9999').localeCompare(String(y.hearing_date || '9999')) || String(x.filed_date).localeCompare(String(y.filed_date)) : String(y.decision_date || y.filed_date).localeCompare(String(x.decision_date || x.filed_date))));
  };
  const drawC = () => {
    const rs = rows();
    $('#crc').textContent = 'Spraw: ' + rs.length;
    $('#ct').innerHTML = rs.length ? `<table><tr><th>Nr sprawy</th><th>Złożono</th><th>Uczeń</th><th>Klasa</th><th>Dotyczy</th><th>Zaskarżona decyzja</th><th>Żądanie</th><th>Rozprawa</th><th>Status</th><th>Wyrok</th><th class="np"></th></tr>${rs.map(a => `<tr><td><b>${esc(a.case_no || '—')}</b></td><td>${esc(a.filed_date || '')}</td><td>${esc(lbl('students', a.student_id))}</td><td>${esc(stClass(a.student_id))}</td><td>${esc(a.target_kind || '')}</td><td class="lt">${esc(cut(a.target_label, 140))}</td><td>${esc(a.request || '')}</td><td>${esc(a.hearing_date || '')}</td><td>${fmt(a.status)}</td><td>${a.decision ? fmt(a.decision) : ''}</td><td class="np ra"><button class="p sm" data-ac="${a.id}">${apOpen(a) ? 'Rozpatrz' : 'Szczegóły'}</button>${a.status === 'rozpatrzone' ? `<button class="e" data-av="${a.id}">Wyrok (PDF)</button>` : ''}<button class="e" data-ea="appeals|${a.id}">Edytuj</button><button class="d" data-da="appeals|${a.id}">Usuń</button></td></tr>`).join('')}</table>`
      : '<div class="empty">' + ic('court', 28) + '<b>Brak spraw</b><span>' + (all.length ? 'Zmień filtr, aby zobaczyć inne sprawy.' : 'Dodaj pierwsze odwołanie przyciskiem „Nowe odwołanie”.') + '</span></div>';
    document.querySelectorAll('#ct [data-av]').forEach(b => b.onclick = () => verdictPrint(b.dataset.av));
    bindActs();
  };
  drawC();
  $('#cn').onclick = () => appealForm();
  m.querySelectorAll('[data-cs]').forEach(b => b.onclick = () => { CF.st = b.dataset.cs; view(); });
  $('#cq').oninput = e => { CF.q = e.target.value; drawC(); };
  $('#cc').onchange = e => { CF.c = e.target.value; drawC(); };
  $('#cpr').onclick = () => print();
  $('#ccsv').onclick = () => {
    const q = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
    const txt = [['Nr sprawy', 'Złożono', 'Uczeń', 'Klasa', 'Dotyczy', 'Zaskarżona decyzja', 'Wnoszący', 'Żądanie', 'Uzasadnienie odwołania', 'Rozprawa', 'Status', 'Wyrok', 'Data wyroku', 'Zmiany', 'Uzasadnienie wyroku'].map(q).join(';'),
      ...rows().map(a => [a.case_no, a.filed_date, lbl('students', a.student_id), stClass(a.student_id), a.target_kind, a.target_label, a.filed_by, a.request, a.reason, a.hearing_date, a.status, a.decision, a.decision_date, a.changes, a.justification].map(q).join(';'))].join('\n');
    dl('sad-szkolny.csv', '\ufeff' + txt, 'text/csv');
  };
}
function judgeNameModal() {
  const o = modal('Sędzia Sądu Szkolnego', `<form id="jnf" class="mf"><label class="full">Imię i nazwisko sędziego (na wydrukach wyroków)<input name="n" value="${esc((D.settings[0] || {}).judge_name || '')}" placeholder="Sędzia Sądu Szkolnego"></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#jnf').onsubmit = async e => {
    e.preventDefault();
    if (!(await saveSet({judge_name: e.target.n.value.trim() || null}))) return;
    closeM(o); view(); toast('Zapisano.');
  };
}

/* =====================================================================
   SZYBSZE WPROWADZANIE DANYCH
   ===================================================================== */
let GN = [];   // nazwy grup w aktualnie rysowanej tabeli (zwijanie)
const flDefault = k => ({q: '', c: '', ...({lessons: {g: 'class_subject', s: 'date_asc'}, changes: {g: 'week', s: 'date'}}[k] || {})});

// numer kolejny tematu (osobno dla każdej pary klasa + przedmiot, tylko lekcje odbyte)
let SEQC = {src: null, map: {}};
function lessonSeq(r) {
  if (SEQC.src !== D.lessons) {
    SEQC = {src: D.lessons, map: {}};
    const g = {};
    D.lessons.filter(l => l.status === 'odbyta').forEach(l => (g[l.class_id + '|' + l.subject_id] ||= []).push(l));
    Object.values(g).forEach(a => { a.sort((x, y) => String(x.date).localeCompare(String(y.date)) || (x.lesson_no || 0) - (y.lesson_no || 0)); a.forEach((l, i) => { SEQC.map[l.id] = i + 1; }); });
  }
  return SEQC.map[r.id] || '';
}

// zapamiętywanie ostatnio użytych klas, przedmiotów i kategorii
const LASTK = {lessons: ['class_id', 'subject_id'], grades: ['subject_id', 'category_id'], timetable: ['class_id']};
const lastDef = key => { if (!LASTK[key]) return {}; try { return JSON.parse(ls('last:' + key) || '{}'); } catch (e) { return {}; } };
function rememberLast(key, o, ids, mk) {
  const ks = LASTK[key]; if (!ks) return;
  const v = {};
  ks.forEach(k => { if (k === mk) { const a = (ids || []).filter(Boolean); if (a.length) v[k] = a; } else if (o[k]) v[k] = o[k]; });
  ls('last:' + key, JSON.stringify(v));
}
// pola, które NIE są przenoszone do kolejnego wpisu po „Dodaj i następny”
const AGAIN_DROP = ['student_id', 'value', 'content', 'topic', 'title', 'text', 'last_name', 'first_name', 'name'];
// „Kopiuj”: nowy wpis na podstawie istniejącego
function copyRec(key, id) {
  const t = T[key].t || key, r = (D[t] || []).find(x => x.id === id);
  if (!r) return;
  const defs = {};
  T[key].f.forEach(([k]) => { if (r[k] !== undefined && r[k] !== null) defs[k] = r[k]; });
  openForm(key, null, defs);
}

// wiązanie zdarzeń w tabeli widoku: kopiowanie, zwijanie grup, plan tygodniowy
function bindDrawExtra() {
  document.querySelectorAll('#tb [data-cp]').forEach(b => b.onclick = () => copyRec(tab, b.dataset.cp));
  document.querySelectorAll('#tb tr.gh').forEach(tr => {
    const tg = () => {
      const i = tr.dataset.gh, n = GN[+i];
      if (COLL.has(n)) COLL.delete(n); else COLL.add(n);
      document.querySelectorAll('#tb tr[data-gi="' + i + '"]').forEach(x => { x.hidden = COLL.has(n); });
      const ar = tr.querySelector('.gar'); if (ar) ar.textContent = COLL.has(n) ? '▸' : '▾';
    };
    tr.onclick = tg;
    tr.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tg(); } };
  });
  if ($('#gx1')) $('#gx1').onclick = () => { COLL = new Set(GN); draw(); };
  if ($('#gx2')) $('#gx2').onclick = () => { COLL = new Set(); draw(); };
  document.querySelectorAll('#gr [data-tm]').forEach(b => b.onclick = () => { TW.mode = b.dataset.tm; ls('twmode', TW.mode); view(); });
  if ($('#tw-p')) $('#tw-p').onclick = () => { TW.mon = addDays(TW.mon, -7); view(); };
  if ($('#tw-n')) $('#tw-n').onclick = () => { TW.mon = addDays(TW.mon, 7); view(); };
  if ($('#tw-t')) $('#tw-t').onclick = () => { TW.mon = schoolMon(); view(); };
  if ($('#tw-d')) $('#tw-d').onchange = e => { if (e.target.value) { TW.mon = monOf(e.target.value); view(); } };
  if ($('#tw-c')) $('#tw-c').onclick = copyWeekModal;
  if ($('#tw-r')) $('#tw-r').onclick = resetWeek;
  document.querySelectorAll('#gr td[data-wn]').forEach(td => td.onclick = () => weekCell(+td.dataset.wd, +td.dataset.wn));
}

/* ---------- Szybkie odwołania i zastępstwa na okres (np. przerwa świąteczna) ---------- */
function quickChanges(pre) {
  pre = pre || {};
  if (!D.classes.length) return msg('Najpierw dodaj klasy i ułóż plan lekcji.');
  if (!D.timetable.length) return msg('Najpierw ułóż plan lekcji. Odwołania i zastępstwa są tworzone na jego podstawie.');
  const from = pre.from || today(), to = pre.to || from;
  const reasons = ['Święta Bożego Narodzenia', 'Przerwa wielkanocna', 'Ferie', 'Dzień wolny od zajęć', 'Wycieczka klasy', 'Choroba nauczyciela', 'Szkolenie / konferencja', 'Egzaminy', 'Wydarzenie szkolne'];
  const o = modal('Odwołania i zastępstwa na okres', `<form id="qcf" class="mf">
   <label class="full">Co zrobić<select name="mode"><option value="odwołana">Odwołaj lekcje</option><option value="zastępstwo">Zastępstwo (lekcje prowadzi ktoś inny)</option><option value="odbyta">Anuluj odwołania i zastępstwa (przywróć lekcje)</option></select></label>
   <label>Od<input type="date" name="from" value="${from}" required></label>
   <label>Do<input type="date" name="to" value="${to}" required></label>
   <div class="full pre-b np"><span class="mu">Szybki wybór okresu:</span><button type="button" class="g sm" data-pr="day">Dziś</button><button type="button" class="g sm" data-pr="week">Ten tydzień</button><button type="button" class="g sm" data-pr="nweek">Następny tydzień</button><button type="button" class="g sm" data-pr="xmas">Przerwa świąteczna 23–31.12</button><button type="button" class="g sm" data-pr="easter">Przerwa wielkanocna</button></div>
   <fieldset class="chk full"><legend>Klasy</legend><label class="ck"><input type="checkbox" id="qall" checked><b>Wszystkie klasy</b></label>${D.classes.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(c => `<label class="ck"><input type="checkbox" name="qc" value="${c.id}" checked>${esc(c.name)}</label>`).join('')}</fieldset>
   <label>Tylko przedmiot<select name="subj"><option value="">Wszystkie przedmioty</option>${D.subjects.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label>
   <label>Lekcje od nr<input type="number" name="n1" min="1" placeholder="wszystkie"></label>
   <label>Lekcje do nr<input type="number" name="n2" min="1" placeholder="wszystkie"></label>
   <label class="full">Powód / notatka<input name="note" placeholder="np. Święta Bożego Narodzenia"></label>
   <div class="full pre-b np"><span class="mu">Powód:</span>${reasons.map((r, i) => `<button type="button" class="g sm" data-rs="${i}">${esc(r)}</button>`).join('')}</div>
   <label class="full" id="qsb">Nauczyciel zastępujący<input name="subst"></label>
   <p class="em full hint" id="qp"></p>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zastosuj</button></div></form>`);
  const f = o.querySelector('#qcf');
  const cls = () => [...f.querySelectorAll('input[name=qc]:checked')].map(x => x.value);
  // zwraca lekcje, których dotyczy operacja
  const cands = () => {
    const a = f.from.value, b = f.to.value, mode = f.mode.value;
    if (!a || !b) return {items: [], err: 'Podaj daty „od” i „do”.'};
    if (b < a) return {items: [], err: 'Data „do” nie może być wcześniejsza niż „od”.'};
    if ((new Date(b) - new Date(a)) / 864e5 > 400) return {items: [], err: 'Okres może mieć najwyżej 400 dni.'};
    const cs = cls(), subj = f.subj.value, n1 = +f.n1.value || 0, n2 = +f.n2.value || 0, nrOk = n => (!n1 || n >= n1) && (!n2 || n <= n2);
    if (!cs.length) return {items: [], err: 'Zaznacz co najmniej jedną klasę.'};
    if (mode === 'odbyta') return {items: D.lessons.filter(l => l.status !== 'odbyta' && l.date >= a && l.date <= b && cs.includes(l.class_id) && (!subj || l.subject_id === subj) && nrOk(l.lesson_no || 0)).map(l => ({ex: l, date: l.date}))};
    const items = [];
    for (let ds = a; ds <= b; ds = addDays(ds, 1)) {
      const wd = wdOf(ds);
      if (wd === 0 || wd === 6) continue;
      planFor(ds).filter(r => r.weekday === wd && cs.includes(r.class_id) && (!subj || r.subject_id === subj) && nrOk(r.lesson_no)).forEach(r => items.push({date: ds, row: r, ex: D.lessons.find(l => l.date === ds && l.class_id === r.class_id && l.lesson_no === r.lesson_no && l.subject_id === r.subject_id)}));
    }
    return {items};
  };
  const pv = () => {
    const mode = f.mode.value, { items, err } = cands();
    o.querySelector('#qsb').hidden = mode !== 'zastępstwo';
    o.querySelectorAll('#qsb input').forEach(x => { x.disabled = mode !== 'zastępstwo'; });
    const p = o.querySelector('#qp');
    if (err) { p.textContent = err; return; }
    const days = new Set(items.map(i => i.date)).size;
    if (mode === 'odbyta') { const nt = items.filter(i => !i.ex.topic).length; p.textContent = 'Znaleziono odwołanych lub zastępstw: ' + items.length + ' (dni: ' + days + '). Wpisy bez tematu zostaną usunięte (' + nt + '), a z tematem wrócą jako „odbyta” (' + (items.length - nt) + ').'; }
    else { const nw = items.filter(i => !i.ex).length; p.textContent = 'Lekcji z planu w tym okresie: ' + items.length + ' (dni: ' + days + '). Nowych wpisów: ' + nw + ', do zaktualizowania: ' + (items.length - nw) + '. Operację można cofnąć opcją „Anuluj odwołania i zastępstwa”.'; }
  };
  f.addEventListener('input', pv); f.addEventListener('change', pv);
  o.querySelector('#qall').onchange = e => { f.querySelectorAll('input[name=qc]').forEach(x => { x.checked = e.target.checked; }); pv(); };
  f.querySelectorAll('input[name=qc]').forEach(x => x.addEventListener('change', () => { o.querySelector('#qall').checked = !f.querySelector('input[name=qc]:not(:checked)'); }));
  const setR = (a, b) => { f.from.value = a; f.to.value = b; pv(); };
  o.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => {
    const k = b.dataset.pr, t0 = today(), y = new Date().getFullYear();
    if (k === 'day') setR(t0, t0);
    else if (k === 'week') setR(schoolMon(), addDays(schoolMon(), 4));
    else if (k === 'nweek') setR(addDays(schoolMon(), 7), addDays(schoolMon(), 11));
    else if (k === 'xmas') { const yy = new Date().getMonth() >= 6 ? y : y - 1; setR(yy + '-12-23', yy + '-12-31'); f.note.value = 'Święta Bożego Narodzenia'; pv(); }
    else { let e = easterDate(y); if (t0 > addDays(e, 7)) e = easterDate(y + 1); setR(addDays(e, -3), addDays(e, 2)); f.note.value = 'Przerwa wielkanocna'; pv(); }
  });
  o.querySelectorAll('[data-rs]').forEach(b => b.onclick = () => { f.note.value = reasons[+b.dataset.rs]; });
  pv();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const { items, err } = cands();
    if (err) return msg(err);
    if (!items.length) return msg('Nie znaleziono żadnych lekcji w tym okresie. Sprawdź plan lekcji, klasy i daty.');
    const mode = f.mode.value, go = async () => {
      let n = 0;
      if (mode === 'odbyta') {
        const del = items.filter(i => !i.ex.topic).map(i => i.ex.id), upd = items.filter(i => i.ex.topic).map(i => ({...clean(i.ex), status: 'odbyta', note: null, substitute: null}));
        for (let i = 0; i < del.length; i += 100) { const { error } = await sb.from('lessons').delete().in('id', del.slice(i, i + 100)); if (error) return msg('Nie udało się usunąć wpisów: ' + error.message); }
        for (let i = 0; i < upd.length; i += 300) { const { error } = await sb.from('lessons').upsert(upd.slice(i, i + 300), {onConflict: 'id'}); if (error) return msg('Nie udało się przywrócić lekcji: ' + error.message); }
        n = items.length;
      } else {
        const note = f.note.value.trim() || null, sub = mode === 'zastępstwo' ? (f.subst.value.trim() || null) : null, ins = [], upd = [];
        items.forEach(i => {
          if (i.ex) { if (i.ex.status === mode && (i.ex.note || null) === note && (i.ex.substitute || null) === sub) return; upd.push({...clean(i.ex), status: mode, note, substitute: sub}); }
          else ins.push({class_id: i.row.class_id, subject_id: i.row.subject_id, date: i.date, lesson_no: i.row.lesson_no, status: mode, note, substitute: sub});
        });
        for (let i = 0; i < ins.length; i += 300) { const { error } = await sb.from('lessons').insert(ins.slice(i, i + 300)); if (error) return msg('Nie udało się zapisać: ' + error.message); }
        for (let i = 0; i < upd.length; i += 300) { const { error } = await sb.from('lessons').upsert(upd.slice(i, i + 300), {onConflict: 'id'}); if (error) return msg('Nie udało się zaktualizować: ' + error.message); }
        n = ins.length + upd.length;
      }
      closeM(o); await load('lessons'); view();
      toast((mode === 'odbyta' ? 'Przywrócono lekcji: ' : mode === 'odwołana' ? 'Odwołano lekcji: ' : 'Zastępstw: ') + n + '.');
    };
    if (mode === 'odbyta' || items.length >= 40) ask((mode === 'odbyta' ? 'Przywrócić' : 'Zapisać') + ' lekcji: ' + items.length + '?', go, 'Tak, zapisz'); else await go();
  };
}

/* ---------- Tematy lekcji wpisywane na podstawie planu (jednego dnia) ---------- */
function topicsFromPlan(pre) {
  if (!D.timetable.length) return msg('Najpierw ułóż plan lekcji (zakładka „Plan lekcji”).');
  const o = modal('Tematy lekcji z planu', `<form id="tpf" class="mf"><label>Data<input type="date" name="d" value="${pre || today()}" required></label>
   <label>Klasa<select name="c"><option value="">Wszystkie klasy</option>${D.classes.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
   <div class="w full" id="bl"></div><p class="em full hint" id="tph"></p>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz tematy</button></div></form>`);
  const f = o.querySelector('#tpf');
  let rows = [];
  const prevTopic = (r, ds) => { const p = D.lessons.filter(l => l.class_id === r.class_id && l.subject_id === r.subject_id && l.date < ds && l.topic).sort((a, b) => b.date.localeCompare(a.date))[0]; return p ? p.topic : ''; };
  const list = () => {
    const ds = f.d.value;
    if (!ds) return;
    const wd = wdOf(ds);
    rows = planFor(ds).filter(r => r.weekday === wd && (!f.c.value || r.class_id === f.c.value)).sort((a, b) => a.lesson_no - b.lesson_no || lbl('classes', a.class_id).localeCompare(lbl('classes', b.class_id), 'pl'));
    o.querySelector('#bl').innerHTML = rows.length ? `<table><tr><th>Nr</th><th>Klasa</th><th>Przedmiot</th><th>Temat</th><th>Status</th><th>Powód / zastępca</th></tr>${rows.map((r, i) => {
      const ex = lessonOf(ds, r), pt = prevTopic(r, ds);
      return `<tr data-i="${i}"><td>${r.lesson_no}</td><td>${esc(lbl('classes', r.class_id))}</td><td>${esc(lbl('subjects', r.subject_id))}</td><td><input class="ti" value="${esc(ex ? ex.topic || '' : '')}" placeholder="${esc(pt ? 'poprzednio: ' + cut(pt, 60) : 'temat lekcji')}"></td><td><select class="ts">${LS.map(s => `<option${s === (ex ? ex.status : 'odbyta') ? ' selected' : ''}>${s}</option>`).join('')}</select></td><td><input class="tn" value="${esc(ex ? (ex.status === 'zastępstwo' ? ex.substitute || '' : ex.note || '') : '')}"></td></tr>`;
    }).join('')}</table>` : '<div class="em">Brak lekcji w planie na ten dzień (' + WDN[wd] + ').</div>';
    o.querySelector('#tph').textContent = rows.length ? 'Wpisz tematy. Puste wiersze ze statusem „odbyta” są pomijane, a istniejące wpisy zostaną zaktualizowane. Plan: ' + (ownWeek(monOf(ds)) ? 'własny plan tygodnia.' : 'plan domyślny.') : 'Sprawdź plan lekcji tego tygodnia.';
  };
  f.d.onchange = list; f.c.onchange = list; list();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const ds = f.d.value, ins = [], upd = [];
    o.querySelectorAll('#bl tr[data-i]').forEach(tr => {
      const r = rows[+tr.dataset.i], ex = lessonOf(ds, r), topic = tr.querySelector('.ti').value.trim(), st = tr.querySelector('.ts').value, extra = tr.querySelector('.tn').value.trim();
      if (!ex && !topic && st === 'odbyta' && !extra) return;
      const p = {class_id: r.class_id, subject_id: r.subject_id, date: ds, lesson_no: r.lesson_no, topic: topic || null, status: st, note: st === 'zastępstwo' ? (ex ? ex.note : null) : (extra || null), substitute: st === 'zastępstwo' ? (extra || null) : null};
      if (ex) upd.push({...clean(ex), ...p}); else ins.push(p);
    });
    if (!ins.length && !upd.length) return msg('Nie wpisano żadnych tematów.');
    if (ins.length) { const { error } = await sb.from('lessons').insert(ins); if (error) return msg('Nie udało się zapisać: ' + error.message); }
    if (upd.length) { const { error } = await sb.from('lessons').upsert(upd, {onConflict: 'id'}); if (error) return msg('Nie udało się zaktualizować: ' + error.message); }
    closeM(o); await load('lessons'); view(); toast('Zapisano lekcji: ' + (ins.length + upd.length) + '.');
  };
}

/* ---------- Szybkie dodawanie (przycisk „Dodaj” u góry, skrót Alt+N) ---------- */
function quickAdd() {
  if (!unlocked) return;
  const items = [
    ['grades', 'Ocena', () => openForm('grades')], ['grades', 'Oceny seryjnie', bulk], ['attendance', 'Frekwencja klasy', bulkAtt],
    ['lessons', 'Temat lekcji', () => openForm('lessons')], ['timetable', 'Tematy z planu', () => topicsFromPlan()], ['changes', 'Odwołania / zastępstwa na okres', () => quickChanges()],
    ['notes', 'Uwaga / pochwała', () => openForm('notes')], ['discipline', 'Upomnienie / nagana', () => openForm('discipline')], ['penalties', 'Kary administracyjne', () => penaltyForm()],
    ['court', 'Odwołanie do Sądu', () => appealForm()], ['events', 'Termin / wydarzenie', () => openForm('events')], ['students', 'Uczeń', () => openForm('students')]];
  const o = modal('Szybkie dodawanie', `<div class="qg">${items.map(([i, t], k) => `<button type="button" class="qb" data-q="${k}">${ic(i, 22)}<span>${esc(t)}</span></button>`).join('')}</div><p class="mu hint">Skrót klawiszowy: Alt+N</p>`);
  o.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { closeM(o); items[+b.dataset.q][2](); });
}
document.addEventListener('keydown', e => {
  if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyN' && unlocked && !document.querySelector('.ov')) { e.preventDefault(); quickAdd(); }
});

/* ---------- Wersja aplikacji i lista zmian ---------- */
function aboutModal() {
  const o = modal('E-dziennik ' + APP_VERSION, `<p class="mtxt">Numeracja wersji: <b>v1.xx.xx</b> (kolejno: funkcje, poprawki). Aktualna wersja: <b>${esc(APP_VERSION)}</b>.</p><br>
   ${CHANGELOG.map(c => `<h4 class="ap-h">${esc(c.v)} <span class="mu">(${esc(c.d)})</span></h4><ul class="cl">${c.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}
   <div class="ma"><button class="g" id="cl">Zamknij</button></div>`);
  o.querySelector('#cl').onclick = () => closeM(o);
}


if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('./sw.js').catch(() => {});
pinView();
