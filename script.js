// ========== 個人資料配置 ==========
const personalData = {
  basic_info: {
    name: "魏志祐",
    title: "製造工程師",
    email: "terryway246@gmail.com",
    phone: "0911-845-977",
    location: "雲林縣莿桐鄉",
    linkedin: "https://www.linkedin.com/in/terrywei246",
    github: "https://github.com/terryway246",
    summary:
      "擁有10年以上製造業及跨國專案管理經驗，碩士畢業於資訊管理學系，具備資料處理、Python 分析應用與 UX 研究能力。專長為製造流程資料分析、系統導入與優化。"
  },

  skills: {
    languages: ["Python", "pandas", "openpyxl"],
    frontend: ["Excel", "PowerPoint", "CSV處理"],
    backend: ["資料清理", "報表自動化", "數據轉換"],
    database: ["資料庫架構設計", "SQL", "備援規劃", "權限管理"],
    analysis: ["UX研究", "量化分析", "質化分析"],
    systems: ["MES", "SPC", "AOI系統", "FTP", "CSV"]
  },

  experience: [
    {
      title: "製造工程師",
      company: "福懋科技股份有限公司",
      period: "2021/1 - 現在",
      description:
        "整合內部資料建檔流程，支援超過20筆材料系統導入專案，代表部門回覆 Amazon、IBM 等國際客戶稽核"
    },
    {
      title: "專案管理師",
      company: "展達通訊",
      period: "2018/2 - 2018/12",
      description:
        "主導 IoT 智慧燈具專案，完成 DVT 驗證，應對 MLCC 缺料危機"
    },
    {
      title: "表面處理工程師",
      company: "百呈科技股份有限公司",
      period: "2016/9 - 2018/2",
      description:
        "軍品製造開發與 mockup 精密金屬件，誤差控制 ±50μm"
    },
    {
      title: "執行編輯",
      company: "台科大圖書股份有限公司",
      period: "2013/8 - 2016/8",
      description: "教科書與補教教材編輯、校對與圖文整合"
    }
  ],

  projects: [
    {
      name: "實價登錄查詢系統",
      description: "使用 Streamlit 開發的房地產實價登錄查詢平台",
      tech: ["Python", "Streamlit", "pandas"],
      highlights: "資料視覺化",
      url: "https://douliu-re-price.streamlit.app/",
      pdfFile: null
    },
    {
      name: "物料即時庫存管理系統",
      description: "開發即時庫存差異比對工具，整合 FTP 與 CSV 資料",
      tech: ["Python", "FTP", "CSV", "自動化"],
      highlights: "解決現場物料管理與耗用分析需求",
      pdfFile: "inventory_project.pdf"
    },
    {
      name: "報表自動化系統",
      description: "Excel 報表自動化處理，支援大量資料清洗與統計",
      tech: ["Python", "openpyxl", "pandas", "Excel"],
      highlights: "減少80%人工處理時間",
      pdfFile: null
    },
    {
      name: "資料庫全端作品",
      description: "設計並實作完整的資料庫架構與管理系統",
      tech: ["資料庫設計", "SQL", "備援規劃", "權限管理"],
      highlights: "支援多部門協作與資料整合",
      pdfFile: null
    }
  ],

  education: {
    degree: "資訊管理學系碩士",
    school: "國立雲林科技大學",
    year: "2022-2024",
    gpa: "",
    bachelor: {
      degree: "西洋語文學系學士",
      school: "國立高雄大學",
      year: "2006-2010"
    }
  },

  certifications: [
    { name: "TOEIC", score: "825分", year: "", pdfFile: "toeic_certificate.pdf" },
    { name: "職訓局國際專案管理實務應用課程", issuer: "勞動部", status: "結訓證明", pdfFile: "training_certificate.pdf" }
  ],

  // PDF 文件映射
  pdfFiles: {
    'resume.pdf': 'pdfs/resume.pdf',
    'training_certificate.pdf': 'pdfs/training_certificate.pdf',
    'toeic_certificate.pdf': 'pdfs/toeic_certificate.pdf',
    'inventory_project.pdf': 'pdfs/inventory_project.pdf'
  }
};

// ========== 聊天機器人回應邏輯 ==========
const chatResponses = {
  greeting: [
    `你好！我是${personalData.basic_info.name}，很高興認識你！我是一位${personalData.basic_info.title}，有什麼可以幫助你的嗎？`,
    `嗨！歡迎來到我的個人網站！我專注於資料處理、Python應用與製程管理，你想了解哪方面的資訊呢？`
  ],

  introduction: `我是${personalData.basic_info.name}，${personalData.basic_info.summary} 我熱愛用技術解決實際問題，享受將繁瑣流程自動化的成就感。`,

  skills: `我的專業技能包括：
• Python 資料處理：pandas、openpyxl 進行資料清理、比對、統計與報表自動化
• Vibe Coding：偏好結構化、實用型小工具開發，習慣自動化解決繁瑣任務
• 製程系統整合：熟悉 MES、SPC、AOI 系統，具實務導入經驗
• 專案管理：管理超過10項同時進行的專案，具時間控管與協調能力
我特別擅長將現場問題轉化為技術解決方案。`,

  experience: `我有超過10年的工作經歷：
${personalData.experience.map(exp => `• ${exp.title} @ ${exp.company} (${exp.period})`).join('\n')}
這些經驗讓我累積了豐富的製造業知識、專案管理能力，以及跨部門協作技巧。`,

  projects: `我完成過的代表性專案：
• 實價登錄查詢系統：使用 Streamlit 開發，可查看：douliu-re-price.streamlit.app
• 物料即時庫存管理：整合 FTP 與 CSV 資料，解決現場管理需求
• Excel 報表自動化：減少80%人工處理時間
• 資料庫架構設計：支援多部門協作與資料整合
每個專案都是為了解決實際的業務痛點！`,

  contact: `很高興你想與我聯繫！你可以透過以下方式找到我：
📧 Email: ${personalData.basic_info.email}
📱 電話: ${personalData.basic_info.phone}
📍 地點: ${personalData.basic_info.location}
我通常會在24小時內回覆！`,

  education: `我的學歷背景：
🎓 資訊管理學系碩士 - 國立雲林科技大學 (2022-2024)
🎓 西洋語文學系學士 - 國立高雄大學 (2006-2010)
📜 TOEIC: 825分
📜 職訓局國際專案管理實務應用課程 結訓證明
碩士期間專注於使用者經驗研究，結合量化與質化研究方法。`,

  availability: `我目前在職中，但對以下類型的職位感興趣：
• 資訊管理人員
• 資料庫管理人員
• 系統工程師/分析師
希望能投入 Vibe Coding、資料處理、數據清洗、報表自動化、視覺化等實務應用。
工作地點偏好：台中市、雲林縣，也對遠端工作有意願！`,

  python: `我的 Python 應用經驗：
• 使用 pandas、openpyxl 進行資料清理、比對、統計與報表自動化
• 擁有實際操作 Excel、CSV、FTP 目錄檔案整合與數據轉換經驗
• 能撰寫小型資料應用程式，如耗用分析、即時庫存差異比對等
雖然我並非資工出身，但透過自學和實作，已能有效解決工作中的資料處理需求。`,

  certificates: "我有 TOEIC 825分證書和國際專案管理實務應用課程證明，你可以點擊網頁上的證照區塊查看詳細的 PDF 文件！",

  default:
    "謝謝你的提問！你可以問我關於技能、經驗、專案、教育背景、Python應用或如何聯繫我的問題。也可以點擊上方的快速回覆按鈕！"
};

// ========== 頁面初始化 ==========
document.addEventListener("DOMContentLoaded", function () {
  loadPersonalData();
  initializeChat();
});

function loadPersonalData() {
  // Hero
  document.getElementById("heroName").textContent = personalData.basic_info.name;
  document.getElementById("heroTitle").textContent = personalData.basic_info.title;

  // 技能
  const skillsContainer = document.getElementById("skillsContainer");
  const allSkills = [
    ...personalData.skills.languages,
    ...personalData.skills.frontend,
    ...personalData.skills.backend.slice(0, 2),
    ...personalData.skills.database.slice(0, 2),
    ...personalData.skills.analysis.slice(0, 2),
    ...personalData.skills.systems.slice(0, 3)
  ];
  skillsContainer.innerHTML = allSkills
    .map((skill) => `<span class="skill-tag">${skill}</span>`)
    .join("");

  // 經驗
  const experienceTimeline = document.getElementById("experienceTimeline");
  experienceTimeline.innerHTML = personalData.experience
    .slice(0, 3)
    .map(
      (exp) => `
      <div class="timeline-item">
        <div class="timeline-title">${exp.title}</div>
        <div class="timeline-company">${exp.company}</div>
        <div class="timeline-period">${exp.period}</div>
      </div>`
    )
    .join("");

  // 專案（加入 PDF 查看按鈕）
  const projectsGrid = document.getElementById("projectsGrid");
  projectsGrid.innerHTML = personalData.projects
    .map(
      (project) => `
      <div class="project-card">
        <div class="project-title">
          ${
            project.url
              ? `<a href="${project.url}" target="_blank" style="color: inherit; text-decoration: none;">${project.name} 🔗</a>`
              : project.name
          }
        </div>
        <div class="project-desc">${project.description}</div>
        <div class="project-tech">
          ${project.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
        ${
          project.highlights
            ? `<div style="margin-top: 0.5rem; font-size: 0.75rem; color: var(--primary);">${project.highlights}</div>`
            : ""
        }
        ${
          project.pdfFile
            ? `<div class="project-pdf-link">
                <button class="pdf-button" onclick="openPDF('${project.pdfFile}', '${project.name}')">
                  <i class="fas fa-file-pdf"></i> 查看詳細文件
                </button>
               </div>`
            : ""
        }
      </div>`
    )
    .join("");

  // 學歷
  const educationCard = document.getElementById("education");
  const edu = personalData.education;
  educationCard.innerHTML = `
    <h2 class="card-title">
      <i class="fas fa-graduation-cap"></i> 教育背景
    </h2>
    <div class="timeline">
      <div class="timeline-item">
        <div class="timeline-title">${edu.degree}</div>
        <div class="timeline-company">${edu.school}</div>
        <div class="timeline-period">${edu.year}</div>
      </div>
      ${
        edu.bachelor
          ? `
      <div class="timeline-item">
        <div class="timeline-title">${edu.bachelor.degree}</div>
        <div class="timeline-company">${edu.bachelor.school}</div>
        <div class="timeline-period">${edu.bachelor.year}</div>
      </div>`
          : ""
      }
    </div>
    ${
      personalData.certifications && personalData.certifications.length > 0
        ? `
    <div style="margin-top: 1.5rem;">
      <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--primary);">
        <i class="fas fa-certificate"></i> 證照與認證
      </h3>
      <div class="skills-container">
        ${personalData.certifications
          .map(
            (cert) =>
              `<span class="skill-tag" ${cert.pdfFile ? `style="cursor: pointer;" onclick="openPDF('${cert.pdfFile}', '${cert.name}')"` : ''}>
                ${cert.name}${cert.score ? " " + cert.score : ""}
                ${cert.pdfFile ? ' <i class="fas fa-file-pdf"></i>' : ''}
              </span>`
          )
          .join("")}
      </div>
    </div>`
        : ""
    }
  `;

  // 聯絡連結
  document.getElementById("emailLink").href = `mailto:${personalData.basic_info.email}`;
  document.getElementById("linkedinLink").href = personalData.basic_info.linkedin;
  document.getElementById("githubLink").href = personalData.basic_info.github;
}

// ========== PDF 顯示功能 ==========
function openPDF(pdfFile, title) {
  const modal = document.getElementById('pdfModal');
  const pdfViewer = document.getElementById('pdfViewer');
  const pdfTitle = document.getElementById('pdfTitle');
  
  // 設定 PDF 路徑（假設 PDF 檔案放在 pdfs 資料夾中）
  const pdfPath = personalData.pdfFiles[pdfFile] || `pdfs/${pdfFile}`;
  
  pdfTitle.textContent = title || '文件預覽';
  pdfViewer.src = pdfPath;
  modal.classList.add('active');
  
  // 防止背景滾動
  document.body.style.overflow = 'hidden';
}

function closePDF() {
  const modal = document.getElementById('pdfModal');
  const pdfViewer = document.getElementById('pdfViewer');
  
  modal.classList.remove('active');
  pdfViewer.src = '';
  
  // 恢復背景滾動
  document.body.style.overflow = 'auto';
}

// 點擊模態框外部關閉
window.onclick = function(event) {
  const modal = document.getElementById('pdfModal');
  if (event.target == modal) {
    closePDF();
  }
}

// ESC 鍵關閉 PDF
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closePDF();
  }
});

// ========== 聊天機器人功能 ==========
let chatOpen = false;

function toggleChat() {
  chatOpen = !chatOpen;
  const chatWindow = document.getElementById("chatWindow");
  chatWindow.classList.toggle("active");
}

function openChat() {
  chatOpen = true;
  document.getElementById("chatWindow").classList.add("active");
}

function initializeChat() {
  // 可在此加入歷史紀錄、歡迎訊息擴充等
}

function sendQuickReply(text) {
  document.getElementById("chatInput").value = text;
  sendMessage();
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();
  if (!message) return;

  const chatMessages = document.getElementById("chatMessages");

  // 用戶訊息
  chatMessages.innerHTML += `
    <div class="message">
      <div class="message-user">${message}</div>
    </div>
  `;

  input.value = "";

  // 打字指示器
  chatMessages.innerHTML += `
    <div class="message" id="typingIndicator">
      <div class="typing-indicator">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    </div>
  `;

  chatMessages.scrollTop = chatMessages.scrollHeight;

  setTimeout(() => {
    const typingIndicator = document.getElementById("typingIndicator");
    if (typingIndicator) typingIndicator.remove();

    const response = generateResponse(message);
    chatMessages.innerHTML += `
      <div class="message">
        <div class="message-bot">${response}</div>
      </div>
    `;

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 800);
}

function generateResponse(message) {
  const msg = message.toLowerCase();

  if (msg.includes("你好") || msg.includes("嗨") || msg.includes("hello") || msg.includes("hi")) {
    return chatResponses.greeting[Math.floor(Math.random() * chatResponses.greeting.length)];
  }
  if (msg.includes("介紹") || msg.includes("你是誰") || msg.includes("關於你")) {
    return chatResponses.introduction;
  }
  if (msg.includes("技能") || msg.includes("技術") || msg.includes("skill") || msg.includes("會什麼")) {
    return chatResponses.skills;
  }
  if (msg.includes("python") || msg.includes("程式") || msg.includes("coding")) {
    return chatResponses.python;
  }
  if (msg.includes("經驗") || msg.includes("經歷") || msg.includes("工作") || msg.includes("experience")) {
    return chatResponses.experience;
  }
  if (msg.includes("專案") || msg.includes("作品") || msg.includes("project") || msg.includes("portfolio")) {
    return chatResponses.projects;
  }
  if (msg.includes("聯絡") || msg.includes("聯繫") || msg.includes("contact") || msg.includes("email")) {
    return chatResponses.contact;
  }
  if (msg.includes("學歷") || msg.includes("教育") || msg.includes("學校") || msg.includes("education")) {
    return chatResponses.education;
  }
  if (msg.includes("找工作") || msg.includes("機會") || msg.includes("職缺") || msg.includes("available")) {
    return chatResponses.availability;
  }
  if (msg.includes("證書") || msg.includes("證照") || msg.includes("toeic") || msg.includes("證明")) {
    return chatResponses.certificates;
  }

  return chatResponses.default;
}

// ========== 平滑滾動 ==========
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) section.scrollIntoView({ behavior: "smooth" });
}

// ========== 進階功能 ==========
// 追蹤訪客 (可選)
window.addEventListener("load", function () {
  console.log("歡迎訪問我的個人網站！");
});

// 動態載入效果
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px"
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.6s ease both";
    }
  });
}, observerOptions);

// 觀察所有卡片
document.querySelectorAll(".card").forEach((card) => observer.observe(card));