// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.singerpath.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.singerpath.com/","title_tag":"Voice Lessons & Singing Skills | Singerpath Voice Studio","meta_description":"Voice lessons to build singing skills, vocal technique and performance confidence with mezzo soprano Patricia Hussey. In-person and online lessons in Virginia."},{"page_url":"https://www.singerpath.com/home-1","title_tag":"Mezzo Soprano & Vocal Pedagogy | Singerpath Studio","meta_description":"Mezzo soprano Patricia Hussey, Washington National Opera artist with a Master’s in vocal pedagogy, offering expert voice training for singers in Virginia."},{"page_url":"https://www.singerpath.com/blank-1","title_tag":"Voice Lessons & Vocal Technique | Singerpath Studio","meta_description":"Personalized voice lessons to develop vocal technique, singing skills and performance confidence across classical, music theater, pop, folk, jazz and country."},{"page_url":"https://www.singerpath.com/blank-4","title_tag":"Singing Talent & Music Theater | Singerpath Studio Audio","meta_description":"Hear Singerpath Voice Studio students and mezzo soprano Patricia Hussey in classical, music theater and more. Discover how lessons can grow your singing talent."},{"page_url":"https://www.singerpath.com/blank-6","title_tag":"Voice Lessons & Online Lessons | Singerpath Studio","meta_description":"Schedule a phone consultation for individual or package voice lessons. Flexible online lessons and in-person training in classical and contemporary styles."},{"page_url":"https://www.singerpath.com/blank-2","title_tag":"Singing Skills & Performance Confidence | Singerpath","meta_description":"Student testimonials show improvements in singing skills, vocal technique and performance confidence after studying at Singerpath Voice Studio in Virginia."},{"page_url":"https://www.singerpath.com/blank-3","title_tag":"Virginia Voice Teacher & Voice Lessons | Singerpath","meta_description":"Contact Virginia voice teacher and mezzo soprano Patricia Hussey at Singerpath Voice Studio in Williamsburg, VA for voice lessons and audition preparation."}],"keywords":["voice lessons","singing skills","vocal technique","mezzo soprano","performance confidence","vocal pedagogy","music theater","online lessons","singing talent","virginia voice teacher"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.singerpath.com/#localbusiness",
  "name": "Singerpath Voice Studio",
  "url": "https://www.singerpath.com/",
  "description": "Singerpath Voice Studio offers voice lessons with mezzo soprano Patricia Hussey in Williamsburg, VA and online, helping students improve vocal quality, musicianship, performance skills and audition success.",
  "image": [
    "https://static.wixstatic.com/media/5b66bd_6c7e7795595f4ac19d45121aa8b342a8~mv2.jpg/v1/fill/w_162,h_95,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/5b66bd_6c7e7795595f4ac19d45121aa8b342a8~mv2.jpg",
    "https://static.wixstatic.com/media/5b66bd_e06b8bae918d476bb4480b1be377d748~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/5b66bd_e06b8bae918d476bb4480b1be377d748~mv2.jpg",
    "https://static.wixstatic.com/media/029ee1_e9c19876c7e046b28ba5ae86ecd11540~mv2.jpg/v1/fill/w_147,h_202,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/Pat%20with%20GlassesBwix.jpg",
    "https://static.wixstatic.com/media/5b66bd_98f7a61f74054ac797b9da74c3f30826~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/5b66bd_98f7a61f74054ac797b9da74c3f30826~mv2.jpg",
    "https://static.wixstatic.com/media/5b66bd_69b1ba1796154838ade26162a305ce05~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/5b66bd_69b1ba1796154838ade26162a305ce05~mv2.jpg",
    "https://static.wixstatic.com/media/5b66bd_16d22c39c23a4ec39d7c0c7977491eaa~mv2.jpg/v1/fill/w_147,h_95,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/5b66bd_16d22c39c23a4ec39d7c0c7977491eaa~mv2.jpg",
    "https://static.wixstatic.com/media/5b66bd_3ddb98a9510f4e6691605879b9fc1982~mv2.jpg/v1/fill/w_144,h_101,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/5b66bd_3ddb98a9510f4e6691605879b9fc1982~mv2.jpg"
  ],
  "telephone": "+1-703-618-0184",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "6301 Thomas Paine Drive",
    "addressLocality": "Williamsburg",
    "addressRegion": "VA",
    "postalCode": "23188",
    "addressCountry": "US"
  },
  "areaServed": [
    {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Williamsburg",
        "addressRegion": "VA",
        "addressCountry": "US"
      }
    }
  ],
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 37.2707,
    "longitude": -76.7075
  },
  "sameAs": [],
  "founder": {
    "@type": "Person",
    "name": "Patricia Hussey",
    "jobTitle": "Mezzo Soprano, Voice Teacher"
  },
  "foundingDate": "2021",
  "nameProvider": "Singerpath Voice Studio",
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Three-month or Semester Voice Lesson Plan",
      "description": "Three-month or semester voice lesson plan with best pricing option.",
      "availability": "https://schema.org/InStock",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "priceCurrency": "USD"
      }
    },
    {
      "@type": "Offer",
      "name": "4-Pack Voice Lessons",
      "description": "Package of four one-hour voice lessons.",
      "availability": "https://schema.org/InStock",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "priceCurrency": "USD"
      }
    },
    {
      "@type": "Offer",
      "name": "Individual Voice Lessons",
      "description": "Individual voice lessons in classical, music theater, pop, folk, jazz, and CCM styles.",
      "availability": "https://schema.org/InStock",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "priceCurrency": "USD"
      }
    }
  ],
  "serviceType": "Voice lessons, vocal coaching, performance and audition preparation",
  "slogan": "Make every note count!",
  "knowsAbout": [
    "voice lessons",
    "vocal technique",
    "classical singing",
    "music theater singing",
    "pop singing",
    "jazz singing",
    "folk singing",
    "country singing",
    "CCM singing",
    "audition preparation",
    "performance coaching",
    "breath support",
    "vocal range and flexibility",
    "sight-singing",
    "rhythm and intonation",
    "vocal pedagogy"
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
