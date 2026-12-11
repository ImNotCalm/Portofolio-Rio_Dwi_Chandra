/* ============================================================
   CAROUSEL CONTENT: to add a picture, copy one line like
     { src: "images/my-photo.jpg", caption: "My caption", link: "https://example.com" },
   and paste it inside the matching list. "link" is optional ("" hides it).
   The Next Image button appears automatically when a list has 2+ items.
   ============================================================ */
const ph = (t, c) => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="${c}"/><text x="400" y="310" font-family="Arial" font-size="34" fill="#fff" text-anchor="middle">${t}</text></svg>`);

aslab = "assets/Assistant/"
magang = "assets/Barelang/"
hapkido = "assets/Hapkido/"
kmbd = "assets/KMBD/"
proy = "assets/Proyek/"

const CAROUSELS = {
  vision: [
    { src: magang + "unnamed.webp", caption: "PT. Vision Cemerlang Office", link: ""},
    { src: magang + "20221212_144325.jpg", caption: "Weekly Checks of the Channel's RF Frequency (db)", link: "" }
  ],
  lab: [
    { src: aslab + "Kelas Computer Vision.jpg", caption: "Class of Computer Vision Lab", link: "" },
    { src: aslab + "Best Part-Time 1.jpg", caption: "Best Performing Part-Time Assistant Even Semester 2024/2025", link: "https://www.instagram.com/p/DNXydeMy0I7/" },
    { src: aslab + "Sertifikat Best Part-Time 2.jpg", caption: "Best Performing Part-Time Assistant Even Semester 2025/2026 Certificate", link: "https://www.instagram.com/p/DcAmuCgB8e4/" },
  ],
  kmbd: [
    { src: kmbd + "DV Teach.JPG", caption: "Event & Equipment Staff DV Teach 2025", link: "https://student-activity.binus.ac.id/kmbd/2026/01/dv-teach-alam-sutera-2025/" },
    { src: kmbd + "Green Hope 1 2025.jpg", caption: "PIC of Green Hope 1 2025", link: "https://student-activity.binus.ac.id/kmbd/2025/08/green-hope-1-2025/" },
    { src: kmbd + "Malam Keakraban.JPG", caption: "Volunteer Malam Keakraban 2025", link: "https://student-activity.binus.ac.id/kmbd/2025/04/malam-keakraban-2025/" },
    { src: kmbd + "Asadha Puja.jpg", caption: "Event Staff Asadha Puja 2025", link: "https://student.binus.ac.id/bekasi/2025/09/09/asadha-puja-2569-b-e-2025-kmbd-binus-bekasi/" },
    { src: kmbd + "Kathina Puja.jpg", caption: "Volunteer Kathina Puja 2025", link: "https://student-activity.binus.ac.id/kmbd/2026/02/perayaan-kathina-2569-b-e-2025/" },
  ],
  hapkido: [
    { src: hapkido + "LDK CP.jpg", caption: "PIC of Latihan Dasar Kepemimpinan Calon Pengurus 2026", link: "https://student-activity.binus.ac.id/hapkido/2026/06/latihan-dasar-kepemimpinan-calon-pengurus-ldk-cp-hapkido-2026-2027/" },
    { src: hapkido + "Internal.jpg", caption: "Internal Activist", link: "https://www.instagram.com/p/DNr2F59ZGMU/" },
    { src: hapkido + "PKM.jpg", caption: "Secretary for Pengabdian Kepada Masyarakat 2025", link: " https://student-activity.binus.ac.id/hapkido/2025/11/pengapdian-kepada-masyarakat-pkm-hapkido-binus-2025-2026/" },
    { src: hapkido + "LDK A.jpeg", caption: "Secretary for Latihan Dasar Kepemimpinan Aktivis 2026", link: "https://student-activity.binus.ac.id/hapkido/2025/12/latihan-dasar-kepemimpinan-calon-aktivis-ldk-a-hapkido-2026-2027/" },
    { src: hapkido + "Tim Humas.jpg", caption: "Coordinator of Publication and External Division", link: "https://www.instagram.com/p/DdnlqLbD-VK/" },
  ],
  retail: [
    { src: proy + "1.jpg", caption: "6-Table Schema", link: "" },
  ],
  equihire: [
    { src: proy + "2.jpg", caption: "EquiHire Home Page for Job Seekers", link: "https://github.com/ImNotCalm/SoftwareEngineeringGroup10" },
  ],
  pipeline: [
    { src: proy + "3.jpg", caption: "Steps for Transforming Data", link: "" },
  ],
  attrition: [
    { src: proy + "4.jpg", caption: "Employee Attrition Dashboard", link: "https://public.tableau.com/app/profile/yuan.fellix/viz/HrDashboard_DavisKel4rework_size/MainDashboard" },
  ],
  hr: [
    { src: proy + "5.jpg", caption: "Evaluation of the Classification Model", link: "" },
  ],
};

/* ---------- carousel engine (no need to edit) ---------- */
/* ---------- carousel engine (no need to edit) ---------- */
document.querySelectorAll(".carousel").forEach(el => {
  const slides = CAROUSELS[el.dataset.set] || [];
  let i = 0;
  el.innerHTML = `<img alt=""><div class="cap"><div class="caps"></div>` +
    `<button class="next" type="button">Next Image <svg viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></svg></button></div>`;
  const img = el.querySelector("img"), caps = el.querySelector(".caps"), btn = el.querySelector(".next");

  // every slide's caption sits in the same grid cell, so the cell is always as tall as the longest one
  slides.forEach(s => {
    const box = document.createElement("div");
    const p = document.createElement("p");
    p.textContent = s.caption;
    box.append(p);
    const link = (s.link || "").trim();
    if (link) {
      const a = document.createElement("a");
      a.href = link; a.textContent = link; a.target = "_blank"; a.rel = "noopener";
      box.append(a);
    }
    caps.append(box);
  });

  const show = () => {
    img.src = slides[i].src; img.alt = slides[i].caption;
    [...caps.children].forEach((box, k) => {
      box.classList.toggle("on", k === i);
      box.setAttribute("aria-hidden", String(k !== i));
    });
  };
  btn.hidden = slides.length < 2;
  btn.addEventListener("click", () => { i = (i + 1) % slides.length; show(); });
  if (slides.length) show();
});

/* ---------- endless scrolling divider text ---------- */
document.querySelectorAll(".band").forEach(b => {
  const unit = `${b.dataset.text} \u2022 `;
  const count = Math.ceil(Math.max(screen.width, innerWidth) / 70) + 4;
  const half = unit.repeat(count);
  b.innerHTML = `<div class="track" aria-hidden="true"><span>${half}</span><span>${half}</span></div>`;
});
