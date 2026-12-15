/* ==========================================================================
   PORTFOLIO CHATBOT — Knowledge-based assistant for Rutvik Varankar's portfolio site
   ========================================================================== */

const CHATBOT_KNOWLEDGE = {
  name: 'Rutvik Varankar',
  title: 'AI & ML Enthusiast',
  bio: 'MCA student specializing in Artificial Intelligence and Machine Learning, with a strong background in Natural language Processing and Neural Networks.',
  location: 'Mumbai, Maharashtra, India',
  email: 'rutvik6404@gmail.com',
  phone: '+91 88505 22024',
  github: 'https://github.com/rutvikvarankar',
  linkedin: 'https://www.linkedin.com/in/rutvik-varankar-9695a3253/',
  whatsapp: 'https://wa.me/918850522024',
  resume: 'Rutvik Varankar Resume.pdf',
  skills: {
    languages: ['Python (95%)', 'SQL (92%)', 'Java (90%)', 'C++ (70%)'],
    webframeworks: ['Flask (92%)', 'FastAPI (84%)', 'Spring Framework (80%), MongoDB (85%)'],
    libraries: ['Scikit-learn (92%)', 'Tensorflow/Keras (88%)', 'NLTK (86%)', 'Numpy, Pandas, Matplotlib (90%)'],
    tools: ['Git & GitHub (88%)', 'VS Code (95%)', 'PyCharm (87%)', 'Jupyter Notebook (92%)']
  },
  specializations: ['Modeling & Algorithms (98%)', 'Visualization (94%)', 'Neural Networks (90%)', 'NLP & Text Mining (85%)'],
  projects: [
    { name: 'ChatConnect', stack: 'Java Springboot', desc: 'A real-time chat application for seamless communication.' },
    { name: 'PulmoScan', stack: 'Python Tensorflow', desc: 'A machine learning model for Lung Cancer Detection using VGG-16' },
    { name: 'ReelFeel', stack: 'Python NLTK', desc: 'A natural language processing project for sentiment analysis.' },
    { name: 'DietarySense', stack: 'React & Node.js', desc: 'A web application for dietary tracking and nutrition analysis.' },
    { name: 'AudioCompanion', stack: 'Python', desc: 'A voice assistant application for audio processing and analysis.' },
    { name: 'Dashboard Portfolio', stack: 'HTML & CSS', desc: 'Interactive career metrics dashboard (this site).' },
    { name: 'SnakeArcade', stack: 'HTML & CSS', desc: 'A classic snake game implemented with HTML, CSS, and JavaScript having variety of features' },
    { name: 'Ultimate-TIC-TAC-TOE', stack: 'HTML & CSS', desc: 'A classic Tic Tac Toe game implemented with HTML, CSS, and JavaScript.' }
  ],
  education: [
    { degree: 'MCA – AI & ML', period: '2025 – Present', school: 'D. Y. Patil College, Navi Mumbai' },
    { degree: 'BSc – Information Technology', period: '2022 – 2025', school: 'Mumbai University (CGPA 8.55)' },
    { degree: 'HSC Science', period: '2020 – 2022', school: 'Sathaye College, Mumbai (Percentage 62.83%)' },
    { degree: 'SSC', period: '2019 – 2020', school: 'Madhavrao Bhagwat High School, Mumbai (Percentage 87.60%)' }
  ],
  certifications: [
    'Stanford Machine Learning Specialization (Deeplearning.AI Coursera)',
    'Introduction to Machine Learning (IIT Kharagpur)',
    'Professional Full Stack Developer (IBM Coursera)',
    'Introduction to Data Science (CISCO Networking Academy)',
    'Data Analytics Essentials (CISCO Networking Academy)',
    'Robotoc Process Automation (Automation Anywhere)',
    'Web Development Internships (Oasis Infobyte & Bharat Intern)'
  ],
  stats: { projects: 6, internships: 2, credentials: 9 }
};

const CHATBOT_INTENTS = [
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'greetings', 'howdy'],
    response: () =>
      `Hello! I'm here to help you explore ${CHATBOT_KNOWLEDGE.name}'s portfolio. You can ask about his skills, projects, education, certifications, or contact details.`
  },
  {
    keywords: ['who is', 'about', 'introduce', 'tell me about rutvik', 'about rutvik', 'bio', 'background'],
    response: () =>
      `${CHATBOT_KNOWLEDGE.name} is a ${CHATBOT_KNOWLEDGE.title} professional and ${CHATBOT_KNOWLEDGE.bio}\n\nHe's based in ${CHATBOT_KNOWLEDGE.location} and focuses on predictive modeling, data engineering, and visual storytelling.`,
    link: { text: 'View About section', href: '#about' }
  },
  {
    keywords: ['skill', 'technology', 'tech stack', 'programming', 'language', 'python', 'sql', 'tableau', 'power bi', 'javascript'],
    response: () => {
      const s = CHATBOT_KNOWLEDGE.skills;
      return `Top skills by category:\n\n**Languages:** ${s.languages.join(', ')}\n**Web Development:** ${s.webframeworks.join(', ')}\n**ML & DL Libraries:** ${s.libraries.join(', ')}\n**Tools:** ${s.tools.join(', ')}\n\n**Core strengths:** ${CHATBOT_KNOWLEDGE.specializations.join(' · ')}`;
    },
    link: { text: 'Browse Skills section', href: '#skills' }
  },
  {
    keywords: ['project', 'portfolio', 'work', 'built', 'github repo', 'application'],
    response: () => {
      const list = CHATBOT_KNOWLEDGE.projects
        .slice(0, 5)
        .map(p => `• **${p.name}** (${p.stack}) — ${p.desc}`)
        .join('\n');
      return `He has ${CHATBOT_KNOWLEDGE.stats.projects}+ portfolio projects. Highlights:\n\n${list}\n\n…and more on the Projects page.`;
    },
    link: { text: 'View all Projects', href: '#projects' }
  },
  {
    keywords: ['education', 'degree', 'college', 'university', 'mca', 'bsc', 'study', 'academic', 'cgpa', 'graduate'],
    response: () => {
      const list = CHATBOT_KNOWLEDGE.education
        .map(e => `• **${e.degree}** (${e.period})\n  ${e.school}`)
        .join('\n\n');
      return `Academic timeline:\n\n${list}`;
    },
    link: { text: 'See full timeline', href: '#about' }
  },
  {
    keywords: ['cert', 'credential', 'certificate', 'certification', 'forage', 'coursera', 'google analytics', 'internship cert'],
    response: () => {
      const list = CHATBOT_KNOWLEDGE.certifications.map(c => `• ${c}`).join('\n');
      return `He holds ${CHATBOT_KNOWLEDGE.stats.credentials} verified credentials, including:\n\n${list}`;
    },
    link: { text: 'View Credentials', href: '#certificates' }
  },
  {
    keywords: ['intern', 'internship', 'oasis', 'bharat'],
    response: () =>
      `Rutvik completed **2 Machine Learning Internships**:\n\n• **CODETECH IT SOLUTIONS** — Practical implementation of ML algorithms and libraries\n• **CODESOFT PVT. LTD.** — Hands-on experience in ML model development and deployment\n\nYou can view the certificates for these internships in the Credentials section.`,
    link: { text: 'View Credentials', href: '#certificates' }
  },
  {
    keywords: ['contact', 'email', 'phone', 'reach', 'hire', 'whatsapp', 'linkedin', 'connect', 'message'],
    response: () =>
      `Get in touch with Rutvik:\n\n📧 **Email:** ${CHATBOT_KNOWLEDGE.email}\n📱 **WhatsApp:** ${CHATBOT_KNOWLEDGE.phone}\n📍 **Location:** ${CHATBOT_KNOWLEDGE.location}\n\nYou can also use the contact form on this site.`,
    link: { text: 'Open Contact section', href: '#contact' }
  },
  {
    keywords: ['resume', 'cv', 'download'],
    response: () =>
      `You can download Rutvik's resume directly from the About section or use this link.`,
    link: { text: 'Download Resume', href: CHATBOT_KNOWLEDGE.resume }
  },
  {
    keywords: ['location', 'where', 'mumbai', 'based', 'live'],
    response: () => `Rutvik is currently based in **${CHATBOT_KNOWLEDGE.location}**.`
  },
  {
    keywords: ['data science', 'analytics', 'machine learning', 'ml', 'bi', 'visualization'],
    response: () => `Rutvik specializes in **Artificial Intelligence & Machine Learning** — predictive modeling, Neural Networks as well as Natural Language Processing. He's pursuing an MCA in AI/ML (2025–Present).`,
    link: { text: 'Analytics Workspace', href: '#analytics' }
  },
  {
    keywords: ['help', 'what can you', 'what do you', 'commands', 'options'],
    response: () =>
      `I can answer questions about:\n\n• **About** — background & bio\n• **Skills** — languages, tools, BI platforms\n• **Projects** — portfolio highlights\n• **Education** — degrees & timeline\n• **Certifications** — credentials & internships\n• **Contact** — email, phone, social links\n• **Resume** — download link\n\nTry the quick-action buttons below, or type your question!`
  },
  {
    keywords: ['thank', 'thanks', 'appreciate'],
    response: () =>
      `You're welcome! Feel free to reach out to Rutvik directly if you'd like to collaborate or discuss opportunities.`
  },
  {
    keywords: ['bye', 'goodbye', 'see you', 'later'],
    response: () => `Goodbye! Best of luck exploring the portfolio. 👋`
  }
];

function normalizeText(text) {
  return text.toLowerCase().trim().replace(/[^\w\s]/g, ' ');
}

function findIntent(message) {
  const normalized = normalizeText(message);
  let bestMatch = null;
  let bestScore = 0;

  for (const intent of CHATBOT_INTENTS) {
    let score = 0;
    for (const keyword of intent.keywords) {
      if (normalized.includes(keyword)) {
        score += keyword.split(' ').length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = intent;
    }
  }

  return bestScore > 0 ? bestMatch : null;
}

function formatBotMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

function scrollChatToBottom(container) {
  container.scrollTop = container.scrollHeight;
}

function initPortfolioChatbot() {
  const widget = document.getElementById('chatbotWidget');
  const backdrop = document.getElementById('chatbotBackdrop');
  const toggleBtn = document.getElementById('chatbotToggle');
  const closeBtn = document.getElementById('chatbotClose');
  const panel = document.getElementById('chatbotPanel');
  const messagesEl = document.getElementById('chatbotMessages');
  const form = document.getElementById('chatbotForm');
  const input = document.getElementById('chatbotInput');
  const quickActions = document.getElementById('chatbotQuickActions');

  if (!widget || !toggleBtn || !panel || !messagesEl || !form || !input) return;

  let isOpen = false;
  let hasInteracted = false;

  function setOpen(open) {
    isOpen = open;
    panel.classList.toggle('hidden', !open);
    backdrop?.classList.toggle('hidden', !open);
    backdrop?.classList.toggle('open', open);
    backdrop?.setAttribute('aria-hidden', String(!open));
    widget.classList.toggle('popup-open', open);
    toggleBtn.classList.toggle('active', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('chatbot-open', open);

    if (open) {
      hasInteracted = true;
      toggleBtn.querySelector('.chatbot-pulse')?.classList.add('hidden');
      setTimeout(() => input.focus(), 300);
    }
  }

  function appendMessage(text, sender, link) {
    const msg = document.createElement('div');
    msg.className = `chatbot-message ${sender}`;

    const bubble = document.createElement('div');
    bubble.className = 'chatbot-bubble';
    bubble.innerHTML = sender === 'bot' ? formatBotMessage(text) : text;
    msg.appendChild(bubble);

    if (link && sender === 'bot') {
      const linkEl = document.createElement('a');
      linkEl.href = link.href;
      linkEl.className = 'chatbot-inline-link';
      linkEl.textContent = link.text;
      if (link.href.endsWith('.pdf')) linkEl.setAttribute('download', '');
      msg.appendChild(linkEl);
    }

    messagesEl.appendChild(msg);
    scrollChatToBottom(messagesEl);
  }

  function showTypingIndicator() {
    const typing = document.createElement('div');
    typing.className = 'chatbot-message bot typing-indicator';
    typing.id = 'chatbotTyping';
    typing.innerHTML = `
      <div class="chatbot-bubble">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    messagesEl.appendChild(typing);
    scrollChatToBottom(messagesEl);
  }

  function hideTypingIndicator() {
    document.getElementById('chatbotTyping')?.remove();
  }

  function getBotReply(message) {
    const intent = findIntent(message);

    if (intent) {
      return { text: intent.response(), link: intent.link || null };
    }

    return {
      text:
        "I'm not sure about that one. Try asking about Rutvik's **skills**, **projects**, **education**, **certifications**, or **contact** info — or use the quick buttons below.",
      link: { text: 'Go to Contact', href: '#contact' }
    };
  }

  function handleUserMessage(message) {
    const trimmed = message.trim();
    if (!trimmed) return;

    appendMessage(trimmed, 'user');
    input.value = '';

    showTypingIndicator();

    const delay = 600 + Math.min(trimmed.length * 15, 800);
    setTimeout(() => {
      hideTypingIndicator();
      const reply = getBotReply(trimmed);
      appendMessage(reply.text, 'bot', reply.link);
    }, delay);
  }

  toggleBtn.addEventListener('click', () => setOpen(!isOpen));
  closeBtn?.addEventListener('click', () => setOpen(false));
  backdrop?.addEventListener('click', () => setOpen(false));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleUserMessage(input.value);
  });

  quickActions?.addEventListener('click', (e) => {
    const chip = e.target.closest('.chatbot-chip');
    if (!chip) return;
    handleUserMessage(chip.getAttribute('data-prompt') || chip.textContent);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      setOpen(false);
    }
  });

  panel.addEventListener('click', (e) => e.stopPropagation());

  // Show widget after splash screen dismisses
  const showWidget = () => {
    widget.classList.add('visible');
  };

  const splash = document.getElementById('splash');
  if (splash && splash.style.display !== 'none') {
    const observer = new MutationObserver(() => {
      if (splash.style.display === 'none') {
        showWidget();
        observer.disconnect();
      }
    });
    observer.observe(splash, { attributes: true, attributeFilter: ['style'] });
    setTimeout(showWidget, 3000);
  } else {
    showWidget();
  }

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

document.addEventListener('DOMContentLoaded', initPortfolioChatbot);
