(function () {
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var form = document.getElementById("onboard-form");
  if (!form) return;

  var KEY = "elevate-revenue-onboard-draft";
  var AJAX = "https://formsubmit.co/ajax/info@elevatepractices.com";
  var POST = "https://formsubmit.co/info@elevatepractices.com";
  var step = 1;
  var panels = form.querySelectorAll(".panel");
  var tabs = document.querySelectorAll(".progress button");
  var success = document.getElementById("success");
  var submitBtn = form.querySelector('[type="submit"]');

  function read() {
    return {
      practiceName: val("practiceName"),
      city: val("city"),
      state: val("state"),
      providers: val("providers"),
      contactName: val("contactName"),
      email: val("email"),
      phone: val("phone"),
      need: checkedNeeds(),
      heard: val("heard"),
      repName: val("repName"),
      pms: val("pms"),
      workstation: val("workstation"),
      itName: val("itName"),
      itPhone: val("itPhone")
    };
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function checkedNeeds() {
    return Array.prototype.map.call(
      form.querySelectorAll('input[name="need"]:checked'),
      function (n) { return n.value; }
    );
  }

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(read())); } catch (e) {}
  }

  function restore() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      ["practiceName","city","state","providers","contactName","email","phone","heard","repName","pms","workstation","itName","itPhone"].forEach(function (k) {
        var el = document.getElementById(k);
        if (el && d[k] != null) el.value = d[k];
      });
      if (Array.isArray(d.need)) {
        form.querySelectorAll('input[name="need"]').forEach(function (n) {
          n.checked = d.need.indexOf(n.value) !== -1;
        });
      }
    } catch (e) {}
  }

  function showStep(n) {
    step = n;
    panels.forEach(function (p) {
      p.classList.toggle("active", Number(p.getAttribute("data-step")) === n);
    });
    tabs.forEach(function (t) {
      var g = Number(t.getAttribute("data-goto"));
      if (g === n) t.setAttribute("aria-current", "step");
      else t.removeAttribute("aria-current");
    });
    if (n === 4) renderSummary();
    var live = form.querySelector('.panel[data-step="' + n + '"] h3');
    if (live) live.focus({ preventScroll: false });
  }

  function showError(n, msg) {
    var el = form.querySelector('[data-error="' + n + '"]');
    if (!el) return;
    if (!msg) { el.hidden = true; el.textContent = ""; return; }
    el.hidden = false;
    el.textContent = msg;
  }

  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function validate(n) {
    showError(n, "");
    var d = read();
    if (n === 1) {
      if (!d.practiceName || !d.city || !d.state || !d.providers || !d.contactName || !d.email || !d.phone) {
        showError(1, "Please fill every required field on this step.");
        return false;
      }
      if (Number(d.providers) < 1) {
        showError(1, "Enter at least one provider.");
        return false;
      }
      if (!validEmail(d.email)) {
        showError(1, "Enter a valid email address.");
        return false;
      }
    }
    if (n === 2) {
      if (!d.need.length) {
        showError(2, "Choose at least one service, or all of the above.");
        return false;
      }
      if (!d.pms || !d.workstation) {
        showError(2, "Tell us your practice software and how we should get a dedicated workstation.");
        return false;
      }
    }
    if (n === 3) {
      if (!d.heard) {
        showError(3, "Tell us how you heard about us.");
        return false;
      }
    }
    return true;
  }

  function renderSummary() {
    var d = read();
    var box = document.getElementById("summary");
    var brand = (window.BRAND && window.BRAND.BRAND_NAME) || "Elevate Revenue";
    box.innerHTML =
      "<dl>" +
      row("Practice", esc(d.practiceName) + " — " + esc(d.city) + ", " + esc(d.state)) +
      row("Providers", esc(d.providers)) +
      row("Contact", esc(d.contactName) + "<br>" + esc(d.email) + " · " + esc(d.phone)) +
      row("Services", esc(d.need.join(", ") || "—")) +
      row("Practice software", esc(d.pms || "—")) +
      row("Workstation", esc(d.workstation || "—")) +
      row("IT contact", esc((d.itName || d.itPhone) ? [d.itName, d.itPhone].filter(Boolean).join(" · ") : "—")) +
      row("Heard via", esc(d.heard) + (d.repName ? " (" + esc(d.repName) + ")" : "")) +
      "</dl><p class=\"hint\" style=\"margin:12px 0 0\">This request goes to " + esc(brand) + ". No payment is collected here.</p>";
  }

  function row(k, v) { return "<div><dt>" + k + "</dt><dd>" + v + "</dd></div>"; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" })[c];
    });
  }

  function thanksUrl() {
    try {
      return new URL("thanks.html", window.location.href).href;
    } catch (e) {
      return "thanks.html";
    }
  }

  function setSending(on) {
    if (!submitBtn) return;
    submitBtn.disabled = !!on;
    submitBtn.textContent = on ? "Sending…" : "Submit request";
  }

  function showSuccess() {
    form.style.display = "none";
    var prog = document.querySelector(".progress");
    if (prog) prog.style.display = "none";
    if (success) success.classList.add("show");
    try { localStorage.removeItem(KEY); } catch (err) {}
  }

  function payloadFrom(d) {
    return {
      practice: d.practiceName,
      city: d.city,
      state: d.state,
      providers: d.providers,
      contact: d.contactName,
      email: d.email,
      phone: d.phone,
      services: d.need.join(", "),
      pms: d.pms,
      workstation: d.workstation,
      itName: d.itName,
      itPhone: d.itPhone,
      heard: d.heard,
      repName: d.repName,
      _subject: "Elevate Revenue onboarding: " + d.practiceName,
      _template: "table",
      _captcha: "false",
      _replyto: d.email
    };
  }

  function honeyFilled() {
    var h = form.querySelector('[name="_honey"]');
    return h && h.value && String(h.value).trim();
  }

  function nativeFallback(d) {
    var data = payloadFrom(d);
    data._next = thanksUrl();
    var native = document.createElement("form");
    native.method = "POST";
    native.action = POST;
    native.style.display = "none";
    Object.keys(data).forEach(function (k) {
      var input = document.createElement("input");
      input.type = "hidden";
      input.name = k;
      input.value = data[k] == null ? "" : String(data[k]);
      native.appendChild(input);
    });
    document.body.appendChild(native);
    native.submit();
  }

  form.addEventListener("input", persist);
  form.addEventListener("change", persist);

  var all = document.getElementById("need-all");
  if (all) {
    all.addEventListener("change", function () {
      if (all.checked) {
        form.querySelectorAll('input[name="need"]').forEach(function (n) { n.checked = true; });
      }
    });
  }

  form.querySelectorAll("[data-next]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!validate(step)) return;
      persist();
      showStep(Math.min(4, step + 1));
    });
  });
  form.querySelectorAll("[data-back]").forEach(function (btn) {
    btn.addEventListener("click", function () { showStep(Math.max(1, step - 1)); });
  });
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      var g = Number(t.getAttribute("data-goto"));
      if (g < step) showStep(g);
      else if (g > step) {
        for (var i = step; i < g; i++) { if (!validate(i)) return; }
        persist();
        showStep(g);
      }
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate(1) || !validate(2) || !validate(3)) {
      var d0 = read();
      showStep(!d0.practiceName ? 1 : (!d0.need.length || !d0.pms || !d0.workstation) ? 2 : 3);
      return;
    }
    persist();
    showError(4, "");

    if (honeyFilled()) {
      showSuccess();
      return;
    }

    var d = read();
    setSending(true);

    if (location.protocol === "file:") {
      nativeFallback(d);
      return;
    }

    fetch(AJAX, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payloadFrom(d))
    })
      .then(function (res) {
        if (!res.ok) throw new Error("bad status");
        return res.json();
      })
      .then(function (body) {
        if (body && (body.success === true || body.success === "true")) {
          showSuccess();
          return;
        }
        throw new Error((body && body.message) || "send failed");
      })
      .catch(function () {
        try {
          nativeFallback(d);
        } catch (err) {
          setSending(false);
          showError(4, "We could not send the request. Check your connection and try again, or email info@elevatepractices.com.");
        }
      });
  });

  restore();
})();
