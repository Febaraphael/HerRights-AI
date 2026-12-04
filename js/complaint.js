(function () {
  const content = document.getElementById("wizard-content");
  const next = document.getElementById("wizard-next");
  const back = document.getElementById("wizard-back");
  const restart = document.getElementById("wizard-restart");
  const progress = document.getElementById("progress");
  let step = 0;
  const state = { issue:"", urgency:"", workplace:"", evidence:false };

  function render() {
    progress.style.width = `${(step + 1) * 25}%`;
    back.style.visibility = step === 0 ? "hidden" : "visible";
    next.style.display = step === 3 ? "none" : "inline-flex";
    if (step === 0) {
      content.innerHTML = `<h2>Select your issue</h2><p>Choose the general area closest to your concern.</p><div class="option-grid">
        ${option("harassment","Workplace sexual harassment")}
        ${option("pay","Unequal pay or wage discrimination")}
        ${option("maternity","Denial of maternity benefits")}
        ${option("other","Other workplace-rights concern")}
      </div>`;
    } else if (step === 1) {
      content.innerHTML = `<h2>Where did the concern occur?</h2><p>This is only to identify general channels.</p><div class="option-grid">
        ${radio("workplace","Private organisation")} ${radio("workplace","Government organisation")}
        ${radio("workplace","Informal workplace")} ${radio("workplace","Other / not sure")}
      </div>`;
    } else if (step === 2) {
      content.innerHTML = `<h2>Situation and immediate safety</h2><p>Select any that apply. Do not include names or confidential details.</p><div class="option-grid">
        <label class="option-card"><input type="checkbox" name="evidence" ${state.evidence?"checked":""}> I have relevant, lawfully obtained records.</label>
        <label class="option-card"><input type="checkbox" name="risk" ${state.urgency==="safety"?"checked":""}> I am worried about immediate safety.</label>
        <label class="option-card"><input type="checkbox" name="retaliation"> I am concerned about retaliation or dismissal.</label>
        <label class="option-card"><input type="checkbox" name="urgent"> I need help with a time-sensitive process.</label>
      </div>`;
    } else {
      content.innerHTML = result();
      next.style.display = "none";
    }
  }
  function option(value,label) { return `<label class="option-card"><input type="radio" name="issue" value="${value}" ${state.issue===value?"checked":""}> ${label}</label>`; }
  function radio(name,label) { return `<label class="option-card"><input type="radio" name="${name}" value="${label}" ${state.workplace===label?"checked":""}> ${label}</label>`; }
  function result() {
    let protection="", channels="", steps="";
    if (state.issue==="harassment") {
      protection="A workplace sexual harassment framework may apply under the POSH Act, subject to the organisation, location and facts.";
      channels="Consider the organisation's Internal Committee where applicable, the Local Committee in eligible circumstances, or a State/District Legal Services Authority.";
      steps="1. Prioritise immediate safety.<br>2. Preserve relevant lawful records and dated notes.<br>3. If safe, identify the Committee or employer complaint route.<br>4. Seek qualified legal or services support.";
    } else if (state.issue==="pay") {
      protection="Gender-based wage discrimination and equal remuneration for the same work or work of a similar nature may be relevant under the Code on Wages framework.";
      channels="Use the employer grievance process, a labour office or a State/District Legal Services Authority.";
      steps="1. Review pay slips and employment terms.<br>2. Compare job duties and similar work lawfully.<br>3. Raise a dated written grievance.<br>4. Seek current-law guidance.";
    } else if (state.issue==="maternity") {
      protection="Maternity-related protections may apply under the Code on Social Security and applicable rules. Eligibility and coverage require verification.";
      channels="Use the employer grievance process or relevant labour/social-security and legal-services channels.";
      steps="1. Request the reason for the decision in writing.<br>2. Preserve appointment, pay and benefit records.<br>3. Raise the matter through the relevant authority.<br>4. Seek prompt professional advice.";
    } else {
      protection="The applicable protection depends on the nature of the workplace concern.";
      channels="A labour office, employer grievance system or State/District Legal Services Authority may be relevant.";
      steps="1. Identify the issue clearly.<br>2. Preserve records.<br>3. Raise a written grievance where appropriate.<br>4. Ask for case-specific legal guidance.";
    }
    return `<h2>General next steps</h2><div class="wizard-result"><h3>General legal protection</h3><p>${protection}</p><h3>Possible complaint channels</h3><p>${channels}</p><h3>Suggested next steps</h3><p>${steps}</p><h3>Complaint preparation checklist</h3><ul><li>Short factual summary with dates</li><li>Relevant, lawfully obtained evidence</li><li>Names and addresses only if you choose to share them</li><li>Requested relief or resolution</li><li>Copies of any prior communication</li></ul><p><strong>Official resources:</strong> <a href="https://www.indiacode.nic.in/" target="_blank" rel="noopener">India Code</a>, <a href="https://nalsa.gov.in/" target="_blank" rel="noopener">NALSA</a>, <a href="resources.html">Legal Resources</a>.</p></div><p class="disclaimer-strip">This result is general information, not a legal determination, and does not submit a complaint.</p>`;
  }
  function saveStep() {
    if (step===0) state.issue = content.querySelector('input[name="issue"]:checked')?.value || state.issue;
    if (step===1) state.workplace = content.querySelector('input[name="workplace"]:checked')?.value || state.workplace;
    if (step===2) {
      state.evidence = !!content.querySelector('input[name="evidence"]')?.checked;
      state.urgency = content.querySelector('input[name="risk"]')?.checked ? "safety" : "";
    }
  }
  next.addEventListener("click",()=>{saveStep(); if(step<3){step++;render();}});
  back.addEventListener("click",()=>{saveStep(); if(step>0){step--;render();}});
  restart.addEventListener("click",()=>{step=0;state.issue="";state.urgency="";state.workplace="";state.evidence=false;render();});

  const output = document.getElementById("letter-output");
  function generate() {
    const type=document.getElementById("letter-type").value;
    const name=document.getElementById("letter-name").value.trim();
    const recipient=document.getElementById("letter-recipient").value.trim();
    const date=document.getElementById("letter-date").value;
    const details=document.getElementById("letter-details").value.trim();
    const subject = {harassment:"Complaint Regarding Workplace Sexual Harassment",pay:"Grievance Regarding Wage Discrimination",maternity:"Request Regarding Maternity Benefits",general:"General Workplace Grievance"}[type];
    const body = {
      harassment:"I am writing to report conduct that may constitute workplace sexual harassment. I request that the organisation receive this concern through the appropriate Committee or grievance process and take lawful interim and procedural steps.",
      pay:"I am writing to raise a concern regarding possible gender-based wage discrimination for the same work or work of a similar nature.",
      maternity:"I am writing to request information and review regarding maternity leave or benefit eligibility and the reason for any denial.",
      general:"I am writing to raise a workplace concern and request a fair and documented review."
    }[type];
    output.value=`${date?date:"[Date]"}\n\nTo: ${recipient||"[Recipient / Organisation]"}\n\nSubject: ${subject}\n\nDear Sir/Madam,\n\n${body}\n\nDetails:\n${details||"[Describe the general issue, relevant date range and documents, without confidential information.]"}\n\nI request a written acknowledgement and an explanation of the available review process. I am willing to provide appropriate and lawful information through a safe, official channel.\n\nYours faithfully,\n${name||"[Your name]"}\n\nSample format — seek professional legal review before sending.`;
  }
  document.getElementById("generate-letter").addEventListener("click",generate);
  document.getElementById("edit-letter").addEventListener("click",()=>{output.readOnly=!output.readOnly;document.getElementById("edit-letter").textContent=output.readOnly?"Edit letter":"Finish editing";});
  document.getElementById("copy-letter").addEventListener("click",async()=>{if(!output.value)return;if(navigator.clipboard)await navigator.clipboard.writeText(output.value);else{output.readOnly=false;output.select();document.execCommand("copy");}});
  document.getElementById("download-letter").addEventListener("click",()=>{if(!output.value){generate();}const blob=new Blob([output.value],{type:"text/plain"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="herrights-complaint-letter.txt";a.click();URL.revokeObjectURL(url);});
  document.getElementById("print-letter").addEventListener("click",()=>{const win=window.open("","_blank");if(win){win.document.write(`<pre>${output.value.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}</pre>`);win.print();}});
  document.getElementById("clear-letter").addEventListener("click",()=>{["letter-name","letter-recipient","letter-date","letter-details","letter-output"].forEach(id=>document.getElementById(id).value="");output.readOnly=true;});
  render();
})();
