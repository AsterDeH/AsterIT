(function () {
  const storageKey = "asterit-website-builder-projects";
  let projects = loadProjects();
  let activeProject = null;
  let activePageId = null;
  let selectedSectionId = null;
  let editLanguage = "en";
  let history = [];
  let historyIndex = -1;
  let galleryDevice = "desktop";

  const templates = [
    { id:"business-five", name:"Business & Corporate", nameAm:"ንግድና ኮርፖሬት", category:"business", label:"Professional business & corporate", labelAm:"ባለሙያ ንግድና ኮርፖሬት", layout:"split", palette:["#173c38","#78ddc4","#f4f7f5","#10251f"], font:"Manrope", heroTitle:"Clarity for growing organizations", heroTitleAm:"ለእድገት ያላቸው ድርጅቶች ግልጽ አቀራረብ", heroText:"Present services, expertise and practical next steps with confidence.", heroTextAm:"አገልግሎቶችን፣ እውቀትን እና ተግባራዊ ቀጣይ እርምጃዎችን በእምነት ያቅርቡ።", industry:"Business", industryAm:"ንግድ" },
    { id:"restaurant-five", name:"Restaurant & Cafe", nameAm:"ምግብ ቤትና ካፌ", category:"hospitality", label:"Restaurant & cafe", labelAm:"ምግብ ቤትና ካፌ", layout:"menu", palette:["#4b2618","#d68f6a","#fff4df","#2d2019"], font:"Georgia", heroTitle:"A place to gather", heroTitleAm:"የተገናኙበት ቦታ", heroText:"Share your menu, atmosphere and reservations in a warm visual style.", heroTextAm:"ምናሌዎን፣ የሚሰጡትን ድምቀት እና ቦታ መያዣዎን በሞቅ የሆነ ምስላዊ ዘይቤ ያስቀምጡ።", industry:"Restaurant", industryAm:"ምግብ ቤት" },
    { id:"education-five", name:"Education & Training", nameAm:"ትምህርትና ስልጠና", category:"education", label:"Courses & training", labelAm:"ኮርሶችና ስልጠና", layout:"learning", palette:["#315c86","#78b8c8","#edf7f8","#1b4054"], font:"Manrope", heroTitle:"Learning made practical", heroTitleAm:"ትምህርት ተግባራዊ ሆኗል", heroText:"Show courses, modules and the learning experience clearly.", heroTextAm:"ኮርሶችን፣ ሞጁሎችን እና የመማር ተሞክሮን በግልጽ ያሳዩ።", industry:"Education", industryAm:"ትምህርት" },
    { id:"portfolio-five", name:"Portfolio & Creative", nameAm:"ፖርትፎሊዮና ፈጠራ", category:"portfolio", label:"Creative portfolio", labelAm:"የፈጠራ ፖርትፎሊዮ", layout:"editorial", palette:["#101c2c","#d8b07a","#f6f1e8","#263247"], font:"Georgia", heroTitle:"Creative work, clearly presented", heroTitleAm:"የፈጠራ ሥራ በግልጽ ቀርቧል", heroText:"Build a focused portfolio around projects, process and expertise.", heroTextAm:"በፕሮጀክቶች፣ ሂደት እና እውቀት ላይ የተኮረ ፖርትፎሊዮ ይገንቡ።", industry:"Creative Portfolio", industryAm:"ፈጠራ ፖርትፎሊዮ" },
    { id:"shop-five", name:"Online Shop & Product Catalogue", nameAm:"የኦንላይን መደብርና የምርት ካታሎግ", category:"retail", label:"Online shop & catalogue", labelAm:"የኦንላይን መደብርና ካታሎግ", layout:"store", palette:["#304a37","#7e9f78","#ece7df","#173c38"], font:"Manrope", heroTitle:"Discover useful products", heroTitleAm:"ተግባራዊ ምርቶችን ያግኙ", heroText:"Present products and collect customer enquiries in a clean catalogue.", heroTextAm:"ምርቶችን ያቅርቡ እና የደንበኛ ጥያቄዎችን በጥሩ ካታሎግ ይሰብስቡ።", industry:"Online Shop", industryAm:"የኦንላይን መደብር" },
    { id:"corporate", name:"Business Corporate", nameAm:"ንግድ ኮርፖሬት", category:"business", label:"Corporate & organizations", labelAm:"ኮርፖሬትና ድርጅቶች", layout:"split", palette:["#173c38","#78ddc4","#f4f7f5","#10251f"], font:"Manrope", heroTitle:"A clearer way forward", heroTitleAm:"ግልጽ የሆነ ወደፊት መንገድ", heroText:"Practical solutions designed around real business needs.", heroTextAm:"በእውነተኛ የንግድ ፍላጎቶች ላይ የተመሰረቱ ተግባራዊ መፍትሄዎች።", industry:"Business", industryAm:"ንግድ" },
    { id:"portfolio", name:"Personal Portfolio", nameAm:"የግል ፖርትፎሊዮ", category:"portfolio", label:"Personal portfolio", labelAm:"የግል ፖርትፎሊዮ", layout:"editorial", palette:["#101c2c","#d8b07a","#f6f1e8","#263247"], font:"Georgia", heroTitle:"Work shaped with purpose", heroTitleAm:"በዓላማ የተሰራ ሥራ", heroText:"A considered portfolio for ideas, projects and experience.", heroTextAm:"ለሀሳቦች፣ ፕሮጀክቶች እና ልምዶች የተነደፈ ፖርትፎሊዮ።", industry:"Portfolio", industryAm:"ፖርትፎሊዮ" },
    { id:"restaurant", name:"Restaurant & Cafe", nameAm:"ምግብ ቤትና ካፌ", category:"hospitality", label:"Restaurant & cafe", labelAm:"ምግብ ቤትና ካፌ", layout:"menu", palette:["#4b2618","#d68f6a","#fff4df","#2d2019"], font:"Georgia", heroTitle:"Good food. Warm moments.", heroTitleAm:"ጥሩ ምግብ። ሞቅ ያሉ ቅጽበቶች።", heroText:"Seasonal dishes and welcoming hospitality, served with care.", heroTextAm:"ወቅታዊ ምግቦችና በእንክብካቤ የቀረበ ተቀባይነት።", industry:"Restaurant", industryAm:"ምግብ ቤት" },
    { id:"fashion", name:"Fashion & Clothing", nameAm:"ፋሽንና ልብስ", category:"retail", label:"Fashion & clothing", labelAm:"ፋሽንና ልብስ", layout:"fashion", palette:["#171717","#c5a86d","#f2eee7","#4a4a4a"], font:"Manrope", heroTitle:"Style made personal", heroTitleAm:"ለእርስዎ የተሰራ ዘይቤ", heroText:"A considered collection for the way you live and move.", heroTextAm:"እንዴት ለሚኖሩና ለሚንቀሳቀሱበት አካሄድ የተነደፈ ስብስብ።", industry:"Fashion", industryAm:"ፋሽን" },
    { id:"education", name:"Education & Training", nameAm:"ትምህርትና ስልጠና", category:"education", label:"Schools & training", labelAm:"ትምህርትና ስልጠና", layout:"learning", palette:["#315c86","#78b8c8","#edf7f8","#1b4054"], font:"Manrope", heroTitle:"Learning that moves forward", heroTitleAm:"ወደፊት የሚሄድ ትምህርት", heroText:"Practical courses, clear guidance and real progress.", heroTextAm:"ተግባራዊ ኮርሶች፣ ግልጽ መመሪያ እና እውነተኛ እድገት።", industry:"Education", industryAm:"ትምህርት" },
    { id:"technology", name:"Technology & IT", nameAm:"ቴክኖሎጂና IT", category:"technology", label:"Technology & IT", labelAm:"ቴክኖሎጂና IT", layout:"tech", palette:["#101c2c","#78ddc4","#edf6f3","#173c38"], font:"Manrope", heroTitle:"Technology that works", heroTitleAm:"የሚሰራ ቴክኖሎጂ", heroText:"Secure, practical digital solutions for modern organizations.", heroTextAm:"ለዘመናዊ ድርጅቶች ደህንነቱ የተጠበቀና ተግባራዊ ዲጂታል መፍትሄዎች።", industry:"Technology", industryAm:"ቴክኖሎጂ" },
    { id:"health", name:"Healthcare & Wellness", nameAm:"ጤናና ስነ-አዕምሮ ደኅንነት", category:"health", label:"Health & wellness", labelAm:"ጤናና ደኅንነት", layout:"wellness", palette:["#315c50","#a7c8b6","#edf7f1","#173c38"], font:"Georgia", heroTitle:"Care that feels human", heroTitleAm:"ሰው የሚሰማው እንክብካቤ", heroText:"Thoughtful support for healthier routines and better wellbeing.", heroTextAm:"ለጤናማ ዕለታዊ ሂደቶች እና ለተሻለ ደኅንነት የተነደፈ ድጋፍ።", industry:"Healthcare", industryAm:"ጤና" },
    { id:"construction", name:"Construction & Real Estate", nameAm:"ግንባታና ሪል እስቴት", category:"realestate", label:"Construction & real estate", labelAm:"ግንባታና ሪል እስቴት", layout:"bold", palette:["#2b4c3f","#df9b56","#f5efe7","#273a33"], font:"Manrope", heroTitle:"Build with confidence", heroTitleAm:"በእምነት ይገንቡ", heroText:"Reliable planning, strong delivery and quality that lasts.", heroTextAm:"አስተማማኝ እቅድ፣ ጠንካራ አተገባበር እና ዘላቂ ጥራት።", industry:"Construction", industryAm:"ግንባታ" },
    { id:"nonprofit", name:"Nonprofit & Community", nameAm:"መንግስታዊ ያልሆነና ማህበረሰብ", category:"community", label:"Nonprofit & community", labelAm:"መንግስታዊ ያልሆነ እና ማህበረሰብ", layout:"community", palette:["#39705f","#f1d96a","#f4f1dc","#1e4a40"], font:"Georgia", heroTitle:"Together, we create change", heroTitleAm:"አብረን ለውጥ እንፍጠር", heroText:"A community-led mission with a clear way to participate.", heroTextAm:"በማህበረሰብ የሚመራ ተልዕኮ እና ግልጽ የተሳትፎ መንገድ።", industry:"Nonprofit", industryAm:"መንግስታዊ ያልሆነ" },
    { id:"store", name:"Online Store", nameAm:"የኦንላይን መደብር", category:"retail", label:"Product catalog", labelAm:"የምርት ካታሎግ", layout:"store", palette:["#304a37","#7e9f78","#ece7df","#173c38"], font:"Manrope", heroTitle:"Useful products, thoughtfully chosen", heroTitleAm:"በትኩረት የተመረጡ ተግባራዊ ምርቶች", heroText:"Browse the collection and send a request for the items you need.", heroTextAm:"ስብስቡን ይመልከቱ እና የሚያስፈልጎትን ምርት ጥያቄ ይላኩ።", industry:"Online Store", industryAm:"ኦንላይን መደብር" }
  ];

  function loadProjects() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function saveProjects() {
    localStorage.setItem(storageKey, JSON.stringify(projects));
  }

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, (character) => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    })[character]);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function uid(prefix) {
    return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  }

  function isAmharic() {
    return localStorage.getItem("asterit-language") === "am";
  }

  function text(en, am) {
    return isAmharic() ? am : en;
  }

  function applyAmharicUi() {
    if(!isAmharic())return;
    const dictionary={
      "ASTERIT AI WEBSITE BUILDER":"ASTERIT AI የድር ጣቢያ ገንቢ",
      "Create a professional website":"የባለሙያ ድር ጣቢያ ይፍጠሩ",
      "without code.":"ያለ ኮድ ጽሁፍ።",
      "Choose a real template, customize it visually and prepare a website that can be reviewed, downloaded or published locally.":"እውነተኛ ቴምፕሌት ይምረጡ፣ በእይታ ያስተካክሉ እና ሊገመገም፣ ሊወርድ ወይም በአካባቢ ሊታተም የሚችል ድር ጣቢያ ያዘጋጁ።",
      "Explore templates":"ቴምፕሌቶችን ይመልከቱ",
      "TEMPLATE GALLERY":"የቴምፕሌት ጋለሪ",
      "Choose a starting point":"መነሻ ቴምፕሌት ይምረጡ",
      "Industry":"ዘርፍ",
      "All templates":"ሁሉም ቴምፕሌቶች",
      "Business":"ንግድ",
      "Hospitality":"የምግብ ቤትና እንግዳ አቀባበል",
      "Education":"ትምህርት",
      "Technology":"ቴክኖሎጂ",
      "Health & Wellness":"ጤናና ደኅንነት",
      "Construction & Real Estate":"ግንባታና ሪል እስቴት",
      "Nonprofit":"መንግስታዊ ያልሆነ",
      "Fashion & Store":"ፋሽንና መደብር",
      "Desktop":"ዴስክቶፕ",
      "Tablet":"ታብሌት",
      "Mobile":"ሞባይል",
      "Live Preview":"የቀጥታ ቅድመ-እይታ",
      "Use This Template":"ይህን ቴምፕሌት ይጠቀሙ",
      "Templates":"ቴምፕሌቶች",
      "My Websites":"የእኔ ድር ጣቢያዎች",
      "AI Assistant":"የAI ረዳት",
      "Saved projects":"የተቀመጡ ፕሮጀክቶች",
      "Create website":"ድር ጣቢያ ይፍጠሩ",
      "Open":"ይክፈቱ",
      "Preview":"ቅድመ-እይታ",
      "Duplicate":"አባዛ",
      "Delete":"ሰርዝ",
      "Save":"አስቀምጥ",
      "Publish":"አትም",
      "Pages":"ገጾች",
      "Sections":"ክፍሎች",
      "Elements":"አካላት",
      "Images":"ምስሎች",
      "Media":"ሚዲያ",
      "Templates":"ቴምፕሌቶች",
      "Text":"ጽሁፍ",
      "Style":"ዘይቤ",
      "SEO":"SEO",
      "Add page":"ገጽ ጨምር",
      "Add hero":"ዋና ክፍል ጨምር",
      "Add cards":"ካርዶች ጨምር",
      "Add about":"ስለ እኛ ክፍል ጨምር",
      "Add products":"ምርቶች ጨምር",
      "Add cta":"የተግባር ጥሪ ጨምር",
      "Add contact":"እውቂያ ጨምር",
      "Add gallery":"ጋለሪ ጨምር",
      "Text block":"የጽሁፍ ክፍል",
      "Image block":"የምስል ክፍል",
      "Image gallery":"የምስል ጋለሪ",
      "Video block":"የቪዲዮ ክፍል",
      "Button":"አዝራር",
      "English title":"የእንግሊዝኛ ርዕስ",
      "English text":"የእንግሊዝኛ ጽሁፍ",
      "Amharic title":"የአማርኛ ርዕስ",
      "Amharic text":"የአማርኛ ጽሁፍ",
      "Button label":"የአዝራር ጽሁፍ",
      "Translate selected text locally with AI (when connected)":"የተመረጠውን ጽሁፍ ከAI ጋር በትርጉም ያዘጋጁ",
      "Primary color":"ዋና ቀለም",
      "Secondary color":"ሁለተኛ ቀለም",
      "Accent color":"አፅንዖት ቀለም",
      "Background":"ዳራ",
      "Text color":"የጽሁፍ ቀለም",
      "Button color":"የአዝራር ቀለም",
      "Palette name":"የቀለም ስም",
      "Save palette":"ቀለም ስብስብ አስቀምጥ",
      "Reset original":"ወደ መጀመሪያ ቀለም መልስ",
      "Typography":"ፊደል ዘይቤ",
      "Spacing":"ክፍተት",
      "Text alignment":"የጽሁፍ አሰላለፍ",
      "Button radius":"የአዝራር ጠርዝ",
      "Page title":"የገጽ ርዕስ",
      "Meta description":"የSEO መግለጫ",
      "SEO slug":"የSEO አድራሻ",
      "Image alt text":"የምስል አማራጭ ጽሁፍ",
      "Contact email":"የእውቂያ ኢሜይል",
      "Generate sitemap copy":"የSitemap መረጃ ያዘጋጁ",
      "Upload JPG, PNG or WebP":"JPG፣ PNG ወይም WebP ይስቀሉ",
      "Build image gallery":"የምስል ጋለሪ ይገንቡ",
      "Image fit":"የምስል መጠን",
      "Image position":"የምስል ቦታ",
      "Image width":"የምስል ስፋት",
      "Remove image":"ምስል አስወግድ",
      "Upload MP4 or WebM":"MP4 ወይም WebM ይስቀሉ",
      "YouTube URL":"YouTube አድራሻ",
      "Cover image":"የመሸፈኛ ምስል",
      "Video width":"የቪዲዮ ስፋት",
      "Use YouTube video":"YouTube ቪዲዮ ይጠቀሙ",
      "Remove video":"ቪዲዮ አስወግድ",
      "LOCAL PUBLISH SNAPSHOT":"የአካባቢ ህትመት ቅጽበታዊ እይታ",
      "Preview prepared":"ቅድመ-እይታ ተዘጋጅቷል",
      "Browser-local preview":"የአሳሽ አካባቢ ቅድመ-እይታ",
      "Open preview":"ቅድመ-እይታ ይክፈቱ",
      "Download standalone HTML":"HTML ፋይል ያውርዱ",
      "Saved locally":"በአካባቢ ተቀምጧል",
      "Saving...":"በማስቀመጥ ላይ..."
    };
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
    const nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(node=>{
      const text=node.nodeValue;
      const trimmed=text.trim();
      if(dictionary[trimmed]){
        node.nodeValue=text.replace(trimmed,dictionary[trimmed]);
      }
    });
    document.querySelectorAll("input[placeholder]").forEach(field=>{
      const ph=field.getAttribute("placeholder");
      if(dictionary[ph])field.setAttribute("placeholder",dictionary[ph]);
    });
  }

  function templateById(id) {
    return templates.find((template) => template.id === id) || templates[0];
  }

  function localized(section, field) {
    const content = section.content || {};
    return content[editLanguage]?.[field] || content.en?.[field] || "";
  }

  function sectionContent(title, textValue, items) {
    return {
      en:{title:title,text:textValue,items:items || []},
      am:{title:title,text:textValue,items:items || []}
    };
  }

  function makeSection(type, template) {
    const sectionId = uid(type);
    const amharic=isAmharic();
    if (type === "hero") {
      const title=amharic?(template.heroTitleAm||template.heroTitle):template.heroTitle;
      const textValue=amharic?(template.heroTextAm||template.heroText):template.heroText;
      return { id:sectionId,type:"hero",content:{en:{title:template.heroTitle,text:template.heroText,items:[]},am:{title:title,text:textValue,items:[]}},button:amharic?(template.name==="Online Store"?"ምርቶችን ይመልከቱ":"ተጨማሪ ይመልከቱ"):(template.name==="Online Store"?"View products":"Learn more"),image:"",video:null };
    }
    if (type === "cards") {
      return { id:sectionId,type:"cards",content:{en:{title:"What we offer",text:"Clear services and practical support for your needs.",items:["A clear first step","Reliable delivery","Practical follow-up"]},am:{title:"የምንሰጠው",text:"ግልጽ አገልግሎቶችና ተግባራዊ ድጋፍ።",items:["ግልጽ የመጀመሪያ እርምጃ","አስተማማኝ አተገባበር","ተግባራዊ ተከታታይ ድጋፍ"]}},button:"",image:"",video:null };
    }
    if (type === "about") {
      return { id:sectionId,type:"about",content:{en:{title:"About us",text:"We help people understand needs and make thoughtful progress.",items:["A practical approach","Clear communication","Support beyond launch"]},am:{title:"ስለ እኛ",text:"ፍላጎቶችን እንረዳና ምክንያታዊ እድገት እንያደርግ እንረዳለን።",items:["ተግባራዊ አቀራረብ","ግልጽ ግንኙነት","ከመጀመሪያ በኋላ ድጋፍ"]}},button:"",image:"",video:null };
    }
    if (type === "contact") {
      return { id:sectionId,type:"contact",content:{en:{title:"Start a conversation",text:"Tell us what you want to achieve and we will prepare a clear next step.",items:[]},am:{title:"ውይይት ይጀምሩ",text:"ምን ማሳካት እንደሚፈልጉ ይንገሩን፣ ግልጽ ቀጣይ እርምጃ እናዘጋጃለን።",items:[]}},button:amharic?"መልዕክት ይላኩ":"Send message",image:"",video:null };
    }
    if (type === "cta") {
      return { id:sectionId,type:"cta",content:{en:{title:"Ready for the next step?",text:"Take the first step and contact us today.",items:[]},am:{title:"ለቀጣዩ እርምጃ ዝግጁ ነዎት?",text:"የመጀመሪያውን እርምጃ ይውሰዱና ዛሬ ያግኙን።",items:[]}},button:amharic?"ያግኙን":"Contact us",image:"",video:null };
    }
    if (type === "products") {
      return { id:sectionId,type:"products",content:sectionContent("Featured products","Explore the collection and send a product enquiry.",["Essential item","Popular item","New arrival"]),button:"Request information",image:"",video:null };
    }
    if (type === "gallery") {
      return { id:sectionId,type:"gallery",content:sectionContent("Image gallery","A collection of selected images.",["Gallery image","Gallery image","Gallery image"]),button:"",image:"",video:null,gallery:[] };
    }
    return { id:sectionId,type:"cards",content:sectionContent("New section","Add useful content here.",["Item one","Item two","Item three"]),button:"",image:"",video:null };
  }

  function createProject(template) {
    const now = new Date().toISOString();
    const project = {
      id:uid("site"),
      name:(isAmharic()?template.nameAm||template.name:template.name) + (isAmharic()?" ድር ጣቢያ":" website"),
      templateId:template.id,
      language:"en",
      languages:{en:true,am:true},
      theme:{
        primary:template.palette[0],
        secondary:template.palette[1],
        accent:template.palette[1],
        background:template.palette[2],
        text:template.palette[3],
        button:template.palette[0],
        font:template.font,
        spacing:"comfortable",
        align:"left",
        buttonRadius:"6"
      },
      seo:{title:template.name,description:template.heroText,slug:template.id+"-website",altText:"Website preview"},
      contactEmail:"aster.demeke@outlook.com",
      published:false,
      createdAt:now,
      updatedAt:now,
      pages:[
        { id:uid("page"), title:isAmharic?"መነሻ":"Home", slug:"", sections:[makeSection("hero",template),makeSection(template.id==="store"||template.id==="shop-five"?"products":"cards",template),makeSection("about",template),makeSection("cta",template),makeSection("contact",template)] },
        { id:uid("page"), title:isAmharic?"ስለ እኛ":"About", slug:"about", sections:[makeSection("about",template),makeSection("cta",template)] },
        { id:uid("page"), title:(template.id==="store"||template.id==="shop-five")?(isAmharic?"ምርቶች":"Products"):(isAmharic?"አገልግሎቶች":"Services"), slug:(template.id==="store"||template.id==="shop-five")?"products":"services", sections:[makeSection((template.id==="store"||template.id==="shop-five")?"products":"cards",template),makeSection("contact",template)] },
        { id:uid("page"), title:isAmharic?"እውቂያ":"Contact", slug:"contact", sections:[makeSection("contact",template)] }
      ]
    };
    projects.unshift(project);
    saveProjects();
    openProject(project.id);
  }

  function openProject(projectId) {
    activeProject = projects.find((project) => project.id === projectId);
    if (!activeProject) return;
    const template=templateById(activeProject.templateId);
    activeProject.theme.primary=activeProject.theme.primary||template.palette[0];
    activeProject.theme.secondary=activeProject.theme.secondary||template.palette[1];
    activeProject.theme.accent=activeProject.theme.accent||template.palette[1];
    activeProject.theme.background=activeProject.theme.background||template.palette[2];
    activeProject.theme.text=activeProject.theme.text||template.palette[3];
    activeProject.theme.button=activeProject.theme.button||activeProject.theme.primary;
    activePageId = activeProject.pages[0]?.id || null;
    selectedSectionId = activeProject.pages[0]?.sections[0]?.id || null;
    history = [clone(activeProject)];
    historyIndex = 0;
    document.querySelector("#wb-project-name").value = activeProject.name;
    showView("editor");
    renderEditor();
  }

  function showView(view) {
    document.querySelectorAll(".wb-view").forEach((element) => element.hidden = true);
    document.querySelector("#wb-" + view + "-view").hidden = false;
    document.querySelectorAll("[data-wb-nav]").forEach((button) => button.classList.toggle("is-active", button.dataset.wbNav === view));
  }

  function currentPage() {
    return activeProject?.pages.find((page) => page.id === activePageId);
  }

  function currentSection() {
    return currentPage()?.sections.find((section) => section.id === selectedSectionId);
  }

  function pushHistory() {
    if (!activeProject) return;
    const snapshot = clone(activeProject);
    if (historyIndex < history.length - 1) history = history.slice(0, historyIndex + 1);
    history.push(snapshot);
    if (history.length > 40) history.shift();
    historyIndex = history.length - 1;
  }

  function restoreHistory(direction) {
    if (!activeProject) return;
    const nextIndex = historyIndex + direction;
    if (nextIndex < 0 || nextIndex >= history.length) return;
    historyIndex = nextIndex;
    activeProject = clone(history[historyIndex]);
    const projectIndex = projects.findIndex((project) => project.id === activeProject.id);
    if (projectIndex >= 0) projects[projectIndex] = clone(activeProject);
    saveProjects();
    renderEditor();
  }

  function markSaved() {
    if (!activeProject) return;
    activeProject.updatedAt = new Date().toISOString();
    const status = document.querySelector("#wb-save-status");
    if (status) status.textContent = "Saving...";
    const projectIndex = projects.findIndex((project) => project.id === activeProject.id);
    if (projectIndex >= 0) projects[projectIndex] = clone(activeProject);
    saveProjects();
    setTimeout(() => { if (status) status.textContent = "Saved locally"; }, 180);
  }

  function renderTemplateGrid() {
    const filter = document.querySelector("#wb-template-filter")?.value || "all";
    const grid = document.querySelector("#wb-template-grid");
    const filtered = templates.filter((template) => filter === "all" || template.category === filter);
    grid.innerHTML = filtered.map((template) => `
      <article class="wb-template-card">
        <div class="wb-template-preview ${galleryDevice === "mobile" ? "mobile" : ""}">
          ${templateMini(template)}
        </div>
        <div class="wb-template-meta">
          <div><h3>${escapeHtml(isAmharic()?template.nameAm||template.name:template.name)}</h3><p>${escapeHtml(isAmharic()?template.labelAm||template.label:template.label)}</p></div>
          <div class="wb-template-actions">
            <button type="button" class="wb-button" data-template-preview="${template.id}">Live Preview</button>
            <button type="button" class="wb-button wb-button-primary" data-template-use="${template.id}">Use This Template</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function templateMini(template) {
    const primary = template.palette[0];
    const accent = template.palette[1];
    return `
      <div class="wb-mini-site wb-template-layout-${template.layout}" style="color:${primary};background:${template.palette[2]}">
        <div class="wb-mini-nav" style="color:${primary}"><strong>${escapeHtml(isAmharic()?template.industryAm||template.industry:template.industry)}</strong><i></i></div>
        <div class="wb-mini-hero" style="background:linear-gradient(135deg,${template.palette[2]},${accent}33);color:${template.palette[3]}">
          <h3>${escapeHtml(isAmharic()?template.heroTitleAm||template.heroTitle:template.heroTitle)}</h3><p>${escapeHtml(isAmharic()?template.heroTextAm||template.heroText:template.heroText)}</p>
        </div>
        <div class="wb-mini-cards">${template.id==="store"?'<i></i><i></i><i></i>':'<i></i><i></i><i></i>'}</div>
      </div>
    `;
  }

  function renderProjects() {
    const list = document.querySelector("#wb-project-list");
    if (!projects.length) {
      list.innerHTML = '<div class="wb-template-card" style="grid-column:1/-1;padding:28px"><h3>No websites yet</h3><p>Create a website from one of the templates.</p><button type="button" class="wb-button wb-button-primary" data-wb-nav="gallery">Browse templates</button></div>';
      list.querySelector("[data-wb-nav]")?.addEventListener("click", () => showView("gallery"));
      return;
    }
    list.innerHTML = projects.map((project) => {
      const template = templateById(project.templateId);
      return `<article class="wb-project-card">
        <div class="wb-project-card-preview"><div style="background:linear-gradient(135deg,${template.palette[0]},${template.palette[1]})">${escapeHtml(project.name)}</div></div>
        <div class="wb-project-card-body">
          <h3>${escapeHtml(project.name)}</h3>
          <p>${project.published ? "Published snapshot available" : "Draft"} · ${template.name}</p>
          <div class="wb-project-card-actions">
            <button type="button" class="wb-button" data-project-open="${project.id}">Open</button>
            <button type="button" class="wb-button" data-project-preview="${project.id}">Preview</button>
            <button type="button" class="wb-button" data-project-duplicate="${project.id}">Duplicate</button>
            <button type="button" class="wb-button" data-project-delete="${project.id}">Delete</button>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  function renderEditor() {
    if (!activeProject) return;
    document.querySelector("#wb-project-name").value = activeProject.name;
    renderLeftPanel("pages");
    renderRightPanel("text");
    renderSiteFrame();
  }

  function renderLeftPanel(tab) {
    document.querySelectorAll("#wb-left-tabs button").forEach((button) => button.classList.toggle("is-active", button.dataset.wbLeftTab === tab));
    const content = document.querySelector("#wb-left-content");
    if (!activeProject) return;
    if (tab === "pages") {
      content.innerHTML = `<div class="wb-panel-list">${activeProject.pages.map((page,index)=>`<button type="button" class="wb-panel-item ${page.id===activePageId?"is-active":""}" data-page-id="${page.id}"><span>${escapeHtml(page.title)}</span><span>${index+1}</span></button>`).join("")}</div><button type="button" class="wb-button wb-button-primary" style="width:100%;margin-top:10px" id="wb-add-page">Add page</button>`;
      content.querySelectorAll("[data-page-id]").forEach((button)=>button.addEventListener("click",()=>{activePageId=button.dataset.pageId;selectedSectionId=currentPage()?.sections[0]?.id||null;renderEditor()}));
      content.querySelector("#wb-add-page").addEventListener("click", addPage);
    } else if (tab === "sections") {
      content.innerHTML = `<div class="wb-panel-list">${currentPage().sections.map((section,index)=>`<div class="wb-panel-item ${section.id===selectedSectionId?"is-active":""}" data-section-id="${section.id}"><span>${index+1}. ${section.type}</span><span style="display:flex;gap:2px"><button type="button" data-move-section="${section.id}" data-move-direction="-1" aria-label="Move section up" ${index===0?'disabled':''}>↑</button><button type="button" data-move-section="${section.id}" data-move-direction="1" aria-label="Move section down" ${index===currentPage().sections.length-1?'disabled':''}>↓</button><button type="button" data-remove-section="${section.id}" aria-label="Remove section">×</button></span></div>`).join("")}</div><div style="display:grid;gap:6px;margin-top:10px">${["hero","cards","about","products","cta","contact","gallery"].map(type=>`<button type="button" class="wb-button" data-add-section="${type}">Add ${type}</button>`).join("")}</div>`;
      content.querySelectorAll("[data-section-id]").forEach((button)=>button.addEventListener("click",(event)=>{if(event.target.closest("[data-remove-section]"))return;selectedSectionId=button.dataset.sectionId;renderEditor()}));
      content.querySelectorAll("[data-remove-section]").forEach((button)=>button.addEventListener("click",(event)=>{event.stopPropagation();pushHistory();currentPage().sections=currentPage().sections.filter(section=>section.id!==button.dataset.removeSection);selectedSectionId=currentPage().sections[0]?.id||null;markSaved();renderEditor()}));
      content.querySelectorAll("[data-move-section]").forEach((button)=>button.addEventListener("click",(event)=>{
        event.stopPropagation();
        const sectionId=button.dataset.moveSection;
        const direction=Number(button.dataset.moveDirection);
        const sections=currentPage().sections;
        const index=sections.findIndex(section=>section.id===sectionId);
        const target=index+direction;
        if(index<0||target<0||target>=sections.length)return;
        pushHistory();
        const [section]=sections.splice(index,1);
        sections.splice(target,0,section);
        selectedSectionId=sectionId;
        markSaved();
        renderEditor();
      }));
      content.querySelectorAll("[data-add-section]").forEach((button)=>button.addEventListener("click",()=>{pushHistory();const section=makeSection(button.dataset.addSection,templateById(activeProject.templateId));currentPage().sections.push(section);selectedSectionId=section.id;markSaved();renderEditor()}));
    } else if (tab === "elements") {
      content.innerHTML = `<div class="wb-panel-list"><button type="button" class="wb-panel-item" data-add-element="text"><span>Text block</span><span>+</span></button><button type="button" class="wb-panel-item" data-add-element="image"><span>Image block</span><span>+</span></button><button type="button" class="wb-panel-item" data-add-element="gallery"><span>Image gallery</span><span>+</span></button><button type="button" class="wb-panel-item" data-add-element="video"><span>Video block</span><span>+</span></button><button type="button" class="wb-panel-item" data-add-element="button"><span>Button</span><span>+</span></button></div>`;
      content.querySelectorAll("[data-add-element]").forEach((button)=>button.addEventListener("click",()=>{pushHistory();const element=button.dataset.addElement;const type=element==="image"?"about":element==="button"?"cta":element==="video"?"cards":element==="gallery"?"gallery":"cards";const section=makeSection(type,templateById(activeProject.templateId));currentPage().sections.push(section);selectedSectionId=section.id;markSaved();renderEditor()}));
    } else if (tab === "images") {
      content.innerHTML = `<label class="wb-control">Upload JPG, PNG or WebP<input type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" id="wb-image-upload"></label><label class="wb-control">Build image gallery<input type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" id="wb-gallery-upload" multiple></label><label class="wb-control">Image fit<select id="wb-image-fit"><option value="cover">Cover / crop</option><option value="contain">Fit inside</option><option value="fill">Stretch</option></select></label><label class="wb-control">Image position<select id="wb-image-position"><option value="center">Center</option><option value="top">Top</option><option value="bottom">Bottom</option><option value="left">Left</option><option value="right">Right</option></select></label><label class="wb-control">Image width<select id="wb-image-width"><option value="full">Full width</option><option value="wide">Wide</option><option value="medium">Medium</option><option value="small">Small</option></select></label><button type="button" class="wb-button" id="wb-image-remove">Remove image</button><p style="color:#66786f;font-size:10px">Small local images are saved in the website project.</p>`;
      content.querySelector("#wb-image-upload").addEventListener("change",(event)=>{
        const file=event.target.files?.[0];if(!file)return;
        if(!["image/jpeg","image/png","image/webp"].includes(file.type)){alert("Choose a JPG, PNG or WebP image.");return;}
        if(file.size>8*1024*1024){alert("Choose an image smaller than 8 MB for local project storage.");return;}
        const reader=new FileReader();
        reader.onload=()=>{pushHistory();const section=currentSection();if(section){section.image=reader.result;section.imageSettings={fit:"cover",position:"center",width:"full"};markSaved();renderSiteFrame()}};
        reader.readAsDataURL(file);
      });
      content.querySelector("#wb-image-fit").addEventListener("change",(event)=>updateImageSetting("fit",event.target.value));
      content.querySelector("#wb-image-position").addEventListener("change",(event)=>updateImageSetting("position",event.target.value));
      content.querySelector("#wb-image-width").addEventListener("change",(event)=>updateImageSetting("width",event.target.value));
      content.querySelector("#wb-image-remove").addEventListener("click",()=>{pushHistory();const section=currentSection();if(section){section.image="";section.imageSettings=null;markSaved();renderSiteFrame()}});
      content.querySelector("#wb-gallery-upload").addEventListener("change",(event)=>{
        const files=[...event.target.files||[]].slice(0,12);
        if(!files.length)return;
        Promise.all(files.map(file=>new Promise(resolve=>{
          if(!["image/jpeg","image/png","image/webp"].includes(file.type)){resolve("");return;}
          const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(file);
        }))).then(images=>{
          pushHistory();const section=currentSection();if(section){section.gallery=(section.gallery||[]).concat(images.filter(Boolean));if(section.type!=="gallery"){section.type="gallery";section.content=section.content||sectionContent("Image gallery","A collection of selected images.",[])}markSaved();renderSiteFrame()}
        });
      });
    } else if (tab === "media") {
      content.innerHTML = `<label class="wb-control">Upload MP4 or WebM<input type="file" accept=".mp4,.webm,video/mp4,video/webm" id="wb-video-upload"></label><label class="wb-control">YouTube URL<input type="url" id="wb-youtube-url" placeholder="https://youtube.com/watch?v=..."></label><label class="wb-control">Cover image<input type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" id="wb-video-cover"></label><label class="wb-control">Video width<select id="wb-video-width"><option value="full">Full width</option><option value="wide">Wide</option><option value="medium">Medium</option><option value="small">Small</option></select></label><div style="display:grid;gap:6px"><button type="button" class="wb-button" id="wb-add-youtube">Use YouTube video</button><button type="button" class="wb-button" id="wb-remove-video">Remove video</button></div><p style="color:#66786f;font-size:10px">Uploaded video files are kept as local project data.</p>`;
      content.querySelector("#wb-video-upload").addEventListener("change",(event)=>{
        const file=event.target.files?.[0];if(!file)return;
        if(!["video/mp4","video/webm"].includes(file.type)){alert("Choose an MP4 or WebM video.");return;}
        if(file.size>40*1024*1024){alert("Choose a video smaller than 40 MB for local browser storage.");return;}
        const reader=new FileReader();
        reader.onload=()=>{pushHistory();const section=currentSection();if(section){section.video={type:"upload",src:reader.result,poster:"",width:"full"};markSaved();renderSiteFrame()}};
        reader.readAsDataURL(file);
      });
      content.querySelector("#wb-add-youtube").addEventListener("click",()=>{
        const url=content.querySelector("#wb-youtube-url").value.trim();if(!url)return;
        const match=url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
        if(!match){alert("Enter a valid YouTube URL.");return;}
        pushHistory();const section=currentSection();if(section){section.video={type:"youtube",src:"https://www.youtube.com/embed/"+match[1],poster:"",width:"full"};markSaved();renderSiteFrame()}
      });
      content.querySelector("#wb-video-cover").addEventListener("change",(event)=>{
        const file=event.target.files?.[0];if(!file)return;const reader=new FileReader();
        reader.onload=()=>{pushHistory();const section=currentSection();if(section){section.video=section.video||{type:"upload",src:"",poster:"",width:"full"};section.video.poster=reader.result;markSaved();renderSiteFrame()}};
        reader.readAsDataURL(file);
      });
      content.querySelector("#wb-video-width").addEventListener("change",(event)=>updateVideoSetting("width",event.target.value));
      content.querySelector("#wb-remove-video").addEventListener("click",()=>{pushHistory();const section=currentSection();if(section){section.video=null;markSaved();renderSiteFrame()}});
    } else if (tab === "templates") {
      content.innerHTML = `<div class="wb-panel-list">${templates.map(template=>`<button type="button" class="wb-panel-item ${template.id===activeProject.templateId?"is-active":""}" data-change-template="${template.id}"><span>${escapeHtml(template.name)}</span><span>→</span></button>`).join("")}</div>`;
      content.querySelectorAll("[data-change-template]").forEach((button)=>button.addEventListener("click",()=>{pushHistory();const template=templateById(button.dataset.changeTemplate);activeProject.templateId=template.id;activeProject.theme.primary=template.palette[0];activeProject.theme.secondary=template.palette[1];activeProject.theme.accent=template.palette[1];activeProject.theme.background=template.palette[2];activeProject.theme.text=template.palette[3];activeProject.theme.button=template.palette[0];activeProject.theme.font=template.font;markSaved();renderEditor()}));
    }
  }

  function updateImageSetting(key, value) {
    const section=currentSection();
    if(!section)return;
    pushHistory();
    section.imageSettings=section.imageSettings||{fit:"cover",position:"center",width:"full"};
    section.imageSettings[key]=value;
    markSaved();
    renderSiteFrame();
  }

  function updateVideoSetting(key, value) {
    const section=currentSection();
    if(!section||!section.video)return;
    pushHistory();
    section.video[key]=value;
    markSaved();
    renderSiteFrame();
  }

  function addPage() {
    pushHistory();
    const count = activeProject.pages.length + 1;
    const page = {id:uid("page"),title:"Page "+count,slug:"page-"+count,sections:[makeSection("cards",templateById(activeProject.templateId)),makeSection("contact",templateById(activeProject.templateId))]};
    activeProject.pages.push(page);
    activePageId=page.id;selectedSectionId=page.sections[0].id;
    markSaved();renderEditor();
  }

  function renderRightPanel(tab) {
    document.querySelectorAll("[data-wb-right-tab]").forEach((button)=>button.classList.toggle("is-active",button.dataset.wbRightTab===tab));
    const content = document.querySelector("#wb-right-content");
    if (!activeProject) return;
    if (tab === "text") {
      const section=currentSection();
      if (!section) {content.innerHTML='<p style="color:#66786f;font-size:11px">Select a section to edit text.</p>';return;}
      content.innerHTML = `
        <label class="wb-control">English title<input id="wb-en-title" value="${escapeHtml(section.content?.en?.title||"")}"></label>
        <label class="wb-control">English text<textarea id="wb-en-text">${escapeHtml(section.content?.en?.text||"")}</textarea></label>
        <label class="wb-control">Amharic title<input id="wb-am-title" value="${escapeHtml(section.content?.am?.title||"")}"></label>
        <label class="wb-control">Amharic text<textarea id="wb-am-text">${escapeHtml(section.content?.am?.text||"")}</textarea></label>
        <label class="wb-control">Button label<input id="wb-button-label" value="${escapeHtml(section.button||"")}"></label>
        <button type="button" class="wb-button" id="wb-translate-button">Translate selected text locally with AI (when connected)</button>
      `;
      ["#wb-en-title","#wb-en-text","#wb-am-title","#wb-am-text","#wb-button-label"].forEach((selector)=>{
        content.querySelector(selector).addEventListener("change",()=>{
          pushHistory();
          const sectionNow=currentSection();
          if(selector.includes("en-title"))sectionNow.content.en.title=content.querySelector(selector).value;
          if(selector.includes("en-text"))sectionNow.content.en.text=content.querySelector(selector).value;
          if(selector.includes("am-title"))sectionNow.content.am.title=content.querySelector(selector).value;
          if(selector.includes("am-text"))sectionNow.content.am.text=content.querySelector(selector).value;
          if(selector.includes("button"))sectionNow.button=content.querySelector(selector).value;
          markSaved();renderSiteFrame();
        });
      });
      content.querySelector("#wb-translate-button").addEventListener("click",()=>showModal("ai"));
    } else if (tab === "style") {
      content.innerHTML = `
        <label class="wb-control">Primary color<div class="wb-hex-row"><input type="color" id="wb-primary" value="${activeProject.theme.primary}"><input type="text" id="wb-primary-hex" value="${activeProject.theme.primary}" pattern="#[0-9a-fA-F]{6}"></div></label>
        <label class="wb-control">Secondary color<div class="wb-hex-row"><input type="color" id="wb-secondary" value="${activeProject.theme.secondary||activeProject.theme.accent}"><input type="text" id="wb-secondary-hex" value="${activeProject.theme.secondary||activeProject.theme.accent}" pattern="#[0-9a-fA-F]{6}"></div></label>
        <label class="wb-control">Accent color<div class="wb-hex-row"><input type="color" id="wb-accent" value="${activeProject.theme.accent}"><input type="text" id="wb-accent-hex" value="${activeProject.theme.accent}" pattern="#[0-9a-fA-F]{6}"></div></label>
        <label class="wb-control">Background<div class="wb-hex-row"><input type="color" id="wb-background" value="${activeProject.theme.background}"><input type="text" id="wb-background-hex" value="${activeProject.theme.background}" pattern="#[0-9a-fA-F]{6}"></div></label>
        <label class="wb-control">Text color<div class="wb-hex-row"><input type="color" id="wb-text" value="${activeProject.theme.text}"><input type="text" id="wb-text-hex" value="${activeProject.theme.text}" pattern="#[0-9a-fA-F]{6}"></div></label>
        <label class="wb-control">Button color<div class="wb-hex-row"><input type="color" id="wb-button" value="${activeProject.theme.button||activeProject.theme.primary}"><input type="text" id="wb-button-hex" value="${activeProject.theme.button||activeProject.theme.primary}" pattern="#[0-9a-fA-F]{6}"></div></label>
        <div id="wb-theme-presets" style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:8px 0">
          ${[
            ["Professional Blue","#173c38","#78ddc4","#edf6f3","#10251f","#173c38"],
            ["Emerald Green","#176b50","#62c69b","#edf7f1","#173c38","#176b50"],
            ["Modern Purple","#4d3b78","#b49adc","#f5f1fb","#24203a","#6a4fb3"],
            ["Warm Beige","#6f5438","#d6b77f","#f7f1e6","#3d3328","#805f3e"],
            ["Elegant Black & Gold","#171717","#c5a86d","#f2eee7","#242424","#171717"],
            ["Soft Pastel","#6f86a1","#a9c5b2","#f4f7f6","#45545f","#7d95a8"],
            ["Corporate Gray","#263238","#7e8d91","#f2f4f4","#1f2a2e","#3f5157"],
            ["Fresh Orange","#5a3c25","#ef9d50","#fff4e8","#2f271f","#c96f28"]
          ].map(p=>`<button type="button" class="wb-palette-preset" data-wb-palette="${p.slice(1).join("|")}"><span>${p[0]}</span><i style="background:${p[1]}"></i><i style="background:${p[2]}"></i><i style="background:${p[3]}"></i></button>`).join("")}
        </div>
        <label class="wb-control">Palette name<input id="wb-palette-name" placeholder="My palette"></label>
        <div style="display:flex;gap:6px"><button type="button" class="wb-button" id="wb-save-palette">Save palette</button><button type="button" class="wb-button" id="wb-reset-theme">Reset original</button></div>
        <div id="wb-saved-palettes" style="display:grid;gap:6px;margin-top:8px"></div>
        <label class="wb-control">Typography<select id="wb-font"><option ${activeProject.theme.font==="Manrope"?"selected":""}>Manrope</option><option ${activeProject.theme.font==="Georgia"?"selected":""}>Georgia</option><option ${activeProject.theme.font==="Arial"?"selected":""}>Arial</option></select></label>
        <label class="wb-control">Spacing<select id="wb-spacing"><option value="compact" ${activeProject.theme.spacing==="compact"?"selected":""}>Compact</option><option value="comfortable" ${activeProject.theme.spacing==="comfortable"?"selected":""}>Comfortable</option><option value="spacious" ${activeProject.theme.spacing==="spacious"?"selected":""}>Spacious</option></select></label>
        <label class="wb-control">Text alignment<select id="wb-align"><option value="left" ${activeProject.theme.align==="left"?"selected":""}>Left</option><option value="center" ${activeProject.theme.align==="center"?"selected":""}>Center</option></select></label>
        <label class="wb-control">Button radius<input type="range" min="0" max="24" id="wb-radius" value="${activeProject.theme.buttonRadius}"></label>
      `;
      ["#wb-primary","#wb-secondary","#wb-accent","#wb-background","#wb-text","#wb-button","#wb-font","#wb-spacing","#wb-align","#wb-radius"].forEach((selector)=>{
        content.querySelector(selector).addEventListener("change",()=>{
          pushHistory();
          if(selector.includes("primary"))activeProject.theme.primary=content.querySelector(selector).value;
          if(selector.includes("secondary"))activeProject.theme.secondary=content.querySelector(selector).value;
          if(selector.includes("accent"))activeProject.theme.accent=content.querySelector(selector).value;
          if(selector.includes("background"))activeProject.theme.background=content.querySelector(selector).value;
          if(selector.includes("text"))activeProject.theme.text=content.querySelector(selector).value;
          if(selector.includes("button"))activeProject.theme.button=content.querySelector(selector).value;
          if(selector.includes("font"))activeProject.theme.font=content.querySelector(selector).value;
          if(selector.includes("spacing"))activeProject.theme.spacing=content.querySelector(selector).value;
          if(selector.includes("align"))activeProject.theme.align=content.querySelector(selector).value;
          if(selector.includes("radius"))activeProject.theme.buttonRadius=content.querySelector(selector).value;
          markSaved();renderSiteFrame();
        });
      });
      [
        ["#wb-primary","#wb-primary-hex","primary"],
        ["#wb-secondary","#wb-secondary-hex","secondary"],
        ["#wb-accent","#wb-accent-hex","accent"],
        ["#wb-background","#wb-background-hex","background"],
        ["#wb-text","#wb-text-hex","text"],
        ["#wb-button","#wb-button-hex","button"]
      ].forEach(([colorSelector,hexSelector,key])=>{
        content.querySelector(hexSelector).addEventListener("change",(event)=>{
          const value=event.target.value.trim();
          if(!/^#[0-9a-fA-F]{6}$/.test(value)){event.target.value=activeProject.theme[key]||"";return;}
          pushHistory();activeProject.theme[key]=value.toLower();content.querySelector(colorSelector).value=activeProject.theme[key];markSaved();renderSiteFrame();
        });
        content.querySelector(colorSelector).addEventListener("change",(event)=>{
          content.querySelector(hexSelector).value=event.target.value;
        });
      });
      content.querySelectorAll("[data-wb-palette]").forEach((button)=>{
        button.addEventListener("click",()=>{
          const values=button.dataset.wbPalette.split("|");
          pushHistory();
          activeProject.theme.primary=values[0];activeProject.theme.secondary=values[1];activeProject.theme.accent=values[1];activeProject.theme.background=values[2];activeProject.theme.text=values[3];activeProject.theme.button=values[4];markSaved();renderRightPanel("style");renderSiteFrame();
        });
      });
      content.querySelector("#wb-save-palette").addEventListener("click",()=>{
        const name=content.querySelector("#wb-palette-name").value.trim();if(!name)return;
        let palettes=[];try{palettes=JSON.parse(localStorage.getItem("asterit-wb-palettes")||"[]")}catch{}
        palettes.push({name,theme:clone(activeProject.theme)});localStorage.setItem("asterit-wb-palettes",JSON.stringify(palettes));renderRightPanel("style");
      });
      content.querySelector("#wb-reset-theme").addEventListener("click",()=>{
        const template=templateById(activeProject.templateId);pushHistory();
        activeProject.theme.primary=template.palette[0];activeProject.theme.secondary=template.palette[1];activeProject.theme.accent=template.palette[1];activeProject.theme.background=template.palette[2];activeProject.theme.text=template.palette[3];activeProject.theme.button=template.palette[0];markSaved();renderRightPanel("style");renderSiteFrame();
      });
      let saved=[];try{saved=JSON.parse(localStorage.getItem("asterit-wb-palettes")||"[]")}catch{}
      content.querySelector("#wb-saved-palettes").innerHTML=saved.map((palette,index)=>`<button type="button" class="wb-button" data-wb-saved-palette="${index}">${escapeHtml(palette.name)}</button>`).join("");
      content.querySelectorAll("[data-wb-saved-palette]").forEach(button=>button.addEventListener("click",()=>{
        const palette=saved[Number(button.dataset.wbSavedPalette)];if(!palette)return;pushHistory();activeProject.theme=clone(palette.theme);markSaved();renderRightPanel("style");renderSiteFrame();
      }));
    } else if (tab === "seo") {
      content.innerHTML = `
        <label class="wb-control">Page title<input id="wb-seo-title" value="${escapeHtml(activeProject.seo.title)}"></label>
        <label class="wb-control">Meta description<textarea id="wb-seo-description">${escapeHtml(activeProject.seo.description)}</textarea></label>
        <label class="wb-control">SEO slug<input id="wb-seo-slug" value="${escapeHtml(activeProject.seo.slug)}"></label>
        <label class="wb-control">Image alt text<input id="wb-seo-alt" value="${escapeHtml(activeProject.seo.altText)}"></label>
        <label class="wb-control">Contact email<input id="wb-contact-email" type="email" value="${escapeHtml(activeProject.contactEmail)}"></label>
        <button type="button" class="wb-button" id="wb-copy-sitemap">Generate sitemap copy</button>
      `;
      ["#wb-seo-title","#wb-seo-description","#wb-seo-slug","#wb-seo-alt","#wb-contact-email"].forEach((selector)=>{
        content.querySelector(selector).addEventListener("change",()=>{
          pushHistory();
          if(selector.includes("title"))activeProject.seo.title=content.querySelector(selector).value;
          if(selector.includes("description"))activeProject.seo.description=content.querySelector(selector).value;
          if(selector.includes("slug"))activeProject.seo.slug=content.querySelector(selector).value;
          if(selector.includes("alt"))activeProject.seo.altText=content.querySelector(selector).value;
          if(selector.includes("email"))activeProject.contactEmail=content.querySelector(selector).value;
          markSaved();
        });
      });
      content.querySelector("#wb-copy-sitemap").addEventListener("click",()=>copyText(buildSitemap(activeProject)));
    }
  }

  function renderSectionMedia(section, theme) {
    let html="";
    if(section.image){
      const settings=section.imageSettings||{fit:"cover",position:"center",width:"full"};
      const widths={full:"100%",wide:"82%",medium:"62%",small:"42%"};
      html+=`<div class="wb-section-media wb-section-image" style="width:${widths[settings.width||"full"]};margin:18px auto"><img src="${escapeHtml(section.image)}" alt="${escapeHtml(activeProject?.seo?.altText||"Section image")}" style="width:100%;height:260px;object-fit:${settings.fit||"cover"};object-position:${settings.position||"center"};border-radius:10px"></div>`;
    }
    if(section.video){
      const widths={full:"100%",wide:"82%",medium:"62%",small:"42%"};
      const width=widths[section.video.width||"full"];
      if(section.video.type==="youtube"){
        html+=`<div class="wb-section-media wb-section-video" style="width:${width};aspect-ratio:16/9;margin:18px auto"><iframe src="${escapeHtml(section.video.src)}" title="YouTube video" style="width:100%;height:100%;border:0;border-radius:10px" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
      }else if(section.video.src){
        html+=`<div class="wb-section-media wb-section-video" style="width:${width};margin:18px auto"><video controls ${section.video.poster?`poster="${escapeHtml(section.video.poster)}"`:""} style="width:100%;border-radius:10px"><source src="${escapeHtml(section.video.src)}"></video></div>`;
      }
    }
    return html;
  }

  function buildPageHtml(project, editable) {
    const page=currentPage();
    if (!page) return "";
    const theme=project.theme;
    const spacing=theme.spacing==="compact"?"38px":theme.spacing==="spacious"?"76px":"58px";
    const navItems=project.pages.map((item)=>`<a href="#${escapeHtml(item.slug||"home")}">${escapeHtml(item.title)}</a>`).join("");
    const sections=page.sections.map((section)=>{
      const title=section.content?.[editLanguage]?.title||section.content?.en?.title||"";
      const description=section.content?.[editLanguage]?.text||section.content?.en?.text||"";
      const items=(section.content?.[editLanguage]?.items||section.content?.en?.items||[]);
      const selected=section.id===selectedSectionId?" is-selected":"";
      let body="";
      if(section.type==="hero"){
        body=`<section class="wb-section wb-hero ${selected}" data-section-id="${section.id}" style="background:${theme.background};color:${theme.text};padding-top:${spacing};padding-bottom:${spacing}"><button type="button" class="wb-section-remove" data-remove-visible="${section.id}" title="Remove section">×</button><div class="wb-hero-inner" style="text-align:${theme.align}"><h1 contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="title">${escapeHtml(title)}</h1><p contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="text">${escapeHtml(description)}</p>${section.button?`<a class="wb-button-section" href="#contact" style="color:${theme.background};background:${theme.button||theme.primary};border-radius:${theme.buttonRadius}px">${escapeHtml(section.button)}</a>`:""}</div></section>`;
      } else if(section.type==="about"){
        body=`<section class="wb-section ${selected}" data-section-id="${section.id}" style="background:${theme.background};color:${theme.text};padding-top:${spacing};padding-bottom:${spacing}"><button type="button" class="wb-section-remove" data-remove-visible="${section.id}" title="Remove section">×</button><div class="wb-about"><div>${section.image?`<img src="${escapeHtml(section.image)}" alt="${escapeHtml(project.seo.altText)}" style="width:100%;height:240px;object-fit:cover;border-radius:10px">`:'<div class="wb-about-image"></div>'}</div><div><h2 contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="title">${escapeHtml(title)}</h2><p contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="text">${escapeHtml(description)}</p></div></div></section>`;
      } else if(section.type==="contact"){
        body=`<section class="wb-section ${selected}" data-section-id="${section.id}" id="contact" style="background:${theme.background};color:${theme.text};padding-top:${spacing};padding-bottom:${spacing}"><button type="button" class="wb-section-remove" data-remove-visible="${section.id}" title="Remove section">×</button><div class="wb-contact-grid"><div><h2 contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="title">${escapeHtml(title)}</h2><p contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="text">${escapeHtml(description)}</p></div><form class="wb-contact-form"><input name="name" placeholder="Name" required><input name="email" type="email" placeholder="Email" required><input name="phone" placeholder="Phone"><textarea name="message" placeholder="Message" required></textarea><button type="submit" class="wb-button-section" style="border:0;color:${theme.background};background:${theme.button||theme.primary};border-radius:${theme.buttonRadius}px">Send request</button></form></div></section>`;
      } else if(section.type==="cta"){
        body=`<section class="wb-section ${selected}" data-section-id="${section.id}" style="background:${theme.primary};color:${theme.background};text-align:${theme.align};padding-top:${spacing};padding-bottom:${spacing}"><button type="button" class="wb-section-remove" data-remove-visible="${section.id}" title="Remove section">×</button><h2 contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="title">${escapeHtml(title)}</h2><p contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="text">${escapeHtml(description)}</p>${section.button?`<a class="wb-button-section" href="#contact" style="color:${theme.primary};background:${theme.background};border-radius:${theme.buttonRadius}px">${escapeHtml(section.button)}</a>`:""}</section>`;
      } else if(section.type==="gallery"){
        const gallery=section.gallery||[];
        body=`<section class="wb-section ${selected}" data-section-id="${section.id}" style="background:${theme.background};color:${theme.text};padding-top:${spacing};padding-bottom:${spacing}"><button type="button" class="wb-section-remove" data-remove-visible="${section.id}" title="Remove section">×</button><div class="wb-section-heading"><h2 contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="title">${escapeHtml(title)}</h2><p contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="text">${escapeHtml(description)}</p></div><div class="wb-gallery-grid">${gallery.length?gallery.map(src=>`<img src="${escapeHtml(src)}" alt="${escapeHtml(project.seo.altText)}" style="width:100%;height:180px;object-fit:cover;border-radius:8px">`).join(""):'<div class="wb-gallery-placeholder">Upload images in the Images panel</div>'}</div></section>`;
      } else if(section.type==="products"){
        body=`<section class="wb-section ${selected}" data-section-id="${section.id}" style="background:${theme.background};color:${theme.text};padding-top:${spacing};padding-bottom:${spacing}"><button type="button" class="wb-section-remove" data-remove-visible="${section.id}" title="Remove section">×</button><div class="wb-section-heading"><h2 contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="title">${escapeHtml(title)}</h2><p contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="text">${escapeHtml(description)}</p></div><div class="wb-grid">${items.map((item,index)=>`<article class="wb-card"><div class="wb-product-image" style="min-height:150px;margin-bottom:10px"></div><h3>${escapeHtml(item)}</h3><p>${escapeHtml(section.button||"Request information")}</p></article>`).join("")}</div></section>`;
      } else {
        body=`<section class="wb-section ${selected}" data-section-id="${section.id}" style="background:${theme.background};color:${theme.text};padding-top:${spacing};padding-bottom:${spacing}"><button type="button" class="wb-section-remove" data-remove-visible="${section.id}" title="Remove section">×</button><div class="wb-section-heading"><h2 contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="title">${escapeHtml(title)}</h2><p contenteditable="${editable?"true":"false"}" data-edit-section="${section.id}" data-edit-field="text">${escapeHtml(description)}</p></div><div class="wb-grid">${items.map((item)=>`<article class="wb-card"><h3>${escapeHtml(item)}</h3><p>${escapeHtml(description)}</p></article>`).join("")}</div></section>`;
      }
      body=body.replace("</section>",renderSectionMedia(section,theme)+"</section>");
      return body;
    }).join("");
    return `<div class="wb-site wb-template-layout-${templateById(project.templateId).layout}" style="font-family:${theme.font==='Georgia'?'Georgia,serif':theme.font==='Arial'?'Arial,sans-serif':'Manrope,Arial,sans-serif'}">
      <nav class="wb-site-nav" style="background:${theme.background};color:${theme.text}"><strong>${escapeHtml(project.name)}</strong><div>${navItems}</div></nav>${sections}<footer class="wb-footer" style="background:${theme.primary};color:${theme.background}"><span>${escapeHtml(project.name)}</span><span>© ${new Date().getFullYear()}</span></footer>
    </div>`;
  }

  function renderSiteFrame() {
    if (!activeProject) return;
    const frame=document.querySelector("#wb-site-frame");
    frame.innerHTML=buildPageHtml(activeProject, true);
    frame.querySelectorAll("[contenteditable]").forEach((element)=>{
      element.addEventListener("focus",()=>{pushHistory();selectedSectionId=element.dataset.editSection;renderLeftPanel("sections");renderRightPanel("text")});
      element.addEventListener("input",()=>{
        const section=currentPage()?.sections.find((item)=>item.id===element.dataset.editSection);
        if(!section)return;
        section.content[editLanguage][element.dataset.editField]=element.textContent;
        markSaved();
      });
    });
    frame.querySelectorAll("[data-remove-visible]").forEach((button)=>{
      button.addEventListener("click",(event)=>{event.stopPropagation();pushHistory();const sectionId=button.dataset.removeVisible;currentPage().sections=currentPage().sections.filter(section=>section.id!==sectionId);selectedSectionId=currentPage().sections[0]?.id||null;markSaved();renderEditor()});
    });
    frame.querySelectorAll("[data-section-id]").forEach((sectionElement)=>{
      sectionElement.addEventListener("click",(event)=>{if(event.target.closest(".wb-section-remove"))return;if(!event.target.closest("input,textarea")){selectedSectionId=sectionElement.dataset.sectionId;renderLeftPanel("sections");renderRightPanel("text");frame.querySelectorAll(".wb-section").forEach(section=>section.classList.remove("is-selected"));sectionElement.classList.add("is-selected")}});
    });
    frame.querySelectorAll(".wb-contact-form").forEach((form)=>{
      form.addEventListener("submit",(event)=>{
        event.preventDefault();
        const data=new FormData(form);
        const lead={name:data.get("name"),email:data.get("email"),phone:data.get("phone"),message:data.get("message"),createdAt:new Date().toISOString()};
        let leads=[];try{leads=JSON.parse(localStorage.getItem("asterit-website-leads")||"[]")}catch{leads=[]}
        leads.unshift({websiteId:activeProject.id,...lead});
        localStorage.setItem("asterit-website-leads",JSON.stringify(leads));
        form.innerHTML='<p style="color:#256d5a;font-weight:800">Request saved locally. Configure email delivery for direct owner notifications.</p>';
      });
    });
  }

  function buildSitemap(project) {
    return project.pages.map((page)=>"/"+(page.slug||"")).join("\\n");
  }

  function copyText(text) {
    navigator.clipboard?.writeText(text).catch(()=>{});
  }

  function showModal(type) {
    const modal=document.querySelector("#wb-modal");
    const content=document.querySelector("#wb-modal-content");
    modal.hidden=false;
    if(type==="preview"){
      content.innerHTML=`<section class="wb-modal-card wb-preview-modal"><button type="button" class="wb-modal-close" data-wb-close-modal aria-label="Close">×</button><div class="wb-preview-modal-toolbar" style="height:50px;padding:8px 12px;border-bottom:1px solid #dde7e2;background:#fff"><button type="button" class="wb-button" data-preview-device="desktop">Desktop</button> <button type="button" class="wb-button" data-preview-device="tablet">Tablet</button> <button type="button" class="wb-button" data-preview-device="mobile">Mobile</button></div><div id="wb-modal-preview" class="wb-site-frame" style="height:calc(100% - 50px);width:100%;overflow:auto"></div></section>`;
      const preview=document.querySelector("#wb-modal-preview");
      preview.innerHTML=buildPageHtml(activeProject,false);
      content.querySelectorAll("[data-preview-device]").forEach((button)=>button.addEventListener("click",()=>{preview.style.width=button.dataset.previewDevice==="mobile"?"390px":button.dataset.previewDevice==="tablet"?"768px":"100%"}));
    } else if(type==="ai"){
      content.innerHTML=`<div class="wb-ai-modal"><p class="wb-eyebrow">AI WEBSITE ASSISTANT</p><h2 id="wb-modal-title">Create a website draft</h2><div class="wb-ai-status">AI API is not connected. This MVP uses a local structure assistant and does not claim external AI results.</div><label class="wb-control" style="margin-top:12px">Describe the business<textarea id="wb-ai-brief" placeholder="Example: Professional clothing business in Ethiopia"></textarea></label><button type="button" class="wb-button wb-button-primary" id="wb-ai-generate">Generate local draft</button><div id="wb-ai-output" class="wb-ai-output" hidden></div></div>`;
      content.querySelector("#wb-ai-generate").addEventListener("click",()=>{
        const brief=content.querySelector("#wb-ai-brief").value.trim();
        if(!brief){content.querySelector("#wb-ai-brief").focus();return;}
        const template=templateById(activeProject.templateId);
        const lower=brief.toLowerCase();
        let industry=template.name;
        if(lower.includes("clothing")||lower.includes("fashion"))industry="Fashion & Clothing";
        if(lower.includes("restaurant")||lower.includes("cafe")||lower.includes("coffee"))industry="Restaurant & Cafe";
        if(lower.includes("school")||lower.includes("training"))industry="Education & Training";
        if(lower.includes("clinic")||lower.includes("health"))industry="Healthcare & Wellness";
        if(lower.includes("construction")||lower.includes("real estate"))industry="Construction & Real Estate";
        if(lower.includes("technology")||lower.includes("it ")||lower.includes("software"))industry="Technology & IT";
        const suggestedTitle=brief.length<65?brief:"A clear, professional business website";
        const suggestion={
          title:suggestedTitle,
          intro:"A practical, welcoming website for "+industry+" visitors.",
          sections:["Home","About","Services","Contact"],
          cta:"Start a conversation",
          seo:"Professional "+industry+" website services, practical information and clear contact options.",
          palette:["#173c38","#78ddc4","#edf6f3","#10251f","#173c38"]
        };
        const output=content.querySelector("#wb-ai-output");
        output.hidden=false;
        output.innerHTML=`<h3>Suggested structure</h3><p><strong>Title:</strong> ${escapeHtml(suggestion.title)}</p><p><strong>Introduction:</strong> ${escapeHtml(suggestion.intro)}</p><p><strong>Pages:</strong> ${suggestion.sections.join(", ")}</p><p><strong>Call to action:</strong> ${escapeHtml(suggestion.cta)}</p><p><strong>SEO:</strong> ${escapeHtml(suggestion.seo)}</p><p><strong>Suggested colors:</strong> ${suggestion.palette.join(", ")}</p><div style="display:flex;gap:7px;margin-top:10px"><button type="button" class="wb-button wb-button-primary" id="wb-ai-apply">Apply to draft</button><button type="button" class="wb-button" id="wb-ai-reject">Reject</button></div>`;
        output.querySelector("#wb-ai-apply").addEventListener("click",()=>{pushHistory();const hero=currentPage().sections.find(section=>section.type==="hero");if(hero){hero.content.en.title=suggestion.title;hero.content.en.text=suggestion.intro;hero.content.am.title=suggestion.title;hero.content.am.text=suggestion.intro;hero.button=suggestion.cta}activeProject.theme.primary=suggestion.palette[0];activeProject.theme.secondary=suggestion.palette[1];activeProject.theme.accent=suggestion.palette[1];activeProject.theme.background=suggestion.palette[2];activeProject.theme.text=suggestion.palette[3];activeProject.theme.button=suggestion.palette[4];activeProject.seo.title=suggestion.title;activeProject.seo.description=suggestion.seo;markSaved();renderEditor();closeModal()});
        output.querySelector("#wb-ai-reject").addEventListener("click",()=>closeModal());
      });
    } else if(type==="publish"){
      markSaved();
      activeProject.published=true;
      activeProject.publishedAt=new Date().toISOString();
      markSaved();
      const url=location.origin+location.pathname.replace("website-builder.html","website-preview.html")+"?id="+encodeURIComponent(activeProject.id);
      content.innerHTML=`<div class="wb-publish-modal"><p class="wb-eyebrow">LOCAL PUBLISH SNAPSHOT</p><h2 id="wb-modal-title">Preview prepared</h2><p>The project is saved and a browser-local preview link is available in this environment. It is not a public HTTPS deployment until server publishing is connected.</p><div class="wb-publish-result"><strong>Browser-local preview</strong><code>${escapeHtml(url)}</code></div><div style="display:flex;gap:7px;margin-top:14px"><button type="button" class="wb-button wb-button-primary" id="wb-open-preview">Open preview</button><button type="button" class="wb-button" id="wb-download-html">Download standalone HTML</button></div></div>`;
      content.querySelector("#wb-open-preview").addEventListener("click",()=>window.open("website-preview.html?id="+encodeURIComponent(activeProject.id),"_blank"));
      content.querySelector("#wb-download-html").addEventListener("click",()=>downloadStandalone(activeProject));
    }
  }

  function closeModal() {
    document.querySelector("#wb-modal").hidden=true;
  }

  function downloadStandalone(project) {
    const activeSnapshot = activeProject;
    activeProject=project;
    editLanguage=project.language||"en";
    const body=project.pages.map((page)=>`<section id="${escapeHtml(page.slug||"home")}">${page.sections.map((section)=>{
      const title=section.content?.[editLanguage]?.title||section.content?.en?.title||"";
      const description=section.content?.[editLanguage]?.text||section.content?.en?.text||"";
      let media="";
      if(section.image){media+=`<div style="margin:18px auto"><img src="${escapeHtml(section.image)}" alt="${escapeHtml(project.seo.altText)}" style="width:100%;max-height:260px;object-fit:${section.imageSettings?.fit||"cover"};object-position:${section.imageSettings?.position||"center"}"></div>`;}
      if(section.video?.type==="youtube"){media+=`<div style="max-width:900px;aspect-ratio:16/9;margin:18px auto"><iframe src="${escapeHtml(section.video.src)}" style="width:100%;height:100%;border:0" allowfullscreen></iframe></div>`;}
      if(section.video?.type==="upload"&&section.video.src){media+=`<div style="max-width:900px;margin:18px auto"><video controls ${section.video.poster?`poster="${escapeHtml(section.video.poster)}"`:""} style="width:100%"><source src="${escapeHtml(section.video.src)}"></video></div>`;}
      if(section.type==="hero")return `<section class="standalone-hero" style="background:${project.theme.background};color:${project.theme.text}"><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p>${section.button?`<a href="#contact" style="background:${project.theme.button||project.theme.primary}">${escapeHtml(section.button)}</a>`:""}${media}</section>`;
      if(section.type==="contact")return `<section id="contact"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>${media}<form action="mailto:${escapeHtml(project.contactEmail)}" method="post" enctype="text/plain"><input name="Name" placeholder="Name" required><input name="Email" type="email" placeholder="Email" required><textarea name="Message" placeholder="Message" required></textarea><button type="submit">Send request</button></form></section>`;
      if(section.type==="about")return `<section><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>${media}</section>`;
      if(section.type==="cta")return `<section><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>${media}</section>`;
      if(section.type==="gallery")return `<section><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>${(section.gallery||[]).length?(section.gallery||[]).map(src=>`<img src="${escapeHtml(src)}" alt="${escapeHtml(project.seo.altText)}" style="width:30%;margin:1%;height:180px;object-fit:cover">`).join(""):""}${media}</section>`;
      return `<section><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>${media}</section>`;
    }).join("")}</section>`).join("");
    activeProject=activeSnapshot;
    const html=`<!doctype html><html lang="${project.language==="am"?"am":"en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(project.seo.title)}</title><meta name="description" content="${escapeHtml(project.seo.description)}"><style>body{margin:0;font-family:${project.theme.font==="Georgia"?"Georgia,serif":project.theme.font==="Arial"?"Arial,sans-serif":"Manrope,Arial,sans-serif"};color:${project.theme.text};background:${project.theme.background}}section{padding:52px 7%;}h1{font-size:clamp(42px,8vw,72px);line-height:1.02}.standalone-hero{min-height:360px;display:flex;flex-direction:column;justify-content:center}.standalone-hero a,button{display:inline-flex;width:max-content;padding:12px 16px;border:0;border-radius:${project.theme.buttonRadius}px;color:${project.theme.background};background:${project.theme.button||project.theme.primary};text-decoration:none}form{display:grid;max-width:520px;gap:8px}input,textarea{padding:10px;border:1px solid #dfe6e3;border-radius:6px;font-size:14px}@media(max-width:700px){section{padding:38px 24px}h1{font-size:42px}}</style></head><body>${body}</body></html>`;
    const blob=new Blob([html],{type:"text/html"});
    const url=URL.createObjectURL(blob);
    const link=document.createElement("a");
    link.href=url;
    link.download=(project.seo.slug||"asterit-website")+".html";
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),500);
  }

  function renderGalleryView() {
    renderTemplateGrid();
  }

  document.querySelectorAll("[data-wb-nav]").forEach((button)=>button.addEventListener("click",()=>{showView(button.dataset.wbNav==="gallery"?"gallery":"projects");if(button.dataset.wbNav==="projects")renderProjects()}));
  document.querySelector("[data-wb-scroll-gallery]").addEventListener("click",()=>document.querySelector("#wb-template-gallery").scrollIntoView({behavior:"smooth"}));
  document.querySelector("#wb-template-grid").addEventListener("click",(event)=>{
    const preview=event.target.closest("[data-template-preview]");
    const use=event.target.closest("[data-template-use]");
    if(preview){activeProject=createProjectPreview(preview.dataset.templatePreview);activePageId=activeProject.pages[0]?.id||null;selectedSectionId=activeProject.pages[0]?.sections[0]?.id||null;showModal("preview");return;}
    if(use)createProject(templateById(use.dataset.templateUse));
  });
  document.querySelector("#wb-template-filter").addEventListener("change",renderTemplateGrid);
  document.querySelectorAll("[data-gallery-device]").forEach((button)=>button.addEventListener("click",()=>{galleryDevice=button.dataset.galleryDevice;document.querySelectorAll("[data-gallery-device]").forEach(item=>item.classList.toggle("is-active",item===button));renderTemplateGrid()}));
  document.querySelector("#wb-new-from-gallery").addEventListener("click",()=>showView("gallery"));
  document.querySelector("#wb-project-list").addEventListener("click",(event)=>{
    const open=event.target.closest("[data-project-open]");
    const preview=event.target.closest("[data-project-preview]");
    const duplicate=event.target.closest("[data-project-duplicate]");
    const deleteButton=event.target.closest("[data-project-delete]");
    if(open)openProject(open.dataset.projectOpen);
    if(preview){activeProject=projects.find(project=>project.id===preview.dataset.projectPreview);if(activeProject){activePageId=activeProject.pages[0]?.id||null;selectedSectionId=activeProject.pages[0]?.sections[0]?.id||null;showModal("preview")}}
    if(duplicate){pushHistory();const source=projects.find(project=>project.id===duplicate.dataset.projectDuplicate);if(source){const copy=clone(source);copy.id=uid("site");copy.name=source.name+" copy";copy.published=false;projects.unshift(copy);saveProjects();renderProjects()}}
    if(deleteButton){const project=projects.find(item=>item.id===deleteButton.dataset.projectDelete);if(project&&!window.confirm("Delete "+project.name+"?"))return;projects=projects.filter(item=>item.id!==deleteButton.dataset.projectDelete);saveProjects();renderProjects()}
  });
  document.querySelector("#wb-left-tabs").addEventListener("click",(event)=>{const button=event.target.closest("[data-wb-left-tab]");if(button)renderLeftPanel(button.dataset.wbLeftTab)});
  document.querySelectorAll("[data-wb-right-tab]").forEach((button)=>button.addEventListener("click",()=>renderRightPanel(button.dataset.wbRightTab)));
  document.querySelectorAll("[data-editor-device]").forEach((button)=>button.addEventListener("click",()=>{document.querySelectorAll("[data-editor-device]").forEach(item=>{if(item.tagName==="BUTTON")item.classList.toggle("is-active",item===button)});document.querySelector("#wb-site-frame").dataset.editorDevice=button.dataset.editorDevice}));
  document.querySelectorAll("[data-wb-edit-language]").forEach((button)=>button.addEventListener("click",()=>{editLanguage=button.dataset.wbEditLanguage;if(activeProject){activeProject.language=editLanguage;activeProject.languages[editLanguage]=true;markSaved()}document.querySelectorAll("[data-wb-edit-language]").forEach(item=>item.classList.toggle("is-active",item===button));renderRightPanel("text");renderSiteFrame()}));
  document.querySelectorAll(".language-toggle").forEach(button=>button.addEventListener("click",()=>setTimeout(()=>{
    applyAmharicUi();
    renderTemplateGrid();
    if(activeProject)renderEditor();
  },500)));
  document.querySelector("#wb-project-name").addEventListener("change",(event)=>{if(!activeProject)return;pushHistory();activeProject.name=event.target.value||"Untitled website";markSaved();renderProjects();});
  document.querySelector("#wb-save").addEventListener("click",()=>{pushHistory();markSaved();renderProjects()});
  document.querySelector("#wb-undo").addEventListener("click",()=>restoreHistory(-1));
  document.querySelector("#wb-redo").addEventListener("click",()=>restoreHistory(1));
  document.querySelector("#wb-preview").addEventListener("click",()=>showModal("preview"));
  document.querySelector("#wb-publish").addEventListener("click",()=>showModal("publish"));
  document.querySelector("#wb-back-projects").addEventListener("click",()=>{markSaved();showView("projects");renderProjects()});
  document.querySelector("#open-ai-assistant").addEventListener("click",()=>showModal("ai"));
  document.querySelectorAll("[data-wb-close-modal]").forEach((element)=>element.addEventListener("click",closeModal));
  document.querySelector("#wb-modal").addEventListener("click",(event)=>{if(event.target===document.querySelector("#wb-modal"))closeModal()});

  function createProjectPreview(templateId) {
    const template=templateById(templateId);
    const now=new Date().toISOString();
    return {id:"preview",name:template.name+" preview",templateId:template.id,language:"en",languages:{en:true,am:true},theme:{primary:template.palette[0],secondary:template.palette[1],accent:template.palette[1],background:template.palette[2],text:template.palette[3],button:template.palette[0],font:template.font,spacing:"comfortable",align:"left",buttonRadius:"6"},seo:{title:template.name,description:template.heroText,slug:template.id+"-website",altText:"Website preview"},contactEmail:"aster.demeke@outlook.com",published:false,createdAt:now,updatedAt:now,pages:[{id:"preview-page",title:"Home",slug:"",sections:[makeSection("hero",template),makeSection(template.id==="store"?"products":"cards",template),makeSection("contact",template)]}]};
  }

  renderGalleryView();
  renderProjects();
  if(isAmharic())applyAmharicUi();
})();
