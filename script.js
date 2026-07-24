// ============================================
// Mensagem escondida no console — pro Rodolfo ver
// ============================================
console.log("%cOi, Rodolfo! 👋", "font-size:18px;font-weight:bold;color:#b5ee43;");
console.log("%cVocê disse que ia abrir o código — então deixei os comentários pensados pra essa conversa. Bora?", "font-size:13px;color:#8b9ab2;");

// Corrigindo dinamicamente o título para o plural correto
const tituloFormacao = document.querySelector(".formacao");
if (tituloFormacao) {
  tituloFormacao.innerHTML = "Formação<span>Devclub</span>";
}

// ============================================
// Preferências de movimento
// ============================================
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ============================================
// Boot loader
// ============================================
const bootLoader = document.getElementById("bootLoader");
const bootLoaderText = document.getElementById("bootLoaderText");
const bootLoaderProgress = document.getElementById("bootLoaderProgress");

const bootMessages = [
  "iniciando devclub-os v3...",
  "carregando módulos de aprendizado...",
  "conectando mentores...",
  "compilando seu futuro...",
];

function runBootLoader() {
  document.body.classList.add("no-scroll");
  if (prefersReducedMotion) {
    bootLoader.classList.add("hidden");
    document.body.classList.remove("no-scroll");
    return;
  }
  let line = 0;
  const textInterval = setInterval(() => {
    if (line < bootMessages.length) {
      bootLoaderText.textContent += bootMessages[line] + "\n";
      line++;
    } else {
      clearInterval(textInterval);
    }
  }, 260);

  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += 4;
    bootLoaderProgress.style.width = Math.min(progress, 100) + "%";
    if (progress >= 100) {
      clearInterval(progressInterval);
      setTimeout(() => {
        bootLoader.classList.add("hidden");
        document.body.classList.remove("no-scroll");
      }, 250);
    }
  }, 45);
}
runBootLoader();

// ============================================
// Barra de progresso de leitura
// ============================================
const scrollProgress = document.getElementById("scrollProgress");
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = percent + "%";
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });

// ============================================
// Menu mobile
// ============================================
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ============================================
// Navegação activa / Observer
// ============================================
const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
const trackedSections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = navLinks.find((l) => l.getAttribute("href") === "#" + entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      }
    });
  },
  { rootMargin: "-45% 0px -45% 0px" }
);
trackedSections.forEach((section) => navObserver.observe(section));

// ============================================
// Tema claro/escuro
// ============================================
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
});

// ============================================
// Scroll reveal
// ============================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

// ============================================
// Contadores animados
// ============================================
const statNumbers = document.querySelectorAll(".stat-number");
function animateCount(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || "";
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const duration = prefersReducedMotion ? 0 : 1200;
  const start = performance.now();
  function tick(now) {
    const progress = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
    const value = target * progress;
    el.textContent = value.toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);
statNumbers.forEach((el) => statsObserver.observe(el));

// ============================================
// Terminal hero
// ============================================
const terminalBody = document.getElementById("terminalBody");
const bootLines = [
  { text: "$ npm create devclub@latest", type: "cmd" },
  { text: "✓ instalando fundamentos de lógica", type: "ok" },
  { text: "✓ montando projetos reais de portfólio", type: "ok" },
  { text: "✓ conectando você ao mercado", type: "ok" },
  { text: "> pronto. bora compilar seu futuro?", type: "plain" },
];
function renderLines(lines) {
  terminalBody.innerHTML = lines.map((line) => `<span class="${line.type}">${line.text}</span>`).join("\n");
}
function typeTerminal(lines, onDone) {
  let lineIndex = 0;
  let charIndex = 0;
  terminalBody.innerHTML = "";
  function typeNextChar() {
    if (lineIndex >= lines.length) {
      terminalBody.innerHTML += '\n<span class="cursor">&nbsp;</span>';
      if (onDone) onDone();
      return;
    }
    const currentLine = lines[lineIndex];
    const partial = currentLine.text.slice(0, charIndex + 1);
    const linesSoFar = lines.slice(0, lineIndex).map((line) => `<span class="${line.type}">${line.text}</span>`).join("\n");
    terminalBody.innerHTML = (linesSoFar ? linesSoFar + "\n" : "") + `<span class="${currentLine.type}">${partial}</span>`;
    charIndex++;
    if (charIndex >= currentLine.text.length) {
      lineIndex++;
      charIndex = 0;
      setTimeout(typeNextChar, 320);
    } else {
      setTimeout(typeNextChar, 22);
    }
  }
  typeNextChar();
}
if (prefersReducedMotion) {
  renderLines(bootLines);
} else {
  const terminalObserver = new IntersectionObserver(
    (entries, observer) => {
      if (entries[0].isIntersecting) {
        typeTerminal(bootLines);
        observer.disconnect();
      }
    },
    { threshold: 0.4 }
  );
  terminalObserver.observe(document.querySelector(".terminal"));
}

// ============================================
// Easter egg (Corrigido)
// ============================================
const dotEasterEgg = document.getElementById("dotEasterEgg");
let eggClicks = 0;
let eggTimer = null;
if (dotEasterEgg) {
  dotEasterEgg.addEventListener("click", () => {
    eggClicks++;
    clearTimeout(eggTimer);
    eggTimer = setTimeout(() => (eggClicks = 0), 1200);
    if (eggClicks === 3) {
      eggClicks = 0;
      const jokeLines = [
        { text: "$ sudo make me a sandwich", type: "cmd" },
        { text: "✓ permissão concedida! Sanduíche ninja a caminho. 🥪", type: "ok" }
      ];
      typeTerminal(jokeLines);
    }
  });
}

// ============================================
// SISTEMA DO CARROSSEL DE DEPOIMENTOS
// ============================================
const carouselTrack = document.getElementById("carouselTrack");
const carouselDotsContainer = document.getElementById("carouselDots");
const slides = document.querySelectorAll(".slide");

if (carouselTrack && slides.length > 0) {
  let currentActiveIndex = 0;
  let autoSlideTimer = null;

  // Criação dos mini-botões (dots) baseados na quantidade de slides existentes
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.classList.add("dot");
    if (index === 0) dot.classList.add("active");
    dot.setAttribute("aria-label", `Ir para o depoimento ${index + 1}`);
    
    dot.addEventListener("click", () => {
      goToSlide(index);
      resetAutoSlide(); // Reinicia o timer ao clicar manualmente
    });
    
    if (carouselDotsContainer) {
      carouselDotsContainer.appendChild(dot);
    }
  });

  const dots = document.querySelectorAll(".dot");

  function goToSlide(index) {
    currentActiveIndex = index;
    
    // Move o track lateralmente usando transformação CSS baseado no index atual
    carouselTrack.style.transform = `translateX(-${currentActiveIndex * 100}%)`;
    
    // Atualiza o estado visual ativo dos pontos indicadores (dots)
    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentActiveIndex);
    });
  }

  function startAutoSlide() {
    autoSlideTimer = setInterval(() => {
      currentActiveIndex = (currentActiveIndex + 1) % slides.length;
      goToSlide(currentActiveIndex);
    }, 5000); // Muda de slide a cada 5 segundos
  }

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  }

  startAutoSlide(); // Inicia o autoplay ao carregar a página
}