(function () {
  const translations = {
    "Skip to content": "ወደ ይዘቱ ይሂዱ",
    "Open menu": "ምናሌ ክፈት",
    "Services": "አገልግሎቶች",
    "Templates": "ቴምፕሌቶች",
    "My Websites": "የእኔ ድር ጣቢያዎች",
    "AI Assistant": "የAI ረዳት",
    "Explore templates": "ቴምፕሌቶችን ይመልከቱ",
    "Choose a starting point": "መነሻ ቴምፕሌት ይምረጡ",
    "Live Preview": "የቀጥታ ቅድመ-እይታ",
    "Use This Template": "ይህን ቴምፕሌት ይጠቀሙ",
    "Desktop": "ዴስክቶፕ",
    "Mobile": "ሞባይል",
    "Pages": "ገጾች",
    "Sections": "ክፍሎች",
    "Elements": "አካላት",
    "Images": "ምስሎች",
    "Media": "ሚዲያ",
    "Business & Corporate": "ንግድና ኮርፖሬት",
    "Restaurant & Cafe": "ምግብ ቤትና ካፌ",
    "Education & Training": "ትምህርትና ስልጠና",
    "Portfolio & Creative": "ፖርትፎሊዮና ፈጠራ",
    "Online Shop & Product Catalogue": "የኦንላይን መደብርና የምርት ካታሎግ",
    "Clarity for growing organizations": "ለእድገት ያላቸው ድርጅቶች ግልጽ አቀራረብ",
    "Present services, expertise and practical next steps with confidence.": "አገልግሎቶችን፣ እውቀትን እና ተግባራዊ ቀጣይ እርምጃዎችን በእምነት ያቅርቡ።",
    "A place to gather": "የተገናኙበት ቦታ",
    "Learning made practical": "ትምህርት ተግባራዊ ሆኗል",
    "Creative work, clearly presented": "የፈጠራ ሥራ በግልጽ ቀርቧል",
    "Discover useful products": "ተግባራዊ ምርቶችን ያግኙ",
    "Industry": "ዘርፍ",
    "All templates": "ሁሉም ቴምፕሌቶች",
    "Upload JPG, PNG or WebP": "JPG፣ PNG ወይም WebP ይስቀሉ",
    "Build image gallery": "የምስል ጋለሪ ይገንቡ",
    "Upload MP4 or WebM": "MP4 ወይም WebM ይስቀሉ",
    "YouTube URL": "YouTube አድራሻ",
    "Image fit": "የምስል መጠን",
    "Image position": "የምስል ቦታ",
    "Image width": "የምስል ስፋት",
    "Remove image": "ምስል አስወግድ",
    "Remove video": "ቪዲዮ አስወግድ",
    "Add page": "ገጽ ጨምር",
    "Add hero": "ዋና ክፍል ጨምር",
    "Add cards": "ካርዶች ጨምር",
    "Add about": "ስለ እኛ ክፍል ጨምር",
    "Add products": "ምርቶች ጨምር",
    "Add cta": "የተግባር ጥሪ ጨምር",
    "Add contact": "እውቂያ ጨምር",
    "Add gallery": "ጋለሪ ጨምር",
    "Text block": "የጽሁፍ ክፍል",
    "Image block": "የምስል ክፍል",
    "Image gallery": "የምስል ጋለሪ",
    "Video block": "የቪዲዮ ክፍል",
    "Button": "አዝራር",
    "English title": "የእንግሊዝኛ ርዕስ",
    "English text": "የእንግሊዝኛ ጽሁፍ",
    "Amharic title": "የአማርኛ ርዕስ",
    "Amharic text": "የአማርኛ ጽሁፍ",
    "Button label": "የአዝራር ጽሁፍ",
    "Palette name": "የቀለም ስም",
    "Save palette": "ቀለም ስብስብ አስቀምጥ",
    "Reset original": "መጀመሪያ ወደቀለም መልስ",
    "Typography": "ፊደል ዘይቤ",
    "Spacing": "ክፍተት",
    "Text alignment": "የጽሁፍ አሰላለፍ",
    "Text": "ጽሁፍ",
    "Style": "ዘይቤ",
    "SEO": "SEO",
    "Save": "አስቀምጥ",
    "Preview": "ቅድመ-እይታ",
    "Publish": "አሳትም",
    "Primary color": "ዋና ቀለም",
    "Secondary color": "ሁለተኛ ቀለም",
    "Accent color": "አፅንዖት ቀለም",
    "Background": "ዳራ",
    "Text color": "የጽሁፍ ቀለም",
    "Button color": "የቁልፍ ቀለም",
    "Online IT Courses": "የኦንላይን IT ኮርሶች",
    "Our Work": "ስራዎቻችን",
    "Book Consultation": "ምክክር ይያዙ",
    "Request Quote": "የዋጋ ጥያቄ",
    "Guided Support": "የተመራ ድጋፍ",
    "Register interest": "ፍላጎት ይመዝገቡ",
    "Register course interest": "የኮርስ ፍላጎት ይመዝግቡ",
    "Issue Management": "የጉዳይ አስተዳደር",
    "Guided Troubleshooting": "የተመራ መፍትሔ",
    "Microsoft 365 Solutions": "የMicrosoft 365 መፍትሄዎች",
    "AI & Automation": "AIና አውቶሜሽን",
    "Web Design & Development": "የድር ዲዛይንና ልማት",
    "IT Support & Managed Services": "የIT ድጋፍና የተዳደረ አገልግሎት",
    "Graphic Design & Branding": "ግራፊክ ዲዛይንና ብራንዲንግ",
    "Request a quotation": "ጥቅስ ይጠይቁ",
    "Selected service *": "የተመረጠ አገልግሎት *",
    "Organization or company": "ድርጅት ወይም ኩባንያ",
    "Full name *": "ሙሉ ስም *",
    "Email address *": "የኢሜይል አድራሻ *",
    "Phone": "ስልክ",
    "Estimated scope *": "የተገመተ ስፋት *",
    "Desired start time *": "የተፈለገ የመጀመሪያ ጊዜ *",
    "Description of need *": "የፍላጎት መግለጫ *",
    "Send quotation request": "የጥቅስ ጥያቄ ይላኩ",
    "Choose a service": "አገልግሎት ይምረጡ",
    "Choose scope": "ስፋት ይምረጡ",
    "Small one-time task": "ትንሽ አንድ ጊዜ ስራ",
    "Small project": "ትንሽ ፕሮጀክት",
    "Medium project": "መካከለኛ ፕሮጀክት",
    "Ongoing support": "ቀጣይነት ያለው ድጋፍ",
    "Not sure yet": "ገና እርግጠኛ አይደለሁም",
    "Course Registration": "የኮርስ ምዝገባ",
    "Register course interest": "የኮርስ ፍላጎት ይመዝግቡ",
    "Selected course *": "የተመረጠ ኮርስ *",
    "Preferred format *": "የተመረጠ ቅርጸት *",
    "Preferred time": "የተመረጠ ጊዜ",
    "Learning goals or questions": "የመማር ግቦች ወይም ጥያቄዎች",
    "Send registration interest": "የምዝገባ ፍላጎት ይላኩ",
    "MICROSOFT 365 TRAINING": "የMICROSOFT 365 ስልጠና",
    "AI & COPILOT TRAINING": "የAI እና COPILOT ስልጠና",
    "IT SUPPORT & CYBERSECURITY": "የIT ድጋፍና ሳይበር ደህንነት",
    "DIGITAL PRODUCTIVITY": "ዲጂታል ምርታማነት",
    "WHO WE ARE": "ማን ነን",
    "OUR VISION": "ራዕያችን",
    "OUR MISSION": "ተልዕኮአችን",
    "HOW WE WORK": "እንዴት እንሰራለን",
    "Understand Needs": "ፍላጎቶችን መረዳት",
    "Plan Solutions": "መፍትሄዎችን ማቀድ",
    "Implement": "መተግበር",
    "Support & Improve": "ድጋፍና ማሻሻል",
    "Practical learning for real digital work.": "ለተጨባጭ ዲጂታል ሥራዎች የሚያገለግል ተግባራዊ ትምህርት።",
    "Review course details, intended learners and practical modules. Register interest to confirm availability and delivery format.": "የኮርስ ዝርዝሮችን፣ የሚሆኑትን ተማሪዎች እና ተግባራዊ ሞጁሎችን ይገምግሙ። ተገኝነትን እና የማስተማሪያ ቅርጸትን ለማረጋገጥ ፍላጎት ይመዝግቡ።",
    "Practical resources for your next step.": "ለቀጣዩ እርምጃዎ ተግባራዊ ሀብቶች።",
    "Use complete guides, checklists and templates organized by the work they support.": "የሚደግፉትን ስራ በመመርኮዝ የተደረደሩ የተሟሉ መመሪያዎችን፣ የማረጋገጫ ዝርዝሮችን እና ቅጦችን ይጠቀሙ።",
    "Projects, tools and clear development status.": "ፕሮጀክቶች፣ መሳሪያዎች እና ግልጽ የልማት ሁኔታ።",
    "Only demonstrable work is shown as developed. Projects still being built and conceptual products remain clearly labelled.": "የሚታይ ሥራ ብቻ እንደተሰራ ይታያል። እስካሁን በልማት ላይ ያሉ ፕሮጀክቶችና ሀሳባዊ ምርቶች ግልጽ ይለያያሉ።",
    "Technology with purpose.": "ቴክኖሎጂ በዓላማ።",
    "Progress with people.": "እድገት ከሰዎች ጋር።",
    "AsterIT is an independent digital practice currently being built from Ethiopia, combining practical technology, training and support for real business needs.": "AsterIT ከኢትዮጵያ ላይ እየተገነባ ያለ ገለልተኛ ዲጂታል አሰራር ሲሆን፣ ተግባራዊ ቴክኖሎጂን፣ ስልጠናን እና ድጋፍን ለእውነተኛ የንግድ ፍላጎቶች ያጣምራል።",
    "An independent practice.": "ገለልተኛ አሰራር።",
    "Building in public.": "በግልጽ እየተገነባ።",
    "AsterIT is in an early development phase. The platform, training materials and digital tools are being developed and clearly labelled as locally available, in development or conceptual.": "AsterIT በመጀመሪያ የልማት ደረጃ ላይ ነው። መድረኩ፣ የስልጠና ማቀናበሪያዎች እና ዲጂታል መሳሪያዎች በአካባቢ የሚገኙ፣ በልማት ላይ ወይም ሀሳባዊ ተብለው በግልጽ ይለያያሉ።",
    "Technology used with confidence and purpose.": "ቴክኖሎጂ በእምነትና በዓላማ የሚጠቀመው።",
    "Organizations and individuals should be able to understand technology, use it responsibly and apply it to practical goals.": "ድርጅቶችና ግለሰቦች ቴክኖሎጂን መረዳት፣ በኃላፊነት መጠቀም እና ለተግባራዊ ግቦች መተግበር አለባቸው።",
    "Turn complex digital needs into clear, useful action.": "ውስብስብ ዲጂታል ፍላጎቶችን ወደ ግልጽና ተግባራዊ እርምጃ ይቀይሩ።",
    "AsterIT helps people identify the right service, prepare realistic scope, implement practical solutions and keep support clear as needs change.": "AsterIT ትክክለኛውን አገልግሎት እንዲለዩ፣ ተጨባጭ ወሰን እንዲያዘጋጁ፣ ተግባራዊ መፍትሄዎችን እንዲተገብሩ እና ፍላጎቶች ሲቀየሩ ድጋፉ ግልጽ እንዲሆን ይረዳል።",
    "Services included": "የሚካተቱ አገልግሎቶች",
    "Problems it solves": "የሚፈታቸው ችግሮች",
    "Who it is for": "ለማን የሚሆን",
    "How it is delivered": "እንዴት እንደሚሰጥ",
    "Services & Pricing": "አገልግሎቶችና ዋጋ",
    "Training": "ስልጠና",
    "Our work": "ስራዎቻችን",
    "View projects": "ፕሮጀክቶችን ይመልከቱ",
    "Discuss a project": "ስለ ፕሮጀክት ይወያዩ",
    "INTERNAL PROJECT": "የውስጥ ፕሮጀክት",
    "Platform": "መድረክ",
    "Integrated bilingual services, training and resource platform": "የተዋሃዱ የሁለት ቋንቋ አገልግሎቶች፣ ስልጠና እና የሀብት መድረክ",
    "Content,": "ይዘት",
    "made faster.": "በፍጥነት የተሰራ",
    "Video workflow": "የቪዲዮ ስራ ፍሰት",
    "KlipsBuilder Concept": "የKlipsBuilder ሀሳብ",
    "AI-assisted video and marketing workflow": "AI የረዳ የቪዲዮ እና የግብይት ስራ ፍሰት",
    "Customer and follow-up management concept": "የደንበኛ እና ተከታይ አስተዳደር ሀሳብ",
    "Profile photo": "የመገለጫ ፎቶ",
    "BEHIND ASTERIT": "ከAsterIT ጀርባ",
    "The founder and": "መስራቹና",
    "working vision.": "የሥራ ራዕይ።",
    "Technology used with": "ቴክኖሎጂ በእምነት እና",
    "confidence and purpose.": "በዓላማ የሚጠቀመው",
    "Turn complex digital needs into": "ውስብስብ ዲጂታል ፍላጎቶችን ወደ",
    "clear, useful action.": "ግልጽና ተግባራዊ እርምጃ ይቀይሩ።",
    "WHAT WE BUILD": "ምን እንገነባለን",
    "Digital services designed for": "ዲጂታል አገልግሎቶች ለ",
    "real organizations.": "እውነተኛ ድርጅቶች ተዘጋጅተዋል።",
    "Our work connects strategy, implementation and support instead of leaving each stage to a separate provider.": "ስራችን ስትራቴጂን፣ ትግበራንና ድጋፍን እንደ ራሱ አገልግሎት አያላቅቅም፤ አንድ ላይ ያገናኛል።",
    "Identity, migration, collaboration, security and everyday Microsoft 365 administration.": "ማንነት፣ ማዛወር፣ ትብብር፣ ደህንነትና ዕለታዊ Microsoft 365 አስተዳደር።",
    "AI and automation": "AIና አውቶሜሽን",
    "Practical adoption, prompt design, workflow automation and controlled pilots.": "ተግባራዊ አቀባበል፣ ፕሮምፕት ዲዛይን፣ የስራ አውቶሜሽንና የተቆጣጠሩ ሙከራዎች።",
    "WEB": "ድር",
    "Web and software": "ድርና ሶፍትዌር",
    "Responsive websites, practical applications and maintainable digital tools.": "የሚስማማ ድረ-ገጾች፣ ተግባራዊ መተግበሪያዎችና ሊዘረጋ የሚችል ዲጂታል መሳሪያዎች።",
    "SUP": "ድጋፍ",
    "IT support": "የIT ድጋፍ",
    "Device, network, Microsoft 365 and application troubleshooting with clear escalation.": "መሳሪያ፣ አውታረመረብ፣ Microsoft 365 እና መተግበሪያ ችግሮችን በግልጽ መፍታትና ማሳደግ።",
    "From need to": "ከፍላጎት ወደ",
    "working improvement.": "ተግባራዊ ማሻሻያ።",
    "AsterIT Prompt Administration": "የAsterIT ፕሮምፕት አስተዳደር",
    "Content and quotation review.": "ይዘትና የዋጋ ጥያቄ ግምገማ።",
    "Category": "ምድብ",
    "Title": "ርዕስ",
    "Description": "መግለጫ",
    "Usage": "አጠቃቀም",
    "Prompt": "ፕሮምፕት",
    "Save local prompt": "የአካባቢ ፕሮምፕት አስቀምጥ",
    "MODEL STATUS": "የሞዴል ሁኔታ",
    "QUOTATION REVIEW": "የዋጋ ጥያቄ ግምገማ",
    "SMART SHOP ORDERS": "የገበያ ትዕዛዞች",
    "Payment and": "ክፍያና",
    "license review.": "የፈቃድ ግምገማ።",
    "Admin secret": "የአስተዳዳሪ ምስጢር",
    "Refresh orders": "ትዕዛዞችን አድስ",
    "Your prompt": "ፕሮምፕትዎ",
    "Run Prompt": "ፕሮምፕት አስነሳ",
    "Improve My Prompt": "ፕሮምፕትዬን አሻሽል",
    "Copy Result": "ውጤት ቅዳ",
    "Save Result": "ውጤት አስቀምጥ",
    "ORIGINAL PROMPT": "መጀመሪያ ፕሮምፕት",
    "IMPROVED PROMPT": "የተሻሻለ ፕሮምፕት",
    "PRACTICE EXERCISES": "የልምምድ ልምዶች",
    "Learn by doing.": "በማለማመድ ይማሩ።",
    "MODEL COMPARISON": "የሞዴል ንፅፅር",
    "No external models connected": "ምንም የውጭ ሞዴል አልተገናኘም",
    "Search prompts": "ፕሮምፕቶችን ፈልግ",
    "All categories": "ሁሉም ምድቦች",
    "All levels": "ሁሉም ደረጃዎች",
    "MY PROMPTS": "የእኔ ፕሮምፕቶች",
    "Saved for later.": "ለቀጣይ ተቀምጧል።",
    "Start a conversation": "ውይይት ጀምር",
    "Start with purpose.": "በዓላማ ይጀምሩ",
    "Course Registration": "የኮርስ ምዝገባ",
    "Register course interest": "የኮርስ ፍላጎት ይመዝግቡ",
    "Selected course": "የተመረጠ ኮርስ",
    "Preferred format": "የተመረጠ ቅርጸት",
    "Preferred time": "የተመረጠ ጊዜ",
    "Learning goals or questions": "የመማር ግቦች ወይም ጥያቄዎች",
    "Send registration interest": "የምዝገባ ፍላጎት ላክ",
    "Product interest": "የምርት ፍላጎት",
    "How would you use it?": "እንዴት መጠቀም ይፈልጋሉ?",
    "Choose a product": "ምርት ይምረጡ",
    "New client request": "አዲስ የደንበኛ ጥያቄ",
    "Send client request": "የደንበኛ ጥያቄ ላክ",
    "Clear scope.": "ግልጽ ወሰን።",
    "Clear next step.": "ግልጽ ቀጣይ እርምጃ።",
    "Profile photo": "የመገለጫ ፎቶ",
    "BEHIND ASTERIT": "ከAsterIT ጀርባ",
    "The founder and": "መስራቹና",
    "working vision.": "የሥራ ራዕይ።",
    "Verified education and professional biography will be added when the final profile details are confirmed.": "የተረጋገጠ ትምህርትና ሙያዊ ማንነት ዝርዝር ሲረጋገጥ ይጨመራል።",
    "Customer work,": "የደንበኛ ሥራ",
    "organized clearly.": "በግልጽ የተደረደረ።",
    "A local foundation for customers, leads, tasks and dashboard reporting.": "የደንበኞች፣ የሚመራሉ እድሎች፣ የተግባር ሥራዎችና የዳሽቦርድ ሪፖርቶች አካባቢያዊ መሰረት።",
    "Customer records": "የደንበኛ መዝገቦች",
    "Lead pipeline": "የሚመራሉ እድሎች",
    "Tasks": "ተግባራት",
    "Reports": "ሪፖርቶች",
    "Create workspace": "የሥራ ቦታ ፍጠር",
    "Email": "ኢሜይል",
    "Demo account: admin@astercrm.local / AsterCRM123!": "ሙከራ መለያ: admin@astercrm.local / AsterCRM123!",
    "Dashboard": "ዳሽቦርድ",
    "Customers": "ደንበኞች",
    "Contacts": "ግንኙነቶች",
    "Leads": "ሚመራሉ እድሎች",
    "Sales Pipeline": "የሽያጭ የስራ ፍሰት",
    "Marketing": "ግብይት",
    "Support": "ድጋፍ",
    "Tasks & Calendar": "ተግባራት እና ቀን መቁጠሪያ",
    "Products & Quotes": "ምርቶች እና ዋጋ",
    "Reports & Analytics": "ሪፖርቶች እና ትንተና",
    "Integrations": "ውህደቶች",
    "Settings": "ቅንብሮች",
    "User": "ተጠቃሚ",
    "Company Administrator": "የኩባንያ አስተዳዳሪ",
    "WORKSPACE OVERVIEW": "የሥራ ቦታ አጠቃላይ እይታ",
    "EN / AM": "እንግሊዝኛ / አማርኛ",
    "Add customer": "ደንበኛ ጨምር",
    "Kontrollerar server": "ሰርቨርን በመቆጣጠር ላይ",
    "Lokal administratörsnyckel": "የአካባቢ አስተዳዳሪ ቁልፍ",
    "Uppdatera beställningar": "ትዕዛዞችን አድስ",
    "Kundregister med e-post": "የደንበኛ መዝገብ ከኢሜይል ጋር",
    "Namn": "ስም",
    "E-postadress": "የኢሜይል አድራሻ",
    "Telefon": "ስልክ",
    "Företag": "ድርጅት",
    "Spara kund": "ደንበኛ አስቀምጥ",
    "Laddar kunder...": "ደንበኞችን በመጫን ላይ...",
    "Ny licensbeställning": "አዲስ የፈቃድ ትዕዛዝ",
    "Kundnamn / företag": "የደንበኛ ስም / ድርጅት",
    "Licenskategori": "የፈቃድ ምድብ",
    "Standalone — 1 installation": "Standalone — 1 መጫኛ",
    "Server — 5–10 klienter": "Server — 5–10 ተጠቃሚዎች",
    "Server — 11–20 klienter": "Server — 11–20 ተጠቃሚዎች",
    "Server — 21–50 klienter": "Server — 21–50 ተጠቃሚዎች",
    "Klientantal": "የተጠቃሚ ብዛት",
    "Valuta": "ምንዛሪ",
    "Plattform": "መድረክ",
    "Skapa väntande beställning": "በመጠበቅ ላይ ትዕዛዝ ፍጠር",
    "Laddar beställningar...": "ትዕዛዞችን በመጫን ላይ...",
    "ASTERIT AI WEBSITE BUILDER": "የASTERIT AI ድረ-ገጽ ገንቢ",
    "Create a professional website": "ሙያዊ ድረ-ገጽ ይፍጠሩ",
    "without code.": "ያለ ኮድ።",
    "Choose a real template, customize it visually and prepare a website that can be reviewed, downloaded or published locally.": "እውነተኛ ቴምፕሌት ይምረጡ፣ በእይታ ያስተካክሉ እና ሊገመገም፣ ሊወርድ ወይም በአካባቢ ሊታተም የሚችል ድረ-ገጽ ያዘጋጁ።",
    "TEMPLATE GALLERY": "የቴምፕሌት ማሳያ",
    "Business": "ንግድ",
    "Hospitality": "እንግዳ አቀባበል",
    "Fashion & Store": "ፋሽን እና መደብር",
    "Education": "ትምህርት",
    "Technology": "ቴክኖሎጂ",
    "Health & Wellness": "ጤና እና ደህንነት",
    "Construction & Real Estate": "ግንባታ እና ሪል እስቴት",
    "Nonprofit": "ትርፍ ያልተነሳ",
    "Online Shop & Catalogue": "የኦንላይን መደብር እና ካታሎግ",
    "MY WEBSITES": "የእኔ ድረ-ገጾች",
    "Saved projects": "የተቀመጡ ፕሮጀክቶች",
    "Create website": "ድረ-ገጽ ፍጠር",
    "Saved locally": "በአካባቢ ተቀምጧል",
    "Tablet": "ታብሌት",
    "Choose a category and follow guided checks to find the next step.": "ምድብ ይምረጡ እና ቀጣይ እርምጃውን ለማግኘት የተመራ ምርመራዎችን ይከተሉ።",
    "Choose the affected": "የተጎዳውን",
    "area.": "አካባቢ ይምረጡ።",
    "AsterPlatform": "AsterPlatform",
    "M365": "M365",
    "CRS": "CRS",
    "CRM": "CRM",
    "TAX": "TAX",
    "WEB": "WEB",
    "Portfolio": "የስራ ምሳሌዎች",
    "Resource Center": "የግብዓት ማዕከል",
    "Resources": "ሀብቶች",
    "Guides, checklists, templates and working documents for Microsoft 365, AI, automation, IT support and websites.": "ለMicrosoft 365፣ AI፣ አውቶሜሽን፣ IT ድጋፍ እና ድር ጣቢያዎች መመሪያዎች፣ የማረጋገጫ ዝርዝሮች፣ ቅጦች እና የስራ ሰነዶች።",
    "A practical workflow for piloting AI with clear review and controls.": "ግልጽ ግምገማ እና መቆጣጠሪያ ያለው የAI ሙከራ ተግባራዊ ስራ ፍሰት።",
    "Assess data, workflows, people, governance and value before a pilot.": "ከሙከራ በፊት መረጃን፣ የስራ ፍሰቶችን፣ ሰዎችን፣ አስተዳደርን እና እሴትን ይገምግሙ።",
    "Rank repetitive processes by impact, readiness and implementation effort.": "ተደጋጋሚ ሂደቶችን በተጽዕኖ፣ በዝግጁነት እና በትግበራ ጥረት ይዘርዝሩ።",
    "Move from discovery and prioritization to delivery and improvement.": "ከግኝት እና ቅድሚያ ወደ ማድረስ እና ማሻሻያ ይቀይሩ።",
    "A concise overview of AsterIT services and delivery principles.": "የAsterIT አገልግሎቶች እና የማድረስ መርሆዎች አጭር እይታ።",
    "Guide · AI Adoption": "መመሪያ · የAI አቀባበል",
    "Checklist · AI Readiness": "የማረጋገጫ ዝርዝር · የAI ዝግጁነት",
    "Planning tool": "የእቅድ መሳሪያ",
    "Courses & Training": "ኮርሶችና ስልጠና",
    "Privacy": "ግላዊነት",
    "Terms": "ውሎች",
    "About": "ስለ እኛ",
    "Contact": "ያግኙን",
    "Practical expertise for": "ተግባራዊ እውቀት ለ",
    "real business needs.": "እውነተኛ የንግድ ፍላጎቶች።",
    "Practical courses for": "ተግባራዊ ኮርሶች ለ",
    "real digital skills.": "እውነተኛ ዲጂታል ችሎታዎች።",
    "Projects and concepts built": "የተሰሩ ፕሮጀክቶችና ሀሳቦች",
    "with purpose.": "በዓላማ ከፍ ያሉ።",
    "Let’s talk": "እንወያይ",
    "Let’s talk ↗": "እንወያይ ↗",
    "Read guide ↗": "መመሪያ ያንብቡ ↗",
    "Read checklist ↗": "የማረጋገጫ ዝርዝር ያንብቡ ↗",
    "Read template ↗": "ቅጽ ያንብቡ ↗",
    "Read overview ↗": "አጠቃላይ እይታ ያንብቡ ↗",
    "Read document ↗": "ሰነድ ያንብቡ ↗",
    "Read library ↗": "ቤተ-መጻሕፍት ያንብቡ ↗",
    "Download ↓": "አውርድ ↓",
    "Request a quote": "የዋጋ ጥያቄ",
    "Book consultation": "የምክክር ቀጠሮ",
    "YOUR DIGITAL PARTNER IN ETHIOPIA": "በኢትዮጵያ የዲጂታል አጋርዎ",
    "Technology that moves ": "ንግድዎን ወደፊት የሚያራምድ ",
    "your business": "ንግድዎ",
    " forward.": "ቴክኖሎጂ።",
    "We bring Microsoft 365, AI, automation, web development, training and practical IT support together to solve real business problems.": "ለእውነተኛ የንግድ ችግሮች Microsoft 365፣ AI፣ አውቶሜሽን፣ ድር ልማት፣ ስልጠና እና ተግባራዊ የIT ድጋፍን አንድ ላይ እናገናኛለን።",
    "Explore services": "አገልግሎቶችን ይመልከቱ",
    "Explore our work": "ስራዎቻችንን ይመልከቱ",
    "Thoughtful by design.": "በጥንቃቄ የተነደፈ።",
    "Practical from day one.": "ከመጀመሪያው ቀን ጀምሮ ተግባራዊ።",
    "PROJECT OVERVIEW": "የፕሮጀክት አጠቃላይ እይታ",
    "Good morning, team": "እንደምን አደራችሁ፣ ቡድን",
    "Your next big idea.": "ቀጣዩ ትልቅ ሀሳብዎ።",
    "Project progress": "የፕሮጀክት ሂደት",
    "On track": "በመርሃ ግብሩ ላይ",
    "Updated just now": "አሁን ተዘምኗል",
    "A PARTNER FOR PROGRESS": "ለእድገት አጋር",
    "Technology is only valuable when people can understand it, use it, and benefit from it.": "ቴክኖሎጂ እውነተኛ ጠቀሜታ የሚኖረው ሰዎች ሊረዱት፣ ሊጠቀሙበትና ከእሱ ተጠቃሚ ሊሆኑ ሲችሉ ብቻ ነው።",
    "From your first question to a complete solution, we bring strategy, design, implementation and support together in one practical team.": "ከመጀመሪያው ጥያቄ እስከ የተሟላ መፍትሄ፣ ስትራቴጂን፣ ዲዛይንን፣ ትግበራን እና ድጋፍን በአንድ ተግባራዊ ቡድን እናጣምራለን።",
    "Get to know us": "ስለ እኛ ይወቁ",
    "WHAT WE DO": "የምናደርገው",
    "The right expertise.": "ዘርፍ-ተኮር አገልግሎቶች።",
    "One connected team.": "በቅንጅት የሚሠራ አንድ ቡድን።",
    "Practical digital services for organizations that need clarity, reliability and measurable progress.": "ግልጽነት፣ አስተማማኝነት እና ሊለካ የሚችል እድገት ለሚፈልጉ ድርጅቶች ተግባራዊ ዲጂታል አገልግሎቶች።",
    "Microsoft 365": "Microsoft 365",
    "Setup, migration, Teams, SharePoint, OneDrive, security and Copilot integration.": "ማዋቀር፣ ማዛወር፣ Teams፣ SharePoint፣ OneDrive፣ ደህንነት እና Copilot ውህደት።",
    "AI & automation": "AIና አውቶሜሽን",
    "Copilot, AI productivity, workflow automation, agents and prompt engineering.": "Copilot፣ AI ምርታማነት፣ የስራ ሂደት አውቶሜሽን፣ ኤጀንቶች እና ፕሮምፕት ንድፍ።",
    "Web development": "የድር ልማት",
    "Responsive websites, portals and digital products designed around real users.": "ለእውነተኛ ተጠቃሚዎች የተነደፉ ተጠቃሚ-ተኮር ድረ-ገጾች፣ ፖርታሎች እና ዲጂታል ምርቶች።",
    "IT support": "የIT ድጋፍ",
    "Remote support, troubleshooting, device setup, help desk and IT consulting.": "የርቀት ድጋፍ፣ ችግር መፍታት፣ መሳሪያ ማዋቀር፣ የረዳት ዳስክ እና የIT ምክክር።",
    "Learn more": "ተጨማሪ ይመልከቱ",
    "Learn more ↗": "ተጨማሪ ይመልከቱ ↗",
    "SERVICES": "አገልግሎቶች",
    "WHAT WE PROVIDE": "የምንሰጠው",
    "Focused services.": "ዘርፍ-ተኮር አገልግሎቶች።",
    "Each service is scoped to the organization, users and expected outcome.": "እያንዳንዱ አገልግሎት ከድርጅቱ፣ ከተጠቃሚዎቹ እና ከሚጠበቀው ውጤት ጋር ይገበራል።",
    "AI assistants, workflow automation, agents, prompt design and practical adoption.": "AI ረዳቶች፣ የስራ ሂደት አውቶሜሽን፣ ኤጀንቶች፣ ፕሮምፕት ዲዛይን እና ተግባራዊ አቀባበል።",
    "Responsive, accessible business websites and practical digital products.": "ተስማሚ እና ተደራሽ የንግድ ድረ-ገጾች እና ተግባራዊ ዲጂታል ምርቶች።",
    "Visual identity, presentation design, social media assets and brand materials.": "የእይታ መለያ፣ የማቅረቢያ ዲዛይን፣ የማህበራዊ ሚዲያ ንብረቶች እና የብራንድ ነገሮች።",
    "IT Support & Managed Services": "IT ድጋፍና የተዳደረ አገልግሎት",
    "HOW ENGAGEMENTS WORK": "ስራው እንዴት እንደሚሰራ",
    "Scope first.": "መጀመሪያ ወሰን።",
    "Delivery with clarity.": "በግልጽነት ማድረስ።",
    "Discuss the need": "ፍላጎቱን ይወያዩ",
    "Confirm scope and responsibilities": "ወሰንን እና ኃላፊነቶችን ያረጋግጡ",
    "Receive a tailored quotation": "የተገበረ የዋጋ ጥያቄ ይቀበሉ",
    "See services & pricing": "አገልግሎቶችን እና ዋጋውን ይመልከቱ",
    "ASTERIT ACADEMY": "የASTERIT አካዳሚ",
    "COURSE CATALOGUE": "የኮርስ ዝርዝር",
    "Learn practical skills.": "ተግባራዊ ችሎታዎችን ይማሩ።",
    "Apply them at work.": "በስራ ላይ ይጠቀሙ።",
    "Individual and team courses for Microsoft 365, AI, productivity, IT support and cybersecurity.": "ለግለሰቦችና ለቡድኖች የMicrosoft 365፣ AI፣ ምርታማነት፣ IT ድጋፍ እና ሳይበር ደህንነት ኮርሶች።",
    "COURSE REGISTRATION": "የኮርስ ምዝገባ",
    "Choose a course.": "ኮርስ ይምረጡ።",
    "Confirm availability.": "ተገኝነትን ያረጋግጡ።",
    "Select a course": "ኮርስ ይምረጡ",
    "Confirm schedule and payment": "መርሃ ግብርን እና ክፍያን ያረጋግጡ",
    "OUR WORK": "ስራዎቻችን",
    "Projects and concepts built": "የተሰሩ ፕሮጀክቶችና ሀሳቦች",
    "with purpose.": "በዓላማ ተሰርተዋል።",
    "SELECTED WORK": "የተመረጡ ስራዎች",
    "Concepts and prototypes.": "ሀሳቦችና ፕሮቶታይፖች።",
    "Clearly labelled.": "በግልጽ የተለዩ።",
    "These examples show directions and ideas, not claimed client outcomes.": "እነዚህ ምሳሌዎች አቅጣጫዎችንና ሀሳቦችን ያሳያሉ፤ የደንበኛ ውጤቶች አይደሉም።",
    "WHY ASTERIT": "ለምን ASTERIT",
    "OUR PURPOSE": "ዓላማችን",
    "WHAT GUIDES US": "የሚመራን",
    "Vision, mission and values.": "ራዕይ፣ ተልዕኮ እና እሴቶች።",
    "OUR WORK": "ስራዎቻችን",
    "Products": "ምርቶች",
    "Training": "ስልጠና",
    "View all services": "ሁሉንም አገልግሎቶች ይመልከቱ",
    "DIGITAL PRODUCTS": "ዲጂታል ምርቶች",
    "Purposeful tools.": "በዓላማ የተሰሩ መሳሪያዎች።",
    "Built for real work.": "ለተግባራዊ ስራ የተገነቡ።",
    "Explore AsterIT concepts, prototypes and products with an honest status for every project.": "የእያንዳንዱ ፕሮጀክት የአሁን ሁኔታ በግልጽ የተገለጸበትን የAsterIT ሀሳቦችን፣ ፕሮቶታይፖችን እና ምርቶችን ይመልከቱ።",
    "ASTERIT ACADEMY": "የASTERIT አካዳሚ",
    "Practical learning.": "ተግባራዊ ትምህርት።",
    "Built for real roles.": "ለተግባራዊ ሚናዎች የተገነባ።",
    "Bilingual, practical courses for individuals and teams.": "ለግለሰቦችና ለቡድኖች የሁለት ቋንቋ ተግባራዊ ስልጠናዎች።",
    "Microsoft 365 Essentials": "Microsoft 365 መሰረታዊ",
    "AI Fundamentals": "AI መሰረታዊ",
    "Copilot Essentials": "Copilot መሰረታዊ",
    "Cybersecurity Awareness": "የሳይበር ደህንነት ግንዛቤ",
    "View course": "ኮርስ ይመልከቱ",
    "View courses": "ኮርሶችን ይመልከቱ",
    "View course ↗": "ኮርስ ይመልከቱ ↗",
    "Focused bilingual training for individuals and teams. Choose a course, review the learning outcomes and register your interest.": "ለግለሰቦችና ለቡድኖች የሁለት ቋንቋ ስልጠና። ኮርስ ይምረጡ፣ የትምህርት ውጤቶችን ይገምግሙ እና የምዝገባ ፍላጎትዎን ይላኩ።",
    "AI concepts, responsible use and practical business applications.": "የAI ፅንሰ-ሀሳቦች፣ ኃላፊነት ያለው አጠቃቀም እና ተግባራዊ የንግድ አጠቃቀሞች።",
    "Drafting, summarizing, analyzing and working efficiently with Copilot.": "በCopilot መጻፍ፣ ማጠቃለል፣ መተንተን እና በብቃት መስራት።",
    "Improve document management, online collaboration and daily workflows.": "የሰነድ አስተዳደርን፣ የኦንላይን ትብብርን እና ዕለታዊ ስራ ፍሰቶችን ያሻሽሉ።",
    "Ticket handling, troubleshooting and customer support basics.": "የቲኬት አያያዝ፣ ችግር መፍታት እና የደንበኛ ድጋፍ መሰረታዊ ነገሮች።",
    "Device enrollment, policy basics, app deployment and endpoint security.": "የመሳሪያ ምዝገባ፣ የፖሊሲ መሰረታዊነት፣ አፕሊኬሽን ማሰማራት እና የመጨረሻ መሳሪያ ደህንነት።",
    "Chat, meetings, channels, files and everyday collaboration.": "ውይይት፣ ስብሰባዎች፣ ጣቢያዎች፣ ፋይሎች እና ዕለታዊ ትብብር።",
    "Email, calendar, contacts and professional communication.": "ኢሜይል፣ ቀን መቁጠሪያ፣ እውቂያዎች እና የሙያ ግንኙነት።",
    "Safer accounts, devices, data and remote work practices.": "ደህንነታቸው የተጠበቁ መለያዎች፣ መሳሪያዎች፣ መረጃ እና የርቀት ስራ አሰራሮች።",
    "Browse all courses": "ሁሉንም ኮርሶች ይመልከቱ",
    "RESOURCE CENTER": "የግብዓት ማዕከል",
    "DIRECT CONTACT": "በቀጥታ ያግኙን",
    "CONTACT": "እውቂያ",
    "AsterIT helps organizations improve digital systems, collaboration, automation, web presence and technical support.": "AsterIT ድርጅቶች ዲጂታል ሥርዓቶቻቸውን፣ የሥራ ትብብራቸውን፣ የሥራ ሂደቶችን በቀልጣፋ መንገድ የማከናወን አቅማቸውን፣ የድረ-ገጽ መገኘታቸውን እና የቴክኒክ ድጋፍ አገልግሎታቸውን እንዲያሻሽሉ ይረዳል።",
    "Focused bilingual training for individuals and teams. Choose a course, review the learning outcomes and register your interest.": "ለግለሰቦችና ለቡድኖች የተኮሩ የሁለት ቋንቋ ስልጠናዎች። ኮርስ ይምረጡ፣ የትምህርት ውጤቶችን ይገምግሙ እና የምዝገባ ፍላጎትዎን ይላኩ።",
    "A transparent view of AsterIT prototypes, internal work and illustrative concept directions.": "የAsterIT ፕሮቶታይፖች፣ የውስጥ ስራዎች እና የምሳሌ ሀሳብ አቅጣጫዎች ግልጽ እይታ።",
    "AsterIT is an independent digital team with a clear belief: technology creates real value when it starts with people.": "AsterIT ቴክኖሎጂ ከሰዎች ሲጀምር እውነተኛ እሴት የሚፈጥር በግልጽ እምነት ያለው ገለልተኛ የዲጂታል ቡድን ነው።",
    "Practical resources for ": "ተግባራዊ ሀብቶች ለ",
    "your next step.": "ቀጣዩ እርምጃዎ።",
    "Browse resources": "ሀብቶችን ይመልከቱ",
    "Ask for help": "እገዛ ይጠይቁ",
    "Let’s discuss ": "እንወያይ ",
    "Let’s discuss": "እንወያይ",
    "Start a conversation": "ውይይት ይጀምሩ",
    "Call AsterIT": "AsterITን ይደውሉ",
    "Practical resources for": "ተግባራዊ ሀብቶች ለ",
    "your next step.": "ቀጣዩ እርምጃዎ።",
    "All resources": "ሁሉም ሀብቶች",
    "Guides": "መመሪያዎች",
    "Checklists": "የማረጋገጫ ዝርዝሮች",
    "Templates": "ቅጦች",
    "Documents": "ሰነዶች",
    "A CLEARER WAY FORWARD": "ግልጽ የሚያስተናግድ መንገድ",
    "Small enough to care.": "ለመጨነቅ የሚበጅ አነስተኛ ቡድን።",
    "Ready to make progress.": "እድገት ለማምጣት ዝግጁ።",
    "WHY ASTERIT": "ለምን AsterIT",
    "Technology is the tool.": "ቴክኖሎጂ መሳሪያ ነው።",
    "People are the point.": "ዋናው ሰው ነው።",
    "LET’S MAKE SOMETHING MATTER": "ትርጉም ያለው ነገር እንፍጠር",
    "Have a good idea?": "ጥሩ ሀሳብ አለዎት?",
    "Let’s talk it through.": "እንወያይበት።",
    "Start a conversation": "ውይይት ይጀምሩ",
    "Request a tailored quotation or book a consultation.": "የተገበረ የዋጋ ጥያቄ ይጠይቁ ወይም ምክክር ይያዙ።",
    "Email:": "ኢሜይል:",
    "Phone:": "ስልክ:",
    "WhatsApp:": "WhatsApp:",
    "What happens next?": "ቀጥሎ ምን ይከሰታል?",
    "We review your request.": "ጥያቄዎን እንገምግማለን።",
    "We contact you by email.": "በኢሜይል እናነጋግርዎታለን።",
    "We discuss your goals.": "ስለ ግቦችዎ እንወያይበታለን።",
    "We prepare a tailored proposal.": "ለእርስዎ የተገበረ ሀሳብ እናዘጋጃለን።",
    "EXPLORE": "ይመልከቱ",
    "GET STARTED": "ይጀምሩ",
    "Back to top": "ወደ ላይ ይመለሱ",
    "Thoughtful technology.": "በጥንቃቄ የተሰራ ቴክኖሎጂ።",
    "Real progress.": "እውነተኛ እድገት።",
    "Choose a service.": "አገልግሎት ይምረጡ።",
    "Plan with clarity.": "በግልጽነት ያቅዱ።",
    "Explore AsterIT services and training, then request a tailored scope and quotation.": "የAsterIT አገልግሎቶችን እና ስልጠናዎችን ይመልከቱ፣ ከዚያ የተገበረ የስራ ወሰን እና ዋጋ ይጠይቁ።",
    "TECHNOLOGY SERVICES": "የቴክኖሎጂ አገልግሎቶች",
    "What we can help you do.": "እንዴት ልንረዳዎ እንችላለን",
    "Each engagement is scoped to the organization, users and expected outcome. Pricing is confirmed by quotation.": "እያንዳንዱ ስራ ከድርጅቱ፣ ከተጠቃሚዎች እና ከሚጠበቀው ውጤት ጋር ይገበራል። ዋጋው በተለየ የዋጋ ጥያቄ ይረጋገጣል።",
    "TRAINING": "ስልጠና",
    "Courses for real skills.": "ለተግባራዊ ችሎታዎች ኮርሶች።",
    "Practical individual and team courses. Registration and availability are confirmed directly with AsterIT.": "ለግለሰቦችና ለቡድኖች ተግባራዊ ኮርሶች። ምዝገባና ተገኝነት በቀጥታ ከAsterIT ጋር ይረጋገጣል።",
    "REQUEST, REGISTER OR PAY": "ጥያቄ፣ ምዝገባ ወይም ክፍያ",
    "From request to tailored proposal.": "ከጥያቄ እስከ የተገበረ ሀሳብ።",
    "Request service or course": "አገልግሎት ወይም ኮርስ ይጠይቁ",
    "Confirm scope, timing and availability": "ወሰን፣ ጊዜ እና ተገኝነት ያረጋግጡ",
    "Receive quotation and payment instructions": "የዋጋ ጥያቄን እና የክፍያ መመሪያዎችን ይቀበሉ"
    ,"AI Starter Guide": "AI የመጀመሪያ መመሪያ",
    "Microsoft 365 Readiness": "Microsoft 365 ዝግጁነት",
    "A practical way to identify safe, valuable AI use cases for small businesses.": "ለአነስተኛ ንግዶች ደህንነቱ የተጠበቀ እና እሴት የሚፈጥር AI አጠቃቀምን የሚያሳይ ተግባራዊ መመሪያ።",
    "Questions to review before setup or migration.": "ከማዋቀር ወይም ከማዛወር በፊት የሚገመገሙ ጥያቄዎች።",
    "Simple controls for accounts, devices and data.": "ለመለያዎች፣ መሳሪያዎች እና መረጃ ቀላል የደህንነት እርምጃዎች።",
    "Website Launch Checklist": "የድር ጣቢያ ማስጀመሪያ የማረጋገጫ ዝርዝር",
    "Review content, accessibility, SEO and operations before launch.": "ከመለቀቅ በፊት ይዘትን፣ ተደራሽነትን፣ SEOን እና የስራ አሰራርን ይገምግሙ።",
    "IT Support Request": "የIT ድጋፍ ጥያቄ",
    "Capture the information needed to diagnose an issue clearly.": "ችግርን ለመለየት የሚያስፈልገውን መረጃ በግልጽ ይመዝግቡ።",
    "AI Adoption Guide": "የAI አቀባበል መመሪያ",
    "AI Readiness Checklist": "የAI ዝግጁነት የማረጋገጫ ዝርዝር",
    "Automation Opportunity Map": "የአውቶሜሽን እድል ካርታ",
    "Digital Project Brief": "የዲጂታል ፕሮጀክት አጭር ገለጻ",
    "Digital Transformation Roadmap": "የዲጂታል ለውጥ መርሃ ግብር",
    "AsterIT Service Overview": "የAsterIT አገልግሎት አጠቃላይ እይታ",
    "AI Prompt Library": "የAI ፕሮምፕት ቤተ-መጻሕፍት",
    "Reusable prompt patterns for research, analysis, drafting and team workflows.": "ለምርምር፣ ለትንተና፣ ለንድፍ ጽሁፍ እና ለቡድን ስራ የሚጠቀሙባቸው ፕሮምፕት ንድፎች።",
    "Read guide": "መመሪያ ያንብቡ",
    "Read checklist": "የማረጋገጫ ዝርዝር ያንብቡ",
    "Read template": "ቅጽ ያንብቡ",
    "Read overview": "አጠቃላይ እይታ ያንብቡ",
    "Read document": "ሰነድ ያንብቡ",
    "Read library": "ቤተ-መጻሕፍት ያንብቡ",
    "Download": "አውርድ",
    "Microsoft 365 Solutions": "Microsoft 365 መፍትሄዎች",
    "AI & Automation": "AIና አውቶሜሽን",
    "Web Design & Development": "የድር ዲዛይንና ልማት",
    "Graphic Design & Branding": "ግራፊክ ዲዛይንና ብራንዲንግ",
    "IT Support": "የIT ድጋፍ",
    "Courses for real skills.": "ለተግባራዊ ችሎታዎች ኮርሶች።",
    "Register interest": "ምዝገባ ፍላጎት",
    "Home": "መነሻ",
    "Portfolio": "የስራ ምሳሌዎች",
    "Online IT Courses": "የኦንላይን IT ኮርሶች",
    "Our Work": "ስራዎቻችን",
    "Our work": "ስራዎቻችን",
    "Book Consultation": "የምክክር ቀጠሮ",
    "Become a Client": "ደንበኛ ይሁኑ",
    "Request Quote": "የዋጋ ጥያቄ",
    "Send request": "ጥያቄ ላክ",
    "Send request →": "ጥያቄ ላክ →",
    "Register for this course": "ለዚህ ኮርስ ይመዝገቡ",
    "What you will learn": "ምን እንደሚማሩ",
    "Make digital work clear, useful and manageable.": "ዲጂታል ስራን ግልጽ፣ ተግባራዊ እና ቀላል ያድርጉ።",
    "AsterIT helps organizations understand what to build, choose the right approach and work with technology in a way that supports people and progress.": "AsterIT ድርጅቶች ምን እንደሚገነቡ፣ ትክክለኛውን አቀራረብ እንዴት እንደሚመርጡ እና ሰዎችንና እድገትን ለማገዝ ቴክኖሎጂን እንዴት እንደሚጠቀሙ እንዲረዱ ይረዳል።",
    "WHAT GUIDES US": "የሚመራን",
    "Vision, mission and values.": "ራዕይ፣ ተልዕኮ እና እሴቶች።",
    "Vision": "ራዕይ",
    "Vision, mission and ": "ራዕይ፣ ተልዕኮ እና ",
    "values.": "እሴቶች።",
    "Vision, mission and values.": "ራዕይ፣ ተልዕኮ እና እሴቶች።",
    "ASTERIT • BUILT WITH PURPOSE •": "ASTERIT • በዓላማ የተሰራ •",
    "Organizations across Ethiopia and beyond use technology confidently, responsibly and effectively.": "በኢትዮጵያ እና ከዚያ በላይ ያሉ ድርጅቶች ቴክኖሎጂን በእምነት፣ በኃላፊነት እና በብቃት ይጠቀሙ።",
    "Mission": "ተልዕኮ",
    "Turn complex digital opportunities into clear decisions, practical solutions and sustainable capability.": "ውስብስብ ዲጂታል እድሎችን ወደ ግልጽ ውሳኔዎች፣ ተግባራዊ መፍትሄዎች እና ዘላቂ ችሎታ ይለውጡ።",
    "Clarity": "ግልጽነት",
    "Make the complicated understandable and keep scope, decisions and responsibilities visible.": "ውስብስቡን ሊታወቅ የሚችል ያድርጉ እና ወሰንን፣ ውሳኔዎችን እና ኃላፊነቶችን ግልጽ ያድርጉ።",
    "Partnership": "አጋርነት",
    "Work openly with clients and teams, with people involved in every important decision.": "ከደንበኞች እና ቡድኖች ጋር በግልጽ ይስሩ፣ ሰዎች በእያንዳንዱ አስፈላጊ ውሳኔ ውስጥ ይካተቱ።",
    "HOW WE WORK": "እንዴት እንደምንሰራ",
    "Listen closely.": "በጥንቃቄ እንሰማ።",
    "Improve continuously.": "በተከታታይ እናሻሽል።",
    "We start with the problem, involve users, document decisions and deliver practical progress without hiding uncertainty.": "ችግሩን እናጠናዋለን፣ ተጠቃሚዎችን እናሳትፍ፣ ውሳኔዎችን እናስቀምጣለን እና እርግጠኛ ካልሆነ ሁኔታ ሳንደብቅ ተግባራዊ እድገት እናድርሳለን።",
    "Customer value": "የደንበኛ እሴት",
    "Next step": "ቀጣይ እርምጃ",
    "Related resources": "ተዛማጅ ሀብቶች",
    "Final scope and pricing are confirmed after requirements review.": "የመጨረሻው ወሰንና ዋጋ ከፍላጎት ግምገማ በኋላ ይረጋገጣል።",
    "Describe your requirements. AsterIT will clarify scope, assumptions and prepare a tailored quotation.": "ፍላጎቶችዎን ይግለጹ። AsterIT ወሰኑን፣ ግምቶችንና የተገባ የዋጋ ጥያቄን ያቀራል።",
    "Direct-file mode: submitting opens your email application.": "የቀጥታ ፋይል ሁነታ: ሲላክ የኢሜይል መተግበሪያዎን ይከፍታል።",
    "Submitting opens a prepared email draft in your email application.": "መላክ በኢሜይል መተግበሪያዎ የተዘጋጀ ረቂቅ ይከፍታል።",
    "Submitting opens a prepared email draft in your email application. You review and press Send.": "መላክ በኢሜይል መተግበሪያዎ የተዘጋጀ ረቂቅ ይከፍታል። ይገምግሙና መላክን ይጫኑ።",
    "Full name": "ሙሉ ስም",
    "Full name *": "ሙሉ ስም *",
    "Email address": "የኢሜይል አድራሻ",
    "Email address *": "የኢሜይል አድራሻ *",
    "Organization": "ድርጅት",
    "Phone (optional)": "ስልክ (አማራጭ)",
    "Service": "አገልግሎት",
    "Service *": "አገልግሎት *",
    "Course": "ኮርስ",
    "Course *": "ኮርስ *",
    "Product": "ምርት",
    "Tell us about your needs": "ስላሉዎት ፍላጎቶች ይንገሩን",
    "Tell us about your needs *": "ስላሉዎት ፍላጎቶች ይንገሩን *",
    "I agree that AsterIT may use this information to respond to my request.": "AsterIT ይህን መረጃ ጥያቄዬን ለመመለስ እንዲጠቀም እስማማለሁ።",
    "Choose a service": "አገልግሎት ይምረጡ",
    "Choose a course": "ኮርስ ይምረጡ",
    "Choose a product": "ምርት ይምረጡ",
    "What can we help with?": "በምን ልንረዳዎ?",
    "What can we help with? *": "በምን ልንረዳዎ? *",
    "A little about your project *": "ስለ ፕሮጀክትዎ ትንሽ ይንገሩን *",
    "Fields marked * are required.": "* የተለዩ መስኮች መሙላት አለባቸው።",
    "Continue by email": "በኢሜይል ይቀጥሉ",
    "Send quotation request": "የዋጋ ጥያቄ ላክ",
    "Send registration interest": "የምዝገባ ፍላጎት ላክ",
    "Send client request": "የደንበኛ ጥያቄ ላክ",
    "Send product interest": "የምርት ፍላጎት ላክ",
    "Course Registration": "የኮርስ ምዝገባ",
    "Request Quote": "የዋጋ ጥያቄ",
    "Request quote": "የዋጋ ጥያቄ",
    "Become a Client": "ደንበኛ ይሁኑ",
    "Register Interest": "የምዝገባ ፍላጎት",
    "In Development": "በልማት ላይ",
    "Prototype": "ፕሮቶታይፕ",
    "Concept": "ሀሳብ",
    "Future Service": "የመጪ አገልግሎት",
    "Coming Soon": "በቅርቡ",
    "Learn more": "ተጨማሪ ይመልከቱ",
    "Learn more →": "ተጨማሪ ይመልከቱ →",
    "View course": "ኮርስ ይመልከቱ",
    "View course →": "ኮርስ ይመልከቱ →",
    "View Project →": "ፕሮጀክት ይመልከቱ →",
    "Portfolio": "የስራ ምሳሌዎች",
    "AsterIT Portfolio": "የAsterIT የስራ ምሳሌዎች",
    "Every project is labelled with its honest current status.": "እያንዳንዱ ፕሮጀክት በአሁኑ የእውነት ሁኔታ ይለያል።",
    "Internal Project": "የውስጥ ፕሮጀክት",
    "AsterIT Platform": "የAsterIT መድረክ",
    "KlipsBuilder Product Concept": "የKlipsBuilder ምርት ሀሳብ",
    "Aster CRM Prototype": "የAster CRM ፕሮቶታይፕ",
    "Digital Products": "ዲጂታል ምርቶች",
    "AsterIT Digital Products": "የAsterIT ዲጂታል ምርቶች",
    "Status": "ሁኔታ",
    "Planned capabilities": "የታቀዱ ችሎታዎች",
    "Register Interest": "ምዝገባ ፍላጎት",
    "This label reflects the current development stage; the product is not represented as a fully available service.": "ይህ ምልክት የአሁኑን ልማት ደረጃ ያሳያል፤ ምርቱ ሙሉ በሙሉ የተገኘ አገልግሎት አይደለም።",
    "Use the form to register interest. This does not confirm availability, price or delivery date.": "ፍላጎትዎን ለመመዝገብ ቅጹን ይጠቀሙ። ይህ ተገኝነትን፣ ዋጋን ወይም የማድረስ ቀን አያረጋግጥም።",
    "Course catalogue": "የኮርስ ዝርዝር",
    "Technology services": "የቴክኖሎጂ አገልግሎቶች",
    "Training programmes": "የስልጠና መርሃ ግብሮች",
    "How pricing works": "ዋጋ እንዴት እንደሚወሰን",
    "Tell us what you need": "ምን እንደሚፈልጉ ይንገሩን",
    "We clarify scope and assumptions": "ወሰንና ግምቶችን እናብራራለን",
    "You receive a tailored quotation": "የተገበረ የዋጋ ጥያቄ ይቀበላሉ",
    "Work starts after written approval": "ስራው በጽሁፋዊ ማጽደቅ በኋላ ይጀምራል",
    "Privacy notice": "የግላዊነት ማስታወቂያ",
    "Terms": "ውሎች",
    "Privacy": "ግላዊነት",
    "How AsterIT handles information submitted through this website.": "AsterIT በዚህ ድረ-ገጽ የተላከውን መረጃ እንዴት እንደሚጠቀም።",
    "AsterIT uses submitted contact information only to respond to requests, prepare quotations and manage service or training enquiries. Information is handled carefully and is not published on the website.": "AsterIT የተላከውን የመገናኛ መረጃ ጥያቄዎችን ለመመለስ፣ የዋጋ ጥያቄዎችን ለማዘጋጀትና የአገልግሎት ወይም የስልጠና ጥያቄዎችን ለማስተዳደር ብቻ ይጠቀማል። መረጃው በጥንቃቄ ይያዛል እና በድረ-ገጹ አይለቀቅም።",
    "Important conditions for this website and our services.": "ለዚህ ድረ-ገጽ እና አገልግሎቶቻችን አስፈላጊ ውሎች።",
    "Automatic scope drafts are not binding quotations or contracts. Services begin only after written scope, pricing and approval. Product roadmap items are labelled by status and are not promised as available functionality.": "በራስ-ሰር የሚዘጋጁ የስራ ወሰኖች ህጋዊ የዋጋ ጥያቄ ወይም ውል አይደሉም። አገልግሎቶች በጽሁፋዊ ወሰን፣ ዋጋ እና ማጽደቅ በኋላ ብቻ ይጀምራሉ። የምርት እቅድ እቃዎች በሁኔታ ይለያያሉ እና የተገኙ ተግባራት አይደሉም።",
    "Empowering growth through technology, training and innovation.": "በቴክኖሎጂ፣ ስልጠና እና ፈጠራ እድገትን እናበረታለን።",
    "Thoughtful technology. Real progress.": "በጥንቃቄ የተሰራ ቴክኖሎጂ። እውነተኛ እድገት።",
    "© 2026 AsterIT": "© 2026 AsterIT",
    "AI-assisted video and marketing content": "AI-ነክ ቪዲዮ እና ግብይት ይዘት",
    "Customer and lead management prototype": "የደንበኛ እና መሪ አስተዳደር ፕሮቶታይፕ",
    "Website Builder": "የድር ጣቢያ ገንቢ",
    "KlipsBuilder": "KlipsBuilder",
    "Aster CRM": "Aster CRM",
    "Book consultation ↗": "የምክክር ቀጠሮ ↗",
    "Request quote ↗": "የዋጋ ጥያቄ ↗",
    "Made for people": "ለሰዎች የተሰራ",
    "Ready for what’s next": "ለቀጣዩ ዝግጁ",
    "AI VIDEO CREATION": "AI የቪዲዮ ፈጠራ",
    "CUSTOMER WORKSPACE": "የደንበኛ ስራ ቦታ",
    "Customers,": "ደንበኞች",
    "in control.": "በቁጥጥር ውስጥ",
    "Tasks · Follow-ups": "ስራዎች · ክትትል",
    "AI WEBSITE CREATION": "AI የድር ጣቢያ ፈጠራ",
    "Template-driven website creation": "በቅጽ የተመራ የድር ጣቢያ ፈጠራ",
    "Explore digital products": "ዲጂታል ምርቶችን ይመልከቱ",
    "Published resources": "የታተሙ ሀብቶች",
    "Open full Resource Center": "ሙሉ የግብዓት ማዕከል ይክፈቱ",
    "Your name *": "ስምዎ *",
    "Something else": "ሌላ ነገር",
    "I agree that AsterIT may use this information to respond.": "AsterIT ይህን መረጃ ጥያቄዬን ለመመለስ እንዲጠቀም እስማማለሁ።",
    "Submitting opens a prepared email draft. You review and press Send.": "መላክ የተዘጋጀ የኢሜይል ረቂቅ ይከፍታል። ይገምግሙና መላክን ይጫኑ።",
    "We listen closely, work openly and make practical technology easier to understand and use.": "በጥንቃቄ እናዳምጣለን፣ በግልጽነት እንሰራለን እና ተግባራዊ ቴክኖሎጂን ለመረዳትና ለመጠቀም ቀላል እናደርጋለን።",
    "Clarity over complexity": "ግልጽነት ከውስብስብነት ይበልጣል",
    "We make the complicated manageable.": "ውስብስቡን ሊታወቅ የሚችል እናደርጋለን።",
    "Partnership over hand-offs": "አጋርነት ከማስተላለፍ ይበልጣል",
    "Your team is part of the team.": "ቡድንዎ የቡድናችን አካል ነው።",
    "Progress over perfection": "እድገት ከፍጽምና ይበልጣል",
    "We learn, improve and keep moving.": "እንማራለን፣ እናሻሽላለን እና እንቀጥላለን።",
    "Guide · 6 steps": "መመሪያ · 6 ደረጃዎች",
    "Checklist · Microsoft 365": "የማረጋገጫ ዝርዝር · Microsoft 365",
    "Checklist · Security": "የማረጋገጫ ዝርዝር · ደህንነት",
    "Checklist · Web": "የማረጋገጫ ዝርዝር · ድር",
    "Template · IT support": "ቅጽ · IT ድጋፍ",
    "Guide · Automation": "መመሪያ · አውቶሜሽን",
    "Template · Editable": "ቅጽ · ሊታረም የሚችል",
    "Guide · Strategy": "መመሪያ · ስትራቴጂ",
    "Template · AI": "ቅጽ · AI",
    "Planning tool": "የእቅድ መሳሪያ",
    "Document · AsterIT": "ሰነድ · AsterIT",
    "Guides, checklists, templates and working documents for Microsoft 365, AI, IT support and website projects.": "ለMicrosoft 365፣ AI፣ IT ድጋፍ እና የድር ጣቢያ ፕሮጀክቶች መመሪያዎች፣ የማረጋገጫ ዝርዝሮች፣ ቅጦች እና የስራ ሰነዶች።",
    "A practical starting point for identifying safe and valuable AI use cases.": "ደህንነቱ የተጠበቀ እና እሴት የሚፈጥር AI አጠቃቀሞችን የሚያሳይ ተግባራዊ መነሻ።",
    "Review users, domains, identity, migration, training and support before setup.": "ከማዋቀር በፊት ተጠቃሚዎችን፣ ዶሜይኖችን፣ ማንነትን፣ ማዛወርን፣ ስልጠናን እና ድጋፍን ይገምግሙ።",
    "Simple controls for passwords, MFA, links, updates, backups and devices.": "ለይለፍ ቃሎች፣ MFA፣ ሊንኮች፣ ዝማኔዎች፣ ምትኬዎች እና መሳሪያዎች ቀላል የደህንነት መቆጣጠሪያዎች።",
    "Review content, accessibility, forms, SEO, security and operations before launch.": "ከመለቀቅ በፊት ይዘትን፣ ተደራሽነትን፣ ቅጾችን፣ SEOን፣ ደህንነትን እና ስራዎችን ይገምግሙ።",
    "Capture device, service, error, impact and troubleshooting details clearly.": "የመሳሪያ፣ አገልግሎት፣ ስህተት፣ ተጽዕኖ እና ችግር መፍታት ዝርዝሮችን በግልጽ ይመዝግቡ።",
    "A simple framework for ranking repetitive processes by value and readiness.": "ተደጋጋሚ ስራዎችን በእሴትና በዝግጁነት የሚያስተናግድ ቀላል ማዕቀፍ።",
    "Capture outcomes, users, scope, constraints and success measures.": "ውጤቶችን፣ ተጠቃሚዎችን፣ ወሰንን፣ ገደቦችን እና የስኬት መለኪያዎችን ይመዝግቡ።",
    "A clear sequence from discovery and prioritization to delivery and improvement.": "ከግኝትና ቅድሚያ ስራ እስከ ማድረስና ማሻሻያ ግልጽ ቅደም ተከተል።",
    "Team, Outlook, OneDrive, SharePoint and everyday collaboration.": "Teams፣ Outlook፣ OneDrive፣ SharePoint እና ዕለታዊ ትብብር።",
    "Teams, Outlook, OneDrive, SharePoint and everyday collaboration.": "Teams፣ Outlook፣ OneDrive፣ SharePoint እና ዕለታዊ ትብብር።",
    "Draft, summarize, analyze and work more efficiently with Copilot.": "Copilotን በመጠቀም ይጻፉ፣ ያጠቃልሉ፣ ይተንትኑ እና በብቃት ይሰሩ።",
    "AsterIT uses submitted contact information only to respond to requests, prepare quotations and manage service or training enquiries.": "AsterIT የተላከውን የመገናኛ መረጃ ጥያቄዎችን ለመመለስ፣ የዋጋ ጥያቄዎችን ለማዘጋጀትና የአገልግሎት ወይም የስልጠና ጥያቄዎችን ለማስተዳደር ብቻ ይጠቀማል።",
    "Beginner · Online": "መጀመሪያ · ኦንላይን",
    "Intermediate · Online": "መካከለኛ · ኦንላይን",
    "Beginner": "መጀመሪያ",
    "Intermediate": "መካከለኛ",
    "Online": "ኦንላይን",
    "Course details": "የኮርስ ዝርዝር",
    "Related to": "የሚዛመድ",
    "Microsoft 365 Essentials": "Microsoft 365 መሰረታዊ",
    "Copilot Essentials": "Copilot መሰረታዊ",
    "Prompt Engineering": "ፕሮምፕት ኢንጅነሪንግ",
    "Digital Productivity": "ዲጂታል ምርታማነት",
    "IT Support Fundamentals": "የIT ድጋፍ መሰረታዊ",
    "Microsoft Intune Essentials": "Microsoft Intune መሰረታዊ",
    "Microsoft Teams Essentials": "Microsoft Teams መሰረታዊ",
    "Microsoft Outlook Essentials": "Microsoft Outlook መሰረታዊ",
    "Cybersecurity Awareness": "የሳይበር ደህንነት ግንዛቤ",
    "Build practical skills in Teams, Outlook, OneDrive, SharePoint and collaboration.": "በTeams፣ Outlook፣ OneDrive፣ SharePoint እና በቡድን ስራ ተግባራዊ ችሎታዎችን ይማሩ።",
    "Understand AI concepts, responsible use and practical business applications.": "የAI ፅንሰ-ሀሳቦችን፣ ኃላፊነት ያለው አጠቃቀምን እና ተግባራዊ የንግድ አጠቃቀሞችን ይረዱ።",
    "Use Microsoft Copilot to draft, summarize, analyze and work more efficiently.": "Microsoft Copilotን ለመጻፍ፣ ለማጠቃለል፣ ለመተንተን እና በብልህነት እንዲሰሩ ይጠቀሙ።",
    "Create clear prompts and repeatable AI workflows for real tasks.": "ለተግባራዊ ስራዎች ግልጽ ፕሮምፕቶችን እና የሚደገሙ AI ስራ ፍሰቶችን ይፍጠሩ።",
    "Improve document management, online collaboration and everyday workflows.": "የሰነድ አስተዳደርን፣ የኦንላይን ትብብርን እና ዕለታዊ ስራ ፍሰቶችን ያሻሽሉ።",
    "Learn ticket handling, troubleshooting and customer support fundamentals.": "የቲኬት አያያዝን፣ ችግር መፍታትን እና የደንበኛ ድጋፍ መሰረታዊ ነገሮችን ይማሩ።",
    "Learn device enrollment, policy basics, application deployment and endpoint security.": "የመሳሪያ ምዝገባን፣ የፖሊሲ መሰረታዊነትን፣ አፕሊኬሽን ማሰማራትን እና የመጨረሻ መሳሪያ ደህንነትን ይማሩ።",
    "Use Teams for chat, meetings, channels, files and everyday collaboration.": "ለውይይት፣ ስብሰባ፣ ጣቢያዎች፣ ፋይሎች እና ዕለታዊ ትብብር Teamsን ይጠቀሙ።",
    "Manage email, calendar, contacts and professional communication effectively.": "ኢሜይልን፣ ቀን መቁጠሪያን፣ እውቂያዎችን እና የሙያ ግንኙነትን በብቃት ያስተዳድሩ።",
    "Protect accounts, devices and data through safer everyday practices.": "በደህንነቱ የተጠበቁ ዕለታዊ አሰራሮች መለያዎችን፣ መሳሪያዎችን እና መረጃን ይጠብቁ።",
    "Setup, migration, Teams, SharePoint, OneDrive, security and Copilot integration.": "ማዋቀር፣ ማዛወር፣ Teams፣ SharePoint፣ OneDrive፣ ደህንነት እና Copilot ውህደት።",
    "Remote support, troubleshooting, device setup, help desk and IT consulting.": "የርቀት ድጋፍ፣ ችግር መፍታት፣ መሳሪያ ማዋቀር፣ የረዳት ዳስክ እና የIT ምክክር።",
    "Branding, graphic design, social media assets, promotional content and video.": "ብራንዲንግ፣ ግራፊክ ዲዛይን፣ የማህበራዊ ሚዲያ ንብረቶች፣ የማስታወቂያ ይዘት እና ቪዲዮ።",
    "Contact for Pricing": "ለዋጋ ያግኙን",
    "Consultation Required": "ምክክር ያስፈልጋል",
    "Request Quote": "የዋጋ ጥያቄ",
    "Empowering growth through technology, training and innovation.": "በቴክኖሎጂ፣ ስልጠና እና ፈጠራ እድገትን እናበረታለን።",
    "The website provides service enquiries, training registration, resources and consultation.": "ድረ-ገጹ የአገልግሎት ጥያቄዎችን፣ የስልጠና ምዝገባን፣ ሀብቶችን እና ምክክርን ያቀርባል።",
    "Future products are clearly labelled Concept, Prototype, In Development or Coming Soon.": "የመጪ ምርቶች በሀሳብ፣ ፕሮቶታይፕ፣ በልማት ላይ ወይም በቅርቡ በግልጽ ይለያያሉ።",
    "Visual identity, business presentations, profiles, brochures and digital graphics.": "የንግድ ማንነት፣ ማቅረቢያዎች፣ የኩባንያ ፕሮፋይሎች፣ ብሮሸሮች እና ዲጂታል ግራፊክስ።",
    "Offline desktop and Android business management": "ከመስመር ውጭ የWindows ኮምፒዩተር እና የአንድሮይድ የንግድ አስተዳደር",
    "MVP available locally": "MVP በአካባቢ ይገኛል",
    "ገበያ CRS": "ገበያ CRS",
    "ገበያ CASH REGISTER SYSTEM": "ገበያ የገንዘብ መዝገብ ስርዓት",
    "Windows SmartScreen-säkerhet": "የWindows SmartScreen ደህንነት",
    "Dessa offentliga test- och distributionspaket är för närvarande inte kodsignerade.": "እነዚህ የህዝብ ሙከራ እና ማሰራጫ ፓኬጆች አሁን በኮድ ያልተፈረሙ ናቸው።",
    "STANDALONE የWINDOWS - የ30 ቀን ሙከራ": "STANDALONE የWINDOWS - የ30 ቀን ሙከራ",
    "30-ቀን Standalone ሙከራ": "30-ቀን Standalone ሙከራ",
    "የፈቃድ የWINDOWS ስሪት": "የፈቃድ የWindows ስሪት",
    "ሰርቨርን እና ተጨማሪ መሳሪያዎችን ለማገናኘት አስተዳዳሪ እና client setup ያውርዱ።": "አስተዳዳሪ እና client setup ያውርዱ ሰርቨርንና ተጨማሪ መሳሪያዎችን ለማገናኘት።",
    "የStandalone Setup.exe ለWindows ያውርዱ፣ ይጫኑ እና ሙሉ ፕሮግራሙን በ30 ቀን ይሞክሩ።": "ለWindows Standalone Setup.exe ያውርዱ፣ ይጫኑ እና ሙሉ ፕሮግራሙን 30 ቀን ይሞክሩ።",
    "መጫኛውን ያሂዱ፣ የመጫኛ ፎልደርን ይምረጡ እና ገበያ Cash Register Systemን ይክፈቱ።": "መጫኛውን ያሂዱ፣ የመጫኛ ፎልደርን ይምረጡ እና ገበያ የገንዘብ መዝገብ ስርዓትን ይክፈቱ።",
    "SYSTEM REQUIREMENTS": "የስርዓት መስፈርቶች",
    "Verify before": "ከውጭ ጫን በፊት ያረጋግጡ",
    "commercial release.": "ንግዳዊ ስሪትን።",
    "Minimum Windows, memory, storage and supported architecture will be published after installation testing.": "ዝቅተኛ Windows፣ ማህደረ ትውስታ፣ ማከማቻ እና የሚደገፍ አካባቢ ከመጫን ሙከራ በኋላ ይገለጻሉ።",
    "Minimum Android version, memory and storage will be published after device testing.": "ዝቅተኛ የAndroid ስሪት፣ ማህደረ ትውስታ እና ማከማቻ ከመሳሪያ ሙከራ በኋላ ይገለጻሉ።",
    "RELEASE & DOWNLOAD STATUS": "የስሪት እና የማውረድ ሁኔታ",
    "Release files prepared": "የስሪት ፋይሎች ተዘጋጅተዋል",
    "Purchase unavailable": "ግዢ አሁን አይገኝም",
    "Customer portal preview": "የደንበኛ ፖርታል ቅድመ-እይታ",
    "View all services": "ሁሉንም አገልግሎቶች ይመልከቱ",
    "Explore our work": "ስራዎቻችንን ይመልከቱ",
    "Open full Resource Center": "ሙሉ ግብዓት ማዕከልን ይክፈቱ",
    "Contact for Pricing": "ለዋጋ ያግኙን",
    "Consultation Required": "ምክክር ያስፈልጋል",
    "Request Quote": "የዋጋ ጥያቄ",
    "Request a quotation": "የዋጋ ጥያቄ ይጠይቁ",
    "Organization or company": "ድርጅት ወይም ኩባንያ",
    "Selected service": "የተመረጠ አገልግሎት",
    "Estimated scope": "የተገመተ ስፋት",
    "Desired start time": "የተፈለገ መጀመሪያ ጊዜ",
    "Description of need": "የፍላጎት መግለጫ",
    "Small one-time task": "ትንሽ አንድ ጊዜ ስራ",
    "Small project": "ትንሽ ፕሮጀክት",
    "Medium project": "መካከለኛ ፕሮጀክት",
    "Ongoing support": "ቀጣይነት ያለው ድጋፍ",
    "Not sure yet": "ገና እርግጠኛ አይደለሁም",
    "Browse prompt patterns, test prompts, improve them and practice Prompt Engineering.": "የፕሮምፕት ቅጦችን ይመልከቱ፣ ፕሮምፕቶችን ይሞክሩ፣ ያሻሽሉ እና የፕሮምፕት ንድፍ ልምምድ ያድርጉ።",
    "AI Prompt Library & Playground": "AI ፕሮምፕት ቤተ-መጻሕፍት እና መጫወቻ ቦታ",
    "Agree scope, responsibilities and measures.": "ስፋትን፣ ሃላፊነቶችን እና የስኬት መለኪያዎችን ይስማሙ።",
    "ASTERIT • BUILT WITH PURPOSE •": "ASTERIT • በዓላማ የተሰራ •",
    "Plan, configure and support Microsoft 365 for secure collaboration across Teams, SharePoint, OneDrive and Outlook.": "Teams፣ SharePoint፣ OneDrive እና Outlook ላይ ደህንነቱ የተጠበቀ ትብብር እንዲኖር Microsoft 365ን ያቅዱ፣ ያዋቅሩ እና ይደግፉ።",
    "Setup and administration": "ማዋቀር እና አስተዳደር",
    "Intune and device support": "Intune እና የመሳሪያ ድጋፍ",
    "Build responsive business websites and practical web applications around clear content, accessibility and reliable operations.": "ግልጽ ይዘት፣ ተደራሽነት እና አስተማማኝ አሠራር ያላቸው ምላሽ የሚሰጡ የንግድ ድረ-ገጾችን እና ተግባራዊ የድር መተግበሪያዎችን ይገንቡ።",
    "Web applications and maintenance": "የድር መተግበሪያዎች እና እደጃዊ ጥገና",
    "Resolve technical issues through remote support, guided troubleshooting, helpdesk processes and ongoing IT consulting.": "የርቀት ድጋፍ፣ የተመራ መፍታት፣ የhelpdesk ሂደቶች እና ቀጣይነት ያለው የIT ምክክር በመጠቀም የቴክኒክ ችግሮችን ይፍቱ።",
    "Device setup and troubleshooting": "የመሳሪያ ማዋቀር እና ችግር መፍታት",
    "Create consistent visual identity and practical materials for presentations, profiles, brochures and digital channels.": "ለማቅረቢያዎች፣ ፕሮፋይሎች፣ ብሮሸሮች እና ዲጂታል ቻናሎች ወጥ የሆነ የምስል መለያ እና ተግባራዊ ቁሳቁሶችን ይፍጠሩ።",
    "Brand materials and graphics": "የብራንድ ቁሳቁሶች እና ግራፊክስ",
    "Presentations and company profiles": "ማቅረቢያዎች እና የኩባንያ ፕሮፋይሎች",
    "Register interest": "ፍላጎት ይመዝግቡ",
    "Manage work clearly.": "ስራን በግልጽ ያስተዳድሩ።",
    "Use Outlook, Teams, OneDrive and SharePoint as one practical collaboration environment.": "Outlook፣ Teams፣ OneDrive እና SharePointን እንደ አንድ ተግባራዊ የትብብር አካባቢ ይጠቀሙ።",
    "Microsoft Outlook Essentials": "የMicrosoft Outlook መሰረታዊ ኮርስ",
    "Manage email, calendar, contacts and professional communication efficiently.": "ኢሜይል፣ ቀን መቁጠሪያ፣ የግንኙነት ሰዎች እና ሙያዊ ግንኙነትን በብቃት ያስተዳድሩ።",
    "Microsoft Intune Essentials": "የMicrosoft Intune መሰረታዊ ኮርስ",
    "Understand AI concepts, responsible use and practical business opportunities.": "የAI ፅንሰ-ሀሳቦችን፣ ተጠያቂ አጠቃቀምን እና ተግባራዊ የንግድ እድሎችን ይረዱ።",
    "Create clear prompts, structured instructions and repeatable AI practice.": "ግልጽ ፕሮምፕቶችን፣ የተዋቀሩ መመሪያዎችን እና ሊደገሙ የሚችሉ የAI ልምምዶችን ይፍጠሩ።",
    "Support users safely.": "ተጠቃሚዎችን በደህንነት ይደግፉ።",
    "Protect everyday work.": "ዕለታዊ ስራዎችን ይጠብቁ።",
    "Learn ticket handling, troubleshooting, documentation and customer communication.": "የቲኬት አስተዳደር፣ መፍታት፣ ሰነድ አያያዝ እና የደንበኛ ግንኙነትን ይማሩ።",
    "Organize work.": "ስራን ያደራጁ።",
    "Improve everyday workflows.": "ዕለታዊ ሂደቶችን ያሻሽሉ።",
    "Improve file organization, collaboration, email, calendar and meeting routines.": "የፋይል ድርጅትን፣ ትብብርን፣ ኢሜይልን፣ ቀን መቁጠሪያን እና የስብሰባ ልምምዶችን ያሻሽሉ።",
    "Read More": "ተጨማሪ ያንብቡ",
    "Review users, identity, content, collaboration and migration before setup.": "ከማዋቀር በፊት ተጠቃሚዎችን፣ ማንነትን፣ ይዘትን፣ ትብብርን እና ማዛወርን ይገምግሙ።",
    "Assess data, workflows, people and governance before a pilot.": "ከሙከራ በፊት ውሂብ፣ ሂደቶች፣ ሰዎች እና አስተዳደርን ይገምግሙ።",
    "Browse prompt patterns, test prompts and refine repeatable AI instructions.": "የፕሮምፕት ቅጦችን ይመልከቱ፣ ፕሮምፕቶችን ይሞክሩ እና ሊደገሙ የሚችሉ የAI መመሪያዎችን ያሻሽሉ።",
    "ይክፈቱ Library": "ቤተ-መጻሕፍትን ይክፈቱ",
    "Score repetitive processes by value, readiness and implementation effort.": "ተደጋጋሚ ሂደቶችን በዋጋ፣ ዝግጁነት እና የትግበራ ጥረት ደረጃ ይስጡ።",
    "Capture the device, error, impact and troubleshooting details needed for diagnosis.": "ለመፍታት የሚያስፈልጉ መሳሪያ፣ ስህተት፣ ተጽዕኖ እና የችግር መፍታት ዝርዝሮችን ይያዙ።",
    "Review content, accessibility, forms, SEO and operations before launch.": "ከመጫን በፊት ይዘት፣ ተደራሽነት፣ ቅጾች፣ SEO እና አሠራርን ይገምግሙ።",
    "ASTERPLATFORM": "ASTERPLATFORM",
    "Bilingual site, issue management and guided troubleshooting": "ባለሁለት ቋንቋ ድረ-ገጽ፣ ጉዳይ አስተዳደር እና የተመራ መፍታት",
    "Developed": "ተሰርቷል",
    "MVP available locally": "MVP በአካባቢ ይገኛል",
    "KlipsBuilder": "KlipsBuilder",
    "ደረጃ 1 MVP": "ደረጃ 1 MVP",
    "WhatsApp": "WhatsApp",
    "Organization and users": "ድርጅትና ተጠቃሚዎች",
    "Organization registration, secure login and organization-level data isolation.": "የድርጅት ምዝገባ፣ ደህንነቱ የተጠበቀ መግቢያ እና የድርጅት-ደረጃ ውሂብ ክፍል።",
    "Reporting and export": "ሪፖርት እና መላክ",
    "ዳሽቦርድ summaries and CSV export for customer data.": "የደንበኛ ውሂብ ለዳሽቦርድ ማጠቃለያ እና ወደ CSV መላክ።",
    "Organization registration, secure login and organization-level data isolation.": "የድርጅት ምዝገባ፣ ደህንነቱ የተጠበቀ መግቢያ እና የድርጅት-ደረጃ ውሂብ ክፍል።",
    "Local MVP": "አካባቢያዊ MVP",
    "MVP available locally": "MVP በአካባቢ ይገኛል",
    "Create professional websites with professional template designs, visual editing, media, bilingual content and local project publishing.": "ሙያዊ የሆኑ የድረ-ገጽ ቴምፕሌቶች፣ የምስል አርትዖት፣ ሚዲያ፣ ባለሁለት ቋንቋ ይዘት እና አካባቢያዊ የፕሮጀክት አሳተም ያላቸው ድረ-ገጾችን ይፍጠሩ።",
    "Choose, customize and preview": "ይምረጡ፣ ያበጁ እና ቅድመ-እይታ ይመልከቱ",
    "Five upgraded requested templates plus existing templates": "አምስት ተሻሽለው የተጠየቁ ቴምፕሌቶችና ነባር ቴምፕሌቶች",
    "JPG, PNG and WebP image uploads": "JPG፣ PNG እና WebP የምስል ሰቀላዎች",
    "Eight preset color themes and saved custom palettes": "ስምንት ቅድመ-የተዘጋጁ ቀለም የአስተዋፅዖ እና የተቀመጡ ቀለም ስብስቦች",
    "እንግሊዝኛ and Amharic content fields": "እንግሊዝኛ እና የአማርኛ ይዘት ቦታዎች",
    "Project and publishing tools": "የፕሮጀክት እና የአሳተም መሳሪያዎች",
    "አካባቢያዊ preview and standalone HTML download": "አካባቢያዊ ቅድመ-እይታ እና የተለየ standalone HTML ማውረድ",
    "Scope drafts are not binding quotations or contracts.": "የስፋት ረቂቆች አስገዳጅ የዋጋ ጥቅሶች ወይም ኮንትራቶች አይደሉም።",
    "Product roadmap items are labelled by status and are not promised as available functionality.": "የምርት መንገድ ንጥሎች በሁኔታ ይለያያሉ፣ እንደ ተገኙ ተግባራት አይቀጠሩም።",
    "Information": "መረጃ",
    "Free creations": "ነጻ ፈጠራዎች",
    "5 of 5 free creations left": "5 ከ5 ነጻ ፈጠራዎች ቀርተዋል",
    "9:16 Vertical": "9:16 ቁመታዊ",
    "16:9 Landscape": "16:9 አግድም",
    "1:1 Square": "1:1 ካራ",
    "Professional": "ሙያዊ",
    "Educational": "ትምህርታዊ",
    "Promotional": "ማስታወቂያዊ",
    "Hook": "መሳሳቢያ"
  };

  const originalText = new Map();
  const originalElementText = new Map();
  const heroTitle = document.querySelector(".hero h1");
  const originalHeroTitle = heroTitle ? heroTitle.innerHTML : "";
  const originalDocumentTitle = document.title;
  const languageOrder = ["am", "sv", "en"];
  const normalizeLanguage = (value) => languageOrder.includes(value)
    ? value
    : (languageOrder.includes(document.documentElement.lang) ? document.documentElement.lang : "en");
  let language = normalizeLanguage(localStorage.getItem("asterit-language") || document.documentElement.lang);
  let amharic = language === "am";
  let swedish = language === "sv";

  const swedishTranslations = {
    "Skip to content": "Hoppa till innehåll",
    "Open menu": "Öppna meny",
    "Services": "Tjänster",
    "IT Support": "IT-support",
    "Online IT Courses": "IT-kurser online",
    "Resource Center": "Resurscenter",
    "Our Work": "Våra projekt",
    "About": "Om oss",
    "Book Consultation": "Boka konsultation",
    "Let’s discuss": "Låt oss diskutera",
    "Let’s discuss ": "Låt oss diskutera ",
    "your next step.": "nästa steg.",
    "Practical expertise for real business needs.": "Praktisk kompetens för verkliga affärsbehov.",
    "Practical expertise for": "Praktisk kompetens för",
    "real business needs.": "verkliga affärsbehov.",
    "AsterIT helps organizations improve digital systems, collaboration, automation, web presence and technical support.": "AsterIT hjälper organisationer att förbättra digitala system, samarbete, automation, webb-närvaro och teknisk support.",
    "Practical learning for real digital work.": "Praktiskt lärande för verkligt digitalt arbete.",
    "Projects, tools and clear development status.": "Projekt, verktyg och tydlig utvecklingsstatus.",
    "Technology with purpose.": "Teknik med ett syfte.",
    "Progress with people.": "Framsteg tillsammans med människor.",
    "AsterIT is an independent digital practice currently being built from Ethiopia, combining practical technology, training and support for real business needs.": "AsterIT är en oberoende digital verksamhet som byggs i Etiopien och kombinerar praktisk teknik, utbildning och support för verkliga affärsbehov.",
    "Building in public.": "Byggs öppet.",
    "The founder and": "Grundaren och",
    "working vision.": "arbetsvisionen.",
    "An independent practice.": "En oberoende verksamhet.",
    "AI and automation": "AI och automation",
    "Web and software": "Webb och mjukvara",
    "IT support": "IT-support",
    "AsterIT is in an early development phase. The platform, training materials and digital tools are being developed and clearly labelled as locally available, in development or conceptual.": "AsterIT befinner sig i ett tidigt utvecklingsskede. Plattformen, utbildningsmaterialet och digitala verktyg märks tydligt som lokalt tillgängliga, under utveckling eller koncept.",
    "Technology used with confidence and purpose.": "Teknik som används med trygghet och syfte.",
    "Organizations and individuals should be able to understand technology, use it responsibly and apply it to practical goals.": "Organisationer och individer ska kunna förstå teknik, använda den ansvarsfullt och tillämpa den på praktiska mål.",
    "Turn complex digital needs into clear, useful action.": "Förvandla komplexa digitala behov till tydliga och användbara åtgärder.",
    "AsterIT helps people identify the right service, prepare realistic scope, implement practical solutions and keep support clear as needs change.": "AsterIT hjälper människor att välja rätt tjänst, förbereda en realistisk omfattning, implementera praktiska lösningar och hålla stödet tydligt när behoven förändras.",
    "Digital services designed for real organizations.": "Digitala tjänster utformade för verkliga organisationer.",
    "Our work connects strategy, implementation and support instead of leaving each stage to a separate provider.": "Vårt arbete kopplar samman strategi, implementation och support i stället för att lämna varje steg till olika leverantörer.",
    "Identity, migration, collaboration, security and everyday Microsoft 365 administration.": "Identitet, migrering, samarbete, säkerhet och daglig administration av Microsoft 365.",
    "AI and automation": "AI och automation",
    "Practical adoption, prompt design, workflow automation and controlled pilots.": "Praktiskt införande, promptdesign, arbetsflödesautomation och kontrollerade pilotprojekt.",
    "Web and software": "Webb och mjukvara",
    "Responsive websites, practical applications and maintainable digital tools.": "Responsiva webbplatser, praktiska applikationer och lättunderhållna digitala verktyg.",
    "Device, network, Microsoft 365 and application troubleshooting with clear escalation.": "Felsökning av enheter, nätverk, Microsoft 365 och applikationer med tydlig eskalering.",
    "From need to working improvement.": "Från behov till fungerande förbättring.",
    "confidence and purpose.": "förtroende och syfte.",
    "clear, useful action.": "tydlig, användbar handling.",
    "real organizations.": "verkliga organisationer.",
    "working improvement.": "fungerande förbättring.",
    "Understand Needs": "Förstå behov",
    "Plan Solutions": "Planera lösningar",
    "Implement": "Implementera",
    "Support & Improve": "Stöd och förbättra",
    "Practical resources for your next step.": "Praktiska resurser för ditt nästa steg.",
    "Request Quote": "Begär offert",
    "Request a quote": "Begär offert",
    "Explore services": "Utforska tjänster",
    "Explore our work": "Utforska våra projekt",
    "View all services": "Visa alla tjänster",
    "View projects": "Visa projekt",
    "Learn more": "Läs mer",
    "Read guide": "Läs guide",
    "Download": "Ladda ner",
    "Get to know us": "Lär känna oss",
    "Start a conversation": "Starta ett samtal",
    "Sign in": "Logga in",
    "Create account": "Skapa konto",
    "Sign out": "Logga ut",
    "Dashboard": "Översikt",
    "Reports": "Rapporter",
    "Customers": "Kunder",
    "Settings": "Inställningar",
    "Products": "Produkter",
    "Purchases": "Inköp",
    "Inventory": "Lager",
    "Sales": "Försäljning",
    "Employees": "Anställda",
    "Branches": "Butiker",
    "Technology that moves ": "Teknologi som driver ",
    "your business": "din verksamhet",
    " forward.": " framåt.",
    "A PARTNER FOR PROGRESS": "EN PARTNER FÖR FRAMSTEG",
    "WHAT WE DO": "VAD VI GÖR",
    "OUR WORK": "VÅRA PROJEKT",
    "RESOURCE CENTER": "RESURSCENTER",
    "WHY ASTERIT": "VARFÖR ASTERIT",
    "LET’S MAKE SOMETHING MATTER": "LÅT OSS SKAPA NÅGOT VIKTIGT",
    "Thoughtful technology.": "Tänksam teknik.",
    "Real progress.": "Riktiga framsteg.",
    "YOUR DIGITAL PARTNER IN ETHIOPIA": "DIN DIGITALA PARTNER I ETIOPIEN",
    "Technology that moves your business forward.": "Teknik som driver din verksamhet framåt.",
    "We bring Microsoft 365, AI, automation, web development and practical IT support together to solve real business problems.": "Vi samlar Microsoft 365, AI, automation, webbutveckling och praktisk IT-support för att lösa verkliga affärsproblem.",
    "For small businesses, teams, schools and growing organizations that need a clearer digital path.": "För småföretag, team, skolor och växande organisationer som behöver en tydligare digital väg.",
    "Request a quote": "Begär offert",
    "A PARTNER FOR PROGRESS": "EN PARTNER FÖR FRAMSTEG",
    "Technology is only valuable when people can understand it, use it, and benefit from it.": "Teknik är bara värdefull när människor kan förstå den, använda den och få nytta av den.",
    "From your first question to a complete solution, we bring strategy, design, implementation and support together in one practical team.": "Från din första fråga till en komplett lösning samlar vi strategi, design, implementation och support i ett praktiskt team.",
    "The right expertise.": "Rätt kompetens.",
    "One connected team.": "Ett samordnat team.",
    "Good morning, team": "God morgon, team",
    "Built for real work": "Byggt för verkligt arbete",
    "Setup and migration": "Installering och migrering",
    "Responsive websites": "Responsiva webbplatser",
    "Explore our products": "Utforska våra produkter",
    "Resource Center": "Resurscenter",
    "Guides": "Guider",
    "Checklists": "Checklistor",
    "Templates": "Mallar",
    "Documents": "Dokument",
    "What happens next?": "Vad händer härnäst?",
    "Email address": "E-postadress",
    "What can we help with?": "Vad kan vi hjälpa dig med?",
    "We contact you by email.": "Vi kontaktar dig via e-post.",
    "We prepare a tailored proposal": "Vi förbereder ett skräddarsytt förslag",
    "Implement & Improve": "Implementera och förbättra",
    "Start with the real problem and context": "Börja med det verkliga problemet och sammanhanget",
    "A little about your project": "Lite om ditt projekt",
    "Fields marked * are required": "Fält märkta * är obligatoriska.",
    "Full name": "Fullständigt namn",
    "Your name": "Ditt namn",
    "Practical digital services for organizations that need clarity, reliability and measurable progress.": "Praktiska digitala tjänster för organisationer som behöver tydlighet, tillförlitlighet och mätbara framsteg.",
    "Microsoft 365": "Microsoft 365",
    "AI & automation": "AI och automation",
    "Web development": "Webbutveckling",
    "IT support": "IT-support",
    "Graphic design & branding": "Grafisk design och varumärke",
    "DIGITAL PRODUCTS": "DIGITALA PRODUKTER",
    "Purposeful tools.": "Välanvända verktyg.",
    "Built for real work.": "Byggda för verkligt arbete.",
    "Explore AsterIT concepts, prototypes and products with an honest status for every project.": "Utforska AsterIT-koncept, prototyper och produkter med tydlig status för varje projekt.",
    "Ethiopia Smart Taxi": "Ethiopia Smart Taxi",
    "KlipsBuilder": "KlipsBuilder",
    "ገበያ Cash Register System": "ገበያ Kassaregister",
    "Cash Register System": "ገበያ Kassaregister",
    "RESOURCE CENTER": "RESURSCENTER",
    "Practical resources for": "Praktiska resurser för",
    "your next step.": "nästa steg.",
    "Guides, checklists, templates and working documents for Microsoft 365, AI, IT support and website projects.": "Guider, checklistor, mallar och arbetsdokument för Microsoft 365, AI, IT-support och webbprojekt.",
    "All resources": "Alla resurser",
    "Local": "Lokalt",
    "Published service areas": "Publicerade tjänsteområden",
    "Digital products and demonstrations": "Digitala produkter och demonstrationer",
    "English and Amharic website support": "Flerspråkigt webbplatsstöd",
    "A CLEARER WAY FORWARD": "EN TYDLIGARE VÄG FRAMÅT",
    "Small enough to care.": "Tillräckligt små för att bry sig.",
    "Ready to make progress.": "Redo att skapa framsteg.",
    "MVP available locally": "MVP tillgängligt lokalt",
    "Evaluation & licensed": "Utvärdering och licensierad",
    "AI Starter Guide": "AI-startguide",
    "Microsoft 365 Readiness": "Microsoft 365-redovisningsberedskap",
    "Cybersecurity Awareness": "Medvetenhet om cybersäkerhet",
    "Website Launch Checklist": "Checklista för webbplatslansering",
    "IT Support Request": "Begäran om IT-support",
    "Automation Opportunity Map": "Karta över automatiseringsmöjligheter",
    "Digital Project Brief": "Brief för digitalt projekt",
    "Digital Transformation Roadmap": "Färdplan för digital transformation",
    "Guides": "Guider",
    "Checklists": "Checklistor",
    "Templates": "Mallar",
    "Documents": "Dokument",
    "A CLEARER WAY FORWARD": "EN TYDLIGARE VÄG FRAMÅT",
    "Small enough to care.": "Tillräckligt små för att bry sig.",
    "Ready to make progress.": "Redo att skapa framsteg.",
    "WHY ASTERIT": "VARFÖR ASTERIT",
    "Technology is the tool.": "Teknik är verktyget.",
    "People are the point.": "Människor är kärnan.",
    "We listen closely, work openly and make practical technology easier to understand and use.": "Vi lyssnar noga, arbetar öppet och gör praktisk teknik lättare att förstå och använda.",
    "LET’S MAKE SOMETHING MATTER": "LÅT OSS SKAPA NÅGOT VIKTIGT",
    "Have a good idea?": "Har du en bra idé?",
    "Let’s talk it through.": "Låt oss prata igenom den.",
    "Tell us what you’re working on and we’ll help clarify the next step.": "Berätta vad du arbetar med så hjälper vi dig att tydliggöra nästa steg.",
    "Start a conversation": "Starta ett samtal",
    "EXPLORE": "UTFORSKA",
    "GET STARTED": "Kom igång",
    "Book consultation": "Boka konsultation",
    "Book Consultation": "Boka konsultation",
    "Back to top": "Till toppen",
    "Thoughtful technology.": "Tänksam teknik.",
    "Real progress.": "Riktiga framsteg."
  };

  const frenchTranslations = {
    "Skip to content": "Aller au contenu",
    "Open menu": "Ouvrir le menu",
    "Services": "Services",
    "IT Support": "Support informatique",
    "Online IT Courses": "Cours informatique en ligne",
    "Resource Center": "Centre de ressources",
    "Our Work": "Nos projets",
    "About": "À propos",
    "Book Consultation": "Réserver une consultation",
    "Request Quote": "Demander un devis",
    "Request a quote": "Demander un devis",
    "Explore services": "Découvrir les services",
    "Explore our work": "Découvrir nos projets",
    "View all services": "Voir tous les services",
    "View projects": "Voir les projets",
    "Learn more": "En savoir plus",
    "Read guide": "Lire le guide",
    "Download": "Télécharger",
    "Get to know us": "Nous connaître",
    "Start a conversation": "Commencer une conversation",
    "Sign in": "Se connecter",
    "Create account": "Créer un compte",
    "Sign out": "Se déconnecter",
    "Dashboard": "Tableau de bord",
    "Reports": "Rapports",
    "Customers": "Clients",
    "Settings": "Paramètres",
    "Products": "Produits",
    "Purchases": "Achats",
    "Inventory": "Inventaire",
    "Sales": "Ventes",
    "Employees": "Employés",
    "Branches": "Boutiques",
    "Technology that moves ": "Une technologie qui fait avancer ",
    "your business": "votre entreprise",
    " forward.": " .",
    "A PARTNER FOR PROGRESS": "UN PARTENAIRE POUR PROGRESSER",
    "WHAT WE DO": "CE QUE NOUS FAISONS",
    "OUR WORK": "NOS PROJETS",
    "RESOURCE CENTER": "CENTRE DE RESSOURCES",
    "WHY ASTERIT": "POURQUOI ASTERIT",
    "LET’S MAKE SOMETHING MATTER": "FAVORISONS CE QUI COMPTE",
    "Thoughtful technology.": "Une technologie réfléchie.",
    "Real progress.": "Des progrès réels."
  };

  function collectTextNodes(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }

  function normalizePrimaryNavigation() {
    const nav=document.querySelector("#primary-nav");
    if(!nav)return;
    const file=decodeURIComponent(location.pathname.split("/").pop()||"index.html");
    const current=(href)=>{
      if(href==="services.html")return file==="services.html"||file.startsWith("service-");
      if(href==="training.html")return file==="training.html"||file.startsWith("training-");
      if(href==="resources.html")return file==="resources.html"||file==="resource.html";
      if(href==="portfolio.html")return file==="portfolio.html"||file.startsWith("portfolio-");
      if(href==="about.html")return file==="about.html";
      if(href==="book.html")return file==="book.html"||file.startsWith("book-");
      return false;
    };
    const labels={
      "services.html":{sv:"Tjänster",fr:"Services",en:"Services",am:"አገልግሎቶች"},
      "service-it-support.html":{sv:"IT-support",fr:"Support informatique",en:"IT Support",am:"የIT ድጋፍ"},
      "training.html":{sv:"IT-kurser online",fr:"Cours informatique en ligne",en:"Online IT Courses",am:"የኦንላይን IT ኮርሶች"},
      "resources.html":{sv:"Resurscenter",fr:"Centre de ressources",en:"Resource Center",am:"የግብዓት ማዕከል"},
      "portfolio.html":{sv:"Våra projekt",fr:"Nos projets",en:"Our Work",am:"ስራዎቻችን"},
      "gebeya-smart-shop.html":{sv:"ገበያ CRS",fr:"ገበያ CRS",en:"ገበያ CRS",am:"ገበያ CRS"},
      "about.html":{sv:"Om oss",fr:"À propos",en:"About",am:"ስለ እኛ"},
      "book.html":{sv:"Boka konsultation",fr:"Réserver une consultation",en:"Book Consultation",am:"ምክክር ይያዙ"},
      "book-quote.html":{sv:"Begär offert",fr:"Demander un devis",en:"Request a quote",am:"ዋጋ ይጠይቁ"}
    };
    nav.querySelectorAll("a").forEach((link)=>{
      const href=(link.getAttribute("href")||"").split("?")[0];
      if(labels[href])link.textContent=labels[href][language];
      if(current(href))link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    });
  }

  function translateAttributes(root) {
    const attributeNames = ["placeholder", "title", "aria-label", "alt"];
    root.querySelectorAll("*").forEach((element) => {
      attributeNames.forEach((attribute) => {
        if (!element.hasAttribute(attribute)) return;
        const originalKey = "data-original-" + attribute;
        if (!element.hasAttribute(originalKey)) {
          element.setAttribute(originalKey, element.getAttribute(attribute) || "");
        }
        const original = element.getAttribute(originalKey) || "";
        const activeMap = amharic
          ? translations
          : swedish
            ? swedishTranslations
            : null;
        if (activeMap) {
          const direct = window.AsterITDirectAmharic || {};
          const translated = activeMap[original] || (amharic ? direct[original] : null);
          if (translated) element.setAttribute(attribute, translated);
          else element.setAttribute(attribute, original);
        } else {
          element.setAttribute(attribute, original);
        }
      });
    });
  }

  function normalizeLanguageToggle(existing) {
    if (!existing) return null;
    let toggle = existing;
    if (existing.tagName === "BUTTON") {
      toggle = document.createElement("div");
      Array.from(existing.attributes).forEach((attribute) => {
        if (attribute.name !== "type") toggle.setAttribute(attribute.name, attribute.value);
      });
      toggle.className = existing.className;
      toggle.setAttribute("role", "group");
      existing.replaceWith(toggle);
    } else {
      toggle.setAttribute("role", "group");
    }

    const bound = toggle.dataset.asterLanguageBound === "true";
    if (!toggle.querySelector('[data-language-option="am"]')) {
      toggle.innerHTML =
        '<button type="button" class="language-option" data-language-option="am" aria-label="Amharic">AM</button><span class="language-divider" aria-hidden="true">/</span><button type="button" class="language-option" data-language-option="sv" aria-label="Swedish">SV</button><span class="language-divider" aria-hidden="true">/</span><button type="button" class="language-option" data-language-option="en" aria-label="English">EN</button>';
    }
    toggle.querySelectorAll("[data-language-option]").forEach((option) => {
      option.classList.toggle("is-active", option.dataset.languageOption === language);
      option.setAttribute("aria-pressed", String(option.dataset.languageOption === language));
      if (!bound) {
        option.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopImmediatePropagation();
          const selectedLanguage = option.dataset.languageOption;
          localStorage.setItem("asterit-language", selectedLanguage);
          document.documentElement.lang = selectedLanguage;
          document.body.classList.add("language-switching");
          window.setTimeout(() => window.location.reload(), 20);
        });
      }
    });
    toggle.dataset.asterLanguageBound = "true";
    toggle.title = "Language: AM / SV / EN";
    return toggle;
  }

  function applyLanguage(nextLanguage) {
    languageApplying = true;
    if (typeof nextLanguage === "boolean") nextLanguage = nextLanguage ? "am" : "en";
    language = normalizeLanguage(nextLanguage);
    amharic = language === "am";
    swedish = language === "sv";
    originalText.forEach((text, node) => {
      if (node.isConnected) node.nodeValue = text;
    });
    originalElementText.forEach((text, element) => {
      if (element.isConnected && element.children.length === 0) element.textContent = text;
    });
    if (heroTitle && originalHeroTitle) heroTitle.innerHTML = originalHeroTitle;
    document.documentElement.lang = language;
    document.body.lang = language;
    document.body.classList.toggle("am", amharic);
    translateAttributes(document);
    document.querySelectorAll("[data-en]").forEach((element) => {
      element.style.display = amharic ? "none" : "";
    });
    document.querySelectorAll("[data-am]").forEach((element) => {
      element.style.display = amharic ? "" : "none";
    });
    document.querySelectorAll("[data-smartshop-logo]").forEach((element) => {
      const originalLanguage =
        document.documentElement.lang === "am" ||
        document.documentElement.lang === "ti";
      element.src = originalLanguage
        ? "assets/smart-shop-original-logo.png"
        : "assets/smart-shop-market-logo.png";
    });
    normalizePrimaryNavigation();
    collectTextNodes(document.body).forEach((node) => {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    });
    document.querySelectorAll("h1,h2,h3,h4,p,a,button,span,label,li,option").forEach((element) => {
      if (element.children.length) return;
      if (!originalElementText.has(element)) originalElementText.set(element, element.textContent);
    });
    collectTextNodes(document.body).forEach((node) => {
      const trimmed = node.nodeValue.trim();
      if (!trimmed) return;
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const activeMap = amharic
        ? translations
        : swedish
          ? swedishTranslations
          : null;
      if (activeMap && activeMap[trimmed]) {
        const leading = node.nodeValue.match(/^(\s*)/)?.[1] || "";
        const trailing = node.nodeValue.match(/(\s*)$/)?.[1] || "";
        node.nodeValue = leading + activeMap[trimmed] + trailing;
      } else if (!activeMap) {
        node.nodeValue = originalText.get(node);
      } else {
        node.nodeValue = originalText.get(node);
      }
    });
    document.querySelectorAll("h1,h2,h3,h4,p,a,button,span,label,li,option").forEach((element) => {
      if (element.children.length) return;
      const text = element.textContent.trim();
      if (!text) return;
      if (!originalElementText.has(element)) originalElementText.set(element, element.textContent);
      const activeMap = amharic
        ? translations
        : swedish
          ? swedishTranslations
          : null;
      if (activeMap && activeMap[text]) {
        element.textContent = activeMap[text];
      } else {
        element.textContent = originalElementText.get(element);
      }
    });
    if (amharic) {
      const directAmharic = {
        "Published service areas": "የታተሙ አገልግሎት ዘርፎች",
        "Digital products and demonstrations": "ዲጂታል ምርቶች እና ማሳያዎች",
        "English and Amharic website support": "በእንግሊዝኛ እና አማርኛ የድር ድጋፍ",
        "A CLEARER WAY FORWARD": "የበለጠ ግልጽ ወደፊት የሚወስድ መንገድ",
        "Small enough to care.": "ጥሞና የሚያስፈልገው ትንሽ ቡድን።",
        "Ready to make progress.": "እድገትን ለመሥራት ዝግጁ።",
        "MVP available locally": "MVP በአካባቢ ይገኛል",
        "Evaluation & licensed": "የሙከራ እና የፈቃድ ስሪት",
        "Technology is only valuable when people can understand it, use it, and benefit from it.": "ቴክኖሎጂ እውነተኛ ጠቀሜታ የሚኖረው ሰዎች ሊረዱት፣ ሊጠቀሙበትና ከእሱ ተጠቃሚ ሊሆኑ ሲችሉ ብቻ ነው።",
        "Good morning, team": "እንደምን አደራችሁ",
        "One connected team": "በአንድነት የሚሠራ ቡድን",
        "Built for real work": "ለተግባራዊ ሥራ የተዘጋጀ",
        "Setup and migration": "ማዋቀርና ማዛወር",
        "Responsive websites": "ከተለያዩ ማያ ገጾች ጋር የሚስማሙ ድረ-ገጾች",
        "Explore our products": "ምርቶቻችንን ይመልከቱ",
        "Resource Center": "የመረጃና የመማሪያ ማዕከል",
        "Guides": "መመሪያዎች",
        "Checklists": "የማረጋገጫ ዝርዝሮች",
        "Templates": "ዝግጁ ቅጾች",
        "Documents": "ሰነዶች",
        "What happens next?": "ቀጥሎ ምን ይከናወናል?",
        "Email address": "የኢሜይል አድራሻ",
        "What can we help with?": "በምን ልንረዳዎት እንችላለን?",
        "We contact you by email.": "በኢሜይል እናገኝዎታለን።",
        "We prepare a tailored proposal": "ለፍላጎትዎ የተስማማ የአገልግሎት ሀሳብ እናዘጋጃለን።",
        "Implement & Improve": "መተግበርና ማሻሻል",
        "Start with the real problem and context": "በመጀመሪያ እውነተኛውን ችግርና ሁኔታውን መረዳት።",
        "A little about your project": "ስለ ፕሮጀክትዎ አጭር መግለጫ",
        "Fields marked * are required": "በ * ምልክት የተጠቆሙ መስኮች መሞላት አለባቸው።",
        "Full name": "ሙሉ ስም",
        "Your name": "የእርስዎ ስም",
        "The founder and": "የAsterIT መስራችና",
        "working vision.": "የሥራ ራዕይ።",
        "An independent practice.": "ገለልተኛ አሰራር።",
        "Building in public.": "በግልጽ እየተገነባ።",
        "AI and automation": "AI እና አውቶሜሽን",
        "Web and software": "ድር እና ሶፍትዌር",
        "IT support": "የIT ድጋፍ",
        "AsterIT is an independent digital practice currently being built from Ethiopia, combining practical technology, training and support for real business needs.": "AsterIT ከኢትዮጵያ በንቃት እየተገነባ ያለ ገለልተኛ ዲጂታል አሰራር ነው። ተግባራዊ ቴክኖሎጂ፣ ስልጠና እና ድጋፍን ለእውነተኛ የንግድ ፍላጎቶች ያጣምራል።",
        "Building in public.": "በግልጽ እየተገነባ።",
        "AsterIT is in an early development phase. The platform, training materials and digital tools are being developed and clearly labelled as locally available, in development or conceptual.": "AsterIT በመጀመሪያ የልማት ደረጃ ላይ ነው። መድረኩ፣ የስልጠና ቁሳቁሶች እና ዲጂታል መሳሪያዎች በአካባቢ የሚገኙ፣ በልማት ላይ ወይም ሀሳባዊ ተብለው በግልጽ ይለያያሉ።",
        "Technology used with confidence and purpose.": "ቴክኖሎጂ በእምነት እና በዓላማ የሚጠቀመው።",
        "Organizations and individuals should be able to understand technology, use it responsibly and apply it to practical goals.": "ድርጅቶች እና ግለሰቦች ቴክኖሎጂን መረዳት፣ በኃላፊነት መጠቀም እና ተግባራዊ ግቦች ላይ መተግበር አለባቸው።",
        "Turn complex digital needs into clear, useful action.": "ውስብስብ ዲጂታል ፍላጎቶችን ወደ ግልጽ እና ጠቃሚ እርምጃ ይቀይሩ።",
        "AsterIT helps people identify the right service, prepare realistic scope, implement practical solutions and keep support clear as needs change.": "AsterIT ሰዎች ትክክለኛውን አገልግሎት እንዲለዩ፣ ተጨባጭ ወሰን እንዲያዘጋጁ፣ ተግባራዊ መፍትሄዎችን እንዲተገብሩ እና ፍላጎቶች ሲቀየሩ ድጋፉ ግልጽ እንዲሆን ይረዳል።",
        "Digital services designed for real organizations.": "ለእውነተኛ ድርጅቶች የተነደፉ ዲጂታል አገልግሎቶች።",
        "Our work connects strategy, implementation and support instead of leaving each stage to a separate provider.": "ሥራችን ስትራቴጂ፣ ትግበራ እና ድጋፍን አንድ ላይ ያገናኛል።",
        "Identity, migration, collaboration, security and everyday Microsoft 365 administration.": "ማንነት፣ ማዛወር፣ ትብብር፣ ደህንነት እና ዕለታዊ Microsoft 365 አስተዳደር።",
        "AI and automation": "AI እና አውቶሜሽን",
        "Practical adoption, prompt design, workflow automation and controlled pilots.": "ተግባራዊ አቀባበል፣ ፕሮምፕት ዲዛይን፣ የስራ ሂደት አውቶሜሽን እና ቁጥጥር ያላቸው ሙከራዎች።",
        "Web and software": "ድር እና ሶፍትዌር",
        "Responsive websites, practical applications and maintainable digital tools.": "ምላሽ የሚሰጡ ድረ-ገጾች፣ ተግባራዊ መተግበሪያዎች እና ሊታከሉ የሚችሉ ዲጂታል መሳሪያዎች።",
        "Device, network, Microsoft 365 and application troubleshooting with clear escalation.": "መሳሪያ፣ አውታረመረብ፣ Microsoft 365 እና መተግበሪያ ችግሮችን በግልጽ ማሳደግ።",
        "From need to working improvement.": "ከፍላጎት ወደ ተግባራዊ ማሻሻያ።",
        "confidence and purpose.": "እምነት እና ዓላማ።",
        "clear, useful action.": "ግልጽ እና ጠቃሚ እርምጃ።",
        "real organizations.": "እውነተኛ ድርጅቶች።",
        "working improvement.": "ተግባራዊ ማሻሻያ።",
        "Understand Needs": "ፍላጎቶችን መረዳት",
        "Plan Solutions": "መፍትሄዎችን ማቀድ",
        "Implement": "መተግበር",
        "Support & Improve": "ድጋፍ እና ማሻሻል",
        "Cash Register System": "ገበያ የገንዘብ መዝገብ ስርዓት",
        "YOUR DIGITAL PARTNER IN ETHIOPIA": "በኢትዮጵያ የዲጂታል አጋርዎ",
        "Technology that moves your business forward.": "ንግድዎን ወደፊት የሚያራምድ ቴክኖሎጂ።",
        "Practical expertise for real business needs.": "ለእውነተኛ የንግድ ፍላጎቶች ተግባራዊ እውቀት።",
        "Practical expertise for": "ተግባራዊ እውቀት ለ",
        "real business needs.": "እውነተኛ የንግድ ፍላጎቶች።",
        "AsterIT helps organizations improve digital systems, collaboration, automation, web presence and technical support.": "AsterIT ድርጅቶች ዲጂታል ሥርዓቶችን፣ ትብብርን፣ አውቶሜሽንን፣ የድር መገኘትን እና የIT ድጋፍን እንዲያሻሽሉ ይረዳል።",
        "We bring Microsoft 365, AI, automation, web development and practical IT support together to solve real business problems.": "Microsoft 365፣ AI፣ አውቶሜሽን፣ የድር ልማት እና ተግባራዊ የIT ድጋፍን በአንድ ላይ በማጣመር እውነተኛ የንግድ ችግሮችን እንፈታለን።",
        "For small businesses, teams, schools and growing organizations that need a clearer digital path.": "ግልጽ የዲጂታል መንገድ ለሚፈልጉ አነስተኛ ንግዶች፣ ቡድኖች፣ ትምህርት ቤቶች እና እያደጉ ያሉ ድርጅቶች።",
        "Explore services": "አገልግሎቶችን ይመልከቱ",
        "Request a quote": "ዋጋ ጥያቄ ይላኩ",
        "Explore our work": "ስራዎቻችንን ይመልከቱ",
        "Get to know us": "ስለ እኛ ይወቁ",
        "A PARTNER FOR PROGRESS": "ለእድገት አጋር",
        "Technology is only valuable when people can understand it, use it, and benefit from it.": "ቴክኖሎጂ ሰዎች ሲረዱት፣ ሲጠቀሙበት እና ጥቅሙን ሲያገኙ ብቻ ጠቃሚ ነው።",
        "WHAT WE DO": "የምናደርገው",
        "The right expertise.": "ትክክለኛው እውቀት።",
        "One connected team.": "አንድ የተገናኘ ቡድን።",
        "Practical digital services for organizations that need clarity, reliability and measurable progress.": "ግልጽነት፣ አስተማማኝነት እና ሊለካ የሚችል እድገት የሚፈልጉ ድርጅቶች ተግባራዊ ዲጂታል አገልግሎቶች።",
        "Microsoft 365": "Microsoft 365",
        "AI & automation": "AI እና አውቶሜሽን",
        "Web development": "የድር ልማት",
        "IT support": "የIT ድጋፍ",
        "Graphic design & branding": "ግራፊክ ዲዛይን እና ብራንዲንግ",
        "View all services": "ሁሉንም አገልግሎቶች ይመልከቱ",
        "DIGITAL PRODUCTS": "ዲጂታል ምርቶች",
        "Purposeful tools.": "በዓላማ የተገነቡ መሳሪያዎች።",
        "Built for real work.": "ለእውነተኛ ሥራ የተገነቡ።",
        "RESOURCE CENTER": "የግብዓት ማዕከል",
        "Practical resources for": "ተግባራዊ ግብዓቶች ለ",
        "your next step.": "ቀጣዩ እርምጃዎ።",
        "All resources": "ሁሉም ግብዓቶች",
        "Guides": "መመሪያዎች",
        "Checklists": "የማረጋገጫ ዝርዝሮች",
        "Templates": "ቅጦች",
        "Documents": "ሰነዶች",
        "A CLEARER WAY FORWARD": "የበለጠ ግልጽ ወደፊት የሚወስድ መንገድ",
        "Small enough to care.": "ትንሽ ነን ስለዚህ እንንከባከባለን።",
        "Ready to make progress.": "እድገትን ለመሥራት ዝግጁ።",
        "WHY ASTERIT": "ለምን AsterIT",
        "Technology is the tool.": "ቴክኖሎጂ መሳሪያ ነው።",
        "People are the point.": "ሰዎች ዋና ነጥብ ናቸው።",
        "LET’S MAKE SOMETHING MATTER": "ጠቃሚ ነገር እንሥራ",
        "Have a good idea?": "ጥሩ ሀሳብ አለዎት?",
        "Let’s talk it through.": "አንድ ላይ እንወያይ።",
        "Start a conversation": "ውይይት ጀምር",
        "Secure collaboration.": "ደህንነቱ የተጠበቀ ትብብር።",
        "One connected workplace.": "አንድ የተገናኘ የስራ ቦታ።",
        "Useful intelligence.": "ጠቃሚ ብልህነት።",
        "Responsible implementation.": "ተጠያቂ ትግበራ።",
        "Consistent communication.": "ወጥ ግንኙነት።",
        "Create visual identity and practical business materials that communicate clearly across presentations, profiles, brochures and digital channels.": "በማቅረቢያዎች፣ ፕሮፋይሎች፣ ብሮሸሮች እና ዲጂታል ቻናሎች ላይ ግልጽ የሚገልጹ የምስል መለያ እና ተግባራዊ የንግድ ቁሳቁሶችን ይፍጠሩ።",
        "Plan and build responsive websites, customer portals and practical web applications with clear content and maintainable operations.": "ግልጽ ይዘት እና ሊታከሉ ሲችሉ የሚቆዩ ስራዎች ያላቸው ምላሽ የሚሰጡ ድረ-ገጾች፣ የደንበኛ ፖርታሎች እና ተግባራዊ የድር መተግበሪያዎችን ያቅዱና ይገንቡ።",
        "Chat and channels": "ውይይት እና ቻናሎች",
        "Meetings": "ስብሰባዎች",
        "File collaboration": "የፋይል ትብብር",
        "Teams that want clearer communication and collaboration.": "ግልጽ ግንኙነት እና ትብብር የሚፈልጉ ቡድኖች።",
        "Professionals who want dependable, organized communication.": "አስተማማኝና የተደራጁ ግንኙነት የሚፈልጉ ሙያተኞች።",
        "PROJECT OVERVIEW": "የፕሮጀክት አጠቃላይ እይታ",
        "Your next big idea.": "ቀጣዩ ትልቅ ሀሳብዎ።",
        "Project progress": "የፕሮጀክት ሂደት",
        "Updated just now": "አሁን ተዘምኗል",
        "Practical digital services for organizations that need clarity, reliability and measurable progress.": "ግልጽነት፣ አስተማማኝነት እና ሊለካ የሚችል እድገት የሚፈልጉ ድርጅቶች ተግባራዊ ዲጂታል አገልግሎቶች።",
        "Copilot, AI productivity, workflow automation, agents and prompt engineering.": "Copilot፣ AI ምርታማነት፣ የስራ ሂደት አውቶሜሽን፣ ኤጀንቶች እና ፕሮምፕት ንድፍ።",
        "Remote support, troubleshooting, device setup, help desk and IT consulting.": "የርቀት ድጋፍ፣ ችግር መፍታት፣ መሳሪያ ማዋቀር፣ help desk እና የIT ምክክር።",
        "MVP available locally": "MVP በአካባቢ ይገኛል",
        "Small businesses": "አነስተኛ ንግዶች",
        "All resources": "ሁሉም ግብዓቶች",
        "AI Starter Guide": "AI መነሻ መመሪያ",
        "Website Launch Checklist": "የድረ-ገጽ ማስነሻ የማረጋገጫ ዝርዝር",
        "IT Support Request": "የIT ድጋፍ ጥያቄ",
        "Automation Opportunity Map": "የአውቶሜሽን እድል ካርታ",
        "Digital Transformation Roadmap": "የዲጂታል ለውጥ የስራ እቅድ",
        "A clear sequence from discovery and prioritization to delivery and improvement.": "ከግኝትና ቅድሚያ እስከ ማድረስና ማሻሻያ ግልጽ ቅደም ተከተል።",
        "Simple controls for passwords, MFA, links, updates, backups and devices.": "ለይለፍ ቃሎች፣ MFA፣ አገናኞች፣ ዝማኔዎች፣ ምትኬዎች እና መሳሪያዎች ቀላል መቆጣጠሪያዎች።",
        "Review content, accessibility, forms, SEO, security and operations before launch.": "ከመለቀቅ በፊት ይዘት፣ ተደራሽነት፣ ቅጾች፣ SEO፣ ደህንነት እና ስራዎችን ይገምግሙ።",
        "Capture device, service, error, impact and troubleshooting details clearly.": "መሳሪያ፣ አገልግሎት፣ ስህተት፣ ተጽዕኖ እና ችግር መፍታት ዝርዝሮችን በግልጽ ይመዝግቡ።",
        "Capture the device, error, impact and troubleshooting details needed for diagnosis.": "ለመፍታት የሚያስፈልጉ መሳሪያ፣ ስህተት፣ ተጽዕኖ እና የችግር መፍታት ዝርዝሮችን ይያዙ።",
        "Read checklist": "የማረጋገጫ ዝርዝርን ያንብቡ",
        "Read guide": "መመሪያን ያንብቡ",
        "Read overview": "አጭር እይታን ያንብቡ",
        "Read template": "ቅጹን ያንብቡ",
        "EXPLORE": "ይመልከቱ",
        "Our Work": "ስራዎቻችን",
        "About": "ስለ እኛ",
        "GET STARTED": "ጀምር",
        "Back to top": "ወደ ላይ",
        "የWINDOWS ዴስክቶፕ": "የWindows ዴስክቶፕ",
        "ሽያጭ management": "የሽያጭ አስተዳደር",
        "ክምችት control": "የክምችት ቁጥጥር",
        "የደንበኛ መዝገቦች, credit balances and payment history.": "የደንበኛ መዝገቦች፣ የብድር ቀሪ ሂሳቦች እና የክፍያ ታሪክ።",
        "የመጪ ሰርቨር and terminal planning": "የመጪ ሰርቨር እና የተርሚናል እቅድ",
        "SYSTEM REQUIREMENTS": "የስርዓት መስፈርቶች",
        "Verify before commercial release.": "ከንግድ ስሪት በፊት ያረጋግጡ።",
        "Minimum Windows, memory, storage and supported architecture will be published after installation testing.": "ዝቅተኛ Windows፣ ማህደረ ትውስታ፣ ማከማቻ እና የሚደገፍ አካባቢ ከመጫን ሙከራ በኋላ ይገለጻሉ።",
        "Minimum Android version, memory and storage will be published after device testing.": "ዝቅተኛ የAndroid ስሪት፣ ማህደረ ትውስታ እና ማከማቻ ከመሳሪያ ሙከራ በኋላ ይገለጻሉ።",
        "አካባቢያዊ operation": "አካባቢያዊ ስራ",
        "Activated installations are designed for offline use. Internet is not required for ordinary daily sales.": "የተነቃ መጫኛዎች ከመስመር ውጭ እንዲሰሩ ተዘጋጅተዋል። ለዕለታዊ ሽያጭ ኢንተርኔት አያስፈልግም።",
        "RELEASE & DOWNLOAD STATUS": "የስሪት እና የማውረድ ሁኔታ",
        "Release files prepared": "የስሪት ፋይሎች ተዘጋጅተዋል",
        "Purchase unavailable": "ግዢ አሁን አይገኝም",
        "Customer portal preview": "የደንበኛ ፖርታል ቅድመ-እይታ",
        "Review course details, intended learners and practical modules.": "የኮርስ ዝርዝሮችን፣ የታሰቡ ተማሪዎችን እና ተግባራዊ ሞጁሎችን ይገምግሙ።",
        "Confirm availability.": "ተገኝነትን ያረጋግጡ።",
        "Select a course": "ኮርስ ይምረጡ",
        "View course & register": "ኮርሱን ይመልከቱ እና ይመዝግቡ",
        "View course & practice": "ኮርሱን ይመልከቱ እና ይለማመዱ",
        "Microsoft Outlook Essentials": "Microsoft Outlook መሰረታዊ ኮርስ",
        "Microsoft Intune Essentials": "Microsoft Intune መሰረታዊ ኮርስ",
        "Microsoft Teams Essentials": "Microsoft Teams መሰረታዊ ኮርስ",
        "Microsoft 365 Essentials": "Microsoft 365 መሰረታዊ ኮርስ",
        "Prompt Engineering": "ፕሮምፕት ንድፍ",
        "Digital Productivity": "ዲጂታል ምርታማነት",
        "Cybersecurity Awareness": "የሳይበር ደህንነት ግንዛቤ",
        "AI Fundamentals": "AI መሰረታዊ",
        "Copilot Essentials": "Copilot መሰረታዊ",
        "Professionals and teams improving everyday digital workflows.": "ዕለታዊ ዲጂታል ሂደቶችን የሚያሻሽሉ ሙያተኞች እና ቡድኖች።",
        "Basic use of a computer and common office tools.": "የኮምፒዩተር መሰረታዊ አጠቃቀም እና የተለመዱ የቢሮ መሳሪያዎች።",
        "1 day or 4 x 90-minute sessions": "1 ቀን ወይም 4 × 90 ደቂቃ ክፍለ ጊዜዎች",
        "1 day or 3 x 90-minute sessions": "1 ቀን ወይም 3 × 90 ደቂቃ ክፍለ ጊዜዎች",
        "Half day or 2 x 90-minute sessions": "ግማሽ ቀን ወይም 2 × 90 ደቂቃ ክፍለ ጊዜዎች",
        "Confirm availability.": "ተገኝነትን ያረጋግጡ።",
        "Select a course": "ኮርስ ይምረጡ",
        "View course & register": "ኮርሱን ይመልከቱ እና ይመዝግቡ",
        "View course & practice": "ኮርሱን ይመልከቱ እና ይለማመዱ",
        "PROJECT OVERVIEW": "የፕሮጀክት አጠቃላይ እይታ",
        "Your next big idea.": "ቀጣዩ ትልቅ ሀሳብዎ።",
        "Project progress": "የፕሮጀክት ሂደት",
        "Updated just now": "አሁን ተዘምኗል",
        "On track": "በትክክል በሂደት ላይ",
        "From your first question to a complete solution, we bring strategy, design, implementation and support together in one practical team.": "ከመጀመሪያው ጥያቄ እስከ የተሟላ መፍትሄ፣ ስትራቴጂን፣ ዲዛይንን፣ ትግበራን እና ድጋፍን በአንድ ተግባራዊ ቡድን እናጣምራለን።",
        "Practical digital services for organizations that need clarity, reliability and measurable progress.": "ግልጽነት፣ አስተማማኝነት እና ሊለካ የሚችል እድገት የሚፈልጉ ድርጅቶች ተግባራዊ ዲጂታል አገልግሎቶች።",
        "Copilot, AI productivity, workflow automation, agents and prompt engineering.": "Copilot፣ AI ምርታማነት፣ የስራ ሂደት አውቶሜሽን፣ ኤጀንቶች እና ፕሮምፕት ንድፍ።",
        "Remote support, troubleshooting, device setup, help desk and IT consulting.": "የርቀት ድጋፍ፣ ችግር መፍታት፣ መሳሪያ ማዋቀር፣ help desk እና የIT ምክክር።",
        "Your next step.": "ቀጣይ እርምጃዎ።",
        "All resources": "ሁሉም ግብዓቶች",
        "Read checklist": "የማረጋገጫ ዝርዝርን ያንብቡ",
        "Read guide": "መመሪያን ያንብቡ",
        "Read overview": "አጭር እይታን ያንብቡ",
        "Read template": "ቅጹን ያንብቡ",
        "Download": "ያውርዱ",
        "AI Starter Guide": "AI መነሻ መመሪያ",
        "Website Launch Checklist": "የድረ-ገጽ ማስነሻ ማረጋገጫ ዝርዝር",
        "IT Support Request": "የIT ድጋፍ ጥያቄ",
        "Automation Opportunity Map": "የአውቶሜሽን እድል ካርታ",
        "Digital Transformation Roadmap": "የዲጂታል ለውጥ እቅድ",
        "AI Prompt Library & Playground": "የAI ፕሮምፕት ቤተ-መጻሕፍት እና መጫወቻ ቦታ",
        "A clear sequence from discovery and prioritization to delivery and improvement.": "ከግኝትና ቅድሚያ እስከ ማድረስና ማሻሻያ ግልጽ ቅደም ተከተል።",
        "Your next step.": "ቀጣይ እርምጃዎ።",
        "Your next step": "ቀጣይ እርምጃዎ",
        "Ready to make progress.": "ለእድገት ዝግጁ።",
        "Understand Needs": "ፍላጎቶችን መረዳት",
        "Plan Solutions": "መፍትሄዎችን ማቀድ",
        "Choose a service": "አገልግሎት ይምረጡ",
        "We review your request.": "ጥያቄዎን እንገምግማለን።",
        "We discuss your goals.": "ግቦችዎን እንወያያለን።",
        "EXPLORE": "ይመልከቱ",
        "Our Work": "ስራዎቻችን",
        "About": "ስለ እኛ",
        "GET STARTED": "ጀምር",
        "Back to top": "ወደ ላይ",
        "Only demonstrable work is shown as developed.": "በእውነት የተገለጸ ስራ ብቻ እንደተሰራ ይታያል።",
        "ASTERPLATFORM": "ASTERIT መድረክ",
        "Bilingual site, issue management and guided troubleshooting": "ባለሁለት ቋንቋ ድረ-ገጽ፣ ጉዳይ አስተዳደር እና የተመራ መፍታት",
        "Developed": "ተሰርቷል",
        "KlipsBuilder": "KlipsBuilder",
        "MVP available locally": "MVP በአካባቢ ይገኛል",
        "Visual identity, business presentations, profiles, brochures and digital graphics.": "የንግድ ማንነት፣ የንግድ ማቅረቢያዎች፣ የኩባንያ ፕሮፋይሎች፣ ብሮሸሮች እና ዲጂታል ግራፊክስ።",
        "Offline desktop and Android business management": "ከመስመር ውጭ የWindows ኮምፒዩተር እና የአንድሮይድ የንግድ አስተዳደር",
        "MVP available locally": "MVP በአካባቢ ይገኛል",
        "Browse prompt patterns, test prompts, improve them and practice Prompt Engineering.": "የፕሮምፕት ቅጦችን ይመልከቱ፣ ፕሮምፕቶችን ይሞክሩ፣ ያሻሽሉ እና የፕሮምፕት ንድፍ ልምምድ ያድርጉ።",
        "AI Prompt Library & Playground": "AI ፕሮምፕት ቤተ-መጻሕፍት እና መጫወቻ ቦታ",
        "Agree scope, responsibilities and measures.": "ስፋትን፣ ሃላፊነቶችን እና የስኬት መለኪያዎችን ይስማሙ።",
        "ASTERIT • BUILT WITH PURPOSE •": "ASTERIT • በዓላማ የተሰራ •",
        "Plan, configure and support Microsoft 365 for secure collaboration across Teams, SharePoint, OneDrive and Outlook.": "Teams፣ SharePoint፣ OneDrive እና Outlook ላይ ደህንነቱ የተጠበቀ ትብብር እንዲኖር Microsoft 365ን ያቅዱ፣ ያዋቅሩ እና ይደግፉ።",
        "Setup and administration": "ማዋቀር እና አስተዳደር",
        "Intune and device support": "Intune እና የመሳሪያ ድጋፍ",
        "Build responsive business websites and practical web applications around clear content, accessibility and reliable operations.": "ግልጽ ይዘት፣ ተደራሽነት እና አስተማማኝ አሠራር ያላቸው ምላሽ የሚሰጡ የንግድ ድረ-ገጾችን እና ተግባራዊ የድር መተግበሪያዎችን ይገንቡ።",
        "Web applications and maintenance": "የድር መተግበሪያዎች እና መሠንጠር",
        "Resolve technical issues through remote support, guided troubleshooting, helpdesk processes and ongoing IT consulting.": "የርቀት ድጋፍ፣ የተመራ መፍታት፣ የhelpdesk ሂደቶች እና ቀጣይነት ያለው የIT ምክክር በመጠቀም የቴክኒክ ችግሮችን ይፍቱ።",
        "Device setup and troubleshooting": "የመሳሪያ ማዋቀር እና ችግር መፍታት",
        "Create consistent visual identity and practical materials for presentations, profiles, brochures and digital channels.": "ለማቅረቢያዎች፣ ፕሮፋይሎች፣ ብሮሸሮች እና ዲጂታል ቻናሎች ወጥ የሆነ የምስል መለያ እና ተግባራዊ ቁሳቁሶችን ይፍጠሩ።",
        "Brand materials and graphics": "የብራንድ ቁሳቁሶች እና ግራፊክስ",
        "Presentations and company profiles": "ማቅረቢያዎች እና የኩባንያ ፕሮፋይሎች",
        "Register interest": "ፍላጎት ይመዝግቡ",
        "Manage work clearly.": "ስራን በግልጽ ያስተዳድሩ።",
        "Use Outlook, Teams, OneDrive and SharePoint as one practical collaboration environment.": "Outlook፣ Teams፣ OneDrive እና SharePointን እንደ አንድ ተግባራዊ የትብብር አካባቢ ይጠቀሙ።",
        "Microsoft Outlook Essentials": "የMicrosoft Outlook መሰረታዊ ኮርስ",
        "Manage email, calendar, contacts and professional communication efficiently.": "ኢሜይል፣ ቀን መቁጠሪያ፣ የግንኙነት ሰዎች እና ሙያዊ ግንኙነትን በብቃት ያስተዳድሩ።",
        "Microsoft Intune Essentials": "የMicrosoft Intune መሰረታዊ ኮርስ",
        "Understand AI concepts, responsible use and practical business opportunities.": "የAI ፅንሰ-ሀሳቦችን፣ ተጠያቂ አጠቃቀምን እና ተግባራዊ የንግድ እድሎችን ይረዱ።",
        "Create clear prompts, structured instructions and repeatable AI practice.": "ግልጽ ፕሮምፕቶችን፣ የተዋቀሩ መመሪያዎችን እና ሊደገሙ የሚችሉ የAI ልምምዶችን ይፍጠሩ።",
        "Support users safely.": "ተጠቃሚዎችን በደህንነት ይደግፉ።",
        "Protect everyday work.": "ዕለታዊ ስራዎችን ይጠብቁ።",
        "Learn ticket handling, troubleshooting, documentation and customer communication.": "የቲኬት አስተዳደር፣ መፍታት፣ ሰነድ አያያዝ እና የደንበኛ ግንኙነትን ይማሩ።",
        "Organize work.": "ስራን ያደራጁ።",
        "Improve everyday workflows.": "ዕለታዊ ሂደቶችን ያሻሽሉ።",
        "Improve file organization, collaboration, email, calendar and meeting routines.": "የፋይል ድርጅትን፣ ትብብርን፣ ኢሜይልን፣ ቀን መቁጠሪያን እና የስብሰባ ልምምዶችን ያሻሽሉ።",
        "Read More": "ተጨማሪ ያንብቡ",
        "Review users, identity, content, collaboration and migration before setup.": "ከማዋቀር በፊት ተጠቃሚዎችን፣ ማንነትን፣ ይዘትን፣ ትብብርን እና ማዛወርን ይገምግሙ።",
        "Assess data, workflows, people and governance before a pilot.": "ከሙከራ በፊት ውሂብ፣ ሂደቶች፣ ሰዎች እና አስተዳደርን ይገምግሙ።",
        "Browse prompt patterns, test prompts and refine repeatable AI instructions.": "የፕሮምፕት ቅጦችን ይመልከቱ፣ ፕሮምፕቶችን ይሞክሩ እና ሊደገሙ የሚችሉ የAI መመሪያዎችን ያሻሽሉ።",
        "Scope drafts are not binding quotations or contracts.": "የስፋት ረቂቆች አስገዳጅ የዋጋ ጥቅሶች ወይም ኮንትራቶች አይደሉም።",
        "Product roadmap items are labelled by status and are not promised as available functionality.": "የምርት መንገድ ንጥሎች በሁኔታ ይለያያሉ፣ እንደ ተገኙ ተግባራት አይቀጠሩም።",
        "GUIDED IT SUPPORT": "የተመራ የIT ድጋፍ",
        "Fix the problem": "ችግሩን እንፍታ",
        "step by step.": "ደረጃ በደረጃ",
        "Choose a problem area, follow guided checks and register a support issue if the problem remains.": "ችግሩ ያለበትን ክፍል ይምረጡ፣ የተመራ ምርመራዎችን ይከተሉ እና ችግሩ ካልተፈታ የድጋፍ ጉዳይ ይመዝግቡ።",
        "Start Guided Troubleshooting": "የተመራ መፍትሔ ይጀምሩ",
        "Register a support issue": "የድጋፍ ጉዳይ ይመዝግቡ",
        "GUIDED CATEGORIES": "የተመራ ምድቦች",
        "Choose the affected area.": "የተጎዳውን ክፍል ይምረጡ",
        "Start with the system or service that is causing the issue.": "ችግሩን በሚያስከትለው ስርዓት ወይም አገልግሎት ይጀምሩ።",
        "Devices and Internet": "መሳሪያዎችና ኢንተርኔት",
        "Slow devices, updates, Wi-Fi, network outages and printer setup.": "ዝግታ መሳሪያዎች፣ ዝማኔዎች፣ Wi-Fi፣ ኢንተርኔት መቋረጥ እና አታሚ ማዋቀር።",
        "Sign-in, email, Teams, OneDrive, MFA, licenses and SharePoint.": "መግቢያ፣ ኢሜይል፣ Teams፣ OneDrive፣ MFA፣ ፈቃዶች እና SharePoint።",
        "Login, sales, stock, payments and license activation.": "መግቢያ፣ ሽያጭ፣ ክምችት፣ ክፍያዎች እና ፈቃድ ማግበር።",
        "Sign-in, customer records, reports and exports.": "መግቢያ፣ የደንበኛ መዝገቦች፣ ሪፖርቶች እና መላክ።",
        "GPS, fare calculation, receipts and payments.": "GPS፣ የታክሲ ዋጋ ስሌት፣ ደረሰኞች እና ክፍያዎች።",
        "Page loading, forms, publishing, previews and templates.": "ገጽ መከፈት፣ ቅጾች፣ ማሳተም፣ ቅድመ-እይታ እና ቴምፕሌቶች።",
        "Websites and Website Builder": "ድር ጣቢያዎችና ድር ገንቢ",
        "SUPPORT CHECK": "የድጋፍ ምርመራ",
        "STEP 1": "ደረጃ 1",
        "What is affected?": "ምን ተጎድቷል?",
        "Microsoft 365DeviceNetwork": "Microsoft 365ና መሳሪያና ኢንተርኔት",
        "Choose a category": "ምድብ ይምረጡ",
        "Follow clear checks and next steps.": "ግልጽ ምርመራዎችን እና ቀጣይ እርምጃዎችን ይከተሉ።",
        "Start check": "ምርመራ ይጀምሩ",
        "IT Support": "የIT ድጋፍ",
        "Register Issue": "ጉዳይ ይመዝግቡ",
        "Microsoft 365": "Microsoft 365",
        "Device": "መሳሪያ",
        "Network": "ኢንተርኔት",
        "Aster CRM": "Aster CRM",
        "Ethiopia Smart Taxi": "ኢትዮጵያ ስማርት ታክሲ",
        "ገበያ Cash Register System": "ገበያ የገንዘብ መዝገብ ስርዓት",
        "Vision, mission and values.": "ራዕይ፣ ተልዕኮ እና እሴቶች።",
        "Prompt & Script":"ፕሮምፕትና ስክሪፕት",
        "Write a clear message and turn the idea into a short video script.":"ግልጽ መልዕክት ይጻፉ እና ሀሳቡን ወደ አጭር የቪዲዮ ስክሪፕት ይቀይሩ።",
        "Scene Timeline":"የትዕይንት የጊዜ መስመር",
        "Plan scenes, duration and visuals in a simple ordered storyboard.":"ትዕይንቶችን፣ ቆይታን እና እይታዎችን በቀላል የታዘዘ ስታሪቦርድ ያቅዱ።",
        "Voice & Timing":"ድምጽና ጊዜ",
        "Organize narration, scene pace and on-screen text before export.":"ማነጋገሪያ፣ የትዕይንት ፍጥነት እና የሚታይ ጽሁፍ ከመውጣት በፊት ያዘጋጁ።",
        "Export & Share":"ያውርዱ እና ያጋሩ",
        "Save the project and download a script or storyboard as structured files.":"ፕሮጀክቱን ያስቀምጡ እና ስክሪፕት ወይም ስታሪቦርድ እንደ የተዋቀሩ ፋይሎች ያውርዱ።",
        "Create clear social video stories.": "ግልጽ የማህበራዊ ሚዲያ ቪዲዮ ታሪኮችን ይፍጠሩ።",
        "Video workspace": "የቪዲዮ ስራ ቦታ",
        "Projects": "ፕሮጀክቶች",
        "Scenes": "ትዕይንቶች",
        "Add scene": "ትዕይንት ጨምር",
        "Generate local script": "የአካባቢ ስክሪፕት ይፍጠሩ",
        "Generate scene plan": "የትዕይንት እቅድ ይፍጠሩ",
        "Export project": "ፕሮጀክት ያውርዱ",
        "Export script": "ስክሪፕት ያውርዱ",
        "Storyboard preview": "የታሪክ ቦርድ ቅድመ-እይታ",
        "Project title": "የፕሮጀክት ርዕስ",
        "Format": "ቅርጸት",
        "Style": "ዘይቤ",
        "Scene title": "የትዕይንት ርዕስ",
        "Voice or on-screen text": "ድምጽ ወይም በማያ ላይ ያለ ጽሁፍ",
        "Visual direction": "የምስል አቅጣጫ",
        "Seconds": "ሰከንዶች",
        "Image or video": "ምስል ወይም ቪዲዮ",
        "Remove scene": "ትዕይንት አስወግድ",
        "Remove media": "ሚዲያ አስወግድ",
        "Issue Management": "ጉዳይ አስተዳደር",
        "Troubleshooting": "መፍትሔ",
        "Guided help": "የተመራ ድጋፍ",
        "Register issue": "ጉዳይ ይመዝግቡ",
        "A complete bilingual business platform for AsterIT services, training, resources, digital products and customer enquiries.": "ለAsterIT አገልግሎቶች፣ ስልጠናዎች፣ ሀብቶች፣ ዲጂታል ምርቶችና የደንበኛ ጥያቄዎች የተዋቀረ ባለሁለት ቋንቋ የንግድ ፕላትፎርም።",
        "Sign in": "ይግቡ",
        "Create account": "መለያ ይፍጠሩ",
        "Sign out": "ይውጡ",
        "Name": "ስም",
        "Password": "የይለፍ ቃል",
        "Download course document": "የኮርስ ሰነድ ያውርዱ",
        "ONLINE TRAINING": "የኦንላይን ስልጠና",
        "Back to home": "ወደ መነሻ ይመለሱ",
        "Outlook and email": "Outlookና ኢሜይል",
        "Teams collaboration": "Teams ትብብር",
        "OneDrive file management": "OneDrive ፋይል አስተዳደር",
        "SharePoint basics": "SharePoint መሰረታዊ",
        "Individuals and teams that want a confident, consistent approach to Microsoft 365.": "በMicrosoft 365 ላይ እምነት ያለውና ወጥ አቀራረብ የሚፈልጉ ግለሰቦች እና ቡድኖች።",
        "RELATED": "ተዛማጅ",
        "Continue with the next step.": "ቀጣዩን እርምጃ ይቀጥሉ።",
        "Open": "ይክፈቱ",
        "ONLINE TRAINING": "የኦንላይን ስልጠና",
        "AsterIT SERVICES": "የAsterIT አገልግሎቶች",
        "DIGITAL PRODUCT": "ዲጂታል ምርት",
        "OUR WORK": "ስራዎቻችን",
        "LEGAL": "ህጋዊ",
        "Back to home": "ወደ መነሻ ይመለሱ",
        "Who it is for": "ለማን የሚሆን",
        "RELATED": "ተዛማጅ",
        "Continue with the next step.": "ቀጣዩን እርምጃ ይቀጥሉ።",
        "Open": "ይክፈቱ",
        "Related resource": "ተዛማጅ ሀብት",
        "Request a quote": "የዋጋ ጥያቄ",
        "Request a quote ↗": "የዋጋ ጥያቄ ↗",
        "What we can help you do.": "እንዴት ልንረዳዎ እንችላለን",
        "Practical expertise for real business needs.": "ለንግድ ድርጅቶች ተጨባጭ ፍላጎቶች የሚሆን ተግባራዊ ሙያዊ ዕውቀት።",
        "WHAT WE PROVIDE": "የምንሰጠው",
        "HOW ENGAGEMENTS WORK": "የስራ ትብብር እንዴት እንደሚሰራ",
        "Microsoft 365 Solutions": "Microsoft 365 መፍትሄዎች",
        "AI & Automation": "AIና አውቶሜሽን",
        "Web Design & Development": "የድር ዲዛይንና ልማት",
        "Graphic Design & Branding": "ግራፊክ ዲዛይንና ብራንዲንግ",
        "IT Support & Managed Services": "የIT ድጋፍና የተዳደረ አገልግሎት",
        "Let’s discuss": "እንወያይ",
        "Guide": "መመሪያ",
        "Checklist": "የማረጋገጫ ዝርዝር",
        "Template": "ቅጽ",
        "Document": "ሰነድ",
        "Planning tool": "የእቅድ መሳሪያ",
        "6 steps": "6 ደረጃዎች",
        "AsterIT Resource Center": "የAsterIT የግብዓት ማዕከል",
        "ON THIS PAGE": "በዚህ ገጽ ላይ",
        "Thoughtful technology. Real progress.": "በጥንቃቄ የተሰራ ቴክኖሎጂ። እውነተኛ እድገት።",
        "Start a conversation": "ውይይት ይጀምሩ",
        "Start a conversation ↗": "ውይይት ይጀምሩ ↗",
        "Let’s discuss ": "እንወያይ ",
        "Tell us what you want to achieve. We review the request and prepare a clear next step.": "ምን ማሳካት እንደሚፈልጉ ይንገሩን። ጥያቄዎን እንገምግማለን እና ግልጽ ቀጣይ እርምጃ እናዘጋጃለን።",
        "CONTACT DETAILS": "የመገናኛ ዝርዝሮች",
        "Start a conversation.": "ውይይት ይጀምሩ።",
        "Choose the form, or contact AsterIT directly.": "ቅጹን ይምረጡ፣ ወይም ከAsterIT ጋር በቀጥታ ያገናኙ።",
        "Call AsterIT": "AsterITን ይደውሉ",
        "Guides, checklists, templates and working documents for Microsoft 365, AI, automation, IT support and website projects.": "ለMicrosoft 365፣ AI፣ አውቶሜሽን፣ IT ድጋፍ እና የድር ጣቢያ ፕሮጀክቶች መመሪያዎች፣ የማረጋገጫ ዝርዝሮች፣ ቅጦች እና የስራ ሰነዶች።",
        "Choose one low-risk task": "አነስተኛ አደጋ ያለው አንድ ስራ ይምረጡ",
        "Print / save PDF": "PDF አትም / አስቀምጥ",
        "Start with a repetitive task that has a clear process and a measurable outcome. Avoid broad promises and choose a pilot that is easy to review.": "ግልጽ ሂደት እና ሊለካ የሚችል ውጤት ያለው ተደጋጋሚ ስራ ይጀምሩ። ሰፊ ቃልኪዳኖችን ያስወግዱ እና ለመገምገም ቀላል የሆነ ሙከራ ይምረጡ።",
        "Do not include passwords, confidential records or personal data in prompts. Confirm approved tools, access and retention rules before testing.": "የይለፍ ቃሎችን፣ ሚስጥራዊ መዝገቦችን ወይም የግል መረጃን በፕሮምፕቶች አያካትቱ። ከሙከራ በፊት የተፈቀዱ መሳሪያዎችን፣ መዳረሻን እና ማቆያ ደንቦችን ያረጋግጡ።",
        "Use representative users and compare the workflow against the current process. Require human review for important decisions.": "የተወከሉ ተጠቃሚዎችን ይጠቀሙ እና ስራውን ከአሁኑ ሂደት ጋር ያነጻጽሩ። አስፈላጊ ለሆኑ ውሳኔዎች የሰው ግምገማ ያስፈልጋል።",
        "Record time, quality and error rates. Keep only workflows that create repeatable, verified benefit.": "ጊዜን፣ ጥራትን እና የስህተት መጠኖችን ይመዝግቡ። ሊደጋገሙ የሚችሉ እና የተረጋገጠ ጥቅም የሚፈጥሩ ስራ ፍሰቶችን ብቻ ይጠብቁ።",
        "Define the task": "ስራውን ይግለጹ",
        "State the starting point and desired result.": "መነሻ ነጥቡን እና የተፈለገውን ውጤት ይግለጹ።",
        "Check the risk": "አደጋውን ይፈትሹ",
        "Identify data, review and responsibility needs.": "መረጃ፣ ግምገማ እና ኃላፊነት ፍላጎቶችን ይለዩ።",
        "Run a pilot": "ሙከራ ያካሂዱ",
        "Use a small representative group.": "ትንሽ የተወከለ ቡድን ይጠቀሙ።",
        "Measure": "ይለኩ",
        "Compare time, quality and exceptions.": "ጊዜን፣ ጥራትን እና ልዩ ነገሮችን ያነጻጽሩ።",
        "Start with a repetitive task that has a clear process and a measurable outcome.": "ግልጽ ሂደትና ሊለካ የሚችል ውጤት ያለው ተደጋጋሚ ስራ ይጀምሩ።",
        "Remove sensitive data": "ሚስጥራዊ መረጃን ያስወግዱ",
        "Do not include passwords, confidential records or personal data in prompts.": "የይለፍ ቃሎችን፣ ሚስጥራዊ መዝገቦችን ወይም የግል መረጃን በፕሮምፕቶች አያካትቱ።",
        "Test with a small group": "በትንሽ ቡድን ይሞክሩ",
        "Use representative users and compare the workflow against the current process.": "የተወከሉ ተጠቃሚዎችን ይጠቀሙ እና ስራውን ከአሁኑ ሂደት ጋር ያነጻጽሩ።",
        "Measure value": "እሴትን ይለኩ",
        "Record time, quality and error rates.": "ጊዜን፣ ጥራትን እና የስህተት መጠንን ይመዝግቡ።",
        "Practical review": "ተግባራዊ ግምገማ",
        "Customer value": "የደንበኛ እሴት",
        "Next step": "ቀጣይ እርምጃ",
        "Related resources": "ተዛማጅ ሀብቶች",
        "Services": "አገልግሎቶች",
        "Technology services": "የቴክኖሎጂ አገልግሎቶች",
        "Training programmes": "የስልጠና መርሃ ግብሮች",
        "How pricing works": "ዋጋ እንዴት እንደሚወሰን",
        "People and identity": "ሰዎችና ማንነት",
        "Information and access": "መረጃና መዳረሻ",
        "Teams and collaboration": "Teamsና ትብብር",
        "Migration and support": "ማዛወርና ድጋፍ",
        "Accounts": "መለያዎች",
        "Messages and links": "መልዕክቶችና ሊንኮች",
        "Devices and updates": "መሳሪያዎችና ዝማኔዎች",
        "Recovery and reporting": "መመለስና ሪፖርት",
        "Content and navigation": "ይዘትና አሰሳ",
        "Responsive quality": "ተስማሚ ጥራት",
        "Accessibility": "ተደራሽነት",
        "Operations and search": "ስራዎችና ፍለጋ",
        "Publication control": "የህትመት መቆጣጠሪያ",
        "Request details": "የጥያቄ ዝርዝሮች",
        "Issue information": "የችግር መረጃ",
        "Troubleshooting": "ችግር መፍታት",
        "Impact and security": "ተጽዕኖና ደህንነት",
        "Tell us what you’re working on and we’ll help clarify the next step.": "ምን ላይ እየሰሩ እንደሆነ ይንገሩን፣ ቀጣይ እርምጃውን ለማብራራት እንረዳለን።",
        "Your name *": "ስምዎ *",
        "Something else": "ሌላ ነገር",
        "Open full Resource Center": "ሙሉ የግብዓት ማዕከል ይክፈቱ",
        "Book consultation": "የምክክር ቀጠሮ",
        "Request quote": "የዋጋ ጥያቄ",
        "View projects": "ፕሮጀክቶችን ይመልከቱ",
        "Discuss a project": "ስለ ፕሮጀክት ይወያዩ",
        "INTERNAL PROJECT": "የውስጥ ፕሮጀክት",
        "Content,": "ይዘት",
        "made faster.": "በፍጥነት የተሰራ",
        "Video workflow": "የቪዲዮ ስራ ፍሰት",
        "KlipsBuilder Concept": "የKlipsBuilder ሀሳብ",
        "AI-assisted video and marketing workflow": "AI የረዳ የቪዲዮ እና የግብይት ስራ ፍሰት",
        "Customer and follow-up management concept": "የደንበኛ እና ተከታይ አስተዳደር ሀሳብ",
        "AsterIT Prompt Administration": "የAsterIT ፕሮምፕት አስተዳደር",
        "ADMINISTRATION": "አስተዳደር",
        "Content and": "ይዘትና",
        "quotation review.": "የዋጋ ጥያቄ ግምገማ።",
        "Manage local prompt examples and review local quotation drafts. This static preview is not a secure server admin system.": "የአካባቢ ፕሮምፕት ምሳሌዎችን ያስተዳድሩና የአካባቢ የዋጋ ጥያቄ ረቂቆችን ይገምግሙ። ይህ የስታቲክ ቅድመ እይታ ደህንነቱ የተጠበቀ ሰርቨር አስተዳደር አይደለም።",
        "Add prompt": "ፕሮምፕት ጨምር",
        "Stored locally in this browser.": "በዚህ ድረ-ገጽ አሳሽ አካባቢ ተቀምጧል።",
        "Category": "ምድብ",
        "Title": "ርዕስ",
        "Difficulty": "ደረጃ",
        "Advanced": "የላቀ",
        "Description": "መግለጫ",
        "Usage": "አጠቃቀም",
        "Prompt": "ፕሮምፕት",
        "Save local prompt": "የአካባቢ ፕሮምፕት አስቀምጥ",
        "MODEL STATUS": "የሞዴል ሁኔታ",
        "Local Practice": "የአካባቢ ልምምድ",
        "Enabled. No external API key is exposed.": "ነቅቷል። የውጫዊ API ቁልፍ አልተጋለጠም።",
        "External models": "የውጭ ሞዴሎች",
        "OpenAI, Gemini, Claude and Copilot remain disabled until a secure server integration is configured.": "ደህንነቱ የተጠበቀ ሰርቨር ውህደት እስኪዋቀር ድረስ OpenAI፣ Gemini፣ Claude እና Copilot ይቆማሉ።",
        "QUOTATION REVIEW": "የዋጋ ጥያቄ ግምገማ",
        "Drafts stored": "የተቀመጡ ረቂቆች",
        "in this browser.": "በዚህ አሳሽ ውስጥ።",
        "SMART SHOP ORDERS": "የገበያ ትዕዛዞች",
        "Payment and": "ክፍያና",
        "license review.": "የፈቃድ ግምገማ።",
        "Admin secret": "የአስተዳዳሪ ምስጢር",
        "Refresh orders": "ትዕዛዞችን አድስ",
        "AI Prompt Playground | AsterIT": "የAI ፕሮምፕት መጫወቻ ቦታ | AsterIT",
        "Prompt Library": "ፕሮምፕት ቤተ-መጻሕፍት",
        "AI PRACTICE": "የAI ልምምድ",
        "Practice prompts.": "ፕሮምፕቶችን ልምምድ",
        "Improve results.": "ውጤትን አሻሽል።",
        "Open Playground": "መጫወቻ ቦታ ክፈት",
        "Browse Library": "ቤተ-መጻሕፍት አስስ",
        "Model": "ሞዴል",
        "AsterIT Local Practice (enabled)": "የAsterIT አካባቢ ልምምድ (ነቅቷል)",
        "OpenAI GPT (not connected)": "OpenAI GPT (አልተገናኘም)",
        "Google Gemini (not connected)": "Google Gemini (አልተገናኘም)",
        "Anthropic Claude (not connected)": "Anthropic Claude (አልተገናኘም)",
        "Microsoft Copilot (opens provider)": "Microsoft Copilot (አቅራቢውን ይከፍታል)",
        "Exercise": "ልምምድ",
        "Choose an exercise": "ልምምድ ይምረጡ",
        "Basic Prompting": "መሠረታዊ ፕሮምፕት",
        "Role-Based Prompting": "በሚና ላይ የተመሰረተ ፕሮምፕት",
        "Context Engineering": "የአውድ ንድፍ",
        "Few-Shot Prompting": "ጥቂት ምሳሌ ፕሮምፕት",
        "Structured Prompts": "የተደረደሩ ፕሮምፕቶች",
        "Prompt Refinement": "ፕሮምፕት ማጠራቀም",
        "Output Formatting": "ውጤት አቀራረብ",
        "Prompt Evaluation": "ፕሮምፕት ግምገማ",
        "Your prompt": "ፕሮምፕትዎ",
        "Run Prompt": "ፕሮምፕት አስሂድ",
        "Improve My Prompt": "ፕሮምፕትዬን አሻሽል",
        "Copy Result": "ውጤት ቅዳ",
        "Save Result": "ውጤት አስቀምጥ",
        "MODEL OUTPUT": "የሞዴል ውጤት",
        "AsterIT Local Practice": "የAsterIT አካባቢ ልምምድ",
        "Practice mode": "የልምምድ ሁነታ",
        "Write or choose a prompt, then run it to see a structured local practice result.": "ፕሮምፕት ይጻፉ ወይም ይምረጡ፣ ከዚያ የአካባቢ ልምምድ ውጤትን ለማየት ያስነሱት።",
        "ORIGINAL PROMPT": "መጀመሪያ ፕሮምፕት",
        "IMPROVED PROMPT": "የተሻሻለ ፕሮምፕት",
        "PRACTICE EXERCISES": "የልምምድ ልምዶች",
        "Learn by doing.": "በማለማመድ ይማሩ።",
        "MODEL COMPARISON": "የሞዴል ንፅፅር",
        "Comparison is prepared.": "ንፅፅሩ ተዘጋጅቷል።",
        "No external models connected": "ምንም የውጭ ሞዴል አልተገናኘም",
        "Search prompts": "ፕሮምፕቶችን ፈልግ",
        "Category": "ምድብ",
        "All categories": "ሁሉም ምድቦች",
        "All levels": "ሁሉም ደረጃዎች",
        "MY PROMPTS": "የእኔ ፕሮምፕቶች",
        "Saved for later.": "ለቀጣይ ተቀምጧል።",
        "Start a conversation": "ውይይት ጀምር",
        "Start with purpose.": "በዓላማ ይጀምሩ",
        "How would you use it?": "እንዴት መጠቀም ይፈልጋሉ?",
        "Course Registration": "የኮርስ ምዝገባ",
        "Register course interest": "የኮርስ ፍላጎት ይመዝግቡ",
        "Selected course": "የተመረጠ ኮርስ",
        "Preferred format": "የተመረጠ ቅርጸት",
        "Preferred time": "የተመረጠ ጊዜ",
        "Learning goals or questions": "የመማር ግቦች ወይም ጥያቄዎች",
        "Send registration interest": "የምዝገባ ፍላጎት ላክ",
        "Product interest": "የምርት ፍላጎት",
        "How would you use it? *": "እንዴት መጠቀም ይፈልጋሉ? *",
        "Choose a product": "ምርት ይምረጡ",
        "AI Business Plan Builder": "AI የንግድ ዕቅድ ገንቢ",
        "AI Company Profile Generator": "AI የኩባንያ መግለጫ ገንቢ",
        "AI Presentation Builder": "AI የማቅረቢያ ገንቢ",
        "AI Content Assistant": "AI የይዘት ረዳት",
        "AI Support Assistant": "AI የድጋፍ ረዳት",
        "AI Learning Assistant": "AI የመማር ረዳት",
        "No external AI model or support backend is represented as connected in the current public site.": "በአሁኑ የሕዝብ ድረ-ገጽ የውጭ AI ሞዴል ወይም የድጋፍ አገልጋይ እንደተገናኘ አይወከልም።",
        "Organization needs *": "የድርጅት ፍላጎቶች *",
        "New client request": "አዲስ የደንበኛ ጥያቄ",
        "Send client request": "የደንበኛ ጥያቄ ላክ",
        "Clear scope.": "ግልጽ ወሰን።",
        "Clear next step.": "ግልጽ ቀጣይ እርምጃ።",
        "We review availability, users, timeline and support requirements before confirming a tailored quotation.": "የተገበረ ዋጋ ከማረጋገጥ በፊት ተገኝነትን፣ ተጠቃሚዎችን፣ ጊዜን እና የድጋፍ ፍላጎቶችን እንገምግማለን።",
        "Send quotation request": "የዋጋ ጥያቄ ላክ",
        "The quote draft was saved locally and an email draft opened.": "የዋጋ ረቂቅ በአካባቢው ተቀምጧል እና የኢሜይል ረቂቅ ተከፍቷል።",
        "Choose format and timing": "ቅርጸትና ጊዜ ይምረጡ",
        "Confirm schedule and next steps": "ጊዜንና ቀጣይ እርምጃዎችን ያረጋግጡ",
        "Profile photo": "የመገለጫ ፎቶ",
        "BEHIND ASTERIT": "ከAsterIT ጀርባ",
        "The founder and": "መስራቹና",
        "working vision.": "የሥራ ራዕይ።",
        "AsterIT is an independent practice led by a founder focused on practical IT support, Microsoft 365, technical problem-solving and digital training.": "AsterIT በተግባራዊ የIT ድጋፍ፣ Microsoft 365፣ የቴክኒክ ችግር መፍታት እና ዲጂታል ስልጠና ላይ ያተኮረ መስራች ያለው ገለልተኛ አሰራር ነው።",
        "COMING SOON": "በቅርቡ",
        "More capability.": "ተጨማሪ ችሎታ።",
        "Opening carefully.": "በጥንቃቄ እየተከፈተ።",
        "This page or feature is not yet ready for public use. Continue with an available AsterIT service or contact the team for current options.": "ይህ ገጽ ወይም ባህሪ ለሕዝብ ጥቅም ገና አልተዘጋጀም። የሚገኘውን የAsterIT አገልግሎት ይቀጥሉ ወይም የአሁኑን አማራጭ ለመጠየቅ ቡድኑን ያግኙ።",
        "Return to AsterIT": "ወደ AsterIT ተመለስ",
        "Discuss a requirement": "ፍላጎትን ይወያዩ",
        "ASTER CRM · PHASE 1": "ASTER CRM · ደረጃ 1",
        "Customer work,": "የደንበኛ ሥራ",
        "organized clearly.": "በግልጽ የተደረደረ።",
        "A local foundation for customers, leads, tasks and dashboard reporting. Commercial account, AI and payment features require separate configured services.": "የደንበኞች፣ የሚመራሉ እድሎች፣ ተግባራትና የዳሽቦርድ ሪፖርቶች አካባቢያዊ መሰረት። የንግድ መለያ፣ AI እና ክፍያ ባህሪያት በተለየ ሁኔታ መዋቀር ያስፈልጋቸዋል።",
        "Password": "ይለፍ ቃል",
        "Name": "ስም",
        "Demo account: admin@astercrm.local / AsterCRM123!": "ሙከራ መለያ: admin@astercrm.local / AsterCRM123!",
        "ETHIOPIA": "ኢትዮጵያ",
        "SMART TAXI": "ስማርት ታክሲ",
        "ASTERIT LOCAL PLATFORM": "የASTERIT አካባቢያዊ መድረክ",
        "Kontrollerar server": "ሰርቨርን በመቆጣጠር ላይ",
        "Licensserver offline": "የፈቃድ ሰርቨር ከመስመር ውጭ",
        "E-post": "ኢሜይል",
        "Lokal administratörsnyckel": "የአካባቢ አስተዳዳሪ ቁልፍ",
        "Uppdatera beställningar": "ትዕዛዞችን አድስ",
        "Kundregister med e-post": "የደንበኛ መዝገብ ከኢሜይል ጋር",
        "Kundnamn / företag": "የደንበኛ ስም / ድርጅት",
        "Licenskategori": "የፈቃድ ምድብ",
        "Standalone — 1 installation": "Standalone — 1 መጫኛ",
        "Server — 5–10 klienter": "Server — 5–10 ተጠቃሚዎች",
        "Server — 11–20 klienter": "Server — 11–20 ተጠቃሚዎች",
        "Server — 21–50 klienter": "Server — 21–50 ተጠቃሚዎች",
        "Klientantal": "የተጠቃሚ ብዛት",
        "Valuta": "ምንዛሪ",
        "Förslag / engångspris": "ዋጋ ጥቆማ / አንድ ጊዜ ዋጋ",
        "ETB — engångspris": "ETB — አንድ ጊዜ ዋጋ",
        "SEK — engångspris": "SEK — አንድ ጊዜ ዋጋ",
        "USD — engångspris": "USD — አንድ ጊዜ ዋጋ",
        "EUR — engångspris": "EUR — አንድ ጊዜ ዋጋ",
        "Skapa väntande beställning": "በመጠበቅ ላይ ትዕዛዝ ፍጠር",
        "Laddar kunder...": "ደንበኞችን በመጫን ላይ...",
        "Laddar beställningar...": "ትዕዛዞችን በመጫን ላይ...",
        "Failed to fetch": "መድረስ አልተሳካም",
        "Windows SmartScreen-säkerhet": "የWindows SmartScreen ደህንነት",
        "Dessa offentliga test- och distributionspaket är för närvarande inte kodsignerade. Om Windows blockerar en Setup.exe väljer du Mer information och sedan Kör ändå efter att ha kontrollerat filens SHA256. För en alternativ leveransväg använder du ZIP-filen.": "ይህ የሕዝብ ሙከራ እና ማሰራጫ ፓኬጅ በአሁኑ ደረጃ ኮድ ስለሌለው ያልተፈረመ ነው። Windows Setup.exeን ከከለከለ Mer information ይምረጡ ከዚያ ፋይሉን SHA256 ካረጋገጡ በኋላ Kör ändå ይምረጡ። አማራጭ ማድረስ ለማግኘት ZIP ፋይሉን ይጠቀሙ።",
        "STANDALONE የWINDOWS - የ30 ቀን ሙከራ": "STANDALONE የWINDOWS - የ30 ቀን ሙከራ",
        "30-ቀን Standalone ሙከራ": "30-ቀን Standalone ሙከራ",
        "30-ቀን Standalone ሙከራ ያውርዱ": "30-ቀን Standalone ሙከራ ያውርዱ",
        "Standalone Licensed ያውርዱ": "Standalone ፈቃድ ያውርዱ",
        "Standalone ZIP ከWindows SmartScreen ያውርዱ": "Standalone ZIP ከWindows SmartScreen ያውርዱ",
        "SERVER EDITION": "SERVER EDITION",
        "Server እና Client": "Server እና Client",
        "Server Evaluation ያውርዱ": "Server ሙከራ ያውርዱ",
        "Server Licensed ያውርዱ": "Server ፈቃድ ያውርዱ",
        "Server Client Setup": "Server Client Setup",
        "Server Edition ZIP": "Server Edition ZIP",
        "Gebeya አስተዳደር": "ገበያ አስተዳደር",
        "AsterIT መሳሪያዎችን ለማዘጋጀት፣ ሰራተኞችን ለማሰልጠን እና መደብርዎን ለተረጋገጠ ጅምር ሊረዳ ይችላል።": "AsterIT መሳሪያዎችን ለማዘጋጀት፣ ሰራተኞችን ለማሰልጠን እና መደብርዎን በተረጋገጠ ጅምር ለማዘጋጀት ሊረዳ ይችላል።",
        "ASTERPLATFORM ድጋፍ": "ASTERPLATFORM ድጋፍ",
        "Low": "ዝቅተኛ",
        "Medium": "መካከለኛ",
        "High": "ከፍተኛ",
        "Critical": "አስቸኳይ",
        "All": "ሁሉም",
        "New": "አዲስ",
        "In progress": "በሂደት ላይ",
        "Resolved": "ተፈትቷል",
        "Closed": "ተዘግቷል",
        "Priority": "ቅድሚያ",
        "JSON ያውርዱ": "JSON ያውርዱ",
        "JSON Export": "JSON አውጣ",
        "Clear filters": "ማጣሪያዎችን አጽዳ",
        "Search": "ፈልግ",
        "Current issues": "አሁን ያሉ ችግሮች",
        "Select a course and send your preferred format, timing and learning goals. AsterIT confirms availability and delivery details directly.": "ኮርስ ይምረጡ እና የሚመረጠውን ቅርጸት፣ ጊዜ እና የመማር ግቦች ይላኩ። AsterIT ተገኝነትን እና የማድረስ ዝርዝሮችን በቀጥታ ያረጋግጣል።",
        "A course registration is not a confirmed seat or payment. Availability, schedule and format are agreed before registration is complete.": "የኮርስ ምዝገባ የተረጋገጠ መቀመጫ ወይም ክፍያ አይደለም። ተገኝነት፣ ጊዜ እና ቅርጸት ምዝገባ ከመጠናቀቁ በፊት ይስማማሉ።",
        "Choose format": "ቅርጸት ይምረጡ",
        "Online individual": "የኦንላይን ግለሰብ",
        "Online team": "የኦንላይን ቡድን",
        "On-site team": "የቦታ ቡድን",
        "Submitting opens a prepared email draft. AsterIT confirms availability, schedule and next steps before registration is complete.": "መላክ የተዘጋጀ የኢሜይል ረቂቅ ይከፍታል። AsterIT ተገኝነት፣ ጊዜ እና ቀጣይ እርምጃዎችን ምዝገባ ከመጠናቀቁ በፊት ያረጋግጣል።",
        "Tell us which AsterIT product or future concept you want to explore.": "የትኛውን የAsterIT ምርት ወይም የመጪ ሀሳብ ማጥናት እንደሚፈልጉ ይንገሩን።",
        "We confirm current status, availability and the right demonstration or pilot plan.": "የአሁኑን ሁኔታ፣ ተገኝነትን እና ትክክለኛውን ማሳያ ወይም ሙከራ ዕቅድ እናረጋግጣለን።",
        "Submit your request": "ጥያቄዎን ያስገቡ",
        "Request a quote": "ዋጋ ይጠይቁ",
        "AsterIT ይህን መረጃ ጥያቄዬን ለመመለስ እንዲጠቀም እስማማለሁ።": "AsterIT ይህን መረጃ ጥያቄዬን ለመመለስ እንዲጠቀም እስማማለሁ።",
        "የምዝገባ ፍላጎት ላክ": "የምዝገባ ፍላጎት ላክ",
        "የምርት ፍላጎት ላክ": "የምርት ፍላጎት ላክ",
        "የዋጋ ጥያቄ ላክ": "የዋጋ ጥያቄ ላክ",
        "የደንበኛ ጥያቄ ላክ": "የደንበኛ ጥያቄ ላክ",
        "Submitting saves a local review copy and opens a prepared email draft. AsterIT receives the request only after you send the email.": "መላክ የአካባቢ ግምገማ ቅጂ ያስቀምጣል እና የተዘጋጀ የኢሜይል ረቂቅ ይከፍታል። AsterIT ጥያቄውን ኢሜይሉ ከላክ በኋላ ብቻ ይቀበላል።",
        "Submitting opens a prepared email draft. AsterIT confirms availability, schedule and next steps before registration is complete.": "መላክ የተዘጋጀ የኢሜይል ረቂቅ ይከፍታል። AsterIT ተገኝነት፣ ጊዜ እና ቀጣይ እርምጃዎችን ምዝገባ ከመጠናቀቁ በፊት ያረጋግጣል።",
        "The aim is to make technology understandable and useful: clarify the need, choose a realistic scope, implement carefully and keep support available as the work changes.": "ዓላማው ቴክኖሎጂን ለመረዳት ቀላል እና ለመጠቀም ጠቃሚ ማድረግ ነው፤ ፍላጎቱን ማብራራት፣ ተጨባጭ ወሰን መምረጥ፣ በጥንቃቄ መተግበር እና ሥራው ሲቀየር ድጋፍን ማቆየት።",
        "አማ/EN": "አማ/EN",
        "EVALUATION & LICENSED": "ሙከራ እና ፈቃድ",
        "Windows Desktop": "የWindows ዴስክቶፕ",
        "Android": "አንድሮይድ",
        "Offline operation": "ከመስመር ውጭ ሥራ",
        "View platforms": "መድረኮችን ይመልከቱ",
        "Marketing page": "የግብይት ገጽ",
        "Evaluation & licensed": "ሙከራ እና ፈቃድ",
        "Sales": "ሽያጭ",
        "Inventory": "ክምችት",
        "Local": "አካባቢያዊ",
        "PLATFORMS": "መድረኮች",
        "One business system.": "አንድ የንግድ ስርዓት።",
        "Two independent platforms.": "ሁለት ገለልተኛ መድረኮች።",
        "Windows and Android operate independently. Shared server synchronization is not enabled in the current standalone release.": "Windows እና አንድሮይድ በገለልተኝነት ይሰራሉ። የተጋራ ሰርቨር ማስመር በአሁኑ Standalone ስሪት አልነቃም።",
        "WINDOWS DESKTOP": "የWINDOWS ዴስክቶፕ",
        "Full workstation": "ሙሉ የስራ ቦታ",
        "Fast sales register": "ፈጣን የሽያጭ መዝገብ",
        "Complete inventory": "ሙሉ ክምችት",
        "Purchases and suppliers": "ግዢዎችና አቅራቢዎች",
        "Reports and backup": "ሪፖርቶችና መጠባበቂያ",
        "ANDROID": "አንድሮይድ",
        "Mobile shop operations": "የሞባይል መደብር ሥራዎች",
        "Products and stock": "ምርቶችና ክምችት",
        "Quick sales": "ፈጣን ሽያጭ",
        "Customers and debts": "ደንበኞችና እዳዎች",
        "Local backup": "አካባቢያዊ መጠባበቂያ",
        "DEPLOYMENT TYPE": "የአጠቃቀም አይነት",
        "Standalone or Server Edition.": "Standalone ወይም Server Edition።",
        "Choose the right deployment.": "ትክክለኛውን አጠቃቀም ይምረጡ።",
        "Standalone runs on one workstation. Server Edition connects approved terminals to a central database and reporting server.": "Standalone በአንድ የስራ መሳሪያ ይሰራል። Server Edition የተፈቀዱ ተርሚናሎችን ከማዕከላዊ ዳታቤዝ እና የሪፖርት ሰርቨር ጋር ያገናኛል።",
        "1 PC or device": "1 የኮምፒዩተር መሳሪያ",
        "Current standalone installation": "አሁኑ የStandalone መጫኛ",
        "1 local database": "1 አካባቢያዊ ዳታቤዝ",
        "Data stays on the installed device": "ውሂብ በተጫነው መሳሪያ ይቆያል",
        "1 terminal": "1 ተርሚናል",
        "One active workstation per installation": "በእያንዳንዱ መጫኛ አንድ ንቁ የስራ መሳሪያ",
        "Server edition": "Server Edition",
        "Future multi-terminal release": "የወደፊት ባለብዙ ተርሚናል ስሪት",
        "SOFTWARE DEVELOPMENT PROJECT": "የሶፍትዌር ልማት ፕሮጀክት",
        "AsterIT-developed desktop and Android business management software for Ethiopian shops, with local-first operations and a clear development status.": "AsterIT ለኢትዮጵያ መደብሮች የተሰራ የዴስክቶፕና አንድሮይድ የንግድ አስተዳደር ሶፍትዌር ነው። አካባቢያዊ ሥራን እና ግልጽ የልማት ሁኔታን ያጣምራል።",
        "Project overview": "የፕሮጀክት አጠቃላይ እይታ",
        "Marketing page": "የግብይት ገጽ",
        "Discuss requirements": "ፍላጎቶችን ይወያዩ",
        "Local operations.": "አካባቢያዊ ሥራዎች።",
        "Clear business records.": "ግልጽ የንግድ መዝገቦች።",
        "The current Windows and Android versions are independent standalone installations. The project aims to bring sales, inventory, purchases, customers and reports into one local shop system.": "አሁኑ የWindows እና አንድሮይድ ስሪቶች ገለልተኛ Standalone መጫኛዎች ናቸው። ዕቅዱ ሽያጭ፣ ክምችት፣ ግዢ፣ ደንበኞች እና ሪፖርቶችን በአንድ አካባቢያዊ ስርዓት ማጣመር ነው።",
        "Desktop & Android": "ዴስክቶፕ እና አንድሮይድ",
        "Desktop and Android business management project": "የዴስክቶፕ እና አንድሮይድ የንግድ አስተዳደር ፕሮጀክት",
        "CURRENT DEVELOPMENT STATUS": "የአሁኑ የልማት ሁኔታ",
        "Architecture first.": "መዋቅር በመጀመሪያ።",
        "Release gates remain.": "የመልቀቂያ ምርመራዎች ይቀራሉ።",
        "Local database architecture": "የአካባቢ ዳታቤዝ መዋቅር",
        "Core modules": "ዋና ሞጁሎች",
        "POS, products, inventory, customers and expenses": "POS፣ ምርቶች፣ ክምችት፣ ደንበኞች እና ወጪዎች",
        "Signed release APK built and verified": "የተፈረመ የAndroid APK ተገንብቷል እና ተረጋግጧል",
        "Installer compiled; real-device install remains verification": "መጫኛ ተዘጋጅቷል፤ በእውነተኛ መሳሪያ ጫን ገና ማረጋገጥ ያስፈልጋል",
        "CHALLENGE & SOLUTION": "ፈተና እና መፍትሄ",
        "Designed for the": "ለ",
        "work happening offline.": "በመስመር ውጭ የሚከናወኑ ሥራዎች የተነደፈ።",
        "The challenge": "ፈተናው",
        "Small shops often need reliable sales and inventory records without constant internet access or an external subscription service.": "አነስተኛ መደብሮች ቀጣይነት ያለው ኢንተርኔት ወይም ውጫዊ የደንበኝነት አገልግሎት ሳይኖር አስተማማኝ የሽያጭ እና ክምችት መዝገቦች ያስፈልጉዋቸዋል።",
        "Our solution": "የእኛ መፍትሄ",
        "Key features in the current implementation": "በአሁኑ ትግበራ ያሉ ቀዳሚ ባህሪያት",
        "First-start language and shop setup": "የመጀመሪያ ቋንቋ እና የመደብር ማዋቀር",
        "Administrator sign-in": "የአስተዳዳሪ መግቢያ",
        "Product registration and stock tracking": "ምርት ምዝገባ እና ክምችት ክትትል",
        "Sales/POS with cash, digital and credit options": "POS ደንበኛ ሽያጭ፣ የጥሬ፣ ዲጂታል እና ክሬዲት አማራጮች",
        "Inventory adjustments": "የክምችት ማስተካከያ",
        "Customer and supplier records": "የደንበኛ እና አቅራቢ መዝገቦች",
        "Purchase receiving and expenses": "ግዢ መቀበል እና ወጪዎች",
        "PDF and Excel report export paths": "የPDF እና Excel ሪፖርት መላኪያ",
        "Local backup creation": "አካባቢያዊ መጠባበቂያ መፍጠር",
        "Standalone and server scope": "Standalone እና Server ወሰን",
        "Standalone runs on one workstation. The separate Server Edition provides central database storage, approved terminals, heartbeat sync and centralized reporting after installation and terminal approval.": "Standalone በአንድ የስራ መሳሪያ ይሰራል። የተለየው Server Edition ከመጫን እና ተርሚናል ከመፈቀድ በኋላ ማዕከላዊ ዳታቤዝ፣ የተፈቀዱ ተርሚናሎች፣ heartbeat እና ማዕከላዊ ሪፖርት ይሰጣል።",
        "DEVELOPED PROJECTS": "የተገነቡ ፕሮጀክቶች",
        "Available locally.": "በአካባቢ ይገኛል።",
        "Demonstrable now.": "አሁን ሊታይ ይችላል።",
        "IN DEVELOPMENT": "በልማት ላይ",
        "Building and refining.": "በመገንባት እና ማሻሻል ላይ።",
        "Not presented as complete.": "እንደተሟላ አይቀርብም።",
        "CONCEPTS & PROTOTYPES": "ሀሳቦች እና ፕሮቶታይፖች",
        "Future directions.": "የመጪ አቅጣጫዎች።",
        "Clearly labelled as such.": "በግልጽ እንደዚሁ ተለይተዋል።",
        "Project status describes the current implementation only. No unverified clients, outcomes or usage numbers are claimed.": "የፕሮጀክት ሁኔታ የአሁኑን ትግበራ ብቻ ይገልጻል። ያልተረጋገጡ ደንበኞች፣ ውጤቶች ወይም የአጠቃቀም ቁጥሮች አይጠቀሱም።",
        "EVALUATION & LICENSED": "ሙከራ እና ፈቃድ",
        "Local retail software built for Ethiopian shops.": "ለኢትዮጵያ መደብሮች የተሰራ አካባቢያዊ የችርቻሮ ሶፍትዌር።",
        "Fast POS, product registration, stock control, purchases, customers, payments and reports in one offline-ready system.": "ፈጣን POS፣ ምርት ምዝገባ፣ ክምችት ቁጥጥር፣ ግዢ፣ ደንበኞች፣ ክፍያዎች እና ሪፖርቶች በአንድ ለከመስመር ውጭ የተዘጋጀ ስርዓት።",
        "Download Cash Register System": "የገንዘብ መዝገብ ስርዓት አውርድ",
        "LOCAL POS": "አካባቢያዊ POS",
        "FEATURES": "ባህሪያት",
        "Everything for the": "ለእያንዳንዱ",
        "daily shop workflow.": "ዕለታዊ የመደብር ሥራ ሁሉ።",
        "Fast sales and barcode scanning": "ፈጣን ሽያጭ እና ባርኮድ መቃኘት",
        "Cash, digital, split and customer payment workflows.": "የጥሬ፣ ዲጂታል፣ የተከፋፈለ እና የደንበኛ ክፍያ ሥራ ፍሰቶች።",
        "Product and inventory management": "ምርት እና ክምችት አስተዳደር",
        "Article numbers, barcodes, prices, stock and supplier links.": "የአርቲከል ቁጥሮች፣ ባርኮዶች፣ ዋጋዎች፣ ክምችት እና የአቅራቢ ትስስሮች።",
        "Purchase imports": "የግዢ ማስገባት",
        "CSV, Excel, PDF and photographed invoice review.": "CSV፣ Excel፣ PDF እና የተለያዩ የደረሰኝ ፎቶዎች ግምገማ።",
        "Customer display": "የደንበኛ ማሳያ",
        "Live purchase, total and payment status on a second screen.": "በሁለተኛ ማሳያ የጉዳይ ግዢ፣ ድምር እና የክፍያ ሁኔታ።",
        "Reports and backup": "ሪፖርቶች እና መጠባበቂያ",
        "Sales, expenses, inventory and local data backup.": "ሽያጭ፣ ወጪዎች፣ ክምችት እና አካባቢያዊ ውሂብ መጠባበቂያ።",
        "Nine-language interface": "በዘጠኝ ቋንቋ በይነገጽ",
        "English, Swedish, Amharic, Oromo, Tigrinya, Somali, Swahili, Arabic and French.": "እንግሊዝኛ፣ ስዊድንኛ፣ አማርኛ፣ ኦሮምኛ፣ ትግርኛ፣ ሶማሊኛ፣ ስዋሂሊ፣ አረብኛ እና ፈረንሳይኛ።",
        "DEPLOYMENT": "አጠቃቀም",
        "1 Windows PC": "1 የWindows ኮምፒዩተር",
        "Current standalone workstation": "አሁኑ የStandalone የስራ መሳሪያ",
        "1 local database": "1 አካባቢያዊ ዳታቤዝ",
        "Shop data remains on the device": "የመደብር ውሂብ በመሳሪያው ይቆያል",
        "1 active terminal": "1 ንቁ ተርሚናል",
        "One terminal per installation": "በእያንዳንዱ መጫኛ አንድ ተርሚናል",
        "Future server": "የመጪ ሰርቨር",
        "Multiple terminals and central data": "ብዙ ተርሚናሎች እና ማዕከላዊ ውሂብ",
        "Installation": "መጫኛ",
        "Download the setup or Evaluation ZIP, run it on the intended Windows device, complete the first-start shop setup and select the interface language. Back up the local database before moving or reinstalling the system.": "Setup ወይም የEvaluation ZIP ያውርዱ፣ በታሰበው የWindows መሳሪያ ያስነሱት፣ የመጀመሪያ የመደብር ማዋቀርን ያጠናቅቁ እና የገጽ ቋንቋውን ይምረጡ። ስርዓቱን ከማንቀሳቀስ ወይም ከመጫን በፊት አካባቢያዊ ዳታቤዙን ያጠባበቁ።",
        "View setup and versions": "መጫኛና ስሪቶችን ይመልከቱ",
        "EVALUATION & LICENSED": "ሙከራ እና ፈቃድ",
        "View platforms": "መድረኮችን ይመልከቱ",
        "Marketing page": "የግብይት ገጽ",
        "PLATFORMS": "መድረኮች",
        "One business system.": "አንድ የንግድ ስርዓት።",
        "Two independent platforms.": "ሁለት ገለልተኛ መድረኮች።",
        "DEPLOYMENT TYPE": "የአጠቃቀም አይነት",
        "Standalone or Server Edition.": "Standalone ወይም Server Edition።",
        "Choose the right deployment.": "ትክክለኛውን አጠቃቀም ይምረጡ።",
        "Before installing": "ከመጫን በፊት",
        "MAIN FEATURES": "ቀዳሚ ባህሪያት",
        "Built around": "በ",
        "the daily shop workflow.": "ዕለታዊ የመደብር ሥራ ዙሪያ የተሰራ።",
        "Cash, digital and credit sales, discounts, receipts and traceable sales history.": "የጥሬ፣ ዲጂታል እና ክሬዲት ሽያጭ፣ ቅናሽ፣ ደረሰኞች እና ሊከታተል የሚችል የሽያጭ ታሪክ።",
        "Stock balances, low-stock warnings, stock adjustments and movement history.": "የክምችት ቀሪ፣ ዝቅተኛ ክምችት ማስጠንቀቂያዎች፣ ክምችት ማስተካከያ እና እንቅስቃሴ ታሪክ።",
        "Purchase receipt, supplier records, transport cost and stock updates.": "የግዢ ደረሰኝ፣ የአቅራቢ መዝገቦች፣ የመጓጓዣ ዋጋ እና የክምችት ዝማኔ።",
        "Rent, transport, staff, maintenance and other operating costs.": "የኪራይ፣ የመጓጓዣ፣ የሰራተኛ፣ የጥገና እና ሌሎች የአሰራር ወጪዎች።",
        "Sales, payments, inventory, expenses and customer debt summaries.": "ሽያጭ፣ ክፍያዎች፣ ክምችት፣ ወጪዎች እና የደንበኛ እዳ ማጠቃለያዎች።",
        "LICENSES": "ፈቃዶች",
        "Choose for growth.": "ለእድገት ይምረጡ።",
        "One-time local license.": "አንድ ጊዜ የአካባቢ ፈቃድ።",
        "Final prices and commercial terms are not published until the product has been tested and approved for release.": "የመጨረሻ ዋጋዎችን እና የንግድ ውሎችን ምርቱ ከተሞከረ እና ለመልቀቅ ከጸደቀ በኋላ ብቻ ይለቀቃሉ።",
        "BASIC": "መሠረታዊ",
        "Small shops": "አነስተኛ መደብሮች",
        "Local sales and inventory": "አካባቢያዊ ሽያጭና ክምችት",
        "Basic customer records": "መሠረታዊ የደንበኛ መዝገቦች",
        "Single local installation": "አንድ አካባቢያዊ መጫኛ",
        "STANDARD": "መደበኛ",
        "Growing shops": "እያደጉ መደብሮች",
        "Core financial reports": "ዋና የፋይናንስ ሪፖርቶች",
        "Expanded local backup tools": "የተስፋፉ የአካባቢ መጠባበቂያ መሳሪያዎች",
        "BUSINESS": "ንግድ",
        "Advanced reporting": "የላቀ ሪፖርት",
        "PRODUCT ROADMAP": "የምርት እቅድ",
        "Every product is labelled with its honest current status.": "እያንዳንዱ ምርት በአሁኑ እውነተኛ ሁኔታ ተለይቶ ይቀርባል።",
        "Available - 5 free creations": "ይገኛል - 5 ነጻ ፈጠራዎች",
        "MVP available locally": "MVP በአካባቢ ይገኛል",
        "Evaluation & licensed": "ሙከራ እና ፈቃድ",
        "View Product →": "ምርት ይመልከቱ →",
        "Phase 1 MVP": "ደረጃ 1 MVP",
        "Database-backed customer, lead, task and reporting foundation.": "በዳታቤዝ የተደገፈ የደንበኛ፣ የሚመራሉ እድሎች፣ ተግባር እና ሪፖርት መሰረት።",
        "View Aster CRM →": "Aster CRM ይመልከቱ →",
        "AsterIT AI Website Builder": "AsterIT AI ድረ-ገጽ ገንቢ",
        "Ten templates, visual editing, bilingual content and browser-local project publishing.": "10 ቴምፕሌቶች፣ የእይታ እርማት፣ የሁለት ቋንቋ ይዘት እና በአሳሽ የአካባቢ ፕሮጀክት ህትመት።",
        "Open Builder →": "ገንቢውን ይክፈቱ →",
        "Future concept for guided business-plan drafting.": "የተመራ የንግድ ዕቅድ ጽሁፍ የመጪ ሀሳብ።",
        "Future concept for drafting structured company profiles.": "የተደረደሩ የኩባንያ መግለጫዎችን የመስራት የመጪ ሀሳብ።",
        "Potential future service for assisted presentation planning.": "በእገዛ የማቅረቢያ ዕቅድ የሚሰጥ የመጪ አገልግሎት።",
        "Potential future service for responsible content drafting.": "ተጠያቂ የይዘት ጽሁፍ ለማዘጋጀት የመጪ አገልግሎት።",
        "Planned assistant for FAQs, service discovery and guided support.": "ለFAQ፣ አገልግሎት ፍለጋ እና የተመራ ድጋፍ የታቀደ ረዳት።",
        "Planned assistant for explaining course content and answering student questions.": "የኮርስ ይዘት ለማብራራት እና የተማሪ ጥያቄዎችን ለመመለስ የታቀደ ረዳት።",
        "EVALUATION & LICENSED": "ሙከራ እና ፈቃድ",
        "Windows Desktop": "የWindows ዴስክቶፕ",
        "Android": "አንድሮይድ",
        "Offline operation": "ከመስመር ውጭ ሥራ",
        "View platforms": "መድረኮችን ይመልከቱ",
        "Marketing page": "የግብይት ገጽ",
        "Local retail software built for Ethiopian shops.": "ለኢትዮጵያ መደብሮች የተሰራ አካባቢያዊ የችርቻሮ ሶፍትዌር።",
        "Fast POS, product registration, stock control, purchases, customers, payments and reports in one offline-ready system.": "ፈጣን POS፣ ምርት ምዝገባ፣ ክምችት ቁጥጥር፣ ግዢዎች፣ ደንበኞች፣ ክፍያዎች እና ሪፖርቶች በአንድ ለከመስመር ውጭ የተዘጋጀ ስርዓት።",
        "Download Cash Register System": "የገንዘብ መዝገብ ስርዓት አውርድ",
        "LOCAL POS": "አካባቢያዊ POS",
        "FEATURES": "ባህሪያት",
        "Fast sales and barcode scanning": "ፈጣን ሽያጭ እና ባርኮድ መቃኘት",
        "Cash, digital, split and customer payment workflows.": "የጥሬ፣ ዲጂታል፣ የተከፋፈለ እና የደንበኛ ክፍያ ሥራ ፍሰቶች።",
        "Product and inventory management": "ምርት እና ክምችት አስተዳደር",
        "Article numbers, barcodes, prices, stock and supplier links.": "የአርቲከል ቁጥሮች፣ ባርኮዶች፣ ዋጋዎች፣ ክምችት እና የአቅራቢ ትስስሮች።",
        "Purchase imports": "የግዢ ማስገባት",
        "CSV, Excel, PDF and photographed invoice review.": "CSV፣ Excel፣ PDF እና የተነሳ ደረሰኝ ፎቶዎች ግምገማ።",
        "Customer display": "የደንበኛ ማሳያ",
        "Live purchase, total and payment status on a second screen.": "በሁለተኛ ማሳያ የጉዳይ ግዢ፣ ድምር እና የክፍያ ሁኔታ።",
        "Sales, expenses, inventory and local data backup.": "ሽያጭ፣ ወጪዎች፣ ክምችት እና አካባቢያዊ ውሂብ መጠባበቂያ።",
        "Nine-language interface": "በዘጠኝ ቋንቋ በይነገጽ",
        "English, Swedish, Amharic, Oromo, Tigrinya, Somali, Swahili, Arabic and French.": "እንግሊዝኛ፣ ስዊድንኛ፣ አማርኛ፣ ኦሮምኛ፣ ትግርኛ፣ ሶማሊኛ፣ ስዋሂሊ፣ አረብኛ እና ፈረንሳይኛ።",
        "DEPLOYMENT": "አጠቃቀም",
        "1 Windows PC": "1 የWindows ኮምፒዩተር",
        "Current standalone workstation": "አሁኑ የStandalone የስራ መሳሪያ",
        "1 local database": "1 አካባቢያዊ ዳታቤዝ",
        "Shop data remains on the device": "የመደብር ውሂብ በመሳሪያው ይቆያል",
        "1 active terminal": "1 ንቁ ተርሚናል",
        "One terminal per installation": "በእያንዳንዱ መጫኛ አንድ ተርሚናል",
        "Future server": "የመጪ ሰርቨር",
        "Multiple terminals and central data": "ብዙ ተርሚናሎች እና ማዕከላዊ ውሂብ",
        "Installation": "መጫኛ",
        "Download the setup or Evaluation ZIP, run it on the intended Windows device, complete the first-start shop setup and select the interface language.": "Setup ወይም Evaluation ZIP ያውርዱ፣ በታሰበው የWindows መሳሪያ ያስነሱት፣ የመጀመሪያ የመደብር ማዋቀርን ያጠናቅቁ እና የገጽ ቋንቋውን ይምረጡ።",
        "View setup and versions": "መጫኛና ስሪቶችን ይመልከቱ",
        "ONLINE TRAINING": "የኦንላይን ስልጠና",
        "Register for this course": "ለዚህ ኮርስ ይመዝግቡ",
        "Back to home": "ወደ መነሻ ተመለስ",
        "What you will learn": "ምን እንደሚማሩ",
        "Who it is for": "ለማን የተዘጋጀ",
        "Audience": "ተመልካች ቡድን",
        "Prerequisites": "ቅድመ መስፈርቶች",
        "Course level": "የኮርስ ደረጃ",
        "Course duration": "የኮርስ ቆይታ",
        "Modules": "ሞጁሎች",
        "Learning objectives": "የትምህርት ግቦች",
        "Practical exercises": "ተግባራዊ ልምምዶች",
        "Artificial Intelligence": "ሰው ሰራሽ አስተውሎት",
        "Core AI concepts": "ዋና የAI ፅንሰ-ሀሳቦች",
        "Safe and responsible use": "ደህንነቱ የተጠበቀ እና ኃላፊነት ያለው አጠቃቀም",
        "Useful business opportunities": "ጠቃሚ የንግድ እድሎች",
        "Human review and quality": "የሰው ግምገማ እና ጥራት",
        "Microsoft Intune Essentials": "Microsoft Intune መሰረታዊ",
        "Microsoft Teams Essentials": "Microsoft Teams መሰረታዊ",
        "Microsoft Outlook Essentials": "Microsoft Outlook መሰረታዊ",
        "Microsoft 365 Essentials": "Microsoft 365 መሰረታዊ",
        "Copilot Essentials": "Copilot መሰረታዊ",
        "Cybersecurity Awareness": "የሳይበር ደህንነት ግንዛቤ",
        "Digital Productivity": "ዲጂታል ምርታማነት",
        "Prompt Engineering": "ፕሮምፕት ንድፍ",
        "EVALUATION & LICENSED": "ሙከራ እና ፈቃድ",
        "View platforms": "መድረኮችን ይመልከቱ",
        "Marketing page": "የግብይት ገጽ",
        "DEPLOYMENT TYPE": "የአጠቃቀም አይነት",
        "Standalone or Server Edition.": "Standalone ወይም Server Edition።",
        "Choose the right deployment.": "ትክክለኛውን አጠቃቀም ይምረጡ።",
        "Before installing": "ከመጫን በፊት",
        "Install on the main Windows PC or Android device that will operate the shop.": "መደብሩን የሚያካሂድ ዋናውን የWindows ኮምፒዩተር ወይም አንድሮይድ መሳሪያ ይጫኑ።",
        "Keep a local backup before moving the system to another device.": "ስርዓቱን ወደ ሌላ መሳሪያ ከማንቀሳቀስ በፊት አካባቢያዊ መጠባበቂያ ያድርጉ።",
        "Do not copy the SQLite database across several computers while the server edition is not implemented.": "Server Edition ገና ሳይተገበር የSQLite ዳታቤዙን በበርካታ ኮምፒዩተሮች ላይ አይቅዱ።",
        "MAIN FEATURES": "ቀዳሚ ባህሪያት",
        "Built around": "በ",
        "the daily shop workflow.": "ዕለታዊ የመደብር ሥራ ዙሪያ የተሰራ።",
        "Cash, digital and credit sales, discounts, receipts and traceable sales history.": "የጥሬ፣ ዲጂታል እና ክሬዲት ሽያጭ፣ ቅናሽ፣ ደረሰኞች እና ሊከታተል የሚችል የሽያጭ ታሪክ።",
        "Stock balances, low-stock warnings, stock adjustments and movement history.": "የክምችት ቀሪ፣ ዝቅተኛ ክምችት ማስጠንቀቂያዎች፣ ክምችት ማስተካከያ እና እንቅስቃሴ ታሪክ።",
        "Purchase receipt, supplier records, transport cost and stock updates.": "የግዢ ደረሰኝ፣ የአቅራቢ መዝገቦች፣ የመጓጓዣ ዋጋ እና የክምችት ዝማኔ።",
        "Customer and supplier records": "የደንበኛ እና አቅራቢ መዝገቦች",
        "Rent, transport, staff, maintenance and other operating costs.": "የኪራይ፣ የመጓጓዣ፣ የሰራተኛ፣ የጥገና እና ሌሎች የአሰራር ወጪዎች።",
        "Sales, payments, inventory, expenses and customer debt summaries.": "ሽያጭ፣ ክፍያዎች፣ ክምችት፣ ወጪዎች እና የደንበኛ እዳ ማጠቃለያዎች።",
        "LICENSES": "ፈቃዶች",
        "Choose for growth.": "ለእድገት ይምረጡ።",
        "One-time local license.": "አንድ ጊዜ የአካባቢ ፈቃድ።",
        "Final prices and commercial terms are not published until the product has been tested and approved for release.": "የመጨረሻ ዋጋዎችን እና የንግድ ውሎችን ምርቱ ከተሞከረ እና ለመልቀቅ ከጸደቀ በኋላ ብቻ ይለቀቃሉ።",
        "BASIC": "መሠረታዊ",
        "Small shops": "አነስተኛ መደብሮች",
        "Local sales and inventory": "አካባቢያዊ ሽያጭና ክምችት",
        "Basic customer records": "መሠረታዊ የደንበኛ መዝገቦች",
        "STANDARD": "መደበኛ",
        "Growing shops": "እያደጉ መደብሮች",
        "Core financial reports": "ዋና የፋይናንስ ሪፖርቶች",
        "Expanded local backup tools": "የተስፋፉ የአካባቢ መጠባበቂያ መሳሪያዎች",
        "BUSINESS": "ንግድ",
        "Advanced reporting": "የላቀ ሪፖርት",
        "ONLINE TRAINING": "የኦንላይን ስልጠና",
        "Register for this course": "ለዚህ ኮርስ ይመዝገቡ",
        "Back to home": "ወደ መነሻ ተመለስ",
        "What you will learn": "ምን እንደሚማሩ",
        "Who it is for": "ለማን የተዘጋጀ",
        "Audience": "ተመልካች ቡድን",
        "Prerequisites": "ቅድመ መስፈርቶች",
        "Course level": "የኮርስ ደረጃ",
        "Course duration": "የኮርስ ቆይታ",
        "Modules": "ሞጁሎች",
        "Learning objectives": "የትምህርት ግቦች",
        "Practical exercises": "ተግባራዊ ልምምዶች",
        "DEVELOPED PROJECTS": "የተገነቡ ፕሮጀክቶች",
        "Available locally.": "በአካባቢ ይገኛል።",
        "Demonstrable now.": "አሁን ሊታይ ይችላል።",
        "IN DEVELOPMENT": "በልማት ላይ",
        "Building and refining.": "በመገንባት እና ማሻሻል ላይ።",
        "Not presented as complete.": "እንደተሟላ አይቀርብም።",
        "CONCEPTS & PROTOTYPES": "ሀሳቦች እና ፕሮቶታይፖች",
        "Future directions.": "የመጪ አቅጣጫዎች።",
        "Clearly labelled as such.": "በግልጽ እንዲህ የተሰየሙ።",
        "Project status describes the current implementation only. No unverified clients, outcomes or usage numbers are claimed.": "የፕሮጀክት ሁኔታ የአሁኑን ትግበራ ብቻ ይገልጻል። ያልተረጋገጡ ደንበኞች፣ ውጤቶች ወይም የአጠቃቀም ቁጥሮች አይጠቀሱም።",
        "Microsoft Teams መሰረታዊ": "Microsoft Teams መሰረታዊ",
        "Microsoft Outlook መሰረታዊ": "Microsoft Outlook መሰረታዊ",
        "Microsoft Intune መሰረታዊ": "Microsoft Intune መሰረታዊ",
        "Copilot መሰረታዊ": "Copilot መሰረታዊ",
        "IT Support Fundamentals": "የIT ድጋፍ መሰረታዊ",
        "Ticket handling": "የቲኬት አስተዳደር",
        "Troubleshooting methods": "የችግር መፍታት ዘዴዎች",
        "Customer communication": "የደንበኛ ግንኙነት",
        "Escalation and documentation": "ማሳደግ እና ሰነዳዊ መዝገብ",
        "Aspiring support staff and teams that want consistent service processes.": "የተከታታይ የአገልግሎት ሂደቶችን ለሚፈልጉ አዲስ የድጋፍ ሰራተኞች እና ቡድኖች።",
        "Phishing awareness": "የፊሺንግ ግንዛቤ",
        "Safe remote work": "ደህንነቱ የተጠበቀ ርቀት ሥራ",
        "መሳሪያ and data protection": "መሳሪያ እና የውሂብ ጥበቃ",
        "Individuals and teams that need practical everyday security habits.": "ተግባራዊ ዕለታዊ የደህንነት ባህሪዎችን የሚፈልጉ ግለሰቦች እና ቡድኖች።",
        "Digital file organization": "ዲጂታል ፋይል አደረጃጀት",
        "Online collaboration": "የኦንላይን ትብብር",
        "Email and calendar workflows": "ኢሜይል እና ቀን መቁጠሪያ ሥራ ፍሰቶች",
        "Meeting and task routines": "የስብሰባ እና ተግባር ሥርዓቶች",
        "Email organization": "የኢሜይል አደረጃጀት",
        "Calendar management": "የቀን መቁጠሪያ አስተዳደር",
        "Professional communication": "ሙያዊ ግንኙነት",
        "Microsoft Outlook ሰረታዊ": "Microsoft Outlook መሰረታዊ",
        "AI Fundamentals": "AI መሰረታዊ",
        "Prompt Engineering": "ፕሮምፕት ንድፍ",
        "Devices, applications and technical troubleshooting": "መሳሪያዎች፣ መተግበሪያዎችና የቴክኒክ ችግር መፍታት",
        "Setup, collaboration and administration": "ማዋቀር፣ ትብብርና አስተዳደር",
        "Practical IT and digital learning": "ተግባራዊ የITና ዲጂታል ስልጠና",
        "Verified education and professional biography will be added when the final profile details are confirmed.": "የተረጋገጠ ትምህርትና ሙያዊ ማንነት ዝርዝር ሲረጋገጥ ይጨመራል።",
        "Svenska": "ስዊድንኛ",
        "English": "እንግሊዝኛ",
        "E-post: AsterIT": "ኢሜይል: AsterIT",
        "Öppna ገበያ Cash Register System": "ገበያ Cash Register System ክፈቱ",
        "Book Consultation": "ምክክር ይያዙ",
        "Book Consultation ↗": "ምክክር ይያዙ ↗",
        "ABOUT ASTERIT": "ስለ AsterIT",
        "COMING SOON": "በቅርቡ",
        "More capability.": "ተጨማሪ ችሎታ።",
        "Opening carefully.": "በጥንቃቄ እየተከፈተ።",
        "This page or feature is not yet ready for public use. Continue with an available AsterIT service or contact the team for current options.": "ይህ ገጽ ወይም ባህሪ ለሕዝብ ጥቅም ገና አልተዘጋጀም። የሚገኘውን የAsterIT አገልግሎት ይቀጥሉ ወይም የአሁኑን አማራጭ ለመጠየቅ ቡድኑን ያግኙ።",
        "Return to AsterIT": "ወደ AsterIT ተመለስ",
        "Discuss a requirement": "ፍላጎትን ይወያዩ",
        "ASTER CRM · PHASE 1": "ASTER CRM · ደረጃ 1",
        "Customer work,": "የደንበኛ ሥራ",
        "organized clearly.": "በግልጽ የተደረደረ።",
        "A local foundation for customers, leads, tasks and dashboard reporting. Commercial account, AI and payment features require separate configured services.": "የደንበኞች፣ የሚመራሉ እድሎች፣ ተግባራትና የዳሽቦርድ ሪፖርቶች አካባቢያዊ መሰረት። የንግድ መለያ፣ AI እና ክፍያ ባህሪያት በተለየ ሁኔታ መዋቀር ያስፈልጋቸዋል።",
        "Customer records": "የደንበኛ መዝገቦች",
        "Lead pipeline": "የእድል ፍሰት",
        "Tasks": "ተግባራት",
        "Reports": "ሪፖርቶች",
        "Create workspace": "የሥራ ቦታ ፍጠር",
        "Dashboard": "ዳሽቦርድ",
        "Customers": "ደንበኞች",
        "Contacts": "ግንኙነቶች",
        "Leads": "ሚመራሉ እድሎች",
        "Sales Pipeline": "የሽያጭ ፍሰት",
        "Marketing": "ግብይት",
        "Support": "ድጋፍ",
        "Tasks & Calendar": "ተግባራት እና ቀን መቁጠሪያ",
        "Products & Quotes": "ምርቶች እና ዋጋ",
        "Reports & Analytics": "ሪፖርቶች እና ትንተና",
        "Integrations": "ውህደቶች",
        "Settings": "ቅንብሮች",
        "User": "ተጠቃሚ",
        "Company Administrator": "የኩባንያ አስተዳዳሪ",
        "WORKSPACE OVERVIEW": "የሥራ ቦታ አጠቃላይ እይታ",
        "Add customer": "ደንበኛ ጨምር",
        "ETHIOPIA": "ኢትዮጵያ",
        "SMART TAXI": "ስማርት ታክሲ",
        "Offline ready": "ከመስመር ውጭ ዝግጁ",
        "Taximeter": "ታክሲ መለኪያ",
        "Trips": "ጉዞዎች",
        "Payments": "ክፍያዎች",
        "Tax settings": "የግብር ቅንብሮች",
        "CURRENT FARE": "አሁን ያለ ክፍያ",
        "Ready": "ዝግጁ",
        "Distance": "ርቀት",
        "Time": "ጊዜ",
        "Waiting": "መጠበቅ",
        "Start place": "መነሻ ቦታ",
        "Destination": "መድረሻ",
        "Agreed fixed price": "የተስማማበት አንድ ዋጋ",
        "Use meter": "መለኪያ ተጠቀም",
        "START TRIP": "ጉዞ ጀምር",
        "END TRIP": "ጉዞ ጨርስ",
        "SHOW FARE": "ክፍያ አሳይ",
        "RECORD PAYMENT": "ክፍያ መዝግብ",
        "CREATE RECEIPT": "ደረሰኝ ፍጠር",
        "GPS ready. Outdoor location gives the best result.": "GPS ዝግጁ ነው። ከውጭ ቦታ የተሻለ ውጤት ይሰጣል።",
        "ROUTE MAP": "የመንገድ ካርታ",
        "Waiting for GPS": "GPSን በመጠበቅ ላይ",
        "Start waiting": "መጠበቅ ጀምር",
        "Estimated time": "የተገመተ ጊዜ",
        "Estimated fare": "የተገመተ ክፍያ",
        "TRIP HISTORY": "የጉዞ ታሪክ",
        "Your trips": "የእርስዎ ጉዞዎች",
        "Export": "ወደ ውጭ ላክ",
        "PAYMENT OVERVIEW": "የክፍያ አጠቃላይ እይታ",
        "DOWNLOAD READY APP": "የሚወረድ መተግበሪያ",
        "Add expense": "ወጪ ጨምር",
        "TODAY'S REVENUE": "የዛሬ ገቢ",
        "Unpaid trips": "ያልተከፈሉ ጉዞዎች",
        "DRIVER OVERVIEW": "የነጂ አጠቃላይ እይታ",
        "Today": "ዛሬ",
        "This week": "የዚህ ሳምንት",
        "This month": "የዚህ ወር",
        "Expenses": "ወጪዎች",
        "Fuel, parking, service, repairs and other vehicle costs.": "ነዳጅ፣ ማቆሚያ፣ አገልግሎት፣ ጥገና እና ሌሎች የተሽከርካሪ ወጪዎች።",
        "PAYMENT": "ክፍያ",
        "Payment method": "የክፍያ ዘዴ",
        "Payment reference": "የክፍያ ማጣቀሻ",
        "SAVE PAYMENT": "ክፍያ አስቀምጥ",
        "EXPENSE": "ወጪ",
        "Category": "ምድብ",
        "Fuel": "ነዳጅ",
        "Parking": "ማቆሚያ",
        "Repair": "ጥገና",
        "Other": "ሌላ",
        "Amount": "መጠን",
        "Note": "ማስታወሻ",
        "SAVE EXPENSE": "ወጪ አስቀምጥ",
        "TAX SETTINGS": "የግብር ቅንብሮች",
        "Start fare": "መነሻ ክፍያ",
        "Price per km": "በኪሎ ሜትር ክፍያ",
        "Waiting per minute": "በደቂቃ መጠበቅ",
        "SAVE SETTINGS": "ቅንብሮችን አስቀምጥ",
        "ASTERIT AI WEBSITE BUILDER": "የASTERIT AI ድረ-ገጽ ገንቢ",
        "Create a professional website": "ሙያዊ ድረ-ገጽ ይፍጠሩ",
        "without code.": "ያለ ኮድ።",
        "TEMPLATE GALLERY": "የቴምፕሌት ማሳያ",
        "MY WEBSITES": "የእኔ ድረ-ገጾች",
        "Saved projects": "የተቀመጡ ፕሮጀክቶች",
        "Create website": "ድረ-ገጽ ፍጠር",
        "Saved locally": "በአካባቢ ተቀምጧል",
        "Tablet": "ታብሌት",
        "Choose a category and follow guided checks to find the next step.": "ምድብ ይምረጡ እና ቀጣይ እርምጃውን ለማግኘት የተመራ ምርመራዎችን ይከተሉ።",
        "Choose the affected": "የተጎዳውን",
        "area.": "አካባቢ ይምረጡ።"
      };
      window.AsterITDirectAmharic = directAmharic;
      document.querySelectorAll("*").forEach((element) => {
        if (element.children.length) return;
        const text = element.textContent.trim();
        if (directAmharic[text]) {
          element.textContent = directAmharic[text];
        } else {
          let candidate = element.textContent;
          const sorted = Object.entries(directAmharic)
            .filter(([key]) => key.length >= 4)
            .sort((a, b) => b[0].length - a[0].length);
          for (const [english, amharicText] of sorted) {
            if (candidate.includes(english)) {
              candidate = candidate.split(english).join(amharicText);
            }
          }
          if (candidate !== element.textContent) element.textContent = candidate;
        }
      });
    }
    if (amharic) {
      const guaranteedMap = window.AsterITDirectAmharic || {};
      collectTextNodes(document.body).forEach((node) => {
        const trimmed = node.nodeValue.trim();
        if (!trimmed) return;
        if (guaranteedMap[trimmed]) {
          const leading = node.nodeValue.match(/^(\s*)/)?.[1] || "";
          const trailing = node.nodeValue.match(/(\s*)$/)?.[1] || "";
          node.nodeValue = leading + guaranteedMap[trimmed] + trailing;
        }
      });
      document.querySelectorAll("*").forEach((element) => {
        if (element.children.length) return;
        const text = element.textContent.trim();
        if (guaranteedMap[text]) element.textContent = guaranteedMap[text];
      });
    }
    normalizePrimaryNavigation();
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[key]) element.textContent = amharic ? translations[key] : key;
    });
    const followingLanguage = languageOrder[(languageOrder.indexOf(language) + 1) % languageOrder.length];
    document.querySelectorAll(".language-toggle, #language-toggle, .taxi-language").forEach((button) => {
      normalizeLanguageToggle(button);
      const labels = {
        am: "Switch to Swedish",
        sv: "Switch to English",
        en: "Switch to Amharic"
      };
      button.setAttribute("aria-label", labels[language]);
    });
    document.querySelectorAll("input, textarea, select").forEach((field) => {
      field.setCustomValidity("");
      field.oninvalid = () => {
        if (!amharic) return;
        if (field.type === "email") {
          field.setCustomValidity("ትክክለኛ የኢሜይል አድራሻ ያስገቡ።");
        } else {
          field.setCustomValidity("እባክዎ ይህን መስክ ይሙሉ።");
        }
      };
      field.oninput = () => field.setCustomValidity("");
    });
    if (heroTitle && originalHeroTitle.includes("Technology that moves")) {
      heroTitle.innerHTML = amharic
        ? "ንግድዎን ወደፊት የሚያራምድ <em>ቴክኖሎጂ።</em>"
        : swedish
          ? "Teknik som driver <em>din verksamhet</em> framåt."
          : originalHeroTitle;
    }
    if (heroTitle && /product-smart-shop-ethiopia\.html$/.test(location.pathname)) {
      heroTitle.innerHTML = amharic
        ? "ገበያ የገንዘብ መዝገብ ስርዓት"
        : swedish
          ? "ገበያ Kassaregister"
          : "ገበያ Cash Register System";
    }
    if (/book-quote\.html$/.test(location.pathname)) {
      const quoteText = amharic
        ? {
            eyebrow:"የተገበረ ዋጋ ጥያቄ",
            title:"የዋጋ ጥያቄ ይጠይቁ",
            lead:"የአገልግሎቱን፣ የስራውን ወሰንና የሚጠበቀውን ውጤት ይግለጹ። ግምገማ ከተደረገ በኋላ AsterIT ለእርስዎ የተገበረ ዋጋ ጥያቄ ያዘጋጃል።",
            direct:"የቀጥታ መገናኛ",
            scopeTitle:"ግልጽ ወሰን።",
            scopeNext:"ግልጽ ቀጣይ እርምጃ።",
            scopeDescription:"የተገበረ ዋጋ ከማረጋገጥ በፊት ተገኝነትን፣ ተጠቃሚዎችን፣ ጊዜን እና የድጋፍ ፍላጎቶችን እንገምግማለን።",
            email:"ኢሜይል:",
            phone:"ስልክ:",
            formTitle:"የዋጋ ጥያቄ ይጠይቁ",
            required:"በ* ምልክት የተጠቆሙ መስኮች መሞላት አለባቸው።",
            name:"ሙሉ ስም *",
            emailLabel:"የኢሜይል አድራሻ *",
            organization:"ድርጅት ወይም ኩባንያ",
            phoneLabel:"ስልክ",
            service:"የተመረጠ አገልግሎት *",
            chooseService:"አገልግሎት ይምረጡ",
            scope:"የተገመተ ወሰን *",
            chooseScope:"ወሰን ይምረጡ",
            start:"የሚፈለገው የመጀመሪያ ጊዜ *",
            description:"የፍላጎት መግለጫ *",
            consent:"AsterIT ይህን መረጃ ጥያቄዬን ለመመለስ እንዲጠቀም እስማማለሁ።",
            submit:"የዋጋ ጥያቄ ላክ",
            privacy:"ረቂቅው በአካባቢው ይቀመጣል እና የኢሜይል ረቂቅ ይከፈታል። AsterIT ጥያቄውን ኢሜይሉን ከላኩ በኋላ ብቻ ይቀበላል።"
          }
        : swedish
          ? {
            eyebrow:"SKRÄDDARSYTT OFFERTFÖRFRÅGAN",
            title:"Begär offert",
            lead:"Berätta om tjänsten, omfattningen och önskat resultat. AsterIT förbereder en skräddarsydd offert efter granskning.",
            direct:"Direktkontakt",
            scopeTitle:"Tydlig omfattning.",
            scopeNext:"Tydligt nästa steg.",
            scopeDescription:"Vi granskar tillgänglighet, användare, tidslinje och supportbehov innan vi bekräftar en skräddarsydd offert.",
            email:"E-post:",
            phone:"Telefon:",
            formTitle:"Begär en offert",
            required:"Fält märkta * är obligatoriska.",
            name:"Fullständigt namn *",
            emailLabel:"E-postadress *",
            organization:"Organisation eller företag",
            phoneLabel:"Telefon",
            service:"Vald tjänst *",
            chooseService:"Välj en tjänst",
            scope:"Beräknad omfattning *",
            chooseScope:"Välj omfattning",
            start:"Önskad starttid *",
            description:"Beskrivning av behov *",
            consent:"Jag godkänner att AsterIT använder denna information för att besvara min förfrågan.",
            submit:"Skicka offertförfrågan",
            privacy:"En lokal kopia sparas och ett e-postutkast öppnas. AsterIT tar emot förfrågan först när du skickar e-postmeddelandet."
          }
          : {
            eyebrow:"TAILORED QUOTATION",
            title:"Request Quote",
            lead:"Tell us the service, scope and expected outcome. AsterIT prepares a tailored quotation after review.",
            direct:"DIRECT CONTACT",
            scopeTitle:"Clear scope.",
            scopeNext:"Clear next step.",
            scopeDescription:"We review availability, users, timeline and support requirements before confirming a tailored quotation.",
            email:"Email:",
            phone:"Phone:",
            formTitle:"Request a quotation",
            required:"Fields marked * are required.",
            name:"Full name *",
            emailLabel:"Email address *",
            organization:"Organization or company",
            phoneLabel:"Phone",
            service:"Selected service *",
            chooseService:"Choose a service",
            scope:"Estimated scope *",
            chooseScope:"Choose scope",
            start:"Desired start time *",
            description:"Description of need *",
            consent:"I agree that AsterIT may use this information to respond to my request.",
            submit:"Send quotation request",
            privacy:"Submitting saves a local review copy and opens a prepared email draft. AsterIT receives the request only after you send the email."
          };
      const setText=(selector,text)=>{const el=document.querySelector(selector);if(el)el.textContent=text;};
      setText(".page-hero .eyebrow",quoteText.eyebrow);
      setText(".page-hero h1",quoteText.title);
      setText(".page-hero .lead",quoteText.lead);
      const aside=document.querySelector(".contact-copy");
      if(aside){
        const eyebrow=aside.querySelector(".eyebrow");if(eyebrow)eyebrow.textContent=quoteText.direct;
        const h2=aside.querySelector("h2");if(h2)h2.innerHTML=quoteText.scopeTitle+"<br><span>"+quoteText.scopeNext+"</span>";
        const desc=aside.querySelector(".contact-description");if(desc)desc.textContent=quoteText.scopeDescription;
        const paragraphs=[...aside.querySelectorAll("p")];
        paragraphs.forEach(p=>{
          const text=p.textContent.trim();
          if(text.startsWith("Email:"))p.innerHTML="<strong>"+quoteText.email+"</strong><br><a href=\"mailto:aster.demeke@outlook.com\">aster.demeke@outlook.com</a>";
          else if(text.startsWith("Phone:"))p.innerHTML="<strong>"+quoteText.phone+"</strong><br><a href=\"tel:+49739068487\">+49 739 068 487</a>";
        });
      }
      setText("#quote-form .form-heading h3",quoteText.formTitle);
      setText("#quote-form .form-heading p",quoteText.required);
      const labelMap={
        name:quoteText.name,emailLabel:quoteText.emailLabel,organization:quoteText.organization,phoneLabel:quoteText.phoneLabel,service:quoteText.service,scope:quoteText.scope,start:quoteText.start,description:quoteText.description
      };
      document.querySelectorAll('#quote-form label[for]').forEach(label=>{
        const forId=label.getAttribute("for");
        if(forId==="name")label.textContent=labelMap.name;
        else if(forId==="email")label.textContent=labelMap.emailLabel;
        else if(forId==="organization")label.textContent=labelMap.organization;
        else if(forId==="phone")label.textContent=labelMap.phoneLabel;
        else if(forId==="service")label.textContent=labelMap.service;
        else if(forId==="scope")label.textContent=labelMap.scope;
        else if(forId==="start")label.textContent=labelMap.start;
        else if(forId==="message")label.textContent=labelMap.description;
      });
      const serviceSelect=document.querySelector("#service");
      if(serviceSelect){
        const options={
          am:["Välj en tjänst","Microsoft 365","AI och automation","Webbdesign och utveckling","IT-support och hanterade tjänster","Grafisk design och varumärke","Onlinekurser och utbildning i IT"],
          sv:["Välj en tjänst","Microsoft 365","AI och automation","Webbdesign och utveckling","IT-support och förvaltade tjänster","Grafisk design och varumärke","Onlinekurser och IT-utbildning"],
          en:["Choose a service","Microsoft 365 Solutions","AI & Automation","Web Design & Development","IT Support & Managed Services","Graphic Design & Branding","Online IT Courses & Training"]
        }[language];
        [...serviceSelect.options].forEach((option,index)=>{if(options[index])option.textContent=options[index];});
      }
      const scopeSelect=document.querySelector("#scope");
      if(scopeSelect){
        const options={
          am:["Omfattning väljs","Liten engångsuppgift","Litet projekt","Medelstort projekt","Löpande stöd","Ännu inte säker"],
          sv:["Välj omfattning","Liten engångsuppgift","Litet projekt","Medelstort projekt","Löpande stöd","Ännu inte säker"],
          en:["Choose scope","Small one-time task","Small project","Medium project","Ongoing support","Not sure yet"]
        }[language];
        [...scopeSelect.options].forEach((option,index)=>{if(options[index])option.textContent=options[index];});
      }
      const consent=document.querySelector("#quote-form .consent");
      if(consent){
        const input=consent.querySelector("input");
        consent.childNodes.forEach(node=>{if(node.nodeType===Node.TEXT_NODE)node.textContent=" "+quoteText.consent+" ";});
        if(input)consent.prepend(input);
      }
      const submit=document.querySelector("#quote-form .form-submit");
      if(submit)submit.childNodes.forEach(node=>{if(node.nodeType===Node.TEXT_NODE)node.textContent=quoteText.submit+" ";});
      setText("#quote-form .form-privacy",quoteText.privacy);
    }
    const smartShopProductTitle = document.querySelector(".smartshop-product-copy h1");
    if (smartShopProductTitle && /product-smart-shop-ethiopia\.html$/.test(location.pathname)) {
      smartShopProductTitle.textContent = amharic
        ? "ገበያ የገንዘብ መዝገብ ስርዓት"
        : swedish
          ? "ገበያ Kassaregister"
          : "ገበያ Cash Register System";
    }
    if (/index\.html$/.test(location.pathname)) {
      const metricCards = document.querySelectorAll(".metric-card");
      if (metricCards.length >= 3) {
        const firstText = metricCards[0]?.querySelector("span");
        const secondText = metricCards[1]?.querySelector("span");
        const thirdText = metricCards[2]?.querySelector("span");
        const secondStrong = metricCards[1]?.querySelector("strong");
        const thirdStrong = metricCards[2]?.querySelector("strong");
        if (firstText) firstText.textContent = amharic ? "የታተሙ አገልግሎት ዘርፎች" : swedish ? "Publicerade tjänsteområden" : "Published service areas";
        if (secondStrong) secondStrong.textContent = amharic ? "አካባቢያዊ" : swedish ? "Lokalt" : "Local";
        if (secondText) secondText.textContent = amharic ? "ዲጂታል ምርቶችና ማሳያዎች" : swedish ? "Digitala produkter och demonstrationer" : "Digital products and demonstrations";
        if (thirdStrong) thirdStrong.textContent = amharic ? "3 ቋንቋዎች" : swedish ? "3 språk" : "3 Languages";
        if (thirdText) thirdText.textContent = amharic ? "የድር ጣቢያ ቋንቋዎች" : swedish ? "Webbplatsspråk" : "Website languages";
      }
    }
    if (/about\.html$/.test(location.pathname)) {
      document.querySelectorAll("h1,h2,h3").forEach((heading) => {
        const text = heading.textContent.replace(/\s+/g, " ").trim();
        if (text.includes("The founder") || text.includes("Grundaren") || text.includes("መስራች")) {
          heading.textContent = amharic
            ? "የAsterIT መስራችና የሥራ ራዕይ።"
            : swedish
              ? "Grundaren och arbetsvisionen."
              : "The founder and working vision.";
        } else if (text.includes("An independent practice") || text.includes("En oberoende") || text.includes("ገለልተኛ አሰራር")) {
          heading.textContent = amharic
            ? "ገለልተኛ አሰራር።\nበግልጽ እየተገነባ።"
            : swedish
              ? "En oberoende verksamhet.\nByggs öppet."
              : "An independent practice.\nBuilding in public.";
        } else if (text.includes("AI and automation") || text.includes("AI och automation") || text.includes("AI እና አውቶሜሽን")) {
          heading.textContent = amharic ? "AI እና አውቶሜሽን" : swedish ? "AI och automation" : "AI and automation";
        } else if (text.includes("Web and software") || text.includes("Webb och mjukvara") || text.includes("ድር እና ሶፍትዌር")) {
          heading.textContent = amharic ? "ድር እና ሶፍትዌር" : swedish ? "Webb och mjukvara" : "Web and software";
        } else if (text.includes("IT support") || text.includes("IT-support") || text.includes("የIT ድጋፍ")) {
          heading.textContent = amharic ? "የIT ድጋፍ" : swedish ? "IT-support" : "IT support";
        } else if (text.includes("Technology used") || text.includes("ቴክኖሎጂ በእምነት")) {
          heading.textContent = amharic
            ? "ቴክኖሎጂ በእምነት እና ዓላማ የሚጠቀመው።"
            : swedish
              ? "Teknik som används med trygghet och syfte."
              : "Technology used with confidence and purpose.";
        } else if (text.includes("Turn complex") || text.includes("ውስብስብ ዲጂታል") || text.includes("ግልጽ እና ጠቃሚ")) {
          heading.textContent = amharic
            ? "ውስብስብ ዲጂታል ፍላጎቶችን ወደ ግልጽ እና ጠቃሚ እርምጃ።"
            : swedish
              ? "Förvandla komplexa digitala behov till tydlig och användbar handling."
              : "Turn complex digital needs into clear, useful action.";
        } else if (text.includes("Digital services designed") || text.includes("ዲጂታል አገልግሎቶች")) {
          heading.textContent = amharic
            ? "ለእውነተኛ ድርጅቶች የተነደፉ ዲጂታል አገልግሎቶች።"
            : swedish
              ? "Digitala tjänster utformade för verkliga organisationer."
              : "Digital services designed for real organizations.";
        } else if (text.includes("From need") || text.includes("ከፍላጎት")) {
          heading.textContent = amharic
            ? "ከፍላጎት ወደ ተግባራዊ ማሻሻያ።"
            : swedish
              ? "Från behov till fungerande förbättring."
              : "From need to working improvement.";
        }
      });
    }
    if (heroTitle && /service-it-support\.html$/.test(location.pathname)) {
      heroTitle.innerHTML = amharic
        ? "ችግሩን እንፍታ <em>ደረጃ በደረጃ</em>"
        : "Fix the problem <em>step by step.</em>";
    }
    const fileName = decodeURIComponent(location.pathname.split("/").pop() || "index.html");
    const documentTitles = {
      "index.html": {
        sv: "AsterIT — Tänkbar teknik. Riktiga framsteg.",
        fr: "AsterIT — Technologie réfléchie. Progrès réels.",
        en: "AsterIT — Thoughtful technology. Real progress.",
        am: "AsterIT — ሐሳባዊ ቴክኖሎጂ። ተጨባጭ እድገት።"
      },
      "services.html": { sv: "Tjänster | AsterIT", en: "Services | AsterIT", am: "አገልግሎቶች | AsterIT" },
      "training.html": { sv: "IT-kurser online och utbildning | AsterIT", en: "Online IT Courses & Training | AsterIT", am: "የኦንላይን IT ኮርሶችና ስልጠና | AsterIT" },
      "resources.html": { sv: "Resurscenter | AsterIT", en: "Resource Center | AsterIT", am: "የግብዓት ማዕከል | AsterIT" },
      "portfolio.html": { sv: "Våra projekt | AsterIT", en: "Our Work | AsterIT", am: "ስራዎቻችን | AsterIT" },
      "about.html": { sv: "Om AsterIT | AsterIT", en: "About AsterIT | AsterIT", am: "ስለ AsterIT | AsterIT" },
      "book.html": { sv: "Boka konsultation | AsterIT", en: "Book Consultation | AsterIT", am: "ምክክር ይያዙ | AsterIT" },
      "book-quote.html": { sv: "Begär offert | AsterIT", en: "Request a Quote | AsterIT", am: "ዋጋ ጥያቄ | AsterIT" },
      "products.html": { sv: "Digitala produkter | AsterIT", en: "Digital Products | AsterIT", am: "ዲጂታል ምርቶች | AsterIT" },
      "product-smart-shop-ethiopia.html": {
        sv: "ገበያ Kassaregister | AsterIT",
        en: "ገበያ Cash Register System | AsterIT",
        am: "ገበያ የገንዘብ መዝገብ ስርዓት | AsterIT"
      },
      "product-aster-crm.html": {
        sv: "Liyu CRM | AsterIT",
        en: "Liyu CRM | AsterIT",
        am: "Liyu CRM | AsterIT"
      },
      "gebeya-smart-shop.html": {
        sv: "ገበያ Kassaregister | Nedladdningar och licenser",
        fr: "ገበያ Caisse enregistreuse | Téléchargements et licences",
        en: "ገበያ Cash Register System | Downloads and licenses",
        am: "ገበያ የገንዘብ መዝገብ ስርዓት | የማውረድ እና የፈቃድ ገጽ"
      },
      "Gebeya-Cash-Register-System-Promo.html": {
        sv: "ገበያ Kassaregister - reklamfilm",
        fr: "ገበያ Caisse enregistreuse - présentation publicitaire",
        en: "ገበያ Cash Register System - reklampresentation",
        am: "ገበያ የገንዘብ መዝገብ ስርዓት - የማስታወቂያ ቪዲዮ"
      },
      "service-it-support.html": {
        sv: "IT-support och hanterade tjänster | AsterIT",
        fr: "Support informatique et services gérés | AsterIT",
        en: "IT Support & Managed Services | AsterIT",
        am: "የIT ድጋፍና የተዳደረ አገልግሎት | AsterIT"
      }
    };
    if (documentTitles[fileName]) {
      document.title = documentTitles[fileName][language] || documentTitles[fileName].en;
    } else if (language === "sv") {
      document.title = "AsterIT — Tänkbar teknik. Riktiga framsteg.";
    } else if (language === "am") {
      document.title = "AsterIT — ሐሳባዊ ቴክኖሎጂ። ተጨባጭ እድገት።";
    } else if (language === "en") {
      document.title = originalDocumentTitle;
    }
    localStorage.setItem("asterit-language", language);
    document.dispatchEvent(new CustomEvent("asterit-language-change", {
      detail: { amharic, language }
    }));
    languageApplying = false;
  }

  window.AsterITSetLanguage = (nextLanguage) => {
    const selectedLanguage = normalizeLanguage(nextLanguage);
    localStorage.setItem("asterit-language", selectedLanguage);
    applyLanguage(selectedLanguage);
  };

  let observerScheduled = false;
  let languageApplying = false;
  const observer = new MutationObserver((mutations) => {
    if (languageApplying) return;
    const onlyLanguageUiMutations = mutations.every((mutation) =>
      mutation.target instanceof Element &&
      Boolean(mutation.target.closest(".language-toggle, #language-toggle, .taxi-language"))
    );
    if (onlyLanguageUiMutations) return;
    if (observerScheduled) return;
    observerScheduled = true;
    requestAnimationFrame(() => {
      observerScheduled = false;
      window.setTimeout(() => applyLanguage(language), 120);
    });
  });

  function ensureToggle() {
    let toggles = Array.from(document.querySelectorAll(".language-toggle, #language-toggle, .taxi-language"))
      .map(normalizeLanguageToggle)
      .filter(Boolean);
    let toggle = toggles[0];
    if (!toggle) {
      const actions = document.querySelector(".header-actions");
      if (actions) {
        toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "language-toggle";
        toggle.setAttribute("aria-label", "Switch language");
        actions.prepend(toggle);
      } else {
        toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "language-toggle is-floating";
        toggle.setAttribute("aria-label", "Switch language");
        document.body.prepend(toggle);
      }
      toggles = [toggle];
    }
    toggles.forEach((toggle) => {
      toggle.style.display = "";
      if (toggle.dataset.asterLanguageBound === "true") return;
      toggle.dataset.asterLanguageBound = "true";
      toggle.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        const option = event.target.closest("[data-language-option]");
        if (option) {
          applyLanguage(option.dataset.languageOption);
        }
      }, true);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      ensureToggle();
      applyLanguage(language);
      bindAsterNavigation();
    });
  } else {
    ensureToggle();
    applyLanguage(language);
    bindAsterNavigation();
  }
  window.addEventListener("load", () => {
    applyLanguage(language);
  }, { once: true });

  const prefetchedPages = new Set();

  function prefetchAsterPage(url) {
    if (!url || prefetchedPages.has(url)) return;
    prefetchedPages.add(url);
    fetch(url, { credentials: "same-origin", cache: "force-cache" }).catch(() => {});
  }

  function bindAsterNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".primary-nav");
    if (!toggle || !nav) return;
    if (toggle.dataset.asterNavigationBound === "true") return;
    toggle.dataset.asterNavigationBound = "true";

    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const toggleTarget = target.closest(".menu-toggle");
      if (toggleTarget === toggle) {
        event.preventDefault();
        event.stopImmediatePropagation();
        const open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        nav.classList.toggle("is-open", !open);
        return;
      }

      const navLink = target.closest(".primary-nav a");
      if (navLink && nav.contains(navLink)) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    }, true);

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });

    document.addEventListener("pointerover", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href]');
      if (!link || link.hasAttribute("download") || link.href.startsWith("mailto:") || link.href.startsWith("tel:")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (!url.pathname.toLowerCase().endsWith(".html")) return;
      prefetchAsterPage(url.href);
    }, { passive: true });
  }
})();
