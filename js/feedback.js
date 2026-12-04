(function () {
  const FEEDBACK_KEY="herrights-feedback";
  const QUIZ_KEY="herrights-quizzes";
  const get=(key)=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return[]}};
  const set=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
  const form=document.getElementById("feedback-form");
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(form);
    const response={
      rating:Number(data.get("rating"))||0,
      ease:data.get("ease")||"",
      clarity:data.get("clarity")||"",
      chatbot:data.get("chatbot")||"",
      languageAccess:data.get("languageAccess")||"",
      suggestions:(data.get("suggestions")||"").toString().trim(),
      language:window.HerRightsLanguage.lang,
      createdAt:new Date().toISOString()
    };
    const feedback=get(FEEDBACK_KEY);
    feedback.push(response);
    set(FEEDBACK_KEY,feedback);
    document.getElementById("feedback-status").textContent="Thank you. Your feedback was saved locally in this browser.";
    form.reset();
    renderDashboard();
  });

  document.getElementById("quiz-form").addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const answers=[data.get("q1"),data.get("q2"),data.get("q3")];
    if(answers.some(answer=>answer===null)){document.getElementById("quiz-result").textContent="Please answer all three questions.";return;}
    const score=answers.filter((answer,index)=>answer===["true","true","true"][index]).length;
    const quizzes=get(QUIZ_KEY);
    quizzes.push({score,total:3,language:window.HerRightsLanguage.lang,createdAt:new Date().toISOString()});
    set(QUIZ_KEY,quizzes);
    document.getElementById("quiz-result").textContent=`Result: ${score} out of 3 correct.`;
    renderDashboard();
  });

  function countValues(items,key){
    return items.reduce((map,item)=>{const value=item[key]||"Not selected";map[value]=(map[value]||0)+1;return map;},{});
  }
  function renderDashboard(){
    const feedback=get(FEEDBACK_KEY);
    const quizzes=get(QUIZ_KEY);
    const average=feedback.length?feedback.reduce((sum,item)=>sum+(item.rating||0),0)/feedback.length:0;
    const languages=countValues(feedback,"language");
    const useful=countValues(feedback,"chatbot");
    const quizAverage=quizzes.length?quizzes.reduce((sum,item)=>sum+item.score,0)/quizzes.length:0;
    const list=(map)=>Object.entries(map).map(([key,value])=>`${key}: ${value}`).join("<br>")||"No responses";
    document.getElementById("dashboard").innerHTML=`
      <div class="metric"><strong>${feedback.length}</strong>Feedback responses</div>
      <div class="metric"><strong>${average?average.toFixed(1):"—"}</strong>Average rating</div>
      <div class="metric"><strong>${Object.entries(languages).map(([k,v])=>`${k==="ml"?"Malayalam":"English"}: ${v}`).join("<br>")||"No responses"}</strong>Language preferences</div>
      <div class="metric"><strong>${list(useful)}</strong>Chatbot usefulness</div>
      <div class="metric"><strong>${quizzes.length}</strong>Quiz attempts</div>
      <div class="metric"><strong>${quizzes.length?quizAverage.toFixed(1):"—"}</strong>Average quiz score</div>`;
  }
  renderDashboard();
})();
