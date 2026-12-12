function o(e,t=0){let n=t;for(;;){for(;n<e.length&&/\s/.test(e[n]);)n++;if(!e.startsWith("<!--",n))return n;const a=e.indexOf("-->",n+4);if(a<0)return n;n=a+3}}const f="allow-scripts allow-forms",i=2e4,l=["--background","--foreground","--card","--card-foreground","--muted","--muted-foreground","--primary","--primary-foreground","--accent","--accent-foreground","--border","--destructive","--success","--warning","--chart-1","--chart-2","--chart-3","--chart-4","--chart-5","--font-sans","--font-mono","--radius"],s=[":root{--chart-1:#4f6bed;--chart-2:#e8833a;--chart-3:#2fa37a;--chart-4:#d64c63;--chart-5:#8b5cf6}","html,body{margin:0;background:transparent}","html{font-family:var(--font-sans,system-ui,sans-serif);font-size:14px;line-height:1.5;color:var(--foreground,CanvasText)}","html[data-pn-embed=inline]{overflow:hidden}","html[data-pn-embed=inline] body{overflow-x:auto;scrollbar-width:none}","html[data-pn-embed=inline] body::-webkit-scrollbar{display:none}","img,svg,canvas,video{max-width:100%}"].join(""),d=`(function () {
  var P = window.parent, root = document.documentElement, mode = "inline";
  var post = function (m) { m.pnEmbed = 1; try { P.postMessage(m, "*"); } catch (e) {} };
  var apply = function (t) {
    if (!t || typeof t !== "object") return;
    var v = t.vars;
    if (v && typeof v === "object") for (var k in v) if (/^--[a-z0-9-]+$/.test(k) && typeof v[k] === "string") root.style.setProperty(k, v[k]);
    if (t.scheme === "dark" || t.scheme === "light") root.style.colorScheme = t.scheme;
  };
  try {
    var m = /(?:^#|&)pn=([^&]*)/.exec(location.hash);
    if (m) { var t = JSON.parse(decodeURIComponent(m[1])); if (t && t.mode === "full") mode = "full"; apply(t); }
  } catch (e) {}
  root.setAttribute("data-pn-embed", mode);
  addEventListener("message", function (e) {
    if (e.source !== P) return;
    var d = e.data;
    if (d && d.pnEmbed === 1 && d.kind === "theme") apply(d);
  });
  var last = -1;
  var send = function () {
    var b = document.body;
    var h = Math.ceil(Math.max(root.getBoundingClientRect().height, b ? b.scrollHeight : 0));
    if (h !== last) { last = h; post({ kind: "height", height: h }); }
  };
  if (typeof ResizeObserver === "function") {
    var ro = new ResizeObserver(send);
    ro.observe(root);
    document.addEventListener("DOMContentLoaded", function () { if (document.body) ro.observe(document.body); send(); });
  }
  addEventListener("load", send);
  setTimeout(send, 0);
  // A link to this page with a query (\`?view=2\`) loads it again with that
  // query, in place: its scripts read it in location.search, as in a tab.
  // The theme's fragment (as the page was first given it) stays unless the
  // link names its own.
  var themeHash = /(?:^#|&)pn=/.test(location.hash) ? location.hash : "";
  var reload = function (query, hash) {
    try { location.replace(location.pathname + query + (hash || themeHash)); } catch (e) {}
  };
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || e.defaultPrevented) return;
    var href = a.getAttribute("href") || "";
    if (href.charAt(0) === "#") return;
    e.preventDefault();
    if (/^https?:\\/\\//i.test(href)) post({ kind: "link", url: href });
    else if (href.charAt(0) === "?" && e.isTrusted) { var at = href.indexOf("#"); reload(at < 0 ? href : href.slice(0, at), at < 0 ? "" : href.slice(at)); }
  });
  // A GET form with no address of its own (or only a query) loads this page
  // again with its fields as the query; the page's own submit handlers run
  // first, and one that cancels wins. On the window, after them.
  addEventListener("submit", function (e) {
    var f = e.target;
    if (e.defaultPrevented || !f || f.tagName !== "FORM") return;
    var s = e.submitter || null;
    var method = ((s && s.getAttribute("formmethod")) || f.getAttribute("method") || "get").toLowerCase();
    var action = ((s && s.getAttribute("formaction")) || f.getAttribute("action") || "").trim();
    if (method !== "get" || (action !== "" && action.charAt(0) !== "?")) return;
    e.preventDefault();
    var q = new URLSearchParams();
    try { new FormData(f, s).forEach(function (v, k) { if (typeof v === "string") q.append(k, v); }); }
    catch (x) { new FormData(f).forEach(function (v, k) { if (typeof v === "string") q.append(k, v); }); }
    reload("?" + q.toString(), "");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !e.defaultPrevented) post({ kind: "escape" });
  });
})();`,r=/<!doctype[^>]*>/iy;function c(e){return r.lastIndex=o(e),r.exec(e)?e.slice(r.lastIndex):e}function u(e,t={}){const n=c(e);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${s}</style><script>${d}<\/script>`+(t.closeHead?"</head>":"")+n}function m(e,t="inline"){return`#pn=${encodeURIComponent(JSON.stringify({vars:e.vars,scheme:e.scheme,mode:t}))}`}function p(e){return{pnEmbed:1,kind:"theme",vars:e.vars,scheme:e.scheme}}function v(e){if(!e||typeof e!="object"||e.pnEmbed!==1)return null;const t=e;return t.kind==="height"&&typeof t.height=="number"&&Number.isFinite(t.height)?{kind:"height",height:Math.max(0,Math.min(i,Math.round(t.height)))}:t.kind==="link"&&typeof t.url=="string"&&t.url.length<=4096&&/^https?:\/\/[^\s]+$/i.test(t.url)?{kind:"link",url:t.url}:t.kind==="escape"?{kind:"escape"}:null}const h=/^[a-f0-9]{32}$/;function g(e){const t=e.split(/[?#]/,1)[0]??"",n=t.slice(t.lastIndexOf("/")+1);return h.test(n)?n:null}const b="plannotator-frame-gone";export{f as E,b as S,p as a,u as b,g as c,l as d,m as e,v as r};
