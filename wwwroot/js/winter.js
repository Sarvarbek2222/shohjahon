/*
 * Yangi yil bezagi (faqat mavsumda ulanadi — _I18nScripts.cshtml): sarlavhalar bo'ylab miltillovchi gulchambar
 * va logolarda Qorbobo shapkasi. Sahifalarning o'zi o'zgartirilmagan — skript sarlavha va logoni topib bezaydi.
 * Harakatni kamaytirish yoqilgan bo'lsa (prefers-reduced-motion) — chiroqlar miltillamaydi.
 */
(function () {
    "use strict";
    var HEADERS = ".ca-topbar, .adm-topbar, .ui-header, .pb-top";
    var LOGOS = ".ca-logo img, .ui-header img[src*='logo-96'], .lg-logo img, .pb-logo img, .adm-logo-icon";
    var COLORS = ["#ff2d4a", "#f5c542", "#2fae6e", "#4cc3ff", "#ff7a45"];

    var css = document.createElement("style");
    css.textContent =
        ".xm-garland{position:absolute;left:0;right:0;bottom:-15px;height:24px;pointer-events:none;z-index:5}" +
        ".xm-garland svg{display:block;width:100%;height:24px}" +
        ".xm-bulb{animation:xmBlink 1.8s ease-in-out infinite}" +
        ".xm-bulb.b1{animation-delay:.6s}.xm-bulb.b2{animation-delay:1.2s}" +
        ".xm-bulb ellipse{filter:drop-shadow(0 0 3px currentColor)}" +
        "@keyframes xmBlink{50%{opacity:.3}}" +
        ".xm-hat{position:absolute;pointer-events:none;z-index:6;transform:rotate(-16deg);transform-origin:70% 90%;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}" +
        "@media (prefers-reduced-motion:reduce){.xm-bulb{animation:none}}";
    document.head.appendChild(css);

    var HAT = '<svg viewBox="0 0 60 50" aria-hidden="true"><path d="M6 40 C14 14 30 4 50 10 C44 18 42 28 44 40 Z" fill="#e0263f"/>' +
        '<path d="M50 10 C44 18 42 28 44 40 L36 40 C36 28 40 16 50 10Z" fill="#b11b31"/>' +
        '<rect x="2" y="36" width="46" height="10" rx="5" fill="#f4f6fb"/><circle cx="51" cy="9" r="6" fill="#f4f6fb"/></svg>';

    function garland(header) {
        var g = header.querySelector(":scope > .xm-garland");
        if (!g) {
            if (getComputedStyle(header).position === "static") header.style.position = "relative";
            g = document.createElement("div");
            g.className = "xm-garland";
            g.setAttribute("aria-hidden", "true");
            header.appendChild(g);
        }
        var w = Math.max(200, header.clientWidth), seg = 160, n = Math.max(6, Math.round(w / 34));
        var s = '<svg viewBox="0 0 ' + w + ' 24" preserveAspectRatio="none"><path d="M0 3';
        for (var x = 0; x < w; x += seg) s += " Q " + (x + seg / 2) + " 17 " + Math.min(w, x + seg) + " 3";
        s += '" stroke="#2c3a30" stroke-width="1.6" fill="none"/>';
        for (var i = 1; i < n; i++) {
            var bx = i * w / n, ph = (bx % seg) / seg, by = 3 + 14 * Math.sin(Math.PI * ph) * 0.98, c = COLORS[i % COLORS.length];
            s += '<g class="xm-bulb b' + (i % 3) + '" style="color:' + c + '"><rect x="' + (bx - 2) + '" y="' + (by - 2) + '" width="4" height="4" fill="#3a3f4a"/>' +
                '<ellipse cx="' + bx + '" cy="' + (by + 5) + '" rx="3.6" ry="5.4" fill="' + c + '"/></g>';
        }
        g.innerHTML = s + "</svg>";
    }

    function hat(logo) {
        var host = logo.parentElement;
        if (!host || logo.offsetWidth === 0) return;
        if (getComputedStyle(host).position === "static") host.style.position = "relative";
        var h = logo.__xmHat;
        if (!h) {
            h = document.createElement("span");
            h.className = "xm-hat";
            h.innerHTML = HAT;
            host.appendChild(h);
            logo.__xmHat = h;
        }
        var size = logo.offsetWidth * 0.95;
        // Logo ekranning eng tepasida bo'lsa — shapka ekrandan chiqib ketmasin (biroz pastroq va kichikroq)
        var room = logo.getBoundingClientRect().top + window.scrollY;
        var lift = size * 0.52;
        if (room < lift) { size = logo.offsetWidth * 0.8; lift = Math.max(room - 2, size * 0.3); }
        h.style.width = size + "px";
        h.style.left = (logo.offsetLeft - size * 0.22) + "px";
        h.style.top = (logo.offsetTop - lift) + "px";
        h.firstChild.style.width = "100%";
    }

    function paint() {
        document.querySelectorAll(HEADERS).forEach(garland);
        document.querySelectorAll(LOGOS).forEach(hat);
    }

    function start() {
        paint();
        var t = null;
        window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(paint, 150); });
        // Logo rasmi kech yuklansa — o'lchami aniq bo'lgach shapka qayta joylanadi
        document.querySelectorAll(LOGOS).forEach(function (l) { if (l.tagName === "IMG" && !l.complete) l.addEventListener("load", paint, { once: true }); });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
