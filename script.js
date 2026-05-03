// ===== PRELOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 800);
});

// ===== PARTICLES BACKGROUND =====
function initParticles() {
  const canvas = document.getElementById('particles-bg');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const colors = ['#e23636', '#f5c518', '#00d4ff', '#1a3a6b'];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.opacity = Math.random() * 0.5 + 0.1;
      this.pulse = Math.random() * Math.PI * 2;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.pulse += 0.02;
      this.opacity = 0.15 + Math.sin(this.pulse) * 0.15;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = particles[a].color;
          ctx.globalAlpha = 0.04 * (1 - dist / 120);
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animate);
  }
  animate();
}
initParticles();

// ===== NAVBAR =====
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== BACK TO TOP =====
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealElements.forEach(el => revealObserver.observe(el));

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.counter').forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const suffix = counter.getAttribute('data-suffix') || '';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) statsObserver.observe(statsSection);

// ===== CHARACTER TABS =====
const charTabs = document.querySelectorAll('.char-tab');
const charCards = document.querySelectorAll('.char-card');

charTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    charTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.getAttribute('data-filter');

    charCards.forEach(card => {
      const team = card.getAttribute('data-team');
      if (filter === 'all' || team === filter) {
        card.style.display = 'block';
        card.style.animation = 'fadeInUp .5s both';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.btn-submit');
    const originalText = btn.textContent;
    btn.textContent = '✓ MESSAGE SENT';
    btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      contactForm.reset();
    }, 3000);
  });
}

// ===== SMOOTH SCROLL FOR NAV =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const position = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: position, behavior: 'smooth' });
    }
  });
});

// ===== GALLERY LIGHTBOX =====
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    item.style.animation = 'pulse .3s';
    setTimeout(() => item.style.animation = '', 300);
  });
});

// ===== TYPING EFFECT FOR HERO =====
function typeWriter(element, text, speed = 60) {
  let i = 0;
  element.textContent = '';
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

const heroDesc = document.querySelector('.hero-desc');
if (heroDesc) {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      typeWriter(heroDesc, heroDesc.getAttribute('data-text'), 30);
      observer.unobserve(heroDesc);
    }
  });
  observer.observe(heroDesc);
}

// ===== CHATBOT (J.A.R.V.I.S.) =====
(function() {
  const chatbot = document.getElementById('chatbot');
  const toggle = document.getElementById('chatbotToggle');
  const closeBtn = document.getElementById('chatbotClose');
  const messages = document.getElementById('chatbotMessages');
  const form = document.getElementById('chatbotForm');
  const input = document.getElementById('chatInput');
  const badge = document.getElementById('chatBadge');
  const suggestions = document.getElementById('chatSuggestions');

  // Toggle chat open/close
  toggle.addEventListener('click', () => {
    chatbot.classList.toggle('open');
    if (chatbot.classList.contains('open')) {
      badge.style.display = 'none';
      input.focus();
    }
  });
  closeBtn.addEventListener('click', () => chatbot.classList.remove('open'));

  // Suggestion chips
  suggestions.addEventListener('click', (e) => {
    const btn = e.target.closest('.chat-suggestion');
    if (btn) {
      const msg = btn.getAttribute('data-msg');
      sendUserMessage(msg);
      suggestions.style.display = 'none';
    }
  });

  // Form submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    sendUserMessage(text);
    input.value = '';
  });

  function sendUserMessage(text) {
    appendMessage(text, 'user');
    showTyping();
    setTimeout(() => {
      removeTyping();
      const reply = getReply(text);
      appendMessage(reply, 'bot');
    }, 800 + Math.random() * 700);
  }

  function appendMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    const now = new Date();
    const time = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
    div.innerHTML = `
      <div class="chat-msg-avatar"><i class="fas fa-${sender === 'bot' ? 'robot' : 'user'}"></i></div>
      <div class="chat-msg-bubble">
        <p>${text}</p>
        <span class="chat-time">${time}</span>
      </div>`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping() {
    const div = document.createElement('div');
    div.className = 'chat-typing';
    div.id = 'typingIndicator';
    div.innerHTML = `
      <div class="chat-msg-avatar"><i class="fas fa-robot"></i></div>
      <div class="typing-dots"><span></span><span></span><span></span></div>`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function removeTyping() {
    const t = document.getElementById('typingIndicator');
    if (t) t.remove();
  }

  // Marvel Knowledge Base
  const knowledge = [
    { keys: ['avenger', 'avengers'], reply: 'The <strong>Avengers</strong> are Earth\'s mightiest heroes, first assembled by Nick Fury through the Avengers Initiative. The founding MCU roster includes Iron Man, Captain America, Thor, Hulk, Black Widow, and Hawkeye. Together, they have defended Earth against threats ranging from Loki\'s Chitauri invasion to Thanos\'s universal conquest.' },
    { keys: ['iron man', 'tony stark', 'stark'], reply: '<strong>Iron Man (Tony Stark)</strong> is a genius billionaire who built a powered armor suit in captivity and became the cornerstone of the Avengers. His sacrifice in Endgame, wielding the Infinity Stones to defeat Thanos, remains one of the most iconic moments in cinematic history. "I am Iron Man."' },
    { keys: ['captain america', 'steve rogers', 'cap'], reply: '<strong>Captain America (Steve Rogers)</strong> was a frail man transformed by the Super Soldier Serum during WWII. He embodies courage, honor, and selflessness. After being frozen for decades, he led the Avengers in the modern era and ultimately passed his shield to Sam Wilson.' },
    { keys: ['thor', 'asgard', 'mjolnir'], reply: '<strong>Thor Odinson</strong> is the Asgardian God of Thunder who wields the enchanted hammer Mjolnir (and later Stormbreaker). As prince of Asgard and a founding Avenger, he bridges the cosmic and terrestrial realms of the Marvel Universe.' },
    { keys: ['spider', 'spiderman', 'peter parker'], reply: '<strong>Spider-Man (Peter Parker)</strong> gained his abilities from a radioactive spider bite. Mentored by Tony Stark, he balances the challenges of adolescence with the responsibility of heroism. "With great power comes great responsibility."' },
    { keys: ['hulk', 'bruce banner', 'banner', 'smash'], reply: '<strong>The Hulk (Dr. Bruce Banner)</strong> is a brilliant scientist who transforms into a massive green powerhouse when agitated. He eventually merged both personas into "Smart Hulk," combining Banner\'s intellect with the Hulk\'s strength.' },
    { keys: ['black widow', 'natasha', 'romanoff'], reply: '<strong>Black Widow (Natasha Romanoff)</strong> is a world-class spy and martial artist. Trained in the Red Room, she defected to S.H.I.E.L.D. and became an indispensable Avenger. She made the ultimate sacrifice on Vormir to obtain the Soul Stone.' },
    { keys: ['thanos', 'mad titan', 'infinity gauntlet', 'snap'], reply: '<strong>Thanos</strong>, the Mad Titan, sought to balance the universe by collecting all six Infinity Stones. His devastating snap eliminated half of all life, requiring the Avengers\' most ambitious mission — a time heist — to undo the damage.' },
    { keys: ['infinity stone', 'infinity stones', 'stones'], reply: 'The <strong>Six Infinity Stones</strong> are: Space (Tesseract), Mind (Loki\'s Scepter), Reality (Aether), Power (Orb), Time (Eye of Agamotto), and Soul (Vormir). Together, they grant omnipotent control over the universe when assembled in the Infinity Gauntlet.' },
    { keys: ['x-men', 'xmen', 'mutant', 'mutants', 'wolverine', 'logan'], reply: 'The <strong>X-Men</strong> are a team of mutants — humans born with extraordinary abilities — led by Professor Charles Xavier. Key members include Wolverine, Storm, Cyclops, Jean Grey, and Magneto (often an adversary). They fight for peaceful coexistence between mutants and humans.' },
    { keys: ['guardian', 'guardians', 'galaxy', 'star-lord', 'groot', 'rocket'], reply: 'The <strong>Guardians of the Galaxy</strong> are a ragtag team of cosmic misfits: Star-Lord, Gamora, Drax, Rocket Raccoon, and Groot. United by circumstance, they protect the galaxy with humor, heart, and an iconic mixtape soundtrack.' },
    { keys: ['black panther', 'wakanda', 'tchalla'], reply: '<strong>Black Panther (T\'Challa)</strong> is the king and protector of Wakanda, a technologically advanced African nation powered by Vibranium. The Black Panther mantle is passed through generations, and T\'Challa\'s legacy continues to inspire. Wakanda Forever!' },
    { keys: ['doctor strange', 'strange', 'sorcerer', 'mystic'], reply: '<strong>Doctor Strange (Stephen Strange)</strong> is the Sorcerer Supreme, master of the Mystic Arts. A former neurosurgeon, he protects Earth from magical and interdimensional threats, and played a pivotal role in orchestrating the one winning scenario against Thanos.' },
    { keys: ['wanda', 'scarlet witch', 'wandavision'], reply: '<strong>Scarlet Witch (Wanda Maximoff)</strong> possesses reality-warping chaos magic, making her one of the most powerful beings in the Marvel Universe. WandaVision explored her grief and the creation of a false reality in Westview.' },
    { keys: ['loki', 'mischief', 'tva', 'variant'], reply: '<strong>Loki</strong>, the God of Mischief and Thor\'s adopted brother, evolved from villain to anti-hero. His Disney+ series introduced the TVA (Time Variance Authority) and the multiverse, fundamentally reshaping the MCU\'s future.' },
    { keys: ['deadpool', 'wade wilson', 'merc'], reply: '<strong>Deadpool (Wade Wilson)</strong> is the irreverent "Merc with a Mouth," known for fourth-wall breaks and dark humor. His entry into the MCU alongside Wolverine in 2024 bridged the Fox X-Men universe with the main MCU timeline.' },
    { keys: ['movie', 'movies', 'film', 'watch', 'mcu', 'phase'], reply: 'The <strong>MCU</strong> spans multiple phases: <strong>Phase 1-3</strong> (The Infinity Saga) from Iron Man (2008) to Endgame (2019), and <strong>Phase 4-6</strong> (The Multiverse Saga) continuing with new heroes and cosmic storylines. For newcomers, I recommend starting with Iron Man, then The Avengers, followed by the Captain America trilogy.' },
    { keys: ['strongest', 'powerful', 'power'], reply: 'The <strong>most powerful Marvel characters</strong> include Scarlet Witch (reality manipulation), Thor (divine power), Captain Marvel (cosmic energy), Doctor Strange (mystic arts), and Hulk (limitless strength). In the comics, cosmic entities like the Living Tribunal and the One Above All transcend all others.' },
    { keys: ['hello', 'hi', 'hey', 'greetings'], reply: 'Greetings! I am <strong>J.A.R.V.I.S.</strong> — Just A Rather Very Intelligent System. I am here to assist you with any inquiries regarding the Marvel Universe. What would you like to know?' },
    { keys: ['thank', 'thanks', 'appreciate'], reply: 'You are most welcome! It is my pleasure to assist. Should you have any further questions about the Marvel Universe, do not hesitate to ask. Excelsior!' },
    { keys: ['who are you', 'your name', 'what are you'], reply: 'I am <strong>J.A.R.V.I.S.</strong> — Just A Rather Very Intelligent System, originally designed by Tony Stark. I serve as your personal Marvel Universe assistant on this platform, ready to provide information on characters, films, storylines, and more.' },
  ];

  const fallbacks = [
    'An intriguing query! While my databases are still being updated by Mr. Stark, I would recommend exploring our <strong>Characters</strong> and <strong>Movies</strong> sections for detailed information. Is there something else I can help with?',
    'I appreciate your curiosity! That topic extends beyond my current programming. Perhaps you could ask me about specific Marvel characters, films, or the Infinity Stones?',
    'Fascinating question! My current Marvel knowledge base does not have a precise answer for that. Try asking about the Avengers, X-Men, Guardians, or any specific MCU film!',
  ];

  function getReply(input) {
    const lower = input.toLowerCase();
    for (const item of knowledge) {
      for (const key of item.keys) {
        if (lower.includes(key)) return item.reply;
      }
    }
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }
})();

