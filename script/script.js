 console.log('teste')
 
 const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  let index = 0;

  function showSlide(i) {
    slides.forEach((slide, n) => {
      slide.classList.toggle("active", n === i);
      dots[n].classList.toggle("active", n === i);
    });
  }

  function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  setInterval(nextSlide, 3000);

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      index = i;
      showSlide(index);
    });
  });

  // voltar ao inicio

  const btnTopo = document.getElementById("btn-topo");

  if (typeof window != 'undefined') {
      window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btnTopo.style.display = "block";
    } else {
      btnTopo.style.display = "none";
    }
  });
  if(btnTopo){
      btnTopo.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
  }


  }


  // todos os produtos 

   const verMaisBtn = document.getElementById("verMaisBtn");
  const produtosExtras = document.getElementById("produtosExtras");

  if(verMaisBtn){
      verMaisBtn.addEventListener("click", () => {
    produtosExtras.classList.toggle("hidden");

    // muda o texto do botão
    if (produtosExtras.classList.contains("hidden")) {
      verMaisBtn.textContent = "VEJA TODOS OS PRODUTOS";
    } else {
      verMaisBtn.textContent = "VER MENOS";
      // rola suavemente até os novos produtos
      produtosExtras.scrollIntoView({ behavior: "smooth" });
    }
  });
  }

  // menu hamburguer 

  const mobileHamburger = document.getElementById('mobile-hamburger');
  const mobileNavLinks = document.getElementById('mobile-nav-links');

  mobileHamburger.addEventListener('click', () => {
    mobileNavLinks.classList.toggle('active');
  });
  
