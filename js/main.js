/* SmartKidz Public School - Public Website JS */
(function () {
  'use strict';

  let isHindi = localStorage.getItem('school_hindi') === 'true';
  let isDark = localStorage.getItem('school_dark') === 'true';
  let lang = isHindi ? 'hi' : 'en';

  function t(en, hi) {
    return lang === 'hi' && hi ? hi : en;
  }

  function getSettings() {
    return getData().settings;
  }

  function applyHindi() {
    document.body.classList.toggle('hindi', isHindi);
    const toggle = document.querySelector('.lang-toggle');
    if (toggle) toggle.textContent = isHindi ? 'English' : 'हिंदी';
  }

  function applyTheme() {
    document.body.classList.toggle('dark-mode', isDark);
    const toggle = document.querySelector('.theme-toggle');
    if (toggle) toggle.textContent = isDark ? '☀️' : '🌙';
    if (toggle) toggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  }

  function initLangToggle() {
    const btn = document.querySelector('.lang-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        isHindi = !isHindi;
        lang = isHindi ? 'hi' : 'en';
        localStorage.setItem('school_hindi', isHindi);
        applyHindi();
        populateDynamicContent();
      });
    }
    applyHindi();
  }

  function initThemeToggle() {
    const btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        isDark = !isDark;
        localStorage.setItem('school_dark', isDark);
        applyTheme();
      });
    }
    applyTheme();
  }

  function setActiveNav() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach((a) => {
      const href = a.getAttribute('href');
      if (href === page || (page === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  }

  function populateHeaderFooter() {
    const s = getSettings();
    document.querySelectorAll('[data-school-name]').forEach((el) => {
      el.textContent = t(s.schoolName, s.schoolNameHi);
    });
    document.querySelectorAll('[data-tagline]').forEach((el) => {
      el.textContent = t(s.tagline, s.taglineHi);
    });
    document.querySelectorAll('[data-phone]').forEach((el) => {
      el.textContent = s.phone;
      if (el.tagName === 'A') el.href = 'tel:' + s.phone.replace(/\s/g, '');
    });
    document.querySelectorAll('[data-email]').forEach((el) => {
      el.textContent = s.email;
      if (el.tagName === 'A') el.href = 'mailto:' + s.email;
    });
    document.querySelectorAll('[data-address]').forEach((el) => {
      el.textContent = t(s.address, s.addressHi);
    });
    document.querySelectorAll('[data-facebook]').forEach((el) => { el.href = s.facebook; });
    document.querySelectorAll('[data-twitter]').forEach((el) => { el.href = s.twitter; });
    document.querySelectorAll('[data-instagram]').forEach((el) => { el.href = s.instagram; });
    document.querySelectorAll('[data-youtube]').forEach((el) => { el.href = s.youtube; });

    const wa = document.querySelector('.whatsapp-btn');
    if (wa) wa.href = 'https://wa.me/' + s.whatsapp + '?text=' + encodeURIComponent('Hello, I have an inquiry about ' + s.schoolName);
  }

  function populateDynamicContent() {
    const data = getData();
    const s = data.settings;
    const w = data.website;

    populateHeaderFooter();

    const heroTitle = document.querySelector('[data-hero-title]');
    if (heroTitle) {
      const title = t(w.heroTitle, w.heroTitleHi);
      const words = title.split(' ');
      if (words.length > 2) {
        heroTitle.innerHTML = words.slice(0, -2).join(' ') + ' <span>' + words.slice(-2).join(' ') + '</span>';
      } else {
        heroTitle.textContent = title;
      }
    }
    const heroSub = document.querySelector('[data-hero-subtitle]');
    if (heroSub) heroSub.textContent = t(w.heroSubtitle, w.heroSubtitleHi);

    document.querySelectorAll('[data-stat-students]').forEach((el) => { el.textContent = w.stats.students + '+'; });
    document.querySelectorAll('[data-stat-teachers]').forEach((el) => { el.textContent = w.stats.teachers + '+'; });
    document.querySelectorAll('[data-stat-years]').forEach((el) => { el.textContent = w.stats.years + '+'; });
    document.querySelectorAll('[data-stat-awards]').forEach((el) => { el.textContent = w.stats.awards + '+'; });

    const aboutContent = document.querySelector('[data-about-content]');
    if (aboutContent) aboutContent.textContent = t(w.aboutContent, w.aboutContentHi);
    const principal = document.querySelector('[data-principal]');
    if (principal) principal.textContent = s.principal;
    const established = document.querySelector('[data-established]');
    if (established) established.textContent = s.established;
    const vision = document.querySelector('[data-vision]');
    if (vision) vision.textContent = s.vision;
    const mission = document.querySelector('[data-mission]');
    if (mission) mission.textContent = s.mission;

    const valuesContainer = document.querySelector('[data-values]');
    if (valuesContainer) {
      valuesContainer.innerHTML = s.values.map((v) => '<span class="value-tag">' + v + '</span>').join('');
    }

    const stepsContainer = document.querySelector('[data-admission-steps]');
    if (stepsContainer && w.admissionsSteps) {
      stepsContainer.innerHTML = w.admissionsSteps.map((step) =>
        '<div class="step-card"><div class="step-number">' + step.step + '</div><h3>' + step.title + '</h3><p>' + step.description + '</p></div>'
      ).join('');
    }

    const feeTable = document.querySelector('[data-fee-table] tbody');
    if (feeTable && w.feeStructure) {
      feeTable.innerHTML = w.feeStructure.map((f) =>
        '<tr><td>' + f.grade + '</td><td>₹ ' + f.tuition.toLocaleString() + '</td><td>₹ ' + f.registration.toLocaleString() + '</td><td>₹ ' + f.transport.toLocaleString() + '</td><td><strong>₹ ' + (f.tuition + f.registration).toLocaleString() + '</strong></td></tr>'
      ).join('');
    }

    const staffGrid = document.querySelector('[data-staff-grid]');
    if (staffGrid) {
      const teachers = data.teachers.filter((tc) => tc.status === 'Active');
      staffGrid.innerHTML = teachers.map((teacher) => {
        const initials = teacher.name.split(' ').map((n) => n[0]).join('').slice(0, 2);
        return '<div class="staff-card"><div class="staff-avatar">' + initials + '</div><h3>' + t(teacher.name, teacher.nameHi || teacher.nameAr) + '</h3><div class="subject">' + teacher.subject + '</div><p>' + teacher.qualification + '</p><p>' + teacher.experience + ' experience</p></div>';
      }).join('');
    }

    const newsGrid = document.querySelector('[data-news-grid]');
    if (newsGrid) {
      const notices = data.notices.filter((n) => n.published);
      const events = data.events.filter((e) => e.published);
      const items = [
        ...notices.map((n) => ({ type: 'notice', ...n })),
        ...events.map((e) => ({ type: 'event', ...e }))
      ].sort((a, b) => new Date(b.date) - new Date(a.date));

      newsGrid.innerHTML = items.map((item) => {
        const title = t(item.title, item.titleHi || item.titleAr || item.title);
        const desc = item.content || item.description || '';
        const badge = item.type === 'notice' ? item.category : 'Event';
        const colors = ['#1a365d', '#2c5282', '#c9a227', '#4a5568', '#285e61'];
        const color = colors[Math.abs(title.length) % colors.length];
        return '<div class="card"><div class="card-img" style="background:' + color + '">' + (item.type === 'notice' ? '📢' : '📅') + '</div><div class="card-body"><span class="badge badge-primary">' + badge + '</span><h3>' + title + '</h3><p>' + desc.substring(0, 120) + (desc.length > 120 ? '...' : '') + '</p><div class="card-meta"><span>📅 ' + item.date + '</span>' + (item.time ? '<span>🕐 ' + item.time + '</span>' : '') + (item.location ? '<span>📍 ' + item.location + '</span>' : '') + '</div></div></div>';
      }).join('');
    }

    const homeNews = document.querySelector('[data-home-news]');
    if (homeNews) {
      const events = data.events.filter((e) => e.published).slice(0, 3);
      homeNews.innerHTML = events.map((e) => {
        const colors = ['#1a365d', '#c9a227', '#2c5282'];
        const color = colors[events.indexOf(e) % colors.length];
        return '<div class="card"><div class="card-img" style="background:' + color + '">📅</div><div class="card-body"><h3>' + t(e.title, e.titleHi || e.titleAr) + '</h3><p>' + e.description.substring(0, 100) + '...</p><div class="card-meta"><span>📅 ' + e.date + '</span></div></div></div>';
      }).join('');
    }

    const galleryGrid = document.querySelector('[data-gallery-grid]');
    if (galleryGrid) {
      galleryGrid.innerHTML = data.gallery.map((g) =>
        '<div class="gallery-item" data-category="' + g.category + '" style="background:linear-gradient(135deg,' + g.color + ',' + g.color + '99)"><div class="overlay">' + g.title + '<br><small>' + g.category + '</small></div></div>'
      ).join('');
      initGalleryFilter();
    }

    const docsTable = document.querySelector('[data-docs-table] tbody');
    if (docsTable) {
      docsTable.innerHTML = data.documents.filter((d) => d.published).map((d) =>
        '<tr><td>📄 ' + t(d.title, d.titleHi || d.titleAr) + '</td><td><span class="badge badge-primary">' + d.category + '</span></td><td>' + d.fileType + '</td><td>' + d.size + '</td><td>' + d.description + '</td><td><button class="btn btn-secondary btn-sm" onclick="alert(\'Demo: Download would start for ' + d.title + '\')">⬇ Download</button></td></tr>'
      ).join('');
    }

    const faqList = document.querySelector('[data-faq-list]');
    if (faqList) {
      faqList.innerHTML = w.faqs.map((f, i) =>
        '<div class="faq-item" data-faq="' + i + '"><div class="faq-question">' + f.q + '<span class="icon">+</span></div><div class="faq-answer"><p>' + f.a + '</p></div></div>'
      ).join('');
      initFAQ();
    }

    const ticker = document.querySelector('[data-notice-ticker]');
    if (ticker) {
      const notices = data.notices.filter((n) => n.published).slice(0, 3);
      ticker.innerHTML = notices.map((n) => '<span>📢 ' + t(n.title, n.titleHi || n.titleAr) + '</span>').join(' &nbsp;|&nbsp; ');
    }
  }

  function initNavToggle() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-menu');
    if (toggle && menu) {
      toggle.addEventListener('click', () => menu.classList.toggle('open'));
    }
  }

  function initFAQ() {
    document.querySelectorAll('.faq-question').forEach((q) => {
      q.addEventListener('click', () => {
        const item = q.parentElement;
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach((f) => f.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });
  }

  function initGalleryFilter() {
    const buttons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.gallery-item');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        items.forEach((item) => {
          item.style.display = cat === 'all' || item.dataset.category === cat ? 'block' : 'none';
        });
      });
    });
  }

  function initInquiryForm() {
    const form = document.getElementById('inquiryForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getData();
      data.inquiries.push({
        id: generateId('INQ'),
        name: form.name.value,
        email: form.email.value,
        phone: form.phone.value,
        childName: form.childName.value,
        grade: form.grade.value,
        message: form.message.value,
        date: new Date().toISOString().slice(0, 10),
        status: 'New'
      });
      saveData(data);
      form.reset();
      const alert = document.getElementById('formAlert');
      if (alert) {
        alert.className = 'alert alert-success';
        alert.textContent = t('Thank you! Your inquiry has been submitted successfully. We will contact you soon.', 'धन्यवाद! आपकी पूछताछ सफलतापूर्वक भेज दी गई है। हम जल्द संपर्क करेंगे।');
        alert.style.display = 'block';
        setTimeout(() => { alert.style.display = 'none'; }, 5000);
      }
    });
  }

  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getData();
      data.inquiries.push({
        id: generateId('INQ'),
        name: form.name.value,
        email: form.email.value,
        phone: form.phone.value,
        childName: '-',
        grade: '-',
        message: form.subject.value + ': ' + form.message.value,
        date: new Date().toISOString().slice(0, 10),
        status: 'New'
      });
      saveData(data);
      form.reset();
      const alert = document.getElementById('formAlert');
      if (alert) {
        alert.className = 'alert alert-success';
        alert.textContent = t('Message sent successfully!', 'संदेश सफलतापूर्वक भेजा गया!');
        alert.style.display = 'block';
        setTimeout(() => { alert.style.display = 'none'; }, 5000);
      }
    });
  }

  const chatbotResponses = {
    admission: 'To apply for admission, visit our Admissions page or fill out the inquiry form. You can also call us or use WhatsApp.',
    fee: 'Our fee structure varies by grade. Visit the Fee Structure page for a detailed breakdown. Sibling discounts are available.',
    education: 'We believe education is the most powerful tool to change the world. It builds knowledge, confidence, and opportunity for every child.',
    transport: 'Yes, we offer safe bus transportation across major areas of Gurugram and nearby regions.',
    curriculum: 'We follow a comprehensive CBSE-aligned curriculum focused on holistic learning and critical thinking.',
    contact: 'You can reach us at the phone number and email on our Contact page, or click the WhatsApp button.',
    tour: 'School tours can be scheduled by submitting an inquiry form or calling our admissions office.',
    default: 'Thank you for your question! For detailed information, please visit the relevant page on our website or contact us directly.'
  };

  function getChatbotResponse(input) {
    const lower = input.toLowerCase();
    if (lower.includes('admission') || lower.includes('apply') || lower.includes('enroll')) return chatbotResponses.admission;
    if (lower.includes('fee') || lower.includes('cost') || lower.includes('price') || lower.includes('tuition')) return chatbotResponses.fee;
    if (lower.includes('education') || lower.includes('learn') || lower.includes('study')) return chatbotResponses.education;
    if (lower.includes('transport') || lower.includes('bus')) return chatbotResponses.transport;
    if (lower.includes('curriculum') || lower.includes('syllabus') || lower.includes('program')) return chatbotResponses.curriculum;
    if (lower.includes('contact') || lower.includes('phone') || lower.includes('email') || lower.includes('call')) return chatbotResponses.contact;
    if (lower.includes('tour') || lower.includes('visit')) return chatbotResponses.tour;

    const data = getData();
    for (const faq of data.website.faqs) {
      if (lower.includes(faq.q.toLowerCase().split(' ')[0])) return faq.a;
    }
    return chatbotResponses.default;
  }

  function initChatbot() {
    const toggle = document.querySelector('.chatbot-toggle');
    const win = document.querySelector('.chatbot-window');
    const close = document.querySelector('.chatbot-close');
    const input = document.querySelector('.chatbot-input input');
    const sendBtn = document.querySelector('.chatbot-input button');
    const messages = document.querySelector('.chatbot-messages');
    if (!toggle) return;

    toggle.addEventListener('click', () => win.classList.toggle('open'));
    if (close) close.addEventListener('click', () => win.classList.remove('open'));

    function addMessage(text, type) {
      const div = document.createElement('div');
      div.className = 'chat-msg ' + type;
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function sendMessage() {
      const text = input.value.trim();
      if (!text) return;
      addMessage(text, 'user');
      input.value = '';
      setTimeout(() => addMessage(getChatbotResponse(text), 'bot'), 500);
    }

    if (sendBtn) sendBtn.addEventListener('click', sendMessage);
    if (input) input.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

    document.querySelectorAll('.chat-suggestion').forEach((s) => {
      s.addEventListener('click', () => {
        input.value = s.textContent;
        sendMessage();
      });
    });

    addMessage('Hello! I\'m the SmartKidz assistant. Ask me about admissions, fees, or education at our school.', 'bot');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLangToggle();
    initThemeToggle();
    setActiveNav();
    initNavToggle();
    populateDynamicContent();
    initInquiryForm();
    initContactForm();
    initChatbot();
  });
})();
