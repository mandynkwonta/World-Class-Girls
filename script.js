document.addEventListener("DOMContentLoaded", () => {
  const details = {
    growth: {
      title: "Personal Growth & Excellence",
      desc: "Rooted in WCG's Core Values of Growth and Excellence:",
      items: [
        "Continuous learning and intentional self-development for girls ages 12–25",
        "Webinars, workshops, discussions, and essay/creative competitions",
        "Equipping every girl with clarity, purpose, and practical life skills"
      ]
    },
    leadership: {
      title: "Leadership & Integrity",
      desc: "Rooted in WCG's Core Values of Leadership and Integrity:",
      items: [
        "Choosing honesty, accountability, and doing the right thing even when no one is watching",
        "Hands-on leadership pathways through Executive Team, Youth Board, and State & School Ambassador roles",
        "Representing World Class Girls responsibly both online and offline"
      ]
    },
    community: {
      title: "Safe Community & Belonging",
      desc: "Rooted in WCG's Core Value of Community and Code of Conduct:",
      items: [
        "A safe, supportive, and non-toxic environment where every girl feels seen, valued, and welcomed",
        "Treating every member with dignity, fairness, kindness, and respect regardless of background",
        "Open platforms for anonymous storytelling, discussions, and peer encouragement"
      ]
    },
    service: {
      title: "Global Opportunities & Service",
      desc: "Rooted in WCG's Core Value of Service and Constitutional Objectives:",
      items: [
        "Curating local, national, and global opportunities for academic, personal, and professional growth",
        "Partnering with individuals, institutions, and organizations to expand resources for members",
        "Using our knowledge, skills, and opportunities to serve and uplift our communities"
      ]
    }
  };

  const modal = document.getElementById("pillar-modal");
  const titleEl = document.getElementById("modal-title");
  const descEl = document.getElementById("modal-desc");
  const listEl = document.getElementById("modal-list");
  const closeBtn = document.getElementById("modal-close");

  document.querySelectorAll(".pillar-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = details[btn.getAttribute("data-pillar")];
      if (!item) return;
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
      listEl.innerHTML = item.items.map((pt) => `<li>${pt}</li>`).join("");
      modal.style.display = "flex";
    });
  });

  closeBtn.addEventListener("click", () => (modal.style.display = "none"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector("header nav, .site-nav");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", isOpen);
      toggleBtn.innerHTML = isOpen ? "&times;" : "&#9776;";
    });
  }
});