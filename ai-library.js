(function () {
  const amharic = () => (localStorage.getItem("asterit-language") || "en") === "am";
  const prompts = [
    {id:"m365-email",category:"Microsoft 365 & Copilot",difficulty:"Beginner",title:{en:"Professional email",am:"የሙያ ኢሜይል"},desc:{en:"Write a clear email for a workplace request.",am:"ለየስራ ጥያቄ ግልጽ ኢሜይል ይጻፉ።"},use:{en:"Outlook, customer communication",am:"Outlook፣ የደንበኛ ግንኙነት"},prompt:{en:"Act as a professional communication assistant. Draft a clear email for [audience] requesting [requested action]. Keep the tone polite and concise. Include a subject line and three key points.",am:"እንደ ሙያ የግንኙነት ረዳት ሆነው ያድሉ። ለ[ተቀባይ] [የሚጠየቀው እርምጃ]ን የሚጠይቅ ግልጽ ኢሜይል ይጻፉ። ቃሉ ቀላልና አክብሮት ያለው ይሁን። ርዕስ እና ሦስት ዋና ነጥቦች ያካትቱ፮"}},
    {id:"m365-meeting",category:"Microsoft 365 & Copilot",difficulty:"Beginner",title:{en:"Meeting summary",am:"የስብሰባ ማጠቃለያ"},desc:{en:"Turn meeting notes into decisions and actions.",am:"የስብሰባ ማስታወሻዎችን ወደ ውሳኔዎችና እርምጃዎች ይቀይሩ።"},use:{en:"Teams, Outlook, OneNote",am:"Teams፣ Outlook፣ OneNote"},prompt:{en:"Use the following meeting notes: [notes]. Summarize key decisions, owners, deadlines and open questions. Format the result as a table.",am:"የሚከተሉትን የስብሰባ ማስታወሻዎች ይጠቀሙ: [ማስታወሻዎች]. ዋና ውሳኔዎችን፣ ኃላፊዎችን፣ የጊዜ ገደቦችን እና ክፍት ጥያቄዎችን ያጠቃልሉ። ውጤቱን በሠንጠረዥ ያዘጋጁ።"}},
    {id:"m365-sharepoint",category:"Microsoft 365 & Copilot",difficulty:"Intermediate",title:{en:"SharePoint structure",am:"የSharePoint አወቃቀር"},desc:{en:"Create a usable SharePoint site structure.",am:"ለመጠቀም የተመቸ የSharePoint ጣቢያ አወቃቀር ይፍጠሩ።"},use:{en:"SharePoint, intranet planning",am:"SharePoint፣ የውስጥ ኔትወርክ እቅድ"},prompt:{en:"Design a SharePoint structure for [organization]. Include sites, document libraries, permissions, navigation and ownership. Explain why each part is needed.",am:"ለ[ድርጅት] የSharePoint አወቃቀር ይንድፉ። ጣቢያዎችን፣ የሰነድ ቤተ-መጻሕፍትን፣ ፈቃዶችን፣ አሰሳን እና ባለቤትነትን ያካትቱ። እያንዳንዱ ክፍል ለምን እንደሚያስፈልግ ያብራሩ።"}},
    {id:"business-plan",category:"Business & Productivity",difficulty:"Intermediate",title:{en:"One-page business plan",am:"ባለአንድ ገጽ የንግድ እቅድ"},desc:{en:"Create a focused business plan.",am:"የተኮሰ የንግድ እቅድ ይፍጠሩ።"},use:{en:"Planning, funding, strategy",am:"እቅድ፣ የገንዘብ ድጋፍ፣ ስትራቴጂ"},prompt:{en:"Create a one-page business plan for [business]. Cover problem, customer, offer, market, revenue, costs, milestones and risks. Use a clear table.",am:"ለ[ንግድ] ባለአንድ ገጽ የንግድ እቅድ ይፍጠሩ። ችግር፣ ደንበኛ፣ አቅርቦት፣ ገበያ፣ ገቢ፣ ወጪ፣ ደረጃዎች እና አደጋዎችን ያካትቱ። ግልጽ ሠንጠረዥ ይጠቀሙ።"}},
    {id:"meeting-agenda",category:"Business & Productivity",difficulty:"Beginner",title:{en:"Meeting agenda",am:"የስብሰባ አጀንዳ"},desc:{en:"Prepare a focused agenda with outcomes.",am:"ግልጽ ውጤቶች ያለው አጀንዳ ያዘጋጁ።"},use:{en:"Meetings, workshops",am:"ስብሰባዎች፣ ወርክሾፖች"},prompt:{en:"Create a meeting agenda for [purpose]. Include objectives, time blocks, owners, expected decisions and preparation notes.",am:"ለ[ዓላማ] የስብሰባ አጀንዳ ይፍጠሩ። ግቦች፣ የጊዜ ክፍሎች፣ ኃላፊዎች፣ የሚጠበቁ ውሳኔዎች እና የዝግጅት ማስታወሻዎችን ያካትቱ።"}},
    {id:"process-map",category:"Business & Productivity",difficulty:"Advanced",title:{en:"Process improvement",am:"የሂደት ማሻሻያ"},desc:{en:"Find bottlenecks and improve a workflow.",am:"መዘግየቶችን ያግኙ እና ሂደትን ያሻሽሉ።"},use:{en:"Operations, automation",am:"ስራዎች፣ አውቶሜሽን"},prompt:{en:"Analyze this process: [process]. Identify bottlenecks, duplicate steps, risks and automation opportunities. Recommend a redesigned process with owners and measures.",am:"ይህን ሂደት ይተንትኑ: [ሂደት]. መዘግየቶችን፣ የተደገሙ ደረጃዎችን፣ አደጋዎችን እና የአውቶሜሽን እድሎችን ያግኙ። ኃላፊዎችንና መለኪያዎችን ያለው እንደገና የተነደፈ ሂደት ይጠቁሙ።"}},
    {id:"lesson-plan",category:"Education & Learning",difficulty:"Beginner",title:{en:"Lesson plan",am:"የትምህርት እቅድ"},desc:{en:"Create a structured lesson plan.",am:"የተዋቀረ የትምህርት እቅድ ይፍጠሩ።"},use:{en:"Teaching, training",am:"ትምህርት፣ ስልጠና"},prompt:{en:"Create a lesson plan for [topic] for [audience]. Include objectives, prerequisite knowledge, activities, examples, assessment and an Amharic summary.",am:"ለ[ርዕስ] ለ[ተማሪዎች] የትምህርት እቅድ ይፍጠሩ። ግቦችን፣ የቅድመ እውቀት ፍላጎትን፣ ተግባራትን፣ ምሳሌዎችን፣ ግምገማን እና አማርኛ ማጠቃለያ ያካትቱ።"}},
    {id:"student-explanation",category:"Education & Learning",difficulty:"Beginner",title:{en:"Explain a concept",am:"ፅንሰ-ሀሳብ ያብራሩ"},desc:{en:"Explain a topic at the right level.",am:"ርዕስን በተገቢ ደረጃ ያብራሩ።"},use:{en:"Study, tutoring",am:"ጥናት፣ ማጠናከሪያ"},prompt:{en:"Explain [topic] to [audience] using simple language. Start with a short definition, give one example and finish with three practice questions.",am:"[ርዕስ]ን ለ[ተማሪዎች] ቀላል ቋንቋ በመጠቀም ያብራሩ። በአጭር ትርጉም ይጀምሩ፣ አንድ ምሳሌ ይስጡ እና በሦስት የልምምድ ጥያቄዎች ይጨርሱ።"}},
    {id:"quiz",category:"Education & Learning",difficulty:"Intermediate",title:{en:"Quiz builder",am:"የፈተና ጥያቄ አዘጋጅ"},desc:{en:"Create a quiz with answers.",am:"መልሶች ያሉት ፈተና ይፍጠሩ።"},use:{en:"Classrooms, training",am:"ክፍል፣ ስልጠና"},prompt:{en:"Create [number] quiz questions about [topic]. Mix multiple choice and short answer questions. Include an answer key and difficulty labels.",am:"ስለ[ርዕስ] [ቁጥር] የፈተና ጥያቄዎች ይፍጠሩ። ባለብዙ አማራጭ እና አጭር መልስ ጥያቄዎችን ያቀላቅሉ። የመልስ ቁልፍ እና የደረጃ ምልክቶች ያካትቱ።"}},
    {id:"it-troubleshoot",category:"IT Support & Troubleshooting",difficulty:"Beginner",title:{en:"Troubleshooting assistant",am:"የችግር መፈትሻ ረዳት"},desc:{en:"Diagnose an issue safely.",am:"ችግርን በደህንነት ይለዩ።"},use:{en:"IT support, help desk",am:"IT ድጋፍ፣ የረዳት ዳስክ"},prompt:{en:"Help troubleshoot this issue: [issue]. Ask for the device, system, exact error and steps already tried. Give a safe step-by-step checklist and escalation conditions.",am:"ይህን ችግር ለመፈትሽ ይረዱ: [ችግር]. መሳሪያ፣ ስርዓት፣ ትክክለኛ ስህተት እና የተሞከሩ ደረጃዎችን ይጠይቁ። ደህንነቱ የተጠበቀ የደረጃ ቅደም ተከተል እና የማስተላለፍ ሁኔታዎችን ይስጡ።"}},
    {id:"it-ticket",category:"IT Support & Troubleshooting",difficulty:"Beginner",title:{en:"Support ticket summary",am:"የድጋፍ ቲኬት ማጠቃለያ"},desc:{en:"Turn an issue description into a support ticket.",am:"የችግር መግለጫን ወደ ድጋፍ ቲኬት ይቀይሩ።"},use:{en:"Help desk, service desk",am:"የረዳት ዳስክ፣ የአገልግሎት ዳስክ"},prompt:{en:"Convert this information into a support ticket: [details]. Include title, affected service, impact, steps tried, error, priority and owner.",am:"ይህን መረጃ ወደ ድጋፍ ቲኬት ይቀይሩ: [ዝርዝሮች]. ርዕስ፣ የተጎዳ አገልግሎት፣ ተጽዕኖ፣ የተሞከሩ ደረጃዎች፣ ስህተት፣ ቅድሚያ እና ኃላፊ ያካትቱ።"}},
    {id:"it-security",category:"IT Support & Troubleshooting",difficulty:"Intermediate",title:{en:"Security incident triage",am:"የደህንነት አደጋ ምደባ"},desc:{en:"Structure a security incident intake.",am:"የደህንነት አደጋ ግቤትን ያዘጋጁ።"},use:{en:"Security, incident response",am:"ደህንነት፣ አደጋ ምላሽ"},prompt:{en:"Create an incident intake checklist for [incident]. Include scope, affected systems, evidence, containment, communication and escalation. Do not invent facts.",am:"ለ[አደጋ] የአደጋ ግቤት የማረጋገጫ ዝርዝር ይፍጠሩ። ወሰን፣ የተጎዱ ስርዓቶች፣ ማስረጃ፣ መቆጣጠሪያ፣ ግንኙነት እና ማስተላለፍን ያካትቱ። እውነታዎችን አይገምቱ።"}},
    {id:"code-review",category:"Programming & Web Development",difficulty:"Intermediate",title:{en:"Code review",am:"የኮድ ግምገማ"},desc:{en:"Review code for bugs and clarity.",am:"ኮድን ለችግሮችና ግልጽነት ይገምግሙ።"},use:{en:"Developers, code review",am:"ፕሮግራመሮች፣ የኮድ ግምገማ"},prompt:{en:"Review this code: [code]. Identify bugs, edge cases, security concerns and readability issues. Provide a concise patch plan.",am:"ይህን ኮድ ይገምግሙ: [ኮድ]. ችግሮችን፣ ልዩ ጉዳዮችን፣ የደህንነት ነጥቦችን እና የንባብ ችግሮችን ያግኙ። አጭር የማሻሻያ እቅድ ይስጡ።"}},
    {id:"bug-report",category:"Programming & Web Development",difficulty:"Beginner",title:{en:"Bug report",am:"የስህተት ሪፖርት"},desc:{en:"Write a useful bug report.",am:"ጠቃሚ የስህተት ሪፖርት ይጻፉ።"},use:{en:"QA, engineering",am:"QA፣ ምህንድስና"},prompt:{en:"Turn this issue into a bug report: [issue]. Include environment, steps to reproduce, expected result, actual result and evidence.",am:"ይህን ጉዳይ ወደ የስህተት ሪፖርት ይቀይሩ: [ጉዳይ]. አካባቢ፣ የመባዛት ደረጃዎች፣ የተጠበቀ ውጤት፣ እውነተኛ ውጤት እና ማስረጃ ያካትቱ።"}},
    {id:"web-brief",category:"Programming & Web Development",difficulty:"Intermediate",title:{en:"Web page brief",am:"የድር ገጽ ጥያቄ"},desc:{en:"Create a clear web page specification.",am:"ግልጽ የድር ገጽ መግለጫ ይፍጠሩ።"},use:{en:"Web design, development",am:"የድር ዲዛይን፣ ልማት"},prompt:{en:"Create a website page brief for [page]. Include audience, purpose, sections, content, accessibility, responsive behavior and success measures.",am:"ለ[ገጽ] የድር ገጽ ጥያቄ ይፍጠሩ። ተመልካች፣ ዓላማ፣ ክፍሎች፣ ይዘት፣ ተደራሽነት፣ ተስማሚ ባህሪ እና የስኬት መለኪያዎችን ያካትቱ።"}},
    {id:"rewrite-email",category:"Writing & Communication",difficulty:"Beginner",title:{en:"Rewrite professionally",am:"በሙያዊ ቅጽ ደግሞ ይጻፉ"},desc:{en:"Improve tone and clarity.",am:"ቃልና ግልጽነትን ያሻሽሉ።"},use:{en:"Email, reports, messages",am:"ኢሜይል፣ ሪፖርቶች፣ መልዕክቶች"},prompt:{en:"Rewrite this text for [audience] in a [tone] tone: [text]. Keep the meaning, remove jargon and list any missing context.",am:"ይህን ጽሁፍ ለ[ተመልካች] በ[ቃል] ቅጽ እንደገና ይጻፉ: [ጽሁፍ]. ትርጉምን ይጠብቁ፣ ቴክኒካዊ ቃላትን ያስወግዱ እና የጎደለ ዐውድ ያሳዩ።"}},
    {id:"executive-summary",category:"Writing & Communication",difficulty:"Intermediate",title:{en:"Executive summary",am:"የአስተዳደር ማጠቃለያ"},desc:{en:"Summarize a detailed document.",am:"ዝርዝር ሰነድን ያጠቃልሉ።"},use:{en:"Reports, proposals",am:"ሪፖርቶች፣ ሀሳቦች"},prompt:{en:"Summarize [document] for an executive audience. Include purpose, key findings, decisions, risks and recommended next actions.",am:"[ሰነድ]ን ለአስተዳደር ተመልካች ያጠቃልሉ። ዓላማ፣ ዋና ግኝቶች፣ ውሳኔዎች፣ አደጋዎች እና የሚመከሩ ቀጣይ እርምጃዎችን ያካትቱ።"}},
    {id:"presentation-copy",category:"Writing & Communication",difficulty:"Intermediate",title:{en:"Presentation copy",am:"የማቅረቢያ ጽሁፍ"},desc:{en:"Write clear presentation slides.",am:"ግልጽ የማቅረቢያ ሚንስቶች ይጻፉ።"},use:{en:"Presentations, proposals",am:"ማቅረቢያዎች፣ ሀሳቦች"},prompt:{en:"Create slide copy for [topic]. For each slide, provide a headline, 3–5 concise bullets and a speaker note.",am:"ለ[ርዕስ] የሚንስት ጽሁፍ ይፍጠሩ። ለእያንዳንዱ ሚንስት አርእስት፣ 3–5 አጭር ነጥቦች እና የተናጋሪ ማስታወሻ ይስጡ።"}},
    {id:"research-plan",category:"Research & Analysis",difficulty:"Intermediate",title:{en:"Research plan",am:"የምርምር እቅድ"},desc:{en:"Plan a structured research task.",am:"የተዋቀረ የምርምር ተግባር ያቅዱ።"},use:{en:"Research, proposals",am:"ምርምር፣ ሀሳቦች"},prompt:{en:"Create a research plan for [question]. Include sources, search terms, inclusion criteria, risks, timeline and verification steps.",am:"ለ[ጥያቄ] የምርምር እቅድ ይፍጠሩ። ምንጮች፣ የፍለጋ ቃላት፣ የማካተት መስፈርቶች፣ አደጋዎች፣ ጊዜ እና ማረጋገጫ ደረጃዎችን ያካትቱ።"}},
    {id:"compare-options",category:"Research & Analysis",difficulty:"Intermediate",title:{en:"Compare options",am:"አማራጮችን ያነጻጽሩ"},desc:{en:"Compare two or more options.",am:"ሁለት ወይም ተጨማሪ አማራጮችን ያነጻጽሩ።"},use:{en:"Decision-making",am:"ውሳኔ አሰጣጥ"},prompt:{en:"Compare [option A] and [option B] using criteria [criteria]. Provide benefits, risks, a weighted score and a recommendation.",am:"[አማራጭ A]ን እና [አማራጭ B]ን በ[መስፈርቶች] ያነጻጽሩ። ጥቅሞች፣ አደጋዎች፣ የክብደት ነጥብ እና ምክር ይስጡ።"}},
    {id:"evidence-summary",category:"Research & Analysis",difficulty:"Advanced",title:{en:"Evidence summary",am:"የማስረጃ ማጠቃለያ"},desc:{en:"Separate evidence from assumptions.",am:"ማስረጃን ከግምቶች ይለዩ።"},use:{en:"Reports, research",am:"ሪፖርቶች፣ ምርምር"},prompt:{en:"Summarize evidence for [topic]. Separate verified facts, assumptions, unknowns and contrary evidence. List confidence and missing sources.",am:"ለ[ርዕስ] ማስረጃዎችን ያጠቃልሉ። የተረጋገጡ እውነታዎችን፣ ግምቶችን፣ የማይታወቁ ነገሮችን እና ተቃራኒ ማስረጃዎችን ይለዩ። እምነትና የጎደሉ ምንጮችን ይዘርዝሩ።"}},
    {id:"graphic-concept",category:"Graphic Design & Image Generation",difficulty:"Intermediate",title:{en:"Image prompt",am:"የምስል ፕሮምፕት"},desc:{en:"Create a detailed image generation prompt.",am:"ዝርዝር የምስል ማመንጨት ፕሮምፕት ይፍጠሩ።"},use:{en:"Image tools, design",am:"የምስል መሳሪያዎች፣ ዲዛይን"},prompt:{en:"Create an image prompt for [subject]. Include style, composition, lighting, colors, camera angle, text-free output and negative prompts.",am:"ለ[ርዕስ] የምስል ፕሮምፕት ይፍጠሩ። ዘይቤ፣ አቀማመጥ፣ ብርሃን፣ ቀለሞች፣ የካሜራ አቋም፣ ጽሁፍ የሌለበት ውጤት እና የማይፈለጉ ነገሮችን ያካትቱ።"}},
    {id:"brand-art",category:"Graphic Design & Image Generation",difficulty:"Intermediate",title:{en:"Brand visual direction",am:"የብራንድ እይታ አቅጣጫ"},desc:{en:"Define a visual direction for a brand.",am:"ለብራንድ የእይታ አቅጣጫ ይግለጹ።"},use:{en:"Branding, creative briefs",am:"ብራንዲንግ፣ የፈጠራ ጥያቄዎች"},prompt:{en:"Define a visual direction for [brand]. Include audience, mood, colors, typography, imagery, style and examples to avoid.",am:"ለ[ብራንድ] የእይታ አቅጣጫ ይግለጹ። ተመልካች፣ ስሜት፣ ቀለሞች፣ ጽሁፍ አሰላለፍ፣ ምስሎች፣ ዘይቤ እና ለማስወገድ የሚፈለጉ ምሳሌዎችን ያካትቱ።"}},
    {id:"image-alt",category:"Graphic Design & Image Generation",difficulty:"Beginner",title:{en:"Image description",am:"የምስል መግለጫ"},desc:{en:"Write accessible image descriptions.",am:"ተደራሽ የምስል መግለጫዎች ይጻፉ።"},use:{en:"Accessibility, social media",am:"ተደራሽነት፣ ማህበራዊ ሚዲያ"},prompt:{en:"Write an accessible description for this image context: [context]. Describe purpose, visible content and relevant details without speculation.",am:"ለዚህ የምስል ዐውድ ተደራሽ መግለጫ ይጻፉ: [ዐውድ]. ዓላማውን፣ የሚታይ ይዘትን እና አስፈላጊ ዝርዝሮችን ያለግምት ይግለጹ።"}},
    {id:"excel-analyze",category:"Data Analysis & Excel",difficulty:"Intermediate",title:{en:"Analyze an Excel dataset",am:"የExcel ውሂብ ትንተና"},desc:{en:"Plan useful data analysis.",am:"ጠቃሚ የውሂብ ትንተና ያቅዱ።"},use:{en:"Excel, reporting",am:"Excel፣ ሪፖርት"},prompt:{en:"Analyze [dataset] to answer [question]. Identify relevant columns, cleaning steps, charts, measures and validation checks.",am:"[ውሂብ]ን ለ[ጥያቄ] መልስ ለመስጠት ይተንትኑ። ተገቢ አምዶችን፣ ማጽዳት ደረጃዎችን፣ ገበታዎችን፣ መለኪያዎችን እና ማረጋገጫ ፈተናዎችን ያግኙ።"}},
    {id:"excel-formula",category:"Data Analysis & Excel",difficulty:"Beginner",title:{en:"Create an Excel formula",am:"የExcel ቀመር ይፍጠሩ"},desc:{en:"Explain or generate a formula.",am:"ቀመር ያብራሩ ወይም ይፍጠሩ።"},use:{en:"Excel, spreadsheets",am:"Excel፣ ሠንጠረዦች"},prompt:{en:"Create an Excel formula for [goal]. List required columns, formula logic, edge cases and an example.",am:"ለ[ዓላማ] የExcel ቀመር ይፍጠሩ። የሚያስፈልጉ አምዶችን፣ የቀመር አመክንዮ፣ ልዩ ጉዳዮችን እና ምሳሌ ይስጡ።"}},
    {id:"excel-dashboard",category:"Data Analysis & Excel",difficulty:"Advanced",title:{en:"Dashboard design",am:"ዳሽቦርድ ዲዛይን"},desc:{en:"Plan a useful dashboard.",am:"ጠቃሚ ዳሽቦርድ ያቅዱ።"},use:{en:"Excel, reporting",am:"Excel፣ ሪፖርት"},prompt:{en:"Design an Excel dashboard for [audience]. Define metrics, filters, charts, layout, refresh process and validation checks.",am:"ለ[ተመልካች] የExcel ዳሽቦርድ ይንድፉ። መለኪያዎች፣ ማጣሪያዎች፣ ገበታዎች፣ አቀማመጥ፣ ማደሻ ሂደት እና ማረጋገጫ ፈተናዎችን ይግለጹ።"}},
    {id:"agent-task",category:"AI Automation & Agents",difficulty:"Advanced",title:{en:"Task agent brief",am:"የስራ ኤጀንት ጥያቄ"},desc:{en:"Define a useful task-focused agent.",am:"ጠቃሚ የተግባር ያለው ኤጀንት ይግለጹ።"},use:{en:"Automation, AI agents",am:"አውቶሜሽን፣ AI ኤጀንቶች"},prompt:{en:"Define an AI agent for [task]. Include goal, inputs, tools, permissions, steps, review points, failure handling and success measures.",am:"ለ[ስራ] የAI ኤጀንት ይግለጹ። ግብ፣ ግብዓቶች፣ መሳሪያዎች፣ ፈቃዶች፣ ደረጃዎች፣ ግምገማ ነጥቦች፣ የውድቀት አስተናጋጅነት እና የስኬት መለኪያዎችን ያካትቱ።"}},
    {id:"agent-eval",category:"AI Automation & Agents",difficulty:"Advanced",title:{en:"Agent evaluation",am:"የኤጀንት ግምገማ"},desc:{en:"Create test cases for an AI agent.",am:"ለAI ኤጀንት የሙከራ ጉዳዮች ይፍጠሩ።"},use:{en:"Agent testing",am:"ኤጀንት ሙከራ"},prompt:{en:"Create evaluation cases for an agent that [purpose]. Include normal cases, edge cases, harmful requests, data limits and expected behavior.",am:"[ዓላማ] ያለው ኤጀንት የግምገማ ጉዳዮችን ይፍጠሩ። መደበኛ ጉዳዮች፣ ልዩ ጉዳዮች፣ ጎጂ ጥያቄዎች፣ የውሂብ ገደቦች እና የሚጠበቀው ባህሪ ያካትቱ።"}},
    {id:"automation-map",category:"AI Automation & Agents",difficulty:"Intermediate",title:{en:"Automation opportunity map",am:"የአውቶሜሽን እድል ካርታ"},desc:{en:"Rank workflows for automation.",am:"የስራ ፍሰቶችን ለአውቶሜሽን ደረጃ ይስጡ።"},use:{en:"Operations, planning",am:"ስራዎች፣ እቅድ"},prompt:{en:"Analyze [workflows]. Score value, frequency, standardization, data readiness, risk and effort. Recommend the best first candidate.",am:"[ስራ ፍሰቶችን] ይተንትኑ። እሴት፣ ድግግሞሽ፣ ደረጃቸው፣ የውሂብ ዝግጁነት፣ አደጋ እና ጥረት ነጥብ ይስጡ። ምርጡን የመጀመሪያ እጩ ይጠቁሙ።"}}
  ];

  const ui = amharic() ? {
    search:"ፕሮምፕቶችን ይፈልጉ",category:"ምድብ",difficulty:"ደረጃ",
    allCategories:"ሁሉም ምድቦች",allLevels:"ሁሉም ደረጃዎች",
    beginner:"መጀመሪያ",intermediate:"መካከለኛ",advanced:"ከፍተኛ",
    copy:"ይቅዱ",edit:"ያርትዑ",try:"ይሞክሩ",save:"ያስቀምጡ",saved:"የተቀመጠ",
    noSaved:"ምንም የተቀመጠ ፕሮምፕት የለም።",noResults:"የሚዛመድ ፕሮምፕት አልተገኘም።",
    use:"የሚጠቀሙበት",prompt:"የምሳሌ ፕሮምፕት",copied:"ፕሮምፕት ተቀድቷል."
  } : {
    search:"Search prompts",category:"Category",difficulty:"Difficulty",
    allCategories:"All categories",allLevels:"All levels",
    beginner:"Beginner",intermediate:"Intermediate",advanced:"Advanced",
    copy:"Copy",edit:"Edit",try:"Try",save:"Save",saved:"Saved",
    noSaved:"No saved prompts yet.",noResults:"No matching prompts found.",
    use:"Best for",prompt:"Example prompt",copied:"Prompt copied."
  };

  const savedKey="asterit-saved-prompts";
  let saved=JSON.parse(localStorage.getItem(savedKey)||"[]");

  function getCustomPrompts(){
    try{return JSON.parse(localStorage.getItem("asterit-custom-prompts")||"[]")}catch{return[]}
  }

  function currentPrompts(){return prompts.concat(getCustomPrompts())}

  function text(value){return typeof value==="object" ? value[amharic()?"am":"en"] : value}

  const grid=document.getElementById("prompt-grid");
  const savedGrid=document.getElementById("saved-grid");
  const search=document.getElementById("prompt-search");
  const categoryFilter=document.getElementById("category-filter");
  const difficultyFilter=document.getElementById("difficulty-filter");

  function populateCategories(){
    const categories=[...new Set(currentPrompts().map(p=>p.category))];
    categoryFilter.innerHTML='<option value="all">'+ui.allCategories+'</option>'+categories.map(c=>'<option value="'+c+'">'+c+'</option>').join("");
  }

  function card(item, savedView=false){
    const isSaved=saved.includes(item.id);
    return '<article class="prompt-card" data-prompt-id="'+item.id+'">'+
      '<div class="prompt-card-top"><span class="prompt-category">'+item.category+'</span><span class="prompt-level">'+text(item.difficulty)+'</span></div>'+
      '<h3>'+text(item.title)+'</h3><p>'+text(item.desc)+'</p>'+
      '<p class="prompt-use"><strong>'+ui.use+':</strong> '+text(item.use)+'</p>'+
      '<div class="prompt-example"><span>'+ui.prompt+'</span><textarea class="prompt-text" readonly>'+text(item.prompt)+'</textarea></div>'+
      '<div class="prompt-actions">'+
      '<button type="button" data-action="copy">'+ui.copy+'</button>'+
      '<button type="button" data-action="edit">'+ui.edit+'</button>'+
      '<button type="button" data-action="try">'+ui.try+'</button>'+
      '<button type="button" data-action="save">'+(isSaved||savedView?ui.saved:ui.save)+'</button>'+
      '</div></article>';
  }

  function render(){
    const term=(search.value||"").toLowerCase();
    const category=categoryFilter.value;
    const difficulty=difficultyFilter.value;
    const filtered=currentPrompts().filter(p=>{
      const hay=[text(p.title),text(p.desc),text(p.use),text(p.prompt),p.category].join(" ").toLowerCase();
      return (!term||hay.includes(term))&&(category==="all"||p.category===category)&&(difficulty==="all"||p.difficulty===difficulty);
    });
    grid.innerHTML=filtered.length?filtered.map(p=>card(p)).join(""):'<p class="prompt-empty">'+ui.noResults+'</p>';
    const savedItems=currentPrompts().filter(p=>saved.includes(p.id));
    savedGrid.innerHTML=savedItems.length?savedItems.map(p=>card(p,true)).join(""):'<p class="prompt-empty">'+ui.noSaved+'</p>';
  }

  async function copyText(textValue){
    try{await navigator.clipboard.writeText(textValue)}catch{}
  }

  grid.addEventListener("click",(event)=>{
    const button=event.target.closest("button[data-action]");
    if(!button)return;
    const cardEl=button.closest(".prompt-card");
    const item=currentPrompts().find(p=>p.id===cardEl.dataset.promptId);
    if(!item)return;
    const textarea=cardEl.querySelector(".prompt-text");
    const action=button.dataset.action;
    if(action==="copy"){
      copyText(textarea.value);
      button.textContent=ui.copied;
    }else if(action==="edit"){
      const isReadonly=textarea.hasAttribute("readonly");
      if(isReadonly){textarea.removeAttribute("readonly");textarea.focus();button.textContent=amharic()?"ይጨርሱ":"Done"}else{textarea.setAttribute("readonly","");button.textContent=ui.edit}
    }else if(action==="try"){
      const encoded=encodeURIComponent(textarea.value);
      location.href="ai-playground.html?prompt="+encoded+"&category="+encodeURIComponent(item.category);
    }else if(action==="save"){
      if(!saved.includes(item.id)){saved.push(item.id);localStorage.setItem(savedKey,JSON.stringify(saved));button.textContent=ui.saved;render()}
    }
  });

  savedGrid.addEventListener("click",(event)=>{
    const button=event.target.closest("button[data-action]");
    if(!button)return;
    const cardEl=button.closest(".prompt-card");
    const item=currentPrompts().find(p=>p.id===cardEl.dataset.promptId);
    if(!item)return;
    const textarea=cardEl.querySelector(".prompt-text");
    if(button.dataset.action==="copy") copyText(textarea.value);
    if(button.dataset.action==="try") location.href="ai-playground.html?prompt="+encodeURIComponent(textarea.value)+"&category="+encodeURIComponent(item.category);
  });

  search.addEventListener("input",render);
  categoryFilter.addEventListener("change",render);
  difficultyFilter.addEventListener("change",render);
  populateCategories();
  render();
})();
