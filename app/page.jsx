"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const menuButton = document.querySelector(".menu-button");
    const menu = document.querySelector(".nav-menu");
    const menuIcon = menuButton?.querySelector("i");
    const menuLinks = document.querySelectorAll(".nav-menu a");
    const backToTop = document.querySelector(".back-to-top");
    const quoteForm = document.querySelector("#quote-form");
    const formStatus = document.querySelector("#form-status");
    const phoneInput = document.querySelector("#phone");
    const sections = document.querySelectorAll("main section[id]");
    
    const WHATSAPP_NUMBER = "5542920024285";
    
    function closeMenu() {
        menu?.classList.remove("open");
        document.body.classList.remove("menu-open");
        menuButton?.setAttribute("aria-expanded", "false");
        menuButton?.setAttribute("aria-label", "Abrir menu");
        if (menuIcon) menuIcon.className = "fa-solid fa-bars";
    }
    
    menuButton?.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
    
        document.body.classList.toggle("menu-open", isOpen);
        menuButton?.setAttribute("aria-expanded", String(isOpen));
        menuButton?.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
        if (menuIcon) menuIcon.className = isOpen
            ? "fa-solid fa-xmark"
            : "fa-solid fa-bars";
    });
    
    menuLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });
    
    document.addEventListener("click", (event) => {
        const clickedOutside =
            menu.classList.contains("open") &&
            !menu.contains(event.target) &&
            !menuButton.contains(event.target);
    
        if (clickedOutside) {
            closeMenu();
        }
    });
    
    if (phoneInput && quoteForm && formStatus) {
    phoneInput.addEventListener("input", (event) => {
        let value = event.target.value.replace(/\D/g, "").slice(0, 11);
    
        if (value.length > 10) {
            value = value.replace(
                /^(\d{2})(\d{5})(\d{4})$/,
                "($1) $2-$3"
            );
        } else if (value.length > 6) {
            value = value.replace(
                /^(\d{2})(\d{4})(\d{0,4})$/,
                "($1) $2-$3"
            );
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d+)/, "($1) $2");
        } else if (value.length > 0) {
            value = value.replace(/^(\d{0,2})/, "($1");
        }
    
        event.target.value = value;
    });
    
    quoteForm.addEventListener("submit", (event) => {
        event.preventDefault();
    
        if (!quoteForm.checkValidity()) {
            formStatus.textContent = "Preencha os campos obrigatÃ³rios.";
            quoteForm.reportValidity();
            return;
        }
    
        const formData = new FormData(quoteForm);
        const name = formData.get("name").trim();
        const phone = formData.get("phone").trim();
        const email = formData.get("email").trim();
        const product = formData.get("product");
        const message = formData.get("message").trim();
    
        const whatsappMessage = [
            "OlÃ¡! Gostaria de solicitar um orÃ§amento.",
            "",
            `Nome: ${name}`,
            `Telefone: ${phone}`,
            email ? `E-mail: ${email}` : "",
            `Produto: ${product}`,
            message ? `Detalhes: ${message}` : ""
        ]
            .filter(Boolean)
            .join("\n");
    
        const whatsappUrl =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    
        formStatus.textContent = "Abrindo o WhatsApp com os dados do orÃ§amento...";
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
    
    }
    
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
    
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.12
        }
    );
    
    document.querySelectorAll(".reveal").forEach((element) => {
        revealObserver.observe(element);
    });
    
    function updatePageState() {
        const scrollPosition = window.scrollY;
    
        backToTop?.classList.toggle("visible", scrollPosition > 500);
    
        let currentSection = "inicio";
    
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 150;
    
            if (scrollPosition >= sectionTop) {
                currentSection = section.id;
            }
        });
    
        menuLinks.forEach((link) => {
            const target = link.getAttribute("href").replace("#", "");
            link.classList.toggle("active", target === currentSection);
        });
    }
    
    window.addEventListener("scroll", updatePageState, { passive: true });
    window.addEventListener("resize", () => {
        if (window.innerWidth > 820) {
            closeMenu();
        }
    });
    
    backToTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
    
    const year = document.querySelector("#year");
    if (year) year.textContent = new Date().getFullYear();
    
    updatePageState();

    return () => {
      window.removeEventListener("scroll", updatePageState);
    };
  }, []);

  return (
    <>
      <header>
              <div className="utility-bar">
                  <div className="container utility-grid">
                      <span><i className="fa-solid fa-shield-halved"></i> Qualidade em materiais</span>
                      <span><i className="fa-solid fa-truck"></i> Entrega própria</span>
                      <span><i className="fa-solid fa-headset"></i> Atendimento especializado</span>
                      <span><i className="fa-solid fa-location-dot"></i> Nossa loja</span>
                  </div>
              </div>
      
              <nav className="navbar" aria-label="Navegação principal">
                  <div className="container nav-content">
                      <img className="logo" src="/images/logo_medida_certa.png" alt="Aços Medida Certa" loading="lazy" width="100" />
      
                      <button className="menu-button" type="button" aria-label="Abrir menu" aria-expanded="false"
                          aria-controls="main-menu">
                          <i className="fa-solid fa-bars"></i>
                      </button>
      
                      <div className="nav-menu" id="main-menu">
                          <a className="active" href="#inicio">Início</a>
                          <a href="#categorias">Produtos</a>
                          <a href="#telhas">Telhas sob medida</a>
                          <a href="#sobre">Sobre nós</a>
                          <a href="#como-comprar">Entrega</a>
                          <a href="#localizacao">Localização</a>
                          <a href="#contato">Contato</a>
                      </div>
      
                      <a className="button button-primary nav-cta" href="https://web.whatsapp.com/send?phone=5542920024285"
                          target="_blank" rel="noopener noreferrer">
                          <i className="fa-brands fa-whatsapp"></i>
                          Fale com um vendedor
                      </a>
                  </div>
              </nav>
          </header>
      
          <main>
              <section className="hero" id="inicio">
                  <div className="hero-overlay"></div>
      
                  <div className="container hero-content">
                      <div className="hero-copy reveal">
                          <p className="eyebrow">Tudo para sua construção</p>
      
                          <h1>
                              Materiais para construir
                              <span>seus planos
                                  e cobrir seus sonhos
                              </span>
                          </h1>
      
                          <p className="hero-description">
                              Aços, materiais de construção e telhas sob medida com qualidade,
                              variedade e entrega própria para onde precisar.
                          </p>
      
                          <div className="hero-buttons">
                              <a className="button button-primary"
                                  href="https://web.whatsapp.com/send?phone=5542920024285&text=Olá! Gostaria de solicitar um orçamento."
                                  target="_blank" rel="noopener noreferrer">
                                  <i className="fa-brands fa-whatsapp"></i>
                                  Solicitar orçamento
                              </a>
      
                              <a className="button button-outline" href="#categorias">
                                  Conheça nossos produtos
                                  <i className="fa-solid fa-arrow-right"></i>
                              </a>
                          </div>
                      </div>
                  </div>
      
                  <div className="container benefits">
                      <article>
                          <i className="fa-solid fa-award"></i>
                          <div>
                              <strong>Qualidade</strong>
                              <span>e procedência</span>
                          </div>
                      </article>
      
                      <article>
                          <i className="fa-solid fa-truck-fast"></i>
                          <div>
                              <strong>Entrega própria</strong>
                              <span>para onde precisar</span>
                          </div>
                      </article>
      
                      <article>
                          <i className="fa-solid fa-headset"></i>
                          <div>
                              <strong>Atendimento</strong>
                              <span>especializado</span>
                          </div>
                      </article>
      
                      <article>
                          <i className="fa-solid fa-credit-card"></i>
                          <div>
                              <strong>Orçamento rápido</strong>
                              <span>e sem compromisso</span>
                          </div>
                      </article>
                  </div>
              </section>
      
              <section className="section categories" id="categorias">
                  <div className="container">
                      <div className="section-heading reveal">
                          <p className="eyebrow">Produtos</p>
                          <h2>Nossas <span>categorias</span></h2>
                          <p>Encontre tudo o que você precisa para sua obra em um só lugar.</p>
                      </div>
      
                      <div className="category-grid">
                          <article className="category-card reveal">
                              <img src="/images/15_02_32.png" alt="Barras e estruturas de aço"
                                  loading="lazy" />
                              <div>
                                  <h3>Aços</h3>
                                  <p>Vergalhões, colunas, treliças, malhas e muito mais.</p>
                                  <a href="#contato" aria-label="Solicitar orçamento de aços">
                                      Solicitar orçamento <i className="fa-solid fa-arrow-right"></i>
                                  </a>
                              </div>
                          </article>
      
                          <article className="category-card reveal">
                              <img src="/images/15_02_35.png" alt="Telhado metálico" loading="lazy" />
                              <div>
                                  <h3>Telhas e coberturas</h3>
                                  <p>Diversos modelos, acabamentos e fabricação própria.</p>
                                  <a href="#telhas">
                                      Conhecer modelos <i className="fa-solid fa-arrow-right"></i>
                                  </a>
                              </div>
                          </article>
      
                          <article className="category-card reveal">
                              <img src="/images/15_02_37.png" alt="Materiais em uma obra"
                                  loading="lazy" />
                              <div>
                                  <h3>Materiais de construção</h3>
                                  <p>Tijolos, cimento, argamassas e outros materiais.</p>
                                  <a href="#contato">
                                      Solicitar orçamento <i className="fa-solid fa-arrow-right"></i>
                                  </a>
                              </div>
                          </article>
      
                          <article className="category-card reveal">
                              <img src="/images/15_02_43.png" alt="Tubos e conexões hidráulicas"
                                  loading="lazy" />
                              <div>
                                  <h3>Hidráulica</h3>
                                  <p>Tubos, conexões, registros e acessórios.</p>
                                  <a href="#contato">
                                      Solicitar orçamento <i className="fa-solid fa-arrow-right"></i>
                                  </a>
                              </div>
                          </article>
      
                          <article className="category-card reveal">
                              <img src="/images/15_02_42.png" alt="Fios e instalações elétricas"
                                  loading="lazy" />
                              <div>
                                  <h3>Elétrica</h3>
                                  <p>Fios, cabos, disjuntores, tomadas e acessórios.</p>
                                  <a href="#contato">
                                      Solicitar orçamento <i className="fa-solid fa-arrow-right"></i>
                                  </a>
                              </div>
                          </article>
      
                          <article className="category-card reveal">
                              <img src="/images/15_02_41.png" alt="Ferramentas para construção"
                                  loading="lazy" />
                              <div>
                                  <h3>Ferramentas e fixação</h3>
                                  <p>Pregos, parafusos, ferramentas e equipamentos.</p>
                                  <a href="#contato">
                                      Solicitar orçamento <i className="fa-solid fa-arrow-right"></i>
                                  </a>
                              </div>
                          </article>
      
                          <article className="category-card reveal">
                              <img src="/images/15_02_40.png" alt="Eletrodomésticos em cozinha"
                                  loading="lazy" />
                              <div>
                                  <h3>Eletrodomésticos</h3>
                                  <p>Produtos essenciais para completar sua casa.</p>
                                  <a href="#contato">
                                      Consultar produtos <i className="fa-solid fa-arrow-right"></i>
                                  </a>
                              </div>
                          </article>
      
                          <article className="category-card reveal">
                              <img src="/images/15_02_38.png" alt="Tubos metálicos" loading="lazy" />
                              <div>
                                  <h3>Tubos e perfis</h3>
                                  <p>Perfis, tubos e estruturas metálicas.</p>
                                  <a href="#contato">
                                      Solicitar orçamento <i className="fa-solid fa-arrow-right"></i>
                                  </a>
                              </div>
                          </article>
                      </div>
                  </div>
              </section>
      
              <section className="roof-section" id="telhas">
                  <div className="container">
                      <div className="roof-banner reveal">
                          <div className="roof-content">
                              <p className="eyebrow">Fabricação própria</p>
                              <h2>Telhas sob medida</h2>
      
                              <p>
                                  Produzimos telhas de alta qualidade nas medidas necessárias para
                                  o seu projeto.
                              </p>
      
                              <ul>
                                  <li><i className="fa-solid fa-check"></i> Telha de aluzinco</li>
                                  <li><i className="fa-solid fa-check"></i> Aluzinco com isopor</li>
                                  <li><i className="fa-solid fa-check"></i> Aluzinco com isopor e manta</li>
                                  <li><i className="fa-solid fa-check"></i> Telha sanduíche</li>
                                  <li><i className="fa-solid fa-check"></i> Opções sob medida</li>
                              </ul>
      
                              <a className="button button-primary"
                                  href="https://web.whatsapp.com/send?phone=5542920024285&text=Olá! Gostaria de solicitar um orçamento de telhas."
                                  target="_blank" rel="noopener noreferrer">
                                  <i className="fa-brands fa-whatsapp"></i>
                                  Orçamento de telhas
                              </a>
                          </div>
      
                          <div className="roof-visual" aria-hidden="true">
                              <div className="roof-sheet sheet-one"></div>
                              <div className="roof-sheet sheet-two"></div>
                              <div className="roof-sheet sheet-three"></div>
                              <span>Sob medida para o seu projeto!</span>
                          </div>
                      </div>
                  </div>
              </section>
      
              <section className="steps-section" id="como-comprar">
                  <div className="container">
                      <div className="section-heading reveal">
                          <p className="eyebrow">Processo simples</p>
                          <h2>Como comprar?</h2>
                      </div>
      
                      <div className="steps-grid">
                          <article className="step reveal">
                              <span>1</span>
                              <i className="fa-solid fa-comments"></i>
                              <h3>Entre em contato</h3>
                              <p>Fale conosco pelo WhatsApp ou pelo formulário.</p>
                          </article>
      
                          <article className="step reveal">
                              <span>2</span>
                              <i className="fa-solid fa-file-lines"></i>
                              <h3>Solicite seu orçamento</h3>
                              <p>Informe os produtos, quantidades e medidas necessárias.</p>
                          </article>
      
                          <article className="step reveal">
                              <span>3</span>
                              <i className="fa-solid fa-circle-check"></i>
                              <h3>Receba a proposta</h3>
                              <p>Nossa equipe prepara uma proposta completa para você.</p>
                          </article>
      
                          <article className="step reveal">
                              <span>4</span>
                              <i className="fa-solid fa-truck-fast"></i>
                              <h3>Receba seu pedido</h3>
                              <p>Entregamos os materiais no local combinado.</p>
                          </article>
                      </div>
                  </div>
              </section>
      
              <section className="section about" id="sobre">
                  <div className="container about-grid">
                      <div className="about-image reveal">
                          <img src="/images/sobre.png" alt="Estrutura de aço em uma construção" loading="lazy" />
                          <strong>Construindo histórias juntos</strong>
                      </div>
      
                      <div className="about-content reveal">
                          <p className="eyebrow">Sobre a empresa</p>
                          <h2>Sobre a Aços Medida Certa</h2>
      
                          <p>A <strong>Aços Medida Certa</strong> faz parte do <strong>Grupo Medida Certa</strong>, um grupo
                              empresarial familiar consolidado,
                              com mais de <strong>20 anos de atuação no mercado</strong> e formado atualmente por seis
                              empresas.
      
                              Ao longo de sua trajetória, a Aços Medida Certa conquistou seu espaço e se tornou
                              <strong>referência na região</strong>, destacando-se pela qualidade de seus materiais,
                              excelência no
                              atendimento, agilidade na produção e compromisso com os prazos de entrega.
                          </p>
      
                          <p>Cada pedido é tratado com atenção e responsabilidade, buscando sempre oferecer aos nossos
                              clientes
                              segurança, confiança e a certeza de receber materiais produzidos dentro dos mais altos padrões
                              de
                              qualidade da nossa familia para sua. </p>
      
                          <p>Com uma equipe com <strong>extrema</strong> profissionalidade
                              com um alto treinamento, com nossos liderers e gerentes acompanha pessoalmente as
                              operações e os
                              pedidos na loja e no nosso centro de distribuiçao,
                              mantendo uma gestão próxima e comprometida com cada cliente.
                              Essa presença faz parte da
                              essência da Aços Medida Certa: <strong>um atendimento próximo, uma produção de qualidade e o
                                  compromisso de fazer sempre o melhor.</strong> </p>
      
                          <p>Com uma história construída sobre trabalho, dedicação e confiança, seguimos crescendo e
                              fortalecendo nossa parceria com clientes de toda a região. </p>
      
                          <div className="about-features">
                              <span><i className="fa-solid fa-users"></i> Atendimento personalizado</span>
                              <span><i className="fa-solid fa-location-dot"></i> Entrega ate 300km nosos caminhoes entregam</span>
                              <span><i className="fa-solid fa-boxes-stacked"></i> Mais de 5 mil iteins </span>
                          </div>
      
                          <a className="button button-secondary" href="#contato">
                              Fale com nossa equipe
                          </a>
                      </div>
                  </div>
              </section>
      
              
              <section className="localizacao" id="localizacao">
                  <div className="localizacao-container">
      
                      <div className="localizacao-header">
                          <span>ONDE ESTAMOS</span>
                          <h2>Visite nossas lojas</h2>
                          <p>
                              Venha conhecer nossa linha completa de produtos e falar
                              diretamente com nossa equipe.
                          </p>
                      </div>
      
                      <div className="localizacao-content">
      
                          
                          <div className="mapas-filiais">
      
                              
                              <div className="filial-mapa">
      
                                  <div className="filial-titulo">
                                      <i className="fa-solid fa-location-dot"></i>
                                      <div>
                                          <h3>Loja Centro</h3>
                                          <p>
                                              R. Frei Rogério, 135 - Centro<br />
                                              Porto União - SC, 89400-000
                                          </p>
                                      </div>
                                  </div>
      
                                  <iframe
                                      src="https://www.google.com/maps?q=R.%20Frei%20Rog%C3%A9rio%2C%20135%20-%20Centro%2C%20Porto%20Uni%C3%A3o%20-%20SC%2C%2089400-000&output=embed"
                                      loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen>
                                  </iframe>
                                  <div className="localizacao-botoes" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                      <a href="https://www.google.com/maps/search/?api=1&query=R.%20Frei%20Rog%C3%A9rio%2C%20135%20Centro%20Porto%20Uni%C3%A3o%20SC"
                                          target="_blank" className="btn-rota"><i className="fa-solid fa-location-dot"></i> Como
                                          chegar</a>
                                  </div>
                              </div>
      
      
                              
                              <div className="filial-mapa">
      
                                  <div className="filial-titulo">
                                      <i className="fa-solid fa-location-dot"></i>
                                      <div>
                                          <h3>Loja Santa Rosa</h3>
                                          <p>
                                              R. Expedicionário Edmundo Arrabar, 4878 - Santa Rosa<br />
                                              Porto União - SC, 89400-000
                                          </p>
                                      </div>
                                  </div>
      
                                  <iframe
                                      src="https://www.google.com/maps?q=R.%20Expedicion%C3%A1rio%20Edmundo%20Arrabar%2C%204878%20-%20Santa%20Rosa%2C%20Porto%20Uni%C3%A3o%20-%20SC%2C%2089400-000&output=embed"
                                      loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen>
                                  </iframe>
                                  <div className="localizacao-botoes" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                      <a href="https://www.google.com/maps/search/?api=1&query=R.%20Expedicion%C3%A1rio%20Edmundo%20Arrabar%2C%204878%20Santa%20Rosa%20Porto%20Uni%C3%A3o%20SC"
                                          target="_blank" className="btn-rota"><i className="fa-solid fa-location-dot"></i> Como
                                          chegar</a>
                                  </div>
      
                              </div>
      
                          </div>
      
                          
                          <div className="localizacao-info">
                              <div className="localizacao-icon">
                                  <i className="fa-solid fa-location-dot"></i>
                              </div>
      
                              <h3>Aços Medida Certa</h3>
                              <p className="endereco">
                                  R. Expedicionário Edmundo Arrabar, 4878<br />
                                  Santa Rosa - Porto União/SC<br />
                                  CEP 89400-000
                              </p>
                              <div className="localizacao-detalhe">
                                  <i className="fa-solid fa-truck-fast"></i>
                                  <div>
                                      <strong>Entrega própria</strong>
                                      <p>Levamos seus materiais até onde precisar.</p>
                                  </div>
                              </div>
      
                              <div className="localizacao-detalhe">
                                  <i className="fa-solid fa-headset"></i>
                                  <div>
                                      <strong>Fale com um vendedor</strong>
                                      <p>Solicite seu orçamento diretamente pelo WhatsApp.</p>
                                  </div>
                              </div>
      
                              <div className="localizacao-botoes">
                                  <a className="button button-primary"
                                      href="https://web.whatsapp.com/send?phone=5542920024285&text=Olá! Gostaria de solicitar um orçamento de telhas."
                                      target="_blank" rel="noopener noreferrer">
                                      <i className="fa-brands fa-whatsapp"></i>whatsapp</a>
                              </div>
      
                          </div>
                      </div>
                  </div>
              </section>
      
              <section className="contact-section" id="contato">
                  <div className="container">
                      <div className="contact-heading reveal">
                          <p className="eyebrow">Fale com nossa equipe</p>
                          <h2>Nossos vendedores</h2>
                          <p>Escolha um vendedor e fale diretamente pelo WhatsApp.</p>
                      </div>
      
                      <div className="seller-grid reveal">
                          <a className="seller-card seller-card-main"
                              href="https://wa.me/5542920024285?text=Olá%20Lucas!%20Gostaria%20de%20solicitar%20um%20orçamento."
                              target="_blank" rel="noopener noreferrer">
                              <span className="seller-badge">Nossa equipe de vendas</span>
                              <div className="seller-icon"><i className="fa-brands fa-whatsapp"></i></div>
                              <div>
                                  <h3>Lucas</h3>
                                  <p>+55 42 92002-4285</p>
                              </div>
                              <i className="fa-solid fa-arrow-right seller-arrow"></i>
                          </a>
                          <a className="seller-card" href="https://wa.me/554235236874" target="_blank" rel="noopener noreferrer">
                              <div className="seller-icon"><i className="fa-brands fa-whatsapp"></i></div>
                              <div>
                                  <h3>Lidiane</h3>
                                  <p>(42) 3523-6874</p>
                              </div><i className="fa-solid fa-arrow-right seller-arrow"></i>
                          </a>
                          <a className="seller-card" href="https://wa.me/554298154655" target="_blank" rel="noopener noreferrer">
                              <div className="seller-icon"><i className="fa-brands fa-whatsapp"></i></div>
                              <div>
                                  <h3>Luana</h3>
                                  <p>(42) 9815-4655</p>
                              </div><i className="fa-solid fa-arrow-right seller-arrow"></i>
                          </a>
                          <a className="seller-card" href="https://wa.me/554290025083" target="_blank" rel="noopener noreferrer">
                              <div className="seller-icon"><i className="fa-brands fa-whatsapp"></i></div>
                              <div>
                                  <h3>Leticia Bonfleur</h3>
                                  <p>(42) 9002-5083</p>
                              </div><i className="fa-solid fa-arrow-right seller-arrow"></i>
                          </a>
                          <a className="seller-card" href="https://wa.me/554288661181" target="_blank" rel="noopener noreferrer">
                              <div className="seller-icon"><i className="fa-brands fa-whatsapp"></i></div>
                              <div>
                                  <h3>Vanessa</h3>
                                  <p>(42) 8866-1181</p>
                              </div><i className="fa-solid fa-arrow-right seller-arrow"></i>
                          </a>
                          <a className="seller-card" href="https://wa.me/554288662217" target="_blank" rel="noopener noreferrer">
                              <div className="seller-icon"><i className="fa-brands fa-whatsapp"></i></div>
                              <div>
                                  <h3>Leticia Zmiewski</h3>
                                  <p>(42) 8866-2217</p>
                              </div><i className="fa-solid fa-arrow-right seller-arrow"></i>
                          </a>
                          <a className="seller-card" href="https://wa.me/554288661836" target="_blank" rel="noopener noreferrer">
                              <div className="seller-icon"><i className="fa-brands fa-whatsapp"></i></div>
                              <div>
                                  <h3>Gabrielle</h3>
                                  <p>(42) 8866-1836</p>
                              </div><i className="fa-solid fa-arrow-right seller-arrow"></i>
                          </a>
                      </div>
                  </div>
              </section>
          </main>
      
          <footer>
              <div className="container footer-grid">
                  <div>
                      <img src="/images/logo_medida_certa.png" alt="" loading="lazy" width="190" />
      
                      <p>Qualidade em materiais para o seu projeto.</p>
                  </div>
      
                  <div>
                      <h3>Links rápidos</h3>
                      <a href="#inicio">Início</a>
                      <a href="#categorias">Produtos</a>
                      <a href="#telhas">Telhas sob medida</a>
                      <a href="#sobre">Sobre nós</a>
                      <a href="#contato">Contato</a>
                  </div>
      
                  <div>
                      <h3>Atendimento</h3>
                      <a href="tel:+5542920024285">(42) 92002-4285</a>
                      <a href="mailto:contato@acosmedidacerta.com.br">
                          contato@acosmedidacerta.com.br
                      </a>
                      <p>Segunda a sexta, das 8h às 18h.</p>
                  </div>
      
                  <div>
                      <h3>Redes sociais</h3>
      
                      <div className="social-links">
                          <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
                          <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
                          <a href="#" aria-label="YouTube"><i className="fa-brands fa-youtube"></i></a>
                      </div>
                  </div>
              </div>
      
              <div className="container copyright">
                  <span>© <span id="year"></span> Aços Medida Certa. Todos os direitos reservados.</span>
                  <span>Política de Privacidade | Termos de Uso</span>
              </div>
          </footer>
      
          <a className="floating-whatsapp" href="https://web.whatsapp.com/send?phone=5542920024285" target="_blank"
              rel="noopener noreferrer" aria-label="Falar no WhatsApp">
              <i className="fa-brands fa-whatsapp"></i>
          </a>
      
          <button className="back-to-top" type="button" aria-label="Voltar ao topo">
              <i className="fa-solid fa-chevron-up"></i>
          </button>
    </>
  );
}
