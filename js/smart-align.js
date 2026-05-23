var vo = Object.defineProperty;
var Ao = (t, e, n) => e in t ? vo(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var bn = (t, e, n) => Ao(t, typeof e != "symbol" ? e + "" : e, n);
import { app as Ae } from "../../scripts/app.js";
/**
* @vue/shared v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Oi(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const n of t.split(",")) e[n] = 1;
  return (n) => n in e;
}
const nt = {}, Fe = [], Qt = () => {
}, Xs = () => !1, Vn = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // uppercase letter
(t.charCodeAt(2) > 122 || t.charCodeAt(2) < 97), Dn = (t) => t.startsWith("onUpdate:"), St = Object.assign, ji = (t, e) => {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}, No = Object.prototype.hasOwnProperty, Q = (t, e) => No.call(t, e), B = Array.isArray, Ye = (t) => pn(t) === "[object Map]", Co = (t) => pn(t) === "[object Set]", es = (t) => pn(t) === "[object Date]", U = (t) => typeof t == "function", pt = (t) => typeof t == "string", te = (t) => typeof t == "symbol", rt = (t) => t !== null && typeof t == "object", Js = (t) => (rt(t) || U(t)) && U(t.then) && U(t.catch), Io = Object.prototype.toString, pn = (t) => Io.call(t), Mo = (t) => pn(t).slice(8, -1), Po = (t) => pn(t) === "[object Object]", $n = (t) => pt(t) && t !== "NaN" && t[0] !== "-" && "" + parseInt(t, 10) === t, Xe = /* @__PURE__ */ Oi(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), zn = (t) => {
  const e = /* @__PURE__ */ Object.create(null);
  return (n) => e[n] || (e[n] = t(n));
}, To = /-\w/g, kt = zn(
  (t) => t.replace(To, (e) => e.slice(1).toUpperCase())
), Eo = /\B([A-Z])/g, Me = zn(
  (t) => t.replace(Eo, "-$1").toLowerCase()
), Zs = zn((t) => t.charAt(0).toUpperCase() + t.slice(1)), ii = zn(
  (t) => t ? `on${Zs(t)}` : ""
), Zt = (t, e) => !Object.is(t, e), An = (t, ...e) => {
  for (let n = 0; n < t.length; n++)
    t[n](...e);
}, Qs = (t, e, n, i = !1) => {
  Object.defineProperty(t, e, {
    configurable: !0,
    enumerable: !1,
    writable: i,
    value: n
  });
}, Fi = (t) => {
  const e = parseFloat(t);
  return isNaN(e) ? t : e;
};
let ns;
const Bn = () => ns || (ns = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Hn(t) {
  if (B(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++) {
      const i = t[n], s = pt(i) ? Ro(i) : Hn(i);
      if (s)
        for (const r in s)
          e[r] = s[r];
    }
    return e;
  } else if (pt(t) || rt(t))
    return t;
}
const Oo = /;(?![^(]*\))/g, jo = /:([^]+)/, Fo = /\/\*[^]*?\*\//g;
function Ro(t) {
  const e = {};
  return t.replace(Fo, "").split(Oo).forEach((n) => {
    if (n) {
      const i = n.split(jo);
      i.length > 1 && (e[i[0].trim()] = i[1].trim());
    }
  }), e;
}
function Le(t) {
  let e = "";
  if (pt(t))
    e = t;
  else if (B(t))
    for (let n = 0; n < t.length; n++) {
      const i = Le(t[n]);
      i && (e += i + " ");
    }
  else if (rt(t))
    for (const n in t)
      t[n] && (e += n + " ");
  return e.trim();
}
const Lo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Vo = /* @__PURE__ */ Oi(Lo);
function tr(t) {
  return !!t || t === "";
}
function Do(t, e) {
  if (t.length !== e.length) return !1;
  let n = !0;
  for (let i = 0; n && i < t.length; i++)
    n = Ri(t[i], e[i]);
  return n;
}
function Ri(t, e) {
  if (t === e) return !0;
  let n = es(t), i = es(e);
  if (n || i)
    return n && i ? t.getTime() === e.getTime() : !1;
  if (n = te(t), i = te(e), n || i)
    return t === e;
  if (n = B(t), i = B(e), n || i)
    return n && i ? Do(t, e) : !1;
  if (n = rt(t), i = rt(e), n || i) {
    if (!n || !i)
      return !1;
    const s = Object.keys(t).length, r = Object.keys(e).length;
    if (s !== r)
      return !1;
    for (const l in t) {
      const o = t.hasOwnProperty(l), c = e.hasOwnProperty(l);
      if (o && !c || !o && c || !Ri(t[l], e[l]))
        return !1;
    }
  }
  return String(t) === String(e);
}
/**
* @vue/reactivity v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let _t;
class er {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e = !1) {
    this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && _t && (_t.active ? (this.parent = _t, this.index = (_t.scopes || (_t.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let e, n;
      if (this.scopes)
        for (e = 0, n = this.scopes.length; e < n; e++)
          this.scopes[e].pause();
      for (e = 0, n = this.effects.length; e < n; e++)
        this.effects[e].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let e, n;
      if (this.scopes)
        for (e = 0, n = this.scopes.length; e < n; e++)
          this.scopes[e].resume();
      for (e = 0, n = this.effects.length; e < n; e++)
        this.effects[e].resume();
    }
  }
  run(e) {
    if (this._active) {
      const n = _t;
      try {
        return _t = this, e();
      } finally {
        _t = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = _t, _t = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (_t === this)
        _t = this.prevScope;
      else {
        let e = _t;
        for (; e; ) {
          if (e.prevScope === this) {
            e.prevScope = this.prevScope;
            break;
          }
          e = e.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(e) {
    if (this._active) {
      this._active = !1;
      let n, i;
      for (n = 0, i = this.effects.length; n < i; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, i = this.cleanups.length; n < i; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, i = this.scopes.length; n < i; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !e) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function nr(t) {
  return new er(t);
}
function ir() {
  return _t;
}
function $o(t, e = !1) {
  _t && _t.cleanups.push(t);
}
let st;
const si = /* @__PURE__ */ new WeakSet();
class sr {
  constructor(e) {
    this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, _t && (_t.active ? _t.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, si.has(this) && (si.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || or(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, is(this), lr(this);
    const e = st, n = Gt;
    st = this, Gt = !0;
    try {
      return this.fn();
    } finally {
      cr(this), st = e, Gt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let e = this.deps; e; e = e.nextDep)
        Di(e);
      this.deps = this.depsTail = void 0, is(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? si.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    gi(this) && this.run();
  }
  get dirty() {
    return gi(this);
  }
}
let rr = 0, Je, Ze;
function or(t, e = !1) {
  if (t.flags |= 8, e) {
    t.next = Ze, Ze = t;
    return;
  }
  t.next = Je, Je = t;
}
function Li() {
  rr++;
}
function Vi() {
  if (--rr > 0)
    return;
  if (Ze) {
    let e = Ze;
    for (Ze = void 0; e; ) {
      const n = e.next;
      e.next = void 0, e.flags &= -9, e = n;
    }
  }
  let t;
  for (; Je; ) {
    let e = Je;
    for (Je = void 0; e; ) {
      const n = e.next;
      if (e.next = void 0, e.flags &= -9, e.flags & 1)
        try {
          e.trigger();
        } catch (i) {
          t || (t = i);
        }
      e = n;
    }
  }
  if (t) throw t;
}
function lr(t) {
  for (let e = t.deps; e; e = e.nextDep)
    e.version = -1, e.prevActiveLink = e.dep.activeLink, e.dep.activeLink = e;
}
function cr(t) {
  let e, n = t.depsTail, i = n;
  for (; i; ) {
    const s = i.prevDep;
    i.version === -1 ? (i === n && (n = s), Di(i), zo(i)) : e = i, i.dep.activeLink = i.prevActiveLink, i.prevActiveLink = void 0, i = s;
  }
  t.deps = e, t.depsTail = n;
}
function gi(t) {
  for (let e = t.deps; e; e = e.nextDep)
    if (e.dep.version !== e.version || e.dep.computed && (ur(e.dep.computed) || e.dep.version !== e.version))
      return !0;
  return !!t._dirty;
}
function ur(t) {
  if (t.flags & 4 && !(t.flags & 16) || (t.flags &= -17, t.globalVersion === on) || (t.globalVersion = on, !t.isSSR && t.flags & 128 && (!t.deps && !t._dirty || !gi(t))))
    return;
  t.flags |= 2;
  const e = t.dep, n = st, i = Gt;
  st = t, Gt = !0;
  try {
    lr(t);
    const s = t.fn(t._value);
    (e.version === 0 || Zt(s, t._value)) && (t.flags |= 128, t._value = s, e.version++);
  } catch (s) {
    throw e.version++, s;
  } finally {
    st = n, Gt = i, cr(t), t.flags &= -3;
  }
}
function Di(t, e = !1) {
  const { dep: n, prevSub: i, nextSub: s } = t;
  if (i && (i.nextSub = s, t.prevSub = void 0), s && (s.prevSub = i, t.nextSub = void 0), n.subs === t && (n.subs = i, !i && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Di(r, !0);
  }
  !e && !--n.sc && n.map && n.map.delete(n.key);
}
function zo(t) {
  const { prevDep: e, nextDep: n } = t;
  e && (e.nextDep = n, t.prevDep = void 0), n && (n.prevDep = e, t.nextDep = void 0);
}
let Gt = !0;
const fr = [];
function ue() {
  fr.push(Gt), Gt = !1;
}
function fe() {
  const t = fr.pop();
  Gt = t === void 0 ? !0 : t;
}
function is(t) {
  const { cleanup: e } = t;
  if (t.cleanup = void 0, e) {
    const n = st;
    st = void 0;
    try {
      e();
    } finally {
      st = n;
    }
  }
}
let on = 0;
class Bo {
  constructor(e, n) {
    this.sub = e, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class $i {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e) {
    this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(e) {
    if (!st || !Gt || st === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== st)
      n = this.activeLink = new Bo(st, this), st.deps ? (n.prevDep = st.depsTail, st.depsTail.nextDep = n, st.depsTail = n) : st.deps = st.depsTail = n, ar(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const i = n.nextDep;
      i.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = i), n.prevDep = st.depsTail, n.nextDep = void 0, st.depsTail.nextDep = n, st.depsTail = n, st.deps === n && (st.deps = i);
    }
    return n;
  }
  trigger(e) {
    this.version++, on++, this.notify(e);
  }
  notify(e) {
    Li();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Vi();
    }
  }
}
function ar(t) {
  if (t.dep.sc++, t.sub.flags & 4) {
    const e = t.dep.computed;
    if (e && !t.dep.subs) {
      e.flags |= 20;
      for (let i = e.deps; i; i = i.nextDep)
        ar(i);
    }
    const n = t.dep.subs;
    n !== t && (t.prevSub = n, n && (n.nextSub = t)), t.dep.subs = t;
  }
}
const Tn = /* @__PURE__ */ new WeakMap(), Ne = /* @__PURE__ */ Symbol(
  ""
), yi = /* @__PURE__ */ Symbol(
  ""
), ln = /* @__PURE__ */ Symbol(
  ""
);
function Nt(t, e, n) {
  if (Gt && st) {
    let i = Tn.get(t);
    i || Tn.set(t, i = /* @__PURE__ */ new Map());
    let s = i.get(n);
    s || (i.set(n, s = new $i()), s.map = i, s.key = n), s.track();
  }
}
function oe(t, e, n, i, s, r) {
  const l = Tn.get(t);
  if (!l) {
    on++;
    return;
  }
  const o = (c) => {
    c && c.trigger();
  };
  if (Li(), e === "clear")
    l.forEach(o);
  else {
    const c = B(t), f = c && $n(n);
    if (c && n === "length") {
      const u = Number(i);
      l.forEach((d, y) => {
        (y === "length" || y === ln || !te(y) && y >= u) && o(d);
      });
    } else
      switch ((n !== void 0 || l.has(void 0)) && o(l.get(n)), f && o(l.get(ln)), e) {
        case "add":
          c ? f && o(l.get("length")) : (o(l.get(Ne)), Ye(t) && o(l.get(yi)));
          break;
        case "delete":
          c || (o(l.get(Ne)), Ye(t) && o(l.get(yi)));
          break;
        case "set":
          Ye(t) && o(l.get(Ne));
          break;
      }
  }
  Vi();
}
function Ho(t, e) {
  const n = Tn.get(t);
  return n && n.get(e);
}
function Pe(t) {
  const e = /* @__PURE__ */ J(t);
  return e === t ? e : (Nt(e, "iterate", ln), /* @__PURE__ */ Rt(t) ? e : e.map(Ut));
}
function kn(t) {
  return Nt(t = /* @__PURE__ */ J(t), "iterate", ln), t;
}
function Xt(t, e) {
  return /* @__PURE__ */ ae(t) ? Ve(/* @__PURE__ */ ce(t) ? Ut(e) : e) : Ut(e);
}
const ko = {
  __proto__: null,
  [Symbol.iterator]() {
    return ri(this, Symbol.iterator, (t) => Xt(this, t));
  },
  concat(...t) {
    return Pe(this).concat(
      ...t.map((e) => B(e) ? Pe(e) : e)
    );
  },
  entries() {
    return ri(this, "entries", (t) => (t[1] = Xt(this, t[1]), t));
  },
  every(t, e) {
    return ie(this, "every", t, e, void 0, arguments);
  },
  filter(t, e) {
    return ie(
      this,
      "filter",
      t,
      e,
      (n) => n.map((i) => Xt(this, i)),
      arguments
    );
  },
  find(t, e) {
    return ie(
      this,
      "find",
      t,
      e,
      (n) => Xt(this, n),
      arguments
    );
  },
  findIndex(t, e) {
    return ie(this, "findIndex", t, e, void 0, arguments);
  },
  findLast(t, e) {
    return ie(
      this,
      "findLast",
      t,
      e,
      (n) => Xt(this, n),
      arguments
    );
  },
  findLastIndex(t, e) {
    return ie(this, "findLastIndex", t, e, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(t, e) {
    return ie(this, "forEach", t, e, void 0, arguments);
  },
  includes(...t) {
    return oi(this, "includes", t);
  },
  indexOf(...t) {
    return oi(this, "indexOf", t);
  },
  join(t) {
    return Pe(this).join(t);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...t) {
    return oi(this, "lastIndexOf", t);
  },
  map(t, e) {
    return ie(this, "map", t, e, void 0, arguments);
  },
  pop() {
    return He(this, "pop");
  },
  push(...t) {
    return He(this, "push", t);
  },
  reduce(t, ...e) {
    return ss(this, "reduce", t, e);
  },
  reduceRight(t, ...e) {
    return ss(this, "reduceRight", t, e);
  },
  shift() {
    return He(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(t, e) {
    return ie(this, "some", t, e, void 0, arguments);
  },
  splice(...t) {
    return He(this, "splice", t);
  },
  toReversed() {
    return Pe(this).toReversed();
  },
  toSorted(t) {
    return Pe(this).toSorted(t);
  },
  toSpliced(...t) {
    return Pe(this).toSpliced(...t);
  },
  unshift(...t) {
    return He(this, "unshift", t);
  },
  values() {
    return ri(this, "values", (t) => Xt(this, t));
  }
};
function ri(t, e, n) {
  const i = kn(t), s = i[e]();
  return i !== t && !/* @__PURE__ */ Rt(t) && (s._next = s.next, s.next = () => {
    const r = s._next();
    return r.done || (r.value = n(r.value)), r;
  }), s;
}
const Go = Array.prototype;
function ie(t, e, n, i, s, r) {
  const l = kn(t), o = l !== t && !/* @__PURE__ */ Rt(t), c = l[e];
  if (c !== Go[e]) {
    const d = c.apply(t, r);
    return o ? Ut(d) : d;
  }
  let f = n;
  l !== t && (o ? f = function(d, y) {
    return n.call(this, Xt(t, d), y, t);
  } : n.length > 2 && (f = function(d, y) {
    return n.call(this, d, y, t);
  }));
  const u = c.call(l, f, i);
  return o && s ? s(u) : u;
}
function ss(t, e, n, i) {
  const s = kn(t), r = s !== t && !/* @__PURE__ */ Rt(t);
  let l = n, o = !1;
  s !== t && (r ? (o = i.length === 0, l = function(f, u, d) {
    return o && (o = !1, f = Xt(t, f)), n.call(this, f, Xt(t, u), d, t);
  }) : n.length > 3 && (l = function(f, u, d) {
    return n.call(this, f, u, d, t);
  }));
  const c = s[e](l, ...i);
  return o ? Xt(t, c) : c;
}
function oi(t, e, n) {
  const i = /* @__PURE__ */ J(t);
  Nt(i, "iterate", ln);
  const s = i[e](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ Un(n[0]) ? (n[0] = /* @__PURE__ */ J(n[0]), i[e](...n)) : s;
}
function He(t, e, n = []) {
  ue(), Li();
  const i = (/* @__PURE__ */ J(t))[e].apply(t, n);
  return Vi(), fe(), i;
}
const Uo = /* @__PURE__ */ Oi("__proto__,__v_isRef,__isVue"), hr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((t) => t !== "arguments" && t !== "caller").map((t) => Symbol[t]).filter(te)
);
function Ko(t) {
  te(t) || (t = String(t));
  const e = /* @__PURE__ */ J(this);
  return Nt(e, "has", t), e.hasOwnProperty(t);
}
class dr {
  constructor(e = !1, n = !1) {
    this._isReadonly = e, this._isShallow = n;
  }
  get(e, n, i) {
    if (n === "__v_skip") return e.__v_skip;
    const s = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return i === (s ? r ? nl : mr : r ? yr : gr).get(e) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(e) === Object.getPrototypeOf(i) ? e : void 0;
    const l = B(e);
    if (!s) {
      let c;
      if (l && (c = ko[n]))
        return c;
      if (n === "hasOwnProperty")
        return Ko;
    }
    const o = Reflect.get(
      e,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ ht(e) ? e : i
    );
    if ((te(n) ? hr.has(n) : Uo(n)) || (s || Nt(e, "get", n), r))
      return o;
    if (/* @__PURE__ */ ht(o)) {
      const c = l && $n(n) ? o : o.value;
      return s && rt(c) ? /* @__PURE__ */ bi(c) : c;
    }
    return rt(o) ? s ? /* @__PURE__ */ bi(o) : /* @__PURE__ */ Gn(o) : o;
  }
}
class pr extends dr {
  constructor(e = !1) {
    super(!1, e);
  }
  set(e, n, i, s) {
    let r = e[n];
    const l = B(e) && $n(n);
    if (!this._isShallow) {
      const f = /* @__PURE__ */ ae(r);
      if (!/* @__PURE__ */ Rt(i) && !/* @__PURE__ */ ae(i) && (r = /* @__PURE__ */ J(r), i = /* @__PURE__ */ J(i)), !l && /* @__PURE__ */ ht(r) && !/* @__PURE__ */ ht(i))
        return f || (r.value = i), !0;
    }
    const o = l ? Number(n) < e.length : Q(e, n), c = Reflect.set(
      e,
      n,
      i,
      /* @__PURE__ */ ht(e) ? e : s
    );
    return e === /* @__PURE__ */ J(s) && (o ? Zt(i, r) && oe(e, "set", n, i) : oe(e, "add", n, i)), c;
  }
  deleteProperty(e, n) {
    const i = Q(e, n);
    e[n];
    const s = Reflect.deleteProperty(e, n);
    return s && i && oe(e, "delete", n, void 0), s;
  }
  has(e, n) {
    const i = Reflect.has(e, n);
    return (!te(n) || !hr.has(n)) && Nt(e, "has", n), i;
  }
  ownKeys(e) {
    return Nt(
      e,
      "iterate",
      B(e) ? "length" : Ne
    ), Reflect.ownKeys(e);
  }
}
class Wo extends dr {
  constructor(e = !1) {
    super(!0, e);
  }
  set(e, n) {
    return !0;
  }
  deleteProperty(e, n) {
    return !0;
  }
}
const qo = /* @__PURE__ */ new pr(), Yo = /* @__PURE__ */ new Wo(), Xo = /* @__PURE__ */ new pr(!0);
const mi = (t) => t, wn = (t) => Reflect.getPrototypeOf(t);
function Jo(t, e, n) {
  return function(...i) {
    const s = this.__v_raw, r = /* @__PURE__ */ J(s), l = Ye(r), o = t === "entries" || t === Symbol.iterator && l, c = t === "keys" && l, f = s[t](...i), u = n ? mi : e ? Ve : Ut;
    return !e && Nt(
      r,
      "iterate",
      c ? yi : Ne
    ), St(
      // inheriting all iterator properties
      Object.create(f),
      {
        // iterator protocol
        next() {
          const { value: d, done: y } = f.next();
          return y ? { value: d, done: y } : {
            value: o ? [u(d[0]), u(d[1])] : u(d),
            done: y
          };
        }
      }
    );
  };
}
function _n(t) {
  return function(...e) {
    return t === "delete" ? !1 : t === "clear" ? void 0 : this;
  };
}
function Zo(t, e) {
  const n = {
    get(s) {
      const r = this.__v_raw, l = /* @__PURE__ */ J(r), o = /* @__PURE__ */ J(s);
      t || (Zt(s, o) && Nt(l, "get", s), Nt(l, "get", o));
      const { has: c } = wn(l), f = e ? mi : t ? Ve : Ut;
      if (c.call(l, s))
        return f(r.get(s));
      if (c.call(l, o))
        return f(r.get(o));
      r !== l && r.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !t && Nt(/* @__PURE__ */ J(s), "iterate", Ne), s.size;
    },
    has(s) {
      const r = this.__v_raw, l = /* @__PURE__ */ J(r), o = /* @__PURE__ */ J(s);
      return t || (Zt(s, o) && Nt(l, "has", s), Nt(l, "has", o)), s === o ? r.has(s) : r.has(s) || r.has(o);
    },
    forEach(s, r) {
      const l = this, o = l.__v_raw, c = /* @__PURE__ */ J(o), f = e ? mi : t ? Ve : Ut;
      return !t && Nt(c, "iterate", Ne), o.forEach((u, d) => s.call(r, f(u), f(d), l));
    }
  };
  return St(
    n,
    t ? {
      add: _n("add"),
      set: _n("set"),
      delete: _n("delete"),
      clear: _n("clear")
    } : {
      add(s) {
        const r = /* @__PURE__ */ J(this), l = wn(r), o = /* @__PURE__ */ J(s), c = !e && !/* @__PURE__ */ Rt(s) && !/* @__PURE__ */ ae(s) ? o : s;
        return l.has.call(r, c) || Zt(s, c) && l.has.call(r, s) || Zt(o, c) && l.has.call(r, o) || (r.add(c), oe(r, "add", c, c)), this;
      },
      set(s, r) {
        !e && !/* @__PURE__ */ Rt(r) && !/* @__PURE__ */ ae(r) && (r = /* @__PURE__ */ J(r));
        const l = /* @__PURE__ */ J(this), { has: o, get: c } = wn(l);
        let f = o.call(l, s);
        f || (s = /* @__PURE__ */ J(s), f = o.call(l, s));
        const u = c.call(l, s);
        return l.set(s, r), f ? Zt(r, u) && oe(l, "set", s, r) : oe(l, "add", s, r), this;
      },
      delete(s) {
        const r = /* @__PURE__ */ J(this), { has: l, get: o } = wn(r);
        let c = l.call(r, s);
        c || (s = /* @__PURE__ */ J(s), c = l.call(r, s)), o && o.call(r, s);
        const f = r.delete(s);
        return c && oe(r, "delete", s, void 0), f;
      },
      clear() {
        const s = /* @__PURE__ */ J(this), r = s.size !== 0, l = s.clear();
        return r && oe(
          s,
          "clear",
          void 0,
          void 0
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((s) => {
    n[s] = Jo(s, t, e);
  }), n;
}
function zi(t, e) {
  const n = Zo(t, e);
  return (i, s, r) => s === "__v_isReactive" ? !t : s === "__v_isReadonly" ? t : s === "__v_raw" ? i : Reflect.get(
    Q(n, s) && s in i ? n : i,
    s,
    r
  );
}
const Qo = {
  get: /* @__PURE__ */ zi(!1, !1)
}, tl = {
  get: /* @__PURE__ */ zi(!1, !0)
}, el = {
  get: /* @__PURE__ */ zi(!0, !1)
};
const gr = /* @__PURE__ */ new WeakMap(), yr = /* @__PURE__ */ new WeakMap(), mr = /* @__PURE__ */ new WeakMap(), nl = /* @__PURE__ */ new WeakMap();
function il(t) {
  switch (t) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function sl(t) {
  return t.__v_skip || !Object.isExtensible(t) ? 0 : il(Mo(t));
}
// @__NO_SIDE_EFFECTS__
function Gn(t) {
  return /* @__PURE__ */ ae(t) ? t : Bi(
    t,
    !1,
    qo,
    Qo,
    gr
  );
}
// @__NO_SIDE_EFFECTS__
function rl(t) {
  return Bi(
    t,
    !1,
    Xo,
    tl,
    yr
  );
}
// @__NO_SIDE_EFFECTS__
function bi(t) {
  return Bi(
    t,
    !0,
    Yo,
    el,
    mr
  );
}
function Bi(t, e, n, i, s) {
  if (!rt(t) || t.__v_raw && !(e && t.__v_isReactive))
    return t;
  const r = sl(t);
  if (r === 0)
    return t;
  const l = s.get(t);
  if (l)
    return l;
  const o = new Proxy(
    t,
    r === 2 ? i : n
  );
  return s.set(t, o), o;
}
// @__NO_SIDE_EFFECTS__
function ce(t) {
  return /* @__PURE__ */ ae(t) ? /* @__PURE__ */ ce(t.__v_raw) : !!(t && t.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function ae(t) {
  return !!(t && t.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Rt(t) {
  return !!(t && t.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Un(t) {
  return t ? !!t.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function J(t) {
  const e = t && t.__v_raw;
  return e ? /* @__PURE__ */ J(e) : t;
}
function Hi(t) {
  return !Q(t, "__v_skip") && Object.isExtensible(t) && Qs(t, "__v_skip", !0), t;
}
const Ut = (t) => rt(t) ? /* @__PURE__ */ Gn(t) : t, Ve = (t) => rt(t) ? /* @__PURE__ */ bi(t) : t;
// @__NO_SIDE_EFFECTS__
function ht(t) {
  return t ? t.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Nn(t) {
  return ol(t, !1);
}
function ol(t, e) {
  return /* @__PURE__ */ ht(t) ? t : new ll(t, e);
}
class ll {
  constructor(e, n) {
    this.dep = new $i(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? e : /* @__PURE__ */ J(e), this._value = n ? e : Ut(e), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(e) {
    const n = this._rawValue, i = this.__v_isShallow || /* @__PURE__ */ Rt(e) || /* @__PURE__ */ ae(e);
    e = i ? e : /* @__PURE__ */ J(e), Zt(e, n) && (this._rawValue = e, this._value = i ? e : Ut(e), this.dep.trigger());
  }
}
function me(t) {
  return /* @__PURE__ */ ht(t) ? t.value : t;
}
const cl = {
  get: (t, e, n) => e === "__v_raw" ? t : me(Reflect.get(t, e, n)),
  set: (t, e, n, i) => {
    const s = t[e];
    return /* @__PURE__ */ ht(s) && !/* @__PURE__ */ ht(n) ? (s.value = n, !0) : Reflect.set(t, e, n, i);
  }
};
function br(t) {
  return /* @__PURE__ */ ce(t) ? t : new Proxy(t, cl);
}
// @__NO_SIDE_EFFECTS__
function ul(t) {
  const e = B(t) ? new Array(t.length) : {};
  for (const n in t)
    e[n] = al(t, n);
  return e;
}
class fl {
  constructor(e, n, i) {
    this._object = e, this._defaultValue = i, this.__v_isRef = !0, this._value = void 0, this._key = te(n) ? n : String(n), this._raw = /* @__PURE__ */ J(e);
    let s = !0, r = e;
    if (!B(e) || te(this._key) || !$n(this._key))
      do
        s = !/* @__PURE__ */ Un(r) || /* @__PURE__ */ Rt(r);
      while (s && (r = r.__v_raw));
    this._shallow = s;
  }
  get value() {
    let e = this._object[this._key];
    return this._shallow && (e = me(e)), this._value = e === void 0 ? this._defaultValue : e;
  }
  set value(e) {
    if (this._shallow && /* @__PURE__ */ ht(this._raw[this._key])) {
      const n = this._object[this._key];
      if (/* @__PURE__ */ ht(n)) {
        n.value = e;
        return;
      }
    }
    this._object[this._key] = e;
  }
  get dep() {
    return Ho(this._raw, this._key);
  }
}
function al(t, e, n) {
  return new fl(t, e, n);
}
class hl {
  constructor(e, n, i) {
    this.fn = e, this.setter = n, this._value = void 0, this.dep = new $i(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = on - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = i;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    st !== this)
      return or(this, !0), !0;
  }
  get value() {
    const e = this.dep.track();
    return ur(this), e && (e.version = this.dep.version), this._value;
  }
  set value(e) {
    this.setter && this.setter(e);
  }
}
// @__NO_SIDE_EFFECTS__
function dl(t, e, n = !1) {
  let i, s;
  return U(t) ? i = t : (i = t.get, s = t.set), new hl(i, s, n);
}
const xn = {}, En = /* @__PURE__ */ new WeakMap();
let ve;
function pl(t, e = !1, n = ve) {
  if (n) {
    let i = En.get(n);
    i || En.set(n, i = []), i.push(t);
  }
}
function gl(t, e, n = nt) {
  const { immediate: i, deep: s, once: r, scheduler: l, augmentJob: o, call: c } = n, f = (T) => s ? T : /* @__PURE__ */ Rt(T) || s === !1 || s === 0 ? le(T, 1) : le(T);
  let u, d, y, g, v = !1, A = !1;
  if (/* @__PURE__ */ ht(t) ? (d = () => t.value, v = /* @__PURE__ */ Rt(t)) : /* @__PURE__ */ ce(t) ? (d = () => f(t), v = !0) : B(t) ? (A = !0, v = t.some((T) => /* @__PURE__ */ ce(T) || /* @__PURE__ */ Rt(T)), d = () => t.map((T) => {
    if (/* @__PURE__ */ ht(T))
      return T.value;
    if (/* @__PURE__ */ ce(T))
      return f(T);
    if (U(T))
      return c ? c(T, 2) : T();
  })) : U(t) ? e ? d = c ? () => c(t, 2) : t : d = () => {
    if (y) {
      ue();
      try {
        y();
      } finally {
        fe();
      }
    }
    const T = ve;
    ve = u;
    try {
      return c ? c(t, 3, [g]) : t(g);
    } finally {
      ve = T;
    }
  } : d = Qt, e && s) {
    const T = d, K = s === !0 ? 1 / 0 : s;
    d = () => le(T(), K);
  }
  const D = ir(), E = () => {
    u.stop(), D && D.active && ji(D.effects, u);
  };
  if (r && e) {
    const T = e;
    e = (...K) => {
      T(...K), E();
    };
  }
  let P = A ? new Array(t.length).fill(xn) : xn;
  const z = (T) => {
    if (!(!(u.flags & 1) || !u.dirty && !T))
      if (e) {
        const K = u.run();
        if (s || v || (A ? K.some((bt, ut) => Zt(bt, P[ut])) : Zt(K, P))) {
          y && y();
          const bt = ve;
          ve = u;
          try {
            const ut = [
              K,
              // pass undefined as the old value when it's changed for the first time
              P === xn ? void 0 : A && P[0] === xn ? [] : P,
              g
            ];
            P = K, c ? c(e, 3, ut) : (
              // @ts-expect-error
              e(...ut)
            );
          } finally {
            ve = bt;
          }
        }
      } else
        u.run();
  };
  return o && o(z), u = new sr(d), u.scheduler = l ? () => l(z, !1) : z, g = (T) => pl(T, !1, u), y = u.onStop = () => {
    const T = En.get(u);
    if (T) {
      if (c)
        c(T, 4);
      else
        for (const K of T) K();
      En.delete(u);
    }
  }, e ? i ? z(!0) : P = u.run() : l ? l(z.bind(null, !0), !0) : u.run(), E.pause = u.pause.bind(u), E.resume = u.resume.bind(u), E.stop = E, E;
}
function le(t, e = 1 / 0, n) {
  if (e <= 0 || !rt(t) || t.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(t) || 0) >= e))
    return t;
  if (n.set(t, e), e--, /* @__PURE__ */ ht(t))
    le(t.value, e, n);
  else if (B(t))
    for (let i = 0; i < t.length; i++)
      le(t[i], e, n);
  else if (Co(t) || Ye(t))
    t.forEach((i) => {
      le(i, e, n);
    });
  else if (Po(t)) {
    for (const i in t)
      le(t[i], e, n);
    for (const i of Object.getOwnPropertySymbols(t))
      Object.prototype.propertyIsEnumerable.call(t, i) && le(t[i], e, n);
  }
  return t;
}
/**
* @vue/runtime-core v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function gn(t, e, n, i) {
  try {
    return i ? t(...i) : t();
  } catch (s) {
    Kn(s, e, n);
  }
}
function ee(t, e, n, i) {
  if (U(t)) {
    const s = gn(t, e, n, i);
    return s && Js(s) && s.catch((r) => {
      Kn(r, e, n);
    }), s;
  }
  if (B(t)) {
    const s = [];
    for (let r = 0; r < t.length; r++)
      s.push(ee(t[r], e, n, i));
    return s;
  }
}
function Kn(t, e, n, i = !0) {
  const s = e ? e.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: l } = e && e.appContext.config || nt;
  if (e) {
    let o = e.parent;
    const c = e.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const u = o.ec;
      if (u) {
        for (let d = 0; d < u.length; d++)
          if (u[d](t, c, f) === !1)
            return;
      }
      o = o.parent;
    }
    if (r) {
      ue(), gn(r, null, 10, [
        t,
        c,
        f
      ]), fe();
      return;
    }
  }
  yl(t, n, s, i, l);
}
function yl(t, e, n, i = !0, s = !1) {
  if (s)
    throw t;
  console.error(t);
}
const It = [];
let Yt = -1;
const Re = [];
let ye = null, Oe = 0;
const wr = /* @__PURE__ */ Promise.resolve();
let On = null;
function _r(t) {
  const e = On || wr;
  return t ? e.then(this ? t.bind(this) : t) : e;
}
function ml(t) {
  let e = Yt + 1, n = It.length;
  for (; e < n; ) {
    const i = e + n >>> 1, s = It[i], r = cn(s);
    r < t || r === t && s.flags & 2 ? e = i + 1 : n = i;
  }
  return e;
}
function ki(t) {
  if (!(t.flags & 1)) {
    const e = cn(t), n = It[It.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(t.flags & 2) && e >= cn(n) ? It.push(t) : It.splice(ml(e), 0, t), t.flags |= 1, xr();
  }
}
function xr() {
  On || (On = wr.then(vr));
}
function bl(t) {
  B(t) ? Re.push(...t) : ye && t.id === -1 ? ye.splice(Oe + 1, 0, t) : t.flags & 1 || (Re.push(t), t.flags |= 1), xr();
}
function rs(t, e, n = Yt + 1) {
  for (; n < It.length; n++) {
    const i = It[n];
    if (i && i.flags & 2) {
      if (t && i.id !== t.uid)
        continue;
      It.splice(n, 1), n--, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Sr(t) {
  if (Re.length) {
    const e = [...new Set(Re)].sort(
      (n, i) => cn(n) - cn(i)
    );
    if (Re.length = 0, ye) {
      ye.push(...e);
      return;
    }
    for (ye = e, Oe = 0; Oe < ye.length; Oe++) {
      const n = ye[Oe];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    ye = null, Oe = 0;
  }
}
const cn = (t) => t.id == null ? t.flags & 2 ? -1 : 1 / 0 : t.id;
function vr(t) {
  try {
    for (Yt = 0; Yt < It.length; Yt++) {
      const e = It[Yt];
      e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), gn(
        e,
        e.i,
        e.i ? 15 : 14
      ), e.flags & 4 || (e.flags &= -2));
    }
  } finally {
    for (; Yt < It.length; Yt++) {
      const e = It[Yt];
      e && (e.flags &= -2);
    }
    Yt = -1, It.length = 0, Sr(), On = null, (It.length || Re.length) && vr();
  }
}
let Bt = null, Ar = null;
function jn(t) {
  const e = Bt;
  return Bt = t, Ar = t && t.type.__scopeId || null, e;
}
function wl(t, e = Bt, n) {
  if (!e || t._n)
    return t;
  const i = (...s) => {
    i._d && ms(-1);
    const r = jn(e);
    let l;
    try {
      l = t(...s);
    } finally {
      jn(r), i._d && ms(1);
    }
    return l;
  };
  return i._n = !0, i._c = !0, i._d = !0, i;
}
function os(t, e) {
  if (Bt === null)
    return t;
  const n = Zn(Bt), i = t.dirs || (t.dirs = []);
  for (let s = 0; s < e.length; s++) {
    let [r, l, o, c = nt] = e[s];
    r && (U(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && le(l), i.push({
      dir: r,
      instance: n,
      value: l,
      oldValue: void 0,
      arg: o,
      modifiers: c
    }));
  }
  return t;
}
function we(t, e, n, i) {
  const s = t.dirs, r = e && e.dirs;
  for (let l = 0; l < s.length; l++) {
    const o = s[l];
    r && (o.oldValue = r[l].value);
    let c = o.dir[i];
    c && (ue(), ee(c, n, 8, [
      t.el,
      o,
      t,
      e
    ]), fe());
  }
}
function _l(t, e) {
  if (Mt) {
    let n = Mt.provides;
    const i = Mt.parent && Mt.parent.provides;
    i === n && (n = Mt.provides = Object.create(i)), n[t] = e;
  }
}
function Qe(t, e, n = !1) {
  const i = Zr();
  if (i || Ce) {
    let s = Ce ? Ce._context.provides : i ? i.parent == null || i.ce ? i.vnode.appContext && i.vnode.appContext.provides : i.parent.provides : void 0;
    if (s && t in s)
      return s[t];
    if (arguments.length > 1)
      return n && U(e) ? e.call(i && i.proxy) : e;
  }
}
function xl() {
  return !!(Zr() || Ce);
}
const Sl = /* @__PURE__ */ Symbol.for("v-scx"), vl = () => Qe(Sl);
function Cn(t, e, n) {
  return Nr(t, e, n);
}
function Nr(t, e, n = nt) {
  const { immediate: i, deep: s, flush: r, once: l } = n, o = St({}, n), c = e && i || !e && r !== "post";
  let f;
  if (fn) {
    if (r === "sync") {
      const g = vl();
      f = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!c) {
      const g = () => {
      };
      return g.stop = Qt, g.resume = Qt, g.pause = Qt, g;
    }
  }
  const u = Mt;
  o.call = (g, v, A) => ee(g, u, v, A);
  let d = !1;
  r === "post" ? o.scheduler = (g) => {
    Tt(g, u && u.suspense);
  } : r !== "sync" && (d = !0, o.scheduler = (g, v) => {
    v ? g() : ki(g);
  }), o.augmentJob = (g) => {
    e && (g.flags |= 4), d && (g.flags |= 2, u && (g.id = u.uid, g.i = u));
  };
  const y = gl(t, e, o);
  return fn && (f ? f.push(y) : c && y()), y;
}
function Al(t, e, n) {
  const i = this.proxy, s = pt(t) ? t.includes(".") ? Cr(i, t) : () => i[t] : t.bind(i, i);
  let r;
  U(e) ? r = e : (r = e.handler, n = e);
  const l = yn(this), o = Nr(s, r.bind(i), n);
  return l(), o;
}
function Cr(t, e) {
  const n = e.split(".");
  return () => {
    let i = t;
    for (let s = 0; s < n.length && i; s++)
      i = i[n[s]];
    return i;
  };
}
const Nl = /* @__PURE__ */ Symbol("_vte"), Cl = (t) => t.__isTeleport, Il = /* @__PURE__ */ Symbol("_leaveCb");
function Gi(t, e) {
  t.shapeFlag & 6 && t.component ? (t.transition = e, Gi(t.component.subTree, e)) : t.shapeFlag & 128 ? (t.ssContent.transition = e.clone(t.ssContent), t.ssFallback.transition = e.clone(t.ssFallback)) : t.transition = e;
}
// @__NO_SIDE_EFFECTS__
function Wn(t, e) {
  return U(t) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    St({ name: t.name }, e, { setup: t })
  ) : t;
}
function Ir(t) {
  t.ids = [t.ids[0] + t.ids[2]++ + "-", 0, 0];
}
function ls(t, e) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(t, e)) && !n.configurable);
}
const Fn = /* @__PURE__ */ new WeakMap();
function tn(t, e, n, i, s = !1) {
  if (B(t)) {
    t.forEach(
      (A, D) => tn(
        A,
        e && (B(e) ? e[D] : e),
        n,
        i,
        s
      )
    );
    return;
  }
  if (en(i) && !s) {
    i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && tn(t, e, n, i.component.subTree);
    return;
  }
  const r = i.shapeFlag & 4 ? Zn(i.component) : i.el, l = s ? null : r, { i: o, r: c } = t, f = e && e.r, u = o.refs === nt ? o.refs = {} : o.refs, d = o.setupState, y = /* @__PURE__ */ J(d), g = d === nt ? Xs : (A) => ls(u, A) ? !1 : Q(y, A), v = (A, D) => !(D && ls(u, D));
  if (f != null && f !== c) {
    if (cs(e), pt(f))
      u[f] = null, g(f) && (d[f] = null);
    else if (/* @__PURE__ */ ht(f)) {
      const A = e;
      v(f, A.k) && (f.value = null), A.k && (u[A.k] = null);
    }
  }
  if (U(c))
    gn(c, o, 12, [l, u]);
  else {
    const A = pt(c), D = /* @__PURE__ */ ht(c);
    if (A || D) {
      const E = () => {
        if (t.f) {
          const P = A ? g(c) ? d[c] : u[c] : v() || !t.k ? c.value : u[t.k];
          if (s)
            B(P) && ji(P, r);
          else if (B(P))
            P.includes(r) || P.push(r);
          else if (A)
            u[c] = [r], g(c) && (d[c] = u[c]);
          else {
            const z = [r];
            v(c, t.k) && (c.value = z), t.k && (u[t.k] = z);
          }
        } else A ? (u[c] = l, g(c) && (d[c] = l)) : D && (v(c, t.k) && (c.value = l), t.k && (u[t.k] = l));
      };
      if (l) {
        const P = () => {
          E(), Fn.delete(t);
        };
        P.id = -1, Fn.set(t, P), Tt(P, n);
      } else
        cs(t), E();
    }
  }
}
function cs(t) {
  const e = Fn.get(t);
  e && (e.flags |= 8, Fn.delete(t));
}
Bn().requestIdleCallback;
Bn().cancelIdleCallback;
const en = (t) => !!t.type.__asyncLoader, Mr = (t) => t.type.__isKeepAlive;
function Ml(t, e) {
  Pr(t, "a", e);
}
function Pl(t, e) {
  Pr(t, "da", e);
}
function Pr(t, e, n = Mt) {
  const i = t.__wdc || (t.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return t();
  });
  if (qn(e, i, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      Mr(s.parent.vnode) && Tl(i, e, n, s), s = s.parent;
  }
}
function Tl(t, e, n, i) {
  const s = qn(
    e,
    t,
    i,
    !0
    /* prepend */
  );
  Yn(() => {
    ji(i[e], s);
  }, n);
}
function qn(t, e, n = Mt, i = !1) {
  if (n) {
    const s = n[t] || (n[t] = []), r = e.__weh || (e.__weh = (...l) => {
      ue();
      const o = yn(n), c = ee(e, n, t, l);
      return o(), fe(), c;
    });
    return i ? s.unshift(r) : s.push(r), r;
  }
}
const de = (t) => (e, n = Mt) => {
  (!fn || t === "sp") && qn(t, (...i) => e(...i), n);
}, El = de("bm"), Ui = de("m"), Ol = de(
  "bu"
), jl = de("u"), Fl = de(
  "bum"
), Yn = de("um"), Rl = de(
  "sp"
), Ll = de("rtg"), Vl = de("rtc");
function Dl(t, e = Mt) {
  qn("ec", t, e);
}
const $l = /* @__PURE__ */ Symbol.for("v-ndc");
function Tr(t, e, n, i) {
  let s;
  const r = n, l = B(t);
  if (l || pt(t)) {
    const o = l && /* @__PURE__ */ ce(t);
    let c = !1, f = !1;
    o && (c = !/* @__PURE__ */ Rt(t), f = /* @__PURE__ */ ae(t), t = kn(t)), s = new Array(t.length);
    for (let u = 0, d = t.length; u < d; u++)
      s[u] = e(
        c ? f ? Ve(Ut(t[u])) : Ut(t[u]) : t[u],
        u,
        void 0,
        r
      );
  } else if (typeof t == "number") {
    s = new Array(t);
    for (let o = 0; o < t; o++)
      s[o] = e(o + 1, o, void 0, r);
  } else if (rt(t))
    if (t[Symbol.iterator])
      s = Array.from(
        t,
        (o, c) => e(o, c, void 0, r)
      );
    else {
      const o = Object.keys(t);
      s = new Array(o.length);
      for (let c = 0, f = o.length; c < f; c++) {
        const u = o[c];
        s[c] = e(t[u], u, c, r);
      }
    }
  else
    s = [];
  return s;
}
const wi = (t) => t ? Qr(t) ? Zn(t) : wi(t.parent) : null, nn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ St(/* @__PURE__ */ Object.create(null), {
    $: (t) => t,
    $el: (t) => t.vnode.el,
    $data: (t) => t.data,
    $props: (t) => t.props,
    $attrs: (t) => t.attrs,
    $slots: (t) => t.slots,
    $refs: (t) => t.refs,
    $parent: (t) => wi(t.parent),
    $root: (t) => wi(t.root),
    $host: (t) => t.ce,
    $emit: (t) => t.emit,
    $options: (t) => Or(t),
    $forceUpdate: (t) => t.f || (t.f = () => {
      ki(t.update);
    }),
    $nextTick: (t) => t.n || (t.n = _r.bind(t.proxy)),
    $watch: (t) => Al.bind(t)
  })
), li = (t, e) => t !== nt && !t.__isScriptSetup && Q(t, e), zl = {
  get({ _: t }, e) {
    if (e === "__v_skip")
      return !0;
    const { ctx: n, setupState: i, data: s, props: r, accessCache: l, type: o, appContext: c } = t;
    if (e[0] !== "$") {
      const y = l[e];
      if (y !== void 0)
        switch (y) {
          case 1:
            return i[e];
          case 2:
            return s[e];
          case 4:
            return n[e];
          case 3:
            return r[e];
        }
      else {
        if (li(i, e))
          return l[e] = 1, i[e];
        if (s !== nt && Q(s, e))
          return l[e] = 2, s[e];
        if (Q(r, e))
          return l[e] = 3, r[e];
        if (n !== nt && Q(n, e))
          return l[e] = 4, n[e];
        _i && (l[e] = 0);
      }
    }
    const f = nn[e];
    let u, d;
    if (f)
      return e === "$attrs" && Nt(t.attrs, "get", ""), f(t);
    if (
      // css module (injected by vue-loader)
      (u = o.__cssModules) && (u = u[e])
    )
      return u;
    if (n !== nt && Q(n, e))
      return l[e] = 4, n[e];
    if (
      // global properties
      d = c.config.globalProperties, Q(d, e)
    )
      return d[e];
  },
  set({ _: t }, e, n) {
    const { data: i, setupState: s, ctx: r } = t;
    return li(s, e) ? (s[e] = n, !0) : i !== nt && Q(i, e) ? (i[e] = n, !0) : Q(t.props, e) || e[0] === "$" && e.slice(1) in t ? !1 : (r[e] = n, !0);
  },
  has({
    _: { data: t, setupState: e, accessCache: n, ctx: i, appContext: s, props: r, type: l }
  }, o) {
    let c;
    return !!(n[o] || t !== nt && o[0] !== "$" && Q(t, o) || li(e, o) || Q(r, o) || Q(i, o) || Q(nn, o) || Q(s.config.globalProperties, o) || (c = l.__cssModules) && c[o]);
  },
  defineProperty(t, e, n) {
    return n.get != null ? t._.accessCache[e] = 0 : Q(n, "value") && this.set(t, e, n.value, null), Reflect.defineProperty(t, e, n);
  }
};
function us(t) {
  return B(t) ? t.reduce(
    (e, n) => (e[n] = null, e),
    {}
  ) : t;
}
let _i = !0;
function Bl(t) {
  const e = Or(t), n = t.proxy, i = t.ctx;
  _i = !1, e.beforeCreate && fs(e.beforeCreate, t, "bc");
  const {
    // state
    data: s,
    computed: r,
    methods: l,
    watch: o,
    provide: c,
    inject: f,
    // lifecycle
    created: u,
    beforeMount: d,
    mounted: y,
    beforeUpdate: g,
    updated: v,
    activated: A,
    deactivated: D,
    beforeDestroy: E,
    beforeUnmount: P,
    destroyed: z,
    unmounted: T,
    render: K,
    renderTracked: bt,
    renderTriggered: ut,
    errorCaptured: H,
    serverPrefetch: k,
    // public API
    expose: X,
    inheritAttrs: yt,
    // assets
    components: dt,
    directives: ot,
    filters: Kt
  } = e;
  if (f && Hl(f, i, null), l)
    for (const G in l) {
      const q = l[G];
      U(q) && (i[G] = q.bind(n));
    }
  if (s) {
    const G = s.call(n, n);
    rt(G) && (t.data = /* @__PURE__ */ Gn(G));
  }
  if (_i = !0, r)
    for (const G in r) {
      const q = r[G], p = U(q) ? q.bind(n, n) : U(q.get) ? q.get.bind(n, n) : Qt, S = !U(q) && U(q.set) ? q.set.bind(n) : Qt, j = an({
        get: p,
        set: S
      });
      Object.defineProperty(i, G, {
        enumerable: !0,
        configurable: !0,
        get: () => j.value,
        set: (O) => j.value = O
      });
    }
  if (o)
    for (const G in o)
      Er(o[G], i, n, G);
  if (c) {
    const G = U(c) ? c.call(n) : c;
    Reflect.ownKeys(G).forEach((q) => {
      _l(q, G[q]);
    });
  }
  u && fs(u, t, "c");
  function it(G, q) {
    B(q) ? q.forEach((p) => G(p.bind(n))) : q && G(q.bind(n));
  }
  if (it(El, d), it(Ui, y), it(Ol, g), it(jl, v), it(Ml, A), it(Pl, D), it(Dl, H), it(Vl, bt), it(Ll, ut), it(Fl, P), it(Yn, T), it(Rl, k), B(X))
    if (X.length) {
      const G = t.exposed || (t.exposed = {});
      X.forEach((q) => {
        Object.defineProperty(G, q, {
          get: () => n[q],
          set: (p) => n[q] = p,
          enumerable: !0
        });
      });
    } else t.exposed || (t.exposed = {});
  K && t.render === Qt && (t.render = K), yt != null && (t.inheritAttrs = yt), dt && (t.components = dt), ot && (t.directives = ot), k && Ir(t);
}
function Hl(t, e, n = Qt) {
  B(t) && (t = xi(t));
  for (const i in t) {
    const s = t[i];
    let r;
    rt(s) ? "default" in s ? r = Qe(
      s.from || i,
      s.default,
      !0
    ) : r = Qe(s.from || i) : r = Qe(s), /* @__PURE__ */ ht(r) ? Object.defineProperty(e, i, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (l) => r.value = l
    }) : e[i] = r;
  }
}
function fs(t, e, n) {
  ee(
    B(t) ? t.map((i) => i.bind(e.proxy)) : t.bind(e.proxy),
    e,
    n
  );
}
function Er(t, e, n, i) {
  let s = i.includes(".") ? Cr(n, i) : () => n[i];
  if (pt(t)) {
    const r = e[t];
    U(r) && Cn(s, r);
  } else if (U(t))
    Cn(s, t.bind(n));
  else if (rt(t))
    if (B(t))
      t.forEach((r) => Er(r, e, n, i));
    else {
      const r = U(t.handler) ? t.handler.bind(n) : e[t.handler];
      U(r) && Cn(s, r, t);
    }
}
function Or(t) {
  const e = t.type, { mixins: n, extends: i } = e, {
    mixins: s,
    optionsCache: r,
    config: { optionMergeStrategies: l }
  } = t.appContext, o = r.get(e);
  let c;
  return o ? c = o : !s.length && !n && !i ? c = e : (c = {}, s.length && s.forEach(
    (f) => Rn(c, f, l, !0)
  ), Rn(c, e, l)), rt(e) && r.set(e, c), c;
}
function Rn(t, e, n, i = !1) {
  const { mixins: s, extends: r } = e;
  r && Rn(t, r, n, !0), s && s.forEach(
    (l) => Rn(t, l, n, !0)
  );
  for (const l in e)
    if (!(i && l === "expose")) {
      const o = kl[l] || n && n[l];
      t[l] = o ? o(t[l], e[l]) : e[l];
    }
  return t;
}
const kl = {
  data: as,
  props: hs,
  emits: hs,
  // objects
  methods: Ke,
  computed: Ke,
  // lifecycle
  beforeCreate: Ct,
  created: Ct,
  beforeMount: Ct,
  mounted: Ct,
  beforeUpdate: Ct,
  updated: Ct,
  beforeDestroy: Ct,
  beforeUnmount: Ct,
  destroyed: Ct,
  unmounted: Ct,
  activated: Ct,
  deactivated: Ct,
  errorCaptured: Ct,
  serverPrefetch: Ct,
  // assets
  components: Ke,
  directives: Ke,
  // watch
  watch: Ul,
  // provide / inject
  provide: as,
  inject: Gl
};
function as(t, e) {
  return e ? t ? function() {
    return St(
      U(t) ? t.call(this, this) : t,
      U(e) ? e.call(this, this) : e
    );
  } : e : t;
}
function Gl(t, e) {
  return Ke(xi(t), xi(e));
}
function xi(t) {
  if (B(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++)
      e[t[n]] = t[n];
    return e;
  }
  return t;
}
function Ct(t, e) {
  return t ? [...new Set([].concat(t, e))] : e;
}
function Ke(t, e) {
  return t ? St(/* @__PURE__ */ Object.create(null), t, e) : e;
}
function hs(t, e) {
  return t ? B(t) && B(e) ? [.../* @__PURE__ */ new Set([...t, ...e])] : St(
    /* @__PURE__ */ Object.create(null),
    us(t),
    us(e ?? {})
  ) : e;
}
function Ul(t, e) {
  if (!t) return e;
  if (!e) return t;
  const n = St(/* @__PURE__ */ Object.create(null), t);
  for (const i in e)
    n[i] = Ct(t[i], e[i]);
  return n;
}
function jr() {
  return {
    app: null,
    config: {
      isNativeTag: Xs,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Kl = 0;
function Wl(t, e) {
  return function(i, s = null) {
    U(i) || (i = St({}, i)), s != null && !rt(s) && (s = null);
    const r = jr(), l = /* @__PURE__ */ new WeakSet(), o = [];
    let c = !1;
    const f = r.app = {
      _uid: Kl++,
      _component: i,
      _props: s,
      _container: null,
      _context: r,
      _instance: null,
      version: Cc,
      get config() {
        return r.config;
      },
      set config(u) {
      },
      use(u, ...d) {
        return l.has(u) || (u && U(u.install) ? (l.add(u), u.install(f, ...d)) : U(u) && (l.add(u), u(f, ...d))), f;
      },
      mixin(u) {
        return r.mixins.includes(u) || r.mixins.push(u), f;
      },
      component(u, d) {
        return d ? (r.components[u] = d, f) : r.components[u];
      },
      directive(u, d) {
        return d ? (r.directives[u] = d, f) : r.directives[u];
      },
      mount(u, d, y) {
        if (!c) {
          const g = f._ceVNode || Ht(i, s);
          return g.appContext = r, y === !0 ? y = "svg" : y === !1 && (y = void 0), t(g, u, y), c = !0, f._container = u, u.__vue_app__ = f, Zn(g.component);
        }
      },
      onUnmount(u) {
        o.push(u);
      },
      unmount() {
        c && (ee(
          o,
          f._instance,
          16
        ), t(null, f._container), delete f._container.__vue_app__);
      },
      provide(u, d) {
        return r.provides[u] = d, f;
      },
      runWithContext(u) {
        const d = Ce;
        Ce = f;
        try {
          return u();
        } finally {
          Ce = d;
        }
      }
    };
    return f;
  };
}
let Ce = null;
const ql = (t, e) => e === "modelValue" || e === "model-value" ? t.modelModifiers : t[`${e}Modifiers`] || t[`${kt(e)}Modifiers`] || t[`${Me(e)}Modifiers`];
function Yl(t, e, ...n) {
  if (t.isUnmounted) return;
  const i = t.vnode.props || nt;
  let s = n;
  const r = e.startsWith("update:"), l = r && ql(i, e.slice(7));
  l && (l.trim && (s = n.map((u) => pt(u) ? u.trim() : u)), l.number && (s = n.map(Fi)));
  let o, c = i[o = ii(e)] || // also try camelCase event handler (#2249)
  i[o = ii(kt(e))];
  !c && r && (c = i[o = ii(Me(e))]), c && ee(
    c,
    t,
    6,
    s
  );
  const f = i[o + "Once"];
  if (f) {
    if (!t.emitted)
      t.emitted = {};
    else if (t.emitted[o])
      return;
    t.emitted[o] = !0, ee(
      f,
      t,
      6,
      s
    );
  }
}
const Xl = /* @__PURE__ */ new WeakMap();
function Fr(t, e, n = !1) {
  const i = n ? Xl : e.emitsCache, s = i.get(t);
  if (s !== void 0)
    return s;
  const r = t.emits;
  let l = {}, o = !1;
  if (!U(t)) {
    const c = (f) => {
      const u = Fr(f, e, !0);
      u && (o = !0, St(l, u));
    };
    !n && e.mixins.length && e.mixins.forEach(c), t.extends && c(t.extends), t.mixins && t.mixins.forEach(c);
  }
  return !r && !o ? (rt(t) && i.set(t, null), null) : (B(r) ? r.forEach((c) => l[c] = null) : St(l, r), rt(t) && i.set(t, l), l);
}
function Xn(t, e) {
  return !t || !Vn(e) ? !1 : (e = e.slice(2).replace(/Once$/, ""), Q(t, e[0].toLowerCase() + e.slice(1)) || Q(t, Me(e)) || Q(t, e));
}
function ds(t) {
  const {
    type: e,
    vnode: n,
    proxy: i,
    withProxy: s,
    propsOptions: [r],
    slots: l,
    attrs: o,
    emit: c,
    render: f,
    renderCache: u,
    props: d,
    data: y,
    setupState: g,
    ctx: v,
    inheritAttrs: A
  } = t, D = jn(t);
  let E, P;
  try {
    if (n.shapeFlag & 4) {
      const T = s || i, K = T;
      E = Jt(
        f.call(
          K,
          T,
          u,
          d,
          g,
          y,
          v
        )
      ), P = o;
    } else {
      const T = e;
      E = Jt(
        T.length > 1 ? T(
          d,
          { attrs: o, slots: l, emit: c }
        ) : T(
          d,
          null
        )
      ), P = e.props ? o : Jl(o);
    }
  } catch (T) {
    sn.length = 0, Kn(T, t, 1), E = Ht(be);
  }
  let z = E;
  if (P && A !== !1) {
    const T = Object.keys(P), { shapeFlag: K } = z;
    T.length && K & 7 && (r && T.some(Dn) && (P = Zl(
      P,
      r
    )), z = De(z, P, !1, !0));
  }
  return n.dirs && (z = De(z, null, !1, !0), z.dirs = z.dirs ? z.dirs.concat(n.dirs) : n.dirs), n.transition && Gi(z, n.transition), E = z, jn(D), E;
}
const Jl = (t) => {
  let e;
  for (const n in t)
    (n === "class" || n === "style" || Vn(n)) && ((e || (e = {}))[n] = t[n]);
  return e;
}, Zl = (t, e) => {
  const n = {};
  for (const i in t)
    (!Dn(i) || !(i.slice(9) in e)) && (n[i] = t[i]);
  return n;
};
function Ql(t, e, n) {
  const { props: i, children: s, component: r } = t, { props: l, children: o, patchFlag: c } = e, f = r.emitsOptions;
  if (e.dirs || e.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return i ? ps(i, l, f) : !!l;
    if (c & 8) {
      const u = e.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        const y = u[d];
        if (Rr(l, i, y) && !Xn(f, y))
          return !0;
      }
    }
  } else
    return (s || o) && (!o || !o.$stable) ? !0 : i === l ? !1 : i ? l ? ps(i, l, f) : !0 : !!l;
  return !1;
}
function ps(t, e, n) {
  const i = Object.keys(e);
  if (i.length !== Object.keys(t).length)
    return !0;
  for (let s = 0; s < i.length; s++) {
    const r = i[s];
    if (Rr(e, t, r) && !Xn(n, r))
      return !0;
  }
  return !1;
}
function Rr(t, e, n) {
  const i = t[n], s = e[n];
  return n === "style" && rt(i) && rt(s) ? !Ri(i, s) : i !== s;
}
function tc({ vnode: t, parent: e, suspense: n }, i) {
  for (; e; ) {
    const s = e.subTree;
    if (s.suspense && s.suspense.activeBranch === t && (s.suspense.vnode.el = s.el = i, t = s), s === t)
      (t = e.vnode).el = i, e = e.parent;
    else
      break;
  }
  n && n.activeBranch === t && (n.vnode.el = i);
}
const Lr = {}, Vr = () => Object.create(Lr), Dr = (t) => Object.getPrototypeOf(t) === Lr;
function ec(t, e, n, i = !1) {
  const s = {}, r = Vr();
  t.propsDefaults = /* @__PURE__ */ Object.create(null), $r(t, e, s, r);
  for (const l in t.propsOptions[0])
    l in s || (s[l] = void 0);
  n ? t.props = i ? s : /* @__PURE__ */ rl(s) : t.type.props ? t.props = s : t.props = r, t.attrs = r;
}
function nc(t, e, n, i) {
  const {
    props: s,
    attrs: r,
    vnode: { patchFlag: l }
  } = t, o = /* @__PURE__ */ J(s), [c] = t.propsOptions;
  let f = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (i || l > 0) && !(l & 16)
  ) {
    if (l & 8) {
      const u = t.vnode.dynamicProps;
      for (let d = 0; d < u.length; d++) {
        let y = u[d];
        if (Xn(t.emitsOptions, y))
          continue;
        const g = e[y];
        if (c)
          if (Q(r, y))
            g !== r[y] && (r[y] = g, f = !0);
          else {
            const v = kt(y);
            s[v] = Si(
              c,
              o,
              v,
              g,
              t,
              !1
            );
          }
        else
          g !== r[y] && (r[y] = g, f = !0);
      }
    }
  } else {
    $r(t, e, s, r) && (f = !0);
    let u;
    for (const d in o)
      (!e || // for camelCase
      !Q(e, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Me(d)) === d || !Q(e, u))) && (c ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[u] !== void 0) && (s[d] = Si(
        c,
        o,
        d,
        void 0,
        t,
        !0
      )) : delete s[d]);
    if (r !== o)
      for (const d in r)
        (!e || !Q(e, d)) && (delete r[d], f = !0);
  }
  f && oe(t.attrs, "set", "");
}
function $r(t, e, n, i) {
  const [s, r] = t.propsOptions;
  let l = !1, o;
  if (e)
    for (let c in e) {
      if (Xe(c))
        continue;
      const f = e[c];
      let u;
      s && Q(s, u = kt(c)) ? !r || !r.includes(u) ? n[u] = f : (o || (o = {}))[u] = f : Xn(t.emitsOptions, c) || (!(c in i) || f !== i[c]) && (i[c] = f, l = !0);
    }
  if (r) {
    const c = /* @__PURE__ */ J(n), f = o || nt;
    for (let u = 0; u < r.length; u++) {
      const d = r[u];
      n[d] = Si(
        s,
        c,
        d,
        f[d],
        t,
        !Q(f, d)
      );
    }
  }
  return l;
}
function Si(t, e, n, i, s, r) {
  const l = t[n];
  if (l != null) {
    const o = Q(l, "default");
    if (o && i === void 0) {
      const c = l.default;
      if (l.type !== Function && !l.skipFactory && U(c)) {
        const { propsDefaults: f } = s;
        if (n in f)
          i = f[n];
        else {
          const u = yn(s);
          i = f[n] = c.call(
            null,
            e
          ), u();
        }
      } else
        i = c;
      s.ce && s.ce._setProp(n, i);
    }
    l[
      0
      /* shouldCast */
    ] && (r && !o ? i = !1 : l[
      1
      /* shouldCastTrue */
    ] && (i === "" || i === Me(n)) && (i = !0));
  }
  return i;
}
const ic = /* @__PURE__ */ new WeakMap();
function zr(t, e, n = !1) {
  const i = n ? ic : e.propsCache, s = i.get(t);
  if (s)
    return s;
  const r = t.props, l = {}, o = [];
  let c = !1;
  if (!U(t)) {
    const u = (d) => {
      c = !0;
      const [y, g] = zr(d, e, !0);
      St(l, y), g && o.push(...g);
    };
    !n && e.mixins.length && e.mixins.forEach(u), t.extends && u(t.extends), t.mixins && t.mixins.forEach(u);
  }
  if (!r && !c)
    return rt(t) && i.set(t, Fe), Fe;
  if (B(r))
    for (let u = 0; u < r.length; u++) {
      const d = kt(r[u]);
      gs(d) && (l[d] = nt);
    }
  else if (r)
    for (const u in r) {
      const d = kt(u);
      if (gs(d)) {
        const y = r[u], g = l[d] = B(y) || U(y) ? { type: y } : St({}, y), v = g.type;
        let A = !1, D = !0;
        if (B(v))
          for (let E = 0; E < v.length; ++E) {
            const P = v[E], z = U(P) && P.name;
            if (z === "Boolean") {
              A = !0;
              break;
            } else z === "String" && (D = !1);
          }
        else
          A = U(v) && v.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = A, g[
          1
          /* shouldCastTrue */
        ] = D, (A || Q(g, "default")) && o.push(d);
      }
    }
  const f = [l, o];
  return rt(t) && i.set(t, f), f;
}
function gs(t) {
  return t[0] !== "$" && !Xe(t);
}
const Ki = (t) => t === "_" || t === "_ctx" || t === "$stable", Wi = (t) => B(t) ? t.map(Jt) : [Jt(t)], sc = (t, e, n) => {
  if (e._n)
    return e;
  const i = wl((...s) => Wi(e(...s)), n);
  return i._c = !1, i;
}, Br = (t, e, n) => {
  const i = t._ctx;
  for (const s in t) {
    if (Ki(s)) continue;
    const r = t[s];
    if (U(r))
      e[s] = sc(s, r, i);
    else if (r != null) {
      const l = Wi(r);
      e[s] = () => l;
    }
  }
}, Hr = (t, e) => {
  const n = Wi(e);
  t.slots.default = () => n;
}, kr = (t, e, n) => {
  for (const i in e)
    (n || !Ki(i)) && (t[i] = e[i]);
}, rc = (t, e, n) => {
  const i = t.slots = Vr();
  if (t.vnode.shapeFlag & 32) {
    const s = e._;
    s ? (kr(i, e, n), n && Qs(i, "_", s, !0)) : Br(e, i);
  } else e && Hr(t, e);
}, oc = (t, e, n) => {
  const { vnode: i, slots: s } = t;
  let r = !0, l = nt;
  if (i.shapeFlag & 32) {
    const o = e._;
    o ? n && o === 1 ? r = !1 : kr(s, e, n) : (r = !e.$stable, Br(e, s)), l = e;
  } else e && (Hr(t, e), l = { default: 1 });
  if (r)
    for (const o in s)
      !Ki(o) && l[o] == null && delete s[o];
}, Tt = ac;
function lc(t) {
  return cc(t);
}
function cc(t, e) {
  const n = Bn();
  n.__VUE__ = !0;
  const {
    insert: i,
    remove: s,
    patchProp: r,
    createElement: l,
    createText: o,
    createComment: c,
    setText: f,
    setElementText: u,
    parentNode: d,
    nextSibling: y,
    setScopeId: g = Qt,
    insertStaticContent: v
  } = t, A = (a, h, m, x = null, b = null, w = null, I = void 0, C = null, N = !!h.dynamicChildren) => {
    if (a === h)
      return;
    a && !ke(a, h) && (x = wt(a), O(a, b, w, !0), a = null), h.patchFlag === -2 && (N = !1, h.dynamicChildren = null);
    const { type: _, ref: L, shapeFlag: M } = h;
    switch (_) {
      case Jn:
        D(a, h, m, x);
        break;
      case be:
        E(a, h, m, x);
        break;
      case In:
        a == null && P(h, m, x, I);
        break;
      case zt:
        dt(
          a,
          h,
          m,
          x,
          b,
          w,
          I,
          C,
          N
        );
        break;
      default:
        M & 1 ? K(
          a,
          h,
          m,
          x,
          b,
          w,
          I,
          C,
          N
        ) : M & 6 ? ot(
          a,
          h,
          m,
          x,
          b,
          w,
          I,
          C,
          N
        ) : (M & 64 || M & 128) && _.process(
          a,
          h,
          m,
          x,
          b,
          w,
          I,
          C,
          N,
          Pt
        );
    }
    L != null && b ? tn(L, a && a.ref, w, h || a, !h) : L == null && a && a.ref != null && tn(a.ref, null, w, a, !0);
  }, D = (a, h, m, x) => {
    if (a == null)
      i(
        h.el = o(h.children),
        m,
        x
      );
    else {
      const b = h.el = a.el;
      h.children !== a.children && f(b, h.children);
    }
  }, E = (a, h, m, x) => {
    a == null ? i(
      h.el = c(h.children || ""),
      m,
      x
    ) : h.el = a.el;
  }, P = (a, h, m, x) => {
    [a.el, a.anchor] = v(
      a.children,
      h,
      m,
      x,
      a.el,
      a.anchor
    );
  }, z = ({ el: a, anchor: h }, m, x) => {
    let b;
    for (; a && a !== h; )
      b = y(a), i(a, m, x), a = b;
    i(h, m, x);
  }, T = ({ el: a, anchor: h }) => {
    let m;
    for (; a && a !== h; )
      m = y(a), s(a), a = m;
    s(h);
  }, K = (a, h, m, x, b, w, I, C, N) => {
    if (h.type === "svg" ? I = "svg" : h.type === "math" && (I = "mathml"), a == null)
      bt(
        h,
        m,
        x,
        b,
        w,
        I,
        C,
        N
      );
    else {
      const _ = a.el && a.el._isVueCE ? a.el : null;
      try {
        _ && _._beginPatch(), k(
          a,
          h,
          b,
          w,
          I,
          C,
          N
        );
      } finally {
        _ && _._endPatch();
      }
    }
  }, bt = (a, h, m, x, b, w, I, C) => {
    let N, _;
    const { props: L, shapeFlag: M, transition: R, dirs: $ } = a;
    if (N = a.el = l(
      a.type,
      w,
      L && L.is,
      L
    ), M & 8 ? u(N, a.children) : M & 16 && H(
      a.children,
      N,
      null,
      x,
      b,
      ci(a, w),
      I,
      C
    ), $ && we(a, null, x, "created"), ut(N, a, a.scopeId, I, x), L) {
      for (const Z in L)
        Z !== "value" && !Xe(Z) && r(N, Z, null, L[Z], w, x);
      "value" in L && r(N, "value", null, L.value, w), (_ = L.onVnodeBeforeMount) && qt(_, x, a);
    }
    $ && we(a, null, x, "beforeMount");
    const W = uc(b, R);
    W && R.beforeEnter(N), i(N, h, m), ((_ = L && L.onVnodeMounted) || W || $) && Tt(() => {
      try {
        _ && qt(_, x, a), W && R.enter(N), $ && we(a, null, x, "mounted");
      } finally {
      }
    }, b);
  }, ut = (a, h, m, x, b) => {
    if (m && g(a, m), x)
      for (let w = 0; w < x.length; w++)
        g(a, x[w]);
    if (b) {
      let w = b.subTree;
      if (h === w || Wr(w.type) && (w.ssContent === h || w.ssFallback === h)) {
        const I = b.vnode;
        ut(
          a,
          I,
          I.scopeId,
          I.slotScopeIds,
          b.parent
        );
      }
    }
  }, H = (a, h, m, x, b, w, I, C, N = 0) => {
    for (let _ = N; _ < a.length; _++) {
      const L = a[_] = C ? re(a[_]) : Jt(a[_]);
      A(
        null,
        L,
        h,
        m,
        x,
        b,
        w,
        I,
        C
      );
    }
  }, k = (a, h, m, x, b, w, I) => {
    const C = h.el = a.el;
    let { patchFlag: N, dynamicChildren: _, dirs: L } = h;
    N |= a.patchFlag & 16;
    const M = a.props || nt, R = h.props || nt;
    let $;
    if (m && _e(m, !1), ($ = R.onVnodeBeforeUpdate) && qt($, m, h, a), L && we(h, a, m, "beforeUpdate"), m && _e(m, !0), (M.innerHTML && R.innerHTML == null || M.textContent && R.textContent == null) && u(C, ""), _ ? X(
      a.dynamicChildren,
      _,
      C,
      m,
      x,
      ci(h, b),
      w
    ) : I || q(
      a,
      h,
      C,
      null,
      m,
      x,
      ci(h, b),
      w,
      !1
    ), N > 0) {
      if (N & 16)
        yt(C, M, R, m, b);
      else if (N & 2 && M.class !== R.class && r(C, "class", null, R.class, b), N & 4 && r(C, "style", M.style, R.style, b), N & 8) {
        const W = h.dynamicProps;
        for (let Z = 0; Z < W.length; Z++) {
          const tt = W[Z], ft = M[tt], mt = R[tt];
          (mt !== ft || tt === "value") && r(C, tt, ft, mt, b, m);
        }
      }
      N & 1 && a.children !== h.children && u(C, h.children);
    } else !I && _ == null && yt(C, M, R, m, b);
    (($ = R.onVnodeUpdated) || L) && Tt(() => {
      $ && qt($, m, h, a), L && we(h, a, m, "updated");
    }, x);
  }, X = (a, h, m, x, b, w, I) => {
    for (let C = 0; C < h.length; C++) {
      const N = a[C], _ = h[C], L = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        N.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (N.type === zt || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ke(N, _) || // - In the case of a component, it could contain anything.
        N.shapeFlag & 198) ? d(N.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          m
        )
      );
      A(
        N,
        _,
        L,
        null,
        x,
        b,
        w,
        I,
        !0
      );
    }
  }, yt = (a, h, m, x, b) => {
    if (h !== m) {
      if (h !== nt)
        for (const w in h)
          !Xe(w) && !(w in m) && r(
            a,
            w,
            h[w],
            null,
            b,
            x
          );
      for (const w in m) {
        if (Xe(w)) continue;
        const I = m[w], C = h[w];
        I !== C && w !== "value" && r(a, w, C, I, b, x);
      }
      "value" in m && r(a, "value", h.value, m.value, b);
    }
  }, dt = (a, h, m, x, b, w, I, C, N) => {
    const _ = h.el = a ? a.el : o(""), L = h.anchor = a ? a.anchor : o("");
    let { patchFlag: M, dynamicChildren: R, slotScopeIds: $ } = h;
    $ && (C = C ? C.concat($) : $), a == null ? (i(_, m, x), i(L, m, x), H(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      m,
      L,
      b,
      w,
      I,
      C,
      N
    )) : M > 0 && M & 64 && R && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    a.dynamicChildren && a.dynamicChildren.length === R.length ? (X(
      a.dynamicChildren,
      R,
      m,
      b,
      w,
      I,
      C
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || b && h === b.subTree) && Gr(
      a,
      h,
      !0
      /* shallow */
    )) : q(
      a,
      h,
      m,
      L,
      b,
      w,
      I,
      C,
      N
    );
  }, ot = (a, h, m, x, b, w, I, C, N) => {
    h.slotScopeIds = C, a == null ? h.shapeFlag & 512 ? b.ctx.activate(
      h,
      m,
      x,
      I,
      N
    ) : Kt(
      h,
      m,
      x,
      b,
      w,
      I,
      N
    ) : ne(a, h, N);
  }, Kt = (a, h, m, x, b, w, I) => {
    const C = a.component = _c(
      a,
      x,
      b
    );
    if (Mr(a) && (C.ctx.renderer = Pt), xc(C, !1, I), C.asyncDep) {
      if (b && b.registerDep(C, it, I), !a.el) {
        const N = C.subTree = Ht(be);
        E(null, N, h, m), a.placeholder = N.el;
      }
    } else
      it(
        C,
        a,
        h,
        m,
        b,
        w,
        I
      );
  }, ne = (a, h, m) => {
    const x = h.component = a.component;
    if (Ql(a, h, m))
      if (x.asyncDep && !x.asyncResolved) {
        G(x, h, m);
        return;
      } else
        x.next = h, x.update();
    else
      h.el = a.el, x.vnode = h;
  }, it = (a, h, m, x, b, w, I) => {
    const C = () => {
      if (a.isMounted) {
        let { next: M, bu: R, u: $, parent: W, vnode: Z } = a;
        {
          const jt = Ur(a);
          if (jt) {
            M && (M.el = Z.el, G(a, M, I)), jt.asyncDep.then(() => {
              Tt(() => {
                a.isUnmounted || _();
              }, b);
            });
            return;
          }
        }
        let tt = M, ft;
        _e(a, !1), M ? (M.el = Z.el, G(a, M, I)) : M = Z, R && An(R), (ft = M.props && M.props.onVnodeBeforeUpdate) && qt(ft, W, M, Z), _e(a, !0);
        const mt = ds(a), Ot = a.subTree;
        a.subTree = mt, A(
          Ot,
          mt,
          // parent may have changed if it's in a teleport
          d(Ot.el),
          // anchor may have changed if it's in a fragment
          wt(Ot),
          a,
          b,
          w
        ), M.el = mt.el, tt === null && tc(a, mt.el), $ && Tt($, b), (ft = M.props && M.props.onVnodeUpdated) && Tt(
          () => qt(ft, W, M, Z),
          b
        );
      } else {
        let M;
        const { el: R, props: $ } = h, { bm: W, m: Z, parent: tt, root: ft, type: mt } = a, Ot = en(h);
        _e(a, !1), W && An(W), !Ot && (M = $ && $.onVnodeBeforeMount) && qt(M, tt, h), _e(a, !0);
        {
          ft.ce && ft.ce._hasShadowRoot() && ft.ce._injectChildStyle(
            mt,
            a.parent ? a.parent.type : void 0
          );
          const jt = a.subTree = ds(a);
          A(
            null,
            jt,
            m,
            x,
            a,
            b,
            w
          ), h.el = jt.el;
        }
        if (Z && Tt(Z, b), !Ot && (M = $ && $.onVnodeMounted)) {
          const jt = h;
          Tt(
            () => qt(M, tt, jt),
            b
          );
        }
        (h.shapeFlag & 256 || tt && en(tt.vnode) && tt.vnode.shapeFlag & 256) && a.a && Tt(a.a, b), a.isMounted = !0, h = m = x = null;
      }
    };
    a.scope.on();
    const N = a.effect = new sr(C);
    a.scope.off();
    const _ = a.update = N.run.bind(N), L = a.job = N.runIfDirty.bind(N);
    L.i = a, L.id = a.uid, N.scheduler = () => ki(L), _e(a, !0), _();
  }, G = (a, h, m) => {
    h.component = a;
    const x = a.vnode.props;
    a.vnode = h, a.next = null, nc(a, h.props, x, m), oc(a, h.children, m), ue(), rs(a), fe();
  }, q = (a, h, m, x, b, w, I, C, N = !1) => {
    const _ = a && a.children, L = a ? a.shapeFlag : 0, M = h.children, { patchFlag: R, shapeFlag: $ } = h;
    if (R > 0) {
      if (R & 128) {
        S(
          _,
          M,
          m,
          x,
          b,
          w,
          I,
          C,
          N
        );
        return;
      } else if (R & 256) {
        p(
          _,
          M,
          m,
          x,
          b,
          w,
          I,
          C,
          N
        );
        return;
      }
    }
    $ & 8 ? (L & 16 && lt(_, b, w), M !== _ && u(m, M)) : L & 16 ? $ & 16 ? S(
      _,
      M,
      m,
      x,
      b,
      w,
      I,
      C,
      N
    ) : lt(_, b, w, !0) : (L & 8 && u(m, ""), $ & 16 && H(
      M,
      m,
      x,
      b,
      w,
      I,
      C,
      N
    ));
  }, p = (a, h, m, x, b, w, I, C, N) => {
    a = a || Fe, h = h || Fe;
    const _ = a.length, L = h.length, M = Math.min(_, L);
    let R;
    for (R = 0; R < M; R++) {
      const $ = h[R] = N ? re(h[R]) : Jt(h[R]);
      A(
        a[R],
        $,
        m,
        null,
        b,
        w,
        I,
        C,
        N
      );
    }
    _ > L ? lt(
      a,
      b,
      w,
      !0,
      !1,
      M
    ) : H(
      h,
      m,
      x,
      b,
      w,
      I,
      C,
      N,
      M
    );
  }, S = (a, h, m, x, b, w, I, C, N) => {
    let _ = 0;
    const L = h.length;
    let M = a.length - 1, R = L - 1;
    for (; _ <= M && _ <= R; ) {
      const $ = a[_], W = h[_] = N ? re(h[_]) : Jt(h[_]);
      if (ke($, W))
        A(
          $,
          W,
          m,
          null,
          b,
          w,
          I,
          C,
          N
        );
      else
        break;
      _++;
    }
    for (; _ <= M && _ <= R; ) {
      const $ = a[M], W = h[R] = N ? re(h[R]) : Jt(h[R]);
      if (ke($, W))
        A(
          $,
          W,
          m,
          null,
          b,
          w,
          I,
          C,
          N
        );
      else
        break;
      M--, R--;
    }
    if (_ > M) {
      if (_ <= R) {
        const $ = R + 1, W = $ < L ? h[$].el : x;
        for (; _ <= R; )
          A(
            null,
            h[_] = N ? re(h[_]) : Jt(h[_]),
            m,
            W,
            b,
            w,
            I,
            C,
            N
          ), _++;
      }
    } else if (_ > R)
      for (; _ <= M; )
        O(a[_], b, w, !0), _++;
    else {
      const $ = _, W = _, Z = /* @__PURE__ */ new Map();
      for (_ = W; _ <= R; _++) {
        const At = h[_] = N ? re(h[_]) : Jt(h[_]);
        At.key != null && Z.set(At.key, _);
      }
      let tt, ft = 0;
      const mt = R - W + 1;
      let Ot = !1, jt = 0;
      const pe = new Array(mt);
      for (_ = 0; _ < mt; _++) pe[_] = 0;
      for (_ = $; _ <= M; _++) {
        const At = a[_];
        if (ft >= mt) {
          O(At, b, w, !0);
          continue;
        }
        let Wt;
        if (At.key != null)
          Wt = Z.get(At.key);
        else
          for (tt = W; tt <= R; tt++)
            if (pe[tt - W] === 0 && ke(At, h[tt])) {
              Wt = tt;
              break;
            }
        Wt === void 0 ? O(At, b, w, !0) : (pe[Wt - W] = _ + 1, Wt >= jt ? jt = Wt : Ot = !0, A(
          At,
          h[Wt],
          m,
          null,
          b,
          w,
          I,
          C,
          N
        ), ft++);
      }
      const Be = Ot ? fc(pe) : Fe;
      for (tt = Be.length - 1, _ = mt - 1; _ >= 0; _--) {
        const At = W + _, Wt = h[At], Qi = h[At + 1], ts = At + 1 < L ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Qi.el || Kr(Qi)
        ) : x;
        pe[_] === 0 ? A(
          null,
          Wt,
          m,
          ts,
          b,
          w,
          I,
          C,
          N
        ) : Ot && (tt < 0 || _ !== Be[tt] ? j(Wt, m, ts, 2) : tt--);
      }
    }
  }, j = (a, h, m, x, b = null) => {
    const { el: w, type: I, transition: C, children: N, shapeFlag: _ } = a;
    if (_ & 6) {
      j(a.component.subTree, h, m, x);
      return;
    }
    if (_ & 128) {
      a.suspense.move(h, m, x);
      return;
    }
    if (_ & 64) {
      I.move(a, h, m, Pt);
      return;
    }
    if (I === zt) {
      i(w, h, m);
      for (let M = 0; M < N.length; M++)
        j(N[M], h, m, x);
      i(a.anchor, h, m);
      return;
    }
    if (I === In) {
      z(a, h, m);
      return;
    }
    if (x !== 2 && _ & 1 && C)
      if (x === 0)
        C.beforeEnter(w), i(w, h, m), Tt(() => C.enter(w), b);
      else {
        const { leave: M, delayLeave: R, afterLeave: $ } = C, W = () => {
          a.ctx.isUnmounted ? s(w) : i(w, h, m);
        }, Z = () => {
          w._isLeaving && w[Il](
            !0
            /* cancelled */
          ), M(w, () => {
            W(), $ && $();
          });
        };
        R ? R(w, W, Z) : Z();
      }
    else
      i(w, h, m);
  }, O = (a, h, m, x = !1, b = !1) => {
    const {
      type: w,
      props: I,
      ref: C,
      children: N,
      dynamicChildren: _,
      shapeFlag: L,
      patchFlag: M,
      dirs: R,
      cacheIndex: $,
      memo: W
    } = a;
    if (M === -2 && (b = !1), C != null && (ue(), tn(C, null, m, a, !0), fe()), $ != null && (h.renderCache[$] = void 0), L & 256) {
      h.ctx.deactivate(a);
      return;
    }
    const Z = L & 1 && R, tt = !en(a);
    let ft;
    if (tt && (ft = I && I.onVnodeBeforeUnmount) && qt(ft, h, a), L & 6)
      et(a.component, m, x);
    else {
      if (L & 128) {
        a.suspense.unmount(m, x);
        return;
      }
      Z && we(a, null, h, "beforeUnmount"), L & 64 ? a.type.remove(
        a,
        h,
        m,
        Pt,
        x
      ) : _ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !_.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (w !== zt || M > 0 && M & 64) ? lt(
        _,
        h,
        m,
        !1,
        !0
      ) : (w === zt && M & 384 || !b && L & 16) && lt(N, h, m), x && F(a);
    }
    const mt = W != null && $ == null;
    (tt && (ft = I && I.onVnodeUnmounted) || Z || mt) && Tt(() => {
      ft && qt(ft, h, a), Z && we(a, null, h, "unmounted"), mt && (a.el = null);
    }, m);
  }, F = (a) => {
    const { type: h, el: m, anchor: x, transition: b } = a;
    if (h === zt) {
      Y(m, x);
      return;
    }
    if (h === In) {
      T(a);
      return;
    }
    const w = () => {
      s(m), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (a.shapeFlag & 1 && b && !b.persisted) {
      const { leave: I, delayLeave: C } = b, N = () => I(m, w);
      C ? C(a.el, w, N) : N();
    } else
      w();
  }, Y = (a, h) => {
    let m;
    for (; a !== h; )
      m = y(a), s(a), a = m;
    s(h);
  }, et = (a, h, m) => {
    const { bum: x, scope: b, job: w, subTree: I, um: C, m: N, a: _ } = a;
    ys(N), ys(_), x && An(x), b.stop(), w && (w.flags |= 8, O(I, a, h, m)), C && Tt(C, h), Tt(() => {
      a.isUnmounted = !0;
    }, h);
  }, lt = (a, h, m, x = !1, b = !1, w = 0) => {
    for (let I = w; I < a.length; I++)
      O(a[I], h, m, x, b);
  }, wt = (a) => {
    if (a.shapeFlag & 6)
      return wt(a.component.subTree);
    if (a.shapeFlag & 128)
      return a.suspense.next();
    const h = y(a.anchor || a.el), m = h && h[Nl];
    return m ? y(m) : h;
  };
  let vt = !1;
  const xt = (a, h, m) => {
    let x;
    a == null ? h._vnode && (O(h._vnode, null, null, !0), x = h._vnode.component) : A(
      h._vnode || null,
      a,
      h,
      null,
      null,
      null,
      m
    ), h._vnode = a, vt || (vt = !0, rs(x), Sr(), vt = !1);
  }, Pt = {
    p: A,
    um: O,
    m: j,
    r: F,
    mt: Kt,
    mc: H,
    pc: q,
    pbc: X,
    n: wt,
    o: t
  };
  return {
    render: xt,
    hydrate: void 0,
    createApp: Wl(xt)
  };
}
function ci({ type: t, props: e }, n) {
  return n === "svg" && t === "foreignObject" || n === "mathml" && t === "annotation-xml" && e && e.encoding && e.encoding.includes("html") ? void 0 : n;
}
function _e({ effect: t, job: e }, n) {
  n ? (t.flags |= 32, e.flags |= 4) : (t.flags &= -33, e.flags &= -5);
}
function uc(t, e) {
  return (!t || t && !t.pendingBranch) && e && !e.persisted;
}
function Gr(t, e, n = !1) {
  const i = t.children, s = e.children;
  if (B(i) && B(s))
    for (let r = 0; r < i.length; r++) {
      const l = i[r];
      let o = s[r];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = s[r] = re(s[r]), o.el = l.el), !n && o.patchFlag !== -2 && Gr(l, o)), o.type === Jn && (o.patchFlag === -1 && (o = s[r] = re(o)), o.el = l.el), o.type === be && !o.el && (o.el = l.el);
    }
}
function fc(t) {
  const e = t.slice(), n = [0];
  let i, s, r, l, o;
  const c = t.length;
  for (i = 0; i < c; i++) {
    const f = t[i];
    if (f !== 0) {
      if (s = n[n.length - 1], t[s] < f) {
        e[i] = s, n.push(i);
        continue;
      }
      for (r = 0, l = n.length - 1; r < l; )
        o = r + l >> 1, t[n[o]] < f ? r = o + 1 : l = o;
      f < t[n[r]] && (r > 0 && (e[i] = n[r - 1]), n[r] = i);
    }
  }
  for (r = n.length, l = n[r - 1]; r-- > 0; )
    n[r] = l, l = e[l];
  return n;
}
function Ur(t) {
  const e = t.subTree.component;
  if (e)
    return e.asyncDep && !e.asyncResolved ? e : Ur(e);
}
function ys(t) {
  if (t)
    for (let e = 0; e < t.length; e++)
      t[e].flags |= 8;
}
function Kr(t) {
  if (t.placeholder)
    return t.placeholder;
  const e = t.component;
  return e ? Kr(e.subTree) : null;
}
const Wr = (t) => t.__isSuspense;
function ac(t, e) {
  e && e.pendingBranch ? B(t) ? e.effects.push(...t) : e.effects.push(t) : bl(t);
}
const zt = /* @__PURE__ */ Symbol.for("v-fgt"), Jn = /* @__PURE__ */ Symbol.for("v-txt"), be = /* @__PURE__ */ Symbol.for("v-cmt"), In = /* @__PURE__ */ Symbol.for("v-stc"), sn = [];
let Ft = null;
function ct(t = !1) {
  sn.push(Ft = t ? null : []);
}
function hc() {
  sn.pop(), Ft = sn[sn.length - 1] || null;
}
let un = 1;
function ms(t, e = !1) {
  un += t, t < 0 && Ft && e && (Ft.hasOnce = !0);
}
function qr(t) {
  return t.dynamicChildren = un > 0 ? Ft || Fe : null, hc(), un > 0 && Ft && Ft.push(t), t;
}
function at(t, e, n, i, s, r) {
  return qr(
    V(
      t,
      e,
      n,
      i,
      s,
      r,
      !0
    )
  );
}
function Yr(t, e, n, i, s) {
  return qr(
    Ht(
      t,
      e,
      n,
      i,
      s,
      !0
    )
  );
}
function Xr(t) {
  return t ? t.__v_isVNode === !0 : !1;
}
function ke(t, e) {
  return t.type === e.type && t.key === e.key;
}
const Jr = ({ key: t }) => t ?? null, Mn = ({
  ref: t,
  ref_key: e,
  ref_for: n
}) => (typeof t == "number" && (t = "" + t), t != null ? pt(t) || /* @__PURE__ */ ht(t) || U(t) ? { i: Bt, r: t, k: e, f: !!n } : t : null);
function V(t, e = null, n = null, i = 0, s = null, r = t === zt ? 0 : 1, l = !1, o = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t,
    props: e,
    key: e && Jr(e),
    ref: e && Mn(e),
    scopeId: Ar,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: i,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: Bt
  };
  return o ? (Yi(c, n), r & 128 && t.normalize(c)) : n && (c.shapeFlag |= pt(n) ? 8 : 16), un > 0 && // avoid a block node from tracking itself
  !l && // has current parent block
  Ft && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Ft.push(c), c;
}
const Ht = dc;
function dc(t, e = null, n = null, i = 0, s = null, r = !1) {
  if ((!t || t === $l) && (t = be), Xr(t)) {
    const o = De(
      t,
      e,
      !0
      /* mergeRef: true */
    );
    return n && Yi(o, n), un > 0 && !r && Ft && (o.shapeFlag & 6 ? Ft[Ft.indexOf(t)] = o : Ft.push(o)), o.patchFlag = -2, o;
  }
  if (Nc(t) && (t = t.__vccOpts), e) {
    e = pc(e);
    let { class: o, style: c } = e;
    o && !pt(o) && (e.class = Le(o)), rt(c) && (/* @__PURE__ */ Un(c) && !B(c) && (c = St({}, c)), e.style = Hn(c));
  }
  const l = pt(t) ? 1 : Wr(t) ? 128 : Cl(t) ? 64 : rt(t) ? 4 : U(t) ? 2 : 0;
  return V(
    t,
    e,
    n,
    i,
    s,
    l,
    r,
    !0
  );
}
function pc(t) {
  return t ? /* @__PURE__ */ Un(t) || Dr(t) ? St({}, t) : t : null;
}
function De(t, e, n = !1, i = !1) {
  const { props: s, ref: r, patchFlag: l, children: o, transition: c } = t, f = e ? mc(s || {}, e) : s, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t.type,
    props: f,
    key: f && Jr(f),
    ref: e && e.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? B(r) ? r.concat(Mn(e)) : [r, Mn(e)] : Mn(e)
    ) : r,
    scopeId: t.scopeId,
    slotScopeIds: t.slotScopeIds,
    children: o,
    target: t.target,
    targetStart: t.targetStart,
    targetAnchor: t.targetAnchor,
    staticCount: t.staticCount,
    shapeFlag: t.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: e && t.type !== zt ? l === -1 ? 16 : l | 16 : l,
    dynamicProps: t.dynamicProps,
    dynamicChildren: t.dynamicChildren,
    appContext: t.appContext,
    dirs: t.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: t.component,
    suspense: t.suspense,
    ssContent: t.ssContent && De(t.ssContent),
    ssFallback: t.ssFallback && De(t.ssFallback),
    placeholder: t.placeholder,
    el: t.el,
    anchor: t.anchor,
    ctx: t.ctx,
    ce: t.ce
  };
  return c && i && Gi(
    u,
    c.clone(u)
  ), u;
}
function gc(t = " ", e = 0) {
  return Ht(Jn, null, t, e);
}
function yc(t, e) {
  const n = Ht(In, null, t);
  return n.staticCount = e, n;
}
function qi(t = "", e = !1) {
  return e ? (ct(), Yr(be, null, t)) : Ht(be, null, t);
}
function Jt(t) {
  return t == null || typeof t == "boolean" ? Ht(be) : B(t) ? Ht(
    zt,
    null,
    // #3666, avoid reference pollution when reusing vnode
    t.slice()
  ) : Xr(t) ? re(t) : Ht(Jn, null, String(t));
}
function re(t) {
  return t.el === null && t.patchFlag !== -1 || t.memo ? t : De(t);
}
function Yi(t, e) {
  let n = 0;
  const { shapeFlag: i } = t;
  if (e == null)
    e = null;
  else if (B(e))
    n = 16;
  else if (typeof e == "object")
    if (i & 65) {
      const s = e.default;
      s && (s._c && (s._d = !1), Yi(t, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = e._;
      !s && !Dr(e) ? e._ctx = Bt : s === 3 && Bt && (Bt.slots._ === 1 ? e._ = 1 : (e._ = 2, t.patchFlag |= 1024));
    }
  else U(e) ? (e = { default: e, _ctx: Bt }, n = 32) : (e = String(e), i & 64 ? (n = 16, e = [gc(e)]) : n = 8);
  t.children = e, t.shapeFlag |= n;
}
function mc(...t) {
  const e = {};
  for (let n = 0; n < t.length; n++) {
    const i = t[n];
    for (const s in i)
      if (s === "class")
        e.class !== i.class && (e.class = Le([e.class, i.class]));
      else if (s === "style")
        e.style = Hn([e.style, i.style]);
      else if (Vn(s)) {
        const r = e[s], l = i[s];
        l && r !== l && !(B(r) && r.includes(l)) ? e[s] = r ? [].concat(r, l) : l : l == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Dn(s) && (e[s] = l);
      } else s !== "" && (e[s] = i[s]);
  }
  return e;
}
function qt(t, e, n, i = null) {
  ee(t, e, 7, [
    n,
    i
  ]);
}
const bc = jr();
let wc = 0;
function _c(t, e, n) {
  const i = t.type, s = (e ? e.appContext : t.appContext) || bc, r = {
    uid: wc++,
    vnode: t,
    type: i,
    parent: e,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new er(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: e ? e.provides : Object.create(s.provides),
    ids: e ? e.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: zr(i, s),
    emitsOptions: Fr(i, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: nt,
    // inheritAttrs
    inheritAttrs: i.inheritAttrs,
    // state
    ctx: nt,
    data: nt,
    props: nt,
    attrs: nt,
    slots: nt,
    refs: nt,
    setupState: nt,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return r.ctx = { _: r }, r.root = e ? e.root : r, r.emit = Yl.bind(null, r), t.ce && t.ce(r), r;
}
let Mt = null;
const Zr = () => Mt || Bt;
let Ln, vi;
{
  const t = Bn(), e = (n, i) => {
    let s;
    return (s = t[n]) || (s = t[n] = []), s.push(i), (r) => {
      s.length > 1 ? s.forEach((l) => l(r)) : s[0](r);
    };
  };
  Ln = e(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Mt = n
  ), vi = e(
    "__VUE_SSR_SETTERS__",
    (n) => fn = n
  );
}
const yn = (t) => {
  const e = Mt;
  return Ln(t), t.scope.on(), () => {
    t.scope.off(), Ln(e);
  };
}, bs = () => {
  Mt && Mt.scope.off(), Ln(null);
};
function Qr(t) {
  return t.vnode.shapeFlag & 4;
}
let fn = !1;
function xc(t, e = !1, n = !1) {
  e && vi(e);
  const { props: i, children: s } = t.vnode, r = Qr(t);
  ec(t, i, r, e), rc(t, s, n || e);
  const l = r ? Sc(t, e) : void 0;
  return e && vi(!1), l;
}
function Sc(t, e) {
  const n = t.type;
  t.accessCache = /* @__PURE__ */ Object.create(null), t.proxy = new Proxy(t.ctx, zl);
  const { setup: i } = n;
  if (i) {
    ue();
    const s = t.setupContext = i.length > 1 ? Ac(t) : null, r = yn(t), l = gn(
      i,
      t,
      0,
      [
        t.props,
        s
      ]
    ), o = Js(l);
    if (fe(), r(), (o || t.sp) && !en(t) && Ir(t), o) {
      if (l.then(bs, bs), e)
        return l.then((c) => {
          ws(t, c);
        }).catch((c) => {
          Kn(c, t, 0);
        });
      t.asyncDep = l;
    } else
      ws(t, l);
  } else
    to(t);
}
function ws(t, e, n) {
  U(e) ? t.type.__ssrInlineRender ? t.ssrRender = e : t.render = e : rt(e) && (t.setupState = br(e)), to(t);
}
function to(t, e, n) {
  const i = t.type;
  t.render || (t.render = i.render || Qt);
  {
    const s = yn(t);
    ue();
    try {
      Bl(t);
    } finally {
      fe(), s();
    }
  }
}
const vc = {
  get(t, e) {
    return Nt(t, "get", ""), t[e];
  }
};
function Ac(t) {
  const e = (n) => {
    t.exposed = n || {};
  };
  return {
    attrs: new Proxy(t.attrs, vc),
    slots: t.slots,
    emit: t.emit,
    expose: e
  };
}
function Zn(t) {
  return t.exposed ? t.exposeProxy || (t.exposeProxy = new Proxy(br(Hi(t.exposed)), {
    get(e, n) {
      if (n in e)
        return e[n];
      if (n in nn)
        return nn[n](t);
    },
    has(e, n) {
      return n in e || n in nn;
    }
  })) : t.proxy;
}
function Nc(t) {
  return U(t) && "__vccOpts" in t;
}
const an = (t, e) => /* @__PURE__ */ dl(t, e, fn), Cc = "3.5.34";
/**
* @vue/runtime-dom v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ai;
const _s = typeof window < "u" && window.trustedTypes;
if (_s)
  try {
    Ai = /* @__PURE__ */ _s.createPolicy("vue", {
      createHTML: (t) => t
    });
  } catch {
  }
const eo = Ai ? (t) => Ai.createHTML(t) : (t) => t, Ic = "http://www.w3.org/2000/svg", Mc = "http://www.w3.org/1998/Math/MathML", se = typeof document < "u" ? document : null, xs = se && /* @__PURE__ */ se.createElement("template"), Pc = {
  insert: (t, e, n) => {
    e.insertBefore(t, n || null);
  },
  remove: (t) => {
    const e = t.parentNode;
    e && e.removeChild(t);
  },
  createElement: (t, e, n, i) => {
    const s = e === "svg" ? se.createElementNS(Ic, t) : e === "mathml" ? se.createElementNS(Mc, t) : n ? se.createElement(t, { is: n }) : se.createElement(t);
    return t === "select" && i && i.multiple != null && s.setAttribute("multiple", i.multiple), s;
  },
  createText: (t) => se.createTextNode(t),
  createComment: (t) => se.createComment(t),
  setText: (t, e) => {
    t.nodeValue = e;
  },
  setElementText: (t, e) => {
    t.textContent = e;
  },
  parentNode: (t) => t.parentNode,
  nextSibling: (t) => t.nextSibling,
  querySelector: (t) => se.querySelector(t),
  setScopeId(t, e) {
    t.setAttribute(e, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(t, e, n, i, s, r) {
    const l = n ? n.previousSibling : e.lastChild;
    if (s && (s === r || s.nextSibling))
      for (; e.insertBefore(s.cloneNode(!0), n), !(s === r || !(s = s.nextSibling)); )
        ;
    else {
      xs.innerHTML = eo(
        i === "svg" ? `<svg>${t}</svg>` : i === "mathml" ? `<math>${t}</math>` : t
      );
      const o = xs.content;
      if (i === "svg" || i === "mathml") {
        const c = o.firstChild;
        for (; c.firstChild; )
          o.appendChild(c.firstChild);
        o.removeChild(c);
      }
      e.insertBefore(o, n);
    }
    return [
      // first
      l ? l.nextSibling : e.firstChild,
      // last
      n ? n.previousSibling : e.lastChild
    ];
  }
}, Tc = /* @__PURE__ */ Symbol("_vtc");
function Ec(t, e, n) {
  const i = t[Tc];
  i && (e = (e ? [e, ...i] : [...i]).join(" ")), e == null ? t.removeAttribute("class") : n ? t.setAttribute("class", e) : t.className = e;
}
const Ss = /* @__PURE__ */ Symbol("_vod"), Oc = /* @__PURE__ */ Symbol("_vsh"), jc = /* @__PURE__ */ Symbol(""), Fc = /(?:^|;)\s*display\s*:/;
function Rc(t, e, n) {
  const i = t.style, s = pt(n);
  let r = !1;
  if (n && !s) {
    if (e)
      if (pt(e))
        for (const l of e.split(";")) {
          const o = l.slice(0, l.indexOf(":")).trim();
          n[o] == null && We(i, o, "");
        }
      else
        for (const l in e)
          n[l] == null && We(i, l, "");
    for (const l in n) {
      l === "display" && (r = !0);
      const o = n[l];
      o != null ? Vc(
        t,
        l,
        !pt(e) && e ? e[l] : void 0,
        o
      ) || We(i, l, o) : We(i, l, "");
    }
  } else if (s) {
    if (e !== n) {
      const l = i[jc];
      l && (n += ";" + l), i.cssText = n, r = Fc.test(n);
    }
  } else e && t.removeAttribute("style");
  Ss in t && (t[Ss] = r ? i.display : "", t[Oc] && (i.display = "none"));
}
const vs = /\s*!important$/;
function We(t, e, n) {
  if (B(n))
    n.forEach((i) => We(t, e, i));
  else if (n == null && (n = ""), e.startsWith("--"))
    t.setProperty(e, n);
  else {
    const i = Lc(t, e);
    vs.test(n) ? t.setProperty(
      Me(i),
      n.replace(vs, ""),
      "important"
    ) : t[i] = n;
  }
}
const As = ["Webkit", "Moz", "ms"], ui = {};
function Lc(t, e) {
  const n = ui[e];
  if (n)
    return n;
  let i = kt(e);
  if (i !== "filter" && i in t)
    return ui[e] = i;
  i = Zs(i);
  for (let s = 0; s < As.length; s++) {
    const r = As[s] + i;
    if (r in t)
      return ui[e] = r;
  }
  return e;
}
function Vc(t, e, n, i) {
  return t.tagName === "TEXTAREA" && (e === "width" || e === "height") && pt(i) && n === i;
}
const Ns = "http://www.w3.org/1999/xlink";
function Cs(t, e, n, i, s, r = Vo(e)) {
  i && e.startsWith("xlink:") ? n == null ? t.removeAttributeNS(Ns, e.slice(6, e.length)) : t.setAttributeNS(Ns, e, n) : n == null || r && !tr(n) ? t.removeAttribute(e) : t.setAttribute(
    e,
    r ? "" : te(n) ? String(n) : n
  );
}
function Is(t, e, n, i, s) {
  if (e === "innerHTML" || e === "textContent") {
    n != null && (t[e] = e === "innerHTML" ? eo(n) : n);
    return;
  }
  const r = t.tagName;
  if (e === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const o = r === "OPTION" ? t.getAttribute("value") || "" : t.value, c = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      t.type === "checkbox" ? "on" : ""
    ) : String(n);
    (o !== c || !("_value" in t)) && (t.value = c), n == null && t.removeAttribute(e), t._value = n;
    return;
  }
  let l = !1;
  if (n === "" || n == null) {
    const o = typeof t[e];
    o === "boolean" ? n = tr(n) : n == null && o === "string" ? (n = "", l = !0) : o === "number" && (n = 0, l = !0);
  }
  try {
    t[e] = n;
  } catch {
  }
  l && t.removeAttribute(s || e);
}
function je(t, e, n, i) {
  t.addEventListener(e, n, i);
}
function Dc(t, e, n, i) {
  t.removeEventListener(e, n, i);
}
const Ms = /* @__PURE__ */ Symbol("_vei");
function $c(t, e, n, i, s = null) {
  const r = t[Ms] || (t[Ms] = {}), l = r[e];
  if (i && l)
    l.value = i;
  else {
    const [o, c] = zc(e);
    if (i) {
      const f = r[e] = kc(
        i,
        s
      );
      je(t, o, f, c);
    } else l && (Dc(t, o, l, c), r[e] = void 0);
  }
}
const Ps = /(?:Once|Passive|Capture)$/;
function zc(t) {
  let e;
  if (Ps.test(t)) {
    e = {};
    let i;
    for (; i = t.match(Ps); )
      t = t.slice(0, t.length - i[0].length), e[i[0].toLowerCase()] = !0;
  }
  return [t[2] === ":" ? t.slice(3) : Me(t.slice(2)), e];
}
let fi = 0;
const Bc = /* @__PURE__ */ Promise.resolve(), Hc = () => fi || (Bc.then(() => fi = 0), fi = Date.now());
function kc(t, e) {
  const n = (i) => {
    if (!i._vts)
      i._vts = Date.now();
    else if (i._vts <= n.attached)
      return;
    ee(
      Gc(i, n.value),
      e,
      5,
      [i]
    );
  };
  return n.value = t, n.attached = Hc(), n;
}
function Gc(t, e) {
  if (B(e)) {
    const n = t.stopImmediatePropagation;
    return t.stopImmediatePropagation = () => {
      n.call(t), t._stopped = !0;
    }, e.map(
      (i) => (s) => !s._stopped && i && i(s)
    );
  } else
    return e;
}
const Ts = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // lowercase letter
t.charCodeAt(2) > 96 && t.charCodeAt(2) < 123, Uc = (t, e, n, i, s, r) => {
  const l = s === "svg";
  e === "class" ? Ec(t, i, l) : e === "style" ? Rc(t, n, i) : Vn(e) ? Dn(e) || $c(t, e, n, i, r) : (e[0] === "." ? (e = e.slice(1), !0) : e[0] === "^" ? (e = e.slice(1), !1) : Kc(t, e, i, l)) ? (Is(t, e, i), !t.tagName.includes("-") && (e === "value" || e === "checked" || e === "selected") && Cs(t, e, i, l, r, e !== "value")) : /* #11081 force set props for possible async custom element */ t._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Wc(t, e) || // @ts-expect-error _def is private
  t._def.__asyncLoader && (/[A-Z]/.test(e) || !pt(i))) ? Is(t, kt(e), i, r, e) : (e === "true-value" ? t._trueValue = i : e === "false-value" && (t._falseValue = i), Cs(t, e, i, l));
};
function Kc(t, e, n, i) {
  if (i)
    return !!(e === "innerHTML" || e === "textContent" || e in t && Ts(e) && U(n));
  if (e === "spellcheck" || e === "draggable" || e === "translate" || e === "autocorrect" || e === "sandbox" && t.tagName === "IFRAME" || e === "form" || e === "list" && t.tagName === "INPUT" || e === "type" && t.tagName === "TEXTAREA")
    return !1;
  if (e === "width" || e === "height") {
    const s = t.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Ts(e) && pt(n) ? !1 : e in t;
}
function Wc(t, e) {
  const n = (
    // @ts-expect-error _def is private
    t._def.props
  );
  if (!n)
    return !1;
  const i = kt(e);
  return Array.isArray(n) ? n.some((s) => kt(s) === i) : Object.keys(n).some((s) => kt(s) === i);
}
const Es = (t) => {
  const e = t.props["onUpdate:modelValue"] || !1;
  return B(e) ? (n) => An(e, n) : e;
};
function qc(t) {
  t.target.composing = !0;
}
function Os(t) {
  const e = t.target;
  e.composing && (e.composing = !1, e.dispatchEvent(new Event("input")));
}
const ai = /* @__PURE__ */ Symbol("_assign");
function js(t, e, n) {
  return e && (t = t.trim()), n && (t = Fi(t)), t;
}
const Fs = {
  created(t, { modifiers: { lazy: e, trim: n, number: i } }, s) {
    t[ai] = Es(s);
    const r = i || s.props && s.props.type === "number";
    je(t, e ? "change" : "input", (l) => {
      l.target.composing || t[ai](js(t.value, n, r));
    }), (n || r) && je(t, "change", () => {
      t.value = js(t.value, n, r);
    }), e || (je(t, "compositionstart", qc), je(t, "compositionend", Os), je(t, "change", Os));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(t, { value: e }) {
    t.value = e ?? "";
  },
  beforeUpdate(t, { value: e, oldValue: n, modifiers: { lazy: i, trim: s, number: r } }, l) {
    if (t[ai] = Es(l), t.composing) return;
    const o = (r || t.type === "number") && !/^0\d/.test(t.value) ? Fi(t.value) : t.value, c = e ?? "";
    if (o === c)
      return;
    const f = t.getRootNode();
    (f instanceof Document || f instanceof ShadowRoot) && f.activeElement === t && t.type !== "range" && (i && e === n || s && t.value.trim() === c) || (t.value = c);
  }
}, Yc = ["ctrl", "shift", "alt", "meta"], Xc = {
  stop: (t) => t.stopPropagation(),
  prevent: (t) => t.preventDefault(),
  self: (t) => t.target !== t.currentTarget,
  ctrl: (t) => !t.ctrlKey,
  shift: (t) => !t.shiftKey,
  alt: (t) => !t.altKey,
  meta: (t) => !t.metaKey,
  left: (t) => "button" in t && t.button !== 0,
  middle: (t) => "button" in t && t.button !== 1,
  right: (t) => "button" in t && t.button !== 2,
  exact: (t, e) => Yc.some((n) => t[`${n}Key`] && !e.includes(n))
}, hi = (t, e) => {
  if (!t) return t;
  const n = t._withMods || (t._withMods = {}), i = e.join(".");
  return n[i] || (n[i] = (s, ...r) => {
    for (let l = 0; l < e.length; l++) {
      const o = Xc[e[l]];
      if (o && o(s, e)) return;
    }
    return t(s, ...r);
  });
}, Jc = /* @__PURE__ */ St({ patchProp: Uc }, Pc);
let Rs;
function Zc() {
  return Rs || (Rs = lc(Jc));
}
const Qc = (...t) => {
  const e = Zc().createApp(...t), { mount: n } = e;
  return e.mount = (i) => {
    const s = eu(i);
    if (!s) return;
    const r = e._component;
    !U(r) && !r.render && !r.template && (r.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const l = n(s, !1, tu(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), l;
  }, e;
};
function tu(t) {
  if (t instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && t instanceof MathMLElement)
    return "mathml";
}
function eu(t) {
  return pt(t) ? document.querySelector(t) : t;
}
/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let no;
const Qn = (t) => no = t, io = (
  /* istanbul ignore next */
  Symbol()
);
function Ni(t) {
  return t && typeof t == "object" && Object.prototype.toString.call(t) === "[object Object]" && typeof t.toJSON != "function";
}
var rn;
(function(t) {
  t.direct = "direct", t.patchObject = "patch object", t.patchFunction = "patch function";
})(rn || (rn = {}));
function nu() {
  const t = nr(!0), e = t.run(() => /* @__PURE__ */ Nn({}));
  let n = [], i = [];
  const s = Hi({
    install(r) {
      Qn(s), s._a = r, r.provide(io, s), r.config.globalProperties.$pinia = s, i.forEach((l) => n.push(l)), i = [];
    },
    use(r) {
      return this._a ? n.push(r) : i.push(r), this;
    },
    _p: n,
    // it's actually undefined here
    // @ts-expect-error
    _a: null,
    _e: t,
    _s: /* @__PURE__ */ new Map(),
    state: e
  });
  return s;
}
const so = () => {
};
function Ls(t, e, n, i = so) {
  t.push(e);
  const s = () => {
    const r = t.indexOf(e);
    r > -1 && (t.splice(r, 1), i());
  };
  return !n && ir() && $o(s), s;
}
function Te(t, ...e) {
  t.slice().forEach((n) => {
    n(...e);
  });
}
const iu = (t) => t(), Vs = Symbol(), di = Symbol();
function Ci(t, e) {
  t instanceof Map && e instanceof Map ? e.forEach((n, i) => t.set(i, n)) : t instanceof Set && e instanceof Set && e.forEach(t.add, t);
  for (const n in e) {
    if (!e.hasOwnProperty(n))
      continue;
    const i = e[n], s = t[n];
    Ni(s) && Ni(i) && t.hasOwnProperty(n) && !/* @__PURE__ */ ht(i) && !/* @__PURE__ */ ce(i) ? t[n] = Ci(s, i) : t[n] = i;
  }
  return t;
}
const su = (
  /* istanbul ignore next */
  Symbol()
);
function ru(t) {
  return !Ni(t) || !t.hasOwnProperty(su);
}
const { assign: ge } = Object;
function ou(t) {
  return !!(/* @__PURE__ */ ht(t) && t.effect);
}
function lu(t, e, n, i) {
  const { state: s, actions: r, getters: l } = e, o = n.state.value[t];
  let c;
  function f() {
    o || (n.state.value[t] = s ? s() : {});
    const u = /* @__PURE__ */ ul(n.state.value[t]);
    return ge(u, r, Object.keys(l || {}).reduce((d, y) => (d[y] = Hi(an(() => {
      Qn(n);
      const g = n._s.get(t);
      return l[y].call(g, g);
    })), d), {}));
  }
  return c = ro(t, f, e, n, i, !0), c;
}
function ro(t, e, n = {}, i, s, r) {
  let l;
  const o = ge({ actions: {} }, n), c = { deep: !0 };
  let f, u, d = [], y = [], g;
  const v = i.state.value[t];
  !r && !v && (i.state.value[t] = {});
  let A;
  function D(H) {
    let k;
    f = u = !1, typeof H == "function" ? (H(i.state.value[t]), k = {
      type: rn.patchFunction,
      storeId: t,
      events: g
    }) : (Ci(i.state.value[t], H), k = {
      type: rn.patchObject,
      payload: H,
      storeId: t,
      events: g
    });
    const X = A = Symbol();
    _r().then(() => {
      A === X && (f = !0);
    }), u = !0, Te(d, k, i.state.value[t]);
  }
  const E = r ? function() {
    const { state: k } = n, X = k ? k() : {};
    this.$patch((yt) => {
      ge(yt, X);
    });
  } : (
    /* istanbul ignore next */
    so
  );
  function P() {
    l.stop(), d = [], y = [], i._s.delete(t);
  }
  const z = (H, k = "") => {
    if (Vs in H)
      return H[di] = k, H;
    const X = function() {
      Qn(i);
      const yt = Array.from(arguments), dt = [], ot = [];
      function Kt(G) {
        dt.push(G);
      }
      function ne(G) {
        ot.push(G);
      }
      Te(y, {
        args: yt,
        name: X[di],
        store: K,
        after: Kt,
        onError: ne
      });
      let it;
      try {
        it = H.apply(this && this.$id === t ? this : K, yt);
      } catch (G) {
        throw Te(ot, G), G;
      }
      return it instanceof Promise ? it.then((G) => (Te(dt, G), G)).catch((G) => (Te(ot, G), Promise.reject(G))) : (Te(dt, it), it);
    };
    return X[Vs] = !0, X[di] = k, X;
  }, T = {
    _p: i,
    // _s: scope,
    $id: t,
    $onAction: Ls.bind(null, y),
    $patch: D,
    $reset: E,
    $subscribe(H, k = {}) {
      const X = Ls(d, H, k.detached, () => yt()), yt = l.run(() => Cn(() => i.state.value[t], (dt) => {
        (k.flush === "sync" ? u : f) && H({
          storeId: t,
          type: rn.direct,
          events: g
        }, dt);
      }, ge({}, c, k)));
      return X;
    },
    $dispose: P
  }, K = /* @__PURE__ */ Gn(T);
  i._s.set(t, K);
  const ut = (i._a && i._a.runWithContext || iu)(() => i._e.run(() => (l = nr()).run(() => e({ action: z }))));
  for (const H in ut) {
    const k = ut[H];
    if (/* @__PURE__ */ ht(k) && !ou(k) || /* @__PURE__ */ ce(k))
      r || (v && ru(k) && (/* @__PURE__ */ ht(k) ? k.value = v[H] : Ci(k, v[H])), i.state.value[t][H] = k);
    else if (typeof k == "function") {
      const X = z(k, H);
      ut[H] = X, o.actions[H] = k;
    }
  }
  return ge(K, ut), ge(/* @__PURE__ */ J(K), ut), Object.defineProperty(K, "$state", {
    get: () => i.state.value[t],
    set: (H) => {
      D((k) => {
        ge(k, H);
      });
    }
  }), i._p.forEach((H) => {
    ge(K, l.run(() => H({
      store: K,
      app: i._a,
      pinia: i,
      options: o
    })));
  }), v && r && n.hydrate && n.hydrate(K.$state, v), f = !0, u = !0, K;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function cu(t, e, n) {
  let i, s;
  const r = typeof e == "function";
  i = t, s = r ? n : e;
  function l(o, c) {
    const f = xl();
    return o = // in test mode, ignore the argument provided as we can always retrieve a
    // pinia instance with getActivePinia()
    o || (f ? Qe(io, null) : null), o && Qn(o), o = no, o._s.has(i) || (r ? ro(i, e, s, o) : lu(i, s, o)), o._s.get(i);
  }
  return l.$id = i, l;
}
const uu = ["title", "disabled"], fu = {
  class: "sa-align-glyph",
  viewBox: "0 0 32 32",
  "aria-hidden": "true"
}, au = { key: 0 }, hu = { key: 1 }, du = { key: 2 }, pu = { key: 3 }, gu = { key: 4 }, yu = { key: 5 }, mu = { key: 6 }, bu = { key: 7 }, wu = { key: 8 }, _u = { key: 9 }, xu = { key: 10 }, Su = { key: 11 }, vu = { key: 12 }, Au = { key: 13 }, Nu = { key: 14 }, Cu = /* @__PURE__ */ Wn({
  __name: "AlignButton",
  props: {
    action: {},
    title: {},
    icon: {},
    disabled: { type: Boolean },
    active: { type: Boolean }
  },
  emits: ["trigger", "hover"],
  setup(t) {
    return (e, n) => (ct(), at("button", {
      type: "button",
      class: Le(["sa-align-button", { "is-active": t.active, "is-disabled": t.disabled }]),
      title: t.title,
      disabled: t.disabled,
      onPointerdown: n[0] || (n[0] = hi(() => {
      }, ["stop"])),
      onMousedown: n[1] || (n[1] = hi(() => {
      }, ["stop"])),
      onClick: n[2] || (n[2] = hi((i) => e.$emit("trigger", t.action), ["stop", "prevent"])),
      onMouseenter: n[3] || (n[3] = (i) => e.$emit("hover", t.action)),
      onMouseleave: n[4] || (n[4] = (i) => e.$emit("hover", null))
    }, [
      (ct(), at("svg", fu, [
        t.icon === "align-top" ? (ct(), at("g", au, [...n[5] || (n[5] = [
          V("path", { d: "M6 7h20" }, null, -1),
          V("path", { d: "M10 11v14" }, null, -1),
          V("path", { d: "M20 11v10" }, null, -1)
        ])])) : t.icon === "align-v-center" ? (ct(), at("g", hu, [...n[6] || (n[6] = [
          V("path", { d: "M8 10h16" }, null, -1),
          V("path", { d: "M8 16h16" }, null, -1),
          V("path", { d: "M8 22h16" }, null, -1)
        ])])) : t.icon === "three-vertical" ? (ct(), at("g", du, [...n[7] || (n[7] = [
          V("path", { d: "M11 9v14" }, null, -1),
          V("path", { d: "M16 9v14" }, null, -1),
          V("path", { d: "M21 9v14" }, null, -1)
        ])])) : t.icon === "three-horizontal" ? (ct(), at("g", pu, [...n[8] || (n[8] = [
          V("path", { d: "M10 11h12" }, null, -1),
          V("path", { d: "M10 16h12" }, null, -1),
          V("path", { d: "M10 21h12" }, null, -1)
        ])])) : t.icon === "stretch-top" ? (ct(), at("g", gu, [...n[9] || (n[9] = [
          V("path", { d: "M8 7h16" }, null, -1),
          V("rect", {
            x: "11",
            y: "13",
            width: "10",
            height: "12",
            rx: "1.5"
          }, null, -1)
        ])])) : t.icon === "align-left" ? (ct(), at("g", yu, [...n[10] || (n[10] = [
          V("path", { d: "M7 6v20" }, null, -1),
          V("path", { d: "M11 11h14" }, null, -1),
          V("path", { d: "M11 19h10" }, null, -1)
        ])])) : t.icon === "distribute-horizontal" ? (ct(), at("g", mu, [...n[11] || (n[11] = [
          yc('<path d="M7 8v16"></path><path d="M25 8v16"></path><path d="M12 11v10"></path><path d="M16 9v14"></path><path d="M20 11v10"></path>', 5)
        ])])) : t.icon === "stretch-left" ? (ct(), at("g", bu, [...n[12] || (n[12] = [
          V("path", { d: "M7 7v18" }, null, -1),
          V("rect", {
            x: "12",
            y: "11",
            width: "12",
            height: "12",
            rx: "1.5"
          }, null, -1)
        ])])) : t.icon === "align-right" ? (ct(), at("g", wu, [...n[13] || (n[13] = [
          V("path", { d: "M25 6v20" }, null, -1),
          V("path", { d: "M7 11h14" }, null, -1),
          V("path", { d: "M11 19h10" }, null, -1)
        ])])) : t.icon === "stretch-horizontal" ? (ct(), at("g", _u, [...n[14] || (n[14] = [
          V("path", { d: "M7 8v16" }, null, -1),
          V("path", { d: "M25 8v16" }, null, -1),
          V("rect", {
            x: "12",
            y: "12",
            width: "8",
            height: "8",
            rx: "1.5"
          }, null, -1)
        ])])) : t.icon === "stretch-right" ? (ct(), at("g", xu, [...n[15] || (n[15] = [
          V("path", { d: "M25 7v18" }, null, -1),
          V("rect", {
            x: "8",
            y: "11",
            width: "12",
            height: "12",
            rx: "1.5"
          }, null, -1)
        ])])) : t.icon === "align-bottom" ? (ct(), at("g", Su, [...n[16] || (n[16] = [
          V("path", { d: "M6 25h20" }, null, -1),
          V("path", { d: "M10 10v11" }, null, -1),
          V("path", { d: "M20 6v15" }, null, -1)
        ])])) : t.icon === "align-h-center" ? (ct(), at("g", vu, [...n[17] || (n[17] = [
          V("path", { d: "M8 7h16" }, null, -1),
          V("path", { d: "M16 11v10" }, null, -1),
          V("rect", {
            x: "11",
            y: "14",
            width: "10",
            height: "8",
            rx: "1.5"
          }, null, -1),
          V("path", { d: "M8 25h16" }, null, -1)
        ])])) : t.icon === "equal-height" ? (ct(), at("g", Au, [...n[18] || (n[18] = [
          V("path", { d: "M9 8h14" }, null, -1),
          V("rect", {
            x: "12",
            y: "12",
            width: "8",
            height: "8",
            rx: "1.5"
          }, null, -1),
          V("path", { d: "M9 24h14" }, null, -1)
        ])])) : t.icon === "stretch-bottom" ? (ct(), at("g", Nu, [...n[19] || (n[19] = [
          V("path", { d: "M8 25h16" }, null, -1),
          V("rect", {
            x: "11",
            y: "7",
            width: "10",
            height: "12",
            rx: "1.5"
          }, null, -1)
        ])])) : qi("", !0)
      ]))
    ], 42, uu));
  }
}), hn = 40, dn = 24;
function Iu(t, e) {
  return t ? `${t}:${String(e)}` : String(e);
}
function oo(t) {
  const e = String(t.id), n = Math.max(Number(t.width) || hn, hn), i = Math.max(Number(t.height) || dn, dn), s = Number(t.x) || 0, r = Number(t.y) || 0;
  return {
    id: e,
    locatorId: Iu(t.graphId, e),
    graphId: t.graphId,
    type: t.type ?? "node",
    ref: t.ref,
    x: s,
    y: r,
    width: n,
    height: i,
    left: s,
    right: s + n,
    top: r,
    bottom: r + i,
    centerX: s + n / 2,
    centerY: r + i / 2,
    locked: t.locked,
    collapsed: t.collapsed
  };
}
function gt(t, e) {
  return {
    locatorId: t.locatorId,
    x: e.x ?? t.x,
    y: e.y ?? t.y,
    width: Math.max(e.width ?? t.width, hn),
    height: Math.max(e.height ?? t.height, dn)
  };
}
function lo(t) {
  const e = Math.min(...t.map((r) => r.left)), n = Math.max(...t.map((r) => r.right)), i = Math.min(...t.map((r) => r.top)), s = Math.max(...t.map((r) => r.bottom));
  return {
    left: e,
    right: n,
    top: i,
    bottom: s,
    width: n - e,
    height: s - i,
    centerX: e + (n - e) / 2,
    centerY: i + (s - i) / 2
  };
}
function Mu(t, e = !1) {
  const n = e ? Math.max(...t.map((i) => i.left)) : Math.min(...t.map((i) => i.left));
  return t.map((i) => gt(i, { x: n }));
}
function Pu(t, e = !1) {
  const n = e ? Math.min(...t.map((i) => i.right)) : Math.max(...t.map((i) => i.right));
  return t.map((i) => gt(i, { x: n - i.width }));
}
function Tu(t, e = !1) {
  const n = e ? Math.max(...t.map((i) => i.top)) : Math.min(...t.map((i) => i.top));
  return t.map((i) => gt(i, { y: n }));
}
function Eu(t, e = !1) {
  const n = e ? Math.min(...t.map((i) => i.bottom)) : Math.max(...t.map((i) => i.bottom));
  return t.map((i) => gt(i, { y: n - i.height }));
}
function Ou(t) {
  const e = lo(t).centerX;
  return t.map((n) => gt(n, { x: e - n.width / 2 }));
}
function ju(t) {
  const e = lo(t).centerY;
  return t.map((n) => gt(n, { y: e - n.height / 2 }));
}
function Fu(t, e = 32) {
  const n = [...t].sort((s, r) => s.x - r.x || s.y - r.y);
  if (n.length < 2)
    return n.map((s) => gt(s, {}));
  let i = n[0].x;
  return n.map((s, r) => {
    if (r === 0)
      return gt(s, {});
    const l = n[r - 1];
    return i += l.width + e, gt(s, { x: i });
  });
}
function Ru(t, e = 32) {
  const n = [...t].sort((r, l) => r.x - l.x || r.y - l.y), i = Math.min(...t.map((r) => r.top));
  if (n.length < 2)
    return n.map((r) => gt(r, { y: i }));
  let s = n[0].x;
  return n.map((r, l) => {
    if (l === 0)
      return gt(r, { y: i });
    const o = n[l - 1];
    return s += o.width + e, gt(r, { x: s, y: i });
  });
}
function Lu(t, e = 32) {
  const n = [...t].sort((r, l) => r.y - l.y || r.x - l.x), i = Math.min(...t.map((r) => r.left));
  if (n.length < 2)
    return n.map((r) => gt(r, { x: i }));
  let s = n[0].y;
  return n.map((r, l) => {
    if (l === 0)
      return gt(r, { x: i });
    const o = n[l - 1];
    return s += o.height + e, gt(r, { x: i, y: s });
  });
}
function Vu(t, e = !1) {
  const n = e ? Math.max(...t.map((i) => i.left)) : Math.min(...t.map((i) => i.left));
  return t.map((i) => {
    const s = Math.max(i.right - n, hn);
    return gt(i, { x: i.right - s, width: s });
  });
}
function Du(t, e = !1) {
  const n = e ? Math.min(...t.map((i) => i.right)) : Math.max(...t.map((i) => i.right));
  return t.map((i) => gt(i, { width: Math.max(n - i.left, hn) }));
}
function $u(t, e = !1) {
  const n = e ? Math.max(...t.map((i) => i.top)) : Math.min(...t.map((i) => i.top));
  return t.map((i) => {
    const s = Math.max(i.bottom - n, dn);
    return gt(i, { y: i.bottom - s, height: s });
  });
}
function zu(t, e = !1) {
  const n = e ? Math.min(...t.map((i) => i.bottom)) : Math.max(...t.map((i) => i.bottom));
  return t.map((i) => gt(i, { height: Math.max(n - i.top, dn) }));
}
function Bu(t, e = !1) {
  const n = [...t].sort((i, s) => e ? i.width - s.width : s.width - i.width)[0];
  return t.map((i) => gt(i, { width: n.width }));
}
function Hu(t, e = !1) {
  const n = [...t].sort((i, s) => e ? i.height - s.height : s.height - i.height)[0];
  return t.map((i) => gt(i, { height: n.height }));
}
function ku(t, e, n = {}) {
  const i = !!n.reverse, s = n.spacing ?? 32;
  switch (t) {
    case "align-left":
      return Mu(e, i);
    case "align-right":
      return Pu(e, i);
    case "align-top":
      return Tu(e, i);
    case "align-bottom":
      return Eu(e, i);
    case "align-horizontal-center":
      return Ou(e);
    case "align-vertical-center":
      return ju(e);
    case "distribute-horizontal":
      return Fu(e, s);
    case "distribute-horizontal-top":
      return Ru(e, s);
    case "distribute-vertical":
      return Lu(e, s);
    case "stretch-left":
      return Vu(e, i);
    case "stretch-right":
      return Du(e, i);
    case "stretch-top":
      return $u(e, i);
    case "stretch-bottom":
      return zu(e, i);
    case "stretch-horizontal":
      return Bu(e, i);
    case "stretch-vertical":
      return Hu(e, i);
  }
}
const Pn = [];
function Gu(t) {
  Pn.push(t), Pn.length > 50 && Pn.shift();
}
function Uu() {
  return Pn.pop();
}
class co {
  constructor(e) {
    this.adapter = e;
  }
  execute(e, n = {}) {
    const i = this.adapter.getActiveGraphContext(), s = this.adapter.getSelectedItems(i);
    if (s.length < 2) {
      this.adapter.showToast("Please select at least 2 nodes.", "warning");
      return;
    }
    const r = this.adapter.createSnapshot(i, s), l = ku(e, s, n), o = this.adapter.applyTransformsToItems ? this.adapter.applyTransformsToItems(i, s, l) : (this.adapter.applyTransforms(i, l), l.length);
    if (this.adapter.refresh(i), o < 1) {
      this.adapter.showToast("Failed to write node changes. Check the SmartAlign console diagnostics.", "error");
      return;
    }
    Gu(r), this.adapter.showToast("Done.", "success");
  }
  undo() {
    const e = Uu();
    if (!e) {
      this.adapter.showToast("No Smart Align operation to undo.", "info");
      return;
    }
    this.adapter.restoreSnapshot(e);
  }
}
function Ku(t, e) {
  return !t || e ? null : String(t.id ?? t.uuid ?? t._uuid ?? t._id ?? t.graph_id ?? "subgraph");
}
function Wu(t) {
  var i;
  const e = ((i = t == null ? void 0 : t.canvas) == null ? void 0 : i.graph) ?? (t == null ? void 0 : t.graph) ?? null, n = e === (t == null ? void 0 : t.graph) || !(t != null && t.graph);
  return {
    graph: e,
    graphId: Ku(e, n),
    isRoot: n,
    depth: qu(e),
    parentSubgraphNode: (e == null ? void 0 : e._subgraph_node) ?? (e == null ? void 0 : e.subgraphNode) ?? void 0
  };
}
function qu(t) {
  let e = 0, n = t;
  for (; n != null && n._parent_graph || n != null && n.parentGraph; )
    e += 1, n = n._parent_graph ?? n.parentGraph;
  return e;
}
function Yu(t, e) {
  var c, f, u, d, y, g, v, A, D, E;
  const n = t == null ? void 0 : t.canvas, i = e.graph, s = Ju(i), r = Zu(i), l = Qu(n, r), o = [
    n == null ? void 0 : n.selected_nodes,
    n == null ? void 0 : n.selectedNodes,
    n == null ? void 0 : n.selectedItems,
    (c = n == null ? void 0 : n.selection) == null ? void 0 : c.nodes,
    (f = n == null ? void 0 : n.selection) == null ? void 0 : f.items,
    (u = n == null ? void 0 : n.selection) == null ? void 0 : u.selectedNodes,
    (d = n == null ? void 0 : n.selection) == null ? void 0 : d.selectedItems,
    (y = t == null ? void 0 : t.selection) == null ? void 0 : y.nodes,
    (g = t == null ? void 0 : t.selection) == null ? void 0 : g.items,
    (A = (v = t == null ? void 0 : t.extensionManager) == null ? void 0 : v.selection) == null ? void 0 : A.nodes,
    (E = (D = t == null ? void 0 : t.extensionManager) == null ? void 0 : D.selection) == null ? void 0 : E.items
  ];
  for (const P of o) {
    const z = Xu(P, s, r, l);
    if (z.length > 0)
      return z;
  }
  return qe([
    ...s.filter((P) => !!(P != null && P.selected || P != null && P.is_selected || P != null && P._selected)),
    ...l
  ]);
}
function Xu(t, e, n, i) {
  return Array.isArray(t) ? qe([...t.map((s) => Ii(s, e, n)), ...i]) : t instanceof Map ? qe([
    ...Array.from(t.entries()).map(([s, r]) => Ds(s, r, e, n)),
    ...i
  ]) : t instanceof Set ? qe([
    ...Array.from(t.values()).map((s) => Ii(s, e, n)),
    ...i
  ]) : t && typeof t == "object" ? qe([
    ...Object.entries(t).map(([s, r]) => Ds(s, r, e, n)),
    ...i
  ]) : [];
}
function Ju(t) {
  const e = (t == null ? void 0 : t._nodes) ?? (t == null ? void 0 : t.nodes) ?? [];
  return Array.isArray(e) ? e.filter(Boolean) : [];
}
function Zu(t) {
  const e = (t == null ? void 0 : t._groups) ?? (t == null ? void 0 : t.groups) ?? [];
  return Array.isArray(e) ? e.filter(Boolean) : [];
}
function Qu(t, e) {
  const n = (t == null ? void 0 : t.selected_group) ?? (t == null ? void 0 : t.selectedGroup) ?? (t == null ? void 0 : t.selected_groups) ?? (t == null ? void 0 : t.selectedGroups);
  return Array.isArray(n) ? n.map((i) => Mi(i, e)).filter(Boolean) : n instanceof Map ? Array.from(n.entries()).map(([i, s]) => $s(i, s, e)).filter(Boolean) : n instanceof Set ? Array.from(n.values()).map((i) => Mi(i, e)).filter(Boolean) : n && typeof n == "object" ? Object.entries(n).map(([i, s]) => $s(i, s, e)).filter(Boolean) : e.filter((i) => !!(i != null && i.selected || i != null && i.is_selected || i != null && i._selected));
}
function Ds(t, e, n, i) {
  return e === !1 || e === 0 || e === "false" ? null : e === !0 || e === 1 || e === "true" || e === null || e === void 0 ? Pi(n, t) ?? $e(i, t) : Ii(e, n, i) ?? Pi(n, t) ?? $e(i, t);
}
function Ii(t, e, n) {
  if (!t)
    return null;
  if (typeof t == "string" || typeof t == "number")
    return Pi(e, t) ?? $e(n, t);
  if (typeof t == "object") {
    const i = t, s = i.node ?? i.group ?? i.item ?? i.value ?? i.ref ?? i;
    return uo(s);
  }
  return null;
}
function $s(t, e, n) {
  return e === !1 || e === 0 || e === "false" ? null : e === !0 || e === 1 || e === "true" || e === null || e === void 0 ? $e(n, t) : Mi(e, n) ?? $e(n, t);
}
function Mi(t, e) {
  if (!t)
    return null;
  if (typeof t == "string" || typeof t == "number")
    return $e(e, t);
  if (typeof t == "object") {
    const n = uo(t);
    return fo(n) ? n : null;
  }
  return null;
}
function uo(t) {
  let e = t;
  for (let n = 0; n < 4; n += 1) {
    if (!e || typeof e != "object")
      return e;
    const i = e.node ?? e.group ?? e.item ?? e.value ?? e.ref;
    if (!i || i === e)
      return e;
    e = i;
  }
  return e;
}
function Pi(t, e) {
  const n = String(e);
  return t.find((i) => String(i == null ? void 0 : i.id) === n || String(i == null ? void 0 : i.graph_node_id) === n || String(i == null ? void 0 : i.title) === n) ?? null;
}
function $e(t, e) {
  const n = String(e);
  return t.find((i) => String(i == null ? void 0 : i.id) === n || String(i == null ? void 0 : i._id) === n || String(i == null ? void 0 : i.title) === n) ?? null;
}
function qe(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const i of t)
    !i || e.has(i) || (e.add(i), n.push(i));
  return n;
}
function zs(t, e) {
  const n = Xi(t), i = fo(t), s = ao(n), r = ho(n, s), l = po(n, s), o = (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.graph_node_id) ?? (t == null ? void 0 : t.title);
  if (o == null)
    return null;
  const c = !!(t != null && t.subgraph) || !!(t != null && t.is_subgraph) || String((t == null ? void 0 : t.type) ?? "").toLowerCase().includes("subgraph");
  return oo({
    id: o,
    graphId: e.graphId,
    type: i ? "group" : c ? "subgraph-node" : "node",
    ref: t,
    x: Number(r.x ?? 0),
    y: Number(r.y ?? 0),
    width: Number(l.width ?? 140),
    height: Number(l.height ?? 80),
    locked: !!(t != null && t.locked),
    collapsed: !!(t != null && t.collapsed)
  });
}
function Ti(t) {
  const e = Xi(t), n = ao(e), i = ho(e, n), s = po(e, n), r = (e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.graph_node_id) ?? (t == null ? void 0 : t.title) ?? "node";
  return {
    locatorId: String(r),
    x: Number(i.x ?? 0),
    y: Number(i.y ?? 0),
    width: Number(s.width ?? 140),
    height: Number(s.height ?? 80)
  };
}
function tf(t, e) {
  return go(t).some((n) => {
    const i = Ti(n);
    return i ? Sn(i.x, e.x) && Sn(i.y, e.y) && Sn(i.width, e.width) && Sn(i.height, e.height) : !1;
  });
}
function Sn(t, e) {
  return Math.abs(Number(t) - Number(e)) < 0.5;
}
function Xi(t) {
  return !t || typeof t != "object" ? t : yo(t).find((e) => {
    var n, i;
    return !e || typeof e != "object" ? !1 : !!(e.pos || e.position || e._pos || (n = e.layout) != null && n.position || (i = e.state) != null && i.position || e.x !== void 0 || e.y !== void 0 || e.bounding || e.bounds);
  }) ?? t;
}
function fo(t) {
  return !!(t != null && t.bounding || t != null && t.computeInsideNodes || t != null && t.recomputeInsideNodes);
}
function Et(t) {
  return t && typeof t == "object" && typeof t.length == "number" && t.length >= 2 ? t : null;
}
function ao(t) {
  const e = Et(t == null ? void 0 : t.bounding) ?? Et(t == null ? void 0 : t.bounds);
  if (e)
    return {
      x: Number(e[0] ?? 0),
      y: Number(e[1] ?? 0),
      width: Number(e[2] ?? 140),
      height: Number(e[3] ?? 80)
    };
  const n = (t == null ? void 0 : t.bounding) ?? (t == null ? void 0 : t.bounds);
  if (n && typeof n == "object") {
    const i = Lt(n), s = Vt(n);
    if (i || s) {
      const r = Number(n.right) - Number(n.left), l = Number(n.bottom) - Number(n.top);
      return {
        x: Number((i == null ? void 0 : i.x) ?? n.left ?? 0),
        y: Number((i == null ? void 0 : i.y) ?? n.top ?? 0),
        width: vn(s == null ? void 0 : s.width, vn(r, 140)),
        height: vn(s == null ? void 0 : s.height, vn(l, 80))
      };
    }
  }
  return null;
}
function vn(t, e) {
  const n = Number(t);
  return Number.isFinite(n) ? n : e;
}
function ho(t, e) {
  var n, i, s, r, l, o, c, f;
  return Lt(t == null ? void 0 : t.pos) ?? Lt(t == null ? void 0 : t.position) ?? Lt(t == null ? void 0 : t.positionAbsolute) ?? Lt(t == null ? void 0 : t.computedPosition) ?? Lt((n = t == null ? void 0 : t.internals) == null ? void 0 : n.positionAbsolute) ?? Lt(t == null ? void 0 : t._pos) ?? Lt((i = t == null ? void 0 : t.layout) == null ? void 0 : i.position) ?? Lt((s = t == null ? void 0 : t.state) == null ? void 0 : s.position) ?? Lt((r = t == null ? void 0 : t.data) == null ? void 0 : r.position) ?? Lt((o = (l = t == null ? void 0 : t.data) == null ? void 0 : l.node) == null ? void 0 : o.pos) ?? Lt((f = (c = t == null ? void 0 : t.data) == null ? void 0 : c.node) == null ? void 0 : f.position) ?? e ?? {
    x: Number((t == null ? void 0 : t.x) ?? (t == null ? void 0 : t.left) ?? 0),
    y: Number((t == null ? void 0 : t.y) ?? (t == null ? void 0 : t.top) ?? 0)
  };
}
function po(t, e) {
  var n, i, s, r, l, o, c, f;
  return Vt(t == null ? void 0 : t.size) ?? Vt(t == null ? void 0 : t.dimensions) ?? Vt(t == null ? void 0 : t.measured) ?? Vt(t == null ? void 0 : t.computedSize) ?? Vt((n = t == null ? void 0 : t.internals) == null ? void 0 : n.dimensions) ?? Vt(t == null ? void 0 : t._size) ?? Vt((i = t == null ? void 0 : t.layout) == null ? void 0 : i.size) ?? Vt((s = t == null ? void 0 : t.state) == null ? void 0 : s.size) ?? Vt((r = t == null ? void 0 : t.data) == null ? void 0 : r.size) ?? Vt((o = (l = t == null ? void 0 : t.data) == null ? void 0 : l.node) == null ? void 0 : o.size) ?? Vt((f = (c = t == null ? void 0 : t.data) == null ? void 0 : c.node) == null ? void 0 : f.dimensions) ?? e ?? {
    width: Number((t == null ? void 0 : t.width) ?? (t == null ? void 0 : t.w) ?? 140),
    height: Number((t == null ? void 0 : t.height) ?? (t == null ? void 0 : t.h) ?? 80)
  };
}
function Lt(t) {
  const e = Et(t);
  return e ? { x: Number(e[0] ?? 0), y: Number(e[1] ?? 0) } : !t || typeof t != "object" ? null : "x" in t || "y" in t ? { x: Number(t.x ?? 0), y: Number(t.y ?? 0) } : "left" in t || "top" in t ? { x: Number(t.left ?? 0), y: Number(t.top ?? 0) } : null;
}
function Vt(t) {
  const e = Et(t);
  return e ? { width: Number(e[0] ?? 140), height: Number(e[1] ?? 80) } : !t || typeof t != "object" ? null : "width" in t || "height" in t ? { width: Number(t.width ?? 140), height: Number(t.height ?? 80) } : "w" in t || "h" in t ? { width: Number(t.w ?? 140), height: Number(t.h ?? 80) } : null;
}
function Dt(t, e, n) {
  return !t || typeof t != "object" ? !1 : Et(t) ? (t[0] = e, t[1] = n, !0) : "x" in t || "y" in t ? (t.x = e, t.y = n, !0) : "left" in t || "top" in t ? (t.left = e, t.top = n, !0) : !1;
}
function $t(t, e, n) {
  return !t || typeof t != "object" ? !1 : Et(t) ? (t[0] = e, t[1] = n, !0) : "width" in t || "height" in t ? (t.width = e, t.height = n, !0) : "w" in t || "h" in t ? (t.w = e, t.h = n, !0) : !1;
}
function Bs(t, e) {
  if (!t || typeof t != "object")
    return !1;
  if (Et(t) && t.length >= 4)
    return t[0] = e.x, t[1] = e.y, t[2] = e.width, t[3] = e.height, !0;
  let n = Dt(t, e.x, e.y);
  return n = $t(t, e.width, e.height) || n, ("right" in t || "bottom" in t) && (t.right = e.x + e.width, t.bottom = e.y + e.height, n = !0), n;
}
function pi(t, e) {
  for (const n of go(t))
    nf(n, e);
}
function go(t) {
  const e = Xi(t), n = [t, e, ...yo(t)], i = /* @__PURE__ */ new Set();
  return n.filter((s) => !s || typeof s != "object" || i.has(s) ? !1 : (i.add(s), !0));
}
function yo(t) {
  const e = [], n = /* @__PURE__ */ new Set(), i = (s, r) => {
    if (!(!s || typeof s != "object" || n.has(s) || r > 4)) {
      n.add(s), e.push(s);
      for (const l of ef(s))
        i(l, r + 1);
    }
  };
  return i(t, 0), e;
}
function ef(t) {
  var e, n, i, s, r, l, o, c, f, u, d, y, g, v, A, D, E, P, z, T, K, bt, ut, H, k, X, yt, dt, ot, Kt, ne, it, G, q, p, S, j, O, F, Y, et, lt, wt, vt, xt, Pt, ni, a, h, m, x, b, w, I, C, N, _, L, M, R, $, W, Z, tt, ft, mt, Ot, jt, pe, Be, At;
  return !t || typeof t != "object" ? [] : [
    t.node,
    t._node,
    t.__node,
    t.rawNode,
    t.liteGraphNode,
    t.litegraphNode,
    t.comfyNode,
    t.value,
    t.ref,
    t.item,
    t.target,
    (e = t.internals) == null ? void 0 : e.userNode,
    (i = (n = t.internals) == null ? void 0 : n.userNode) == null ? void 0 : i.node,
    (r = (s = t.internals) == null ? void 0 : s.userNode) == null ? void 0 : r._node,
    (o = (l = t.internals) == null ? void 0 : l.userNode) == null ? void 0 : o.rawNode,
    (f = (c = t.internals) == null ? void 0 : c.userNode) == null ? void 0 : f.liteGraphNode,
    (d = (u = t.internals) == null ? void 0 : u.userNode) == null ? void 0 : d.litegraphNode,
    (g = (y = t.internals) == null ? void 0 : y.userNode) == null ? void 0 : g.comfyNode,
    (D = (A = (v = t.internals) == null ? void 0 : v.userNode) == null ? void 0 : A.data) == null ? void 0 : D.node,
    (z = (P = (E = t.internals) == null ? void 0 : E.userNode) == null ? void 0 : P.data) == null ? void 0 : z._node,
    (bt = (K = (T = t.internals) == null ? void 0 : T.userNode) == null ? void 0 : K.data) == null ? void 0 : bt.rawNode,
    (k = (H = (ut = t.internals) == null ? void 0 : ut.userNode) == null ? void 0 : H.data) == null ? void 0 : k.liteGraphNode,
    (dt = (yt = (X = t.internals) == null ? void 0 : X.userNode) == null ? void 0 : yt.data) == null ? void 0 : dt.litegraphNode,
    (ne = (Kt = (ot = t.internals) == null ? void 0 : ot.userNode) == null ? void 0 : Kt.data) == null ? void 0 : ne.comfyNode,
    (it = t.data) == null ? void 0 : it.node,
    (G = t.data) == null ? void 0 : G._node,
    (q = t.data) == null ? void 0 : q.rawNode,
    (p = t.data) == null ? void 0 : p.liteGraphNode,
    (S = t.data) == null ? void 0 : S.litegraphNode,
    (j = t.data) == null ? void 0 : j.comfyNode,
    (O = t.data) == null ? void 0 : O.value,
    (F = t.data) == null ? void 0 : F.ref,
    (Y = t.data) == null ? void 0 : Y.item,
    (et = t.data) == null ? void 0 : et.target,
    (wt = (lt = t.data) == null ? void 0 : lt.node) == null ? void 0 : wt.node,
    (xt = (vt = t.data) == null ? void 0 : vt.node) == null ? void 0 : xt._node,
    (ni = (Pt = t.data) == null ? void 0 : Pt.node) == null ? void 0 : ni.rawNode,
    (h = (a = t.data) == null ? void 0 : a.node) == null ? void 0 : h.liteGraphNode,
    (x = (m = t.data) == null ? void 0 : m.node) == null ? void 0 : x.litegraphNode,
    (w = (b = t.data) == null ? void 0 : b.node) == null ? void 0 : w.comfyNode,
    (N = (C = (I = t.data) == null ? void 0 : I.node) == null ? void 0 : C.data) == null ? void 0 : N.node,
    (M = (L = (_ = t.data) == null ? void 0 : _.node) == null ? void 0 : L.data) == null ? void 0 : M._node,
    (W = ($ = (R = t.data) == null ? void 0 : R.node) == null ? void 0 : $.data) == null ? void 0 : W.rawNode,
    (ft = (tt = (Z = t.data) == null ? void 0 : Z.node) == null ? void 0 : tt.data) == null ? void 0 : ft.liteGraphNode,
    (jt = (Ot = (mt = t.data) == null ? void 0 : mt.node) == null ? void 0 : Ot.data) == null ? void 0 : jt.litegraphNode,
    (At = (Be = (pe = t.data) == null ? void 0 : pe.node) == null ? void 0 : Be.data) == null ? void 0 : At.comfyNode
  ].filter(Boolean);
}
function nf(t, e) {
  var r, l, o, c, f, u, d, y, g, v, A, D, E, P, z, T;
  sf(t, e);
  const n = Bs(t.bounding, e) || Bs(t.bounds, e);
  let i = Dt(t.pos, e.x, e.y);
  i = Dt(t.position, e.x, e.y) || i, i = Dt(t.positionAbsolute, e.x, e.y) || i, i = Dt(t.computedPosition, e.x, e.y) || i, i = Dt((r = t.internals) == null ? void 0 : r.positionAbsolute, e.x, e.y) || i, i = Dt(t._pos, e.x, e.y) || i, i = Dt((l = t.layout) == null ? void 0 : l.position, e.x, e.y) || i, i = Dt((o = t.state) == null ? void 0 : o.position, e.x, e.y) || i, i = Dt((c = t.data) == null ? void 0 : c.position, e.x, e.y) || i, i = Dt((u = (f = t.data) == null ? void 0 : f.node) == null ? void 0 : u.pos, e.x, e.y) || i, i = Dt((y = (d = t.data) == null ? void 0 : d.node) == null ? void 0 : y.position, e.x, e.y) || i;
  let s = $t(t.size, e.width, e.height);
  s = $t(t.dimensions, e.width, e.height) || s, s = $t(t.measured, e.width, e.height) || s, s = $t(t.computedSize, e.width, e.height) || s, s = $t((g = t.internals) == null ? void 0 : g.dimensions, e.width, e.height) || s, s = $t(t._size, e.width, e.height) || s, s = $t((v = t.layout) == null ? void 0 : v.size, e.width, e.height) || s, s = $t((A = t.state) == null ? void 0 : A.size, e.width, e.height) || s, s = $t((D = t.data) == null ? void 0 : D.size, e.width, e.height) || s, s = $t((P = (E = t.data) == null ? void 0 : E.node) == null ? void 0 : P.size, e.width, e.height) || s, s = $t((T = (z = t.data) == null ? void 0 : z.node) == null ? void 0 : T.dimensions, e.width, e.height) || s, rf(t, e), of(t, e), !n && !i && (t.x = e.x, t.y = e.y, t.position = { x: e.x, y: e.y }), !n && !s && (t.width = e.width, t.height = e.height, t.dimensions = { width: e.width, height: e.height }), Ee(t, "setPosition", lf(t, e)), Ee(t, "setPos", e.x, e.y), Ee(t, "setSize", cf(t, e)), Ee(t, "onResize", [e.width, e.height]), Ee(t, "setDirty"), Ee(t, "setDirtyCanvas", !0, !0);
}
function sf(t, e) {
  if (!(!t || typeof t != "object")) {
    if (t.pos && typeof t.pos == "object" && Et(t.pos))
      try {
        t.pos = [e.x, e.y];
      } catch (n) {
        console.warn("[SmartAlign] assigning node.pos failed", n);
      }
    if (t.size && typeof t.size == "object" && Et(t.size))
      try {
        t.size = [e.width, e.height];
      } catch (n) {
        console.warn("[SmartAlign] assigning node.size failed", n);
      }
  }
}
function rf(t, e) {
  xe(t, "position", e), xe(t, "positionAbsolute", e), xe(t, "computedPosition", e), xe(t != null && t._pos && !Et(t._pos) ? t : null, "_pos", e), xe(t == null ? void 0 : t.layout, "position", e), xe(t == null ? void 0 : t.state, "position", e), xe(t == null ? void 0 : t.data, "position", e);
}
function xe(t, e, n) {
  if (!(!t || !t[e] || typeof t[e] != "object" || Et(t[e]))) {
    if ("x" in t[e] || "y" in t[e]) {
      t[e] = { ...t[e], x: n.x, y: n.y };
      return;
    }
    ("left" in t[e] || "top" in t[e]) && (t[e] = { ...t[e], left: n.x, top: n.y });
  }
}
function of(t, e) {
  Se(t, "dimensions", e), Se(t, "measured", e), Se(t, "computedSize", e), Se(t == null ? void 0 : t.internals, "dimensions", e), Se(t == null ? void 0 : t.layout, "size", e), Se(t == null ? void 0 : t.state, "size", e), Se(t == null ? void 0 : t.data, "size", e);
}
function Se(t, e, n) {
  if (!(!t || !t[e] || typeof t[e] != "object" || Et(t[e]))) {
    if ("width" in t[e] || "height" in t[e]) {
      t[e] = { ...t[e], width: n.width, height: n.height };
      return;
    }
    ("w" in t[e] || "h" in t[e]) && (t[e] = { ...t[e], w: n.width, h: n.height });
  }
}
function lf(t, e) {
  return t != null && t.position && !Et(t.position) ? { x: e.x, y: e.y } : [e.x, e.y];
}
function cf(t, e) {
  return t != null && t.dimensions && !Et(t.dimensions) ? { width: e.width, height: e.height } : [e.width, e.height];
}
function Ee(t, e, ...n) {
  const i = t == null ? void 0 : t[e];
  if (typeof i == "function")
    try {
      i.apply(t, n);
    } catch (s) {
      console.warn(`[SmartAlign] ${e} failed`, s);
    }
}
function uf(t, e) {
  var s, r, l, o, c, f, u, d, y, g, v;
  const n = t == null ? void 0 : t.canvas, i = e.graph;
  ff(n), (s = i == null ? void 0 : i.setDirtyCanvas) == null || s.call(i, !0, !0), (r = i == null ? void 0 : i.change) == null || r.call(i), (l = i == null ? void 0 : i.setDirty) == null || l.call(i), (o = i == null ? void 0 : i.afterChange) == null || o.call(i), (c = n == null ? void 0 : n.setDirty) == null || c.call(n, !0, !0), (f = n == null ? void 0 : n.setDirtyCanvas) == null || f.call(n, !0, !0), (u = n == null ? void 0 : n.setDirtyCanvas) == null || u.call(n, !0), (d = n == null ? void 0 : n.draw) == null || d.call(n, !0, !0), (y = n == null ? void 0 : n.draw) == null || y.call(n, !0), (v = (g = t == null ? void 0 : t.graph) == null ? void 0 : g.setDirtyCanvas) == null || v.call(g, !0, !0);
}
function ff(t) {
  if (!(!t || typeof t != "object")) {
    for (const e of [
      "pointer_is_down",
      "is_mouse_down",
      "mouse_is_down",
      "dragging",
      "dragging_canvas",
      "dragging_node",
      "dragging_rectangle",
      "selected_dragging",
      "resizing_node",
      "node_dragged",
      "node_capturing_input"
    ])
      e in t && typeof t[e] != "function" && (t[e] = !1);
    "pointerDown" in t && typeof t.pointerDown != "function" && (t.pointerDown = !1), "last_mouseclick" in t && (t.last_mouseclick = 0);
  }
}
function af(t, e, n) {
  var s, r;
  const i = ((s = t == null ? void 0 : t.extensionManager) == null ? void 0 : s.toast) ?? ((r = t == null ? void 0 : t.ui) == null ? void 0 : r.toast);
  if (i != null && i.add) {
    i.add({ severity: n, summary: "Smart Align", detail: e, life: 2500 });
    return;
  }
  console[n === "error" ? "error" : n === "warning" ? "warn" : "log"](`[SmartAlign] ${e}`);
}
function Hs(t, e) {
  return t.find((n) => n.locatorId === e);
}
class ks {
  constructor(e) {
    bn(this, "mode", "canvas");
    this.app = e;
  }
  isAvailable() {
    var e, n, i;
    return !!(((n = (e = this.app) == null ? void 0 : e.canvas) == null ? void 0 : n.graph) ?? ((i = this.app) == null ? void 0 : i.graph));
  }
  getActiveGraphContext() {
    return Wu(this.app);
  }
  getSelectedItems(e) {
    return Yu(this.app, e).map((n) => zs(n, e)).filter((n) => !!n).filter((n) => !n.locked);
  }
  applyTransforms(e, n) {
    this.applyTransformsToItems(e, this.getSelectedItems(e), n);
  }
  applyTransformsToItems(e, n, i) {
    let s = 0;
    const r = [], l = this.selectedGroupChildLocatorIds(e, n);
    for (const o of i) {
      const c = Hs(n, o.locatorId);
      if (!c) {
        r.push({ locatorId: o.locatorId, reason: "item-not-found", transform: o });
        continue;
      }
      if (c.type !== "group" && l.has(c.locatorId)) {
        s += 1;
        continue;
      }
      const f = Ti(c.ref);
      pi(c.ref, o), this.applyVueFlowTransform(c, o);
      const u = c.type === "group" ? this.moveGroupChildren(e, c, o) : 0, d = Ti(c.ref), y = tf(c.ref, o) || this.vueFlowStateMatches(c, o);
      y && (s += 1), r.push({
        locatorId: c.locatorId,
        id: c.id,
        before: f,
        transform: o,
        after: d,
        matched: y,
        movedGroupChildren: u
      });
    }
    return s < i.length && console.warn("[SmartAlign] Some transforms did not verify after write", r), this.refresh(e), s;
  }
  createSnapshot(e, n) {
    return {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      graphId: e.graphId,
      isRoot: e.isRoot,
      createdAt: Date.now(),
      items: n.map((i) => ({
        locatorId: i.locatorId,
        id: i.id,
        x: i.x,
        y: i.y,
        width: i.width,
        height: i.height
      }))
    };
  }
  restoreSnapshot(e) {
    const n = this.getActiveGraphContext();
    if (n.graphId !== e.graphId || n.isRoot !== e.isRoot) {
      this.showToast("Please return to the graph where the operation was made before undoing.", "warning");
      return;
    }
    const i = this.getSelectedItems(n);
    for (const s of e.items) {
      const r = Hs(i, s.locatorId);
      r && (pi(r.ref, s), this.applyVueFlowTransform(r, s));
    }
    this.refresh(n);
  }
  refresh(e) {
    uf(this.app, e);
  }
  showToast(e, n = "info") {
    af(this.app, e, n);
  }
  selectedGroupChildLocatorIds(e, n) {
    const i = /* @__PURE__ */ new Set();
    for (const s of n.filter((r) => r.type === "group"))
      for (const r of this.groupChildItems(e, s))
        i.add(r.locatorId);
    return i;
  }
  moveGroupChildren(e, n, i) {
    const s = i.x - n.x, r = i.y - n.y;
    if (Math.abs(s) < 0.5 && Math.abs(r) < 0.5)
      return 0;
    let l = 0;
    for (const o of this.groupChildItems(e, n)) {
      const c = {
        locatorId: o.locatorId,
        x: o.x + s,
        y: o.y + r,
        width: o.width,
        height: o.height
      };
      pi(o.ref, c), this.applyVueFlowTransform(o, c), l += 1;
    }
    return l;
  }
  groupChildItems(e, n) {
    const i = e.graph, s = (i == null ? void 0 : i._nodes) ?? (i == null ? void 0 : i.nodes) ?? [];
    if (!Array.isArray(s))
      return [];
    const r = this.nativeGroupChildren(n.ref, s);
    return (r.length > 0 ? r : s).map((o) => zs(o, e)).filter((o) => !!o).filter((o) => o.type !== "group" && !o.locked).filter((o) => r.length > 0 || df(o, n));
  }
  nativeGroupChildren(e, n) {
    const i = e;
    if (!i || typeof i != "object")
      return [];
    if (Array.isArray(i._nodes) && i._nodes.length > 0)
      return i._nodes;
    for (const s of ["computeInsideNodes", "recomputeInsideNodes"]) {
      const r = i[s];
      if (typeof r == "function")
        try {
          const l = r.call(i, n);
          if (Array.isArray(l))
            return l;
          if (Array.isArray(i._nodes))
            return i._nodes;
        } catch (l) {
          console.warn(`[SmartAlign] ${s} failed`, l);
        }
    }
    return [];
  }
  applyVueFlowTransform(e, n) {
    var l, o, c, f, u, d, y, g, v, A, D, E, P;
    const i = {
      position: { x: n.x, y: n.y },
      dimensions: { width: n.width, height: n.height },
      style: {
        width: n.width,
        height: n.height
      }
    }, s = String(e.id), r = [
      (l = this.app) == null ? void 0 : l.vueFlow,
      (c = (o = this.app) == null ? void 0 : o.canvas) == null ? void 0 : c.vueFlow,
      (u = (f = this.app) == null ? void 0 : f.extensionManager) == null ? void 0 : u.vueFlow,
      (g = (y = (d = this.app) == null ? void 0 : d.extensionManager) == null ? void 0 : y.workspace) == null ? void 0 : g.vueFlow,
      (A = (v = this.app) == null ? void 0 : v.workflowStore) == null ? void 0 : A.vueFlow,
      (D = this.app) == null ? void 0 : D.nodeStore,
      (P = (E = this.app) == null ? void 0 : E.canvas) == null ? void 0 : P.nodeStore,
      ...this.discoverNodeUpdateTargets()
    ];
    for (const z of r)
      this.safeApplyVueFlowUpdate(z, s, i);
    this.forceRenderedNodePosition(s, n);
  }
  forceRenderedNodePosition(e, n) {
    if (typeof document > "u")
      return;
    const i = hf(e), s = [
      `.vue-flow__node[data-id="${i}"]`,
      `.vue-flow__node[id="${i}"]`,
      `[data-node-id="${i}"]`,
      `[data-id="${i}"]`
    ];
    for (const r of Array.from(document.querySelectorAll(s.join(","))))
      r.style.transform = `translate(${n.x}px, ${n.y}px)`;
  }
  vueFlowStateMatches(e, n) {
    const i = String(e.id);
    return this.discoverNodeUpdateTargets().some((s) => {
      const r = this.findNodeInUpdateTarget(s, i);
      return r ? this.nodePayloadMatches(r, n) : !1;
    });
  }
  safeApplyVueFlowUpdate(e, n, i) {
    if (!(!e || typeof e != "object")) {
      for (const s of ["updateNode", "updateNodeData", "setNode", "patchNode"]) {
        const r = e == null ? void 0 : e[s];
        if (typeof r == "function")
          try {
            r.call(e, n, s === "updateNodeData" ? i.data ?? i : i);
          } catch (l) {
            console.warn(`[SmartAlign] ${s} failed`, l);
          }
      }
      if (typeof e.$patch == "function")
        try {
          e.$patch((s) => {
            this.patchNodeCollections(s, n, i);
          });
        } catch (s) {
          console.warn("[SmartAlign] $patch failed", s);
        }
      this.patchNodeCollections(e, n, i);
    }
  }
  patchNodeCollections(e, n, i) {
    var r, l, o, c, f;
    const s = ((r = e == null ? void 0 : e.nodes) == null ? void 0 : r.value) ?? (e == null ? void 0 : e.nodes);
    if (Array.isArray(s)) {
      const u = s.findIndex((y) => String(y == null ? void 0 : y.id) === n), d = u >= 0 ? s[u] : null;
      d && s.splice(u, 1, this.patchedVueFlowNode(d, i));
    }
    for (const u of [
      ((l = e == null ? void 0 : e.nodeLookup) == null ? void 0 : l.value) ?? (e == null ? void 0 : e.nodeLookup),
      ((o = e == null ? void 0 : e.nodeInternals) == null ? void 0 : o.value) ?? (e == null ? void 0 : e.nodeInternals),
      ((c = e == null ? void 0 : e.nodeMap) == null ? void 0 : c.value) ?? (e == null ? void 0 : e.nodeMap),
      ((f = e == null ? void 0 : e.nodesById) == null ? void 0 : f.value) ?? (e == null ? void 0 : e.nodesById)
    ])
      this.patchNodeMap(u, n, i);
  }
  findNodeInUpdateTarget(e, n) {
    var s, r, l, o, c;
    const i = ((s = e == null ? void 0 : e.nodes) == null ? void 0 : s.value) ?? (e == null ? void 0 : e.nodes);
    if (Array.isArray(i)) {
      const f = i.find((u) => String(u == null ? void 0 : u.id) === n);
      if (f)
        return f;
    }
    for (const f of [
      ((r = e == null ? void 0 : e.nodeLookup) == null ? void 0 : r.value) ?? (e == null ? void 0 : e.nodeLookup),
      ((l = e == null ? void 0 : e.nodeInternals) == null ? void 0 : l.value) ?? (e == null ? void 0 : e.nodeInternals),
      ((o = e == null ? void 0 : e.nodeMap) == null ? void 0 : o.value) ?? (e == null ? void 0 : e.nodeMap),
      ((c = e == null ? void 0 : e.nodesById) == null ? void 0 : c.value) ?? (e == null ? void 0 : e.nodesById)
    ]) {
      const u = this.findNodeInMap(f, n);
      if (u)
        return u;
    }
    return null;
  }
  findNodeInMap(e, n) {
    return e ? e instanceof Map ? e.get(n) ?? null : typeof e == "object" ? e[n] ?? null : null : null;
  }
  nodePayloadMatches(e, n) {
    var r;
    const i = (r = e == null ? void 0 : e.internals) == null ? void 0 : r.userNode;
    return [e, i].filter(Boolean).some((l) => {
      const o = l.position ?? l.positionAbsolute ?? l.computedPosition, c = l.dimensions ?? l.measured;
      return Math.abs(Number(o == null ? void 0 : o.x) - n.x) < 0.5 && Math.abs(Number(o == null ? void 0 : o.y) - n.y) < 0.5 && (c === void 0 || Math.abs(Number(c == null ? void 0 : c.width) - n.width) < 0.5 && Math.abs(Number(c == null ? void 0 : c.height) - n.height) < 0.5);
    });
  }
  patchNodeMap(e, n, i) {
    if (e) {
      if (e instanceof Map) {
        const s = e.get(n);
        s && e.set(n, this.patchedVueFlowNode(s, i));
        return;
      }
      typeof e == "object" && e[n] && (e[n] = this.patchedVueFlowNode(e[n], i));
    }
  }
  patchedVueFlowNode(e, n) {
    var r;
    const i = (r = e == null ? void 0 : e.internals) == null ? void 0 : r.userNode, s = {
      ...e,
      position: { ...(e == null ? void 0 : e.position) ?? {}, ...n.position },
      positionAbsolute: { ...(e == null ? void 0 : e.positionAbsolute) ?? {}, ...n.position },
      computedPosition: { ...(e == null ? void 0 : e.computedPosition) ?? {}, ...n.position },
      dimensions: { ...(e == null ? void 0 : e.dimensions) ?? {}, ...n.dimensions },
      measured: { ...(e == null ? void 0 : e.measured) ?? {}, ...n.dimensions },
      style: { ...(e == null ? void 0 : e.style) ?? {}, ...n.style }
    };
    return i && typeof i == "object" && (s.internals = { ...e.internals ?? {}, userNode: this.patchedVueFlowNode(i, n) }), s;
  }
  discoverNodeUpdateTargets() {
    var r, l, o, c;
    const e = [
      this.app,
      (r = this.app) == null ? void 0 : r.canvas,
      (l = this.app) == null ? void 0 : l.extensionManager,
      (c = (o = this.app) == null ? void 0 : o.extensionManager) == null ? void 0 : c.workspace,
      ...this.vueRuntimeRoots()
    ], n = [], i = /* @__PURE__ */ new Set(), s = (f, u) => {
      if (!(!f || typeof f != "object" || i.has(f) || u > 2)) {
        i.add(f), this.looksLikeNodeUpdateTarget(f) && n.push(f);
        for (const d of Object.keys(f).slice(0, 80))
          try {
            s(f[d], u + 1);
          } catch {
          }
      }
    };
    for (const f of e)
      s(f, 0);
    return n;
  }
  vueRuntimeRoots() {
    var i, s, r, l, o, c, f, u;
    if (typeof document > "u")
      return [];
    const e = [], n = [
      document.querySelector("#app"),
      document.querySelector(".vue-flow"),
      ...Array.from(document.querySelectorAll(".vue-flow__node")).slice(0, 20)
    ].filter(Boolean);
    for (const d of n) {
      const y = d.__vue_app__;
      if (y) {
        e.push(y, y._context, (i = y.config) == null ? void 0 : i.globalProperties);
        const v = (l = (r = (s = y.config) == null ? void 0 : s.globalProperties) == null ? void 0 : r.$pinia) == null ? void 0 : l._s;
        v instanceof Map && e.push(...Array.from(v.values()));
      }
      let g = d.__vueParentComponent;
      for (let v = 0; g && v < 5; v += 1) {
        e.push(g, g.proxy, g.exposed, g.setupState, g.props, g.appContext);
        const A = (u = (f = (c = (o = g.appContext) == null ? void 0 : o.config) == null ? void 0 : c.globalProperties) == null ? void 0 : f.$pinia) == null ? void 0 : u._s;
        A instanceof Map && e.push(...Array.from(A.values())), g = g.parent;
      }
    }
    return e;
  }
  looksLikeNodeUpdateTarget(e) {
    var s, r, l;
    if (!e || typeof e != "object")
      return !1;
    if (typeof e.updateNode == "function" || typeof e.setNode == "function" || typeof e.patchNode == "function")
      return !0;
    const n = ((s = e.nodes) == null ? void 0 : s.value) ?? e.nodes;
    return Array.isArray(n) && n.some((o) => (o == null ? void 0 : o.id) !== void 0 && (o == null ? void 0 : o.position)) ? !0 : [((r = e.nodeLookup) == null ? void 0 : r.value) ?? e.nodeLookup, ((l = e.nodeInternals) == null ? void 0 : l.value) ?? e.nodeInternals].some((o) => o instanceof Map ? Array.from(o.values()).some((c) => {
      var f, u;
      return (c == null ? void 0 : c.id) !== void 0 || ((u = (f = c == null ? void 0 : c.internals) == null ? void 0 : f.userNode) == null ? void 0 : u.id) !== void 0;
    }) : !1);
  }
}
function hf(t) {
  return typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(t) : t.replace(/["\\]/g, "\\$&");
}
function df(t, e) {
  return t.left >= e.left - 2 && t.right <= e.right + 2 && t.top >= e.top - 2 && t.bottom <= e.bottom + 2;
}
class pf {
  constructor(e) {
    bn(this, "mode", "vue");
    this.app = e;
  }
  isAvailable() {
    var e, n, i, s, r, l;
    return !!((n = (e = this.app) == null ? void 0 : e.canvas) != null && n.vueFlow || (i = this.app) != null && i.vueFlow || (s = this.app) != null && s.nodeStore || (l = (r = this.app) == null ? void 0 : r.canvas) != null && l.nodeStore || window.__comfy__);
  }
  getActiveGraphContext() {
    var e, n, i;
    return {
      graph: ((n = (e = this.app) == null ? void 0 : e.canvas) == null ? void 0 : n.graph) ?? ((i = this.app) == null ? void 0 : i.graph) ?? null,
      graphId: null,
      isRoot: !0,
      depth: 0
    };
  }
  getSelectedItems(e) {
    const n = this.getSelectedV2Nodes();
    return n.length === 0 ? [] : n.map((i) => this.normalizeVueFlowNode(i, e)).filter((i) => i !== null).filter((i) => !i.locked);
  }
  applyTransforms(e, n) {
    this.applyTransformsToItems(e, this.getSelectedItems(e), n);
  }
  applyTransformsToItems(e, n, i) {
    var r, l;
    let s = 0;
    for (const o of i) {
      const c = n.find((d) => d.locatorId === o.locatorId);
      if (!c) continue;
      const f = c.ref;
      let u = !1;
      this.updateVueFlowNode(f, o) && (u = !0), this.setNodeProps(f, o) && (u = !0), (r = f.data) != null && r.node && typeof f.data.node == "object" && (this.applyToLiteNode(f.data.node, o), u = !0), (l = f.internals) != null && l.userNode && typeof f.internals.userNode == "object" && (this.setNodeProps(f.internals.userNode, o), u = !0), this.forceDomPosition(String(f.id), o), u && s++;
    }
    return this.refresh(e), s;
  }
  createSnapshot(e, n) {
    return {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      graphId: e.graphId,
      isRoot: e.isRoot,
      createdAt: Date.now(),
      items: n.map((i) => ({
        locatorId: i.locatorId,
        id: i.id,
        x: i.x,
        y: i.y,
        width: i.width,
        height: i.height
      }))
    };
  }
  restoreSnapshot(e) {
    var s;
    const n = this.getActiveGraphContext(), i = this.getSelectedItems(n);
    for (const r of e.items) {
      const l = i.find((c) => c.locatorId === r.locatorId);
      if (!l) continue;
      const o = l.ref;
      this.updateVueFlowNode(o, r), this.setNodeProps(o, r), this.forceDomPosition(String(o.id), r), (s = o.data) != null && s.node && this.applyToLiteNode(o.data.node, r);
    }
    this.refresh(n);
  }
  refresh(e) {
    var n, i, s, r, l, o;
    this.safeCall((i = (n = this.app) == null ? void 0 : n.canvas) == null ? void 0 : i.graph, "setDirtyCanvas", !0, !0), this.safeCall((s = this.app) == null ? void 0 : s.canvas, "setDirty", !0, !0), this.safeCall((r = this.app) == null ? void 0 : r.canvas, "setDirtyCanvas", !0, !0), this.safeCall((l = this.app) == null ? void 0 : l.canvas, "draw", !0, !0), this.safeCall((o = this.app) == null ? void 0 : o.graph, "setDirtyCanvas", !0, !0), this.triggerVueFlowRender();
  }
  showToast(e, n = "info") {
    var r, l, o, c;
    const i = ((l = (r = this.app) == null ? void 0 : r.extensionManager) == null ? void 0 : l.toast) ?? ((c = (o = this.app) == null ? void 0 : o.ui) == null ? void 0 : c.toast);
    if (i != null && i.add) {
      i.add({ severity: n, summary: "Smart Align", detail: e, life: 2500 });
      return;
    }
    console[n === "error" ? "error" : n === "warning" ? "warn" : "log"](`[SmartAlign] ${e}`);
  }
  getSelectedV2Nodes() {
    var s, r, l, o;
    const e = this.v2SelectionRoots(), n = [];
    for (const c of e)
      n.push(...this.resolveSelectionCollection(c == null ? void 0 : c.selected_nodes, e)), n.push(...this.resolveSelectionCollection(c == null ? void 0 : c.selectedNodes, e)), n.push(...this.resolveSelectionCollection(c == null ? void 0 : c.selectedItems, e)), n.push(...this.resolveSelectionCollection((s = c == null ? void 0 : c.selection) == null ? void 0 : s.nodes, e)), n.push(...this.resolveSelectionCollection((r = c == null ? void 0 : c.selection) == null ? void 0 : r.items, e)), n.push(...this.resolveSelectionCollection((l = c == null ? void 0 : c.selection) == null ? void 0 : l.selectedNodes, e)), n.push(...this.resolveSelectionCollection((o = c == null ? void 0 : c.selection) == null ? void 0 : o.selectedItems, e));
    const i = this.uniqueV2Nodes(n, e);
    if (i.length > 0) return i;
    for (const c of e)
      n.push(...this.selectedNodesFromCollections(c));
    return n.push(...this.selectedNodesFromDom(e)), this.uniqueV2Nodes(n, e);
  }
  v2SelectionRoots() {
    var i, s, r, l, o, c, f, u, d, y;
    const e = [
      (s = (i = this.app) == null ? void 0 : i.canvas) == null ? void 0 : s.vueFlow,
      (r = this.app) == null ? void 0 : r.vueFlow,
      (o = (l = this.app) == null ? void 0 : l.canvas) == null ? void 0 : o.nodeStore,
      (c = this.app) == null ? void 0 : c.nodeStore,
      (f = this.app) == null ? void 0 : f.canvas,
      this.app,
      (u = this.app) == null ? void 0 : u.extensionManager,
      (y = (d = this.app) == null ? void 0 : d.extensionManager) == null ? void 0 : y.workspace,
      ...this.vueRuntimeRoots()
    ], n = /* @__PURE__ */ new Set();
    return e.filter((g) => !g || typeof g != "object" || n.has(g) ? !1 : (n.add(g), !0));
  }
  resolveSelectionCollection(e, n) {
    const i = this.unwrapRef(e);
    if (!i) return [];
    if (Array.isArray(i))
      return i.map((r) => this.resolveSelectedNode(r, n)).filter(Boolean);
    if (i instanceof Map)
      return Array.from(i.entries()).map(([r, l]) => this.resolveSelectedEntry(r, l, n)).filter(Boolean);
    if (i instanceof Set)
      return Array.from(i.values()).map((r) => this.resolveSelectedNode(r, n)).filter(Boolean);
    if (typeof i == "object") {
      if (this.looksLikeV2Node(i)) {
        const r = this.resolveSelectedNode(i, n);
        return r ? [r] : [];
      }
      return Object.entries(i).map(([r, l]) => this.resolveSelectedEntry(r, l, n)).filter(Boolean);
    }
    const s = this.resolveSelectedNode(i, n);
    return s ? [s] : [];
  }
  resolveSelectedEntry(e, n, i) {
    return n === !1 || n === null || n === void 0 ? null : n === !0 || n === 1 || n === "true" ? this.findV2NodeById(e, i) : this.resolveSelectedNode(n, i) ?? this.findV2NodeById(e, i);
  }
  resolveSelectedNode(e, n) {
    var r, l;
    if (e == null) return null;
    if (typeof e != "object")
      return this.findV2NodeById(e, n);
    const i = e, s = [
      i.node,
      i.group,
      i.item,
      i.value,
      i.ref,
      (r = i.data) == null ? void 0 : r.node,
      (l = i.internals) == null ? void 0 : l.userNode,
      i
    ];
    for (const o of s) {
      if (o == null) continue;
      if (typeof o != "object") {
        const f = this.findV2NodeById(o, n);
        if (f) return f;
        continue;
      }
      const c = this.v2NodeId(o);
      if (c !== null)
        return this.findV2NodeById(c, n) ?? o;
      if (this.looksLikeV2Node(o))
        return o;
    }
    return null;
  }
  selectedNodesFromCollections(e) {
    const n = [], i = [
      e == null ? void 0 : e.nodes,
      e == null ? void 0 : e.nodeLookup,
      e == null ? void 0 : e.nodeInternals,
      e == null ? void 0 : e.nodeMap,
      e == null ? void 0 : e.nodesById
    ];
    for (const s of i)
      for (const r of this.nodesFromCollection(s))
        this.isSelectedV2Node(r) && n.push(r);
    return n;
  }
  nodesFromCollection(e) {
    const n = this.unwrapRef(e);
    return n ? Array.isArray(n) ? n.filter(Boolean) : n instanceof Map || n instanceof Set ? Array.from(n.values()).filter(Boolean) : typeof n == "object" ? this.looksLikeV2Node(n) ? [n] : Object.values(n).filter(Boolean) : [] : [];
  }
  selectedNodesFromDom(e) {
    var s, r, l, o, c, f;
    if (typeof document > "u") return [];
    const n = [
      ".vue-flow__node.selected",
      ".vue-flow__node.vue-flow__node-selected",
      '.vue-flow__node[aria-selected="true"]',
      '.vue-flow__node[data-selected="true"]'
    ], i = [];
    for (const u of Array.from(document.querySelectorAll(n.join(",")))) {
      const d = ((s = u.dataset) == null ? void 0 : s.id) ?? ((r = u.dataset) == null ? void 0 : r.nodeId) ?? u.getAttribute("data-id") ?? u.id, y = d ? this.findV2NodeById(d, e) : null;
      if (y) {
        i.push(y);
        continue;
      }
      const g = u.__vueParentComponent, v = ((l = g == null ? void 0 : g.exposed) == null ? void 0 : l.node) ?? ((o = g == null ? void 0 : g.props) == null ? void 0 : o.node) ?? ((c = g == null ? void 0 : g.setupState) == null ? void 0 : c.node) ?? ((f = g == null ? void 0 : g.proxy) == null ? void 0 : f.node), A = this.resolveSelectedNode(v, e);
      A && i.push(A);
    }
    return i;
  }
  findV2NodeById(e, n) {
    if (e == null) return null;
    const i = String(e);
    for (const s of n) {
      const r = [
        s == null ? void 0 : s.nodes,
        s == null ? void 0 : s.nodeLookup,
        s == null ? void 0 : s.nodeInternals,
        s == null ? void 0 : s.nodeMap,
        s == null ? void 0 : s.nodesById
      ];
      for (const l of r)
        for (const o of this.nodesFromCollection(l))
          if (this.v2NodeMatchesId(o, i)) return o;
    }
    return null;
  }
  uniqueV2Nodes(e, n) {
    const i = [], s = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
    for (const l of e) {
      const o = this.resolveSelectedNode(l, n) ?? l;
      if (!o || typeof o != "object") continue;
      const c = this.v2NodeId(o);
      if (c !== null) {
        if (s.has(c)) continue;
        s.add(c);
      } else {
        if (r.has(o)) continue;
        r.add(o);
      }
      i.push(o);
    }
    return i;
  }
  vueRuntimeRoots() {
    var i, s, r, l, o, c, f, u;
    if (typeof document > "u") return [];
    const e = [], n = [
      document.querySelector("#app"),
      document.querySelector(".vue-flow"),
      ...Array.from(document.querySelectorAll(".vue-flow__node")).slice(0, 20)
    ].filter(Boolean);
    for (const d of n) {
      const y = d.__vue_app__;
      if (y) {
        e.push(y, y._context, (i = y.config) == null ? void 0 : i.globalProperties);
        const v = (l = (r = (s = y.config) == null ? void 0 : s.globalProperties) == null ? void 0 : r.$pinia) == null ? void 0 : l._s;
        v instanceof Map && e.push(...Array.from(v.values()));
      }
      let g = d.__vueParentComponent;
      for (let v = 0; g && v < 5; v += 1) {
        e.push(g, g.proxy, g.exposed, g.setupState, g.props, g.appContext);
        const A = (u = (f = (c = (o = g.appContext) == null ? void 0 : o.config) == null ? void 0 : c.globalProperties) == null ? void 0 : f.$pinia) == null ? void 0 : u._s;
        A instanceof Map && e.push(...Array.from(A.values())), g = g.parent;
      }
    }
    return e;
  }
  isSelectedV2Node(e) {
    var n, i, s, r;
    return !!(e != null && e.selected || e != null && e.isSelected || e != null && e._selected || (n = e == null ? void 0 : e.data) != null && n.selected || (i = e == null ? void 0 : e.internals) != null && i.selected || (r = (s = e == null ? void 0 : e.internals) == null ? void 0 : s.userNode) != null && r.selected);
  }
  looksLikeV2Node(e) {
    var n, i;
    return !!(e && typeof e == "object" && (e.id !== void 0 || e.graph_node_id !== void 0 || e.position !== void 0 || e.positionAbsolute !== void 0 || e.computedPosition !== void 0 || ((n = e.data) == null ? void 0 : n.node) !== void 0 || ((i = e.internals) == null ? void 0 : i.userNode) !== void 0));
  }
  v2NodeMatchesId(e, n) {
    var i, s, r, l;
    return this.v2NodeId(e) === n || String(((s = (i = e == null ? void 0 : e.data) == null ? void 0 : i.node) == null ? void 0 : s.id) ?? "") === n || String(((l = (r = e == null ? void 0 : e.internals) == null ? void 0 : r.userNode) == null ? void 0 : l.id) ?? "") === n;
  }
  v2NodeId(e) {
    var i, s, r, l, o;
    const n = (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e.graph_node_id) ?? ((i = e == null ? void 0 : e.data) == null ? void 0 : i.id) ?? ((r = (s = e == null ? void 0 : e.data) == null ? void 0 : s.node) == null ? void 0 : r.id) ?? ((o = (l = e == null ? void 0 : e.internals) == null ? void 0 : l.userNode) == null ? void 0 : o.id);
    return n == null || n === "" ? null : String(n);
  }
  unwrapRef(e) {
    return (e == null ? void 0 : e.value) ?? e;
  }
  cssEscape(e) {
    return typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : e.replace(/["\\]/g, "\\$&");
  }
  normalizeVueFlowNode(e, n) {
    var l, o;
    if (!e) return null;
    const i = String(e.id ?? e.graph_node_id ?? "");
    if (!i) return null;
    const s = this.readPosition(e), r = this.readSize(e);
    return oo({
      id: i,
      graphId: n.graphId,
      type: this.isGroupLike(e) ? "group" : "node",
      ref: e,
      x: s.x,
      y: s.y,
      width: r.width,
      height: r.height,
      locked: !!(e.locked ?? ((l = e.data) == null ? void 0 : l.locked) ?? !1),
      collapsed: !!(e.collapsed ?? ((o = e.data) == null ? void 0 : o.collapsed) ?? !1)
    });
  }
  readPosition(e) {
    var i, s, r, l, o, c;
    const n = this.readPositionObject(e.position) ?? this.readPositionObject(e.computedPosition) ?? this.readPositionObject(e.positionAbsolute) ?? this.readPositionObject((i = e.internals) == null ? void 0 : i.positionAbsolute) ?? this.readPositionObject((s = e.data) == null ? void 0 : s.position) ?? this.readPositionObject((l = (r = e.data) == null ? void 0 : r.node) == null ? void 0 : l.pos) ?? this.readPositionObject((c = (o = e.data) == null ? void 0 : o.node) == null ? void 0 : c.position);
    return n || { x: Number(e.x ?? 0), y: Number(e.y ?? 0) };
  }
  readSize(e) {
    var i, s, r, l, o, c, f;
    const n = this.readSizeObject(e.size) ?? this.readSizeObject(e.dimensions) ?? this.readSizeObject(e.measured) ?? this.readSizeObject(e.computedSize) ?? this.readSizeObject((i = e.internals) == null ? void 0 : i.dimensions) ?? this.readSizeObject((s = e.data) == null ? void 0 : s.size) ?? this.readSizeObject((r = e.data) == null ? void 0 : r.dimensions) ?? this.readSizeObject((o = (l = e.data) == null ? void 0 : l.node) == null ? void 0 : o.size) ?? this.readSizeObject((f = (c = e.data) == null ? void 0 : c.node) == null ? void 0 : f.dimensions) ?? this.readDomSize(e);
    return n || { width: Number(e.width ?? e.w ?? 140), height: Number(e.height ?? e.h ?? 80) };
  }
  readPositionObject(e) {
    return Array.isArray(e) ? { x: Number(e[0] ?? 0), y: Number(e[1] ?? 0) } : !e || typeof e != "object" ? null : "x" in e || "y" in e ? { x: Number(e.x ?? 0), y: Number(e.y ?? 0) } : "left" in e || "top" in e ? { x: Number(e.left ?? 0), y: Number(e.top ?? 0) } : null;
  }
  readSizeObject(e) {
    return Array.isArray(e) ? { width: Number(e[0] ?? 140), height: Number(e[1] ?? 80) } : !e || typeof e != "object" ? null : "width" in e || "height" in e ? { width: Number(e.width ?? 140), height: Number(e.height ?? 80) } : "w" in e || "h" in e ? { width: Number(e.w ?? 140), height: Number(e.h ?? 80) } : null;
  }
  readDomSize(e) {
    if (typeof document > "u") return null;
    const n = this.v2NodeId(e);
    if (!n) return null;
    try {
      const i = this.cssEscape(n), s = [
        `.vue-flow__node[data-id="${i}"]`,
        `[data-node-id="${i}"]`,
        `[data-id="${i}"]`
      ];
      for (const r of document.querySelectorAll(s.join(","))) {
        const l = r.getBoundingClientRect(), o = r.offsetWidth || parseFloat(r.style.width) || l.width, c = r.offsetHeight || parseFloat(r.style.height) || l.height;
        if (Number.isFinite(o) && Number.isFinite(c) && o > 0 && c > 0)
          return { width: o, height: c };
      }
    } catch {
    }
    return null;
  }
  isGroupLike(e) {
    var i, s;
    const n = (e.type ?? "").toLowerCase();
    return !!(n.includes("group") || n.includes("subgraph") || (s = (i = e.data) == null ? void 0 : i.node) != null && s.computeInsideNodes);
  }
  updateVueFlowNode(e, n) {
    var c, f, u, d, y, g, v;
    const i = ((f = (c = this.app) == null ? void 0 : c.canvas) == null ? void 0 : f.vueFlow) ?? ((u = this.app) == null ? void 0 : u.vueFlow), s = ((y = (d = this.app) == null ? void 0 : d.canvas) == null ? void 0 : y.nodeStore) ?? ((g = this.app) == null ? void 0 : g.nodeStore), r = String(e.id);
    let l = !1;
    const o = {
      position: { x: n.x, y: n.y },
      dimensions: { width: n.width, height: n.height }
    };
    for (const A of [i, s].filter(Boolean)) {
      for (const P of ["updateNode", "setNode", "patchNode"]) {
        const z = A[P];
        if (typeof z == "function")
          try {
            z.call(A, r, P === "patchNode" ? { position: o.position } : o), l = !0;
          } catch {
          }
      }
      const D = this.unwrapArray(A.nodes), E = D.findIndex((P) => String(P.id) === r);
      if (E >= 0)
        try {
          D[E] = { ...D[E], ...o }, l = !0;
        } catch {
        }
    }
    try {
      const A = document.querySelector(`[data-id="${CSS.escape(r)}"]`);
      if (A) {
        const D = A.__vueParentComponent;
        if ((v = D == null ? void 0 : D.exposed) != null && v.node) {
          const E = D.exposed.node;
          E.position && (E.position.x = n.x, E.position.y = n.y, l = !0);
        }
      }
    } catch {
    }
    return l;
  }
  setNodeProps(e, n) {
    if (!e || typeof e != "object") return !1;
    let i = !1;
    const s = ["position", "computedPosition", "positionAbsolute"];
    for (const r of s)
      e[r] && typeof e[r] == "object" && !Array.isArray(e[r]) && (e[r].x = n.x, e[r].y = n.y, i = !0);
    return e.dimensions && typeof e.dimensions == "object" && (e.dimensions.width = n.width, e.dimensions.height = n.height, i = !0), e.measured && typeof e.measured == "object" && (e.measured.width = n.width, e.measured.height = n.height), i;
  }
  forceDomPosition(e, n) {
    if (!(typeof document > "u" || typeof CSS > "u"))
      try {
        const i = CSS.escape(e), s = [
          `.vue-flow__node[data-id="${i}"]`,
          `[data-node-id="${i}"]`
        ];
        for (const r of document.querySelectorAll(s.join(",")))
          r.style.transform = `translate(${n.x}px, ${n.y}px)`;
      } catch {
      }
  }
  applyToLiteNode(e, n) {
    e && (e.pos && (Array.isArray(e.pos) ? (e.pos[0] = n.x, e.pos[1] = n.y) : (e.pos.x = n.x, e.pos.y = n.y)), e.size && (Array.isArray(e.size) ? (e.size[0] = n.width, e.size[1] = n.height) : (e.size.width = n.width, e.size.height = n.height)), e.x = n.x, e.y = n.y, e.width = n.width, e.height = n.height);
  }
  triggerVueFlowRender() {
    var n, i, s, r, l;
    const e = ((i = (n = this.app) == null ? void 0 : n.canvas) == null ? void 0 : i.vueFlow) ?? ((s = this.app) == null ? void 0 : s.vueFlow);
    if (e) {
      if (typeof e.emit == "function")
        try {
          e.emit("viewport-changed", {});
        } catch {
        }
      try {
        const o = ((r = e.nodes) == null ? void 0 : r.value) ?? e.nodes;
        if (Array.isArray(o)) {
          const c = [...o];
          Array.isArray((l = e.nodes) == null ? void 0 : l.value) ? e.nodes.value = c : e.nodes = c;
        }
      } catch {
      }
    }
  }
  unwrapArray(e) {
    if (!e) return [];
    const n = e.value ?? e;
    return Array.isArray(n) ? n : [];
  }
  safeCall(e, n, ...i) {
    if (!(!e || typeof e[n] != "function"))
      try {
        e[n](...i);
      } catch {
      }
  }
}
class Ji {
  constructor() {
    bn(this, "mode", "unknown");
  }
  isAvailable() {
    return !1;
  }
  getActiveGraphContext() {
    return { graph: null, graphId: null, isRoot: !0, depth: 0 };
  }
  getSelectedItems() {
    return [];
  }
  applyTransforms(e, n) {
  }
  createSnapshot(e) {
    return {
      id: `${Date.now()}`,
      graphId: e.graphId,
      isRoot: e.isRoot,
      createdAt: Date.now(),
      items: []
    };
  }
  restoreSnapshot() {
  }
  refresh() {
  }
  showToast(e, n = "info") {
    console[n === "error" ? "error" : n === "warning" ? "warn" : "log"](`[SmartAlign] ${e}`);
  }
}
function gf(t) {
  var e, n, i, s, r, l, o, c;
  return t ? (e = t.canvas) != null && e.vueFlow || t.vueFlow || t.nodeStore || (n = t.canvas) != null && n.nodeStore || window.__comfy__ ? "v2" : (s = (i = t.canvas) == null ? void 0 : i.graph) != null && s._nodes || (l = (r = t.canvas) == null ? void 0 : r.graph) != null && l.nodes || (o = t.graph) != null && o._nodes || (c = t.graph) != null && c.nodes || window.LiteGraph ? "v1" : "unknown" : "unknown";
}
function Zi(t) {
  switch (gf(t)) {
    case "v1":
      return console.log("[SmartAlign] 检测到 ComfyUI 1.0 (LiteGraph) 画布"), new ks(t);
    case "v2":
      return console.log("[SmartAlign] 检测到 ComfyUI 2.0 (VueFlow) 画布"), new pf(t);
    case "unknown":
    default:
      return console.warn("[SmartAlign] 无法检测画布版本，尝试 GraphAdapter"), t ? new ks(t) : new Ji();
  }
}
let Ie = null, ze = null;
function yf(t) {
  return ze = t, Ie = Zi(t), Ie;
}
function ti() {
  return Ie || (console.warn("[SmartAlign] adapter has not been initialized"), Ie = ze ? Zi(ze) : new Ji()), Ie;
}
function mn(t = ze) {
  return ze = t, Ie = t ? Zi(t) : new Ji(), Ie;
}
function Ei() {
  return ze;
}
function mo(t, e, n) {
  const i = e.length > 0 && e.every((r) => r.type === "group"), s = t === "distribute-vertical";
  return i ? s ? n.groupVerticalSpacing : n.groupHorizontalSpacing : s ? n.nodeVerticalSpacing : n.nodeHorizontalSpacing;
}
const he = /* @__PURE__ */ cu("smart-align-panel", {
  state: () => ({
    isAlignPanelOpen: !1,
    holdMode: !1,
    isAltPressed: !1,
    hoveredAction: null,
    spacing: 32,
    nodeHorizontalSpacing: 50,
    nodeVerticalSpacing: 50,
    groupHorizontalSpacing: 50,
    groupVerticalSpacing: 50,
    cyberpunkNodeGlow: !1,
    cyberpunkLinkGlow: !1,
    cyberpunkLinkGlowColor: "#00e5ff",
    position: {
      x: 96,
      y: 120
    }
  }),
  actions: {
    toggleAlignPanel() {
      if (this.isAlignPanelOpen) {
        this.closeAll();
        return;
      }
      this.isAlignPanelOpen = !0;
    },
    openAlignPanel() {
      this.isAlignPanelOpen = !0;
    },
    closeAlignPanel() {
      this.isAlignPanelOpen = !1, this.hoveredAction = null;
    },
    closeAll() {
      this.isAlignPanelOpen = !1, this.hoveredAction = null;
    },
    setPosition(t, e) {
      this.position = { x: t, y: e };
    },
    setAltPressed(t) {
      this.isAltPressed = t;
    },
    setHoveredAction(t) {
      this.hoveredAction = t;
    },
    setHoldMode(t) {
      this.holdMode = t;
    },
    setNodeHorizontalSpacing(t) {
      this.nodeHorizontalSpacing = t, this.spacing = t;
    },
    setNodeVerticalSpacing(t) {
      this.nodeVerticalSpacing = t;
    },
    setGroupHorizontalSpacing(t) {
      this.groupHorizontalSpacing = t;
    },
    setGroupVerticalSpacing(t) {
      this.groupVerticalSpacing = t;
    },
    setCyberpunkNodeGlow(t) {
      this.cyberpunkNodeGlow = t;
    },
    setCyberpunkLinkGlow(t) {
      this.cyberpunkLinkGlow = t;
    },
    setCyberpunkLinkGlowColor(t) {
      this.cyberpunkLinkGlowColor = t;
    }
  }
}), mf = { class: "sa-spacing-control sa-spacing-horizontal" }, bf = { class: "sa-spacing-control sa-spacing-vertical" }, wf = /* @__PURE__ */ Wn({
  __name: "AlignFloatingPanel",
  setup(t) {
    const e = he(), n = an({
      get: () => e.nodeHorizontalSpacing,
      set: (o) => e.setNodeHorizontalSpacing(o)
    }), i = an({
      get: () => e.nodeVerticalSpacing,
      set: (o) => e.setNodeVerticalSpacing(o)
    }), s = [
      { action: "align-top", title: "顶部对齐", icon: "align-top", area: "top-left" },
      { action: "distribute-horizontal-top", title: "横向分布并顶部对齐", icon: "three-vertical", area: "top-center" },
      { action: "stretch-top", title: "顶部拉伸", icon: "stretch-top", area: "top-right" },
      { action: "align-left", title: "左对齐", icon: "align-left", area: "left-top" },
      { action: "distribute-vertical", title: "纵向分布", icon: "three-horizontal", area: "left-center" },
      { action: "stretch-left", title: "左侧拉伸", icon: "stretch-left", area: "left-bottom" },
      { action: "align-right", title: "右对齐", icon: "align-right", area: "right-top" },
      { action: "stretch-horizontal", title: "横向双侧拉伸", icon: "stretch-horizontal", area: "right-center" },
      { action: "stretch-right", title: "右侧拉伸", icon: "stretch-right", area: "right-bottom" },
      { action: "align-bottom", title: "底部对齐", icon: "align-bottom", area: "bottom-left" },
      { action: "stretch-vertical", title: "统一高度", icon: "equal-height", area: "bottom-center" },
      { action: "stretch-bottom", title: "底部拉伸", icon: "stretch-bottom", area: "bottom-right" }
    ];
    function r(o) {
      const c = mn(), f = c.getActiveGraphContext(), u = c.getSelectedItems(f);
      new co(ti()).execute(o, {
        reverse: e.isAltPressed,
        spacing: mo(o, u, e)
      }), e.holdMode && e.closeAll();
    }
    function l(o) {
      e.setHoveredAction(o);
    }
    return (o, c) => (ct(), at("section", {
      class: Le(["sa-align-panel", { "is-alt": me(e).isAltPressed }]),
      style: Hn({ left: `${me(e).position.x}px`, top: `${me(e).position.y}px` })
    }, [
      (ct(), at(zt, null, Tr(s, (f) => Ht(Cu, {
        key: f.action,
        class: Le(`sa-area-${f.area}`),
        action: f.action,
        title: f.title,
        icon: f.icon,
        active: me(e).hoveredAction === f.action,
        onTrigger: r,
        onHover: l
      }, null, 8, ["class", "action", "title", "icon", "active"])), 64)),
      V("label", mf, [
        c[2] || (c[2] = V("span", null, "横向间距", -1)),
        os(V("input", {
          "onUpdate:modelValue": c[0] || (c[0] = (f) => n.value = f),
          type: "number",
          min: "0",
          max: "999",
          step: "1"
        }, null, 512), [
          [
            Fs,
            n.value,
            void 0,
            { number: !0 }
          ]
        ])
      ]),
      V("label", bf, [
        c[3] || (c[3] = V("span", null, "纵向间距", -1)),
        os(V("input", {
          "onUpdate:modelValue": c[1] || (c[1] = (f) => i.value = f),
          type: "number",
          min: "0",
          max: "999",
          step: "1"
        }, null, 512), [
          [
            Fs,
            i.value,
            void 0,
            { number: !0 }
          ]
        ])
      ])
    ], 6));
  }
}), _f = {
  key: 0,
  class: "sa-cyberpunk-overlay"
}, xf = ["x", "y", "width", "height"], Sf = /* @__PURE__ */ Wn({
  __name: "CyberpunkGlowOverlay",
  setup(t) {
    const e = he(), n = /* @__PURE__ */ Nn([]), i = an(() => T(e.cyberpunkLinkGlowColor, "#00e5ff")), s = /* @__PURE__ */ Nn(/* @__PURE__ */ new Set()), r = /* @__PURE__ */ Nn(!1), l = [
      '[role="dialog"]',
      '[aria-modal="true"]',
      ".p-dialog",
      ".p-dialog-mask",
      ".modal",
      ".comfy-modal",
      ".settings-container",
      ".settings-dialog"
    ];
    let o = 0, c = 0, f = null, u = null;
    const d = /* @__PURE__ */ new Map();
    function y(p) {
      var j, O;
      const S = ((j = p == null ? void 0 : p.canvas) == null ? void 0 : j.canvas) ?? (p == null ? void 0 : p.canvasEl) ?? document.querySelector("canvas");
      return ((O = S == null ? void 0 : S.getBoundingClientRect) == null ? void 0 : O.call(S)) ?? null;
    }
    function g(p) {
      const S = p.getBoundingClientRect(), j = window.getComputedStyle(p);
      return S.width > 0 && S.height > 0 && j.display !== "none" && j.visibility !== "hidden";
    }
    function v() {
      return l.some(
        (p) => Array.from(document.querySelectorAll(p)).some(
          (S) => !S.closest("#smart-align-root") && g(S)
        )
      );
    }
    function A(p, S, j) {
      var vt, xt, Pt;
      const O = y(p), F = (vt = p == null ? void 0 : p.canvas) == null ? void 0 : vt.ds, Y = Number((F == null ? void 0 : F.scale) ?? ((xt = p == null ? void 0 : p.canvas) == null ? void 0 : xt.scale) ?? 1), et = (F == null ? void 0 : F.offset) ?? ((Pt = p == null ? void 0 : p.canvas) == null ? void 0 : Pt.offset) ?? [0, 0], lt = (O == null ? void 0 : O.left) ?? 0, wt = (O == null ? void 0 : O.top) ?? 0;
      return [lt + (S + Number((et == null ? void 0 : et[0]) ?? 0)) * Y, wt + (j + Number((et == null ? void 0 : et[1]) ?? 0)) * Y];
    }
    function D(p, S) {
      var et, lt;
      const [j, O] = A(p, S.x, S.y), F = (et = p == null ? void 0 : p.canvas) == null ? void 0 : et.ds, Y = Number((F == null ? void 0 : F.scale) ?? ((lt = p == null ? void 0 : p.canvas) == null ? void 0 : lt.scale) ?? 1);
      return {
        id: S.locatorId,
        x: j,
        y: O,
        width: S.width * Y,
        height: S.height * Y
      };
    }
    function E(p) {
      const S = (p == null ? void 0 : p._nodes) ?? (p == null ? void 0 : p.nodes) ?? [];
      return Array.isArray(S) ? S.filter(Boolean) : [];
    }
    function P(p) {
      const S = p == null ? void 0 : p.links, j = [];
      Array.isArray(S) ? j.push(...S.filter((F) => F && typeof F == "object")) : S instanceof Map ? j.push(...Array.from(S.values()).filter((F) => F && typeof F == "object")) : S && typeof S == "object" && j.push(...Object.values(S).filter((F) => F && typeof F == "object"));
      const O = new Set(j.map((F) => X(F)));
      for (const F of z(p))
        O.has(X(F)) || (j.push(F), O.add(X(F)));
      return j;
    }
    function z(p) {
      const S = /* @__PURE__ */ new Map();
      for (const O of E(p))
        (Array.isArray(O == null ? void 0 : O.inputs) ? O.inputs : []).forEach((Y, et) => {
          (Y == null ? void 0 : Y.link) !== void 0 && (Y == null ? void 0 : Y.link) !== null && S.set(String(Y.link), { nodeId: O == null ? void 0 : O.id, slot: et });
        });
      const j = [];
      for (const O of E(p))
        (Array.isArray(O == null ? void 0 : O.outputs) ? O.outputs : []).forEach((Y, et) => {
          const lt = Array.isArray(Y == null ? void 0 : Y.links) ? Y.links : [];
          for (const wt of lt) {
            const vt = S.get(String(wt));
            vt && j.push({
              id: wt,
              origin_id: O == null ? void 0 : O.id,
              origin_slot: et,
              target_id: vt.nodeId,
              target_slot: vt.slot
            });
          }
        });
      return j;
    }
    function T(p, S) {
      var j, O;
      if (typeof p == "string") {
        const F = K(p);
        return F || (bt(p) ? p : S);
      }
      if (p && typeof p == "object") {
        const F = p;
        return T(F.value ?? F.color ?? ((j = F.target) == null ? void 0 : j.value) ?? ((O = F.detail) == null ? void 0 : O.value), S);
      }
      return S;
    }
    function K(p) {
      const S = p.trim();
      return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(S) ? S : /^([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(S) ? `#${S}` : null;
    }
    function bt(p) {
      var S;
      return !p || p === "[object Object]" ? !1 : typeof CSS < "u" && ((S = CSS.supports) != null && S.call(CSS, "color", p)) ? !0 : /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(p);
    }
    function ut(p) {
      return new Set(p.filter((S) => S.type !== "group").map((S) => S.id));
    }
    function H(p) {
      return Array.isArray(p) ? p[1] : (p == null ? void 0 : p.origin_id) ?? (p == null ? void 0 : p.originId) ?? (p == null ? void 0 : p.from_id) ?? (p == null ? void 0 : p.fromId) ?? (p == null ? void 0 : p.source_id) ?? (p == null ? void 0 : p.sourceId);
    }
    function k(p) {
      return Array.isArray(p) ? p[3] : (p == null ? void 0 : p.target_id) ?? (p == null ? void 0 : p.targetId) ?? (p == null ? void 0 : p.to_id) ?? (p == null ? void 0 : p.toId) ?? (p == null ? void 0 : p.destination_id) ?? (p == null ? void 0 : p.destinationId);
    }
    function X(p) {
      return String(Array.isArray(p) ? p[0] : (p == null ? void 0 : p.id) ?? `${H(p)}-${k(p)}`);
    }
    function yt(p, S = s.value) {
      return S.has(String(H(p))) || S.has(String(k(p)));
    }
    function dt(p = /* @__PURE__ */ new Set()) {
      for (const [S, j] of d.entries())
        p.has(S) || (j.color === void 0 ? (delete j.link.color, delete j.link._color) : (j.link.color = j.color, j.link._color = j.color), d.delete(S));
    }
    function ot(p, S, j) {
      var F, Y, et, lt, wt, vt;
      const O = new Set(S.map(X));
      dt(O);
      for (const xt of S) {
        const Pt = X(xt);
        d.has(Pt) || d.set(Pt, { link: xt, color: xt == null ? void 0 : xt.color }), xt.color = j, xt._color = j, xt.strokeStyle = j, xt.fgcolor = j;
      }
      (Y = (F = p == null ? void 0 : p.canvas) == null ? void 0 : F.setDirty) == null || Y.call(F, !0, !0), (lt = (et = p == null ? void 0 : p.canvas) == null ? void 0 : et.setDirtyCanvas) == null || lt.call(et, !0, !0), (vt = (wt = p == null ? void 0 : p.graph) == null ? void 0 : wt.setDirtyCanvas) == null || vt.call(wt, !0, !0);
    }
    function Kt(p) {
      return p.find((S) => S ? Array.isArray(S) ? S.length >= 5 : typeof S == "object" && ("id" in S || "origin_id" in S || "originId" in S || "target_id" in S || "targetId" in S || "from_id" in S || "to_id" in S) : !1) ?? null;
    }
    function ne(p, S) {
      p.shadowColor = S, p.shadowBlur = 16, p.shadowOffsetX = 0, p.shadowOffsetY = 0;
    }
    function it() {
      const p = Ei(), S = p == null ? void 0 : p.canvas;
      !S || f === S || typeof S.renderLink != "function" || (f && u && (f.renderLink = u), f = S, u = S.renderLink, S.renderLink = function(O, ...F) {
        const Y = Kt(F);
        if (!e.cyberpunkLinkGlow || !Y || !yt(Y))
          return u == null ? void 0 : u.apply(this, [O, ...F]);
        const et = i.value, lt = F.length >= 6 ? 5 : -1, wt = lt >= 0 ? F[lt] : void 0;
        lt >= 0 && (F[lt] = et), O.save(), ne(O, et);
        try {
          return u == null ? void 0 : u.apply(this, [O, ...F]);
        } finally {
          O.restore(), lt >= 0 && (F[lt] = wt);
        }
      });
    }
    function G() {
      it(), c = window.requestAnimationFrame(G);
    }
    function q() {
      try {
        if (r.value = v(), r.value) {
          s.value = /* @__PURE__ */ new Set(), dt(), n.value = [], o = window.requestAnimationFrame(q);
          return;
        }
        const p = Ei(), S = ti(), j = S.getActiveGraphContext(), O = S.getSelectedItems(j), F = ut(O);
        if (s.value = F, n.value = e.cyberpunkNodeGlow ? O.map((Y) => D(p, Y)) : [], e.cyberpunkLinkGlow && j.graph) {
          const Y = P(j.graph).filter((et) => yt(et, F));
          ot(p, Y, i.value);
        } else
          dt();
      } catch {
        s.value = /* @__PURE__ */ new Set(), dt(), n.value = [];
      }
      o = window.requestAnimationFrame(q);
    }
    return Ui(() => {
      c = window.requestAnimationFrame(G), o = window.requestAnimationFrame(q);
    }), Yn(() => {
      window.cancelAnimationFrame(c), window.cancelAnimationFrame(o), f && u && (f.renderLink = u), dt();
    }), (p, S) => me(e).cyberpunkNodeGlow && !r.value ? (ct(), at("svg", _f, [
      S[0] || (S[0] = V("defs", null, [
        V("filter", {
          id: "sa-cyberpunk-node-glow",
          x: "-80%",
          y: "-80%",
          width: "260%",
          height: "260%"
        }, [
          V("feDropShadow", {
            dx: "0",
            dy: "0",
            stdDeviation: "4",
            "flood-color": "#00e5ff",
            "flood-opacity": "0.95"
          }),
          V("feDropShadow", {
            dx: "0",
            dy: "0",
            stdDeviation: "10",
            "flood-color": "#ff2bd6",
            "flood-opacity": "0.75"
          }),
          V("feDropShadow", {
            dx: "0",
            dy: "0",
            stdDeviation: "18",
            "flood-color": "#ffe600",
            "flood-opacity": "0.45"
          })
        ])
      ], -1)),
      (ct(!0), at(zt, null, Tr(n.value, (j) => (ct(), at("rect", {
        key: j.id,
        class: "sa-cyberpunk-node",
        x: j.x,
        y: j.y,
        width: j.width,
        height: j.height,
        rx: "12",
        ry: "12"
      }, null, 8, xf))), 128))
    ])) : qi("", !0);
  }
}), Gs = 386, Us = 356, Ks = 14, Ge = 8, vf = /* @__PURE__ */ Wn({
  __name: "App",
  setup(t) {
    const e = he();
    function n(d) {
      var g, v;
      const y = ((g = d == null ? void 0 : d.canvas) == null ? void 0 : g.canvas) ?? (d == null ? void 0 : d.canvasEl) ?? document.querySelector("canvas");
      return ((v = y == null ? void 0 : y.getBoundingClientRect) == null ? void 0 : v.call(y)) ?? null;
    }
    function i(d, y, g) {
      var T, K, bt;
      const v = n(d), A = (T = d == null ? void 0 : d.canvas) == null ? void 0 : T.ds, D = Number((A == null ? void 0 : A.scale) ?? ((K = d == null ? void 0 : d.canvas) == null ? void 0 : K.scale) ?? 1), E = (A == null ? void 0 : A.offset) ?? ((bt = d == null ? void 0 : d.canvas) == null ? void 0 : bt.offset) ?? [0, 0], P = (v == null ? void 0 : v.left) ?? 0, z = (v == null ? void 0 : v.top) ?? 0;
      return [P + (y + Number((E == null ? void 0 : E[0]) ?? 0)) * D, z + (g + Number((E == null ? void 0 : E[1]) ?? 0)) * D];
    }
    function s(d, y, g) {
      return Math.min(Math.max(d, y), Math.max(y, g));
    }
    function r() {
      var d, y, g;
      try {
        const v = Ei(), A = ti(), D = A.getActiveGraphContext(), E = A.getSelectedItems(D);
        if (E.length < 1)
          return;
        const P = Number(((y = (d = v == null ? void 0 : v.canvas) == null ? void 0 : d.ds) == null ? void 0 : y.scale) ?? ((g = v == null ? void 0 : v.canvas) == null ? void 0 : g.scale) ?? 1), z = Math.min(...E.map((ot) => i(v, ot.left, ot.top)[0])), T = Math.min(...E.map((ot) => i(v, ot.left, ot.top)[1])), K = Math.max(...E.map((ot) => i(v, ot.right, ot.bottom)[0])), bt = Math.max(...E.map((ot) => i(v, ot.right, ot.bottom)[1])), ut = window.innerWidth - Gs - Ge, H = window.innerHeight - Us - Ge, k = K + Ks, X = z - Gs - Ks, yt = k <= ut ? k : X >= Ge ? X : s(k, Ge, ut), dt = s(T + (bt - T) / 2 - Us / 2, Ge, H);
        e.setPosition(Math.round(yt), Math.round(dt));
      } catch (v) {
        console.warn("[SmartAlign] failed to position panel near selection", v);
      }
    }
    function l(d) {
      d.key === "Alt" && e.setAltPressed(!0), d.key === "Escape" && e.closeAll();
    }
    function o(d) {
      d.key === "Alt" && e.setAltPressed(!1);
    }
    function c() {
      e.isAlignPanelOpen || r(), e.toggleAlignPanel();
    }
    function f() {
      r(), e.openAlignPanel();
    }
    function u() {
      e.closeAll();
    }
    return Ui(() => {
      window.addEventListener("keydown", l), window.addEventListener("keyup", o), window.addEventListener("smart-align:toggle-panel", c), window.addEventListener("smart-align:open-panel", f), window.addEventListener("smart-align:close-panel", u);
    }), Yn(() => {
      window.removeEventListener("keydown", l), window.removeEventListener("keyup", o), window.removeEventListener("smart-align:toggle-panel", c), window.removeEventListener("smart-align:open-panel", f), window.removeEventListener("smart-align:close-panel", u);
    }), (d, y) => (ct(), at(zt, null, [
      Ht(Sf),
      me(e).isAlignPanelOpen ? (ct(), Yr(wf, { key: 0 })) : qi("", !0)
    ], 64));
  }
}), Af = ".smart-align-root{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;pointer-events:none;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#d8d8d8}.smart-align-root *{box-sizing:border-box}.sa-cyberpunk-overlay{position:fixed;top:0;right:0;bottom:0;left:0;z-index:0;width:100vw;height:100vh;pointer-events:none;overflow:visible}.sa-cyberpunk-node{fill:none;stroke:transparent;stroke-width:0;stroke-dasharray:none;filter:none;opacity:0}.sa-cyberpunk-link-glow,.sa-cyberpunk-link-core{fill:none;stroke-linecap:round}.sa-cyberpunk-link-glow{stroke-width:16;filter:url(#sa-cyberpunk-link-glow);opacity:.58}.sa-cyberpunk-link-core{stroke-width:5;opacity:1}.sa-align-panel{position:fixed;z-index:1;width:386px;height:356px;display:grid;grid-template-columns:repeat(7,48px);grid-template-rows:repeat(6,48px);gap:12px 6px;pointer-events:none}.sa-align-button{border:1px solid #1a1a1e;background:#0b0b0c;color:#d8d8d8;cursor:pointer;width:42px;height:42px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 8px 16px #00000052;pointer-events:auto}.sa-align-glyph{width:28px;height:28px;overflow:visible}.sa-align-glyph path,.sa-align-glyph rect{fill:none;stroke:currentColor;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}.sa-align-button:hover,.sa-align-button.is-active{background:#141416;color:#fff}.sa-align-panel.is-alt .sa-align-button{border-color:#ffc21a}.sa-align-button.is-disabled{opacity:.35;cursor:not-allowed}.sa-area-top-left{grid-column:3;grid-row:1}.sa-area-top-center{grid-column:4;grid-row:1}.sa-area-top-right{grid-column:5;grid-row:1}.sa-area-left-top{grid-column:1;grid-row:3}.sa-area-left-center{grid-column:1;grid-row:4}.sa-area-left-bottom{grid-column:1;grid-row:5}.sa-area-right-top{grid-column:7;grid-row:3}.sa-area-right-center{grid-column:7;grid-row:4}.sa-area-right-bottom{grid-column:7;grid-row:5}.sa-area-bottom-left{grid-column:3;grid-row:6}.sa-area-bottom-center{grid-column:4;grid-row:6}.sa-area-bottom-right{grid-column:5;grid-row:6}.sa-spacing-control{grid-column:3 / 6;align-self:center;justify-self:center;width:160px;height:32px;display:flex;align-items:center;justify-content:center;gap:8px;padding:5px 8px;border:1px solid #1a1a1e;border-radius:10px;background:#080809;box-shadow:0 8px 16px #00000052;pointer-events:auto}.sa-spacing-horizontal{grid-row:3}.sa-spacing-vertical{grid-row:4}.sa-spacing-control span{color:#8c8c92;font-size:12px;white-space:nowrap}.sa-spacing-control input{min-width:0;width:46px;border:0;outline:0;color:#d8d8d8;background:transparent}";
function Nf() {
  const t = "smart-align-styles";
  if (document.getElementById(t))
    return;
  const e = document.createElement("style");
  e.id = t, e.textContent = Af, document.head.appendChild(e);
}
let Ws = !1;
function Cf() {
  if (Ws)
    return;
  Nf();
  let t = document.getElementById("smart-align-root");
  t || (t = document.createElement("div"), t.id = "smart-align-root", t.className = "smart-align-root", document.body.appendChild(t));
  const e = Qc(vf);
  e.use(nu()), e.mount(t), Ws = !0;
}
function If(t) {
  var n, i;
  const e = () => {
    mn(t);
    try {
      he().closeAll();
    } catch {
    }
  };
  (i = (n = t == null ? void 0 : t.canvas) == null ? void 0 : n.addEventListener) == null || i.call(n, "subgraph-opened", e), window.addEventListener("smart-align:graph-changed", e);
}
const Mf = "smart-align.setting.";
function bo(t) {
  return `${Mf}${t}`;
}
function Pf(t) {
  try {
    const e = localStorage.getItem(bo(t.id));
    return e === null ? t.defaultValue : JSON.parse(e);
  } catch {
    return t.defaultValue;
  }
}
function wo(t, e) {
  try {
    localStorage.setItem(bo(t.id), JSON.stringify(e));
  } catch {
  }
}
function Tf(t, e) {
  const n = Number(t);
  return Number.isFinite(n) ? n : e;
}
function _o(t, e) {
  var n, i;
  if (typeof t == "string")
    return Ef(t) || t || e;
  if (t && typeof t == "object") {
    const s = t;
    return _o(s.value ?? s.color ?? ((n = s.target) == null ? void 0 : n.value) ?? ((i = s.detail) == null ? void 0 : i.value), e);
  }
  return e;
}
function Ef(t) {
  const e = t.trim();
  return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(e) ? e : /^([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(e) ? `#${e}` : null;
}
function Of(t) {
  var e, n, i;
  return ((e = t == null ? void 0 : t.ui) == null ? void 0 : e.settings) ?? ((n = t == null ? void 0 : t.extensionManager) == null ? void 0 : n.setting) ?? ((i = t == null ? void 0 : t.extensionManager) == null ? void 0 : i.settings);
}
function jf(t, e) {
  t != null && t.addSetting && t.addSetting({
    id: e.id,
    name: e.name,
    category: ["zAlign", e.section, e.name],
    type: e.type,
    defaultValue: e.defaultValue,
    attrs: {
      ...e.attrs ?? {},
      ...e.type === "number" ? {
        min: e.min,
        max: e.max,
        step: e.step ?? 1
      } : {}
    },
    onChange: (n) => {
      const i = e.type === "number" ? Tf(n, e.defaultValue) : e.type === "boolean" ? !!n : _o(n, e.defaultValue);
      wo(e, i), e.onChange(i);
    }
  });
}
function Ff(t) {
  const e = he(), n = [
    {
      id: "zAlign.Shortcut.HoldMode",
      name: "Hold Mode",
      section: "Shortcut",
      type: "boolean",
      defaultValue: !1,
      onChange: (s) => e.setHoldMode(s)
    },
    {
      id: "zAlign.Effects.NodeGlow",
      name: "Cyberpunk glow on selected nodes",
      section: "Effects",
      type: "boolean",
      defaultValue: !1,
      onChange: (s) => e.setCyberpunkNodeGlow(s)
    },
    {
      id: "zAlign.Effects.LinkGlowColor",
      name: "Selected link glow color",
      section: "Effects",
      type: "color",
      defaultValue: "#00e5ff",
      attrs: {
        style: "margin-right: 96px"
      },
      onChange: (s) => e.setCyberpunkLinkGlowColor(s)
    },
    {
      id: "zAlign.Effects.LinkGlowEnabled",
      name: "Selected link glow",
      section: "Effects",
      type: "boolean",
      defaultValue: !1,
      onChange: (s) => e.setCyberpunkLinkGlow(s)
    },
    {
      id: "zAlign.Spacing.NodeVertical",
      name: "节点纵向间距",
      section: "Spacing",
      type: "number",
      defaultValue: 50,
      min: 0,
      max: 999,
      onChange: (s) => e.setNodeVerticalSpacing(s)
    },
    {
      id: "zAlign.Spacing.NodeHorizontal",
      name: "节点横向间距",
      section: "Spacing",
      type: "number",
      defaultValue: 50,
      min: 0,
      max: 999,
      onChange: (s) => e.setNodeHorizontalSpacing(s)
    },
    {
      id: "zAlign.Spacing.GroupVertical",
      name: "组纵向间距",
      section: "Spacing",
      type: "number",
      defaultValue: 50,
      min: 0,
      max: 999,
      onChange: (s) => e.setGroupVerticalSpacing(s)
    },
    {
      id: "zAlign.Spacing.GroupHorizontal",
      name: "组横向间距",
      section: "Spacing",
      type: "number",
      defaultValue: 50,
      min: 0,
      max: 999,
      onChange: (s) => e.setGroupHorizontalSpacing(s)
    }
  ], i = Of(t);
  for (const s of n) {
    const r = Pf(s);
    s.onChange(r), wo(s, r), jf(i, s);
  }
  i != null && i.addSetting || console.warn("[SmartAlign] ComfyUI settings API not found; using localStorage settings fallback");
}
function xo() {
  return new co(ti());
}
function ei(t) {
  window.dispatchEvent(new CustomEvent(t));
}
function So() {
  mn(Ae);
  const t = he();
  ei(t.holdMode ? "smart-align:open-panel" : "smart-align:toggle-panel");
}
function Rf() {
  mn(Ae), ei("smart-align:open-panel");
}
function Lf() {
  ei("smart-align:close-panel");
}
function Vf() {
  const t = he();
  if (!t.hoveredAction)
    return;
  const e = mn(Ae), n = e.getActiveGraphContext(), i = e.getSelectedItems(n);
  xo().execute(t.hoveredAction, {
    reverse: t.isAltPressed,
    spacing: mo(t.hoveredAction, i, t)
  });
}
function qs(t) {
  if (!(t instanceof HTMLElement))
    return !1;
  const e = t.tagName.toLowerCase();
  return e === "input" || e === "textarea" || e === "select" || t.isContentEditable || !!t.closest("[contenteditable='true']");
}
let Ys = !1;
function Df() {
  Ys || (window.addEventListener(
    "keydown",
    (t) => {
      if (t.key !== "`" || t.repeat || t.defaultPrevented || qs(t.target))
        return;
      if (t.preventDefault(), t.stopImmediatePropagation(), he().holdMode) {
        Rf();
        return;
      }
      So();
    },
    !0
  ), window.addEventListener(
    "keyup",
    (t) => {
      t.key !== "`" || t.defaultPrevented || qs(t.target) || !he().holdMode || (t.preventDefault(), t.stopImmediatePropagation(), Vf(), Lf());
    },
    !0
  ), Ys = !0);
}
function Ue(t, e) {
  try {
    e();
  } catch (n) {
    console.error(`[SmartAlign] ${t} failed`, n);
  }
}
Ae.registerExtension({
  name: "ComfyUI.SmartAlign",
  async setup() {
    Ue("adapter initialization", () => yf(Ae)), Ue("Vue app mount", () => Cf()), Ue("settings registration", () => Ff(Ae)), Ue("graph event registration", () => If(Ae)), Ue("fallback keybinding registration", Df), console.log("[SmartAlign] extension loaded");
  },
  commands: [
    {
      id: "smart-align.toggle-panel",
      label: "Smart Align: Toggle Panel",
      function: So
    },
    {
      id: "smart-align.close-panel",
      label: "Smart Align: Close Panel",
      function: () => ei("smart-align:close-panel")
    },
    {
      id: "smart-align.undo",
      label: "Smart Align: Undo Last Operation",
      function: () => xo().undo()
    }
  ],
  keybindings: [
    {
      combo: { key: "`" },
      commandId: "smart-align.toggle-panel"
    }
  ]
});
