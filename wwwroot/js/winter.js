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
        ".xm-hat{display:block!important;position:absolute;pointer-events:none;z-index:6;line-height:0;font-style:normal;transform:rotate(18deg);transform-origin:50% 81.25%;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}" +
        "@media (prefers-reduced-motion:reduce){.xm-bulb{animation:none}}";
    document.head.appendChild(css);

    // Shapka: qaytarmasi (oq) logoning tepa qismini o'raydi, uchi va popugi o'ngga osilib turadi
    var HAT = '<svg viewBox="0 0 100 80" aria-hidden="true">' +
        '<path d="M14 62 C18 34 34 12 58 8 C74 6 86 14 90 30 C84 24 76 24 72 30 C76 40 80 52 84 62 Z" fill="#e0263f"/>' +
        '<path d="M58 8 C74 6 86 14 90 30 C84 24 76 24 72 30 C76 40 80 52 84 62 L70 62 C68 44 64 26 58 8 Z" fill="#b11b31"/>' +
        '<path d="M22 50 C28 34 40 22 54 16" stroke="rgba(255,255,255,.25)" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<rect x="4" y="56" width="92" height="18" rx="9" fill="#f4f6fb"/>' +
        '<rect x="4" y="66" width="92" height="8" rx="4" fill="#d9dfea"/>' +
        '<circle cx="90" cy="32" r="9" fill="#f4f6fb"/><circle cx="92" cy="35" r="5" fill="#d9dfea"/></svg>';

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
            // span emas: ba'zi sahifalar logo yonidagi span'larni yashiradi
            h = document.createElement("i");
            h.className = "xm-hat";
            h.innerHTML = HAT;
            host.appendChild(h);
            logo.__xmHat = h;
        }
        // Avatar shapkasi: 18° o'ngga qiyshaygan, oq qaytarmasi doira logoning tepa-o'ng chetiga urinma bo'lib yotadi
        // (faqat chetini yopadi), uchi o'ngga osilib turadi. Hisob doira geometriyasidan:
        // urinish nuqtasi P = markaz + R·(sin18°, −cos18°), qaytarma qalinligining yarmicha ichkariga suriladi.
        var W = logo.offsetWidth;
        h.firstChild.style.width = "100%";
        function place(k, down) {                    // k — shapka o'lchami (logo kengligining 0.9·k qismi), down — chuqurroq kiyish (px)
            var hw = W * 0.9 * k, hh = hw * 0.8;     // shapka o'lchami (viewBox 100×80)
            var bx = hw * 0.5, by = hh * 0.8125;     // qaytarma markazi shapka ichida
            var a = 18 * Math.PI / 180, R = W / 2, inset = hh * 0.1125;
            var px = R + R * Math.sin(a) - inset * Math.sin(a);
            var py = R - R * Math.cos(a) + inset * Math.cos(a);
            h.style.width = hw + "px";
            h.style.left = (logo.offsetLeft + px - bx) + "px";
            h.style.top = (logo.offsetTop + py - by + (down || 0)) + "px";
        }
        // Logo sahifaning eng tepasida bo'lsa — shapka ekrandan chiqmasin: avval 80% gacha kichrayadi,
        // yetmasa biroz chuqurroq kiyiladi (juda kichrayib, ko'rinmay qolmasin)
        var k = 1;
        place(k);
        var over = function () { return -(h.getBoundingClientRect().top + window.scrollY); };
        while (k > 0.8 && over() > 0) { k -= 0.05; place(k); }
        if (over() > 0) place(k, over() + 1);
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
