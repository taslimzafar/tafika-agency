import { services, notes, faq, processSteps } from "./data";
import { contact } from "./config";
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = $("canvas");
let current = 0;
let change = (i) => {
  canvas.style.background =
    "center/contain no-repeat url(" +
    [
      new URL("./flux.png", import.meta.url),
      new URL("./orbit.png", import.meta.url),
      new URL("./coil.png", import.meta.url),
    ][i] +
    ")";
};
import("./art")
  .then(({ mount }) => {
    change = mount(canvas, reduced);
    change(current);
  })
  .catch(() => change(current));
all(".bar button").forEach(
  (b, i) =>
    (b.onclick = () => {
      current = (current + (i ? 1 : 2)) % 3;
      change(current);
      $("#figure").textContent =
        "0" + (current + 1) + " / 03 — " + ["Flux", "Orbit", "Coil"][current];
    }),
);
$("#menu").onclick = () =>
  $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("nav").onclick = () => {
  if ($("nav").classList.contains("open")) $("#menu").click();
};
for (const [id, rows] of Object.entries({
  services,
  process: processSteps,
  insights: notes,
  faq,
})) {
  $("#" + id).insertAdjacentHTML(
    "beforeend",
    rows
      .map(
        ([name, desc], i) =>
          `<details><summary>${id === "process" ? "0" + (i + 1) + " / " : ""}${name}</summary><p>${desc}</p>${id === "services" ? '<button class="pill" data-start="' + i + '">Discuss this service ↗</button>' : ""}</details>`,
      )
      .join(""),
  );
}
all(".filters button").forEach(
  (button, i) =>
    (button.onclick = () => {
      all(".filters button").forEach((b) =>
        b.setAttribute("aria-pressed", b === button),
      );
      all("article").forEach((a, n) => (a.hidden = !!i && i !== n + 1));
    }),
);
const dialog = $("dialog"),
  form = $("form"),
  story = $("#story"),
  status = $("[role=status]");
$(".close").onclick = () => dialog.close();
form.service.innerHTML = ["Help me decide", ...services.map((s) => s[0])]
  .map((s) => "<option>" + s + "</option>")
  .join("");
const whatsapp = () =>
  "https://wa.me/" +
  contact.whatsapp +
  "?text=" +
  encodeURIComponent(
    "Hello TAFIKA, I’d like to discuss a project. " +
      form.service.value +
      " " +
      form.brief.value,
  );
for (const [label, url] of Object.entries({
  ...contact.socials,
  Email: contact.email && "mailto:" + contact.email,
  WhatsApp: contact.whatsapp && whatsapp(),
  "Book a meeting": contact.booking,
})) {
  if (url)
    $("#contact .row").insertAdjacentHTML(
      "beforeend",
      `<a class="pill" href="${url}">${label} ↗</a>`,
    );
}
if (contact.whatsapp)
  form.insertAdjacentHTML(
    "beforeend",
    '<button type="button" id="wa">Continue on WhatsApp ↗</button>',
  );
if ($("#wa"))
  $("#wa").onclick = () => window.open(whatsapp(), "_blank", "noopener");
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-start],[data-case]");
  if (!button) return;
  const { start, case: project } = button.dataset;
  status.textContent = "";
  form.hidden = start === undefined;
  story.hidden = !form.hidden;
  if (form.hidden) {
    $("#title").textContent = project === "0" ? "Fujitek Solar" : "Flux";
    story.innerHTML =
      (project === "0"
        ? '<p>Ongoing client project · Renewable energy</p><p>Fujitek Solar makes equipment for solar installations and electric vehicle charging. The illustration here is a studio interpretation of light hitting a panel.</p><a href="https://www.fujiteksolar.com/en" target="_blank" rel="noopener">Visit Fujitek Solar ↗</a>'
        : '<p>Studio experiment · Interactive identity</p><p>How can one shape feel different on every visit? We wrapped a ribbed metallic surface around a mathematical knot. Moving the pointer shifts the reflections. The arrows change the path of the knot while keeping the same material.</p><button id="preview">Try the sculpture ↑</button>') +
      '<button data-start="" data-ref="' +
      project +
      '">Start a related project ↗</button>';
    if ($("#preview"))
      $("#preview").onclick = () => {
        dialog.close();
        $(".stage").scrollIntoView({ block: "center" });
      };
  } else {
    $("#title").textContent = "Start a project";
    if (start) form.service.selectedIndex = Number(start) + 1;
    if (button.dataset.ref)
      form.brief.value =
        "Inspired by " +
        (button.dataset.ref === "0" ? "Fujitek Solar" : "Flux") +
        ". " +
        form.brief.value;
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1")
      status.textContent =
        "Local preview · Test submissions stay on this device.";
  }
  dialog.showModal();
  dialog.scrollTop = 0;
});
form.onsubmit = async (e) => {
  e.preventDefault();
  const submit = form.querySelector(".primary");
  submit.disabled = true;
  status.textContent = "Saving…";
  try {
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (!res.ok || !(await res.json()).saved) throw Error();
    form.hidden = true;
    form.reset();
    $("#title").textContent = "Inquiry saved";
    status.textContent = ["localhost", "127.0.0.1"].includes(location.hostname)
      ? "Saved locally for testing."
      : "Thank you. Your brief has been received.";
  } catch {
    status.textContent =
      "Could not save. Check your details and connection, then try again.";
  } finally {
    submit.disabled = false;
    status.scrollIntoView({ block: "nearest" });
  }
};
if (!reduced) {
  const observer = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.animate([{ opacity: 0, transform: "translateY(30px)" }, {}], {
          duration: 650,
        });
        observer.unobserve(e.target);
      }
    }),
  );
  all("section h2").forEach((el) => observer.observe(el));
  all(".primary").forEach((b) => {
    b.onpointermove = (e) => {
      if (e.pointerType === "mouse")
        b.style.translate = (e.offsetX - b.offsetWidth / 2) * 0.06 + "px 0";
    };
    b.onpointerleave = () => (b.style.translate = "");
  });
}
