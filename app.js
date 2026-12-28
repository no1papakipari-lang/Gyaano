const $ = id => document.getElementById(id);

const bank = [
 {s:"General Knowledge",q:"Which is the capital of Assam?",a:["Guwahati","Dispur","Silchar","Jorhat"],c:1,e:"Dispur is the capital of Assam."},
 {s:"Mathematics",q:"What is 15% of 200?",a:["15","20","30","35"],c:2,e:"15% of 200 = 30."},
 {s:"Reasoning",q:"Find the next number: 2, 4, 8, 16, __",a:["18","24","30","32"],c:3,e:"Each number is doubled; the next is 32."},
 {s:"English",q:"Choose the synonym of 'Rapid'.",a:["Slow","Quick","Weak","Late"],c:1,e:"Rapid means quick or fast."},
 {s:"General Science",q:"Which gas do plants absorb during photosynthesis?",a:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],c:2,e:"Plants absorb carbon dioxide during photosynthesis."},
 {s:"General Knowledge",q:"The national animal of India is:",a:["Lion","Tiger","Elephant","Leopard"],c:1,e:"The Bengal tiger is India's national animal."},
 {s:"Mathematics",q:"What is 12 × 8?",a:["86","92","96","108"],c:2,e:"12 × 8 = 96."},
 {s:"Reasoning",q:"Odd one out: 3, 5, 7, 10",a:["3","5","7","10"],c:3,e:"10 is even; the others are odd."},
 {s:"English",q:"Choose the correct spelling.",a:["Accomodation","Acommodation","Accommodation","Acomodation"],c:2,e:"The correct spelling is Accommodation."},
 {s:"General Science",q:"Which organ pumps blood in the human body?",a:["Lungs","Brain","Heart","Kidney"],c:2,e:"The heart pumps blood around the body."}
];

let questions=[],idx=0,score=0,seconds=300,clock;

function showUser(){
 const u=JSON.parse(localStorage.getItem("gyaano_demo_user")||"null");
 if(u){
  $("auth").hidden=true;
  $("dashboard").hidden=false;
  $("student").textContent=u.name;
  $("chosen").textContent=u.course;
 }
}

$("start").onclick=()=>{
 let name=$("name").value.trim();
 let contact=$("contact").value.trim();
 let password=$("password").value;
 if(!name||!contact||!password){alert("Please fill all fields.");return;}
 localStorage.setItem("gyaano_demo_user",JSON.stringify({name,course:$("course").value}));
 showUser();
};

$("logout").onclick=()=>{
 localStorage.removeItem("gyaano_demo_user");
 location.reload();
};

$("begin").onclick=()=>{
 let s=$("subject").value,n=+$("count").value;
 let pool=bank.filter(x=>x.s===s);
 if(!pool.length)pool=bank;
 questions=[...pool].sort(()=>Math.random()-.5).slice(0,Math.min(n,pool.length));
 idx=0;score=0;seconds=300;
 $("quiz").hidden=false;
 clearInterval(clock);
 clock=setInterval(()=>{
  seconds--;
  $("timer").textContent=`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;
  if(seconds<=0)finish();
 },1000);
 render();
};

function render(){
 $("feedback").textContent="";
 $("next").disabled=true;
 $("progress").textContent=`Question ${idx+1} of ${questions.length}`;
 $("question").textContent=questions[idx].q;
 $("answers").innerHTML="";
 questions[idx].a.forEach((a,i)=>{
  let b=document.createElement("button");
  b.textContent=a;
  b.onclick=()=>answer(i,b);
  $("answers").appendChild(b);
 });
}

function answer(i,btn){
 let q=questions[idx];
 [...$("answers").children].forEach(b=>b.disabled=true);
 if(i===q.c){
  score++;
  btn.classList.add("correct");
  $("feedback").textContent="Correct! "+q.e;
 }else{
  btn.classList.add("wrong");
  $("answers").children[q.c].classList.add("correct");
  $("feedback").textContent="Incorrect. "+q.e;
 }
 $("next").disabled=false;
}

$("next").onclick=()=>{
 idx++;
 if(idx>=questions.length)finish();
 else render();
};

function finish(){
 clearInterval(clock);
 $("question").textContent=`Test complete! Your score: ${score}/${questions.length}`;
 $("answers").innerHTML="";
 $("feedback").textContent="Practice regularly to improve your score.";
 $("next").disabled=true;
 $("next").textContent="Start another test";
 $("next").onclick=()=>{
  $("quiz").hidden=true;
  $("next").textContent="Next question";
 };
}

$("askbtn").onclick=()=>{
 let q=$("ask").value.trim();
 $("reply").textContent=q
 ? "I'm a demo assistant right now. Review the relevant concept and practise a few questions. A live AI assistant will need a secure AI connection."
 : "Please type a question first.";
};

showUser();
