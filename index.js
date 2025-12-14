document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("plantes-medicinales");
  const btn = document.getElementById("toggle-article");
  const content = document.getElementById("article-content");
  const slotTop = document.getElementById("article-btn-slot-top");
  const slotBottom = document.getElementById("article-btn-slot-bottom");

  if (section && btn && content && slotTop && slotBottom) {
    let open = false;

    const closeOnOutside = (e) => {
      if (!section.contains(e.target)) closeArticle();
    };

    const onEsc = (e) => {
      if (e.key === "Escape") closeArticle();
    };

    function openArticle() {
      content.classList.add("is-visible");
      slotBottom.appendChild(btn);
      btn.textContent = "Afficher moins";
      btn.setAttribute("aria-expanded", "true");
      document.addEventListener("click", closeOnOutside, true);
      document.addEventListener("keydown", onEsc, true);
      open = true;
    }

    function closeArticle() {
      content.classList.remove("is-visible");
      slotTop.appendChild(btn);
      btn.textContent = "Afficher plus";
      btn.setAttribute("aria-expanded", "false");
      document.removeEventListener("click", closeOnOutside, true);
      document.removeEventListener("keydown", onEsc, true);
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      open = false;
    }

    btn.addEventListener("click", () => {
      if (open) closeArticle();
      else openArticle();
    });
  }

    if (window.matchMedia("(min-width: 641px)").matches) {
    const grid = document.querySelector(".cards-grid");
    let active = null;

    const closeOnOutsideClick = (e) => {
  if (!active) return;  
  if (active.contains(e.target)) return;  
  if (e.target.matches(".card-close")) return;

  closeCard();
};

    const removeOverlay = () => {
      const ov = document.querySelector(".page-overlay");
      if (ov) ov.remove();
    };

    const closeCard = () => {
      if (!active) return;
      active.classList.remove("is-active");
      active = null;
      removeOverlay();

      document.removeEventListener("click", closeOnOutsideClick, true);
    };

    const addOverlay = () => {
      if (document.querySelector(".page-overlay")) return;
      const ov = document.createElement("div");
      ov.className = "page-overlay";
      ov.addEventListener("click", closeCard);
      document.querySelector(".recettes-main")?.appendChild(ov);
    };

    const openCard = (card) => {
      if (active === card) return;
      closeCard();
      active = card;
      card.classList.add("is-active");
      addOverlay();

       document.addEventListener("click", closeOnOutsideClick, true);
    };

    grid?.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;
      if (card.classList.contains("is-active")) return;
      openCard(card);
    });

    document.addEventListener("click", (e) => {
      if (e.target.matches(".card-close")) {
        e.stopPropagation();
        closeCard();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCard();
    });
  }

  document.querySelectorAll(".card").forEach((card) => {
    let foot = card.querySelector(".card-foot");
    if (!foot) {
      foot = document.createElement("footer");
      foot.className = "card-foot";
      card.appendChild(foot);
    }

    if (foot.querySelector(".copy-btn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copier";
    btn.setAttribute("aria-label", "Copier la recette");
    foot.appendChild(btn);

    btn.addEventListener("click", async (ev) => {
      ev.stopPropagation();

      const title = card.querySelector(".card-title")?.innerText?.trim() ?? "";
      const bodyEl = card.querySelector(".card-body");
      const tag = card.querySelector(".btn.btn-tag")?.innerText?.trim() ?? "";

      const plain = `${title}\n\n${bodyEl?.innerText?.trim() ?? ""}${tag ? `\n\nÉtiquette: ${tag}` : ""}`.trim();
      const html = `<article><h3>${title}</h3>${bodyEl?.innerHTML ?? ""}${tag ? `<p><strong>Étiquette:</strong> ${tag}</p>` : ""}</article>`;

      try {
        if (navigator.clipboard && window.ClipboardItem) {
          await navigator.clipboard.write([
            new ClipboardItem({
              "text/plain": new Blob([plain], { type: "text/plain" }),
              "text/html": new Blob([html], { type: "text/html" }),
            }),
          ]);
        } else {
          await navigator.clipboard.writeText(plain);
        }

        btn.classList.add("copied");
        btn.textContent = "Copié !";
        setTimeout(() => {
          btn.classList.remove("copied");
          btn.textContent = "Copier";
        }, 1200);
      } catch (err) {
        
        console.error(err);
        alert("Impossible de copier :(");
      }
    });
  });

  document.querySelectorAll(".card").forEach((c) => c.classList.add("is-collapsed"));
});
