// Phone menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("site-nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }),
  );
}

// Forms: waitlist, artist application and contact are sent through EmailJS.
const EMAILJS = {
  service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  user_id: import.meta.env.VITE_EMAILJS_USER_ID,
};

function fieldsOf(form) {
  const out = {};
  form.querySelectorAll("label").forEach((label) => {
    const control = label.querySelector("input, select, textarea");
    if (!control) return;
    if (control.type === "radio") {
      if (control.checked) out.role = label.textContent.trim();
      return;
    }
    const name = label.firstChild ? label.firstChild.textContent.trim() : "";
    out[name] = control.value.trim();
  });
  return out;
}

function showMessage(form, text, ok) {
  let msg = form.querySelector(".form-msg");
  if (!msg) {
    msg = document.createElement("p");
    msg.className = "form-msg";
    msg.setAttribute("role", "status");
    form.appendChild(msg);
  }
  msg.textContent = text;
  msg.className = "form-msg " + (ok ? "ok" : "err");
}

document.querySelectorAll("form[data-form]").forEach((form) => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const kind = form.dataset.form;
    const f = fieldsOf(form);
    const email = f["Email address"] || f["Email"] || "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMessage(form, "Please enter a valid email address.", false);
      return;
    }
    const role = f["I'm a"] || f.role || "";
    const details = Object.entries(f)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    // The names below match the existing EmailJS template of the old site.
    const params = {
      fullName: f["Name"] || "",
      email,
      fundingReason: `${kind}${role ? " — " + role : ""}`,
      instagram: f["Artist name"] || "",
      spotify: f["Links to your music"] || "",
      youtube: "",
      twitter: "",
      projectDescription:
        f["What do you want to fund?"] || f["Message"] || details,
    };
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    try {
      if (!EMAILJS.service_id) throw new Error("EmailJS is not configured");
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...EMAILJS, template_params: params }),
      });
      if (!res.ok) throw new Error(await res.text());
      form.reset();
      showMessage(
        form,
        kind === "Waitlist"
          ? "Thank you! You're on the list. We'll let you know when campaigns open."
          : "Thank you! Your message has been sent. We'll get back to you soon.",
        true,
      );
    } catch (err) {
      console.error(err);
      showMessage(
        form,
        "Sorry, something went wrong. Please try again later.",
        false,
      );
    } finally {
      if (button) button.disabled = false;
    }
  });
});
