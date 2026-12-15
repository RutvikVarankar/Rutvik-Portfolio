/* ==========================================================================
   CERTIFICATE & CREDENTIAL DATA RELAYS
   ========================================================================== */
const certificateData = {
  'stanford-ml': {
    title: 'Machine Learning Specialization',
    provider: 'Stanford - DeepLearning.AI',
    image: '📊',
    description: 'Specialized training in machine learning algorithms, neural networks, and deep learning techniques.',
    skills: ['Machine Learning', 'Neural Networks', 'Deep Learning', 'Data Science', 'Python'],
    viewLink: 'https://www.coursera.org/account/accomplishments/verify/J4FRAT3FBAZW',
    verifyLink: 'https://www.coursera.org/account/accomplishments/verify/J4FRAT3FBAZW'
  },
  'machine-learning': {
    title: 'Introduction to machine learning',
    provider: 'IIT Kharagpur - NPTEL',
    image: '🤖',
    description: 'Fundamentals of machine learning, including supervised and unsupervised learning techniques as well as model evaluation and selection.',
    skills: ['Machine Learning', 'Python', 'Pandas', 'Numpy', 'Scikit-learn', 'Predictive Modeling', 'Data Science'],
    viewLink: 'https://www.imprzd.com/BroadcastImpression/api/file/displayHtml/TlBURUw1NDc2NjcuaHRtbA==',
    verifyLink: 'https://www.imprzd.com/BroadcastImpression/api/file/displayHtml/TlBURUw1NDc2NjcuaHRtbA=='
  },
  'full-stack-developer': {
    title: 'Professional Full Stack Developer',
    provider: 'IBM Coursera',
    image: '�',
    description: 'Complete industrial experience in full-stack development, including modern frameworks and best practices.',
    skills: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'SQL', 'Git', 'Docker'],
    viewLink: 'https://coursera.org/share/2f12ca169cc08daea52e21969f063152',
    verifyLink: 'https://coursera.org/share/2f12ca169cc08daea52e21969f063152'
  },
  'data-science-intro': {
    title: 'Introduction to Data Science',
    provider: 'CISCO Networking Academy',
    image: '🧠',
    description: 'Comprehensive introduction to data science concepts, including data analysis, visualization, and statistical modeling.',
    skills: ['', 'Data Analysis', 'Machine Learning', 'Python', 'Data Engineering'],
    viewLink: 'https://drive.google.com/file/d/1yi45PwerSexHgRGDHXhvU2qyPoDrNega/view?usp=sharing',
    verifyLink: 'https://drive.google.com/file/d/1yi45PwerSexHgRGDHXhvU2qyPoDrNega/view?usp=sharing'
  },
  'data-analytics-essen': {
    title: 'Data Analytics Essentials',
    provider: 'Cisco Networking Academy',
    image: '💼',
    description: 'Practical skills in data analysis and visualization, with a focus on real-world applications.',
    skills: ['Tableau', 'Power BI', 'Data Analysis', 'Business Intelligence', 'Dashboard Creation', 'Insights'],
    viewLink: 'https://drive.google.com/file/d/1pSTttlC1NW3ho9SubHN8RJ9-cJ4re93l/view?usp=sharing',
    verifyLink: 'https://drive.google.com/file/d/1pSTttlC1NW3ho9SubHN8RJ9-cJ4re93l/view?usp=sharing'
  },
  'robotic-process-auto': {
    title: 'Robotic Process Automation',
    provider: 'Automation Anywhere',
    image: '✈️',
    description: 'Learned to design and implement automated workflows to improve efficiency and reduce manual errors.',
    skills: ['Automation', 'Workflow Design', 'Process Improvement', 'Error Reduction', 'Efficiency'],
    viewLink: 'https://drive.google.com/file/d/1SkA34RDS0sb1esMVS8N6IHVwjKXga7NE/view?usp=sharing',
    verifyLink: 'https://drive.google.com/file/d/1SkA34RDS0sb1esMVS8N6IHVwjKXga7NE/view?usp=sharing'
  },
  'codetech': {
    title: 'Machine Learning Internship',
    provider: 'CODETECH IT SOLUTIONS',
    image: '🌐',
    description: 'Intensive machine learning internship focused on creating data-driven solutions. Built multiple projects using Python, scikit-learn, and TensorFlow with emphasis on ML best practices.',
    skills: ['Python', 'Scikit-learn', 'TensorFlow', 'Data Analysis', 'Model Development', 'Model Evaluation', 'Machine Learning'],
    viewLink: 'https://drive.google.com/file/d/1ErK05yO5Vmh425hbfIBPRm03_mcFmR7x/view?usp=sharing',
    verifyLink: 'https://drive.google.com/file/d/1ErK05yO5Vmh425hbfIBPRm03_mcFmR7x/view?usp=sharing'
  },
  'codesoft': {
    title: 'Machine Learning Internship',
    provider: 'CODESOFT PVT. LTD.',
    image: '🌐',
    description: 'Developed machine learning and deep learning models for movie-genre classification, credit card fraud detection, customer churn prediction, SMS spam detection, and character-level text generation using LSTM.',
    skills: ['Python', 'Scikit-learn', 'TensorFlow', 'Data Analysis', 'Model Development', 'Model Evaluation', 'Machine Learning'],
    viewLink: 'https://drive.google.com/file/d/1QVRR5XEmjbg2d1rc5x7RnyUT7VwfzNju/view?usp=sharing',
    verifyLink: 'https://drive.google.com/file/d/1QVRR5XEmjbg2d1rc5x7RnyUT7VwfzNju/view?usp=sharing'
  }
};

/* ==========================================================================
   PARTICLE CANVAS DRIFTER ENGINE
   ========================================================================== */
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
let maxParticles = 65;
let connectionDistance = 110;
let mouse = { x: null, y: null, radius: 150 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.45;
    this.vy = (Math.random() - 0.5) * 0.45;
    this.radius = Math.random() * 2 + 1.5;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }

  draw() {
    const isDark = document.body.classList.contains('dark-theme');
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.45)' : 'rgba(99, 102, 241, 0.25)';
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  resizeCanvas();
  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isDark = document.body.classList.contains('dark-theme');

  particles.forEach(p => {
    p.update();
    p.draw();
  });

  // Draw connecting lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < connectionDistance) {
        const opacity = (1 - dist / connectionDistance) * (isDark ? 0.08 : 0.04);
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Connect to mouse cursor
    if (mouse.x !== null && mouse.y !== null) {
      const dx = particles[i].x - mouse.x;
      const dy = particles[i].y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < mouse.radius) {
        const opacity = (1 - dist / mouse.radius) * (isDark ? 0.12 : 0.06);
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(6, 182, 212, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', resizeCanvas);
window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});
window.addEventListener('mouseout', () => {
  mouse.x = null;
  mouse.y = null;
});

// Run particle engine
initParticles();
animateParticles();


/* ==========================================================================
   TEXT SCRAMBLE TRANSITIONS
   ========================================================================== */
class TextScrambler {
  constructor(el) {
    this.el = el;
    this.chars = '!<>-_\\/[]{}—=+*^?#________';
    this.update = this.update.bind(this);
  }

  setText(newText) {
    const oldText = this.el.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise((resolve) => this.resolve = resolve);
    this.queue = [];
    for (let i = 0; i < length; i++) {
      const start = Math.floor(Math.random() * 30);
      const end = start + Math.floor(Math.random() * 30);
      this.queue.push({
        from: oldText[i] || '',
        to: newText[i] || '',
        start,
        end,
        char: ''
      });
    }
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }

  update() {
    let output = '';
    let complete = 0;
    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i];
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.randomChar();
          this.queue[i].char = char;
        }
        output += `<span class="scramble-symbol" style="color:var(--primary); font-weight:700;">${char}</span>`;
      } else {
        output += from;
      }
    }
    this.el.innerHTML = output;
    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }

  randomChar() {
    return this.chars[Math.floor(Math.random() * this.chars.length)];
  }
}

function initTextScramble() {
  document.querySelectorAll('.text-scramble').forEach(el => {
    const targetVal = el.getAttribute('data-value') || el.innerText;
    const scrambler = new TextScrambler(el);

    // Animate once initially
    setTimeout(() => scrambler.setText(targetVal), 400);

    // Hover triggers re-animation
    el.addEventListener('mouseenter', () => {
      scrambler.setText(targetVal);
    });
  });
}


/* ==========================================================================
   3D DEPTH CARD TILT EFFECTS
   ========================================================================== */
function initCard3DTilt() {
  document.querySelectorAll('.dashboard-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Set custom CSS variables for glowing pointer gradient
      const xPercent = (x / rect.width) * 100;
      const yPercent = (y / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${xPercent}%`);
      card.style.setProperty('--mouse-y', `${yPercent}%`);

      // Calculate tilt angles (max 7 degrees)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((centerY - y) / centerY) * 5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.015)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });
}


/* ==========================================================================
   MAGNETIC HOVER PULL BUTTONS
   ========================================================================== */
function initMagneticButtons() {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - (rect.width / 2);
      const y = e.clientY - rect.top - (rect.height / 2);

      // Pull button slightly towards cursor
      btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px) scale(1.02)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px) scale(1)';
    });
  });
}


/* ==========================================================================
   CHART.JS DATA VISUALIZATION SYSTEMS
   ========================================================================== */
let chartInstances = {};

function getChartStyles() {
  const isDark = document.body.classList.contains('dark-theme');
  return {
    textColor: isDark ? '#94a3b8' : '#475569',
    gridColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
    accentColor: '#06b6d4',
    primaryColor: '#6366f1',
    secondaryColor: '#a855f7',
    successColor: '#10b981',
    tooltipBg: isDark ? '#0f172a' : '#ffffff',
    tooltipBorder: isDark ? 'rgba(99, 102, 241, 0.2)' : 'rgba(0, 0, 0, 0.1)'
  };
}

function initDashboardCharts() {
  const style = getChartStyles();

  // Chart.js global defaults
  Chart.defaults.color = style.textColor;
  Chart.defaults.font.family = 'Poppins';
  Chart.defaults.font.size = 11;
  Chart.defaults.plugins.legend.labels.boxWidth = 12;

  // Destory existing charts if active
  Object.keys(chartInstances).forEach(key => {
    if (chartInstances[key]) chartInstances[key].destroy();
  });

  // 1. SKILLS RADAR CHART
  const radarCtx = document.getElementById('skillsRadarChart');
  if (radarCtx) {
    chartInstances.radar = new Chart(radarCtx, {
      type: 'radar',
      data: {
        labels: ['Modeling/ML', 'SQL/ETL', 'Programming', 'Data Viz', 'Web Dev', 'Statistics'],
        datasets: [{
          label: 'Skill Proficiency (%)',
          data: [88, 82, 85, 94, 88, 80],
          backgroundColor: 'rgba(99, 102, 241, 0.2)',
          borderColor: style.primaryColor,
          pointBackgroundColor: style.primaryColor,
          pointBorderColor: '#ffffff',
          pointHoverBackgroundColor: '#ffffff',
          pointHoverBorderColor: style.primaryColor,
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            angleLines: { color: style.gridColor },
            grid: { color: style.gridColor },
            pointLabels: { color: style.textColor, font: { weight: 600 } },
            ticks: { display: false },
            suggestedMin: 50,
            suggestedMax: 100
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  // 2. TECH STACK HORIZONTAL BAR CHART
  const barCtx = document.getElementById('techStackBarChart');
  if (barCtx) {
    chartInstances.bar = new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: ['Python', 'Java', 'SQL', 'C++', 'JS / HTML', 'R Language'],
        datasets: [{
          label: 'Efficiency',
          data: [10, 9, 9, 7, 5, 6],
          backgroundColor: [
            style.primaryColor,
            style.accentColor,
            style.secondaryColor,
            style.successColor,
            '#f59e0b',
            '#ec4899',
            '#14b8a6'
          ],
          borderRadius: 6,
          borderWidth: 0
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: { color: style.gridColor },
            ticks: { stepSize: 1, precision: 0 }
          },
          y: {
            grid: { display: false }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  // 3. CREDENTIAL PROVIDER DISTRIBUTION (DOUGHNUT)
  const doughnutCtx = document.getElementById('certDoughnutChart');
  if (doughnutCtx) {
    chartInstances.doughnut = new Chart(doughnutCtx, {
      type: 'doughnut',
      data: {
        labels: ['NPTEL', 'Stanford', 'IBM Coursera', 'TCS Young Professional', 'Cisco', 'RPA Acedemins'],
        datasets: [{
          data: [1, 1, 1, 1, 2, 1],
          backgroundColor: [
            style.primaryColor,
            style.accentColor,
            style.secondaryColor,
            style.successColor,
            '#fbbf24',
            '#ec4899'
          ],
          borderWidth: 2,
          borderColor: document.body.classList.contains('dark-theme') ? '#1e293b' : '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: { color: style.textColor }
          }
        },
        cutout: '60%'
      }
    });
  }

  // 4. LEARNING TIMELINE LINE CHART
  const lineCtx = document.getElementById('learningTimelineChart');
  if (lineCtx) {
    chartInstances.line = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: ['Jul 24', 'Sep 24', 'Nov 24', 'Jan 25', 'Mar 25', 'May 25'],
        datasets: [{
          label: 'Credential Count',
          data: [1, 2, 4, 5, 8, 9.6],
          borderColor: style.accentColor,
          backgroundColor: 'rgba(6, 182, 212, 0.05)',
          fill: true,
          tension: 0.4,
          borderWidth: 3,
          pointBackgroundColor: style.accentColor,
          pointBorderWidth: 2,
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false } },
          y: {
            grid: { color: style.gridColor },
            ticks: { stepSize: 2 }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  }
}


/* ==========================================================================
   DYNAMIC SCROLL OBSERVERS & TRIGGERS
   ========================================================================== */
function animateAccuracyRing() {
  const circle = document.getElementById('accuracyCircle');
  if (!circle) return;

  // Calculate circumference: 2 * Math.PI * r (r=50) -> 314.16
  const radius = circle.r.baseVal.value;
  const circumference = radius * 2 * Math.PI;
  circle.style.strokeDasharray = `${circumference}`;

  // Set target offset: 91% -> 91% filled -> offset is 9% of circumference
  const targetPercent = 91;
  const offset = circumference - (targetPercent / 100) * circumference;

  circle.style.strokeDashoffset = offset;
}

function animateSkillProgressBars() {
  document.querySelectorAll('.bar-fill, .skill-bar-fill').forEach(bar => {
    const width = bar.getAttribute('data-width');
    if (width) bar.style.width = width;
  });
}

function initNumberCounters() {
  document.querySelectorAll('.counter').forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    if (!target) return;

    let current = 0;
    const duration = 1200; // ms
    const stepTime = Math.max(Math.floor(duration / target), 15);

    const timer = setInterval(() => {
      current += 1;
      counter.textContent = current + "+";
      if (current >= target) {
        counter.textContent = target + "+";
        clearInterval(timer);
      }
    }, stepTime);
  });
}

function initIntersectionObservers() {
  const triggerObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');

        // Specific triggered runs
        if (entry.target.classList.contains('accuracy-card')) {
          animateAccuracyRing();
        }
        if (entry.target.classList.contains('main-graph-card') || entry.target.classList.contains('skills-group-card')) {
          animateSkillProgressBars();
        }
        if (entry.target.querySelector('.counter')) {
          // Trigger numbers on parent intersection
          const counters = entry.target.querySelectorAll('.counter');
          counters.forEach(c => {
            if (!c.classList.contains('counted')) {
              c.classList.add('counted');
              // trigger counter script
            }
          });
        }

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.animate').forEach(el => triggerObserver.observe(el));
}


/* ==========================================================================
   DYNAMIC FILTERING & CLIENT SEARCH INDEX
   ========================================================================== */
function initSearchEngine() {
  const searchInput = document.getElementById('dashboardSearch');
  const clearBtn = document.getElementById('clearSearchBtn');
  const kbdShortcut = document.querySelector('.search-kbd');
  const liveAnnouncer = document.getElementById('searchLiveStatus');
  if (!searchInput) return;

  // Toggle clear button and keyboard shortcut indicator visibility
  function toggleSearchIndicators(query) {
    if (query) {
      if (clearBtn) clearBtn.style.display = 'flex';
      if (kbdShortcut) kbdShortcut.style.display = 'none';
    } else {
      if (clearBtn) clearBtn.style.display = 'none';
      if (kbdShortcut) kbdShortcut.style.display = 'inline-block';
    }
  }

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    toggleSearchIndicators(query);

    let matchingProjects = 0;
    let matchingSkills = 0;
    let matchingCerts = 0;

    // 1. Filter Projects
    document.querySelectorAll('.project-card').forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const desc = card.querySelector('.project-desc').textContent.toLowerCase();
      const tags = card.querySelector('.project-tag') ? card.querySelector('.project-tag').textContent.toLowerCase() : '';

      if (title.includes(query) || desc.includes(query) || tags.includes(query)) {
        card.style.display = 'flex';
        matchingProjects++;
      } else {
        card.style.display = 'none';
      }
    });

    // 2. Filter Skills
    document.querySelectorAll('.skill-item').forEach(item => {
      const name = item.querySelector('.skill-info span').textContent.toLowerCase();
      if (name.includes(query)) {
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
        matchingSkills++;
      } else if (query === '') {
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
        matchingSkills++;
      } else {
        item.style.opacity = '0.25';
        item.style.transform = 'scale(0.95)';
      }
    });

    // 3. Filter Certifications
    document.querySelectorAll('.cert-card').forEach(card => {
      const title = card.querySelector('.cert-card-title').textContent.toLowerCase();
      const issuer = card.querySelector('.cert-issuer').textContent.toLowerCase();
      const desc = card.querySelector('.cert-short-desc').textContent.toLowerCase();

      if (title.includes(query) || issuer.includes(query) || desc.includes(query)) {
        card.style.display = 'flex';
        matchingCerts++;
      } else {
        card.style.display = 'none';
      }
    });

    // Update screen reader live status
    if (liveAnnouncer) {
      if (query === '') {
        liveAnnouncer.textContent = 'Search cleared. Showing all projects, skills, and credentials.';
      } else if (matchingProjects === 0 && matchingSkills === 0 && matchingCerts === 0) {
        liveAnnouncer.textContent = `No results found for "${e.target.value}".`;
      } else {
        liveAnnouncer.textContent = `Search results updated. Found ${matchingProjects} projects, ${matchingSkills} skills, and ${matchingCerts} credentials.`;
      }
    }
  });

  // Handle ESC key to clear search
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      searchInput.dispatchEvent(new Event('input'));
      searchInput.blur();
    }
  });

  // Handle Clear Button click
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchInput.dispatchEvent(new Event('input'));
      searchInput.focus();
    });
  }

  // Global keyboard shortcut to focus search input: '/' key
  window.addEventListener('keydown', (e) => {
    // Only focus if the active element is not an input or textarea
    const activeEl = document.activeElement;
    const isEditing = activeEl && (
      activeEl.tagName === 'INPUT' ||
      activeEl.tagName === 'TEXTAREA' ||
      activeEl.isContentEditable
    );

    if (e.key === '/' && !isEditing) {
      e.preventDefault();
      searchInput.focus();
    }
  });
}

function initProjectCategoryFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      document.querySelectorAll('.project-card').forEach(card => {
        const categoryAttr = card.getAttribute('data-category') || '';
        const categories = categoryAttr.split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}


/* ==========================================================================
   MODAL CONTROLLER LOGIC
   ========================================================================== */
const modal = document.getElementById('certificateModal');
const modalClose = document.getElementById('modalClose');

function openCertificateModal(cert) {
  if (!modal) return;

  document.getElementById('modalImage').textContent = cert.image;
  document.getElementById('modalBadge').textContent = cert.provider;
  document.getElementById('modalTitle').textContent = cert.title;
  document.getElementById('modalProvider').textContent = cert.provider;
  document.getElementById('modalDescription').textContent = cert.description;

  const skillsContainer = document.getElementById('modalSkills');
  if (skillsContainer) {
    skillsContainer.innerHTML = cert.skills.map(skill =>
      `<div class="modal-skill-tag">${skill}</div>`
    ).join('');
  }

  document.getElementById('modalViewLink').href = cert.viewLink;
  document.getElementById('modalVerifyLink').href = cert.verifyLink;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCertificateModal() {
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

function initModalHandlers() {
  if (modalClose) {
    modalClose.addEventListener('click', closeCertificateModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCertificateModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeCertificateModal();
    }
  });

  document.querySelectorAll('.cert-clickable').forEach(card => {
    card.addEventListener('click', () => {
      const certId = card.getAttribute('data-cert-id');
      const certData = certificateData[certId];
      if (certData) {
        openCertificateModal(certData);
      }
    });
  });
}


/* ==========================================================================
   NAVIGATION SPY & THEME CONTROLLER
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  // Restore saved preference
  const savedTheme = localStorage.getItem('theme') || 'dark-theme';
  document.body.className = savedTheme;
  updateThemeButtonUI();

  toggleBtn.addEventListener('click', () => {
    if (document.body.classList.contains('dark-theme')) {
      document.body.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('theme', 'light-theme');
    } else {
      document.body.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('theme', 'dark-theme');
    }
    updateThemeButtonUI();

    // Re-render Chart.js with updated color styles
    initDashboardCharts();
  });
}

function updateThemeButtonUI() {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const isDark = document.body.classList.contains('dark-theme');
  toggleBtn.innerHTML = isDark ?
    `<i class="lucide-sun"></i> <span>Light Mode</span>` :
    `<i class="lucide-moon"></i> <span>Dark Mode</span>`;
}

function initNavigationScrollSpy() {
  const sections = document.querySelectorAll('section, header.hero-dashboard');
  const navLinks = document.querySelectorAll('.sidebar-link, .mobile-nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset || document.documentElement.scrollTop;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      // If we scroll past the start of the section (offset by some header padding)
      if (scrollPos >= sectionTop - 120) {
        current = section.getAttribute('id') || 'about';
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');

      if (href === `#${current}` || (current === 'about' && href === '#about')) {
        link.classList.add('active');
      }
    });
  });
}


/* ==========================================================================
   CONTACT FORM DISPATCHER
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      alert('Verification Error: All dispatch payloads must be completed.');
      return;
    }

    // Redirect direct transmission output to email
    window.location.href = `mailto:rutvik6404@gmail.com?subject=Portfolio contact from ${name}&body=Sender: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
  });
}


/* ==========================================================================
   SPLASH SCREEN DISMISSAL & SYSTEM LOAD
   ========================================================================== */
window.addEventListener('load', () => {
  const splash = document.getElementById('splash');
  const main = document.getElementById('main-content');

  setTimeout(() => {
    if (splash) {
      splash.style.opacity = '0';
      setTimeout(() => {
        splash.style.display = 'none';
        if (main) {
          main.classList.remove('hidden');
          // Trigger animations
          initIntersectionObservers();
          initNumberCounters();
          animateAccuracyRing();
          animateSkillProgressBars();

          // Render charts
          initDashboardCharts();
          // Scramble text
          initTextScramble();
        }
      }, 800);
    }
  }, 1600); // 1.6s splash load
});


/* ==========================================================================
   INITIALIZATION HUB
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initCard3DTilt();
  initMagneticButtons();
  initSearchEngine();
  initProjectCategoryFilters();
  initModalHandlers();
  initNavigationScrollSpy();
  initContactForm();

  // Re-layout Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});
