function n(h){let t=2166136261;for(let r=0;r<h.length;r++)t^=h.charCodeAt(r),t=Math.imul(t,16777619);return`${(t>>>0).toString(36)}.${h.length.toString(36)}`}export{n as h};
