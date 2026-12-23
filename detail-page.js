(function () {
  const page = decodeURIComponent(location.pathname.split("/").pop() || "index.html");

  const details = {
    "training-microsoft-365.html": {
      eyebrow:"ONLINE TRAINING", type:"Microsoft 365", status:"Beginner · Online", title:"Microsoft 365 Essentials",
      summary:"Build practical skills in Teams, Outlook, OneDrive, SharePoint and collaboration.",
      download:"downloads/training-microsoft-365.html",
      sections:[["What you will learn",["Outlook and email","Teams collaboration","OneDrive file management","SharePoint basics"]],["Who it is for","Individuals and teams that want a confident, consistent approach to Microsoft 365."]],
      action:"Register for this course", actionHref:"book-course.html", related:[["Related resource","Microsoft 365 Readiness Checklist","resource.html?id=microsoft-365-readiness"]]
    },
    "training-ai-fundamentals.html": {
      eyebrow:"ONLINE TRAINING", type:"Artificial Intelligence", status:"Beginner · Online", title:"AI Fundamentals",
      summary:"Understand AI concepts, responsible use and practical business applications.",
      download:"downloads/training-ai-fundamentals.html",
      sections:[["What you will learn",["Core AI concepts","Safe and responsible use","Useful business opportunities","Human review and quality"]],["Who it is for","Teams that need a clear, practical foundation before using AI tools."]],
      action:"Register for this course", actionHref:"book-course.html", related:[["Related resource","AI Starter Guide","resource.html?id=ai-starter-guide"],["Related resource","AI Readiness Checklist","resource.html?id=ai-readiness-checklist"]]
    },
    "training-copilot.html": {
      eyebrow:"ONLINE TRAINING", type:"Artificial Intelligence", status:"Beginner · Online", title:"Copilot Essentials",
      summary:"Use Microsoft Copilot to draft, summarize, analyze and work more efficiently.",
      download:"downloads/training-copilot.html",
      sections:[["What you will learn",["Writing and summarizing","Analysis and review","Prompt patterns","Safe, responsible use"]],["Who it is for","Microsoft 365 users who want practical, repeatable Copilot workflows."]],
      action:"Register for this course", actionHref:"book-course.html", related:[["Related resource","AI Prompt Library","resource.html?id=ai-prompt-library"]]
    },
    "training-prompt-engineering.html": {
      eyebrow:"ONLINE TRAINING", type:"Artificial Intelligence", status:"Intermediate · Online", title:"Prompt Engineering",
      summary:"Create clear prompts and repeatable AI workflows for real tasks.",
      download:"downloads/training-prompt-engineering.html",
      practiceHref:"ai-playground.html?exercise=basic",
      sections:[["What you will learn",["Prompt structure","Context and constraints","Research and analysis prompts","Quality and review"]],["Who it is for","Professionals who use AI for research, drafting, analysis or repeatable workflows."]],
      action:"Register for this course", actionHref:"book-course.html", related:[["Related resource","AI Prompt Library","resource.html?id=ai-prompt-library"]]
    },
    "training-digital-productivity.html": {
      eyebrow:"ONLINE TRAINING", type:"Productivity", status:"Beginner · Online", title:"Digital Productivity",
      summary:"Improve document management, online collaboration and everyday workflows.",
      download:"downloads/training-digital-productivity.html",
      sections:[["What you will learn",["Digital file organization","Online collaboration","Email and calendar workflows","Meeting and task routines"]],["Who it is for","Individuals and teams that want clearer, faster everyday work."]],
      action:"Register for this course", actionHref:"book-course.html", related:[["Related resource","Digital Project Brief","resource.html?id=digital-project-brief"]]
    },
    "training-it-support.html": {
      eyebrow:"ONLINE TRAINING", type:"IT Support", status:"Beginner · Online", title:"IT Support Fundamentals",
      summary:"Learn ticket handling, troubleshooting and customer support fundamentals.",
      download:"downloads/training-it-support.html",
      sections:[["What you will learn",["Ticket handling","Troubleshooting methods","Customer communication","Escalation and documentation"]],["Who it is for","Aspiring support staff and teams that want consistent service processes."]],
      action:"Register for this course", actionHref:"book-course.html", related:[["Related resource","IT Support Request Template","resource.html?id=it-support-request"]]
    },
    "training-intune.html": {
      eyebrow:"ONLINE TRAINING", type:"Microsoft 365", status:"Intermediate · Online", title:"Microsoft Intune Essentials",
      summary:"Learn device enrollment, policy basics, application deployment and endpoint security.",
      download:"downloads/training-intune.html",
      sections:[["What you will learn",["Device enrollment","Policy and configuration","Application deployment","Endpoint security basics"]],["Who it is for","IT staff responsible for managed devices and endpoint access."]],
      action:"Register for this course", actionHref:"book-course.html", related:[["Related resource","Microsoft 365 Readiness Checklist","resource.html?id=microsoft-365-readiness"]]
    },
    "training-teams.html": {
      eyebrow:"ONLINE TRAINING", type:"Microsoft 365", status:"Beginner · Online", title:"Microsoft Teams Essentials",
      summary:"Use Teams for chat, meetings, channels, files and everyday collaboration.",
      download:"downloads/training-teams.html",
      sections:[["What you will learn",["Chat and channels","Meetings","File collaboration","Team conventions"]],["Who it is for","Teams that want clearer communication and collaboration."]],
      action:"Register for this course", actionHref:"book-course.html", related:[["Related resource","Microsoft 365 Readiness Checklist","resource.html?id=microsoft-365-readiness"]]
    },
    "training-outlook.html": {
      eyebrow:"ONLINE TRAINING", type:"Microsoft 365", status:"Beginner · Online", title:"Microsoft Outlook Essentials",
      summary:"Manage email, calendar, contacts and professional communication effectively.",
      download:"downloads/training-outlook.html",
      sections:[["What you will learn",["Email organization","Calendar management","Contacts","Professional communication"]],["Who it is for","Professionals who want dependable, organized communication."]],
      action:"Register for this course", actionHref:"book-course.html", related:[["Related resource","Microsoft 365 Readiness Checklist","resource.html?id=microsoft-365-readiness"]]
    },
    "training-cybersecurity.html": {
      eyebrow:"ONLINE TRAINING", type:"Cybersecurity", status:"Beginner · Online", title:"Cybersecurity Awareness",
      summary:"Protect accounts, devices and data through safer everyday practices.",
      download:"downloads/training-cybersecurity.html",
      sections:[["What you will learn",["Passwords and MFA","Phishing awareness","Safe remote work","Device and data protection"]],["Who it is for","Individuals and teams that need practical everyday security habits."]],
      action:"Register for this course", actionHref:"book-course.html", related:[["Related resource","Cybersecurity Awareness Checklist","resource.html?id=cybersecurity-awareness"]]
    },

    "service-microsoft-365.html": {
      eyebrow:"AsterIT SERVICES", type:"Microsoft 365", status:"Consultation Required", title:"Microsoft 365 Solutions",
      summary:"Plan, configure and support Microsoft 365 for secure collaboration across Microsoft Teams, SharePoint, OneDrive and Outlook.",
      sections:[["Services included",["Microsoft 365 setup and migration","Teams and SharePoint collaboration","OneDrive access and file organization","Outlook and Microsoft Intune setup","Microsoft 365 administration and support"]],["Problems it solves",["Unclear workspace ownership","Scattered files and inconsistent permissions","Microsoft 365 setup or migration issues","Device and account administration needs"]],["Who it is for","Organizations that need a practical Microsoft 365 environment for users, teams and administrators."] ,["How it is delivered","Discovery, account and workspace planning, controlled setup or migration, testing, handover and agreed support."]],
      action:"Request Quote", actionHref:"book-quote.html?service=Microsoft%20365%20Solutions", related:[["Related resource","Microsoft 365 Readiness Checklist","resource.html?id=microsoft-365-readiness"]]
    },
    "service-ai-automation.html": {
      eyebrow:"AsterIT SERVICES", type:"AI & Automation", status:"Request Quote", title:"AI & Automation",
      summary:"Apply Copilot, AI productivity, prompt engineering and workflow automation to practical tasks with clear review and controls.",
      sections:[["Services included",["AI and Copilot solutions","AI productivity workflows","Prompt engineering services","Workflow automation","AI agents","AI adoption guidance"]],["Problems it solves",["Repeated manual work","Unclear or inconsistent AI use","Difficulty turning prompts into repeatable workflows","Gaps in data, review and responsibility"]],["Who it is for","Teams that want controlled AI pilots and practical automation instead of unreviewed experimentation."] ,["How it is delivered","Opportunity review, process and data checks, controlled pilot, testing, staff guidance and an agreed improvement plan."]],
      action:"Request Quote", actionHref:"book-quote.html?service=AI%20%26%20Automation", related:[["Related resource","AI Adoption Guide","resource.html?id=ai-adoption-guide"],["Related resource","AI Readiness Checklist","resource.html?id=ai-readiness-checklist"]]
    },
    "service-web-development.html": {
      eyebrow:"AsterIT SERVICES", type:"Web Design & Development", status:"Request Quote", title:"Web Design & Development",
      summary:"Create responsive business websites and practical web applications with clear content, accessible layouts and dependable operations.",
      sections:[["Services included",["Business websites","Responsive web design","Website maintenance","Web applications","Digital business solutions"]],["Problems it solves",["Outdated or unclear public information","Poor mobile and accessibility experience","Manual website updates","Disconnected business information or processes"]],["Who it is for","Organizations that need a reliable website or a focused web application with a maintainable scope."] ,["How it is delivered","Content and requirement review, design, responsive build, testing, launch preparation and agreed maintenance support."]],
      action:"Request Quote", actionHref:"book-quote.html?service=Web%20Design%20%26%20Development", related:[["Related resource","Website Launch Checklist","resource.html?id=website-launch-checklist"]]
    },
    "service-it-support.html": {
      eyebrow:"AsterIT SERVICES", type:"IT Support", status:"Contact for Pricing", title:"IT Support & Managed Services",
      summary:"Resolve technical issues through remote support, guided troubleshooting, helpdesk processes, device setup and IT consulting.",
      sections:[["Services included",["Remote IT support","Guided support","Online helpdesk","Troubleshooting","Device setup","Microsoft 365 support","IT consulting"]],["Problems it solves",["Repeated service interruptions","Unclear support requests","Device or account setup issues","Inconsistent troubleshooting and escalation"]],["Who it is for","Individuals and organizations that need practical support with clear ownership and documented next steps."] ,["How it is delivered","Start with guided checks, register and assess a support issue, resolve remotely where possible and escalate with evidence when needed."]],
      action:"Request Quote", actionHref:"book-quote.html?service=IT%20Support%20%26%20Managed%20Services", supportHref:"guided-it-support.html", supportLabel:"Use Guided Support", related:[["Related resource","Cybersecurity Awareness","resource.html?id=cybersecurity-awareness"],["Related resource","IT Support Request","resource.html?id=it-support-request"]]
    },
    "service-graphic-design.html": {
      eyebrow:"AsterIT SERVICES", type:"Graphic Design & Branding", status:"Request Quote", title:"Graphic Design & Branding",
      summary:"Create consistent visual identity and useful brand materials for presentations, profiles, brochures and digital channels.",
      sections:[["Services included",["Visual identity","Brand materials","Business presentations","Company profiles","Brochures","Digital graphics"]],["Problems it solves",["Inconsistent visual presentation","Hard-to-understand company or service materials","Repeated one-off design work","Presentation and proposal quality gaps"]],["Who it is for","Organizations that need clear, consistent materials for customers, staff and public communication."] ,["How it is delivered","Content and brand review, concept direction, design, feedback and final files for agreed formats."]],
      action:"Request Quote", actionHref:"book-quote.html?service=Graphic%20Design%20%26%20Branding", related:[["Related resource","Digital Project Brief","resource.html?id=digital-project-brief"]]
    },

    "products.html": null,
    "product-klipsbuilder.html": {eyebrow:"DIGITAL PRODUCT",type:"Local app",status:"Available - 5 free creations",title:"KlipsBuilder",summary:"Create scripts, scenes and storyboard projects in a practical local workspace.",sections:[["What it aims to do",["Simplify video planning","Support repeatable content workflows","Help teams create marketing-ready material"]],["Free access","Every visitor can open KlipsBuilder and create up to five projects in this browser. Local sign-in is optional for account identification."]],action:"Open KlipsBuilder",actionHref:"klipsbuilder.html",related:[["Related resource","AI Prompt Library","ai-prompt-library.html"],["Training","Prompt Engineering","training-prompt-engineering.html"]]},
    "product-aster-crm.html": {eyebrow:"DIGITAL PRODUCT",type:"CRM MVP",status:"Phase 1 foundation available locally",title:"Aster CRM",summary:"Manage customers, contacts, leads, tasks and sales reporting in a database-backed CRM foundation.",image:"crm-phone-preview.png",sections:[["Implemented phase 1",["Organization and user registration","Secure login and sessions","Customer and contact records","Lead management and conversion","Sales pipeline status updates","Task and calendar-style records","Database-driven dashboard","CSV customer export","Organization isolation"]],["Current status","Aster CRM Phase 1 is implemented as a local Node.js and SQLite application. External AI, payment, public hosting, MFA and server-side production deployment remain separate work."]],action:"View Aster CRM",actionHref:"product-aster-crm.html",related:[["Related resource","Digital Project Brief","resource.html?id=digital-project-brief"],["Implementation plan","Aster CRM Phase 1","ASTER_CRM_PHASE1_PLAN.md"]]},
    "product-website-builder.html": {eyebrow:"DIGITAL PRODUCT",type:"Local MVP",status:"MVP available locally",title:"AsterIT AI Website Builder",summary:"Create professional websites with professional template designs, visual editing, media, bilingual content and local project publishing.",sections:[["Choose, customize and preview",["Five upgraded requested templates plus existing templates","Visual text and section editing","JPG, PNG and WebP image uploads","MP4, WebM and YouTube video support","Eight preset color themes and saved custom palettes","English and Amharic content fields","Desktop, tablet and mobile preview"]],["Project and publishing tools",["Create, open, rename, duplicate and delete projects","Permanent browser-local project storage","Local preview and standalone HTML download","Public server publishing and custom domains remain to be connected"]],["AI status","The local assistant creates reviewable draft suggestions and color guidance. External AI APIs are not connected until an approved server integration is configured."]],action:"Start Building",actionHref:"website-builder.html",related:[["Related resource","Website Launch Checklist","resource.html?id=website-launch-checklist"],["How it works","AsterIT Platform","portfolio-asterit-mvp.html"]]},
    "product-ai-business-plan.html": {eyebrow:"DIGITAL PRODUCT",type:"Concept",status:"Concept",title:"AI Business Plan Builder",summary:"Future concept for guided business-plan drafting.",sections:[["What it aims to do",["Structure planning questions","Support draft preparation","Clarify assumptions and goals"]],["Current status","This is a future concept and availability is not confirmed."]],action:"Register Interest",actionHref:"book-interest.html",related:[["Related resource","Digital Project Brief","resource.html?id=digital-project-brief"]]},
    "product-ai-company-profile.html": {eyebrow:"DIGITAL PRODUCT",type:"Concept",status:"Concept",title:"AI Company Profile Generator",summary:"Future concept for drafting structured company profiles.",sections:[["What it aims to do",["Organize company information","Support structured profile drafting","Prepare consistent content"]],["Current status","This is a future concept and availability is not confirmed."]],action:"Register Interest",actionHref:"book-interest.html",related:[["Related resource","Digital Project Brief","resource.html?id=digital-project-brief"]]},
    "product-ai-presentation.html": {eyebrow:"DIGITAL PRODUCT",type:"Future Service",status:"Future Service",title:"AI Presentation Builder",summary:"Potential future service for assisted presentation planning.",sections:[["What it aims to do",["Structure presentation goals","Support outline planning","Improve reusable presentation patterns"]],["Current status","This is a potential future service and availability is not confirmed."]],action:"Register Interest",actionHref:"book-interest.html",related:[["Related resource","AI Prompt Library","resource.html?id=ai-prompt-library"]]},
    "product-ai-content.html": {eyebrow:"DIGITAL PRODUCT",type:"Future Service",status:"Future Service",title:"AI Content Assistant",summary:"Potential future service for responsible content drafting.",sections:[["What it aims to do",["Support structured drafting","Maintain consistent tone","Keep human review in the process"]],["Current status","This is a potential future service and availability is not confirmed."]],action:"Register Interest",actionHref:"book-interest.html",related:[["Related resource","AI Prompt Library","resource.html?id=ai-prompt-library"]]},
    "product-ai-support.html": {eyebrow:"DIGITAL PRODUCT",type:"Coming Soon",status:"Coming Soon",title:"AI Support Assistant",summary:"Planned assistant for FAQs, service discovery and guided support.",sections:[["What it aims to do",["Answer common questions","Recommend resources","Guide users to the right contact"]],["Current status","This product is not represented as a fully available service."]],action:"Register Interest",actionHref:"book-interest.html",related:[["Related resource","AsterIT Service Overview","resource.html?id=asterit-service-overview"]]},
    "product-ai-learning.html": {eyebrow:"DIGITAL PRODUCT",type:"Coming Soon",status:"Coming Soon",title:"AI Learning Assistant",summary:"Planned assistant for explaining course content and answering student questions.",sections:[["What it aims to do",["Explain course concepts","Answer common student questions","Guide users to learning resources"]],["Current status","This product is not represented as a fully available service."]],action:"Register Interest",actionHref:"book-interest.html",related:[["Related resource","AsterIT Service Overview","resource.html?id=asterit-service-overview"]]},

    "portfolio-asterit-mvp.html": {eyebrow:"OUR WORK",type:"AsterPlatform",status:"Built and available locally",title:"AsterIT Platform",summary:"A complete bilingual operations platform for AsterIT services, training, resources, support and customer enquiries.",sections:[["Platform modules",["Public services and transparent pricing","Bilingual online training catalogue","Resource Center with guides, checklists and downloads","AI prompt library and local practice playground","KlipsBuilder storyboard workspace with local media uploads","Issue registration and handling app","Guided troubleshooting app","Digital product and portfolio pages"]],["Platform experience",["English and Amharic language switching","Responsive navigation and consistent page structure","Local project and issue persistence","Structured exports and accessible action flows","Clear status labels for prototypes and internally developed tools"]],["Implementation status","The static AsterPlatform is implemented across the local website, including public services, training and resources, customer forms, AI practice tools, issue management, guided troubleshooting and KlipsBuilder. External API connections and server-side account systems remain clearly marked and are not represented as connected services."]],action:"Open the platform",actionHref:"index.html",related:[["Support app","Issue Management","issue-app.html"],["Support app","Guided Troubleshooting","guided-it-support.html"],["Related tool","KlipsBuilder","klipsbuilder.html"]]},
    "portfolio-klipsbuilder-concept.html": {eyebrow:"OUR WORK",type:"Public local app",status:"Available - 5 free creations",title:"KlipsBuilder",summary:"A local video planning and storyboard workspace available to everyone.",sections:[["Project focus",["Video planning","Repeatable scene workflows","Image and video storyboard preview","Structured project and script export"]],["Free access","Every visitor can create up to five projects in the browser. Sign-in is optional and data remains local to the device."]],action:"Open KlipsBuilder",actionHref:"klipsbuilder.html",related:[["Related resource","AI Prompt Library","ai-prompt-library.html"],["Related page","Prompt Engineering","training-prompt-engineering.html"]]},
    "portfolio-crm-prototype.html": {eyebrow:"OUR WORK",type:"CRM Foundation",status:"Phase 1 foundation available locally",title:"Aster CRM",summary:"A database-backed CRM foundation for customers, leads, contacts, tasks and reporting.",image:"crm-phone-preview.png",sections:[["Phase 1 implementation",["Server-side organization and user accounts","SQLite database storage","Secure login and session handling","Customer and contact CRUD","Lead management and conversion","Sales pipeline status updates","Task management","Database-driven dashboard and CSV export"]],["Current status","The Phase 1 foundation is implemented and tested locally. Advanced marketing, support, external AI, payments, public hosting and downloadable distribution remain separate phases."]],action:"View Aster CRM",actionHref:"product-aster-crm.html",related:[["Related product","Aster CRM","product-aster-crm.html"],["Implementation plan","Phase 1 plan","ASTER_CRM_PHASE1_PLAN.md"]]},

    "privacy.html": {eyebrow:"LEGAL",type:"Privacy",status:"Information",title:"Privacy notice",summary:"How AsterIT handles information submitted through this website.",sections:[["Privacy statement",["Contact information is used only to respond to requests, prepare quotations and manage service or training enquiries.","Information is handled carefully and is not published on the website."]]],action:"Contact AsterIT",actionHref:"book.html",related:[["Related page","Terms","terms.html"]]},
    "terms.html": {eyebrow:"LEGAL",type:"Terms",status:"Information",title:"Terms",summary:"Important conditions for this website and our services.",sections:[["Terms statement",["Scope drafts are not binding quotations or contracts.","Services begin only after written scope, pricing and approval.","Product roadmap items are labelled by status and are not promised as available functionality."]]],action:"Contact AsterIT",actionHref:"book.html",related:[["Related page","Privacy","privacy.html"]]}
  };

  const courseContent={
    "training-microsoft-365.html":{"audience":"Individuals and teams that use Microsoft 365.","prerequisite":"A Microsoft 365 account and basic computer use.","level":"Beginner","duration":"1 day or 3 x 90-minute sessions","modules":["Email and Outlook","Teams chat and meetings","OneDrive file sharing","SharePoint basics","Secure collaboration"],"learning":["Organize email and calendar","Collaborate in Teams","Share files safely","Apply Microsoft 365 working habits"],"exercises":["Create a Team and channel","Share and organize a document","Run a structured meeting"]},
    "training-teams.html":{"audience":"Employees and team leads using Microsoft Teams.","prerequisite":"Microsoft Teams access and basic chat use.","level":"Beginner","duration":"Half day or 2 x 90-minute sessions","modules":["Chat and channels","Meetings","File collaboration","Teams conventions"],"learning":["Set up clear channels","Run effective meetings","Collaborate on files","Apply team communication practices"],"exercises":["Organize a channel","Schedule a meeting","Share and review a file"]},
    "training-outlook.html":{"audience":"Professionals who manage email and calendar work.","prerequisite":"A Microsoft 365 account and basic email use.","level":"Beginner","duration":"Half day or 2 x 90-minute sessions","modules":["Inbox organization","Calendar management","Contacts","Professional communication"],"learning":["Process email consistently","Manage meeting schedules","Use categories and folders","Write clear messages"],"exercises":["Build an inbox workflow","Schedule a conflict-free meeting","Create a contact list"]},
    "training-intune.html":{"audience":"IT staff responsible for managed devices.","prerequisite":"Microsoft 365 identity knowledge and basic IT administration.","level":"Intermediate","duration":"1 day or 4 x 90-minute sessions","modules":["Enrollment","Compliance and configuration policies","Applications","Endpoint security basics"],"learning":["Enroll devices","Configure policies","Manage applications","Review endpoint security"],"exercises":["Enroll a test device","Create a configuration policy","Review a compliance report"]},
    "training-ai-fundamentals.html":{"audience":"Team members evaluating safe and practical AI use.","prerequisite":"No technical AI experience required.","level":"Beginner","duration":"Half day or 3 x 75-minute sessions","modules":["AI concepts","Responsible use","Business opportunities","Human review"],"learning":["Explain common AI concepts","Identify useful use cases","Apply responsible-use rules","Review AI results"],"exercises":["Evaluate an AI use case","Check an AI output","Prepare a low-risk pilot"]},
    "training-copilot.html":{"audience":"Microsoft 365 users who want repeatable Copilot workflows.","prerequisite":"Microsoft 365 and basic workplace application use.","level":"Beginner","duration":"1 day or 3 x 90-minute sessions","modules":["Prompt patterns","Writing and summarizing","Analysis and review","Responsible use"],"learning":["Write clear Copilot prompts","Summarize information","Improve drafting workflows","Verify important outputs"],"exercises":["Summarize a document","Draft a structured response","Review a Copilot result"]},
    "training-prompt-engineering.html":{"audience":"Professionals who use AI for drafting, analysis and research.","prerequisite":"Basic AI experience and a web-based AI tool.","level":"Intermediate","duration":"1 day or 4 x 75-minute sessions","modules":["Prompt structure","Context and constraints","Research prompts","Quality and review"],"learning":["Structure prompts clearly","Control format and context","Improve output quality","Protect information"],"exercises":["Build a structured prompt","Refine a weak prompt","Test a prompt in the AI Playground"]},
    "training-it-support.html":{"audience":"Aspiring support staff and internal IT teams.","prerequisite":"Basic computer and networking familiarity.","level":"Beginner","duration":"1 day or 4 x 90-minute sessions","modules":["Ticket handling","Troubleshooting methods","Customer communication","Escalation and documentation"],"learning":["Capture support evidence","Follow troubleshooting steps","Communicate clearly","Escalate unresolved issues"],"exercises":["Create a support ticket","Diagnose a simulated issue","Document a resolution"]},
    "training-cybersecurity.html":{"audience":"Individuals and teams responsible for everyday account security.","prerequisite":"No prior cybersecurity experience required.","level":"Beginner","duration":"Half day or 2 x 90-minute sessions","modules":["Passwords and MFA","Phishing awareness","Remote work safety","Device and data protection"],"learning":["Use stronger authentication","Recognize suspicious messages","Protect devices","Report incidents"],"exercises":["Review account security","Inspect a suspicious message","Create an incident response checklist"]},
    "training-digital-productivity.html":{"audience":"Professionals and teams improving everyday digital workflows.","prerequisite":"Basic use of a computer and common office tools.","level":"Beginner","duration":"Half day or 3 x 75-minute sessions","modules":["File organization","Collaboration","Email and calendar","Meeting and task routines"],"learning":["Organize digital files","Improve collaboration","Manage recurring work","Use consistent meeting routines"],"exercises":["Clean up a shared folder","Plan a meeting workflow","Create a weekly task routine"]}
  };
  if(courseContent[page]){
    const course=courseContent[page];
    details[page].sections.push(
      ["Audience",course.audience],
      ["Prerequisites",course.prerequisite],
      ["Course level",course.level],
      ["Course duration",course.duration],
      ["Modules",course.modules],
      ["Learning objectives",course.learning],
      ["Practical exercises",course.exercises]
    );
    details[page].actionHref="book-course.html?course="+encodeURIComponent(details[page].title);
  }
  const data = details[page];
  if (!data) return;

  const logo = '<span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>aster<span class="brand-light">IT</span></span>';
  const nav = '<nav class="primary-nav" id="primary-nav" aria-label="Main navigation"><a href="services.html">Services</a><a href="training.html">Online IT Courses</a><a href="resources.html">Resource Center</a><a href="portfolio.html">Our Work</a><a href="about.html">About</a><a href="book.html">Book Consultation</a></nav>';

  const sectionsHtml = data.sections.map((section) => {
    const title = section[0];
    const content = section[1];
    if (Array.isArray(content)) {
      return '<h2>'+title+'</h2><ul class="list">'+content.map(item=>'<li>'+item+'</li>').join("")+'</ul>';
    }
    return '<h2>'+title+'</h2><p>'+content+'</p>';
  }).join("");

  const relatedHtml = data.related.map((item) => '<article class="detail-related-card"><span>'+item[0]+'</span><h3>'+item[1]+'</h3><a class="text-link" href="'+item[2]+'">Open <span aria-hidden="true">↗</span></a></article>').join("");

  document.body.innerHTML =
    '<header class="site-header"><div class="container header-inner"><a class="brand" href="index.html">'+logo+'</a>'+
    '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span class="sr-only">Open menu</span><span></span><span></span></button>'+
    nav+'<div class="header-actions"><button class="language-toggle" type="button" aria-label="Switch language"><span class="language-current">AM</span><span class="language-divider">/</span><span>SV</span><span class="language-divider">/</span><span>EN</span></button><a class="button button-small button-dark header-cta" href="book.html">Let’s talk <span>↗</span></a></div></div></header>'+
    '<main><section class="hero section-dark"><div class="container hero-layout detail-hero-layout" style="min-height:430px"><div class="hero-copy"><p class="eyebrow eyebrow-light"><span class="eyebrow-dot"></span> '+data.eyebrow+'</p><h1>'+data.title+'</h1><p class="hero-description">'+data.summary+'</p><div class="hero-actions"><a class="button button-primary" href="'+data.actionHref+'">'+data.action+' <span>↗</span></a>'+ (data.practiceHref ? '<a class="text-link text-link-light" href="'+data.practiceHref+'">Practice with AI Playground <span>↗</span></a>' : '') + (data.supportHref ? '<a class="text-link text-link-light" href="'+data.supportHref+'">'+data.supportLabel+' <span>↗</span></a>' : '') +'<a class="text-link text-link-light" href="index.html">Back to home <span>↑</span></a></div></div>'+ (data.image ? '<div class="detail-hero-art"><img src="'+data.image+'" alt="'+data.title+' preview"></div>' : '') +'</div></section>'+
    '<section class="detail-section section-pad"><div class="container detail-layout"><article class="detail-main">'+sectionsHtml+'</article><aside class="detail-aside"><p class="eyebrow"><span class="eyebrow-dot"></span> '+data.type+'</p><h2>'+data.status+'</h2><p>'+data.summary+'</p><a class="button button-dark" href="'+data.actionHref+'">'+data.action+' <span>↗</span></a>'+ (data.download ? '<a class="button detail-download" href="'+data.download+'" download>Download course document <span>↓</span></a>' : '') + (data.practiceHref ? '<a class="button detail-download" href="'+data.practiceHref+'">Practice with AI Playground <span>↗</span></a>' : '') + (data.supportHref ? '<a class="button detail-download" href="'+data.supportHref+'">'+data.supportLabel+' <span>↗</span></a>' : '') +'</aside></div></section>'+
    (relatedHtml ? '<section class="section-pad section-soft"><div class="container"><div class="section-heading"><div><p class="eyebrow"><span class="eyebrow-dot"></span> <span data-en>RELATED</span><span data-am>ተዛማጅ</span></p><h2>Continue with the next step.</h2></div></div><div class="detail-related-grid">'+relatedHtml+'</div></div></section>' : '')+
    '</main>'+
    '<footer class="site-footer"><div class="container footer-main"><div class="footer-brand"><a class="brand brand-footer" href="index.html">'+logo+'</a><p>Thoughtful technology.<br />Real progress.</p></div><div class="footer-nav"><div><p class="footer-label">EXPLORE</p><a href="services.html">Services</a><a href="training.html">Training</a><a href="portfolio.html">Our Work</a><a href="resources.html">Resource Center</a><a href="about.html">About</a></div><div><p class="footer-label">CONTACT</p><a href="mailto:aster.demeke@outlook.com">aster.demeke@outlook.com</a><a href="tel:+49739068487">+49 739 068 487</a><a href="https://wa.me/49739068487" target="_blank" rel="noopener noreferrer">WhatsApp</a></div></div></div><div class="container footer-bottom"><span>© <span id="year"></span> AsterIT</span><span>Thoughtful technology. Real progress.</span></div></footer>'+
    '<script src="language.js?v=47" defer></script>';

  document.querySelector("#year").textContent = new Date().getFullYear();
  const menu=document.querySelector(".menu-toggle"),navMenu=document.querySelector(".primary-nav");
  menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));navMenu.classList.toggle("is-open",!open)});

  const detailTranslations = {
    "ONLINE TRAINING":"የኦንላይን ስልጠና",
    "AsterIT SERVICES":"የAsterIT አገልግሎቶች",
    "DIGITAL PRODUCT":"ዲጂታል ምርት",
    "OUR WORK":"ስራዎቻችን",
    "AsterPlatform":"AsterPlatform",
    "AsterIT Platform":"የAsterIT ፕላትፎርም",
    "Built and available locally":"በአካባቢ ተገንብቶ ይገኛል",
    "Platform modules":"የፕላትፎርም ክፍሎች",
    "Public services and transparent pricing":"የህዝብ አገልግሎቶችና ግልጽ ዋጋ",
    "Bilingual online training catalogue":"የሁለት ቋንቋ የኦንላይን ስልጠና ማውጫ",
    "Resource Center with guides, checklists and downloads":"መመሪያዎች፣ የማረጋገጫ ዝርዝሮችና ውርዶች ያሉበት የግብዓት ማዕከል",
    "AI prompt library and local practice playground":"የAI ፕሮምፕት ቤተ-መጽሐፍትና የአካባቢ ልምምድ ስፍራ",
    "KlipsBuilder storyboard workspace with local media uploads":"በአካባቢ ሚዲያ የሚሰቀልበት የKlipsBuilder ስታሪቦርድ ስራ ቦታ",
    "Customer enquiry and registration forms":"የደንበኛ ጥያቄና ምዝገባ ቅጾች",
    "Digital product and portfolio pages":"ዲጂታል ምርትና የፖርትፎሊዮ ገጾች",
    "Platform experience":"የፕላትፎርም ተሞክሮ",
    "English and Amharic language switching":"የእንግሊዝኛና የአማርኛ ቋንቋ መቀያየር",
    "Responsive navigation and consistent page structure":"ተስማሚ አሰሳና ወጥ የገጽ መዋቅር",
    "Local project and account persistence":"የአካባቢ ፕሮጀክትና መለያ ማስቀመጥ",
    "Structured exports and accessible action flows":"የተዋቀሩ ውርዶችና ተደራሽ የእርምጃ ፍሰቶች",
    "Clear status labels for prototypes and internally developed tools":"ለፕሮቶታይፖችና በውስጥ የተሰሩ መሳሪያዎች ግልጽ የሁኔታ መለያዎች",
    "Implementation status":"የተግባር ሁኔታ",
    "The static AsterPlatform is implemented across the local website, including the public site, training and resource areas, customer forms, AI practice tools and KlipsBuilder. External API connections and server-side account systems remain clearly marked and are not represented as connected services.":"የስታቲክ AsterPlatform በአካባቢ ድር ጣቢያው ላይ ተገንብቷል፤ ይህም የህዝብ ጣቢያ፣ ስልጠናና ሀብት ክፍሎችን፣ የደንበኛ ቅጾችን፣ የAI ልምምድ መሳሪያዎችን እና KlipsBuilderን ያካትታል። ውጫዊ API ግንኙነቶችና የአገልጋይ መለያ ስርዓቶች ግልጽ ተለይተው አሉ፤ እንደተገናኙ አይወከሉም።",
    "Open the platform":"ፕላትፎርሙን ይክፈቱ",
    "LEGAL":"ህጋዊ",
    "Back to home":"ወደ መነሻ ይመለሱ",
    "Who it is for":"ለማን የሚሆን",
    "RELATED":"ተዛማጅ",
    "Continue with the next step.":"ቀጣዩን እርምጃ ይቀጥሉ።",
    "A complete bilingual business platform for AsterIT services, training, resources, digital products and customer enquiries.":"ለAsterIT አገልግሎቶች፣ ስልጠናዎች፣ ሀብቶች፣ ዲጂታል ምርቶችና የደንበኛ ጥያቄዎች የተዋቀረ ባለሁለት ቋንቋ የንግድ ፕላትፎርም።",
    "A complete bilingual operations platform for AsterIT services, training, resources, support and customer enquiries.":"ለAsterIT አገልግሎቶች፣ ስልጠናዎች፣ ሀብቶች፣ ድጋፍና የደንበኛ ጥያቄዎች የተዋቀረ ባለሁለት ቋንቋ የስራ ፕላትፎርም።",
    "Issue registration and handling app":"የጉዳይ ምዝገባና አስተዳደር መተግበሪያ",
    "Guided troubleshooting app":"የተመራ መፍትሔ መሳሪያ",
    "Local project and issue persistence":"የአካባቢ ፕሮጀክትና የጉዳይ መረጃ ማስቀመጥ",
    "The static AsterPlatform is implemented across the local website, including public services, training and resources, customer forms, AI practice tools, issue management, guided troubleshooting and KlipsBuilder. External API connections and server-side account systems remain clearly marked and are not represented as connected services.":"የስታቲክ AsterPlatform በአካባቢ ድር ጣቢያው ላይ ተገንብቷል፤ ይህም የህዝብ አገልግሎቶችን፣ ስልጠናና ሀብቶችን፣ የደንበኛ ቅጾችን፣ የAI ልምምድ መሳሪያዎችን፣ የጉዳይ አስተዳደርን፣ የተመራ መፍትሔን እና KlipsBuilderን ያካትታል። ውጫዊ API ግንኙነቶችና የአገልጋይ መለያ ስርዓቶች ግልጽ ተለይተው አሉ፤ እንደተገናኙ አይወከሉም።",
    "Issue Management":"ጉዳይ አስተዳደር",
    "Guided Troubleshooting":"የተመራ መፍትሔ",
    "Support app":"የድጋፍ መተግበሪያ",
    "Related tool":"ተዛማጅ መሳሪያ",
    "Continue with the next step.":"ቀጣዩን እርምጃ ይቀጥሉ።",
    "Download course document":"የኮርስ ሰነድ ያውርዱ",
    "Download course document ↓":"የኮርስ ሰነድ ያውርዱ ↓",
    "Open":"ይክፈቱ",
    "Register for this course":"ለዚህ ኮርስ ይመዝገቡ",
    "Request Quote":"የዋጋ ጥያቄ",
    "Register Interest":"የምዝገባ ፍላጎት",
    "Discuss a project":"ስለ ፕሮጀክት ይወያዩ",
    "Related resource":"ተዛማጅ ሀብት",
    "Related page":"ተዛማጅ ገጽ",
    "What you will learn":"ምን እንደሚማሩ",
    "Practical review":"ተግባራዊ ግምገማ"
  };
  const originalDetailNodes=new Map();
  const originalDetailElements=new Map();
  function translateDetail() {
    const amharic = document.documentElement.lang === "am";
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
    const nodes=[];
    while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node=>{
      if(!originalDetailNodes.has(node)) originalDetailNodes.set(node,node.nodeValue);
    });
    document.querySelectorAll("h1,h2,h3,h4,p,a,button,span,label,li").forEach(el=>{
      if(el.children.length) return;
      if(!originalDetailElements.has(el)) originalDetailElements.set(el,el.textContent);
    });
    if(!amharic){
      originalDetailNodes.forEach((original,node)=>{node.nodeValue=original});
      originalDetailElements.forEach((original,el)=>{el.textContent=original});
      return;
    }
    nodes.forEach(node=>{
      const text=node.nodeValue.trim();
      if(detailTranslations[text]) node.nodeValue=node.nodeValue.replace(text,detailTranslations[text]);
    });
    document.querySelectorAll("h1,h2,h3,h4,p,a,button,span,label,li").forEach(el=>{
      if(el.children.length) return;
      const text=el.textContent.trim();
      if(detailTranslations[text]) el.textContent=detailTranslations[text];
    });
  }
  setTimeout(translateDetail,500);
  document.querySelectorAll(".language-toggle").forEach(button=>{
    button.addEventListener("click",()=>setTimeout(translateDetail,500));
  });
})();
