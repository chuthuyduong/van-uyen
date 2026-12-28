// Danh mục bài học theo Google Sheets Văn Uyển; chưa gán các đơn vị cũ khi chưa có mã bài.
const VU_CATALOG=[
  {
    "id": "NV09-B06",
    "grade": 9,
    "semester": 2,
    "number": 6,
    "title": "Giải mã những bí mật",
    "pages": "4–43"
  },
  {
    "id": "NV09-B07",
    "grade": 9,
    "semester": 2,
    "number": 7,
    "title": "Hồn thơ muôn điệu",
    "pages": "44–65"
  },
  {
    "id": "NV09-B08",
    "grade": 9,
    "semester": 2,
    "number": 8,
    "title": "Tiếng nói của lương tri",
    "pages": "66–88"
  },
  {
    "id": "NV09-B09",
    "grade": 9,
    "semester": 2,
    "number": 9,
    "title": "Đi và suy ngẫm",
    "pages": "89–112"
  },
  {
    "id": "NV09-B10",
    "grade": 9,
    "semester": 2,
    "number": 10,
    "title": "Văn học – lịch sử tâm hồn",
    "pages": "113–130"
  },
  {
    "id": "NV09-B01",
    "grade": 9,
    "semester": 1,
    "number": 1,
    "title": "Thế giới kì ảo",
    "pages": "8-38"
  },
  {
    "id": "NV09-B02",
    "grade": 9,
    "semester": 1,
    "number": 2,
    "title": "Những cung bậc tâm trạng",
    "pages": "39-62"
  },
  {
    "id": "NV09-B03",
    "grade": 9,
    "semester": 1,
    "number": 3,
    "title": "Hồn nước nằm trong tiếng mẹ cha",
    "pages": "63-86"
  },
  {
    "id": "NV09-B04",
    "grade": 9,
    "semester": 1,
    "number": 4,
    "title": "Khám phá vẻ đẹp văn chương",
    "pages": "87-115"
  },
  {
    "id": "NV09-B05",
    "grade": 9,
    "semester": 1,
    "number": 5,
    "title": "Đối diện với nỗi đau",
    "pages": "116-141"
  },
  {
    "id": "NV07-B01",
    "grade": 7,
    "semester": 1,
    "number": 1,
    "title": "Bầu trời tuổi thơ",
    "pages": "9-37"
  },
  {
    "id": "NV07-B02",
    "grade": 7,
    "semester": 1,
    "number": 2,
    "title": "Khúc nhạc tâm hồn",
    "pages": "38-56"
  },
  {
    "id": "NV07-B04",
    "grade": 7,
    "semester": 1,
    "number": 4,
    "title": "Giai điệu đất nước",
    "pages": "88-104"
  },
  {
    "id": "NV07-B03",
    "grade": 7,
    "semester": 1,
    "number": 3,
    "title": "Cội nguồn yêu thương",
    "pages": "57–87"
  },
  {
    "id": "NV08-B01",
    "grade": 8,
    "semester": 1,
    "number": 1,
    "title": "Câu chuyện của lịch sử",
    "pages": "8-37"
  },
  {
    "id": "NV07-B05",
    "grade": 7,
    "semester": 1,
    "number": 5,
    "title": "Màu sắc trăm miền",
    "pages": "105-129"
  },
  {
    "id": "NV08-B02",
    "grade": 8,
    "semester": 1,
    "number": 2,
    "title": "Vẻ đẹp cổ điển",
    "pages": ""
  },
  {
    "id": "NV08-B03",
    "grade": 8,
    "semester": 1,
    "number": 3,
    "title": "Lời sông núi",
    "pages": "57 trở đi"
  },
  {
    "id": "NV08-B04",
    "grade": 8,
    "semester": 1,
    "number": 4,
    "title": "Tiếng cười trào phúng trong thơ",
    "pages": "80-98"
  },
  {
    "id": "NV08-B05",
    "grade": 8,
    "semester": 1,
    "number": 5,
    "title": "Những câu chuyện hài",
    "pages": "99-123"
  },
  {
    "id": "NV08-B06",
    "grade": 8,
    "semester": 2,
    "number": 6,
    "title": "Chân dung cuộc sống",
    "pages": "4-35"
  },
  {
    "id": "NV07-B06",
    "grade": 7,
    "semester": 2,
    "number": 6,
    "title": "Bài học cuộc sống",
    "pages": "4–24"
  }
];
let vuCatalogGrade=7,vuCatalogSemester=2,vuCatalogLesson=null,vuLegacyView=false;
const vuSupportedGrade=g=>[7,8,9].includes(g);
const vuCatalogUnits=(g,s,id)=>bank.filter(b=>b.grade===g&&b.semester===s&&(!id||b.lesson===id));
const vuCatalogCount=units=>units.reduce((n,b)=>n+b.qs.length,0);
function vuCatalogSelectGrade(g){
 if(![6,7,8,9,10,11,12].includes(g))return;
 vuCatalogGrade=g;vuCatalogLesson=null;vuJourney=null;vuLegacyView=false;
 if(vuSupportedGrade(g))state=freshState(g);
 renderHome();
}
function vuCatalogSelectSemester(s){if(![1,2].includes(s))return;vuCatalogSemester=s;vuCatalogLesson=null;renderHome()}
function vuCatalogSelectLesson(id){
 if(!VU_CATALOG.some(l=>l.id===id&&l.grade===vuCatalogGrade&&l.semester===vuCatalogSemester))return;
 vuCatalogLesson=id;renderHome();
}
function vuCatalogBack(){vuCatalogLesson=null;renderHome()}
function vuCatalogLegacy(){if(!vuSupportedGrade(vuCatalogGrade))return;vuLegacyView=true;vuJourney=null;state=freshState(vuCatalogGrade);renderHome();document.getElementById('library')?.scrollIntoView({block:'start'})}
function vuCatalogReturn(){vuLegacyView=false;vuJourney=null;vuCatalogGrade=state.grade;renderHome()}
function vuCatalogStart(id){
 if(!vuRequireStudy()||!vuSupportedGrade(vuCatalogGrade))return;
 const b=vuCatalogUnits(vuCatalogGrade,vuCatalogSemester,vuCatalogLesson).find(b=>b.id===id);
 if(!b)return;
 state=freshState(vuCatalogGrade);begin(all.filter(x=>x.b===b),b.title);
}
function vuCatalogLegacyUnit(id){
 if(!vuRequireStudy()||!vuSupportedGrade(vuCatalogGrade))return;
 const b=vuCatalogUnits(vuCatalogGrade,vuCatalogSemester).find(b=>!b.lesson&&b.id===id);
 if(!b)return;
 state=freshState(vuCatalogGrade);begin(all.filter(x=>x.b===b),b.title);
}
function vuCatalogUnitCard(b,legacy=false){
 const qs=all.filter(x=>x.b===b),done=qs.filter(completed).length;
 return `<button class="vu-unit-card" onclick="${legacy?'vuCatalogLegacyUnit':'vuCatalogStart'}('${esc(b.id)}')"><span class="vu-unit-icon" aria-hidden="true">${esc(b.icon||'文')}</span><span><strong>${esc(b.title)}</strong><small>${esc(b.genre)} · ${qs.length} câu · ${done} đã luyện</small></span><span class="vu-unit-arrow" aria-hidden="true">→</span></button>`;
}
function vuLessonResources(id){
 const texts=VU_TEXT_CARDS.filter(c=>c.lesson===id),theory=VU_THEORY_CARDS.filter(c=>c.lesson===id);
 if(!texts.length&&!theory.length)return '';
 const card=c=>`<details class="vu-knowledge-card"><summary>${esc(c.title)}</summary>${c.author?`<p class="muted">${esc(c.author)} · ${esc(c.genre)}</p>`:''}${c.content?`<p class="vu-knowledge-content">${esc(c.content)}</p>`:''}<p class="muted">${esc(c.source)}${c.pages?' · Tr. '+esc(c.pages):''}</p></details>`;
 return `<section class="vu-knowledge-section">${theory.length?`<h3>Tri thức Ngữ văn</h3><div class="vu-knowledge-grid">${theory.map(card).join('')}</div>`:''}${texts.length?`<h3>Văn bản</h3><div class="vu-knowledge-grid">${texts.map(card).join('')}</div>`:''}</section>`;
}
function vuCatalogRender(){
 if(!vuRequireStudy())return;
 const g=vuCatalogGrade,s=vuCatalogSemester,units=vuCatalogUnits(g,s),linked=units.filter(b=>b.lesson),legacy=units.filter(b=>!b.lesson),lessons=VU_CATALOG.filter(l=>l.grade===g&&l.semester===s).sort((a,b)=>a.number-b.number),selected=lessons.find(l=>l.id===vuCatalogLesson);
 const questions=units.flatMap(b=>all.filter(x=>x.b===b)),done=questions.filter(completed).length;
 const gradeTabs=[6,7,8,9,10,11,12].map(n=>`<button class="vu-grade-tab ${g===n?'is-active':''}" aria-pressed="${g===n}" onclick="vuCatalogSelectGrade(${n})">Lớp ${n}</button>`).join('');
 const lessonCards=lessons.map((l,i)=>{const u=linked.filter(b=>b.lesson===l.id),count=vuCatalogCount(u);return `<button class="vu-lesson-card vu-color-${i%5} ${count?'vu-lesson-ready':''}" onclick="vuCatalogSelectLesson('${l.id}')"><span class="vu-lesson-number">Bài ${l.number}</span><span class="vu-lesson-page">${l.pages?'Tr. '+esc(l.pages):''}</span><h3>${esc(l.title)}</h3><span class="vu-lesson-status ${count?'is-ready':''}">${count?count+' câu hỏi':'Sắp bổ sung'}</span><span class="vu-lesson-arrow" aria-hidden="true">↗</span></button>`}).join('');
 const legacyPanel=legacy.length?`<section class="vu-unlinked"><div class="vu-catalog-heading"><div><h2>Luyện tập theo ngữ liệu</h2><p>Các học liệu hiện có chưa được gắn với từng bài SGK.</p></div><button class="outline" onclick="vuCatalogLegacy()">Theo chuyên mục</button></div><div class="vu-unit-grid">${legacy.map(b=>vuCatalogUnitCard(b,true)).join('')}</div></section>`:'';
 const content=selected?(()=>{const u=linked.filter(b=>b.lesson===selected.id);return `<section class="vu-selected-lesson"><button class="back" onclick="vuCatalogBack()">‹ Tất cả bài học</button><p class="muted">Lớp ${g} / Học kì ${s===1?'I':'II'} / Bài ${selected.number}</p><h2>${esc(selected.title)}</h2>${selected.pages?`<p class="muted">SGK · Trang ${esc(selected.pages)}</p>`:''}${vuLessonResources(selected.id)}${u.length?`<h3>Luyện tập</h3><div class="vu-unit-grid">${u.map(b=>vuCatalogUnitCard(b)).join('')}</div>`:`<div class="vu-empty">Học liệu bài này đang được bổ sung. Em có thể chọn bài khác hoặc luyện theo ngữ liệu hiện có.</div>`}</section>`})():`<section><div class="vu-catalog-heading"><div><h2>Danh mục bài học</h2><p>Ngữ văn ${g} · Học kì ${s===1?'I':'II'}</p></div></div>${lessons.length?`<div class="vu-lesson-grid">${lessonCards}</div>`:'<div class="vu-empty">Chưa có danh mục bài học cho khối và học kì này.</div>'}</section>${legacyPanel}`;
 app.innerHTML=`<div class="vu-catalog"><section class="vu-catalog-hero"><div class="vu-hero-copy"><div class="eyebrow">Văn Du Ký · Ngữ văn</div><h1>Vườn chữ,<br>muôn điều hay.</h1><p>Ôn tập kiến thức, khám phá văn bản và luyện đọc hiểu.</p><button class="vu-main-action" onclick="document.getElementById('library').scrollIntoView({behavior:'smooth'})">Khám phá bài học <span aria-hidden="true">↗</span></button></div><div class="vu-hero-art" role="img" aria-label="Thiếu niên cầm sách trong vườn học cổ truyền"></div></section><section id="library" class="vu-catalog-controls"><div class="vu-catalog-heading"><div><h2>Chọn lớp</h2><p>Học theo bộ Kết nối tri thức với cuộc sống</p></div></div><div class="vu-grade-tabs">${gradeTabs}</div><div class="vu-catalog-toolbar"><div class="vu-semester-tabs"><button aria-pressed="${s===1}" class="${s===1?'is-active':''}" onclick="vuCatalogSelectSemester(1)">Học kì I</button><button aria-pressed="${s===2}" class="${s===2?'is-active':''}" onclick="vuCatalogSelectSemester(2)">Học kì II</button></div><div class="vu-catalog-count"><strong>${questions.length}</strong> câu hỏi <span>·</span> <strong>${done}</strong> đã luyện</div></div></section>${!vuSupportedGrade(g)?'<div class="vu-empty">Khối lớp đang phát triển; chưa mở luyện tập hoặc đăng nhập cho khối này.</div>':''}${typeof vuReadQuiz==='function'&&vuReadQuiz()?.grade===g?`<div class="panel"><button class="primary" onclick="vuResumeQuiz()">Tiếp tục bài luyện</button></div>`:''}${content}</div>`;
}
