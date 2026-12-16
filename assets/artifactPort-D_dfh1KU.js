function x(e,t=0){let r=t;for(;;){for(;r<e.length&&/\s/.test(e[r]);)r++;if(!e.startsWith("<!--",r))return r;const o=e.indexOf("-->",r+4);if(o<0)return r;r=o+3}}const I="plannotator-bridge-action",A="plannotator-bridge-action-ack",E="plannotator-bridge-focus",S="plannotator-bridge-files",v="plannotator-bridge-file",$="plannotator-bridge-link-offer",w="__pnk",M=/^[0-9a-f]{32}$/,L=`(function(inlineKey, actions, files) {
  if (window.__plannotatorLinkGuard) return;
  var host = window.parent;
  if (!host || host === window) return;
  var KEY_PARAM = '${w}=';
  var isKey = function(value) { return typeof value === 'string' && /^[0-9a-f]{32}$/.test(value); };
  var key = isKey(inlineKey) ? inlineKey : null;
  // A served frame's address carries its own key (new for every load the host
  // starts); the page never sees it.
  try {
    var search = location.search;
    if (search.indexOf(KEY_PARAM) >= 0) {
      var kept = [];
      var parts = search.slice(1).split('&');
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].indexOf(KEY_PARAM) === 0) {
          var value = parts[i].slice(KEY_PARAM.length);
          if (isKey(value)) key = value;
        } else if (parts[i] !== '') {
          kept.push(parts[i]);
        }
      }
      var own = location.href.split('#')[0].split('?')[0];
      try { history.replaceState(history.state, '', own + (kept.length ? '?' + kept.join('&') : '') + location.hash); } catch (ex) {}
    }
  } catch (ex) {}
  if (!key) return;
  var channel;
  try { channel = new MessageChannel(); } catch (ex) { return; }
  var port = channel.port1;
  var callOf = Function.prototype.bind.bind(Function.prototype.call);
  var getterOf = function(proto, name) {
    var d = proto && Object.getOwnPropertyDescriptor(proto, name);
    return d && typeof d.get === 'function' ? callOf(d.get) : function(target) { return target[name]; };
  };
  var Str = String;
  var portPost = callOf(Object.getPrototypeOf(port).postMessage);
  var phaseOf = getterOf(Event.prototype, 'eventPhase');
  var targetOf = getterOf(Event.prototype, 'target');
  var nodeTypeOf = getterOf(Node.prototype, 'nodeType');
  var parentOf = getterOf(Node.prototype, 'parentElement');
  var closest = callOf(Element.prototype.closest);
  var attr = callOf(Element.prototype.getAttribute);
  var trim = callOf(String.prototype.trim);
  var slice = callOf(String.prototype.slice);
  var indexOf = callOf(String.prototype.indexOf);
  var test = callOf(RegExp.prototype.test);
  var scriptHref = /^javascript:/i;
  var LINK_CLICK = 'plannotator-bridge-link-click';
  // The person's click being dispatched. First on the path of every click: a
  // window capture listener registered before any page script ran.
  var current = null;
  window.addEventListener('click', function(e) { if (e.isTrusted) current = e; }, true);
  function clickedElement() {
    var e = current;
    if (!e || phaseOf(e) === 0) return null;
    var target = targetOf(e);
    if (!target) return null;
    return nodeTypeOf(target) === 1 ? target : parentOf(target);
  }
  function follow(kind, msg) {
    var href = msg && typeof msg.href === 'string' ? Str(msg.href) : '';
    if (!href || href.length > 2048) return false;
    var el = clickedElement();
    if (!el) return false;
    if (kind === 'link') {
      var link = closest(el, 'a,area');
      if (!link) return false;
      var raw = attr(link, 'href');
      if (typeof raw !== 'string') raw = attr(link, 'xlink:href');
      if (typeof raw !== 'string') return false;
      raw = trim(raw);
      if (!raw || test(scriptHref, raw) || slice(raw, 0, 2048) !== href) return false;
    } else if (kind === 'form') {
      if (!closest(el, 'button, input')) return false;
      if (indexOf(href, '?') < 0 || indexOf(href, '#') >= 0) return false;
    } else {
      return false;
    }
    try { portPost(port, { type: LINK_CLICK, href: href }); } catch (ex) { return false; }
    return true;
  }
  if (actions === true) {
    var ACTION = '${I}';
    var ACK = '${A}';
    var FOCUS = '${E}';
    var typeOf = getterOf(Event.prototype, 'type');
    var preventedOf = getterOf(Event.prototype, 'defaultPrevented');
    var preventDefault = callOf(Event.prototype.preventDefault);
    var repeatOf = getterOf(KeyboardEvent.prototype, 'repeat');
    var dataOf = getterOf(MessageEvent.prototype, 'data');
    var listen = callOf(EventTarget.prototype.addEventListener);
    var dispatch = callOf(window.dispatchEvent);
    var hasFocus = callOf(Document.prototype.hasFocus);
    var doc = document;
    var tagOf = getterOf(Element.prototype, 'tagName');
    var hasAttr = callOf(Element.prototype.hasAttribute);
    var textOf = getterOf(HTMLElement.prototype, 'innerText');
    var contentOf = getterOf(Node.prototype, 'textContent');
    var elementsOf = getterOf(HTMLFormElement.prototype, 'elements');
    var lengthOf = getterOf(HTMLCollection.prototype, 'length');
    var itemOf = callOf(HTMLCollection.prototype.item);
    var submitterOf = getterOf(typeof SubmitEvent === 'function' ? SubmitEvent.prototype : null, 'submitter');
    var codeAt = callOf(String.prototype.charCodeAt);
    var charAt = callOf(String.prototype.charAt);
    var lower = callOf(String.prototype.toLowerCase);
    var hex = callOf(Number.prototype.toString);
    var getRandom = callOf(Crypto.prototype.getRandomValues);
    var cryptoRef = crypto;
    var Bytes = Uint8Array;
    var later = setTimeout;
    var FormDataRef = FormData;
    var CustomEventRef = CustomEvent;
    var eachField = callOf(FormData.prototype.forEach);
    var stringify = JSON.stringify;
    var parse = JSON.parse;
    var isArray = Array.isArray;
    var push = callOf(Array.prototype.push);
    var objectOf = Object.create;
    var KINDS = objectOf(null);
    KINDS.click = 'click'; KINDS.keydown = 'key'; KINDS.submit = 'submit'; KINDS.change = 'change';
    // The person's own focus in this frame: a real pointer press in it, or focus that came in with their Tab in the
    // host (the host says when they pressed it; focus arriving within TAB_MS of that, either order, is theirs). Never
    // the page's own focus() otherwise: a key the person meant for the host is never theirs here. It ends when the
    // frame's window loses focus.
    var mine = false;
    var clock = Date.now;
    var TAB_MS = 300;
    var tabAt = -1e9;
    var focusAt = -1e9;
    var blurAt = -1e9;
    // When the focus event was made, on the frame's own event clock: a key's own time is compared with it, so a key the
    // person pressed at once still counts when the page kept the frame busy past TAB_MS before it was handled.
    var focusStamp = -1e9;
    var stampOf = getterOf(Event.prototype, 'timeStamp');
    // Focus came in with the Tab: at or after its keydown (the host's clock; one machine, one clock), and soon after.
    var cameWithTab = function() { return focusAt >= tabAt - 2 && focusAt - tabAt <= TAB_MS; };
    // A pointer press or focus leaving settles held keys too: they were not shown to be the person's, so they go.
    var pointed = function(e) { if (e.isTrusted) { drop(); mine = true; } };
    listen(window, 'pointerdown', pointed, true);
    listen(window, 'mousedown', pointed, true);
    // Leaving ends the focus a Tab brought: that Tab's word, here or still on its way, counts for nothing after it.
    listen(window, 'blur', function(e) { if (e.isTrusted && targetOf(e) === window) { drop(); mine = false; tabAt = -1e9; blurAt = clock(); } }, true);
    // When the focus event was made, on the wall clock the host's Tab time is on: now, less the event's age on the
    // frame's own monotonic clock (a page busy past TAB_MS runs this late). Not timeOrigin + timeStamp: that is the
    // monotonic clock read as a date, which drifts from Date.now() (seconds after a sleep, and per document), so it
    // would misjudge the host's Date.now() stamp.
    var perf = performance;
    var perfNow = callOf(perf.now);
    listen(window, 'focus', function(e) {
      if (!e.isTrusted || targetOf(e) !== window) return;
      focusStamp = stampOf(e);
      var age = 0;
      try { age = perfNow(perf) - focusStamp; } catch (ex) {}
      focusAt = clock() - (age > 0 ? age : 0);
      if (cameWithTab()) theirs();
    }, true);
    var sent = objectOf(null);
    // Sends of a key press made just after focus came in, before the host's word of a Tab arrived (it comes from
    // another process and can come after the key): kept here, sent once that word comes; dropped if it does not come
    // within TAB_MS, or the person presses in the frame or leaves it first.
    var held = null;
    var drop = function() {
      var list = held;
      held = null;
      if (!list) return;
      for (var i = 0; i < list.length; i++) answer(list[i].id, false, 'no_gesture');
    };
    var theirs = function() {
      mine = true;
      var list = held;
      held = null;
      if (!list) return;
      for (var i = 0; i < list.length; i++) { try { portPost(port, list[i]); } catch (ex) {} }
    };
    var hold = function(msg) {
      if (!held) {
        var list = [];
        held = list;
        later(function() { if (held === list) drop(); }, TAB_MS);
      }
      push(held, msg);
    };
    var answer = function(id, ok, reason) {
      if (!(id in sent)) return;
      var detail = objectOf(null);
      detail.id = id; detail.action = sent[id]; detail.ok = ok;
      if (typeof reason === 'string') detail.reason = reason;
      delete sent[id];
      try { dispatch(window, new CustomEventRef('plannotator-ack', { detail: detail })); } catch (ex) {}
    };
    // The host's files for this page (files true), set below.
    var takeFiles = null;
    port.onmessage = function(m) {
      var d;
      // The captured getter; a host whose event is not the window's own kind (a test's) is read plainly.
      try { d = dataOf(m); } catch (ex) { d = m.data; }
      if (!d || typeof d !== 'object') return;
      if (takeFiles !== null && takeFiles(d)) return;
      if (d.type === FOCUS) {
        var at = typeof d.at === 'number' && d.at === d.at ? d.at : clock();
        if (blurAt >= at - 2) return;
        tabAt = at;
        if (hasFocus(doc) && cameWithTab()) theirs();
        return;
      }
      if (d.type !== ACK || typeof d.id !== 'string') return;
      answer(d.id, d.ok === true, d.reason);
    };
    var happening = null;
    var press = null;
    var buttonOf = getterOf(MouseEvent.prototype, 'button');
    var pointerIdGet = getterOf(typeof PointerEvent === 'function' ? PointerEvent.prototype : null, 'pointerId');
    var pointerIdOf = function(e) { try { return pointerIdGet(e); } catch (ex) { return undefined; } };
    // The last main-button release's press and pointer: a tap's click comes in a later task than its release.
    var release = null;
    var releaseId;
    var startPress = function() {
      var p = objectOf(null);
      p.spent = false;
      p.held = false;
      press = p;
      later(function() { if (press === p) press = null; }, 0);
    };
    // One press per gesture: a click forwarded from a label, or Enter's click after its keydown, shares the press
    // still open in that task. Every key press of the person's is a press of its own (keys typed fast can come before
    // that task's timer has run); auto-repeat never starts one.
    var watch = function(e) {
      if (!e.isTrusted) return;
      happening = e;
      var type = typeOf(e);
      if (type === 'keydown') {
        if (repeatOf(e)) return;
        if (mine) startPress();
        else if (stampOf(e) - focusStamp <= TAB_MS) { startPress(); press.held = true; }
        return;
      }
      if (!mine || press) return;
      if (type === 'click') {
        // The click of a release whose press was spent (the page sent from its pointerup) is that same gesture.
        var after = release;
        release = null;
        if (!(after && after.spent && pointerIdOf(e) === releaseId)) startPress();
      }
      else if (type === 'change') {
        var t = targetOf(e);
        if (t && nodeTypeOf(t) === 1 && tagOf(t) === 'SELECT') startPress();
      }
    };
    // A trusted change is not proof on its own (a page's click() on a checkbox makes one, and can switch the input's
    // type first), so a change counts only inside a press: a key's, a click's, or the person's own pointer release in
    // the frame, which a range's drag ends with. Only the main button's: a right or middle click sends nothing.
    listen(window, 'pointerup', function(e) {
      if (!e.isTrusted || !mine || buttonOf(e) !== 0) return;
      if (!press) startPress();
      release = press;
      releaseId = pointerIdOf(e);
    }, true);
    listen(window, 'click', watch, true);
    listen(window, 'keydown', watch, true);
    listen(window, 'submit', watch, true);
    listen(window, 'change', watch, true);
    var spend = function() {
      var e = happening;
      if (!e || phaseOf(e) === 0 || !press || press.spent) return null;
      press.spent = true;
      return e;
    };
    var squash = function(s) {
      var out = '';
      var gap = false;
      for (var i = 0; i < s.length; i++) {
        var c = codeAt(s, i);
        if (c <= 32 || c === 160) gap = out !== '';
        else { if (gap) out += ' '; gap = false; out += charAt(s, i); }
      }
      return out;
    };
    // An input's own type, read with the getter taken before page script ran: an attribute named type in another
    // namespace (which getAttribute can return first) never changes what the input is.
    var inputTypeOf = getterOf(HTMLInputElement.prototype, 'type');
    var typeAttr = function(el) { try { return lower(Str(inputTypeOf(el))); } catch (ex) { return ''; } };
    var labelOf = function(el) {
      if (!el) return '';
      var raw = '';
      if (tagOf(el) === 'INPUT') {
        var kind = typeAttr(el);
        if (kind === 'submit' || kind === 'button' || kind === 'reset') raw = attr(el, 'value') || '';
      } else {
        try { raw = textOf(el); } catch (ex) { try { raw = contentOf(el); } catch (ex2) { raw = ''; } }
      }
      if (!raw) raw = attr(el, 'aria-label') || attr(el, 'title') || '';
      return squash(Str(raw));
    };
    var controlOf = function(e) {
      var t = targetOf(e);
      if (t && nodeTypeOf(t) !== 1) t = parentOf(t);
      return t ? closest(t, 'button, a, input, select, textarea, label, summary, [role=button], [data-pn-action]') : null;
    };
    var newId = function() {
      var b = new Bytes(16);
      getRandom(cryptoRef, b);
      var s = 'act_';
      for (var i = 0; i < 16; i++) s += (b[i] < 16 ? '0' : '') + hex(b[i], 16);
      return s;
    };
    var send = function(action, value, control, kind) {
      if (typeof action !== 'string') return false;
      action = trim(action);
      if (action === '') return false;
      var json;
      if (value !== undefined) { try { json = parse(stringify(value)); } catch (ex) { return false; } }
      var p = press;
      var e = spend();
      if (!e) return false;
      // No prototype: a setter the page put on Object.prototype never sees or rewrites the envelope.
      var msg = objectOf(null);
      msg.type = ACTION; msg.v = 1; msg.id = newId(); msg.action = action;
      msg.label = labelOf(control || controlOf(e));
      msg.gesture = kind || KINDS[typeOf(e)] || 'click';
      if (json !== undefined) msg.value = json;
      // Held for the host's word of a Tab: it has not left yet (false); its ack says whether it landed.
      if (p.held && !mine) {
        sent[msg.id] = action;
        hold(msg);
        return false;
      }
      try { portPost(port, msg); } catch (ex) { return false; }
      sent[msg.id] = action;
      return true;
    };
    var fieldsOf = function(form, submitter) {
      // Password fields are never sent: any case of type, and inputs outside the form tag that name it (form="id").
      var secret = objectOf(null);
      var controls = elementsOf(form);
      var count = controls ? lengthOf(controls) : 0;
      for (var i = 0; i < count; i++) {
        var c = itemOf(controls, i);
        if (c && tagOf(c) === 'INPUT' && typeAttr(c) === 'password') { var name = attr(c, 'name'); if (name) secret[name] = true; }
      }
      var out = objectOf(null);
      var data;
      try { data = new FormDataRef(form, submitter || undefined); } catch (ex) { data = new FormDataRef(form); }
      eachField(data, function(v, k) {
        if (typeof v !== 'string' || secret[k] === true) return;
        if (!(k in out)) out[k] = v;
        else if (isArray(out[k])) push(out[k], v);
        else out[k] = [out[k], v];
      });
      return out;
    };
    // A form that sends is never submitted (nothing reloads or navigates), and it sends after the page's own submit
    // handlers: one that cancelled the submit (its own check failed) sends nothing. Only a submit the browser fired.
    listen(window, 'submit', function(e) {
      var form = targetOf(e);
      if (!form || nodeTypeOf(form) !== 1 || !hasAttr(form, 'data-pn-action')) return;
      var cancelled = preventedOf(e);
      preventDefault(e);
      if (!e.isTrusted || cancelled) return;
      var submitter = submitterOf(e) || null;
      send(attr(form, 'data-pn-action'), fieldsOf(form, submitter), submitter || form, 'submit');
    });
    listen(window, 'click', function(e) {
      if (!e.isTrusted || preventedOf(e)) return;
      var t = targetOf(e);
      if (t && nodeTypeOf(t) !== 1) t = parentOf(t);
      var el = t ? closest(t, '[data-pn-action]') : null;
      if (!el || tagOf(el) === 'FORM') return;
      var raw = attr(el, 'data-pn-value');
      var value;
      if (raw !== null) { try { value = parse(raw); } catch (ex) { value = raw; } }
      send(attr(el, 'data-pn-action'), value, el, 'click');
    });
    try {
      Object.defineProperty(window, 'plannotator', {
        value: Object.freeze({ send: function(action, value) { return send(action, value, null, null); } }),
        enumerable: false,
        writable: false,
        configurable: false
      });
    } catch (ex) {}
    var filesList = files;
    if (files === true || isArray(files)) {
      // The files of the page's own message, by name: an <img src="harbor-001.png"> (a name, not an address) waits
      // for the host's list of them; one there is drawn from the bytes the host hands over (a blob: address) once it
      // is near the screen, in a box of the file's own size until then; any other is let go as the page wrote it, so
      // it breaks (or loads) as it would and the page hears its own error event. Until then its load and error
      // events stay here, so the page's handlers hear only the file's own.
      var FILES = '${S}';
      var FILE = '${v}';
      var setAttr = callOf(Element.prototype.setAttribute);
      var rectOf = callOf(Element.prototype.getBoundingClientRect);
      var queryAll = callOf(Element.prototype.querySelectorAll);
      var docQueryAll = callOf(Document.prototype.querySelectorAll);
      var stopNow = callOf(Event.prototype.stopImmediatePropagation);
      var makeUrl = URL.createObjectURL;
      var dropUrl = URL.revokeObjectURL;
      var weakGet = callOf(WeakMap.prototype.get);
      var weakSet = callOf(WeakMap.prototype.set);
      var decode = decodeURIComponent;
      var ceil = Math.ceil;
      var lastIndexOf = callOf(String.prototype.lastIndexOf);
      var completeOf = getterOf(HTMLImageElement.prototype, 'complete');
      var currentSrcOf = getterOf(HTMLImageElement.prototype, 'currentSrc');
      var PENDING = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
      var recs = new WeakMap();
      var known = null;
      var asks = objectOf(null);
      var askSeq = 0;
      var io = null;
      var nameOf = function(src) {
        if (typeof src !== 'string') return null;
        src = trim(src);
        while (slice(src, 0, 2) === './') src = slice(src, 2);
        var first = charAt(src, 0);
        if (src === '' || first === '#' || first === '?') return null;
        // A path on the page's own server (an attached page's pictures come rewritten to its asset route): its name.
        if (first === '/') {
          if (charAt(src, 1) === '/') return null;
          src = slice(src, lastIndexOf(src, '/') + 1);
          if (src === '') return null;
        }
        var colon = indexOf(src, ':');
        var end = src.length;
        var marks = ['/', '?', '#'];
        for (var i = 0; i < 3; i++) { var at = indexOf(src, marks[i]); if (at >= 0 && at < end) end = at; }
        if (colon >= 0 && colon < end) return null;
        for (var k = 1; k < 3; k++) { var cut = indexOf(src, marks[k]); if (cut >= 0) src = slice(src, 0, cut); }
        try { return decode(src); } catch (ex) { return src; }
      };
      var show = function(r, src) { r.ours = src; setAttr(r.img, 'src', src); };
      var boxFor = function(f) {
        return f.w > 0 && f.h > 0 ? 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22' + f.w + '%22 height=%22' + f.h + '%22/%3E' : PENDING;
      };
      var release = function(r) {
        r.done = true;
        r.ours = null;
        setAttr(r.img, 'src', r.raw);
      };
      // near: the picture is on screen (the host loads those before the neighbours asked ahead).
      var ask = function(r, near) {
        if (r.asked || r.done || weakGet(recs, r.img) !== r) return;
        r.asked = true;
        if (io) io.unobserve(r.img);
        var ratio = window.devicePixelRatio;
        var msg = objectOf(null);
        msg.type = FILE; msg.req = 'f' + (++askSeq); msg.name = r.name;
        msg.px = ceil(rectOf(r.img).width * (typeof ratio === 'number' && ratio > 0 ? ratio : 1));
        msg.near = near === true;
        asks[msg.req] = r;
        try { portPost(port, msg); } catch (ex) {}
      };
      // Near the screen: the picture and its neighbours in the page (a frame from another origin has no root margin).
      var nearby = function(img) {
        var own = weakGet(recs, img);
        if (own && known !== null && known[own.name]) ask(own, true);
        var all = docQueryAll(doc, 'img');
        for (var i = 0; i < all.length; i++) {
          if (all[i] !== img) continue;
          for (var j = i - 4; j <= i + 12; j++) {
            var o = j >= 0 && j < all.length ? weakGet(recs, all[j]) : null;
            if (o && known !== null && known[o.name]) ask(o);
          }
          return;
        }
      };
      // A page that scrolls itself (Full screen, the file pane): its own viewport is what the person sees, so the
      // pictures within a screen of it come in, also those an observer reported nothing for (WebKit, a frame that
      // opened in a dialog). A page as tall as its frame (an html block) has only the observer.
      var sweeping = false;
      var sweep = function() {
        sweeping = false;
        var root = doc.documentElement;
        var high = window.innerHeight;
        if (!root || known === null || !(high > 0) || root.scrollHeight <= high + 1) return;
        var all = docQueryAll(doc, 'img');
        for (var i = 0; i < all.length; i++) {
          var r = weakGet(recs, all[i]);
          if (!r || r.asked || r.done || !known[r.name]) continue;
          var box = rectOf(all[i]);
          if (box.bottom > -high && box.top < 2 * high) ask(r, box.bottom > 0 && box.top < high);
        }
      };
      var sweepSoon = function() { if (!sweeping) { sweeping = true; later(sweep, 60); } };
      listen(window, 'scroll', sweepSoon, true);
      listen(window, 'resize', sweepSoon, true);
      var place = function(r) {
        var f = known[r.name];
        if (!f) { release(r); return; }
        show(r, boxFor(f));
        if (io) io.observe(r.img); else ask(r);
        sweepSoon();
      };
      var claim = function(img) {
        var raw = attr(img, 'src');
        var r = weakGet(recs, img);
        // Our own address, or the page's own put back by release: nothing new.
        if (r && (r.ours !== null ? raw === r.ours : r.done && raw === r.raw)) return;
        if (r) { r.done = true; if (r.url) { dropUrl(r.url); r.url = null; } }
        var name = nameOf(raw);
        // Once the host's names are known, any other picture is left as the page wrote it.
        if (name === null || (known !== null && !known[name])) return;
        r = objectOf(null);
        r.img = img; r.raw = raw; r.name = name; r.ours = null; r.url = null; r.asked = false; r.real = false; r.done = false;
        weakSet(recs, img, r);
        if (known === null) show(r, PENDING); else place(r);
      };
      var visit = function(node) {
        if (!node || nodeTypeOf(node) !== 1) return;
        if (tagOf(node) === 'IMG') claim(node);
        var inner = queryAll(node, 'img');
        for (var i = 0; i < inner.length; i++) claim(inner[i]);
      };
      try {
        io = new IntersectionObserver(function(entries) {
          for (var i = 0; i < entries.length; i++) if (entries[i].isIntersecting) nearby(entries[i].target);
        });
      } catch (ex) { io = null; }
      try {
        new MutationObserver(function(list) {
          for (var i = 0; i < list.length; i++) {
            var m = list[i];
            if (m.type === 'attributes') { if (nodeTypeOf(m.target) === 1 && tagOf(m.target) === 'IMG') claim(m.target); continue; }
            for (var j = 0; j < m.addedNodes.length; j++) visit(m.addedNodes[j]);
          }
        }).observe(doc, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
      } catch (ex) {}
      var quiet = function(e) {
        var t = targetOf(e);
        var r = t && nodeTypeOf(t) === 1 ? weakGet(recs, t) : null;
        if (!r || r.done) return;
        if (!r.real) { stopNow(e); return; }
        // In: its blob is let go (the picture keeps what it drew). Only once the picture holds it: a stand-in's late
        // event can come after the blob's address was set (WebKit).
        var url = r.url;
        if (!url) return;
        later(function() {
          if (r.url !== url || !completeOf(r.img) || currentSrcOf(r.img) !== url) return;
          r.url = null;
          dropUrl(url);
        }, 0);
      };
      listen(window, 'load', quiet, true);
      listen(window, 'error', quiet, true);
      var learn = function(list) {
        known = objectOf(null);
        for (var i = 0; i < list.length; i++) {
          var f = list[i];
          if (!f || typeof f.name !== 'string') continue;
          var size = objectOf(null);
          size.w = typeof f.width === 'number' ? ceil(f.width) : 0;
          size.h = typeof f.height === 'number' ? ceil(f.height) : 0;
          known[f.name] = size;
        }
      };
      // A host that built the document named its files in it (before any picture is parsed); a served one says later.
      if (isArray(filesList)) learn(filesList);
      takeFiles = function(d) {
        if (d.type === FILES) {
          if (known !== null) return true;
          learn(isArray(d.files) ? d.files : []);
          var all = docQueryAll(doc, 'img');
          for (var k = 0; k < all.length; k++) { var r = weakGet(recs, all[k]); if (r && !r.done) place(r); }
          return true;
        }
        if (d.type !== FILE || typeof d.req !== 'string') return false;
        var r2 = asks[d.req];
        delete asks[d.req];
        if (!r2 || r2.done || weakGet(recs, r2.img) !== r2) return true;
        if (!d.blob) { release(r2); return true; }
        try { r2.url = makeUrl(d.blob); } catch (ex) { release(r2); return true; }
        r2.real = true;
        show(r2, r2.url);
        return true;
      };
    }
  }
  try {
    Object.defineProperty(window, '__plannotatorLinkGuard', {
      value: Object.freeze({ follow: follow }),
      enumerable: false,
      writable: false,
      configurable: false
    });
  } catch (ex) { return; }
  try { host.postMessage({ type: 'plannotator-bridge-link-offer', key: key }, '*', [channel.port2]); } catch (ex) {}
})`;function U(e,t={}){if(!M.test(e))throw new Error("link guard: the key must be 32 hex characters");const r=t.files===!0?", true":Array.isArray(t.files)?`, ${JSON.stringify(t.files.map(({name:o,width:a,height:i})=>({name:o,width:a,height:i}))).replace(/</g,"\\u003c")}`:"";return`<script>${L}('${e}'${t.actions?`, true${r}`:""});<\/script>`}const B="allow-scripts allow-forms",_=2e4,H=["--background","--foreground","--card","--card-foreground","--muted","--muted-foreground","--primary","--primary-foreground","--accent","--accent-foreground","--border","--destructive","--success","--warning","--chart-1","--chart-2","--chart-3","--chart-4","--chart-5","--font-sans","--font-mono","--radius"],j=[":root{--chart-1:#4f6bed;--chart-2:#e8833a;--chart-3:#2fa37a;--chart-4:#d64c63;--chart-5:#8b5cf6}","html,body{margin:0;background:transparent}","html{font-family:var(--font-sans,system-ui,sans-serif);font-size:14px;line-height:1.5;color:var(--foreground,CanvasText)}","html[data-pn-embed=inline]{overflow:hidden}","html[data-pn-embed=inline] body{overflow-x:auto;scrollbar-width:none}","html[data-pn-embed=inline] body::-webkit-scrollbar{display:none}","img,svg,canvas,video{max-width:100%}"].join(""),F=`(function () {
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
})();`,g=/<!doctype[^>]*>/iy;function P(e){return g.lastIndex=x(e),g.exec(e)?e.slice(g.lastIndex):e}function W(e,t={}){const r=P(e);return`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${j}</style><script>${F}<\/script>`+(t.closeHead?"</head>":"")+r}function z(e,t="inline"){return`#pn=${encodeURIComponent(JSON.stringify({vars:e.vars,scheme:e.scheme,mode:t}))}`}function Y(e){return{pnEmbed:1,kind:"theme",vars:e.vars,scheme:e.scheme}}function J(e){if(!e||typeof e!="object"||e.pnEmbed!==1)return null;const t=e;return t.kind==="height"&&typeof t.height=="number"&&Number.isFinite(t.height)?{kind:"height",height:Math.max(0,Math.min(_,Math.round(t.height)))}:t.kind==="link"&&typeof t.url=="string"&&t.url.length<=4096&&/^https?:\/\/[^\s]+$/i.test(t.url)?{kind:"link",url:t.url}:t.kind==="escape"?{kind:"escape"}:null}const N=/^[a-f0-9]{32}$/;function Q(e){const t=e.split(/[?#]/,1)[0]??"",r=t.slice(t.lastIndexOf("/")+1);return N.test(r)?r:null}const V="plannotator-frame-gone",R=/^act_[0-9a-f]{32}$/,D=new Set(["click","key","submit","change"]);function X(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e;if(t.v!==1||typeof t.id!="string"||!R.test(t.id))return null;const r=typeof t.action=="string"?t.action.trim():"";return r===""||typeof t.label!="string"||typeof t.gesture!="string"||!D.has(t.gesture)||t.value!==void 0&&!y(t.value)?null:{v:1,id:t.id,action:r,...t.value===void 0?{}:{value:t.value},label:t.label,gesture:t.gesture}}function y(e){return e===null||typeof e=="string"||typeof e=="boolean"?!0:typeof e=="number"?Number.isFinite(e):Array.isArray(e)?e.every(y):typeof e=="object"?Object.getPrototypeOf(e)===Object.prototype&&Object.values(e).every(y):!1}function Z(){const e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function ee(e,t,r){const o=C(e);let a;try{a=new URL(e,o?"http://root-path.invalid/":r)}catch{return e}const i=a.search.slice(1).split("&").filter(u=>u!==""&&!u.startsWith(`${w}=`));return i.push(`${w}=${t}`),a.search=`?${i.join("&")}`,o?`${a.pathname}${a.search}${a.hash}`:a.href}function C(e){return e.startsWith("/")&&!e.startsWith("//")}function te(e,t,r){const o=a=>{try{e.postMessage({type:A,id:t,...a})}catch{}};Promise.resolve(r).then(a=>o(a??{ok:!0}),()=>o({ok:!1,reason:"failed"}))}const K=1e3,d=new Map;let h=null,O=!1;function G(){O||(O=!0,document.addEventListener("keydown",e=>{e.isTrusted&&e.key==="Tab"&&(h={at:Date.now(),event:e})},!0),document.addEventListener("focusin",e=>{e.target instanceof HTMLIFrameElement||(h=null)},!0),window.addEventListener("blur",()=>{const e=h;if(h=null,!e||e.event.defaultPrevented||Date.now()-e.at>K)return;const t=document.activeElement;!(t instanceof HTMLIFrameElement)||!d.has(t)||setTimeout(()=>{if(document.activeElement===t)try{d.get(t)?.postMessage({type:E,at:e.at})}catch{}},0)}))}function re(e,t){return G(),d.set(e,t),()=>{d.get(e)===t&&d.delete(e)}}const q=4;function ne(e,t){const r=t?.list??[],o=new Set(r.map(s=>s.name));try{e.postMessage({type:S,files:r.map(({name:s,width:n,height:l})=>({name:s,width:n,height:l}))})}catch{}const a=new Map,i=[];let u=0;const b=()=>{for(;u<q&&i.length>0;){const s=i.findIndex(l=>l.near),[n]=i.splice(s<0?0:s,1);u++,n.start()}},T=(s,n,l)=>{const c=t.keyOf?t.keyOf(s,n):`${s}
${n}`,p=a.get(c);if(p){if(l)for(const f of i)f.key===c&&(f.near=!0);return p}const m=new Promise(f=>{i.push({key:c,near:l,start:()=>{t.load(s,n).catch(()=>null).then(k=>{u--,k||a.delete(c),f(k),b()})}})});return a.set(c,m),b(),m};return s=>{const n=s;if(!n||n.type!==v)return!1;if(typeof n.req!="string")return!0;const l=n.req,c=typeof n.name=="string"?n.name:"",p=typeof n.px=="number"&&Number.isFinite(n.px)&&n.px>0?n.px:0;return(t&&o.has(c)?T(c,p,n.near===!0):Promise.resolve(null)).then(f=>{try{e.postMessage(f?{type:v,req:l,blob:f}:{type:v,req:l})}catch{}}),!0}}export{I as A,B as E,$ as L,V as S,Y as a,W as b,Q as c,H as d,z as e,re as f,X as g,te as h,L as i,M as j,U as l,Z as n,J as r,ne as s,ee as w};
