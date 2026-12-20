(function () {
  let state = {
    category: null,
    symptom: null,
    step: 0,
    stage: null
  };

  const categories = [
    {
      id: "m365",
      icon: "M365",
      titleEn: "Microsoft 365",
      titleAm: "Microsoft 365",
      symptoms: [
        { id: "m365-signin", titleEn: "Cannot sign in", titleAm: "መግባት አይቻልም", category: "Microsoft 365" },
        { id: "m365-outlook", titleEn: "Outlook email problem", titleAm: "Outlook ኢሜይል ችግር", category: "Microsoft 365" },
        { id: "m365-teams", titleEn: "Teams cannot open or meet", titleAm: "Teams መክፈት ወይም ስብሰባ አይሰራም", category: "Microsoft 365" },
        { id: "m365-onedrive", titleEn: "OneDrive sync problem", titleAm: "OneDrive ማመሳሰል ችግር", category: "Microsoft 365" },
        { id: "m365-sharepoint", titleEn: "SharePoint access problem", titleAm: "SharePoint መድረስ ችግር", category: "Microsoft 365" },
        { id: "m365-mfa", titleEn: "MFA or verification problem", titleAm: "MFA ወይም ማረጋገጫ ችግር", category: "Microsoft 365" },
        { id: "m365-license", titleEn: "License or subscription problem", titleAm: "ፈቃድ ወይም የደንበኝነት ችግር", category: "Microsoft 365" }
      ]
    },
    {
      id: "email",
      icon: "EM",
      titleEn: "Email",
      titleAm: "ኢሜይል",
      symptoms: [
        { id: "not-send", titleEn: "Email will not send", titleAm: "ኢሜይል መላክ አልቻለም", category: "Email" },
        { id: "not-receive", titleEn: "Email is not arriving", titleAm: "ኢሜይል አልደረሰም", category: "Email" },
        { id: "sign-in", titleEn: "Cannot sign in", titleAm: "መግባት አልተቻለም", category: "Email" }
      ]
    },
    {
      id: "teams",
      icon: "T",
      titleEn: "Teams",
      titleAm: "Teams",
      symptoms: [
        { id: "cannot-open", titleEn: "Teams will not open", titleAm: "Teams መክፈት አልቻለም", category: "Teams" },
        { id: "meeting", titleEn: "Meeting audio or video fails", titleAm: "የስብሰባ ድምጽ ወይም ቪዲዮ አይሰራም", category: "Teams" },
        { id: "notifications", titleEn: "Notifications are missing", titleAm: "ማሳወቂያዎች አልደረሱም", category: "Teams" }
      ]
    },
    {
      id: "onedrive",
      icon: "OD",
      titleEn: "OneDrive",
      titleAm: "OneDrive",
      symptoms: [
        { id: "sync", titleEn: "Files are not syncing", titleAm: "ፋይሎች አይዋሃዱም", category: "OneDrive" },
        { id: "share", titleEn: "Sharing is blocked", titleAm: "ማጋራት ታግዷል", category: "OneDrive" },
        { id: "space", titleEn: "Storage is full", titleAm: "ማከማቻ ሞልቷል", category: "OneDrive" }
      ]
    },
    {
      id: "device",
      icon: "PC",
      titleEn: "Device",
      titleAm: "መሳሪያ",
      symptoms: [
        { id: "slow", titleEn: "Computer is slow", titleAm: "ኮምፒዩተር ዝግታ ነው", category: "Devices" },
        { id: "freeze", titleEn: "Computer freezes", titleAm: "ኮምፒዩተር ቆሟል", category: "Devices" },
        { id: "update", titleEn: "Updates are failing", titleAm: "ዝማኔዎች አይተገበሩም", category: "Devices" }
      ]
    },
    {
      id: "internet",
      icon: "NET",
      titleEn: "Internet",
      titleAm: "ኢንተርኔት",
      symptoms: [
        { id: "offline", titleEn: "Internet is unavailable", titleAm: "ኢንተርኔት የለም", category: "Internet" },
        { id: "wifi", titleEn: "Wi-Fi keeps disconnecting", titleAm: "Wi-Fi በተደጋጋሚ ይቋረጣል", category: "Internet" },
        { id: "slow-net", titleEn: "Internet is very slow", titleAm: "ኢንተርኔት በጣም ዝግታ ነው", category: "Internet" }
      ]
    },
    {
      id: "website",
      icon: "WEB",
      titleEn: "Website",
      titleAm: "ድር ጣቢያ",
      symptoms: [
        { id: "page-error", titleEn: "Page shows an error", titleAm: "ገጹ ስህተት ያሳያል", category: "Website" },
        { id: "page-load", titleEn: "Page will not load", titleAm: "ገጹ አይከፈትም", category: "Website" },
        { id: "form", titleEn: "Form cannot be submitted", titleAm: "ቅጹ መላክ አልቻለም", category: "Website" }
      ]
    },
    {
      id: "gebeya",
      icon: "GCRS",
      titleEn: "ገበያ Cash Register System",
      titleAm: "ገበያ የገንዘብ መዝገብ ስርዓት",
      symptoms: [
        { id: "gebeya-login", titleEn: "Login or account access fails", titleAm: "መግቢያ ወይም መለያ መድረሻ አይሰራም", category: "ገበያ CRS" },
        { id: "gebeya-sale", titleEn: "Sale or payment is not saved", titleAm: "ሽያጭ ወይም ክፍያ አልተቀመጠም", category: "ገበያ CRS" },
        { id: "gebeya-license", titleEn: "Evaluation or license is not active", titleAm: "ሙከራ ወይም ፈቃድ አይሰራም", category: "ገበያ CRS" },
        { id: "gebeya-stock", titleEn: "Stock or inventory is incorrect", titleAm: "ክምችት ወይም የእቃ ብዛት ትክክል አይደለም", category: "ገበያ CRS" }
      ]
    },
    {
      id: "crm",
      icon: "CRM",
      titleEn: "Aster CRM",
      titleAm: "Aster CRM",
      symptoms: [
        { id: "crm-login", titleEn: "Cannot open or sign in", titleAm: "መክፈት ወይም መግባት አይቻልም", category: "Aster CRM" },
        { id: "crm-contact", titleEn: "Customer or lead is not saved", titleAm: "ደንበኛ ወይም መመሪያ አልተቀመጠም", category: "Aster CRM" },
        { id: "crm-export", titleEn: "Report or export fails", titleAm: "ሪፖርት ወይም መላክ አይሰራም", category: "Aster CRM" }
      ]
    },
    {
      id: "taxi",
      icon: "TAX",
      titleEn: "Ethiopia Smart Taxi",
      titleAm: "ኢትዮጵያ ስማርት ታክሲ",
      symptoms: [
        { id: "taxi-gps", titleEn: "GPS or route is incorrect", titleAm: "GPS ወይም መንገድ ትክክል አይደለም", category: "Ethiopia Smart Taxi" },
        { id: "taxi-fare", titleEn: "Fare calculation is wrong", titleAm: "የታክሲ ዋጋ ስሌት ትክክል አይደለም", category: "Ethiopia Smart Taxi" },
        { id: "taxi-payment", titleEn: "Payment or receipt fails", titleAm: "ክፍያ ወይም ደረሰኝ አይሰራም", category: "Ethiopia Smart Taxi" }
      ]
    },
    {
      id: "klips",
      icon: "KLP",
      titleEn: "KlipsBuilder",
      titleAm: "KlipsBuilder",
      symptoms: [
        { id: "klips-media", titleEn: "Media upload fails", titleAm: "ሚዲያ መስቀል አይሰራም", category: "KlipsBuilder" },
        { id: "klips-preview", titleEn: "Preview does not update", titleAm: "ቅድመ-እይታ አይዘምንም", category: "KlipsBuilder" },
        { id: "klips-export", titleEn: "Export or download fails", titleAm: "መላክ ወይም ማውረድ አይሰራም", category: "KlipsBuilder" }
      ]
    },
    {
      id: "builder",
      icon: "WEB",
      titleEn: "AsterIT Website Builder",
      titleAm: "AsterIT ድር ጣቢያ ገንቢ",
      symptoms: [
        { id: "builder-preview", titleEn: "Preview is missing", titleAm: "ቅድመ-እይታ አልታየም", category: "Website Builder" },
        { id: "builder-publish", titleEn: "Publishing fails", titleAm: "ማሳተም አይሰራም", category: "Website Builder" },
        { id: "builder-template", titleEn: "Template cannot be opened", titleAm: "ቴምፕሌቱ አይከፈትም", category: "Website Builder" }
      ]
    }
  ];

  function isAmharic() {
    return localStorage.getItem("asterit-language") === "am";
  }

  function text(en, am) {
    return isAmharic() ? am : en;
  }

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function renderCategories() {
    const grid = document.querySelector("#troubleshoot-category-grid");
    grid.innerHTML = categories.map((category) => `
      <button type="button" class="troubleshoot-category ${state.category === category.id ? "is-active" : ""}" data-category="${category.id}">
        <span>${escapeHtml(category.icon)}</span>
        <strong>${text(category.titleEn, category.titleAm)}</strong>
      </button>
    `).join("");
  }

  function renderSymptomSelection() {
    state.stage = "symptoms";
    const category = categories.find((item) => item.id === state.category);
    if (!category) return;
    document.querySelector("#troubleshoot-progress-label").textContent = text(category.titleEn, category.titleAm);
    document.querySelector("#troubleshoot-progress-bar").style.width = "25%";
    document.querySelector("#troubleshoot-content").innerHTML = `
      <div class="troubleshoot-step">
        <span class="troubleshoot-step-number">01</span>
        <p class="eyebrow">${text("SYMPTOM", "ምልክት")}</p>
        <h2>${text("What is happening?", "ምን እየተፈጠረ ነው?")}</h2>
        <p>${text("Choose the closest symptom.", "የሚቀርበውን ምልክት ይምረጡ።")}</p>
        <div class="troubleshoot-options">
          ${category.symptoms.map((symptom) => `<button type="button" data-symptom="${symptom.id}">${text(symptom.titleEn, symptom.titleAm)}</button>`).join("")}
        </div>
      </div>
    `;
  }

  function stepsFor() {
    const symptom = state.symptom;
    if (state.category === "m365") {
      return [
        {
          titleEn: "Confirm the Microsoft 365 account",
          titleAm: "የMicrosoft 365 መለያውን ያረጋግጡ",
          textEn: "Verify the correct work or school account is signed in and check MFA status.",
          textAm: "ትክክለኛው የሥራ ወይም የትምህርት መለያ ገብቶ መሆኑን እና MFA ሁኔታን ያረጋግጡ።",
          checkEn: "Open account.microsoft.com and confirm the expected tenant and subscription.",
          checkAm: "account.microsoft.comን ክፍት ያድርጉ እና ትክክለኛውን ተከላካይ እና ደንበኝነት ያረጋግጡ።"
        },
        {
          titleEn: "Check service status",
          titleAm: "የአገልግሎት ሁኔታን ይፈትሹ",
          textEn: "Check Microsoft 365 service health, network access and whether the issue affects one user or the whole tenant.",
          textAm: "የMicrosoft 365 አገልግሎት ጤናን፣ አውታረመረብ ግንኙነትን እና ጉዳዩ አንድ ተጠቃሚን ወይም ጠቅላላውን የሚነካ እንደሆነ ይረጋግጡ።",
          checkEn: "Try the affected app in a private browser window.",
          checkAm: "የተጎዳውን መተግበሪያ በግል የአሳሽ መስኮት ይሞክሩ።"
        },
        {
          titleEn: "Refresh app and cache",
          titleAm: "መተግበሪያውን እና መሸጎጫውን ያድሱ",
          textEn: "Sign out and back in, clear browser cache or restart the Teams/Outlook/OneDrive app.",
          textAm: "ወጥተው እንደገና ይግቡ፣ የአሳሽ መሸጎጫን ያጽዱ ወይም Teams/Outlook/OneDriveን እንደገና ያስጀምሩ።",
          checkEn: "Confirm whether the issue remains after a complete app restart.",
          checkAm: "መተግበሪያው ሙሉ ለሙሉ ከተዘጋ እና ከተከፈተ በኋላ ጉዳዩ እንደሚቀጥል ያረጋግጡ።"
        },
        {
          titleEn: "Check licensing and service configuration",
          titleAm: "ፈቃድንና አገልግሎት ማዋቀርን ይፈትሹ",
          textEn: "Verify the correct license assignment, Exchange/Teams/OneDrive configuration and conditional access status.",
          textAm: "ትክክለኛው ፈቃድ ተመድቦ እንደሆነ፣ Exchange/Teams/OneDrive ማዋቀር እና ሁኔታዊ መዳረሻ ያረጋግጡ።",
          checkEn: "Record error codes, affected app and approximate time.",
          checkAm: "የስህተት ኮዶችን፣ የተጎዳውን መተግበሪያ እና ግምታዊ ጊዜ ይመዝግቡ።"
        },
        {
          titleEn: "Escalate to support",
          titleAm: "ወደ ድጋፍ ያስተላልፉ",
          textEn: "Register an issue with account, app, error code, tenant, time and reproduction steps.",
          textAm: "መለያ፣ መተግበሪያ፣ የስህተት ኮድ፣ ተከራይ፣ ጊዜ እና የችግር ተደጋጋሚ እርምጃዎች ጋር ጉዳይ ይመዝግቡ።",
          checkEn: "Open the Issue Register and attach screenshots or logs.",
          checkAm: "የጉዳይ መዝገብን ክፈቱ እና ቅጽበታዊ ምስሎች ወይም ሎግ ያያይዙ።"
        }
      ];
    }
    const steps = [
      {
        titleEn: "Confirm the scope",
        titleAm: "የችግሩን ወሰን ያረጋግጡ",
        textEn: "Check whether the problem affects one person or multiple people, and whether it happens on only one device.",
        textAm: "ችግሩ አንድ ሰውን ወይም ብዙ ሰዎችን እንደሚነካ፣ እና በአንድ መሳሪያ ላይ ብቻ እንደሆነ ያረጋግጡ።",
        checkEn: "Ask if the problem repeats after closing and reopening the app.",
        checkAm: "ችግሩ መተግበሪያውን ከዘጉ እና ከከፈቱ በኋላ እንደሚደጋገም ይፈትሹ።"
      },
      {
        titleEn: "Check connection and account",
        titleAm: "ግንኙነትንና መለያን ይፈትሹ",
        textEn: "Verify internet or Wi-Fi, confirm the correct account is signed in, and check for service notifications.",
        textAm: "ኢንተርኔት ወይም Wi-Fiን ያረጋግጡ፣ ትክክለኛው መለያ ገብቶ እንደሆነ ይፈትሹ እና የአገልግሎት ማሳወቂያዎችን ይመልከቱ።",
        checkEn: "Test one known-working website or sign-in page.",
        checkAm: "አንድ በትክክል የሚሰራ ድር ገጽ ወይም የመግቢያ ገጽ ይሞክሩ።"
      },
      {
        titleEn: "Retry safely",
        titleAm: "በደህንነት እንደገና ይሞክሩ",
        textEn: "Restart the app or browser, then repeat the action once. Avoid password resets or account changes unless these steps require them.",
        textAm: "መተግበሪያውን ወይም አሳሹን እንደገና ያስጀምሩ፣ ከዚያ እርምጃውን አንድ ጊዜ ይድገሙ። ደረጃዎቹ ካልጠየቁ የይለፍ ቃል ወይም መለያ ለውጥ አያድርጉ።",
        checkEn: "Keep the error message or screenshot for escalation.",
        checkAm: "ለማስተላለፍ የስህተት መልዕክቱን ወይም ቅጽበታዊ ምስልን ያስቀምጡ።"
      }
    ];

    return steps;
  }

  function renderStep() {
    state.stage = "step";
    const category = categories.find((item) => item.id === state.category);
    const symptom = category?.symptoms.find((item) => item.id === state.symptom);
    if (!symptom) return;
    const steps = stepsFor();
    const step = steps[state.step];
    if (!step) {
      renderEscalation();
      return;
    }
    document.querySelector("#troubleshoot-progress-label").textContent = text(symptom.titleEn, symptom.titleAm);
    document.querySelector("#troubleshoot-progress-bar").style.width = Math.round(((state.step + 1) / (steps.length + 1)) * 100) + "%";
    document.querySelector("#troubleshoot-content").innerHTML = `
      <div class="troubleshoot-step">
        <span class="troubleshoot-step-number">${String(state.step + 1).padStart(2, "0")}</span>
        <p class="eyebrow">${text("GUIDED CHECK", "የተመራ ምርመራ")}</p>
        <h2>${text(step.titleEn, step.titleAm)}</h2>
        <p>${text(step.textEn, step.textAm)}</p>
        <div class="troubleshoot-check"><strong>${text("Check", "ምርመራ")}</strong><span>${text(step.checkEn, step.checkAm)}</span></div>
        <div class="troubleshoot-actions">
          <button type="button" class="button button-dark" data-troubleshoot-action="fixed">${text("Problem resolved", "ችግሩ ተፈታ")}</button>
          <button type="button" class="button" data-troubleshoot-action="next">${text("Try next check", "ቀጣዩን ምርመራ ይሞክሩ")}</button>
        </div>
      </div>
    `;
  }

  function renderResolved() {
    state.stage = "resolved";
    try {
      history.replaceState(
        { troubleState: "resolved" },
        "",
        location.pathname + "?state=resolved"
      );
    } catch (_) {}
    document.querySelector("#troubleshoot-progress-label").textContent = text("Resolved", "ተፈታ");
    document.querySelector("#troubleshoot-progress-bar").style.width = "100%";
    document.querySelector("#troubleshoot-content").innerHTML = `
      <div class="troubleshoot-result resolved">
        <span class="troubleshoot-result-icon">✓</span>
        <p class="eyebrow">${text("RESULT", "ውጤት")}</p>
        <h2>${text("Problem resolved", "ችግሩ ተፈታ")}</h2>
        <p>${text("The issue is resolved. Restart once more if needed and record the successful check for future support.", "ችግሩ ተፈቷል። ካስፈለገ አንድ ጊዜ እንደገና ያስጀምሩ እና ስኬታማውን ምርመራ ለቀጣይ ድጋፍ ይመዝግቡ።")}</p>
        <div class="troubleshoot-actions"><button type="button" class="button button-dark" data-troubleshoot-action="reset">${text("Check another issue", "ሌላ ጉዳይ ይፈትሹ")}</button></div>
      </div>
    `;
  }

  function renderEscalation() {
    state.stage = "escalation";
    const category = categories.find((item) => item.id === state.category);
    const symptom = category?.symptoms.find((item) => item.id === state.symptom);
    document.querySelector("#troubleshoot-progress-label").textContent = text("Support may be needed", "ድጋፍ ሊያስፈልግ ይችላል");
    document.querySelector("#troubleshoot-progress-bar").style.width = "100%";
    const title = symptom ? text(symptom.titleEn, symptom.titleAm) : text("Support issue", "የድጋፍ ጉዳይ");
    document.querySelector("#troubleshoot-content").innerHTML = `
      <div class="troubleshoot-result escalate">
        <span class="troubleshoot-result-icon">!</span>
        <p class="eyebrow">${text("NEXT STEP", "ቀጣይ እርምጃ")}</p>
        <h2>${text("Register a support issue", "የድጋፍ ጉዳይ ይመዝግቡ")}</h2>
        <p>${text("The guided checks did not resolve the issue. Create an issue so it can be assigned and tracked.", "የተመራው ምርመራ ችግሩን አልፈታውም። ተጠያቂ እንዲመደብለት እና እንዲከታተል ጉዳይ ይፍጠሩ።")}</p>
        <div class="troubleshoot-actions">
          <button type="button" class="button button-dark" data-troubleshoot-action="create-issue">${text("Create support issue", "የድጋፍ ጉዳይ ይፍጠሩ")}</button>
          <button type="button" class="button" data-troubleshoot-action="reset">${text("Start over", "እንደገና ይጀምሩ")}</button>
        </div>
      </div>
    `;
  }

  function reset() {
    state = { category: null, symptom: null, step: 0, stage: null };
    renderCategories();
    document.querySelector("#troubleshoot-progress-label").textContent = text("Choose a category", "ምድብ ይምረጡ");
    document.querySelector("#troubleshoot-progress-bar").style.width = "0";
    document.querySelector("#troubleshoot-content").innerHTML = `
      <div class="troubleshoot-empty">
        <span class="troubleshoot-empty-icon">01</span>
        <h2>${text("Start with a category", "በምድብ ይጀምሩ")}</h2>
        <p>${text("Choose where the problem occurs. You will then be guided through the most useful checks.", "ችግሩ የተፈጠረበትን ቦታ ይምረጡ። ከዚያ በጣም ጠቃሚ የሆኑ ምርመራዎች ይመራሉ።")}</p>
      </div>
    `;
  }

  document.querySelector("#troubleshoot-category-grid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = button.dataset.category;
    state.symptom = null;
    state.step = 0;
    renderCategories();
    renderSymptomSelection();
  });

  document.querySelector("#troubleshoot-content").addEventListener("click", (event) => {
    const symptomButton = event.target.closest("[data-symptom]");
    if (symptomButton) {
      state.symptom = symptomButton.dataset.symptom;
      state.step = 0;
      renderStep();
      return;
    }
    const actionButton = event.target.closest("[data-troubleshoot-action]");
    if (!actionButton) return;
    const action = actionButton.dataset.troubleshootAction;
    if (action === "fixed") {
      renderResolved();
    } else if (action === "next") {
      const category = categories.find((item) => item.id === state.category);
      const symptom = category?.symptoms.find((item) => item.id === state.symptom);
      state.step += 1;
      if (state.step >= 3) {
        renderEscalation();
      } else {
        renderStep();
      }
    } else if (action === "reset") {
      reset();
    } else if (action === "create-issue") {
      const category = categories.find((item) => item.id === state.category);
      const symptom = category?.symptoms.find((item) => item.id === state.symptom);
      const title = symptom ? text(symptom.titleEn, symptom.titleAm) : text("Support issue", "የድጋፍ ጉዳይ");
      const description = text(
        "Created from Guided Troubleshooting. Category: " + (category ? category.titleEn : "") + ". Symptom: " + (symptom ? symptom.titleEn : "") + ".",
        "ከተመራ መፍትሔ መሳሪያ ተፈጠረ። ምድብ: " + (category ? category.titleAm : "") + ". ምልክት: " + (symptom ? symptom.titleAm : "") + "."
      );
      const params = new URLSearchParams({
        title,
        category: symptom?.category || "Other",
        description
      });
      location.href = "issue-app.html?" + params.toString();
    }
  });

  document.querySelector("#year").textContent = new Date().getFullYear();
  function renderForLanguage() {
    renderCategories();
    if (!state.category) {
      document.querySelector("#troubleshoot-progress-label").textContent = text("Choose a category", "ምድብ ይምረጡ");
      document.querySelector("#troubleshoot-progress-bar").style.width = "0";
    } else if (state.stage === "symptoms") {
      renderSymptomSelection();
    } else if (state.stage === "step") {
      renderStep();
    } else if (state.stage === "resolved") {
      renderResolved();
    } else if (state.stage === "escalation") {
      renderEscalation();
    }
  }
  document.querySelectorAll(".language-toggle").forEach((button) => {
    button.addEventListener("click", () => setTimeout(renderForLanguage, 500));
  });
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
  });

  renderCategories();
})();
