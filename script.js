const API_CONFIG = {
  baseURL: "http://localhost:5000/api",
  endpoints: {
    products: "/products",
    contact: "/contact",
    addToCart: "/add_to_cart",
  },
}

const videos = [
  "https://v1.pinimg.com/videos/iht/expMp4/82/63/08/826308b892890784c6b222310b1172aa_720w.mp4",
  "https://v1.pinimg.com/videos/iht/expMp4/48/f2/22/48f2220ba425f13774065f717e6d6529_720w.mp4",
  "https://v1.pinimg.com/videos/iht/expMp4/80/72/b0/8072b086e84ee93a67422bc0d29d3489_720w.mp4"
]
let currentVideoIndex = 0

function changeVideo() {
  const video = document.querySelector(".header-video");
  const transitions = [
    { name: 'slide-up', keyframes: [{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }] },
    { name: 'slide-left', keyframes: [{ transform: 'translateX(-100%)' }, { transform: 'translateX(0)' }] },
    { name: 'slide-down', keyframes: [{ transform: 'translateY(-100%)' }, { transform: 'translateY(0)' }] },
  ];
  currentVideoIndex = (currentVideoIndex + 1) % videos.length;
  const source = video.querySelector("source");
  source.src = videos[currentVideoIndex];
  // Escolhe a transição baseada no índice
  const transition = transitions[currentVideoIndex % transitions.length];
  video.style.transition = 'none';
  video.style.transform = transition.keyframes[0].transform;
  // Espera o vídeo carregar antes de dar play e animar
  video.addEventListener('loadeddata', () => {
    video.play();
    setTimeout(() => {
      video.style.transition = 'transform 1s cubic-bezier(.4,2,.6,1)';
      video.style.transform = transition.keyframes[1].transform;
    }, 50);
  }, { once: true });
  video.load();
}

function showNotification(message) {
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.position = "fixed";
  notification.style.top = "20px";
  notification.style.right = "20px";
  notification.style.background = "linear-gradient(135deg, #00ff41, #ffff00)";
  notification.style.color = "#000";
  notification.style.padding = "1rem";
  notification.style.borderRadius = "8px";
  notification.style.zIndex = "10000";
  notification.style.fontWeight = "600";
  notification.style.boxShadow = "0 0 20px rgba(0, 255, 65, 0.5)";
  document.body.appendChild(notification);
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

function loadProducts() {
  const products = [
    {
      id: 1,
      name: "Laptop Futurista",
      description: "Performance de ponta para profissionais.",
      image: "/futuristic-laptop.png",
      price: "R$ 3.999,00",
    },
    {
      id: 2,
      name: "Smartwatch Connect",
      description: "Monitore sua saúde com estilo.",
      image: "/modern-smartwatch.png",
      price: "R$ 899,00",
    },
    {
      id: 3,
      name: "Jaqueta Urban",
      description: "Estilo e conforto para a cidade.",
      image: "/urban-jacket.png",
      price: "R$ 299,00",
    },
  ]

  renderProducts(products)
}

function renderProducts(products) {
  const grid = document.getElementById("product-grid")
  grid.innerHTML = products
    .map(
      (product) => `
        <div class="product-card">
            <div class="product-media">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">${product.price}</div>
                <button class="buy-button">Comprar Agora</button>
            </div>
        </div>
    `,
    )
    .join("")
}

function scrollToProducts() {
  document.getElementById("produtos").scrollIntoView({
    behavior: "smooth",
  })
}

function initCursor() {
  document.addEventListener("mousemove", (e) => {
    document.documentElement.style.setProperty("--mouse-x", e.clientX + "px")
    document.documentElement.style.setProperty("--mouse-y", e.clientY + "px")
  })
}

function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger-menu")
  const nav = document.querySelector(".main-nav")
  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      // Força display flex ao ativar
      if (!nav.classList.contains("active")) {
        nav.classList.add("active")
        nav.style.display = "flex"
      } else {
        nav.classList.remove("active")
        nav.style.display = "none"
      }
      hamburger.classList.toggle("active")
    })
    // Fecha o menu ao clicar em um link
    nav.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active")
        nav.style.display = "none"
        hamburger.classList.remove("active")
      })
    })
  }
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
      }
    })
  })
}

document.addEventListener("DOMContentLoaded", () => {
  console.log("🚀 FLUX Website Carregado")

  loadProducts()
  initCursor()
  initMobileMenu()
  initSmoothScroll()

  // Troca automática dos vídeos a cada 10 segundos
  setInterval(changeVideo, 10000)

  // Event listeners
  document.getElementById("change-video-btn").addEventListener("click", changeVideo)
})
