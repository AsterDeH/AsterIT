(function(){
  const amharic=()=> (localStorage.getItem("asterit-language")||"en")==="am";
  const exercises=[
    {id:"basic",title:{en:"Basic Prompting",am:"መሰረታዊ ፕሮምፕቲንግ"},goal:{en:"Make a clear request.",am:"ግልጽ ጥያቄ ያድርጉ።"},prompt:{en:"Explain Microsoft 365 in simple terms for a small business owner. Use 5 short bullets.",am:"Microsoft 365ን ለአነስተኛ ንግድ ባለቤት በቀላል ቋንቋ ያብራሩ። 5 አጭር ነጥቦችን ይጠቀሙ።"}},
    {id:"role",title:{en:"Role-Based Prompting",am:"ሚና-ተኮር ፕሮምፕቲንግ"},goal:{en:"Assign a useful role.",am:"ጠቃሚ ሚና ይመድቡ።"},prompt:{en:"Act as an experienced IT support technician. A user cannot access OneDrive. Give a safe 5-step troubleshooting checklist.",am:"እንደ ልምድ ያለው የIT ድጋፍ ቴክኒሻን ሆነው ያድሉ። አንድ ተጠቃሚ ወደ OneDrive ሊገባ አይችልም። 5 ደረጃ ደህንነቱ የተጠበቀ የችግር መፍትሻ ዝርዝር ይስጡ።"}},
    {id:"context",title:{en:"Context Engineering",am:"የዐውድ ኢንጅነሪንግ"},goal:{en:"Give only relevant context.",am:"አስፈላጊ ዐውድ ብቻ ይስጡ።"},prompt:{en:"Context: 20-person company, remote work, no managed devices. Task: recommend a Microsoft 365 security checklist.",am:"ዐውድ: 20 ሰው ያለው ንግድ፣ የርቀት ስራ፣ የተዳደሩ መሳሪያዎች የሉም። ተግባር: የMicrosoft 365 ደህንነት ዝርዝር ይጠቁሙ።"}},
    {id:"few-shot",title:{en:"Few-Shot Prompting",am:"የFew-Shot ፕሮምፕቲንግ"},goal:{en:"Use examples to guide format.",am:"ቅጽን ለመምራት ምሳሌዎችን ይጠቀሙ።"},prompt:{en:"Example: Input - We are late. Output - Project delay; priority urgent. Now classify: Input - The customer account was deleted.",am:"ምሳሌ: ግብዓት - ዘግየናል። ውጤት - የፕሮጀክት መዘግየት; ቅድሚያ አስቸኳይ። አሁን ይለዩ: ግብዓት - የደንበኛ መለያው ተሰርዟል።"}},
    {id:"structured",title:{en:"Structured Prompts",am:"የተዋቀሩ ፕሮምፕቶች"},goal:{en:"Separate context, task and format.",am:"ዐውድ፣ ተግባር እና ቅጽን ይለዩ።"},prompt:{en:"Context: [company context]\nTask: [action]\nRequirements: [rules]\nFormat: table with 4 columns\nConstraints: no invented facts",am:"ዐውድ: [የድርጅት ዐውድ]\nተግባር: [እርምጃ]\nመስፈርቶች: [ደንቦች]\nቅጽ: 4 አምድ ሠንጠረዥ\nገደቦች: የተገመቱ እውነታዎች የሉም"}},
    {id:"refine",title:{en:"Prompt Refinement",am:"ፕሮምፕት ማሻሻያ"},goal:{en:"Improve an unclear prompt.",am:"ግልጽ ያልሆነ ፕሮምፕት ያሻሽሉ።"},prompt:{en:"Rewrite this prompt to improve clarity, add missing context and specify the output format: 'Help me with a report.'",am:"ይህን ፕሮምፕት ግልጽነትን ለማሻሻል፣ የጎደለ ዐውድን ለመጨመር እና የውጤት ቅጽን ለመግለጽ እንደገና ይጻፉ: 'ሪፖርት እንዳደርግ እርዱኝ.'"}},
    {id:"format",title:{en:"Output Formatting",am:"የውጤት ቅርጸት"},goal:{en:"Control the output structure.",am:"የውጤት አወቃቀርን ይቆጣጠሩ።"},prompt:{en:"Analyze [topic] and return exactly: Summary (3 bullets), Risks (table), Actions (numbered list), Source gaps (1 paragraph).",am:"[ርዕስ]ን ይተንትኑ በትክክል እንደሚከተለው ይመልሱ: ማጠቃለያ (3 ነጥቦች), አደጋዎች (ሠንጠረዥ), እርምጃዎች (ቁጥር ያለው ዝርዝር), የምንጭ ክፍተቶች (1 አንቀጽ)."}},
    {id:"evaluate",title:{en:"Prompt Evaluation",am:"የፕሮምፕት ግምገማ"},goal:{en:"Score and improve a prompt.",am:"ፕሮምፕትን ደረጃ ይስጡ እና ያሻሽሉ።"},prompt:{en:"Evaluate this prompt: [prompt]. Score clarity, context, structure, constraints and format from 1–5. Explain each score and give an improved version.",am:"ይህን ፕሮምፕት ይገምግሙ: [ፕሮምፕት]. ግልጽነት፣ ዐውድ፣ አወቃቀር፣ ገደቦች እና ቅጽ ከ1–5 ደረጃ ይስጡ። እያንዳንዱን ውጤት ያብራሩ እና የተሻሻለ ሥሪት ይስጡ።"}}
  ];

  const ui=amharic()?{
    model:"ሞዴል",exercise:"ልምምድ",run:"ፕሮምፕት ያሂዱ",improve:"ፕሮምፕቴን ያሻሽሉ",copy:"ውጤት ይቅዱ",save:"ውጤት ያስቀምጡ",
    original:"የመጀመሪያ ፕሮምፕት",improved:"የተሻሻለ ፕሮምፕት",choose:"ልምምድ ይምረጡ",
    practice:"የአካባቢ ልምምድ",notConnected:"ውጫዊ ሞዴል አልተገናኘም"
  }:{
    model:"Model",exercise:"Exercise",run:"Run Prompt",improve:"Improve My Prompt",copy:"Copy Result",save:"Save Result",
    original:"Original Prompt",improved:"Improved Prompt",choose:"Choose an exercise",
    practice:"AsterIT Local Practice",notConnected:"External model not connected"
  };

  const promptInput=document.getElementById("prompt-input");
  const exerciseSelect=document.getElementById("exercise-select");
  const output=document.getElementById("output-text");
  const params=new URLSearchParams(location.search);
  if(params.get("prompt")) promptInput.value=params.get("prompt");
  if(params.get("exercise")) exerciseSelect.value=params.get("exercise");

  function exerciseText(ex){
    return amharic()?ex.title.am:ex.title.en;
  }
  const exerciseGrid=document.getElementById("exercise-grid");
  exerciseGrid.innerHTML=exercises.map(ex=>'<article class="exercise-card" data-exercise="'+ex.id+'"><span class="exercise-level">'+(amharic()?"ልምምድ":"Practice")+'</span><h3>'+exerciseText(ex)+'</h3><p>'+textGoal(ex)+'</p><button type="button" class="button button-dark" data-use="'+ex.id+'">'+(amharic()?"ልምምድ ይጀምሩ":"Start exercise")+' ↗</button></article>').join("");
  function textGoal(ex){return amharic()?ex.goal.am:ex.goal.en}

  function applyExercise(id){
    const ex=exercises.find(e=>e.id===id);
    if(!ex)return;
    exerciseSelect.value=id;
    promptInput.value=amharic()?ex.prompt.am:ex.prompt.en;
    promptInput.focus();
  }
  exerciseGrid.addEventListener("click",(event)=>{
    const button=event.target.closest("[data-use]");
    if(button) applyExercise(button.dataset.use);
  });
  exerciseSelect.addEventListener("change",()=>applyExercise(exerciseSelect.value));

  function improvePrompt(prompt){
    const clean=prompt.trim();
    const improved=[
      "Role: Act as a clear, responsible subject-matter expert.",
      "Context: "+(clean||"Add the relevant audience, environment and known facts."),
      "Task: Complete the request with specific, practical steps.",
      "Constraints: Avoid invented facts, state assumptions and ask for missing context.",
      "Format: Return a short summary, a structured table or numbered list, and a final check.",
      "Success check: Verify that the response is accurate, usable and complete."
    ].join("\n");
    const note=amharic()?"ተግባር፣ ዐውድ፣ ተገቢ ገደቦች፣ እርምጃዎች እና የውጤት ቅጽ ተጨምረዋል።":"Added role, context, actionable task, constraints and an explicit output format.";
    return {improved,note};
  }

  document.getElementById("run-prompt").addEventListener("click",()=>{
    const prompt=promptInput.value.trim();
    const model=document.getElementById("model-select").value;
    if(!prompt){output.innerHTML=amharic()?"ፕሮምፕት ያስገቡ።":"Please enter a prompt.";return}
    if(model!=="asterit-local"){output.innerHTML=amharic()?"ይህ ሞዴል አልተገናኘም። የAsterIT የአካባቢ ልምምድ ይጠቀሙ።":"This model is not connected. Use AsterIT Local Practice.";return}
    output.innerHTML=(amharic()?
      "<strong>የAsterIT የአካባቢ ልምምድ ውጤት</strong><p>ተግባር: የእርስዎ ፕሮምፕት በሦስት ደረጃ ይፈተናል።</p><ol><li>ተግባር፣ ተለዋጭ ዐውድ እና አስፈላጊ ተጠቃሚ እንደሆነ ያረጋግጡ።</li><li>የውጤት ቅጽን ሠንጠረዥ፣ ዝርዝር ወይም አጭር ማጠቃለያ ያድርጉ።</li><li>የጎደሉ እውነታዎችን ገምግመው የሰው ግምገማ ያካትቱ።</li></ol><p><strong>ሙከራ ፕሮምፕት:</strong> "+escapeHtml(prompt)+"</p>"
    :"<strong>AsterIT Local Practice Result</strong><p>The prompt is reviewed in three steps.</p><ol><li>Clarify the task, audience and useful context.</li><li>Choose a structured output format.</li><li>Identify missing facts and add human review.</li></ol><p><strong>Tested prompt:</strong> "+escapeHtml(prompt)+"</p>");
  });

  document.getElementById("improve-prompt").addEventListener("click",()=>{
    const original=promptInput.value.trim();
    if(!original){output.innerHTML=amharic()?"ለማሻሻል ፕሮምፕት ያስገቡ።":"Enter a prompt to improve.";return}
    const result=improvePrompt(original);
    document.getElementById("optimization-grid").hidden=false;
    document.getElementById("original-prompt").value=original;
    document.getElementById("improved-prompt").value=amharic()?result.improved+"\n\nየአማርኛ ማስተካከያ: ዐውድ፣ ተግባር፣ ገደቦች እና የውጤት ቅጽ ተዋቅረዋል።":result.improved;
    document.getElementById("improvement-note").textContent=result.note;
  });

  document.getElementById("copy-result").addEventListener("click",()=>{
    const text=document.getElementById("improved-prompt").value||output.textContent;
    copyText(text);
  });
  document.getElementById("save-result").addEventListener("click",()=>{
    const result=document.getElementById("improved-prompt").value||output.textContent;
    if(!result)return;
    const savedResults=JSON.parse(localStorage.getItem("asterit-saved-results")||"[]");
    savedResults.unshift({prompt:promptInput.value,result,createdAt:new Date().toISOString()});
    localStorage.setItem("asterit-saved-results",JSON.stringify(savedResults.slice(0,20)));
  });

  function escapeHtml(value){return value.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

  const initial=params.get("prompt");
  if(initial){promptInput.value=params.get("prompt")}
})();
