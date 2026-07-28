
// 이전 배포본의 서비스 워커와 캐시를 제거해 최신 파일이 바로 표시되도록 합니다.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => registrations.forEach(registration => registration.unregister())).catch(()=>{});
}
if ('caches' in window) {
  caches.keys().then(keys => Promise.all(keys.map(key => caches.delete(key)))).catch(()=>{});
}
const SETTINGS={openChatUrl:"https://open.kakao.com/o/sImN56Fi",storageKey:"wellness-dna-v6"};
const PRODUCTS = {
  omega3:{name:"뉴트리 마린 오메가-3",url:"https://wj6s6.app.goo.gl/AZdMX8",tag:"기본 건강",desc:"균형 잡힌 지방산 섭취를 고려하는 생활 루틴에 활용할 수 있는 제품입니다."},
  doublex:{name:"더블엑스",url:"https://wj6s6.app.goo.gl/WfA2g5",tag:"종합 영양",desc:"비타민과 미네랄을 포함한 기본 영양 루틴을 구성할 때 활용하기 좋은 제품입니다."},
  probiotic:{name:"유산균",url:"https://wj6s6.app.goo.gl/5MHhnY",tag:"장 밸런스",desc:"규칙적인 장 관리와 일상적인 균형을 위한 루틴에 활용할 수 있습니다."},
  protein:{name:"푸로틴",url:"https://wj6s6.app.goo.gl/GTSRHr",tag:"단백질",desc:"아침 식사 또는 간편한 단백질 보충 루틴에 활용할 수 있습니다."},
  fiber:{name:"식이섬유",url:"https://wj6s6.app.goo.gl/dW6B",tag:"식이섬유",desc:"식이섬유 섭취가 부족한 식습관을 보완하는 데 활용할 수 있습니다."},
  sleepingMask:{name:"슬리핑 마스크팩",url:"https://wj6s6.app.goo.gl/bwyc9m",tag:"보습 케어",desc:"밤 사이 피부 보습과 편안한 스킨케어 루틴을 돕는 제품입니다."},
  vitC:{name:"비타민 C + 히알루론산 트리플 액션",url:"https://wj6s6.app.goo.gl/yTaezC",tag:"피부 컨디션",desc:"칙칙함과 수분감이 고민일 때 활용할 수 있는 집중 스킨케어 제품입니다."},
  enzyme:{name:"소화 효소",url:"https://wj6s6.app.goo.gl/SzhP7f",tag:"식후 관리",desc:"과식이나 탄수화물 위주의 식사 후 부담을 느끼는 루틴에서 고려할 수 있습니다."},
  slimpack:{name:"슬림팩",url:"https://wj6s6.app.goo.gl/gyPMo9",tag:"체중 관리",desc:"식사와 활동 습관을 함께 관리하는 체중 관리 루틴에 활용할 수 있습니다."},
  energypack:{name:"에너지팩",url:"https://wj6s6.app.goo.gl/c6zX9P",tag:"활력",desc:"바쁜 일정과 활동량이 많은 날의 활력 루틴에 활용할 수 있습니다."},
  magnesium:{name:"마그네슘",url:"https://wj6s6.app.goo.gl/nnEYx4",tag:"회복 루틴",desc:"휴식과 긴장 완화를 고려하는 저녁 루틴에 활용할 수 있습니다."},
  calmagd:{name:"칼맥디",url:"https://wj6s6.app.goo.gl/QaDq",tag:"뼈·미네랄",desc:"칼슘과 미네랄 섭취를 고려하는 기본 건강 루틴에 활용할 수 있습니다."},
  vision:{name:"비전 헬스",url:"https://wj6s6.app.goo.gl/r3fiaD",tag:"눈 건강",desc:"화면 사용 시간이 길거나 눈의 피로가 신경 쓰이는 생활 패턴에 적합합니다."},
  folateIron:{name:"엽산 철분제",url:"https://wj6s6.app.goo.gl/fAPq",tag:"여성 영양",desc:"임신 준비 또는 여성 영양 관리가 필요한 경우 전문가 상담과 함께 고려할 수 있습니다."},
  darkSpot:{name:"잡티 케어",url:"https://wj6s6.app.goo.gl/Mpb7bA",tag:"톤 케어",desc:"잡티와 칙칙한 피부 톤이 고민일 때 활용할 수 있는 스킨케어 제품입니다."},
  proteinCream:{name:"프로틴 크림",url:"https://wj6s6.app.goo.gl/xEz1mB",tag:"탄력 케어",desc:"피부 탄력과 보습을 함께 고려하는 데일리 스킨케어 제품입니다."},
  antiaging:{name:"안티에이징 세럼",url:"https://wj6s6.app.goo.gl/NkoEgZ",tag:"안티에이징",desc:"탄력 저하와 피부 노화가 신경 쓰일 때 활용할 수 있는 집중 세럼입니다."},
  bodykey:{name:"바디키 식사대용 쉐이크",url:"https://wj6s6.app.goo.gl/WXDspg",tag:"식사 관리",desc:"바쁜 일정 속 규칙적인 식사와 체중 관리 루틴에 활용할 수 있습니다."}
};

/* =========================
   2) 질문 데이터
   점수 0=양호, 3=관리 필요
   ========================= */
const QUESTIONS = [
 {c:"생활 리듬",d:"energy",q:"아침에 일어났을 때 개운하다고 느끼는 편인가요?",a:["거의 항상 개운하다","대체로 괜찮다","자주 피곤하다","매일 무겁고 힘들다"],s:[0,1,2,3]},
 {c:"생활 리듬",d:"recovery",q:"평균 수면 시간은 어느 정도인가요?",a:["7시간 이상","6~7시간","5~6시간","5시간 미만"],s:[0,1,2,3]},
 {c:"생활 리듬",d:"recovery",q:"잠들기까지 30분 이상 걸리거나 중간에 자주 깨나요?",a:["거의 없다","가끔 있다","주 3회 이상","거의 매일"],s:[0,1,2,3]},
 {c:"활력",d:"energy",q:"오후가 되면 집중력이나 활력이 크게 떨어지나요?",a:["거의 없다","가끔 있다","자주 그렇다","거의 매일 그렇다"],s:[0,1,2,3]},
 {c:"활력",d:"energy",q:"피곤함을 버티기 위해 커피나 에너지 음료에 의존하나요?",a:["거의 마시지 않는다","하루 1잔 정도","하루 2잔 이상","없으면 일상 유지가 어렵다"],s:[0,1,2,3]},
 {c:"영양",d:"nutrition",q:"하루 세 끼 또는 정해진 식사 시간을 지키는 편인가요?",a:["매우 규칙적이다","대체로 규칙적이다","자주 거른다","매우 불규칙하다"],s:[0,1,2,3]},
 {c:"영양",d:"nutrition",q:"채소와 과일을 하루 2회 이상 섭취하나요?",a:["거의 매일","주 4~5일","주 1~3일","거의 먹지 않는다"],s:[0,1,2,3]},
 {c:"영양",d:"nutrition",q:"매 끼니 단백질 식품을 챙겨 먹는 편인가요?",a:["대부분 챙긴다","하루 1~2회","가끔만 먹는다","거의 챙기지 않는다"],s:[0,1,2,3]},
 {c:"영양",d:"nutrition",q:"하루 물 섭취량은 어느 정도인가요?",a:["1.5L 이상","1~1.5L","500mL~1L","500mL 미만"],s:[0,1,2,3]},
 {c:"장 밸런스",d:"gut",q:"식사 후 더부룩함이나 답답함을 자주 느끼나요?",a:["거의 없다","가끔 있다","자주 있다","거의 매일 있다"],s:[0,1,2,3]},
 {c:"장 밸런스",d:"gut",q:"배변 리듬이 불규칙하거나 불편함을 느끼나요?",a:["매우 규칙적이다","대체로 괜찮다","종종 불편하다","자주 불편하다"],s:[0,1,2,3]},
 {c:"장 밸런스",d:"gut",q:"식사를 빠르게 하거나 충분히 씹지 않는 편인가요?",a:["천천히 먹는다","보통이다","다소 빠르다","매우 빠르다"],s:[0,1,2,3]},
 {c:"체중 관리",d:"weight",q:"야식이나 군것질을 계획 없이 자주 하게 되나요?",a:["거의 없다","주 1~2회","주 3~4회","거의 매일"],s:[0,1,2,3]},
 {c:"체중 관리",d:"weight",q:"최근 식사량 조절이나 체중 관리가 필요하다고 느끼나요?",a:["전혀 아니다","조금 그렇다","꽤 그렇다","매우 그렇다"],s:[0,1,2,3]},
 {c:"활동 습관",d:"weight",q:"주 3회 이상 30분 정도의 운동이나 빠른 걷기를 하나요?",a:["주 4회 이상","주 2~3회","주 1회 정도","거의 하지 않는다"],s:[0,1,2,3]},
 {c:"피부",d:"beauty",q:"세안 후 피부가 당기거나 건조함을 자주 느끼나요?",a:["거의 없다","계절에 따라 있다","자주 있다","매우 심하다"],s:[0,1,2,3]},
 {c:"피부",d:"beauty",q:"피부가 칙칙해 보이거나 잡티가 신경 쓰이나요?",a:["거의 신경 쓰이지 않는다","가끔 신경 쓰인다","자주 신경 쓰인다","가장 큰 고민이다"],s:[0,1,2,3]},
 {c:"피부",d:"beauty",q:"탄력 저하나 잔주름 등 피부 변화가 고민인가요?",a:["전혀 아니다","조금 그렇다","꽤 그렇다","매우 그렇다"],s:[0,1,2,3]},
 {c:"눈 건강",d:"vision",q:"스마트폰이나 PC를 하루 6시간 이상 사용하는 편인가요?",a:["3시간 미만","3~6시간","6~9시간","9시간 이상"],s:[0,1,2,3]},
 {c:"눈 건강",d:"vision",q:"눈이 뻑뻑하거나 피로하게 느껴지는 날이 많나요?",a:["거의 없다","가끔 있다","자주 있다","거의 매일 있다"],s:[0,1,2,3]}
];

const DIM_LABELS = {
 energy:"활력", recovery:"회복", nutrition:"영양", gut:"장 밸런스",
 weight:"체중 관리", beauty:"피부", vision:"눈 건강"
};

/* =========================
   3) 결과 유형
   productKeys에 제품 ID 추가 가능
   ========================= */
const RESULTS = {
 energy:{
  title:"⚡ 에너지 리부트형",
  summary:"현재 가장 우선적으로 돌봐야 할 부분은 일상 활력입니다. 수면과 기본 영양, 에너지 소모 패턴을 함께 점검하는 것이 좋습니다.",
  strengths:["해야 할 일을 책임감 있게 끝내는 추진력이 있습니다.","생활 패턴을 조금만 정돈해도 체감 변화가 빠른 유형입니다."],
  focus:["아침 컨디션과 오후 집중력 회복","카페인 의존도를 줄이는 기본 영양 루틴","수면과 활동량의 균형"],
  routine:[["아침","물 한 컵과 규칙적인 아침 식사로 하루를 시작하세요."],["낮","점심 후 10분 걷기로 에너지 저하를 줄여보세요."],["저녁","취침 전 화면 노출과 카페인을 줄여 회복 시간을 확보하세요."]],
  productKeys:["energypack","doublex","omega3"]
 },
 recovery:{
  title:"🌙 딥 리커버리형",
  summary:"피로 자체보다 회복의 질이 핵심인 유형입니다. 잠드는 과정, 수면 시간, 긴장 완화 루틴을 우선적으로 정리해보세요.",
  strengths:["몸의 신호를 비교적 섬세하게 알아차리는 편입니다.","저녁 루틴을 바꾸면 다음 날 컨디션 차이를 느끼기 쉽습니다."],
  focus:["일정한 취침 시간","잠들기 전 긴장 완화","수면 환경과 스마트폰 사용 습관"],
  routine:[["아침","기상 시간을 일정하게 유지하고 햇빛을 충분히 보세요."],["저녁","취침 1시간 전 조도를 낮추고 화면 사용을 줄이세요."],["잠들기 전","가벼운 스트레칭과 따뜻한 물로 회복 모드를 만들어보세요."]],
  productKeys:["magnesium","calmagd","sleepingMask"]
 },
 nutrition:{
  title:"🌿 베이직 밸런스형",
  summary:"특정 한 가지보다 기본 영양의 균형을 먼저 세우는 것이 중요한 유형입니다. 식사 규칙성과 다양한 영양 섭취가 핵심입니다.",
  strengths:["무리한 방식보다 꾸준한 관리에 잘 맞습니다.","기본 루틴을 만들면 여러 영역이 함께 좋아질 가능성이 큽니다."],
  focus:["끼니 거르지 않기","채소·과일·단백질의 균형","물 섭취와 기본 영양"],
  routine:[["아침","간단하더라도 단백질과 수분을 포함해 식사하세요."],["점심","접시의 절반을 채소로 구성해보세요."],["저녁","너무 늦지 않은 시간에 가볍고 균형 있게 식사하세요."]],
  productKeys:["doublex","omega3","calmagd"]
 },
 gut:{
  title:"🌱 이너 밸런스형",
  summary:"식사 후 편안함과 규칙적인 장 리듬이 현재의 핵심 과제입니다. 먹는 내용뿐 아니라 속도와 수분 섭취도 함께 살펴보세요.",
  strengths:["생활 습관 조정에 대한 체감이 빠른 편입니다.","아침 루틴을 정돈하면 하루 전체 리듬이 안정되기 쉽습니다."],
  focus:["식사 속도와 충분히 씹기","식이섬유와 수분 섭취","규칙적인 배변 리듬"],
  routine:[["아침","유산균·식이섬유와 함께 물을 충분히 섭취하세요."],["식사 중","한 입마다 충분히 씹고 식사 시간을 15분 이상 확보하세요."],["저녁","야식과 과식을 줄이고 가벼운 산책을 해보세요."]],
  productKeys:["probiotic","fiber","protein"]
 },
 weight:{
  title:"🍃 슬림 밸런스형",
  summary:"단기적인 절식보다 식사 리듬과 활동 습관을 함께 조정하는 것이 필요한 유형입니다. 지속 가능한 패턴을 만드는 데 집중해보세요.",
  strengths:["목표가 생기면 실천 동기가 높아지는 편입니다.","작은 기록과 루틴 관리가 잘 맞는 유형입니다."],
  focus:["야식과 계획 없는 간식 줄이기","단백질 중심의 포만감 있는 식사","주 3회 이상의 활동 습관"],
  routine:[["아침","단백질이 포함된 아침으로 과식을 예방하세요."],["점심","식사 전후 10분 걷기를 생활화해보세요."],["저녁","야식 대신 따뜻한 차나 가벼운 간식으로 마무리하세요."]],
  productKeys:["bodykey","slimpack","enzyme"]
 },
 beauty:{
  title:"✨ 글로우 스킨형",
  summary:"피부의 수분감과 톤, 탄력 관리가 가장 신경 쓰이는 유형입니다. 수면과 수분 섭취를 함께 관리하면 스킨케어 효율도 높일 수 있습니다.",
  strengths:["세심한 관리와 꾸준한 루틴을 잘 유지하는 편입니다.","피부 변화에 민감해 자신에게 맞는 방법을 빠르게 찾을 수 있습니다."],
  focus:["충분한 수분 섭취","저녁 보습 루틴","칙칙함과 탄력 고민에 맞는 단계별 케어"],
  routine:[["아침","자외선 차단과 수분 공급을 기본으로 챙기세요."],["낮","물 섭취와 실내 습도를 점검하세요."],["저녁","세럼과 크림, 주 2~3회 집중 보습 루틴을 활용하세요."]],
  productKeys:["vitC","proteinCream","sleepingMask"]
 },
 vision:{
  title:"👀 스마트 비전형",
  summary:"화면 사용 시간이 길고 눈의 피로를 자주 느끼는 유형입니다. 디지털 기기 사용 습관과 휴식 리듬을 함께 관리해보세요.",
  strengths:["집중력이 높고 디지털 환경 적응력이 좋은 편입니다.","작은 휴식 습관만으로도 눈의 피로 체감이 달라질 수 있습니다."],
  focus:["20-20-20 휴식 습관","화면 밝기와 거리 조절","눈을 위한 기본 영양과 수면"],
  routine:[["업무 중","20분마다 20초 동안 먼 곳을 바라보세요."],["저녁","어두운 공간에서 스마트폰을 보지 않도록 하세요."],["일상","야외 활동과 충분한 수면을 확보하세요."]],
  productKeys:["vision","omega3","doublex"]
 },
 active:{
  title:"💪 액티브 라이프형",
  summary:"활동량과 단백질 섭취의 균형을 높이면 좋은 유형입니다. 운동 여부와 관계없이 근육과 기초 체력을 위한 루틴을 점검해보세요.",
  strengths:["목표를 정하면 행동으로 옮기는 힘이 있습니다.","운동과 영양 루틴을 연결했을 때 만족도가 높은 유형입니다."],
  focus:["매 끼니 단백질 섭취","규칙적인 근력·유산소 활동","운동 후 회복과 수분"],
  routine:[["아침","단백질이 포함된 식사로 하루를 시작하세요."],["운동 전후","수분과 식사 타이밍을 일정하게 유지하세요."],["주간","근력 운동과 빠른 걷기를 번갈아 실천하세요."]],
  productKeys:["protein","energypack","omega3"]
 },
 premium:{
  title:"💎 프리미엄 웰니스형",
  summary:"여러 영역에서 동시에 관리 필요도가 나타난 유형입니다. 한 번에 모든 것을 바꾸기보다 기본 영양, 수면, 장 리듬 순서로 정리하는 것이 좋습니다.",
  strengths:["현재 상태를 개선하려는 관심과 의지가 높습니다.","생활의 기본 축을 세우면 변화 폭이 큰 유형입니다."],
  focus:["가장 낮은 점수 영역부터 한 가지씩 개선","기본 영양과 수면의 우선순위 설정","무리한 계획보다 2주 단위 루틴"],
  routine:[["1주차","아침 식사와 물 섭취부터 일정하게 만들어보세요."],["2주차","취침 시간과 장 리듬을 함께 기록해보세요."],["3주차","운동과 피부 관리 중 한 가지를 추가하세요."]],
  productKeys:["doublex","probiotic","magnesium"]
 },
 wellness:{
  title:"☘️ 웰니스 밸런스형",
  summary:"전반적인 생활 습관이 비교적 안정적인 유형입니다. 현재의 좋은 습관을 유지하면서 세부적인 균형을 다듬어보세요.",
  strengths:["기본 생활 리듬이 안정적입니다.","건강 관리에 대한 관심과 실행력이 균형 잡혀 있습니다."],
  focus:["좋은 습관을 꾸준히 유지하기","계절과 일정 변화에 맞춘 세부 조정","정기적으로 내 상태 점검하기"],
  routine:[["아침","현재의 규칙적인 루틴을 유지하세요."],["낮","짧은 산책과 충분한 물 섭취를 이어가세요."],["저녁","수면과 스킨케어 루틴을 가볍게 점검하세요."]],
  productKeys:["doublex","omega3","fiber"]
 }
};


let current=0;
let answers=new Array(QUESTIONS.length).fill(null);
let latestResult=null;
const $=id=>document.getElementById(id);
const views=["introView","quizView","loadingView","resultView"];

function showView(id){views.forEach(v=>$(v).classList.toggle("active",v===id));window.scrollTo({top:0,behavior:"smooth"});}
function saveState(){try{localStorage.setItem(SETTINGS.storageKey,JSON.stringify({current,answers}))}catch(e){}}
function clearState(){try{localStorage.removeItem(SETTINGS.storageKey)}catch(e){}}
function startQuiz(reset=true){if(reset){current=0;answers.fill(null);clearState()}showView("quizView");renderQuestion()}
function renderQuestion(){
 const q=QUESTIONS[current];
 $("progressLabel").textContent=`${current+1} / ${QUESTIONS.length}`;
 $("categoryLabel").textContent=q.c;
 $("progressBar").style.width=`${((current+1)/QUESTIONS.length)*100}%`;
 $("questionNumber").textContent=`QUESTION ${String(current+1).padStart(2,"0")}`;
 $("questionText").textContent=q.q;
 $("prevBtn").style.visibility=current===0?"hidden":"visible";
 const list=$("answerList");list.innerHTML="";
 q.a.forEach((label,i)=>{const b=document.createElement("button");b.className="answer"+(answers[current]===i?" selected":"");b.type="button";b.textContent=label;b.onclick=()=>selectAnswer(i);list.appendChild(b)});
}
function selectAnswer(i){answers[current]=i;saveState();renderQuestion();setTimeout(()=>{if(current<QUESTIONS.length-1){current++;saveState();renderQuestion()}else runAnalysis()},180)}
function previous(){if(current>0){current--;renderQuestion();saveState()}}
function confirmExit(){if(confirm("테스트를 종료하고 처음 화면으로 돌아갈까요?")){clearState();showView("introView")}}
function runAnalysis(){showView("loadingView");const msgs=["영역별 밸런스를 계산하는 중입니다.","생활 패턴의 우선순위를 찾고 있어요.","실천하기 쉬운 루틴을 구성하고 있어요."];let i=0;const dots=document.querySelectorAll('.loading-steps span');const t=setInterval(()=>{i=(i+1)%msgs.length;$("loadingMessage").textContent=msgs[i];dots.forEach((d,n)=>d.classList.toggle('on',n<=i))},650);setTimeout(()=>{clearInterval(t);buildResult()},2150)}
function calculateScores(){const sums={},max={};QUESTIONS.forEach((q,i)=>{const selected=answers[i]??0;sums[q.d]=(sums[q.d]||0)+q.s[selected];max[q.d]=(max[q.d]||0)+3});const scores={};Object.keys(sums).forEach(k=>scores[k]=Math.round(100-(sums[k]/max[k])*100));return scores}
function chooseTypes(scores){const need=Object.entries(scores).map(([k,v])=>[k,100-v]).sort((a,b)=>b[1]-a[1]);const avg=Object.values(scores).reduce((a,b)=>a+b,0)/Object.values(scores).length;let primary=need[0][0],secondary=need[1][0];if(avg<48)primary="premium";else if(avg>78)primary="wellness";else if(primary==="nutrition"&&scores.weight<58)primary="weight";else if(primary==="energy"&&scores.recovery<55)primary="recovery";if(["wellness","premium"].includes(primary))secondary=need[0][0];if(primary==="nutrition"&&scores.energy<60)secondary="energy";if(primary==="weight"&&scores.nutrition<55)secondary="nutrition";if(primary==="energy"&&scores.nutrition<55)secondary="active";return{primary,secondary}}
function stripEmoji(s){return s.replace(/^\p{Extended_Pictographic}\s*/u,"")}
function fillList(id,items){const el=$(id);el.innerHTML="";items.forEach(x=>{const li=document.createElement("li");li.textContent=x;el.appendChild(li)})}
function buildResult(){
 const scores=calculateScores(),types=chooseTypes(scores),r=RESULTS[types.primary],sr=RESULTS[types.secondary]||RESULTS.wellness;
 latestResult={scores,types,title:r.title};clearState();
 $("resultEmoji").textContent=r.title.split(" ")[0];$("resultTitle").textContent=stripEmoji(r.title);$("resultSummary").textContent=r.summary;
 $("secondaryType").textContent=`함께 나타난 보조 유형 · ${stripEmoji(sr.title)}`;
 $("resultDate").textContent=new Intl.DateTimeFormat("ko-KR",{year:"numeric",month:"long",day:"numeric"}).format(new Date());
 const scoreGrid=$("scoreGrid");scoreGrid.innerHTML="";Object.entries(scores).forEach(([k,v])=>{const item=document.createElement("div");item.className="score-row";item.innerHTML=`<span class="score-label">${DIM_LABELS[k]}</span><span class="score-track" role="img" aria-label="${DIM_LABELS[k]} ${v}점"><span class="score-fill"></span></span><strong class="score-value">${v}</strong>`;scoreGrid.appendChild(item);requestAnimationFrame(()=>requestAnimationFrame(()=>{item.querySelector(".score-fill").style.width=`${v}%`}))});
 fillList("strengthList",r.strengths);fillList("focusList",r.focus);
 const routines=$("routineList");routines.innerHTML="";r.routine.forEach(([time,copy],i)=>{const d=document.createElement("div");d.className="routine-card";d.innerHTML=`<span>ROUTINE 0${i+1}</span><h3>${time}</h3><p>${copy}</p>`;routines.appendChild(d)});
 const products=$("productList");products.innerHTML="";r.productKeys.forEach(key=>{const p=PRODUCTS[key];if(!p)return;const d=document.createElement("div");d.className="product-card";d.innerHTML=`<span class="product-tag">${p.tag}</span><h3>${p.name}</h3><p>${p.desc}</p><button class="btn btn-secondary" data-chat>추천 이유 물어보기</button>`;products.appendChild(d)});
 document.querySelectorAll('[data-chat]').forEach(b=>b.onclick=openChat);showView("resultView")
}
function openChat(){window.open(SETTINGS.openChatUrl,"_blank","noopener,noreferrer")}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
async function shareResult(){const title=latestResult?.title||"나의 웰니스 DNA";const text=`나의 웰니스 DNA 결과는 ${title}입니다. 3분 웰니스 테스트로 생활습관 밸런스를 확인해보세요.`;try{if(navigator.share){await navigator.share({title:"나의 웰니스 DNA 테스트",text,url:location.href})}else if(navigator.clipboard){await navigator.clipboard.writeText(`${text}\n${location.href}`);toast("결과 링크를 복사했어요.")}else{toast("브라우저의 공유 기능을 이용해주세요.")}}catch(e){if(e.name!=="AbortError")toast("공유하지 못했어요. 다시 시도해주세요.")}}
function restore(){try{const state=JSON.parse(localStorage.getItem(SETTINGS.storageKey));if(state&&Array.isArray(state.answers)&&state.answers.some(v=>v!==null)){current=Math.min(state.current||0,QUESTIONS.length-1);answers=state.answers;startQuiz(false)}}catch(e){}}
$("startBtn").onclick=()=>startQuiz(true);$("prevBtn").onclick=previous;$("restartBtn").onclick=()=>startQuiz(true);$("exitQuizBtn").onclick=confirmExit;$("retryBtn").onclick=()=>startQuiz(true);$("shareBtn").onclick=shareResult;$("printBtn").onclick=()=>window.print();document.querySelectorAll('[data-chat]').forEach(b=>b.onclick=openChat);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&$("quizView").classList.contains('active'))confirmExit()});
restore();
