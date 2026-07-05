var Co = Object.defineProperty;
var Io = (t, e, n) => e in t ? Co(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var _n = (t, e, n) => Io(t, typeof e != "symbol" ? e + "" : e, n);
import { app as Ne } from "../../scripts/app.js";
/**
* @vue/shared v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Fi(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const n of t.split(",")) e[n] = 1;
  return (n) => n in e;
}
const nt = {}, Le = [], Qt = () => {
}, Js = () => !1, Dn = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // uppercase letter
(t.charCodeAt(2) > 122 || t.charCodeAt(2) < 97), $n = (t) => t.startsWith("onUpdate:"), xt = Object.assign, Ri = (t, e) => {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}, Mo = Object.prototype.hasOwnProperty, Q = (t, e) => Mo.call(t, e), z = Array.isArray, Xe = (t) => yn(t) === "[object Map]", Po = (t) => yn(t) === "[object Set]", is = (t) => yn(t) === "[object Date]", K = (t) => typeof t == "function", pt = (t) => typeof t == "string", te = (t) => typeof t == "symbol", rt = (t) => t !== null && typeof t == "object", Zs = (t) => (rt(t) || K(t)) && K(t.then) && K(t.catch), To = Object.prototype.toString, yn = (t) => To.call(t), Eo = (t) => yn(t).slice(8, -1), Oo = (t) => yn(t) === "[object Object]", zn = (t) => pt(t) && t !== "NaN" && t[0] !== "-" && "" + parseInt(t, 10) === t, Je = /* @__PURE__ */ Fi(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Hn = (t) => {
  const e = /* @__PURE__ */ Object.create(null);
  return (n) => e[n] || (e[n] = t(n));
}, jo = /-\w/g, Gt = Hn(
  (t) => t.replace(jo, (e) => e.slice(1).toUpperCase())
), Fo = /\B([A-Z])/g, Pe = Hn(
  (t) => t.replace(Fo, "-$1").toLowerCase()
), Qs = Hn((t) => t.charAt(0).toUpperCase() + t.slice(1)), ri = Hn(
  (t) => t ? `on${Qs(t)}` : ""
), Zt = (t, e) => !Object.is(t, e), Cn = (t, ...e) => {
  for (let n = 0; n < t.length; n++)
    t[n](...e);
}, tr = (t, e, n, i = !1) => {
  Object.defineProperty(t, e, {
    configurable: !0,
    enumerable: !1,
    writable: i,
    value: n
  });
}, Li = (t) => {
  const e = parseFloat(t);
  return isNaN(e) ? t : e;
};
let ss;
const Gn = () => ss || (ss = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function kn(t) {
  if (z(t)) {
    const e = {};
    for (let n = 0; n < t.length; n++) {
      const i = t[n], s = pt(i) ? Bo(i) : kn(i);
      if (s)
        for (const r in s)
          e[r] = s[r];
    }
    return e;
  } else if (pt(t) || rt(t))
    return t;
}
const Ro = /;(?![^(]*\))/g, Lo = /:([^]+)/, Vo = /\/\*[^]*?\*\//g;
function Bo(t) {
  const e = {};
  return t.replace(Vo, "").split(Ro).forEach((n) => {
    if (n) {
      const i = n.split(Lo);
      i.length > 1 && (e[i[0].trim()] = i[1].trim());
    }
  }), e;
}
function Be(t) {
  let e = "";
  if (pt(t))
    e = t;
  else if (z(t))
    for (let n = 0; n < t.length; n++) {
      const i = Be(t[n]);
      i && (e += i + " ");
    }
  else if (rt(t))
    for (const n in t)
      t[n] && (e += n + " ");
  return e.trim();
}
const Do = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", $o = /* @__PURE__ */ Fi(Do);
function er(t) {
  return !!t || t === "";
}
function zo(t, e) {
  if (t.length !== e.length) return !1;
  let n = !0;
  for (let i = 0; n && i < t.length; i++)
    n = Vi(t[i], e[i]);
  return n;
}
function Vi(t, e) {
  if (t === e) return !0;
  let n = is(t), i = is(e);
  if (n || i)
    return n && i ? t.getTime() === e.getTime() : !1;
  if (n = te(t), i = te(e), n || i)
    return t === e;
  if (n = z(t), i = z(e), n || i)
    return n && i ? zo(t, e) : !1;
  if (n = rt(t), i = rt(e), n || i) {
    if (!n || !i)
      return !1;
    const s = Object.keys(t).length, r = Object.keys(e).length;
    if (s !== r)
      return !1;
    for (const o in t) {
      const l = t.hasOwnProperty(o), c = e.hasOwnProperty(o);
      if (l && !c || !l && c || !Vi(t[o], e[o]))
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
class nr {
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
function ir(t) {
  return new nr(t);
}
function sr() {
  return _t;
}
function Ho(t, e = !1) {
  _t && _t.cleanups.push(t);
}
let st;
const oi = /* @__PURE__ */ new WeakSet();
class rr {
  constructor(e) {
    this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, _t && (_t.active ? _t.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, oi.has(this) && (oi.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || lr(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, rs(this), cr(this);
    const e = st, n = kt;
    st = this, kt = !0;
    try {
      return this.fn();
    } finally {
      ur(this), st = e, kt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let e = this.deps; e; e = e.nextDep)
        $i(e);
      this.deps = this.depsTail = void 0, rs(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? oi.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    bi(this) && this.run();
  }
  get dirty() {
    return bi(this);
  }
}
let or = 0, Ze, Qe;
function lr(t, e = !1) {
  if (t.flags |= 8, e) {
    t.next = Qe, Qe = t;
    return;
  }
  t.next = Ze, Ze = t;
}
function Bi() {
  or++;
}
function Di() {
  if (--or > 0)
    return;
  if (Qe) {
    let e = Qe;
    for (Qe = void 0; e; ) {
      const n = e.next;
      e.next = void 0, e.flags &= -9, e = n;
    }
  }
  let t;
  for (; Ze; ) {
    let e = Ze;
    for (Ze = void 0; e; ) {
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
function cr(t) {
  for (let e = t.deps; e; e = e.nextDep)
    e.version = -1, e.prevActiveLink = e.dep.activeLink, e.dep.activeLink = e;
}
function ur(t) {
  let e, n = t.depsTail, i = n;
  for (; i; ) {
    const s = i.prevDep;
    i.version === -1 ? (i === n && (n = s), $i(i), Go(i)) : e = i, i.dep.activeLink = i.prevActiveLink, i.prevActiveLink = void 0, i = s;
  }
  t.deps = e, t.depsTail = n;
}
function bi(t) {
  for (let e = t.deps; e; e = e.nextDep)
    if (e.dep.version !== e.version || e.dep.computed && (fr(e.dep.computed) || e.dep.version !== e.version))
      return !0;
  return !!t._dirty;
}
function fr(t) {
  if (t.flags & 4 && !(t.flags & 16) || (t.flags &= -17, t.globalVersion === cn) || (t.globalVersion = cn, !t.isSSR && t.flags & 128 && (!t.deps && !t._dirty || !bi(t))))
    return;
  t.flags |= 2;
  const e = t.dep, n = st, i = kt;
  st = t, kt = !0;
  try {
    cr(t);
    const s = t.fn(t._value);
    (e.version === 0 || Zt(s, t._value)) && (t.flags |= 128, t._value = s, e.version++);
  } catch (s) {
    throw e.version++, s;
  } finally {
    st = n, kt = i, ur(t), t.flags &= -3;
  }
}
function $i(t, e = !1) {
  const { dep: n, prevSub: i, nextSub: s } = t;
  if (i && (i.nextSub = s, t.prevSub = void 0), s && (s.prevSub = i, t.nextSub = void 0), n.subs === t && (n.subs = i, !i && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      $i(r, !0);
  }
  !e && !--n.sc && n.map && n.map.delete(n.key);
}
function Go(t) {
  const { prevDep: e, nextDep: n } = t;
  e && (e.nextDep = n, t.prevDep = void 0), n && (n.prevDep = e, t.nextDep = void 0);
}
let kt = !0;
const ar = [];
function ae() {
  ar.push(kt), kt = !1;
}
function de() {
  const t = ar.pop();
  kt = t === void 0 ? !0 : t;
}
function rs(t) {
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
let cn = 0;
class ko {
  constructor(e, n) {
    this.sub = e, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class zi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e) {
    this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(e) {
    if (!st || !kt || st === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== st)
      n = this.activeLink = new ko(st, this), st.deps ? (n.prevDep = st.depsTail, st.depsTail.nextDep = n, st.depsTail = n) : st.deps = st.depsTail = n, dr(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const i = n.nextDep;
      i.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = i), n.prevDep = st.depsTail, n.nextDep = void 0, st.depsTail.nextDep = n, st.depsTail = n, st.deps === n && (st.deps = i);
    }
    return n;
  }
  trigger(e) {
    this.version++, cn++, this.notify(e);
  }
  notify(e) {
    Bi();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Di();
    }
  }
}
function dr(t) {
  if (t.dep.sc++, t.sub.flags & 4) {
    const e = t.dep.computed;
    if (e && !t.dep.subs) {
      e.flags |= 20;
      for (let i = e.deps; i; i = i.nextDep)
        dr(i);
    }
    const n = t.dep.subs;
    n !== t && (t.prevSub = n, n && (n.nextSub = t)), t.dep.subs = t;
  }
}
const On = /* @__PURE__ */ new WeakMap(), Ce = /* @__PURE__ */ Symbol(
  ""
), wi = /* @__PURE__ */ Symbol(
  ""
), un = /* @__PURE__ */ Symbol(
  ""
);
function Nt(t, e, n) {
  if (kt && st) {
    let i = On.get(t);
    i || On.set(t, i = /* @__PURE__ */ new Map());
    let s = i.get(n);
    s || (i.set(n, s = new zi()), s.map = i, s.key = n), s.track();
  }
}
function le(t, e, n, i, s, r) {
  const o = On.get(t);
  if (!o) {
    cn++;
    return;
  }
  const l = (c) => {
    c && c.trigger();
  };
  if (Bi(), e === "clear")
    o.forEach(l);
  else {
    const c = z(t), u = c && zn(n);
    if (c && n === "length") {
      const f = Number(i);
      o.forEach((d, y) => {
        (y === "length" || y === un || !te(y) && y >= f) && l(d);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && l(o.get(n)), u && l(o.get(un)), e) {
        case "add":
          c ? u && l(o.get("length")) : (l(o.get(Ce)), Xe(t) && l(o.get(wi)));
          break;
        case "delete":
          c || (l(o.get(Ce)), Xe(t) && l(o.get(wi)));
          break;
        case "set":
          Xe(t) && l(o.get(Ce));
          break;
      }
  }
  Di();
}
function Uo(t, e) {
  const n = On.get(t);
  return n && n.get(e);
}
function Te(t) {
  const e = /* @__PURE__ */ J(t);
  return e === t ? e : (Nt(e, "iterate", un), /* @__PURE__ */ Rt(t) ? e : e.map(Ut));
}
function Un(t) {
  return Nt(t = /* @__PURE__ */ J(t), "iterate", un), t;
}
function Xt(t, e) {
  return /* @__PURE__ */ he(t) ? De(/* @__PURE__ */ fe(t) ? Ut(e) : e) : Ut(e);
}
const Ko = {
  __proto__: null,
  [Symbol.iterator]() {
    return li(this, Symbol.iterator, (t) => Xt(this, t));
  },
  concat(...t) {
    return Te(this).concat(
      ...t.map((e) => z(e) ? Te(e) : e)
    );
  },
  entries() {
    return li(this, "entries", (t) => (t[1] = Xt(this, t[1]), t));
  },
  every(t, e) {
    return se(this, "every", t, e, void 0, arguments);
  },
  filter(t, e) {
    return se(
      this,
      "filter",
      t,
      e,
      (n) => n.map((i) => Xt(this, i)),
      arguments
    );
  },
  find(t, e) {
    return se(
      this,
      "find",
      t,
      e,
      (n) => Xt(this, n),
      arguments
    );
  },
  findIndex(t, e) {
    return se(this, "findIndex", t, e, void 0, arguments);
  },
  findLast(t, e) {
    return se(
      this,
      "findLast",
      t,
      e,
      (n) => Xt(this, n),
      arguments
    );
  },
  findLastIndex(t, e) {
    return se(this, "findLastIndex", t, e, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(t, e) {
    return se(this, "forEach", t, e, void 0, arguments);
  },
  includes(...t) {
    return ci(this, "includes", t);
  },
  indexOf(...t) {
    return ci(this, "indexOf", t);
  },
  join(t) {
    return Te(this).join(t);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...t) {
    return ci(this, "lastIndexOf", t);
  },
  map(t, e) {
    return se(this, "map", t, e, void 0, arguments);
  },
  pop() {
    return ke(this, "pop");
  },
  push(...t) {
    return ke(this, "push", t);
  },
  reduce(t, ...e) {
    return os(this, "reduce", t, e);
  },
  reduceRight(t, ...e) {
    return os(this, "reduceRight", t, e);
  },
  shift() {
    return ke(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(t, e) {
    return se(this, "some", t, e, void 0, arguments);
  },
  splice(...t) {
    return ke(this, "splice", t);
  },
  toReversed() {
    return Te(this).toReversed();
  },
  toSorted(t) {
    return Te(this).toSorted(t);
  },
  toSpliced(...t) {
    return Te(this).toSpliced(...t);
  },
  unshift(...t) {
    return ke(this, "unshift", t);
  },
  values() {
    return li(this, "values", (t) => Xt(this, t));
  }
};
function li(t, e, n) {
  const i = Un(t), s = i[e]();
  return i !== t && !/* @__PURE__ */ Rt(t) && (s._next = s.next, s.next = () => {
    const r = s._next();
    return r.done || (r.value = n(r.value)), r;
  }), s;
}
const Wo = Array.prototype;
function se(t, e, n, i, s, r) {
  const o = Un(t), l = o !== t && !/* @__PURE__ */ Rt(t), c = o[e];
  if (c !== Wo[e]) {
    const d = c.apply(t, r);
    return l ? Ut(d) : d;
  }
  let u = n;
  o !== t && (l ? u = function(d, y) {
    return n.call(this, Xt(t, d), y, t);
  } : n.length > 2 && (u = function(d, y) {
    return n.call(this, d, y, t);
  }));
  const f = c.call(o, u, i);
  return l && s ? s(f) : f;
}
function os(t, e, n, i) {
  const s = Un(t), r = s !== t && !/* @__PURE__ */ Rt(t);
  let o = n, l = !1;
  s !== t && (r ? (l = i.length === 0, o = function(u, f, d) {
    return l && (l = !1, u = Xt(t, u)), n.call(this, u, Xt(t, f), d, t);
  }) : n.length > 3 && (o = function(u, f, d) {
    return n.call(this, u, f, d, t);
  }));
  const c = s[e](o, ...i);
  return l ? Xt(t, c) : c;
}
function ci(t, e, n) {
  const i = /* @__PURE__ */ J(t);
  Nt(i, "iterate", un);
  const s = i[e](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ Wn(n[0]) ? (n[0] = /* @__PURE__ */ J(n[0]), i[e](...n)) : s;
}
function ke(t, e, n = []) {
  ae(), Bi();
  const i = (/* @__PURE__ */ J(t))[e].apply(t, n);
  return Di(), de(), i;
}
const qo = /* @__PURE__ */ Fi("__proto__,__v_isRef,__isVue"), hr = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((t) => t !== "arguments" && t !== "caller").map((t) => Symbol[t]).filter(te)
);
function Yo(t) {
  te(t) || (t = String(t));
  const e = /* @__PURE__ */ J(this);
  return Nt(e, "has", t), e.hasOwnProperty(t);
}
class pr {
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
      return i === (s ? r ? rl : br : r ? mr : yr).get(e) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(e) === Object.getPrototypeOf(i) ? e : void 0;
    const o = z(e);
    if (!s) {
      let c;
      if (o && (c = Ko[n]))
        return c;
      if (n === "hasOwnProperty")
        return Yo;
    }
    const l = Reflect.get(
      e,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ dt(e) ? e : i
    );
    if ((te(n) ? hr.has(n) : qo(n)) || (s || Nt(e, "get", n), r))
      return l;
    if (/* @__PURE__ */ dt(l)) {
      const c = o && zn(n) ? l : l.value;
      return s && rt(c) ? /* @__PURE__ */ Si(c) : c;
    }
    return rt(l) ? s ? /* @__PURE__ */ Si(l) : /* @__PURE__ */ Kn(l) : l;
  }
}
class gr extends pr {
  constructor(e = !1) {
    super(!1, e);
  }
  set(e, n, i, s) {
    let r = e[n];
    const o = z(e) && zn(n);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ he(r);
      if (!/* @__PURE__ */ Rt(i) && !/* @__PURE__ */ he(i) && (r = /* @__PURE__ */ J(r), i = /* @__PURE__ */ J(i)), !o && /* @__PURE__ */ dt(r) && !/* @__PURE__ */ dt(i))
        return u || (r.value = i), !0;
    }
    const l = o ? Number(n) < e.length : Q(e, n), c = Reflect.set(
      e,
      n,
      i,
      /* @__PURE__ */ dt(e) ? e : s
    );
    return e === /* @__PURE__ */ J(s) && (l ? Zt(i, r) && le(e, "set", n, i) : le(e, "add", n, i)), c;
  }
  deleteProperty(e, n) {
    const i = Q(e, n);
    e[n];
    const s = Reflect.deleteProperty(e, n);
    return s && i && le(e, "delete", n, void 0), s;
  }
  has(e, n) {
    const i = Reflect.has(e, n);
    return (!te(n) || !hr.has(n)) && Nt(e, "has", n), i;
  }
  ownKeys(e) {
    return Nt(
      e,
      "iterate",
      z(e) ? "length" : Ce
    ), Reflect.ownKeys(e);
  }
}
class Xo extends pr {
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
const Jo = /* @__PURE__ */ new gr(), Zo = /* @__PURE__ */ new Xo(), Qo = /* @__PURE__ */ new gr(!0);
const _i = (t) => t, Sn = (t) => Reflect.getPrototypeOf(t);
function tl(t, e, n) {
  return function(...i) {
    const s = this.__v_raw, r = /* @__PURE__ */ J(s), o = Xe(r), l = t === "entries" || t === Symbol.iterator && o, c = t === "keys" && o, u = s[t](...i), f = n ? _i : e ? De : Ut;
    return !e && Nt(
      r,
      "iterate",
      c ? wi : Ce
    ), xt(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: d, done: y } = u.next();
          return y ? { value: d, done: y } : {
            value: l ? [f(d[0]), f(d[1])] : f(d),
            done: y
          };
        }
      }
    );
  };
}
function xn(t) {
  return function(...e) {
    return t === "delete" ? !1 : t === "clear" ? void 0 : this;
  };
}
function el(t, e) {
  const n = {
    get(s) {
      const r = this.__v_raw, o = /* @__PURE__ */ J(r), l = /* @__PURE__ */ J(s);
      t || (Zt(s, l) && Nt(o, "get", s), Nt(o, "get", l));
      const { has: c } = Sn(o), u = e ? _i : t ? De : Ut;
      if (c.call(o, s))
        return u(r.get(s));
      if (c.call(o, l))
        return u(r.get(l));
      r !== o && r.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !t && Nt(/* @__PURE__ */ J(s), "iterate", Ce), s.size;
    },
    has(s) {
      const r = this.__v_raw, o = /* @__PURE__ */ J(r), l = /* @__PURE__ */ J(s);
      return t || (Zt(s, l) && Nt(o, "has", s), Nt(o, "has", l)), s === l ? r.has(s) : r.has(s) || r.has(l);
    },
    forEach(s, r) {
      const o = this, l = o.__v_raw, c = /* @__PURE__ */ J(l), u = e ? _i : t ? De : Ut;
      return !t && Nt(c, "iterate", Ce), l.forEach((f, d) => s.call(r, u(f), u(d), o));
    }
  };
  return xt(
    n,
    t ? {
      add: xn("add"),
      set: xn("set"),
      delete: xn("delete"),
      clear: xn("clear")
    } : {
      add(s) {
        const r = /* @__PURE__ */ J(this), o = Sn(r), l = /* @__PURE__ */ J(s), c = !e && !/* @__PURE__ */ Rt(s) && !/* @__PURE__ */ he(s) ? l : s;
        return o.has.call(r, c) || Zt(s, c) && o.has.call(r, s) || Zt(l, c) && o.has.call(r, l) || (r.add(c), le(r, "add", c, c)), this;
      },
      set(s, r) {
        !e && !/* @__PURE__ */ Rt(r) && !/* @__PURE__ */ he(r) && (r = /* @__PURE__ */ J(r));
        const o = /* @__PURE__ */ J(this), { has: l, get: c } = Sn(o);
        let u = l.call(o, s);
        u || (s = /* @__PURE__ */ J(s), u = l.call(o, s));
        const f = c.call(o, s);
        return o.set(s, r), u ? Zt(r, f) && le(o, "set", s, r) : le(o, "add", s, r), this;
      },
      delete(s) {
        const r = /* @__PURE__ */ J(this), { has: o, get: l } = Sn(r);
        let c = o.call(r, s);
        c || (s = /* @__PURE__ */ J(s), c = o.call(r, s)), l && l.call(r, s);
        const u = r.delete(s);
        return c && le(r, "delete", s, void 0), u;
      },
      clear() {
        const s = /* @__PURE__ */ J(this), r = s.size !== 0, o = s.clear();
        return r && le(
          s,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((s) => {
    n[s] = tl(s, t, e);
  }), n;
}
function Hi(t, e) {
  const n = el(t, e);
  return (i, s, r) => s === "__v_isReactive" ? !t : s === "__v_isReadonly" ? t : s === "__v_raw" ? i : Reflect.get(
    Q(n, s) && s in i ? n : i,
    s,
    r
  );
}
const nl = {
  get: /* @__PURE__ */ Hi(!1, !1)
}, il = {
  get: /* @__PURE__ */ Hi(!1, !0)
}, sl = {
  get: /* @__PURE__ */ Hi(!0, !1)
};
const yr = /* @__PURE__ */ new WeakMap(), mr = /* @__PURE__ */ new WeakMap(), br = /* @__PURE__ */ new WeakMap(), rl = /* @__PURE__ */ new WeakMap();
function ol(t) {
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
function ll(t) {
  return t.__v_skip || !Object.isExtensible(t) ? 0 : ol(Eo(t));
}
// @__NO_SIDE_EFFECTS__
function Kn(t) {
  return /* @__PURE__ */ he(t) ? t : Gi(
    t,
    !1,
    Jo,
    nl,
    yr
  );
}
// @__NO_SIDE_EFFECTS__
function cl(t) {
  return Gi(
    t,
    !1,
    Qo,
    il,
    mr
  );
}
// @__NO_SIDE_EFFECTS__
function Si(t) {
  return Gi(
    t,
    !0,
    Zo,
    sl,
    br
  );
}
function Gi(t, e, n, i, s) {
  if (!rt(t) || t.__v_raw && !(e && t.__v_isReactive))
    return t;
  const r = ll(t);
  if (r === 0)
    return t;
  const o = s.get(t);
  if (o)
    return o;
  const l = new Proxy(
    t,
    r === 2 ? i : n
  );
  return s.set(t, l), l;
}
// @__NO_SIDE_EFFECTS__
function fe(t) {
  return /* @__PURE__ */ he(t) ? /* @__PURE__ */ fe(t.__v_raw) : !!(t && t.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function he(t) {
  return !!(t && t.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Rt(t) {
  return !!(t && t.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Wn(t) {
  return t ? !!t.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function J(t) {
  const e = t && t.__v_raw;
  return e ? /* @__PURE__ */ J(e) : t;
}
function ki(t) {
  return !Q(t, "__v_skip") && Object.isExtensible(t) && tr(t, "__v_skip", !0), t;
}
const Ut = (t) => rt(t) ? /* @__PURE__ */ Kn(t) : t, De = (t) => rt(t) ? /* @__PURE__ */ Si(t) : t;
// @__NO_SIDE_EFFECTS__
function dt(t) {
  return t ? t.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function In(t) {
  return ul(t, !1);
}
function ul(t, e) {
  return /* @__PURE__ */ dt(t) ? t : new fl(t, e);
}
class fl {
  constructor(e, n) {
    this.dep = new zi(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? e : /* @__PURE__ */ J(e), this._value = n ? e : Ut(e), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(e) {
    const n = this._rawValue, i = this.__v_isShallow || /* @__PURE__ */ Rt(e) || /* @__PURE__ */ he(e);
    e = i ? e : /* @__PURE__ */ J(e), Zt(e, n) && (this._rawValue = e, this._value = i ? e : Ut(e), this.dep.trigger());
  }
}
function be(t) {
  return /* @__PURE__ */ dt(t) ? t.value : t;
}
const al = {
  get: (t, e, n) => e === "__v_raw" ? t : be(Reflect.get(t, e, n)),
  set: (t, e, n, i) => {
    const s = t[e];
    return /* @__PURE__ */ dt(s) && !/* @__PURE__ */ dt(n) ? (s.value = n, !0) : Reflect.set(t, e, n, i);
  }
};
function wr(t) {
  return /* @__PURE__ */ fe(t) ? t : new Proxy(t, al);
}
// @__NO_SIDE_EFFECTS__
function dl(t) {
  const e = z(t) ? new Array(t.length) : {};
  for (const n in t)
    e[n] = pl(t, n);
  return e;
}
class hl {
  constructor(e, n, i) {
    this._object = e, this._defaultValue = i, this.__v_isRef = !0, this._value = void 0, this._key = te(n) ? n : String(n), this._raw = /* @__PURE__ */ J(e);
    let s = !0, r = e;
    if (!z(e) || te(this._key) || !zn(this._key))
      do
        s = !/* @__PURE__ */ Wn(r) || /* @__PURE__ */ Rt(r);
      while (s && (r = r.__v_raw));
    this._shallow = s;
  }
  get value() {
    let e = this._object[this._key];
    return this._shallow && (e = be(e)), this._value = e === void 0 ? this._defaultValue : e;
  }
  set value(e) {
    if (this._shallow && /* @__PURE__ */ dt(this._raw[this._key])) {
      const n = this._object[this._key];
      if (/* @__PURE__ */ dt(n)) {
        n.value = e;
        return;
      }
    }
    this._object[this._key] = e;
  }
  get dep() {
    return Uo(this._raw, this._key);
  }
}
function pl(t, e, n) {
  return new hl(t, e, n);
}
class gl {
  constructor(e, n, i) {
    this.fn = e, this.setter = n, this._value = void 0, this.dep = new zi(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = cn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = i;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    st !== this)
      return lr(this, !0), !0;
  }
  get value() {
    const e = this.dep.track();
    return fr(this), e && (e.version = this.dep.version), this._value;
  }
  set value(e) {
    this.setter && this.setter(e);
  }
}
// @__NO_SIDE_EFFECTS__
function yl(t, e, n = !1) {
  let i, s;
  return K(t) ? i = t : (i = t.get, s = t.set), new gl(i, s, n);
}
const vn = {}, jn = /* @__PURE__ */ new WeakMap();
let Ae;
function ml(t, e = !1, n = Ae) {
  if (n) {
    let i = jn.get(n);
    i || jn.set(n, i = []), i.push(t);
  }
}
function bl(t, e, n = nt) {
  const { immediate: i, deep: s, once: r, scheduler: o, augmentJob: l, call: c } = n, u = (O) => s ? O : /* @__PURE__ */ Rt(O) || s === !1 || s === 0 ? ce(O, 1) : ce(O);
  let f, d, y, g, w = !1, _ = !1;
  if (/* @__PURE__ */ dt(t) ? (d = () => t.value, w = /* @__PURE__ */ Rt(t)) : /* @__PURE__ */ fe(t) ? (d = () => u(t), w = !0) : z(t) ? (_ = !0, w = t.some((O) => /* @__PURE__ */ fe(O) || /* @__PURE__ */ Rt(O)), d = () => t.map((O) => {
    if (/* @__PURE__ */ dt(O))
      return O.value;
    if (/* @__PURE__ */ fe(O))
      return u(O);
    if (K(O))
      return c ? c(O, 2) : O();
  })) : K(t) ? e ? d = c ? () => c(t, 2) : t : d = () => {
    if (y) {
      ae();
      try {
        y();
      } finally {
        de();
      }
    }
    const O = Ae;
    Ae = f;
    try {
      return c ? c(t, 3, [g]) : t(g);
    } finally {
      Ae = O;
    }
  } : d = Qt, e && s) {
    const O = d, H = s === !0 ? 1 / 0 : s;
    d = () => ce(O(), H);
  }
  const N = sr(), M = () => {
    f.stop(), N && N.active && Ri(N.effects, f);
  };
  if (r && e) {
    const O = e;
    e = (...H) => {
      O(...H), M();
    };
  }
  let C = _ ? new Array(t.length).fill(vn) : vn;
  const j = (O) => {
    if (!(!(f.flags & 1) || !f.dirty && !O))
      if (e) {
        const H = f.run();
        if (s || w || (_ ? H.some((bt, ut) => Zt(bt, C[ut])) : Zt(H, C))) {
          y && y();
          const bt = Ae;
          Ae = f;
          try {
            const ut = [
              H,
              // pass undefined as the old value when it's changed for the first time
              C === vn ? void 0 : _ && C[0] === vn ? [] : C,
              g
            ];
            C = H, c ? c(e, 3, ut) : (
              // @ts-expect-error
              e(...ut)
            );
          } finally {
            Ae = bt;
          }
        }
      } else
        f.run();
  };
  return l && l(j), f = new rr(d), f.scheduler = o ? () => o(j, !1) : j, g = (O) => ml(O, !1, f), y = f.onStop = () => {
    const O = jn.get(f);
    if (O) {
      if (c)
        c(O, 4);
      else
        for (const H of O) H();
      jn.delete(f);
    }
  }, e ? i ? j(!0) : C = f.run() : o ? o(j.bind(null, !0), !0) : f.run(), M.pause = f.pause.bind(f), M.resume = f.resume.bind(f), M.stop = M, M;
}
function ce(t, e = 1 / 0, n) {
  if (e <= 0 || !rt(t) || t.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(t) || 0) >= e))
    return t;
  if (n.set(t, e), e--, /* @__PURE__ */ dt(t))
    ce(t.value, e, n);
  else if (z(t))
    for (let i = 0; i < t.length; i++)
      ce(t[i], e, n);
  else if (Po(t) || Xe(t))
    t.forEach((i) => {
      ce(i, e, n);
    });
  else if (Oo(t)) {
    for (const i in t)
      ce(t[i], e, n);
    for (const i of Object.getOwnPropertySymbols(t))
      Object.prototype.propertyIsEnumerable.call(t, i) && ce(t[i], e, n);
  }
  return t;
}
/**
* @vue/runtime-core v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function mn(t, e, n, i) {
  try {
    return i ? t(...i) : t();
  } catch (s) {
    qn(s, e, n);
  }
}
function ee(t, e, n, i) {
  if (K(t)) {
    const s = mn(t, e, n, i);
    return s && Zs(s) && s.catch((r) => {
      qn(r, e, n);
    }), s;
  }
  if (z(t)) {
    const s = [];
    for (let r = 0; r < t.length; r++)
      s.push(ee(t[r], e, n, i));
    return s;
  }
}
function qn(t, e, n, i = !0) {
  const s = e ? e.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: o } = e && e.appContext.config || nt;
  if (e) {
    let l = e.parent;
    const c = e.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const f = l.ec;
      if (f) {
        for (let d = 0; d < f.length; d++)
          if (f[d](t, c, u) === !1)
            return;
      }
      l = l.parent;
    }
    if (r) {
      ae(), mn(r, null, 10, [
        t,
        c,
        u
      ]), de();
      return;
    }
  }
  wl(t, n, s, i, o);
}
function wl(t, e, n, i = !0, s = !1) {
  if (s)
    throw t;
  console.error(t);
}
const It = [];
let Yt = -1;
const Ve = [];
let me = null, je = 0;
const _r = /* @__PURE__ */ Promise.resolve();
let Fn = null;
function Sr(t) {
  const e = Fn || _r;
  return t ? e.then(this ? t.bind(this) : t) : e;
}
function _l(t) {
  let e = Yt + 1, n = It.length;
  for (; e < n; ) {
    const i = e + n >>> 1, s = It[i], r = fn(s);
    r < t || r === t && s.flags & 2 ? e = i + 1 : n = i;
  }
  return e;
}
function Ui(t) {
  if (!(t.flags & 1)) {
    const e = fn(t), n = It[It.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(t.flags & 2) && e >= fn(n) ? It.push(t) : It.splice(_l(e), 0, t), t.flags |= 1, xr();
  }
}
function xr() {
  Fn || (Fn = _r.then(Ar));
}
function Sl(t) {
  z(t) ? Ve.push(...t) : me && t.id === -1 ? me.splice(je + 1, 0, t) : t.flags & 1 || (Ve.push(t), t.flags |= 1), xr();
}
function ls(t, e, n = Yt + 1) {
  for (; n < It.length; n++) {
    const i = It[n];
    if (i && i.flags & 2) {
      if (t && i.id !== t.uid)
        continue;
      It.splice(n, 1), n--, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function vr(t) {
  if (Ve.length) {
    const e = [...new Set(Ve)].sort(
      (n, i) => fn(n) - fn(i)
    );
    if (Ve.length = 0, me) {
      me.push(...e);
      return;
    }
    for (me = e, je = 0; je < me.length; je++) {
      const n = me[je];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    me = null, je = 0;
  }
}
const fn = (t) => t.id == null ? t.flags & 2 ? -1 : 1 / 0 : t.id;
function Ar(t) {
  try {
    for (Yt = 0; Yt < It.length; Yt++) {
      const e = It[Yt];
      e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), mn(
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
    Yt = -1, It.length = 0, vr(), Fn = null, (It.length || Ve.length) && Ar();
  }
}
let zt = null, Nr = null;
function Rn(t) {
  const e = zt;
  return zt = t, Nr = t && t.type.__scopeId || null, e;
}
function xl(t, e = zt, n) {
  if (!e || t._n)
    return t;
  const i = (...s) => {
    i._d && ws(-1);
    const r = Rn(e);
    let o;
    try {
      o = t(...s);
    } finally {
      Rn(r), i._d && ws(1);
    }
    return o;
  };
  return i._n = !0, i._c = !0, i._d = !0, i;
}
function cs(t, e) {
  if (zt === null)
    return t;
  const n = ti(zt), i = t.dirs || (t.dirs = []);
  for (let s = 0; s < e.length; s++) {
    let [r, o, l, c = nt] = e[s];
    r && (K(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && ce(o), i.push({
      dir: r,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: l,
      modifiers: c
    }));
  }
  return t;
}
function _e(t, e, n, i) {
  const s = t.dirs, r = e && e.dirs;
  for (let o = 0; o < s.length; o++) {
    const l = s[o];
    r && (l.oldValue = r[o].value);
    let c = l.dir[i];
    c && (ae(), ee(c, n, 8, [
      t.el,
      l,
      t,
      e
    ]), de());
  }
}
function vl(t, e) {
  if (Mt) {
    let n = Mt.provides;
    const i = Mt.parent && Mt.parent.provides;
    i === n && (n = Mt.provides = Object.create(i)), n[t] = e;
  }
}
function tn(t, e, n = !1) {
  const i = Qr();
  if (i || Ie) {
    let s = Ie ? Ie._context.provides : i ? i.parent == null || i.ce ? i.vnode.appContext && i.vnode.appContext.provides : i.parent.provides : void 0;
    if (s && t in s)
      return s[t];
    if (arguments.length > 1)
      return n && K(e) ? e.call(i && i.proxy) : e;
  }
}
function Al() {
  return !!(Qr() || Ie);
}
const Nl = /* @__PURE__ */ Symbol.for("v-scx"), Cl = () => tn(Nl);
function Mn(t, e, n) {
  return Cr(t, e, n);
}
function Cr(t, e, n = nt) {
  const { immediate: i, deep: s, flush: r, once: o } = n, l = xt({}, n), c = e && i || !e && r !== "post";
  let u;
  if (dn) {
    if (r === "sync") {
      const g = Cl();
      u = g.__watcherHandles || (g.__watcherHandles = []);
    } else if (!c) {
      const g = () => {
      };
      return g.stop = Qt, g.resume = Qt, g.pause = Qt, g;
    }
  }
  const f = Mt;
  l.call = (g, w, _) => ee(g, f, w, _);
  let d = !1;
  r === "post" ? l.scheduler = (g) => {
    Tt(g, f && f.suspense);
  } : r !== "sync" && (d = !0, l.scheduler = (g, w) => {
    w ? g() : Ui(g);
  }), l.augmentJob = (g) => {
    e && (g.flags |= 4), d && (g.flags |= 2, f && (g.id = f.uid, g.i = f));
  };
  const y = bl(t, e, l);
  return dn && (u ? u.push(y) : c && y()), y;
}
function Il(t, e, n) {
  const i = this.proxy, s = pt(t) ? t.includes(".") ? Ir(i, t) : () => i[t] : t.bind(i, i);
  let r;
  K(e) ? r = e : (r = e.handler, n = e);
  const o = bn(this), l = Cr(s, r.bind(i), n);
  return o(), l;
}
function Ir(t, e) {
  const n = e.split(".");
  return () => {
    let i = t;
    for (let s = 0; s < n.length && i; s++)
      i = i[n[s]];
    return i;
  };
}
const Ml = /* @__PURE__ */ Symbol("_vte"), Pl = (t) => t.__isTeleport, Tl = /* @__PURE__ */ Symbol("_leaveCb");
function Ki(t, e) {
  t.shapeFlag & 6 && t.component ? (t.transition = e, Ki(t.component.subTree, e)) : t.shapeFlag & 128 ? (t.ssContent.transition = e.clone(t.ssContent), t.ssFallback.transition = e.clone(t.ssFallback)) : t.transition = e;
}
// @__NO_SIDE_EFFECTS__
function Yn(t, e) {
  return K(t) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    xt({ name: t.name }, e, { setup: t })
  ) : t;
}
function Mr(t) {
  t.ids = [t.ids[0] + t.ids[2]++ + "-", 0, 0];
}
function us(t, e) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(t, e)) && !n.configurable);
}
const Ln = /* @__PURE__ */ new WeakMap();
function en(t, e, n, i, s = !1) {
  if (z(t)) {
    t.forEach(
      (_, N) => en(
        _,
        e && (z(e) ? e[N] : e),
        n,
        i,
        s
      )
    );
    return;
  }
  if (nn(i) && !s) {
    i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && en(t, e, n, i.component.subTree);
    return;
  }
  const r = i.shapeFlag & 4 ? ti(i.component) : i.el, o = s ? null : r, { i: l, r: c } = t, u = e && e.r, f = l.refs === nt ? l.refs = {} : l.refs, d = l.setupState, y = /* @__PURE__ */ J(d), g = d === nt ? Js : (_) => us(f, _) ? !1 : Q(y, _), w = (_, N) => !(N && us(f, N));
  if (u != null && u !== c) {
    if (fs(e), pt(u))
      f[u] = null, g(u) && (d[u] = null);
    else if (/* @__PURE__ */ dt(u)) {
      const _ = e;
      w(u, _.k) && (u.value = null), _.k && (f[_.k] = null);
    }
  }
  if (K(c))
    mn(c, l, 12, [o, f]);
  else {
    const _ = pt(c), N = /* @__PURE__ */ dt(c);
    if (_ || N) {
      const M = () => {
        if (t.f) {
          const C = _ ? g(c) ? d[c] : f[c] : w() || !t.k ? c.value : f[t.k];
          if (s)
            z(C) && Ri(C, r);
          else if (z(C))
            C.includes(r) || C.push(r);
          else if (_)
            f[c] = [r], g(c) && (d[c] = f[c]);
          else {
            const j = [r];
            w(c, t.k) && (c.value = j), t.k && (f[t.k] = j);
          }
        } else _ ? (f[c] = o, g(c) && (d[c] = o)) : N && (w(c, t.k) && (c.value = o), t.k && (f[t.k] = o));
      };
      if (o) {
        const C = () => {
          M(), Ln.delete(t);
        };
        C.id = -1, Ln.set(t, C), Tt(C, n);
      } else
        fs(t), M();
    }
  }
}
function fs(t) {
  const e = Ln.get(t);
  e && (e.flags |= 8, Ln.delete(t));
}
Gn().requestIdleCallback;
Gn().cancelIdleCallback;
const nn = (t) => !!t.type.__asyncLoader, Pr = (t) => t.type.__isKeepAlive;
function El(t, e) {
  Tr(t, "a", e);
}
function Ol(t, e) {
  Tr(t, "da", e);
}
function Tr(t, e, n = Mt) {
  const i = t.__wdc || (t.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return t();
  });
  if (Xn(e, i, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      Pr(s.parent.vnode) && jl(i, e, n, s), s = s.parent;
  }
}
function jl(t, e, n, i) {
  const s = Xn(
    e,
    t,
    i,
    !0
    /* prepend */
  );
  Jn(() => {
    Ri(i[e], s);
  }, n);
}
function Xn(t, e, n = Mt, i = !1) {
  if (n) {
    const s = n[t] || (n[t] = []), r = e.__weh || (e.__weh = (...o) => {
      ae();
      const l = bn(n), c = ee(e, n, t, o);
      return l(), de(), c;
    });
    return i ? s.unshift(r) : s.push(r), r;
  }
}
const pe = (t) => (e, n = Mt) => {
  (!dn || t === "sp") && Xn(t, (...i) => e(...i), n);
}, Fl = pe("bm"), Wi = pe("m"), Rl = pe(
  "bu"
), Ll = pe("u"), Vl = pe(
  "bum"
), Jn = pe("um"), Bl = pe(
  "sp"
), Dl = pe("rtg"), $l = pe("rtc");
function zl(t, e = Mt) {
  Xn("ec", t, e);
}
const Hl = /* @__PURE__ */ Symbol.for("v-ndc");
function Er(t, e, n, i) {
  let s;
  const r = n, o = z(t);
  if (o || pt(t)) {
    const l = o && /* @__PURE__ */ fe(t);
    let c = !1, u = !1;
    l && (c = !/* @__PURE__ */ Rt(t), u = /* @__PURE__ */ he(t), t = Un(t)), s = new Array(t.length);
    for (let f = 0, d = t.length; f < d; f++)
      s[f] = e(
        c ? u ? De(Ut(t[f])) : Ut(t[f]) : t[f],
        f,
        void 0,
        r
      );
  } else if (typeof t == "number") {
    s = new Array(t);
    for (let l = 0; l < t; l++)
      s[l] = e(l + 1, l, void 0, r);
  } else if (rt(t))
    if (t[Symbol.iterator])
      s = Array.from(
        t,
        (l, c) => e(l, c, void 0, r)
      );
    else {
      const l = Object.keys(t);
      s = new Array(l.length);
      for (let c = 0, u = l.length; c < u; c++) {
        const f = l[c];
        s[c] = e(t[f], f, c, r);
      }
    }
  else
    s = [];
  return s;
}
const xi = (t) => t ? to(t) ? ti(t) : xi(t.parent) : null, sn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ xt(/* @__PURE__ */ Object.create(null), {
    $: (t) => t,
    $el: (t) => t.vnode.el,
    $data: (t) => t.data,
    $props: (t) => t.props,
    $attrs: (t) => t.attrs,
    $slots: (t) => t.slots,
    $refs: (t) => t.refs,
    $parent: (t) => xi(t.parent),
    $root: (t) => xi(t.root),
    $host: (t) => t.ce,
    $emit: (t) => t.emit,
    $options: (t) => jr(t),
    $forceUpdate: (t) => t.f || (t.f = () => {
      Ui(t.update);
    }),
    $nextTick: (t) => t.n || (t.n = Sr.bind(t.proxy)),
    $watch: (t) => Il.bind(t)
  })
), ui = (t, e) => t !== nt && !t.__isScriptSetup && Q(t, e), Gl = {
  get({ _: t }, e) {
    if (e === "__v_skip")
      return !0;
    const { ctx: n, setupState: i, data: s, props: r, accessCache: o, type: l, appContext: c } = t;
    if (e[0] !== "$") {
      const y = o[e];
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
        if (ui(i, e))
          return o[e] = 1, i[e];
        if (s !== nt && Q(s, e))
          return o[e] = 2, s[e];
        if (Q(r, e))
          return o[e] = 3, r[e];
        if (n !== nt && Q(n, e))
          return o[e] = 4, n[e];
        vi && (o[e] = 0);
      }
    }
    const u = sn[e];
    let f, d;
    if (u)
      return e === "$attrs" && Nt(t.attrs, "get", ""), u(t);
    if (
      // css module (injected by vue-loader)
      (f = l.__cssModules) && (f = f[e])
    )
      return f;
    if (n !== nt && Q(n, e))
      return o[e] = 4, n[e];
    if (
      // global properties
      d = c.config.globalProperties, Q(d, e)
    )
      return d[e];
  },
  set({ _: t }, e, n) {
    const { data: i, setupState: s, ctx: r } = t;
    return ui(s, e) ? (s[e] = n, !0) : i !== nt && Q(i, e) ? (i[e] = n, !0) : Q(t.props, e) || e[0] === "$" && e.slice(1) in t ? !1 : (r[e] = n, !0);
  },
  has({
    _: { data: t, setupState: e, accessCache: n, ctx: i, appContext: s, props: r, type: o }
  }, l) {
    let c;
    return !!(n[l] || t !== nt && l[0] !== "$" && Q(t, l) || ui(e, l) || Q(r, l) || Q(i, l) || Q(sn, l) || Q(s.config.globalProperties, l) || (c = o.__cssModules) && c[l]);
  },
  defineProperty(t, e, n) {
    return n.get != null ? t._.accessCache[e] = 0 : Q(n, "value") && this.set(t, e, n.value, null), Reflect.defineProperty(t, e, n);
  }
};
function as(t) {
  return z(t) ? t.reduce(
    (e, n) => (e[n] = null, e),
    {}
  ) : t;
}
let vi = !0;
function kl(t) {
  const e = jr(t), n = t.proxy, i = t.ctx;
  vi = !1, e.beforeCreate && ds(e.beforeCreate, t, "bc");
  const {
    // state
    data: s,
    computed: r,
    methods: o,
    watch: l,
    provide: c,
    inject: u,
    // lifecycle
    created: f,
    beforeMount: d,
    mounted: y,
    beforeUpdate: g,
    updated: w,
    activated: _,
    deactivated: N,
    beforeDestroy: M,
    beforeUnmount: C,
    destroyed: j,
    unmounted: O,
    render: H,
    renderTracked: bt,
    renderTriggered: ut,
    errorCaptured: G,
    serverPrefetch: k,
    // public API
    expose: X,
    inheritAttrs: yt,
    // assets
    components: ht,
    directives: ot,
    filters: Kt
  } = e;
  if (u && Ul(u, i, null), o)
    for (const U in o) {
      const q = o[U];
      K(q) && (i[U] = q.bind(n));
    }
  if (s) {
    const U = s.call(n, n);
    rt(U) && (t.data = /* @__PURE__ */ Kn(U));
  }
  if (vi = !0, r)
    for (const U in r) {
      const q = r[U], p = K(q) ? q.bind(n, n) : K(q.get) ? q.get.bind(n, n) : Qt, A = !K(q) && K(q.set) ? q.set.bind(n) : Qt, R = hn({
        get: p,
        set: A
      });
      Object.defineProperty(i, U, {
        enumerable: !0,
        configurable: !0,
        get: () => R.value,
        set: (F) => R.value = F
      });
    }
  if (l)
    for (const U in l)
      Or(l[U], i, n, U);
  if (c) {
    const U = K(c) ? c.call(n) : c;
    Reflect.ownKeys(U).forEach((q) => {
      vl(q, U[q]);
    });
  }
  f && ds(f, t, "c");
  function it(U, q) {
    z(q) ? q.forEach((p) => U(p.bind(n))) : q && U(q.bind(n));
  }
  if (it(Fl, d), it(Wi, y), it(Rl, g), it(Ll, w), it(El, _), it(Ol, N), it(zl, G), it($l, bt), it(Dl, ut), it(Vl, C), it(Jn, O), it(Bl, k), z(X))
    if (X.length) {
      const U = t.exposed || (t.exposed = {});
      X.forEach((q) => {
        Object.defineProperty(U, q, {
          get: () => n[q],
          set: (p) => n[q] = p,
          enumerable: !0
        });
      });
    } else t.exposed || (t.exposed = {});
  H && t.render === Qt && (t.render = H), yt != null && (t.inheritAttrs = yt), ht && (t.components = ht), ot && (t.directives = ot), k && Mr(t);
}
function Ul(t, e, n = Qt) {
  z(t) && (t = Ai(t));
  for (const i in t) {
    const s = t[i];
    let r;
    rt(s) ? "default" in s ? r = tn(
      s.from || i,
      s.default,
      !0
    ) : r = tn(s.from || i) : r = tn(s), /* @__PURE__ */ dt(r) ? Object.defineProperty(e, i, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : e[i] = r;
  }
}
function ds(t, e, n) {
  ee(
    z(t) ? t.map((i) => i.bind(e.proxy)) : t.bind(e.proxy),
    e,
    n
  );
}
function Or(t, e, n, i) {
  let s = i.includes(".") ? Ir(n, i) : () => n[i];
  if (pt(t)) {
    const r = e[t];
    K(r) && Mn(s, r);
  } else if (K(t))
    Mn(s, t.bind(n));
  else if (rt(t))
    if (z(t))
      t.forEach((r) => Or(r, e, n, i));
    else {
      const r = K(t.handler) ? t.handler.bind(n) : e[t.handler];
      K(r) && Mn(s, r, t);
    }
}
function jr(t) {
  const e = t.type, { mixins: n, extends: i } = e, {
    mixins: s,
    optionsCache: r,
    config: { optionMergeStrategies: o }
  } = t.appContext, l = r.get(e);
  let c;
  return l ? c = l : !s.length && !n && !i ? c = e : (c = {}, s.length && s.forEach(
    (u) => Vn(c, u, o, !0)
  ), Vn(c, e, o)), rt(e) && r.set(e, c), c;
}
function Vn(t, e, n, i = !1) {
  const { mixins: s, extends: r } = e;
  r && Vn(t, r, n, !0), s && s.forEach(
    (o) => Vn(t, o, n, !0)
  );
  for (const o in e)
    if (!(i && o === "expose")) {
      const l = Kl[o] || n && n[o];
      t[o] = l ? l(t[o], e[o]) : e[o];
    }
  return t;
}
const Kl = {
  data: hs,
  props: ps,
  emits: ps,
  // objects
  methods: qe,
  computed: qe,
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
  components: qe,
  directives: qe,
  // watch
  watch: ql,
  // provide / inject
  provide: hs,
  inject: Wl
};
function hs(t, e) {
  return e ? t ? function() {
    return xt(
      K(t) ? t.call(this, this) : t,
      K(e) ? e.call(this, this) : e
    );
  } : e : t;
}
function Wl(t, e) {
  return qe(Ai(t), Ai(e));
}
function Ai(t) {
  if (z(t)) {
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
function qe(t, e) {
  return t ? xt(/* @__PURE__ */ Object.create(null), t, e) : e;
}
function ps(t, e) {
  return t ? z(t) && z(e) ? [.../* @__PURE__ */ new Set([...t, ...e])] : xt(
    /* @__PURE__ */ Object.create(null),
    as(t),
    as(e ?? {})
  ) : e;
}
function ql(t, e) {
  if (!t) return e;
  if (!e) return t;
  const n = xt(/* @__PURE__ */ Object.create(null), t);
  for (const i in e)
    n[i] = Ct(t[i], e[i]);
  return n;
}
function Fr() {
  return {
    app: null,
    config: {
      isNativeTag: Js,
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
let Yl = 0;
function Xl(t, e) {
  return function(i, s = null) {
    K(i) || (i = xt({}, i)), s != null && !rt(s) && (s = null);
    const r = Fr(), o = /* @__PURE__ */ new WeakSet(), l = [];
    let c = !1;
    const u = r.app = {
      _uid: Yl++,
      _component: i,
      _props: s,
      _container: null,
      _context: r,
      _instance: null,
      version: Pc,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...d) {
        return o.has(f) || (f && K(f.install) ? (o.add(f), f.install(u, ...d)) : K(f) && (o.add(f), f(u, ...d))), u;
      },
      mixin(f) {
        return r.mixins.includes(f) || r.mixins.push(f), u;
      },
      component(f, d) {
        return d ? (r.components[f] = d, u) : r.components[f];
      },
      directive(f, d) {
        return d ? (r.directives[f] = d, u) : r.directives[f];
      },
      mount(f, d, y) {
        if (!c) {
          const g = u._ceVNode || Ht(i, s);
          return g.appContext = r, y === !0 ? y = "svg" : y === !1 && (y = void 0), t(g, f, y), c = !0, u._container = f, f.__vue_app__ = u, ti(g.component);
        }
      },
      onUnmount(f) {
        l.push(f);
      },
      unmount() {
        c && (ee(
          l,
          u._instance,
          16
        ), t(null, u._container), delete u._container.__vue_app__);
      },
      provide(f, d) {
        return r.provides[f] = d, u;
      },
      runWithContext(f) {
        const d = Ie;
        Ie = u;
        try {
          return f();
        } finally {
          Ie = d;
        }
      }
    };
    return u;
  };
}
let Ie = null;
const Jl = (t, e) => e === "modelValue" || e === "model-value" ? t.modelModifiers : t[`${e}Modifiers`] || t[`${Gt(e)}Modifiers`] || t[`${Pe(e)}Modifiers`];
function Zl(t, e, ...n) {
  if (t.isUnmounted) return;
  const i = t.vnode.props || nt;
  let s = n;
  const r = e.startsWith("update:"), o = r && Jl(i, e.slice(7));
  o && (o.trim && (s = n.map((f) => pt(f) ? f.trim() : f)), o.number && (s = n.map(Li)));
  let l, c = i[l = ri(e)] || // also try camelCase event handler (#2249)
  i[l = ri(Gt(e))];
  !c && r && (c = i[l = ri(Pe(e))]), c && ee(
    c,
    t,
    6,
    s
  );
  const u = i[l + "Once"];
  if (u) {
    if (!t.emitted)
      t.emitted = {};
    else if (t.emitted[l])
      return;
    t.emitted[l] = !0, ee(
      u,
      t,
      6,
      s
    );
  }
}
const Ql = /* @__PURE__ */ new WeakMap();
function Rr(t, e, n = !1) {
  const i = n ? Ql : e.emitsCache, s = i.get(t);
  if (s !== void 0)
    return s;
  const r = t.emits;
  let o = {}, l = !1;
  if (!K(t)) {
    const c = (u) => {
      const f = Rr(u, e, !0);
      f && (l = !0, xt(o, f));
    };
    !n && e.mixins.length && e.mixins.forEach(c), t.extends && c(t.extends), t.mixins && t.mixins.forEach(c);
  }
  return !r && !l ? (rt(t) && i.set(t, null), null) : (z(r) ? r.forEach((c) => o[c] = null) : xt(o, r), rt(t) && i.set(t, o), o);
}
function Zn(t, e) {
  return !t || !Dn(e) ? !1 : (e = e.slice(2).replace(/Once$/, ""), Q(t, e[0].toLowerCase() + e.slice(1)) || Q(t, Pe(e)) || Q(t, e));
}
function gs(t) {
  const {
    type: e,
    vnode: n,
    proxy: i,
    withProxy: s,
    propsOptions: [r],
    slots: o,
    attrs: l,
    emit: c,
    render: u,
    renderCache: f,
    props: d,
    data: y,
    setupState: g,
    ctx: w,
    inheritAttrs: _
  } = t, N = Rn(t);
  let M, C;
  try {
    if (n.shapeFlag & 4) {
      const O = s || i, H = O;
      M = Jt(
        u.call(
          H,
          O,
          f,
          d,
          g,
          y,
          w
        )
      ), C = l;
    } else {
      const O = e;
      M = Jt(
        O.length > 1 ? O(
          d,
          { attrs: l, slots: o, emit: c }
        ) : O(
          d,
          null
        )
      ), C = e.props ? l : tc(l);
    }
  } catch (O) {
    rn.length = 0, qn(O, t, 1), M = Ht(we);
  }
  let j = M;
  if (C && _ !== !1) {
    const O = Object.keys(C), { shapeFlag: H } = j;
    O.length && H & 7 && (r && O.some($n) && (C = ec(
      C,
      r
    )), j = $e(j, C, !1, !0));
  }
  return n.dirs && (j = $e(j, null, !1, !0), j.dirs = j.dirs ? j.dirs.concat(n.dirs) : n.dirs), n.transition && Ki(j, n.transition), M = j, Rn(N), M;
}
const tc = (t) => {
  let e;
  for (const n in t)
    (n === "class" || n === "style" || Dn(n)) && ((e || (e = {}))[n] = t[n]);
  return e;
}, ec = (t, e) => {
  const n = {};
  for (const i in t)
    (!$n(i) || !(i.slice(9) in e)) && (n[i] = t[i]);
  return n;
};
function nc(t, e, n) {
  const { props: i, children: s, component: r } = t, { props: o, children: l, patchFlag: c } = e, u = r.emitsOptions;
  if (e.dirs || e.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return i ? ys(i, o, u) : !!o;
    if (c & 8) {
      const f = e.dynamicProps;
      for (let d = 0; d < f.length; d++) {
        const y = f[d];
        if (Lr(o, i, y) && !Zn(u, y))
          return !0;
      }
    }
  } else
    return (s || l) && (!l || !l.$stable) ? !0 : i === o ? !1 : i ? o ? ys(i, o, u) : !0 : !!o;
  return !1;
}
function ys(t, e, n) {
  const i = Object.keys(e);
  if (i.length !== Object.keys(t).length)
    return !0;
  for (let s = 0; s < i.length; s++) {
    const r = i[s];
    if (Lr(e, t, r) && !Zn(n, r))
      return !0;
  }
  return !1;
}
function Lr(t, e, n) {
  const i = t[n], s = e[n];
  return n === "style" && rt(i) && rt(s) ? !Vi(i, s) : i !== s;
}
function ic({ vnode: t, parent: e, suspense: n }, i) {
  for (; e; ) {
    const s = e.subTree;
    if (s.suspense && s.suspense.activeBranch === t && (s.suspense.vnode.el = s.el = i, t = s), s === t)
      (t = e.vnode).el = i, e = e.parent;
    else
      break;
  }
  n && n.activeBranch === t && (n.vnode.el = i);
}
const Vr = {}, Br = () => Object.create(Vr), Dr = (t) => Object.getPrototypeOf(t) === Vr;
function sc(t, e, n, i = !1) {
  const s = {}, r = Br();
  t.propsDefaults = /* @__PURE__ */ Object.create(null), $r(t, e, s, r);
  for (const o in t.propsOptions[0])
    o in s || (s[o] = void 0);
  n ? t.props = i ? s : /* @__PURE__ */ cl(s) : t.type.props ? t.props = s : t.props = r, t.attrs = r;
}
function rc(t, e, n, i) {
  const {
    props: s,
    attrs: r,
    vnode: { patchFlag: o }
  } = t, l = /* @__PURE__ */ J(s), [c] = t.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (i || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = t.vnode.dynamicProps;
      for (let d = 0; d < f.length; d++) {
        let y = f[d];
        if (Zn(t.emitsOptions, y))
          continue;
        const g = e[y];
        if (c)
          if (Q(r, y))
            g !== r[y] && (r[y] = g, u = !0);
          else {
            const w = Gt(y);
            s[w] = Ni(
              c,
              l,
              w,
              g,
              t,
              !1
            );
          }
        else
          g !== r[y] && (r[y] = g, u = !0);
      }
    }
  } else {
    $r(t, e, s, r) && (u = !0);
    let f;
    for (const d in l)
      (!e || // for camelCase
      !Q(e, d) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Pe(d)) === d || !Q(e, f))) && (c ? n && // for camelCase
      (n[d] !== void 0 || // for kebab-case
      n[f] !== void 0) && (s[d] = Ni(
        c,
        l,
        d,
        void 0,
        t,
        !0
      )) : delete s[d]);
    if (r !== l)
      for (const d in r)
        (!e || !Q(e, d)) && (delete r[d], u = !0);
  }
  u && le(t.attrs, "set", "");
}
function $r(t, e, n, i) {
  const [s, r] = t.propsOptions;
  let o = !1, l;
  if (e)
    for (let c in e) {
      if (Je(c))
        continue;
      const u = e[c];
      let f;
      s && Q(s, f = Gt(c)) ? !r || !r.includes(f) ? n[f] = u : (l || (l = {}))[f] = u : Zn(t.emitsOptions, c) || (!(c in i) || u !== i[c]) && (i[c] = u, o = !0);
    }
  if (r) {
    const c = /* @__PURE__ */ J(n), u = l || nt;
    for (let f = 0; f < r.length; f++) {
      const d = r[f];
      n[d] = Ni(
        s,
        c,
        d,
        u[d],
        t,
        !Q(u, d)
      );
    }
  }
  return o;
}
function Ni(t, e, n, i, s, r) {
  const o = t[n];
  if (o != null) {
    const l = Q(o, "default");
    if (l && i === void 0) {
      const c = o.default;
      if (o.type !== Function && !o.skipFactory && K(c)) {
        const { propsDefaults: u } = s;
        if (n in u)
          i = u[n];
        else {
          const f = bn(s);
          i = u[n] = c.call(
            null,
            e
          ), f();
        }
      } else
        i = c;
      s.ce && s.ce._setProp(n, i);
    }
    o[
      0
      /* shouldCast */
    ] && (r && !l ? i = !1 : o[
      1
      /* shouldCastTrue */
    ] && (i === "" || i === Pe(n)) && (i = !0));
  }
  return i;
}
const oc = /* @__PURE__ */ new WeakMap();
function zr(t, e, n = !1) {
  const i = n ? oc : e.propsCache, s = i.get(t);
  if (s)
    return s;
  const r = t.props, o = {}, l = [];
  let c = !1;
  if (!K(t)) {
    const f = (d) => {
      c = !0;
      const [y, g] = zr(d, e, !0);
      xt(o, y), g && l.push(...g);
    };
    !n && e.mixins.length && e.mixins.forEach(f), t.extends && f(t.extends), t.mixins && t.mixins.forEach(f);
  }
  if (!r && !c)
    return rt(t) && i.set(t, Le), Le;
  if (z(r))
    for (let f = 0; f < r.length; f++) {
      const d = Gt(r[f]);
      ms(d) && (o[d] = nt);
    }
  else if (r)
    for (const f in r) {
      const d = Gt(f);
      if (ms(d)) {
        const y = r[f], g = o[d] = z(y) || K(y) ? { type: y } : xt({}, y), w = g.type;
        let _ = !1, N = !0;
        if (z(w))
          for (let M = 0; M < w.length; ++M) {
            const C = w[M], j = K(C) && C.name;
            if (j === "Boolean") {
              _ = !0;
              break;
            } else j === "String" && (N = !1);
          }
        else
          _ = K(w) && w.name === "Boolean";
        g[
          0
          /* shouldCast */
        ] = _, g[
          1
          /* shouldCastTrue */
        ] = N, (_ || Q(g, "default")) && l.push(d);
      }
    }
  const u = [o, l];
  return rt(t) && i.set(t, u), u;
}
function ms(t) {
  return t[0] !== "$" && !Je(t);
}
const qi = (t) => t === "_" || t === "_ctx" || t === "$stable", Yi = (t) => z(t) ? t.map(Jt) : [Jt(t)], lc = (t, e, n) => {
  if (e._n)
    return e;
  const i = xl((...s) => Yi(e(...s)), n);
  return i._c = !1, i;
}, Hr = (t, e, n) => {
  const i = t._ctx;
  for (const s in t) {
    if (qi(s)) continue;
    const r = t[s];
    if (K(r))
      e[s] = lc(s, r, i);
    else if (r != null) {
      const o = Yi(r);
      e[s] = () => o;
    }
  }
}, Gr = (t, e) => {
  const n = Yi(e);
  t.slots.default = () => n;
}, kr = (t, e, n) => {
  for (const i in e)
    (n || !qi(i)) && (t[i] = e[i]);
}, cc = (t, e, n) => {
  const i = t.slots = Br();
  if (t.vnode.shapeFlag & 32) {
    const s = e._;
    s ? (kr(i, e, n), n && tr(i, "_", s, !0)) : Hr(e, i);
  } else e && Gr(t, e);
}, uc = (t, e, n) => {
  const { vnode: i, slots: s } = t;
  let r = !0, o = nt;
  if (i.shapeFlag & 32) {
    const l = e._;
    l ? n && l === 1 ? r = !1 : kr(s, e, n) : (r = !e.$stable, Hr(e, s)), o = e;
  } else e && (Gr(t, e), o = { default: 1 });
  if (r)
    for (const l in s)
      !qi(l) && o[l] == null && delete s[l];
}, Tt = pc;
function fc(t) {
  return ac(t);
}
function ac(t, e) {
  const n = Gn();
  n.__VUE__ = !0;
  const {
    insert: i,
    remove: s,
    patchProp: r,
    createElement: o,
    createText: l,
    createComment: c,
    setText: u,
    setElementText: f,
    parentNode: d,
    nextSibling: y,
    setScopeId: g = Qt,
    insertStaticContent: w
  } = t, _ = (a, h, m, v = null, b = null, S = null, T = void 0, P = null, I = !!h.dynamicChildren) => {
    if (a === h)
      return;
    a && !Ue(a, h) && (v = wt(a), F(a, b, S, !0), a = null), h.patchFlag === -2 && (I = !1, h.dynamicChildren = null);
    const { type: x, ref: B, shapeFlag: E } = h;
    switch (x) {
      case Qn:
        N(a, h, m, v);
        break;
      case we:
        M(a, h, m, v);
        break;
      case Pn:
        a == null && C(h, m, v, T);
        break;
      case $t:
        ht(
          a,
          h,
          m,
          v,
          b,
          S,
          T,
          P,
          I
        );
        break;
      default:
        E & 1 ? H(
          a,
          h,
          m,
          v,
          b,
          S,
          T,
          P,
          I
        ) : E & 6 ? ot(
          a,
          h,
          m,
          v,
          b,
          S,
          T,
          P,
          I
        ) : (E & 64 || E & 128) && x.process(
          a,
          h,
          m,
          v,
          b,
          S,
          T,
          P,
          I,
          Pt
        );
    }
    B != null && b ? en(B, a && a.ref, S, h || a, !h) : B == null && a && a.ref != null && en(a.ref, null, S, a, !0);
  }, N = (a, h, m, v) => {
    if (a == null)
      i(
        h.el = l(h.children),
        m,
        v
      );
    else {
      const b = h.el = a.el;
      h.children !== a.children && u(b, h.children);
    }
  }, M = (a, h, m, v) => {
    a == null ? i(
      h.el = c(h.children || ""),
      m,
      v
    ) : h.el = a.el;
  }, C = (a, h, m, v) => {
    [a.el, a.anchor] = w(
      a.children,
      h,
      m,
      v,
      a.el,
      a.anchor
    );
  }, j = ({ el: a, anchor: h }, m, v) => {
    let b;
    for (; a && a !== h; )
      b = y(a), i(a, m, v), a = b;
    i(h, m, v);
  }, O = ({ el: a, anchor: h }) => {
    let m;
    for (; a && a !== h; )
      m = y(a), s(a), a = m;
    s(h);
  }, H = (a, h, m, v, b, S, T, P, I) => {
    if (h.type === "svg" ? T = "svg" : h.type === "math" && (T = "mathml"), a == null)
      bt(
        h,
        m,
        v,
        b,
        S,
        T,
        P,
        I
      );
    else {
      const x = a.el && a.el._isVueCE ? a.el : null;
      try {
        x && x._beginPatch(), k(
          a,
          h,
          b,
          S,
          T,
          P,
          I
        );
      } finally {
        x && x._endPatch();
      }
    }
  }, bt = (a, h, m, v, b, S, T, P) => {
    let I, x;
    const { props: B, shapeFlag: E, transition: V, dirs: $ } = a;
    if (I = a.el = o(
      a.type,
      S,
      B && B.is,
      B
    ), E & 8 ? f(I, a.children) : E & 16 && G(
      a.children,
      I,
      null,
      v,
      b,
      fi(a, S),
      T,
      P
    ), $ && _e(a, null, v, "created"), ut(I, a, a.scopeId, T, v), B) {
      for (const Z in B)
        Z !== "value" && !Je(Z) && r(I, Z, null, B[Z], S, v);
      "value" in B && r(I, "value", null, B.value, S), (x = B.onVnodeBeforeMount) && qt(x, v, a);
    }
    $ && _e(a, null, v, "beforeMount");
    const W = dc(b, V);
    W && V.beforeEnter(I), i(I, h, m), ((x = B && B.onVnodeMounted) || W || $) && Tt(() => {
      try {
        x && qt(x, v, a), W && V.enter(I), $ && _e(a, null, v, "mounted");
      } finally {
      }
    }, b);
  }, ut = (a, h, m, v, b) => {
    if (m && g(a, m), v)
      for (let S = 0; S < v.length; S++)
        g(a, v[S]);
    if (b) {
      let S = b.subTree;
      if (h === S || qr(S.type) && (S.ssContent === h || S.ssFallback === h)) {
        const T = b.vnode;
        ut(
          a,
          T,
          T.scopeId,
          T.slotScopeIds,
          b.parent
        );
      }
    }
  }, G = (a, h, m, v, b, S, T, P, I = 0) => {
    for (let x = I; x < a.length; x++) {
      const B = a[x] = P ? oe(a[x]) : Jt(a[x]);
      _(
        null,
        B,
        h,
        m,
        v,
        b,
        S,
        T,
        P
      );
    }
  }, k = (a, h, m, v, b, S, T) => {
    const P = h.el = a.el;
    let { patchFlag: I, dynamicChildren: x, dirs: B } = h;
    I |= a.patchFlag & 16;
    const E = a.props || nt, V = h.props || nt;
    let $;
    if (m && Se(m, !1), ($ = V.onVnodeBeforeUpdate) && qt($, m, h, a), B && _e(h, a, m, "beforeUpdate"), m && Se(m, !0), (E.innerHTML && V.innerHTML == null || E.textContent && V.textContent == null) && f(P, ""), x ? X(
      a.dynamicChildren,
      x,
      P,
      m,
      v,
      fi(h, b),
      S
    ) : T || q(
      a,
      h,
      P,
      null,
      m,
      v,
      fi(h, b),
      S,
      !1
    ), I > 0) {
      if (I & 16)
        yt(P, E, V, m, b);
      else if (I & 2 && E.class !== V.class && r(P, "class", null, V.class, b), I & 4 && r(P, "style", E.style, V.style, b), I & 8) {
        const W = h.dynamicProps;
        for (let Z = 0; Z < W.length; Z++) {
          const tt = W[Z], ft = E[tt], mt = V[tt];
          (mt !== ft || tt === "value") && r(P, tt, ft, mt, b, m);
        }
      }
      I & 1 && a.children !== h.children && f(P, h.children);
    } else !T && x == null && yt(P, E, V, m, b);
    (($ = V.onVnodeUpdated) || B) && Tt(() => {
      $ && qt($, m, h, a), B && _e(h, a, m, "updated");
    }, v);
  }, X = (a, h, m, v, b, S, T) => {
    for (let P = 0; P < h.length; P++) {
      const I = a[P], x = h[P], B = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        I.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (I.type === $t || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ue(I, x) || // - In the case of a component, it could contain anything.
        I.shapeFlag & 198) ? d(I.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          m
        )
      );
      _(
        I,
        x,
        B,
        null,
        v,
        b,
        S,
        T,
        !0
      );
    }
  }, yt = (a, h, m, v, b) => {
    if (h !== m) {
      if (h !== nt)
        for (const S in h)
          !Je(S) && !(S in m) && r(
            a,
            S,
            h[S],
            null,
            b,
            v
          );
      for (const S in m) {
        if (Je(S)) continue;
        const T = m[S], P = h[S];
        T !== P && S !== "value" && r(a, S, P, T, b, v);
      }
      "value" in m && r(a, "value", h.value, m.value, b);
    }
  }, ht = (a, h, m, v, b, S, T, P, I) => {
    const x = h.el = a ? a.el : l(""), B = h.anchor = a ? a.anchor : l("");
    let { patchFlag: E, dynamicChildren: V, slotScopeIds: $ } = h;
    $ && (P = P ? P.concat($) : $), a == null ? (i(x, m, v), i(B, m, v), G(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      m,
      B,
      b,
      S,
      T,
      P,
      I
    )) : E > 0 && E & 64 && V && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    a.dynamicChildren && a.dynamicChildren.length === V.length ? (X(
      a.dynamicChildren,
      V,
      m,
      b,
      S,
      T,
      P
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || b && h === b.subTree) && Ur(
      a,
      h,
      !0
      /* shallow */
    )) : q(
      a,
      h,
      m,
      B,
      b,
      S,
      T,
      P,
      I
    );
  }, ot = (a, h, m, v, b, S, T, P, I) => {
    h.slotScopeIds = P, a == null ? h.shapeFlag & 512 ? b.ctx.activate(
      h,
      m,
      v,
      T,
      I
    ) : Kt(
      h,
      m,
      v,
      b,
      S,
      T,
      I
    ) : ie(a, h, I);
  }, Kt = (a, h, m, v, b, S, T) => {
    const P = a.component = vc(
      a,
      v,
      b
    );
    if (Pr(a) && (P.ctx.renderer = Pt), Ac(P, !1, T), P.asyncDep) {
      if (b && b.registerDep(P, it, T), !a.el) {
        const I = P.subTree = Ht(we);
        M(null, I, h, m), a.placeholder = I.el;
      }
    } else
      it(
        P,
        a,
        h,
        m,
        b,
        S,
        T
      );
  }, ie = (a, h, m) => {
    const v = h.component = a.component;
    if (nc(a, h, m))
      if (v.asyncDep && !v.asyncResolved) {
        U(v, h, m);
        return;
      } else
        v.next = h, v.update();
    else
      h.el = a.el, v.vnode = h;
  }, it = (a, h, m, v, b, S, T) => {
    const P = () => {
      if (a.isMounted) {
        let { next: E, bu: V, u: $, parent: W, vnode: Z } = a;
        {
          const jt = Kr(a);
          if (jt) {
            E && (E.el = Z.el, U(a, E, T)), jt.asyncDep.then(() => {
              Tt(() => {
                a.isUnmounted || x();
              }, b);
            });
            return;
          }
        }
        let tt = E, ft;
        Se(a, !1), E ? (E.el = Z.el, U(a, E, T)) : E = Z, V && Cn(V), (ft = E.props && E.props.onVnodeBeforeUpdate) && qt(ft, W, E, Z), Se(a, !0);
        const mt = gs(a), Ot = a.subTree;
        a.subTree = mt, _(
          Ot,
          mt,
          // parent may have changed if it's in a teleport
          d(Ot.el),
          // anchor may have changed if it's in a fragment
          wt(Ot),
          a,
          b,
          S
        ), E.el = mt.el, tt === null && ic(a, mt.el), $ && Tt($, b), (ft = E.props && E.props.onVnodeUpdated) && Tt(
          () => qt(ft, W, E, Z),
          b
        );
      } else {
        let E;
        const { el: V, props: $ } = h, { bm: W, m: Z, parent: tt, root: ft, type: mt } = a, Ot = nn(h);
        Se(a, !1), W && Cn(W), !Ot && (E = $ && $.onVnodeBeforeMount) && qt(E, tt, h), Se(a, !0);
        {
          ft.ce && ft.ce._hasShadowRoot() && ft.ce._injectChildStyle(
            mt,
            a.parent ? a.parent.type : void 0
          );
          const jt = a.subTree = gs(a);
          _(
            null,
            jt,
            m,
            v,
            a,
            b,
            S
          ), h.el = jt.el;
        }
        if (Z && Tt(Z, b), !Ot && (E = $ && $.onVnodeMounted)) {
          const jt = h;
          Tt(
            () => qt(E, tt, jt),
            b
          );
        }
        (h.shapeFlag & 256 || tt && nn(tt.vnode) && tt.vnode.shapeFlag & 256) && a.a && Tt(a.a, b), a.isMounted = !0, h = m = v = null;
      }
    };
    a.scope.on();
    const I = a.effect = new rr(P);
    a.scope.off();
    const x = a.update = I.run.bind(I), B = a.job = I.runIfDirty.bind(I);
    B.i = a, B.id = a.uid, I.scheduler = () => Ui(B), Se(a, !0), x();
  }, U = (a, h, m) => {
    h.component = a;
    const v = a.vnode.props;
    a.vnode = h, a.next = null, rc(a, h.props, v, m), uc(a, h.children, m), ae(), ls(a), de();
  }, q = (a, h, m, v, b, S, T, P, I = !1) => {
    const x = a && a.children, B = a ? a.shapeFlag : 0, E = h.children, { patchFlag: V, shapeFlag: $ } = h;
    if (V > 0) {
      if (V & 128) {
        A(
          x,
          E,
          m,
          v,
          b,
          S,
          T,
          P,
          I
        );
        return;
      } else if (V & 256) {
        p(
          x,
          E,
          m,
          v,
          b,
          S,
          T,
          P,
          I
        );
        return;
      }
    }
    $ & 8 ? (B & 16 && lt(x, b, S), E !== x && f(m, E)) : B & 16 ? $ & 16 ? A(
      x,
      E,
      m,
      v,
      b,
      S,
      T,
      P,
      I
    ) : lt(x, b, S, !0) : (B & 8 && f(m, ""), $ & 16 && G(
      E,
      m,
      v,
      b,
      S,
      T,
      P,
      I
    ));
  }, p = (a, h, m, v, b, S, T, P, I) => {
    a = a || Le, h = h || Le;
    const x = a.length, B = h.length, E = Math.min(x, B);
    let V;
    for (V = 0; V < E; V++) {
      const $ = h[V] = I ? oe(h[V]) : Jt(h[V]);
      _(
        a[V],
        $,
        m,
        null,
        b,
        S,
        T,
        P,
        I
      );
    }
    x > B ? lt(
      a,
      b,
      S,
      !0,
      !1,
      E
    ) : G(
      h,
      m,
      v,
      b,
      S,
      T,
      P,
      I,
      E
    );
  }, A = (a, h, m, v, b, S, T, P, I) => {
    let x = 0;
    const B = h.length;
    let E = a.length - 1, V = B - 1;
    for (; x <= E && x <= V; ) {
      const $ = a[x], W = h[x] = I ? oe(h[x]) : Jt(h[x]);
      if (Ue($, W))
        _(
          $,
          W,
          m,
          null,
          b,
          S,
          T,
          P,
          I
        );
      else
        break;
      x++;
    }
    for (; x <= E && x <= V; ) {
      const $ = a[E], W = h[V] = I ? oe(h[V]) : Jt(h[V]);
      if (Ue($, W))
        _(
          $,
          W,
          m,
          null,
          b,
          S,
          T,
          P,
          I
        );
      else
        break;
      E--, V--;
    }
    if (x > E) {
      if (x <= V) {
        const $ = V + 1, W = $ < B ? h[$].el : v;
        for (; x <= V; )
          _(
            null,
            h[x] = I ? oe(h[x]) : Jt(h[x]),
            m,
            W,
            b,
            S,
            T,
            P,
            I
          ), x++;
      }
    } else if (x > V)
      for (; x <= E; )
        F(a[x], b, S, !0), x++;
    else {
      const $ = x, W = x, Z = /* @__PURE__ */ new Map();
      for (x = W; x <= V; x++) {
        const At = h[x] = I ? oe(h[x]) : Jt(h[x]);
        At.key != null && Z.set(At.key, x);
      }
      let tt, ft = 0;
      const mt = V - W + 1;
      let Ot = !1, jt = 0;
      const ge = new Array(mt);
      for (x = 0; x < mt; x++) ge[x] = 0;
      for (x = $; x <= E; x++) {
        const At = a[x];
        if (ft >= mt) {
          F(At, b, S, !0);
          continue;
        }
        let Wt;
        if (At.key != null)
          Wt = Z.get(At.key);
        else
          for (tt = W; tt <= V; tt++)
            if (ge[tt - W] === 0 && Ue(At, h[tt])) {
              Wt = tt;
              break;
            }
        Wt === void 0 ? F(At, b, S, !0) : (ge[Wt - W] = x + 1, Wt >= jt ? jt = Wt : Ot = !0, _(
          At,
          h[Wt],
          m,
          null,
          b,
          S,
          T,
          P,
          I
        ), ft++);
      }
      const Ge = Ot ? hc(ge) : Le;
      for (tt = Ge.length - 1, x = mt - 1; x >= 0; x--) {
        const At = W + x, Wt = h[At], es = h[At + 1], ns = At + 1 < B ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          es.el || Wr(es)
        ) : v;
        ge[x] === 0 ? _(
          null,
          Wt,
          m,
          ns,
          b,
          S,
          T,
          P,
          I
        ) : Ot && (tt < 0 || x !== Ge[tt] ? R(Wt, m, ns, 2) : tt--);
      }
    }
  }, R = (a, h, m, v, b = null) => {
    const { el: S, type: T, transition: P, children: I, shapeFlag: x } = a;
    if (x & 6) {
      R(a.component.subTree, h, m, v);
      return;
    }
    if (x & 128) {
      a.suspense.move(h, m, v);
      return;
    }
    if (x & 64) {
      T.move(a, h, m, Pt);
      return;
    }
    if (T === $t) {
      i(S, h, m);
      for (let E = 0; E < I.length; E++)
        R(I[E], h, m, v);
      i(a.anchor, h, m);
      return;
    }
    if (T === Pn) {
      j(a, h, m);
      return;
    }
    if (v !== 2 && x & 1 && P)
      if (v === 0)
        P.beforeEnter(S), i(S, h, m), Tt(() => P.enter(S), b);
      else {
        const { leave: E, delayLeave: V, afterLeave: $ } = P, W = () => {
          a.ctx.isUnmounted ? s(S) : i(S, h, m);
        }, Z = () => {
          S._isLeaving && S[Tl](
            !0
            /* cancelled */
          ), E(S, () => {
            W(), $ && $();
          });
        };
        V ? V(S, W, Z) : Z();
      }
    else
      i(S, h, m);
  }, F = (a, h, m, v = !1, b = !1) => {
    const {
      type: S,
      props: T,
      ref: P,
      children: I,
      dynamicChildren: x,
      shapeFlag: B,
      patchFlag: E,
      dirs: V,
      cacheIndex: $,
      memo: W
    } = a;
    if (E === -2 && (b = !1), P != null && (ae(), en(P, null, m, a, !0), de()), $ != null && (h.renderCache[$] = void 0), B & 256) {
      h.ctx.deactivate(a);
      return;
    }
    const Z = B & 1 && V, tt = !nn(a);
    let ft;
    if (tt && (ft = T && T.onVnodeBeforeUnmount) && qt(ft, h, a), B & 6)
      et(a.component, m, v);
    else {
      if (B & 128) {
        a.suspense.unmount(m, v);
        return;
      }
      Z && _e(a, null, h, "beforeUnmount"), B & 64 ? a.type.remove(
        a,
        h,
        m,
        Pt,
        v
      ) : x && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !x.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (S !== $t || E > 0 && E & 64) ? lt(
        x,
        h,
        m,
        !1,
        !0
      ) : (S === $t && E & 384 || !b && B & 16) && lt(I, h, m), v && L(a);
    }
    const mt = W != null && $ == null;
    (tt && (ft = T && T.onVnodeUnmounted) || Z || mt) && Tt(() => {
      ft && qt(ft, h, a), Z && _e(a, null, h, "unmounted"), mt && (a.el = null);
    }, m);
  }, L = (a) => {
    const { type: h, el: m, anchor: v, transition: b } = a;
    if (h === $t) {
      Y(m, v);
      return;
    }
    if (h === Pn) {
      O(a);
      return;
    }
    const S = () => {
      s(m), b && !b.persisted && b.afterLeave && b.afterLeave();
    };
    if (a.shapeFlag & 1 && b && !b.persisted) {
      const { leave: T, delayLeave: P } = b, I = () => T(m, S);
      P ? P(a.el, S, I) : I();
    } else
      S();
  }, Y = (a, h) => {
    let m;
    for (; a !== h; )
      m = y(a), s(a), a = m;
    s(h);
  }, et = (a, h, m) => {
    const { bum: v, scope: b, job: S, subTree: T, um: P, m: I, a: x } = a;
    bs(I), bs(x), v && Cn(v), b.stop(), S && (S.flags |= 8, F(T, a, h, m)), P && Tt(P, h), Tt(() => {
      a.isUnmounted = !0;
    }, h);
  }, lt = (a, h, m, v = !1, b = !1, S = 0) => {
    for (let T = S; T < a.length; T++)
      F(a[T], h, m, v, b);
  }, wt = (a) => {
    if (a.shapeFlag & 6)
      return wt(a.component.subTree);
    if (a.shapeFlag & 128)
      return a.suspense.next();
    const h = y(a.anchor || a.el), m = h && h[Ml];
    return m ? y(m) : h;
  };
  let vt = !1;
  const St = (a, h, m) => {
    let v;
    a == null ? h._vnode && (F(h._vnode, null, null, !0), v = h._vnode.component) : _(
      h._vnode || null,
      a,
      h,
      null,
      null,
      null,
      m
    ), h._vnode = a, vt || (vt = !0, ls(v), vr(), vt = !1);
  }, Pt = {
    p: _,
    um: F,
    m: R,
    r: L,
    mt: Kt,
    mc: G,
    pc: q,
    pbc: X,
    n: wt,
    o: t
  };
  return {
    render: St,
    hydrate: void 0,
    createApp: Xl(St)
  };
}
function fi({ type: t, props: e }, n) {
  return n === "svg" && t === "foreignObject" || n === "mathml" && t === "annotation-xml" && e && e.encoding && e.encoding.includes("html") ? void 0 : n;
}
function Se({ effect: t, job: e }, n) {
  n ? (t.flags |= 32, e.flags |= 4) : (t.flags &= -33, e.flags &= -5);
}
function dc(t, e) {
  return (!t || t && !t.pendingBranch) && e && !e.persisted;
}
function Ur(t, e, n = !1) {
  const i = t.children, s = e.children;
  if (z(i) && z(s))
    for (let r = 0; r < i.length; r++) {
      const o = i[r];
      let l = s[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = s[r] = oe(s[r]), l.el = o.el), !n && l.patchFlag !== -2 && Ur(o, l)), l.type === Qn && (l.patchFlag === -1 && (l = s[r] = oe(l)), l.el = o.el), l.type === we && !l.el && (l.el = o.el);
    }
}
function hc(t) {
  const e = t.slice(), n = [0];
  let i, s, r, o, l;
  const c = t.length;
  for (i = 0; i < c; i++) {
    const u = t[i];
    if (u !== 0) {
      if (s = n[n.length - 1], t[s] < u) {
        e[i] = s, n.push(i);
        continue;
      }
      for (r = 0, o = n.length - 1; r < o; )
        l = r + o >> 1, t[n[l]] < u ? r = l + 1 : o = l;
      u < t[n[r]] && (r > 0 && (e[i] = n[r - 1]), n[r] = i);
    }
  }
  for (r = n.length, o = n[r - 1]; r-- > 0; )
    n[r] = o, o = e[o];
  return n;
}
function Kr(t) {
  const e = t.subTree.component;
  if (e)
    return e.asyncDep && !e.asyncResolved ? e : Kr(e);
}
function bs(t) {
  if (t)
    for (let e = 0; e < t.length; e++)
      t[e].flags |= 8;
}
function Wr(t) {
  if (t.placeholder)
    return t.placeholder;
  const e = t.component;
  return e ? Wr(e.subTree) : null;
}
const qr = (t) => t.__isSuspense;
function pc(t, e) {
  e && e.pendingBranch ? z(t) ? e.effects.push(...t) : e.effects.push(t) : Sl(t);
}
const $t = /* @__PURE__ */ Symbol.for("v-fgt"), Qn = /* @__PURE__ */ Symbol.for("v-txt"), we = /* @__PURE__ */ Symbol.for("v-cmt"), Pn = /* @__PURE__ */ Symbol.for("v-stc"), rn = [];
let Ft = null;
function ct(t = !1) {
  rn.push(Ft = t ? null : []);
}
function gc() {
  rn.pop(), Ft = rn[rn.length - 1] || null;
}
let an = 1;
function ws(t, e = !1) {
  an += t, t < 0 && Ft && e && (Ft.hasOnce = !0);
}
function Yr(t) {
  return t.dynamicChildren = an > 0 ? Ft || Le : null, gc(), an > 0 && Ft && Ft.push(t), t;
}
function at(t, e, n, i, s, r) {
  return Yr(
    D(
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
function Xr(t, e, n, i, s) {
  return Yr(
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
function Jr(t) {
  return t ? t.__v_isVNode === !0 : !1;
}
function Ue(t, e) {
  return t.type === e.type && t.key === e.key;
}
const Zr = ({ key: t }) => t ?? null, Tn = ({
  ref: t,
  ref_key: e,
  ref_for: n
}) => (typeof t == "number" && (t = "" + t), t != null ? pt(t) || /* @__PURE__ */ dt(t) || K(t) ? { i: zt, r: t, k: e, f: !!n } : t : null);
function D(t, e = null, n = null, i = 0, s = null, r = t === $t ? 0 : 1, o = !1, l = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t,
    props: e,
    key: e && Zr(e),
    ref: e && Tn(e),
    scopeId: Nr,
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
    ctx: zt
  };
  return l ? (Ji(c, n), r & 128 && t.normalize(c)) : n && (c.shapeFlag |= pt(n) ? 8 : 16), an > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ft && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Ft.push(c), c;
}
const Ht = yc;
function yc(t, e = null, n = null, i = 0, s = null, r = !1) {
  if ((!t || t === Hl) && (t = we), Jr(t)) {
    const l = $e(
      t,
      e,
      !0
      /* mergeRef: true */
    );
    return n && Ji(l, n), an > 0 && !r && Ft && (l.shapeFlag & 6 ? Ft[Ft.indexOf(t)] = l : Ft.push(l)), l.patchFlag = -2, l;
  }
  if (Mc(t) && (t = t.__vccOpts), e) {
    e = mc(e);
    let { class: l, style: c } = e;
    l && !pt(l) && (e.class = Be(l)), rt(c) && (/* @__PURE__ */ Wn(c) && !z(c) && (c = xt({}, c)), e.style = kn(c));
  }
  const o = pt(t) ? 1 : qr(t) ? 128 : Pl(t) ? 64 : rt(t) ? 4 : K(t) ? 2 : 0;
  return D(
    t,
    e,
    n,
    i,
    s,
    o,
    r,
    !0
  );
}
function mc(t) {
  return t ? /* @__PURE__ */ Wn(t) || Dr(t) ? xt({}, t) : t : null;
}
function $e(t, e, n = !1, i = !1) {
  const { props: s, ref: r, patchFlag: o, children: l, transition: c } = t, u = e ? _c(s || {}, e) : s, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t.type,
    props: u,
    key: u && Zr(u),
    ref: e && e.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? z(r) ? r.concat(Tn(e)) : [r, Tn(e)] : Tn(e)
    ) : r,
    scopeId: t.scopeId,
    slotScopeIds: t.slotScopeIds,
    children: l,
    target: t.target,
    targetStart: t.targetStart,
    targetAnchor: t.targetAnchor,
    staticCount: t.staticCount,
    shapeFlag: t.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: e && t.type !== $t ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: t.ssContent && $e(t.ssContent),
    ssFallback: t.ssFallback && $e(t.ssFallback),
    placeholder: t.placeholder,
    el: t.el,
    anchor: t.anchor,
    ctx: t.ctx,
    ce: t.ce
  };
  return c && i && Ki(
    f,
    c.clone(f)
  ), f;
}
function bc(t = " ", e = 0) {
  return Ht(Qn, null, t, e);
}
function wc(t, e) {
  const n = Ht(Pn, null, t);
  return n.staticCount = e, n;
}
function Xi(t = "", e = !1) {
  return e ? (ct(), Xr(we, null, t)) : Ht(we, null, t);
}
function Jt(t) {
  return t == null || typeof t == "boolean" ? Ht(we) : z(t) ? Ht(
    $t,
    null,
    // #3666, avoid reference pollution when reusing vnode
    t.slice()
  ) : Jr(t) ? oe(t) : Ht(Qn, null, String(t));
}
function oe(t) {
  return t.el === null && t.patchFlag !== -1 || t.memo ? t : $e(t);
}
function Ji(t, e) {
  let n = 0;
  const { shapeFlag: i } = t;
  if (e == null)
    e = null;
  else if (z(e))
    n = 16;
  else if (typeof e == "object")
    if (i & 65) {
      const s = e.default;
      s && (s._c && (s._d = !1), Ji(t, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = e._;
      !s && !Dr(e) ? e._ctx = zt : s === 3 && zt && (zt.slots._ === 1 ? e._ = 1 : (e._ = 2, t.patchFlag |= 1024));
    }
  else K(e) ? (e = { default: e, _ctx: zt }, n = 32) : (e = String(e), i & 64 ? (n = 16, e = [bc(e)]) : n = 8);
  t.children = e, t.shapeFlag |= n;
}
function _c(...t) {
  const e = {};
  for (let n = 0; n < t.length; n++) {
    const i = t[n];
    for (const s in i)
      if (s === "class")
        e.class !== i.class && (e.class = Be([e.class, i.class]));
      else if (s === "style")
        e.style = kn([e.style, i.style]);
      else if (Dn(s)) {
        const r = e[s], o = i[s];
        o && r !== o && !(z(r) && r.includes(o)) ? e[s] = r ? [].concat(r, o) : o : o == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !$n(s) && (e[s] = o);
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
const Sc = Fr();
let xc = 0;
function vc(t, e, n) {
  const i = t.type, s = (e ? e.appContext : t.appContext) || Sc, r = {
    uid: xc++,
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
    scope: new nr(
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
    emitsOptions: Rr(i, s),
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
  return r.ctx = { _: r }, r.root = e ? e.root : r, r.emit = Zl.bind(null, r), t.ce && t.ce(r), r;
}
let Mt = null;
const Qr = () => Mt || zt;
let Bn, Ci;
{
  const t = Gn(), e = (n, i) => {
    let s;
    return (s = t[n]) || (s = t[n] = []), s.push(i), (r) => {
      s.length > 1 ? s.forEach((o) => o(r)) : s[0](r);
    };
  };
  Bn = e(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Mt = n
  ), Ci = e(
    "__VUE_SSR_SETTERS__",
    (n) => dn = n
  );
}
const bn = (t) => {
  const e = Mt;
  return Bn(t), t.scope.on(), () => {
    t.scope.off(), Bn(e);
  };
}, _s = () => {
  Mt && Mt.scope.off(), Bn(null);
};
function to(t) {
  return t.vnode.shapeFlag & 4;
}
let dn = !1;
function Ac(t, e = !1, n = !1) {
  e && Ci(e);
  const { props: i, children: s } = t.vnode, r = to(t);
  sc(t, i, r, e), cc(t, s, n || e);
  const o = r ? Nc(t, e) : void 0;
  return e && Ci(!1), o;
}
function Nc(t, e) {
  const n = t.type;
  t.accessCache = /* @__PURE__ */ Object.create(null), t.proxy = new Proxy(t.ctx, Gl);
  const { setup: i } = n;
  if (i) {
    ae();
    const s = t.setupContext = i.length > 1 ? Ic(t) : null, r = bn(t), o = mn(
      i,
      t,
      0,
      [
        t.props,
        s
      ]
    ), l = Zs(o);
    if (de(), r(), (l || t.sp) && !nn(t) && Mr(t), l) {
      if (o.then(_s, _s), e)
        return o.then((c) => {
          Ss(t, c);
        }).catch((c) => {
          qn(c, t, 0);
        });
      t.asyncDep = o;
    } else
      Ss(t, o);
  } else
    eo(t);
}
function Ss(t, e, n) {
  K(e) ? t.type.__ssrInlineRender ? t.ssrRender = e : t.render = e : rt(e) && (t.setupState = wr(e)), eo(t);
}
function eo(t, e, n) {
  const i = t.type;
  t.render || (t.render = i.render || Qt);
  {
    const s = bn(t);
    ae();
    try {
      kl(t);
    } finally {
      de(), s();
    }
  }
}
const Cc = {
  get(t, e) {
    return Nt(t, "get", ""), t[e];
  }
};
function Ic(t) {
  const e = (n) => {
    t.exposed = n || {};
  };
  return {
    attrs: new Proxy(t.attrs, Cc),
    slots: t.slots,
    emit: t.emit,
    expose: e
  };
}
function ti(t) {
  return t.exposed ? t.exposeProxy || (t.exposeProxy = new Proxy(wr(ki(t.exposed)), {
    get(e, n) {
      if (n in e)
        return e[n];
      if (n in sn)
        return sn[n](t);
    },
    has(e, n) {
      return n in e || n in sn;
    }
  })) : t.proxy;
}
function Mc(t) {
  return K(t) && "__vccOpts" in t;
}
const hn = (t, e) => /* @__PURE__ */ yl(t, e, dn), Pc = "3.5.34";
/**
* @vue/runtime-dom v3.5.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ii;
const xs = typeof window < "u" && window.trustedTypes;
if (xs)
  try {
    Ii = /* @__PURE__ */ xs.createPolicy("vue", {
      createHTML: (t) => t
    });
  } catch {
  }
const no = Ii ? (t) => Ii.createHTML(t) : (t) => t, Tc = "http://www.w3.org/2000/svg", Ec = "http://www.w3.org/1998/Math/MathML", re = typeof document < "u" ? document : null, vs = re && /* @__PURE__ */ re.createElement("template"), Oc = {
  insert: (t, e, n) => {
    e.insertBefore(t, n || null);
  },
  remove: (t) => {
    const e = t.parentNode;
    e && e.removeChild(t);
  },
  createElement: (t, e, n, i) => {
    const s = e === "svg" ? re.createElementNS(Tc, t) : e === "mathml" ? re.createElementNS(Ec, t) : n ? re.createElement(t, { is: n }) : re.createElement(t);
    return t === "select" && i && i.multiple != null && s.setAttribute("multiple", i.multiple), s;
  },
  createText: (t) => re.createTextNode(t),
  createComment: (t) => re.createComment(t),
  setText: (t, e) => {
    t.nodeValue = e;
  },
  setElementText: (t, e) => {
    t.textContent = e;
  },
  parentNode: (t) => t.parentNode,
  nextSibling: (t) => t.nextSibling,
  querySelector: (t) => re.querySelector(t),
  setScopeId(t, e) {
    t.setAttribute(e, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(t, e, n, i, s, r) {
    const o = n ? n.previousSibling : e.lastChild;
    if (s && (s === r || s.nextSibling))
      for (; e.insertBefore(s.cloneNode(!0), n), !(s === r || !(s = s.nextSibling)); )
        ;
    else {
      vs.innerHTML = no(
        i === "svg" ? `<svg>${t}</svg>` : i === "mathml" ? `<math>${t}</math>` : t
      );
      const l = vs.content;
      if (i === "svg" || i === "mathml") {
        const c = l.firstChild;
        for (; c.firstChild; )
          l.appendChild(c.firstChild);
        l.removeChild(c);
      }
      e.insertBefore(l, n);
    }
    return [
      // first
      o ? o.nextSibling : e.firstChild,
      // last
      n ? n.previousSibling : e.lastChild
    ];
  }
}, jc = /* @__PURE__ */ Symbol("_vtc");
function Fc(t, e, n) {
  const i = t[jc];
  i && (e = (e ? [e, ...i] : [...i]).join(" ")), e == null ? t.removeAttribute("class") : n ? t.setAttribute("class", e) : t.className = e;
}
const As = /* @__PURE__ */ Symbol("_vod"), Rc = /* @__PURE__ */ Symbol("_vsh"), Lc = /* @__PURE__ */ Symbol(""), Vc = /(?:^|;)\s*display\s*:/;
function Bc(t, e, n) {
  const i = t.style, s = pt(n);
  let r = !1;
  if (n && !s) {
    if (e)
      if (pt(e))
        for (const o of e.split(";")) {
          const l = o.slice(0, o.indexOf(":")).trim();
          n[l] == null && Ye(i, l, "");
        }
      else
        for (const o in e)
          n[o] == null && Ye(i, o, "");
    for (const o in n) {
      o === "display" && (r = !0);
      const l = n[o];
      l != null ? $c(
        t,
        o,
        !pt(e) && e ? e[o] : void 0,
        l
      ) || Ye(i, o, l) : Ye(i, o, "");
    }
  } else if (s) {
    if (e !== n) {
      const o = i[Lc];
      o && (n += ";" + o), i.cssText = n, r = Vc.test(n);
    }
  } else e && t.removeAttribute("style");
  As in t && (t[As] = r ? i.display : "", t[Rc] && (i.display = "none"));
}
const Ns = /\s*!important$/;
function Ye(t, e, n) {
  if (z(n))
    n.forEach((i) => Ye(t, e, i));
  else if (n == null && (n = ""), e.startsWith("--"))
    t.setProperty(e, n);
  else {
    const i = Dc(t, e);
    Ns.test(n) ? t.setProperty(
      Pe(i),
      n.replace(Ns, ""),
      "important"
    ) : t[i] = n;
  }
}
const Cs = ["Webkit", "Moz", "ms"], ai = {};
function Dc(t, e) {
  const n = ai[e];
  if (n)
    return n;
  let i = Gt(e);
  if (i !== "filter" && i in t)
    return ai[e] = i;
  i = Qs(i);
  for (let s = 0; s < Cs.length; s++) {
    const r = Cs[s] + i;
    if (r in t)
      return ai[e] = r;
  }
  return e;
}
function $c(t, e, n, i) {
  return t.tagName === "TEXTAREA" && (e === "width" || e === "height") && pt(i) && n === i;
}
const Is = "http://www.w3.org/1999/xlink";
function Ms(t, e, n, i, s, r = $o(e)) {
  i && e.startsWith("xlink:") ? n == null ? t.removeAttributeNS(Is, e.slice(6, e.length)) : t.setAttributeNS(Is, e, n) : n == null || r && !er(n) ? t.removeAttribute(e) : t.setAttribute(
    e,
    r ? "" : te(n) ? String(n) : n
  );
}
function Ps(t, e, n, i, s) {
  if (e === "innerHTML" || e === "textContent") {
    n != null && (t[e] = e === "innerHTML" ? no(n) : n);
    return;
  }
  const r = t.tagName;
  if (e === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const l = r === "OPTION" ? t.getAttribute("value") || "" : t.value, c = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      t.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== c || !("_value" in t)) && (t.value = c), n == null && t.removeAttribute(e), t._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const l = typeof t[e];
    l === "boolean" ? n = er(n) : n == null && l === "string" ? (n = "", o = !0) : l === "number" && (n = 0, o = !0);
  }
  try {
    t[e] = n;
  } catch {
  }
  o && t.removeAttribute(s || e);
}
function Fe(t, e, n, i) {
  t.addEventListener(e, n, i);
}
function zc(t, e, n, i) {
  t.removeEventListener(e, n, i);
}
const Ts = /* @__PURE__ */ Symbol("_vei");
function Hc(t, e, n, i, s = null) {
  const r = t[Ts] || (t[Ts] = {}), o = r[e];
  if (i && o)
    o.value = i;
  else {
    const [l, c] = Gc(e);
    if (i) {
      const u = r[e] = Kc(
        i,
        s
      );
      Fe(t, l, u, c);
    } else o && (zc(t, l, o, c), r[e] = void 0);
  }
}
const Es = /(?:Once|Passive|Capture)$/;
function Gc(t) {
  let e;
  if (Es.test(t)) {
    e = {};
    let i;
    for (; i = t.match(Es); )
      t = t.slice(0, t.length - i[0].length), e[i[0].toLowerCase()] = !0;
  }
  return [t[2] === ":" ? t.slice(3) : Pe(t.slice(2)), e];
}
let di = 0;
const kc = /* @__PURE__ */ Promise.resolve(), Uc = () => di || (kc.then(() => di = 0), di = Date.now());
function Kc(t, e) {
  const n = (i) => {
    if (!i._vts)
      i._vts = Date.now();
    else if (i._vts <= n.attached)
      return;
    ee(
      Wc(i, n.value),
      e,
      5,
      [i]
    );
  };
  return n.value = t, n.attached = Uc(), n;
}
function Wc(t, e) {
  if (z(e)) {
    const n = t.stopImmediatePropagation;
    return t.stopImmediatePropagation = () => {
      n.call(t), t._stopped = !0;
    }, e.map(
      (i) => (s) => !s._stopped && i && i(s)
    );
  } else
    return e;
}
const Os = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // lowercase letter
t.charCodeAt(2) > 96 && t.charCodeAt(2) < 123, qc = (t, e, n, i, s, r) => {
  const o = s === "svg";
  e === "class" ? Fc(t, i, o) : e === "style" ? Bc(t, n, i) : Dn(e) ? $n(e) || Hc(t, e, n, i, r) : (e[0] === "." ? (e = e.slice(1), !0) : e[0] === "^" ? (e = e.slice(1), !1) : Yc(t, e, i, o)) ? (Ps(t, e, i), !t.tagName.includes("-") && (e === "value" || e === "checked" || e === "selected") && Ms(t, e, i, o, r, e !== "value")) : /* #11081 force set props for possible async custom element */ t._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Xc(t, e) || // @ts-expect-error _def is private
  t._def.__asyncLoader && (/[A-Z]/.test(e) || !pt(i))) ? Ps(t, Gt(e), i, r, e) : (e === "true-value" ? t._trueValue = i : e === "false-value" && (t._falseValue = i), Ms(t, e, i, o));
};
function Yc(t, e, n, i) {
  if (i)
    return !!(e === "innerHTML" || e === "textContent" || e in t && Os(e) && K(n));
  if (e === "spellcheck" || e === "draggable" || e === "translate" || e === "autocorrect" || e === "sandbox" && t.tagName === "IFRAME" || e === "form" || e === "list" && t.tagName === "INPUT" || e === "type" && t.tagName === "TEXTAREA")
    return !1;
  if (e === "width" || e === "height") {
    const s = t.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Os(e) && pt(n) ? !1 : e in t;
}
function Xc(t, e) {
  const n = (
    // @ts-expect-error _def is private
    t._def.props
  );
  if (!n)
    return !1;
  const i = Gt(e);
  return Array.isArray(n) ? n.some((s) => Gt(s) === i) : Object.keys(n).some((s) => Gt(s) === i);
}
const js = (t) => {
  const e = t.props["onUpdate:modelValue"] || !1;
  return z(e) ? (n) => Cn(e, n) : e;
};
function Jc(t) {
  t.target.composing = !0;
}
function Fs(t) {
  const e = t.target;
  e.composing && (e.composing = !1, e.dispatchEvent(new Event("input")));
}
const hi = /* @__PURE__ */ Symbol("_assign");
function Rs(t, e, n) {
  return e && (t = t.trim()), n && (t = Li(t)), t;
}
const Ls = {
  created(t, { modifiers: { lazy: e, trim: n, number: i } }, s) {
    t[hi] = js(s);
    const r = i || s.props && s.props.type === "number";
    Fe(t, e ? "change" : "input", (o) => {
      o.target.composing || t[hi](Rs(t.value, n, r));
    }), (n || r) && Fe(t, "change", () => {
      t.value = Rs(t.value, n, r);
    }), e || (Fe(t, "compositionstart", Jc), Fe(t, "compositionend", Fs), Fe(t, "change", Fs));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(t, { value: e }) {
    t.value = e ?? "";
  },
  beforeUpdate(t, { value: e, oldValue: n, modifiers: { lazy: i, trim: s, number: r } }, o) {
    if (t[hi] = js(o), t.composing) return;
    const l = (r || t.type === "number") && !/^0\d/.test(t.value) ? Li(t.value) : t.value, c = e ?? "";
    if (l === c)
      return;
    const u = t.getRootNode();
    (u instanceof Document || u instanceof ShadowRoot) && u.activeElement === t && t.type !== "range" && (i && e === n || s && t.value.trim() === c) || (t.value = c);
  }
}, Zc = ["ctrl", "shift", "alt", "meta"], Qc = {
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
  exact: (t, e) => Zc.some((n) => t[`${n}Key`] && !e.includes(n))
}, pi = (t, e) => {
  if (!t) return t;
  const n = t._withMods || (t._withMods = {}), i = e.join(".");
  return n[i] || (n[i] = (s, ...r) => {
    for (let o = 0; o < e.length; o++) {
      const l = Qc[e[o]];
      if (l && l(s, e)) return;
    }
    return t(s, ...r);
  });
}, tu = /* @__PURE__ */ xt({ patchProp: qc }, Oc);
let Vs;
function eu() {
  return Vs || (Vs = fc(tu));
}
const nu = (...t) => {
  const e = eu().createApp(...t), { mount: n } = e;
  return e.mount = (i) => {
    const s = su(i);
    if (!s) return;
    const r = e._component;
    !K(r) && !r.render && !r.template && (r.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const o = n(s, !1, iu(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), o;
  }, e;
};
function iu(t) {
  if (t instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && t instanceof MathMLElement)
    return "mathml";
}
function su(t) {
  return pt(t) ? document.querySelector(t) : t;
}
/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let io;
const ei = (t) => io = t, so = (
  /* istanbul ignore next */
  Symbol()
);
function Mi(t) {
  return t && typeof t == "object" && Object.prototype.toString.call(t) === "[object Object]" && typeof t.toJSON != "function";
}
var on;
(function(t) {
  t.direct = "direct", t.patchObject = "patch object", t.patchFunction = "patch function";
})(on || (on = {}));
function ru() {
  const t = ir(!0), e = t.run(() => /* @__PURE__ */ In({}));
  let n = [], i = [];
  const s = ki({
    install(r) {
      ei(s), s._a = r, r.provide(so, s), r.config.globalProperties.$pinia = s, i.forEach((o) => n.push(o)), i = [];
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
const ro = () => {
};
function Bs(t, e, n, i = ro) {
  t.push(e);
  const s = () => {
    const r = t.indexOf(e);
    r > -1 && (t.splice(r, 1), i());
  };
  return !n && sr() && Ho(s), s;
}
function Ee(t, ...e) {
  t.slice().forEach((n) => {
    n(...e);
  });
}
const ou = (t) => t(), Ds = Symbol(), gi = Symbol();
function Pi(t, e) {
  t instanceof Map && e instanceof Map ? e.forEach((n, i) => t.set(i, n)) : t instanceof Set && e instanceof Set && e.forEach(t.add, t);
  for (const n in e) {
    if (!e.hasOwnProperty(n))
      continue;
    const i = e[n], s = t[n];
    Mi(s) && Mi(i) && t.hasOwnProperty(n) && !/* @__PURE__ */ dt(i) && !/* @__PURE__ */ fe(i) ? t[n] = Pi(s, i) : t[n] = i;
  }
  return t;
}
const lu = (
  /* istanbul ignore next */
  Symbol()
);
function cu(t) {
  return !Mi(t) || !t.hasOwnProperty(lu);
}
const { assign: ye } = Object;
function uu(t) {
  return !!(/* @__PURE__ */ dt(t) && t.effect);
}
function fu(t, e, n, i) {
  const { state: s, actions: r, getters: o } = e, l = n.state.value[t];
  let c;
  function u() {
    l || (n.state.value[t] = s ? s() : {});
    const f = /* @__PURE__ */ dl(n.state.value[t]);
    return ye(f, r, Object.keys(o || {}).reduce((d, y) => (d[y] = ki(hn(() => {
      ei(n);
      const g = n._s.get(t);
      return o[y].call(g, g);
    })), d), {}));
  }
  return c = oo(t, u, e, n, i, !0), c;
}
function oo(t, e, n = {}, i, s, r) {
  let o;
  const l = ye({ actions: {} }, n), c = { deep: !0 };
  let u, f, d = [], y = [], g;
  const w = i.state.value[t];
  !r && !w && (i.state.value[t] = {});
  let _;
  function N(G) {
    let k;
    u = f = !1, typeof G == "function" ? (G(i.state.value[t]), k = {
      type: on.patchFunction,
      storeId: t,
      events: g
    }) : (Pi(i.state.value[t], G), k = {
      type: on.patchObject,
      payload: G,
      storeId: t,
      events: g
    });
    const X = _ = Symbol();
    Sr().then(() => {
      _ === X && (u = !0);
    }), f = !0, Ee(d, k, i.state.value[t]);
  }
  const M = r ? function() {
    const { state: k } = n, X = k ? k() : {};
    this.$patch((yt) => {
      ye(yt, X);
    });
  } : (
    /* istanbul ignore next */
    ro
  );
  function C() {
    o.stop(), d = [], y = [], i._s.delete(t);
  }
  const j = (G, k = "") => {
    if (Ds in G)
      return G[gi] = k, G;
    const X = function() {
      ei(i);
      const yt = Array.from(arguments), ht = [], ot = [];
      function Kt(U) {
        ht.push(U);
      }
      function ie(U) {
        ot.push(U);
      }
      Ee(y, {
        args: yt,
        name: X[gi],
        store: H,
        after: Kt,
        onError: ie
      });
      let it;
      try {
        it = G.apply(this && this.$id === t ? this : H, yt);
      } catch (U) {
        throw Ee(ot, U), U;
      }
      return it instanceof Promise ? it.then((U) => (Ee(ht, U), U)).catch((U) => (Ee(ot, U), Promise.reject(U))) : (Ee(ht, it), it);
    };
    return X[Ds] = !0, X[gi] = k, X;
  }, O = {
    _p: i,
    // _s: scope,
    $id: t,
    $onAction: Bs.bind(null, y),
    $patch: N,
    $reset: M,
    $subscribe(G, k = {}) {
      const X = Bs(d, G, k.detached, () => yt()), yt = o.run(() => Mn(() => i.state.value[t], (ht) => {
        (k.flush === "sync" ? f : u) && G({
          storeId: t,
          type: on.direct,
          events: g
        }, ht);
      }, ye({}, c, k)));
      return X;
    },
    $dispose: C
  }, H = /* @__PURE__ */ Kn(O);
  i._s.set(t, H);
  const ut = (i._a && i._a.runWithContext || ou)(() => i._e.run(() => (o = ir()).run(() => e({ action: j }))));
  for (const G in ut) {
    const k = ut[G];
    if (/* @__PURE__ */ dt(k) && !uu(k) || /* @__PURE__ */ fe(k))
      r || (w && cu(k) && (/* @__PURE__ */ dt(k) ? k.value = w[G] : Pi(k, w[G])), i.state.value[t][G] = k);
    else if (typeof k == "function") {
      const X = j(k, G);
      ut[G] = X, l.actions[G] = k;
    }
  }
  return ye(H, ut), ye(/* @__PURE__ */ J(H), ut), Object.defineProperty(H, "$state", {
    get: () => i.state.value[t],
    set: (G) => {
      N((k) => {
        ye(k, G);
      });
    }
  }), i._p.forEach((G) => {
    ye(H, o.run(() => G({
      store: H,
      app: i._a,
      pinia: i,
      options: l
    })));
  }), w && r && n.hydrate && n.hydrate(H.$state, w), u = !0, f = !0, H;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function au(t, e, n) {
  let i, s;
  const r = typeof e == "function";
  i = t, s = r ? n : e;
  function o(l, c) {
    const u = Al();
    return l = // in test mode, ignore the argument provided as we can always retrieve a
    // pinia instance with getActivePinia()
    l || (u ? tn(so, null) : null), l && ei(l), l = io, l._s.has(i) || (r ? oo(i, e, s, l) : fu(i, s, l)), l._s.get(i);
  }
  return o.$id = i, o;
}
const du = ["title", "disabled"], hu = {
  class: "sa-align-glyph",
  viewBox: "0 0 32 32",
  "aria-hidden": "true"
}, pu = { key: 0 }, gu = { key: 1 }, yu = { key: 2 }, mu = { key: 3 }, bu = { key: 4 }, wu = { key: 5 }, _u = { key: 6 }, Su = { key: 7 }, xu = { key: 8 }, vu = { key: 9 }, Au = { key: 10 }, Nu = { key: 11 }, Cu = { key: 12 }, Iu = { key: 13 }, Mu = { key: 14 }, Pu = /* @__PURE__ */ Yn({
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
      class: Be(["sa-align-button", { "is-active": t.active, "is-disabled": t.disabled }]),
      title: t.title,
      disabled: t.disabled,
      onPointerdown: n[0] || (n[0] = pi(() => {
      }, ["stop"])),
      onMousedown: n[1] || (n[1] = pi(() => {
      }, ["stop"])),
      onClick: n[2] || (n[2] = pi((i) => e.$emit("trigger", t.action), ["stop", "prevent"])),
      onMouseenter: n[3] || (n[3] = (i) => e.$emit("hover", t.action)),
      onMouseleave: n[4] || (n[4] = (i) => e.$emit("hover", null))
    }, [
      (ct(), at("svg", hu, [
        t.icon === "align-top" ? (ct(), at("g", pu, [...n[5] || (n[5] = [
          D("path", { d: "M6 7h20" }, null, -1),
          D("path", { d: "M10 11v14" }, null, -1),
          D("path", { d: "M20 11v10" }, null, -1)
        ])])) : t.icon === "align-v-center" ? (ct(), at("g", gu, [...n[6] || (n[6] = [
          D("path", { d: "M8 10h16" }, null, -1),
          D("path", { d: "M8 16h16" }, null, -1),
          D("path", { d: "M8 22h16" }, null, -1)
        ])])) : t.icon === "three-vertical" ? (ct(), at("g", yu, [...n[7] || (n[7] = [
          D("path", { d: "M11 9v14" }, null, -1),
          D("path", { d: "M16 9v14" }, null, -1),
          D("path", { d: "M21 9v14" }, null, -1)
        ])])) : t.icon === "three-horizontal" ? (ct(), at("g", mu, [...n[8] || (n[8] = [
          D("path", { d: "M10 11h12" }, null, -1),
          D("path", { d: "M10 16h12" }, null, -1),
          D("path", { d: "M10 21h12" }, null, -1)
        ])])) : t.icon === "stretch-top" ? (ct(), at("g", bu, [...n[9] || (n[9] = [
          D("path", { d: "M8 7h16" }, null, -1),
          D("rect", {
            x: "11",
            y: "13",
            width: "10",
            height: "12",
            rx: "1.5"
          }, null, -1)
        ])])) : t.icon === "align-left" ? (ct(), at("g", wu, [...n[10] || (n[10] = [
          D("path", { d: "M7 6v20" }, null, -1),
          D("path", { d: "M11 11h14" }, null, -1),
          D("path", { d: "M11 19h10" }, null, -1)
        ])])) : t.icon === "distribute-horizontal" ? (ct(), at("g", _u, [...n[11] || (n[11] = [
          wc('<path d="M7 8v16"></path><path d="M25 8v16"></path><path d="M12 11v10"></path><path d="M16 9v14"></path><path d="M20 11v10"></path>', 5)
        ])])) : t.icon === "stretch-left" ? (ct(), at("g", Su, [...n[12] || (n[12] = [
          D("path", { d: "M7 7v18" }, null, -1),
          D("rect", {
            x: "12",
            y: "11",
            width: "12",
            height: "12",
            rx: "1.5"
          }, null, -1)
        ])])) : t.icon === "align-right" ? (ct(), at("g", xu, [...n[13] || (n[13] = [
          D("path", { d: "M25 6v20" }, null, -1),
          D("path", { d: "M7 11h14" }, null, -1),
          D("path", { d: "M11 19h10" }, null, -1)
        ])])) : t.icon === "stretch-horizontal" ? (ct(), at("g", vu, [...n[14] || (n[14] = [
          D("path", { d: "M7 8v16" }, null, -1),
          D("path", { d: "M25 8v16" }, null, -1),
          D("rect", {
            x: "12",
            y: "12",
            width: "8",
            height: "8",
            rx: "1.5"
          }, null, -1)
        ])])) : t.icon === "stretch-right" ? (ct(), at("g", Au, [...n[15] || (n[15] = [
          D("path", { d: "M25 7v18" }, null, -1),
          D("rect", {
            x: "8",
            y: "11",
            width: "12",
            height: "12",
            rx: "1.5"
          }, null, -1)
        ])])) : t.icon === "align-bottom" ? (ct(), at("g", Nu, [...n[16] || (n[16] = [
          D("path", { d: "M6 25h20" }, null, -1),
          D("path", { d: "M10 10v11" }, null, -1),
          D("path", { d: "M20 6v15" }, null, -1)
        ])])) : t.icon === "align-h-center" ? (ct(), at("g", Cu, [...n[17] || (n[17] = [
          D("path", { d: "M8 7h16" }, null, -1),
          D("path", { d: "M16 11v10" }, null, -1),
          D("rect", {
            x: "11",
            y: "14",
            width: "10",
            height: "8",
            rx: "1.5"
          }, null, -1),
          D("path", { d: "M8 25h16" }, null, -1)
        ])])) : t.icon === "equal-height" ? (ct(), at("g", Iu, [...n[18] || (n[18] = [
          D("path", { d: "M9 8h14" }, null, -1),
          D("rect", {
            x: "12",
            y: "12",
            width: "8",
            height: "8",
            rx: "1.5"
          }, null, -1),
          D("path", { d: "M9 24h14" }, null, -1)
        ])])) : t.icon === "stretch-bottom" ? (ct(), at("g", Mu, [...n[19] || (n[19] = [
          D("path", { d: "M8 25h16" }, null, -1),
          D("rect", {
            x: "11",
            y: "7",
            width: "10",
            height: "12",
            rx: "1.5"
          }, null, -1)
        ])])) : Xi("", !0)
      ]))
    ], 42, du));
  }
}), pn = 40, gn = 24;
function Tu(t, e) {
  return t ? `${t}:${String(e)}` : String(e);
}
function lo(t) {
  const e = String(t.id), n = Math.max(Number(t.width) || pn, pn), i = Math.max(Number(t.height) || gn, gn), s = Number(t.x) || 0, r = Number(t.y) || 0;
  return {
    id: e,
    locatorId: Tu(t.graphId, e),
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
    width: Math.max(e.width ?? t.width, pn),
    height: Math.max(e.height ?? t.height, gn)
  };
}
function co(t) {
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
function Eu(t, e = !1) {
  const n = e ? Math.max(...t.map((i) => i.left)) : Math.min(...t.map((i) => i.left));
  return t.map((i) => gt(i, { x: n }));
}
function Ou(t, e = !1) {
  const n = e ? Math.min(...t.map((i) => i.right)) : Math.max(...t.map((i) => i.right));
  return t.map((i) => gt(i, { x: n - i.width }));
}
function ju(t, e = !1) {
  const n = e ? Math.max(...t.map((i) => i.top)) : Math.min(...t.map((i) => i.top));
  return t.map((i) => gt(i, { y: n }));
}
function Fu(t, e = !1) {
  const n = e ? Math.min(...t.map((i) => i.bottom)) : Math.max(...t.map((i) => i.bottom));
  return t.map((i) => gt(i, { y: n - i.height }));
}
function Ru(t) {
  const e = co(t).centerX;
  return t.map((n) => gt(n, { x: e - n.width / 2 }));
}
function Lu(t) {
  const e = co(t).centerY;
  return t.map((n) => gt(n, { y: e - n.height / 2 }));
}
function Vu(t, e = 32) {
  const n = [...t].sort((s, r) => s.x - r.x || s.y - r.y);
  if (n.length < 2)
    return n.map((s) => gt(s, {}));
  let i = n[0].x;
  return n.map((s, r) => {
    if (r === 0)
      return gt(s, {});
    const o = n[r - 1];
    return i += o.width + e, gt(s, { x: i });
  });
}
function Bu(t, e = 32) {
  const n = [...t].sort((r, o) => r.x - o.x || r.y - o.y), i = Math.min(...t.map((r) => r.top));
  if (n.length < 2)
    return n.map((r) => gt(r, { y: i }));
  let s = n[0].x;
  return n.map((r, o) => {
    if (o === 0)
      return gt(r, { y: i });
    const l = n[o - 1];
    return s += l.width + e, gt(r, { x: s, y: i });
  });
}
function Du(t, e = 32) {
  const n = [...t].sort((r, o) => r.y - o.y || r.x - o.x), i = Math.min(...t.map((r) => r.left));
  if (n.length < 2)
    return n.map((r) => gt(r, { x: i }));
  let s = n[0].y;
  return n.map((r, o) => {
    if (o === 0)
      return gt(r, { x: i });
    const l = n[o - 1];
    return s += l.height + e, gt(r, { x: i, y: s });
  });
}
function $u(t, e = !1) {
  const n = e ? Math.max(...t.map((i) => i.left)) : Math.min(...t.map((i) => i.left));
  return t.map((i) => {
    const s = Math.max(i.right - n, pn);
    return gt(i, { x: i.right - s, width: s });
  });
}
function zu(t, e = !1) {
  const n = e ? Math.min(...t.map((i) => i.right)) : Math.max(...t.map((i) => i.right));
  return t.map((i) => gt(i, { width: Math.max(n - i.left, pn) }));
}
function Hu(t, e = !1) {
  const n = e ? Math.max(...t.map((i) => i.top)) : Math.min(...t.map((i) => i.top));
  return t.map((i) => {
    const s = Math.max(i.bottom - n, gn);
    return gt(i, { y: i.bottom - s, height: s });
  });
}
function Gu(t, e = !1) {
  const n = e ? Math.min(...t.map((i) => i.bottom)) : Math.max(...t.map((i) => i.bottom));
  return t.map((i) => gt(i, { height: Math.max(n - i.top, gn) }));
}
function ku(t, e = !1) {
  const n = [...t].sort((i, s) => e ? i.width - s.width : s.width - i.width)[0];
  return t.map((i) => gt(i, { width: n.width }));
}
function Uu(t, e = !1) {
  const n = [...t].sort((i, s) => e ? i.height - s.height : s.height - i.height)[0];
  return t.map((i) => gt(i, { height: n.height }));
}
function Ku(t, e, n = {}) {
  const i = !!n.reverse, s = n.spacing ?? 32;
  switch (t) {
    case "align-left":
      return Eu(e, i);
    case "align-right":
      return Ou(e, i);
    case "align-top":
      return ju(e, i);
    case "align-bottom":
      return Fu(e, i);
    case "align-horizontal-center":
      return Ru(e);
    case "align-vertical-center":
      return Lu(e);
    case "distribute-horizontal":
      return Vu(e, s);
    case "distribute-horizontal-top":
      return Bu(e, s);
    case "distribute-vertical":
      return Du(e, s);
    case "stretch-left":
      return $u(e, i);
    case "stretch-right":
      return zu(e, i);
    case "stretch-top":
      return Hu(e, i);
    case "stretch-bottom":
      return Gu(e, i);
    case "stretch-horizontal":
      return ku(e, i);
    case "stretch-vertical":
      return Uu(e, i);
  }
}
const En = [];
function Wu(t) {
  En.push(t), En.length > 50 && En.shift();
}
function qu() {
  return En.pop();
}
function uo(t, e, n) {
  var c;
  const i = n.filter((u) => u.type === "group"), s = ((c = t.getGroupChildren) == null ? void 0 : c.call(t, e, i)) ?? [], r = new Set(s.map((u) => u.locatorId)), o = n.filter((u) => u.type === "group" || !r.has(u.locatorId)), l = n.filter((u) => u.type !== "group");
  return o.length < 2 && l.length >= 2 ? { items: l, groupChildren: [] } : { items: o, groupChildren: s };
}
class fo {
  constructor(e) {
    this.adapter = e;
  }
  execute(e, n = {}) {
    const i = this.adapter.getActiveGraphContext(), s = this.adapter.getSelectedItems(i), { items: r, groupChildren: o } = uo(this.adapter, i, s);
    if (r.length < 2) {
      this.adapter.showToast("Please select at least 2 nodes.", "warning");
      return;
    }
    const l = Yu([...r, ...o]), c = this.adapter.createSnapshot(i, l), u = Ku(e, r, n), f = this.adapter.applyTransformsToItems ? this.adapter.applyTransformsToItems(i, r, u) : (this.adapter.applyTransforms(i, u), u.length);
    if (this.adapter.refresh(i), f < 1) {
      this.adapter.showToast("Failed to write node changes. Check the SmartAlign console diagnostics.", "error");
      return;
    }
    Wu(c), this.adapter.showToast("Done.", "success");
  }
  undo() {
    const e = qu();
    if (!e) {
      this.adapter.showToast("No Smart Align operation to undo.", "info");
      return;
    }
    this.adapter.restoreSnapshot(e);
  }
}
function Yu(t) {
  const e = /* @__PURE__ */ new Set();
  return t.filter((n) => e.has(n.locatorId) ? !1 : (e.add(n.locatorId), !0));
}
function Xu(t, e) {
  return !t || e ? null : String(t.id ?? t.uuid ?? t._uuid ?? t._id ?? t.graph_id ?? "subgraph");
}
function Ju(t) {
  var i;
  const e = ((i = t == null ? void 0 : t.canvas) == null ? void 0 : i.graph) ?? (t == null ? void 0 : t.graph) ?? null, n = e === (t == null ? void 0 : t.graph) || !(t != null && t.graph);
  return {
    graph: e,
    graphId: Xu(e, n),
    isRoot: n,
    depth: Zu(e),
    parentSubgraphNode: (e == null ? void 0 : e._subgraph_node) ?? (e == null ? void 0 : e.subgraphNode) ?? void 0
  };
}
function Zu(t) {
  let e = 0, n = t;
  for (; n != null && n._parent_graph || n != null && n.parentGraph; )
    e += 1, n = n._parent_graph ?? n.parentGraph;
  return e;
}
function Qu(t, e) {
  var c, u, f, d, y, g, w, _, N, M;
  const n = t == null ? void 0 : t.canvas, i = e.graph, s = ef(i), r = nf(i), o = sf(n, r), l = [
    n == null ? void 0 : n.selected_nodes,
    n == null ? void 0 : n.selectedNodes,
    n == null ? void 0 : n.selectedItems,
    (c = n == null ? void 0 : n.selection) == null ? void 0 : c.nodes,
    (u = n == null ? void 0 : n.selection) == null ? void 0 : u.items,
    (f = n == null ? void 0 : n.selection) == null ? void 0 : f.selectedNodes,
    (d = n == null ? void 0 : n.selection) == null ? void 0 : d.selectedItems,
    (y = t == null ? void 0 : t.selection) == null ? void 0 : y.nodes,
    (g = t == null ? void 0 : t.selection) == null ? void 0 : g.items,
    (_ = (w = t == null ? void 0 : t.extensionManager) == null ? void 0 : w.selection) == null ? void 0 : _.nodes,
    (M = (N = t == null ? void 0 : t.extensionManager) == null ? void 0 : N.selection) == null ? void 0 : M.items
  ];
  for (const C of l) {
    const j = tf(C, s, r, o);
    if (j.length > 0)
      return j;
  }
  return Re([
    ...s.filter((C) => !!(C != null && C.selected || C != null && C.is_selected || C != null && C._selected)),
    ...o
  ]);
}
function tf(t, e, n, i) {
  return Array.isArray(t) ? Re([...t.map((s) => Ti(s, e, n)), ...i]) : t instanceof Map ? Re([
    ...Array.from(t.entries()).map(([s, r]) => zs(s, r, e, n)),
    ...i
  ]) : t instanceof Set ? Re([
    ...Array.from(t.values()).map((s) => Ti(s, e, n)),
    ...i
  ]) : t && typeof t == "object" ? Re([
    ...Object.entries(t).map(([s, r]) => zs(s, r, e, n)),
    ...i
  ]) : [];
}
function ef(t) {
  const e = (t == null ? void 0 : t._nodes) ?? (t == null ? void 0 : t.nodes) ?? [];
  return Array.isArray(e) ? e.filter(Boolean) : [];
}
function nf(t) {
  const e = (t == null ? void 0 : t._groups) ?? (t == null ? void 0 : t.groups) ?? [];
  return Array.isArray(e) ? e.filter(Boolean) : [];
}
function sf(t, e) {
  const n = Re([
    // 合并单数组字段中的组框。
    ...$s((t == null ? void 0 : t.selected_group) ?? (t == null ? void 0 : t.selectedGroup), e),
    // 合并复数组字段中的全部组框。
    ...$s((t == null ? void 0 : t.selected_groups) ?? (t == null ? void 0 : t.selectedGroups), e),
    // 最后合并组对象自身的选中标记。
    ...e.filter((o) => !!(o != null && o.selected || o != null && o.is_selected || o != null && o._selected))
  ]);
  if (n.length > 0) return n;
  const i = (t == null ? void 0 : t.selected_group) ?? (t == null ? void 0 : t.selectedGroup);
  if (i instanceof Set) {
    const o = Array.from(i.values()).map((l) => ue(l, e)).filter(Boolean);
    if (o.length > 0) return o;
  }
  if (i instanceof Map) {
    const o = Array.from(i.entries()).map(([l, c]) => ln(l, c, e)).filter(Boolean);
    if (o.length > 0) return o;
  }
  if (Array.isArray(i)) {
    const o = i.map((l) => ue(l, e)).filter(Boolean);
    if (o.length > 0) return o;
  }
  if (ao(i)) {
    const o = ue(i, e);
    if (o) return [o];
  }
  const s = (t == null ? void 0 : t.selected_groups) ?? (t == null ? void 0 : t.selectedGroups);
  if (s != null) {
    if (Array.isArray(s)) {
      const o = s.map((l) => ue(l, e)).filter(Boolean);
      if (o.length > 0) return o;
    }
    if (s instanceof Set) {
      const o = Array.from(s.values()).map((l) => ue(l, e)).filter(Boolean);
      if (o.length > 0) return o;
    }
    if (s instanceof Map) {
      const o = Array.from(s.entries()).map(([l, c]) => ln(l, c, e)).filter(Boolean);
      if (o.length > 0) return o;
    }
    if (typeof s == "object" && !Array.isArray(s) && !(s instanceof Set) && !(s instanceof Map)) {
      const o = Object.entries(s).map(([l, c]) => ln(l, c, e)).filter(Boolean);
      if (o.length > 0) return o;
    }
  }
  const r = e.filter(
    (o) => !!(o != null && o.selected || o != null && o.is_selected || o != null && o._selected)
  );
  return r.length > 0 ? r : [];
}
function $s(t, e) {
  if (t == null) return [];
  if (Array.isArray(t) || t instanceof Set)
    return (Array.isArray(t) ? t : Array.from(t.values())).map((s) => ue(s, e)).filter(Boolean);
  if (t instanceof Map)
    return Array.from(t.entries()).map(([i, s]) => ln(i, s, e)).filter(Boolean);
  if (ao(t)) {
    const i = ue(t, e);
    return i ? [i] : [];
  }
  if (typeof t == "object")
    return Object.entries(t).map(([i, s]) => ln(i, s, e)).filter(Boolean);
  const n = ue(t, e);
  return n ? [n] : [];
}
function ao(t) {
  if (!t || typeof t != "object" || Array.isArray(t) || t instanceof Set || t instanceof Map)
    return !1;
  const e = t;
  return !!(e.bounding || // LiteGraph 组的包围盒坐标数组
  e.bounds || // 另一种命名
  e.computeInsideNodes || // 组有计算内部节点的方法
  e.recomputeInsideNodes || e._nodes || // 组直接持有子节点
  typeof e.id < "u" && (e.pos || e.size));
}
function zs(t, e, n, i) {
  return e === !1 || e === 0 || e === "false" ? null : e === !0 || e === 1 || e === "true" || e === null || e === void 0 ? Ei(n, t) ?? ze(i, t) : Ti(e, n, i) ?? Ei(n, t) ?? ze(i, t);
}
function Ti(t, e, n) {
  if (!t)
    return null;
  if (typeof t == "string" || typeof t == "number")
    return Ei(e, t) ?? ze(n, t);
  if (typeof t == "object") {
    const i = t, s = i.node ?? i.group ?? i.item ?? i.value ?? i.ref ?? i;
    return ho(s);
  }
  return null;
}
function ln(t, e, n) {
  return e === !1 || e === 0 || e === "false" ? null : e === !0 || e === 1 || e === "true" || e === null || e === void 0 ? ze(n, t) : ue(e, n) ?? ze(n, t);
}
function ue(t, e) {
  if (!t)
    return null;
  if (typeof t == "string" || typeof t == "number")
    return ze(e, t);
  if (typeof t == "object") {
    const n = ho(t);
    return po(n) ? n : null;
  }
  return null;
}
function ho(t) {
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
function Ei(t, e) {
  const n = String(e);
  return t.find((i) => String(i == null ? void 0 : i.id) === n || String(i == null ? void 0 : i.graph_node_id) === n || String(i == null ? void 0 : i.title) === n) ?? null;
}
function ze(t, e) {
  const n = String(e);
  return t.find((i) => String(i == null ? void 0 : i.id) === n || String(i == null ? void 0 : i._id) === n || String(i == null ? void 0 : i.title) === n) ?? null;
}
function Re(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const i of t)
    !i || e.has(i) || (e.add(i), n.push(i));
  return n;
}
function yi(t, e) {
  const n = Zi(t), i = po(t), s = go(n), r = yo(n, s), o = mo(n, s), l = (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.graph_node_id) ?? (t == null ? void 0 : t.title);
  if (l == null)
    return null;
  const c = !!(t != null && t.subgraph) || !!(t != null && t.is_subgraph) || String((t == null ? void 0 : t.type) ?? "").toLowerCase().includes("subgraph");
  return lo({
    id: l,
    graphId: e.graphId,
    type: i ? "group" : c ? "subgraph-node" : "node",
    ref: t,
    x: Number(r.x ?? 0),
    y: Number(r.y ?? 0),
    width: Number(o.width ?? 140),
    height: Number(o.height ?? 80),
    locked: !!(t != null && t.locked),
    collapsed: !!(t != null && t.collapsed)
  });
}
function Oi(t) {
  const e = Zi(t), n = go(e), i = yo(e, n), s = mo(e, n), r = (e == null ? void 0 : e.id) ?? (t == null ? void 0 : t.id) ?? (t == null ? void 0 : t.graph_node_id) ?? (t == null ? void 0 : t.title) ?? "node";
  return {
    locatorId: String(r),
    x: Number(i.x ?? 0),
    y: Number(i.y ?? 0),
    width: Number(s.width ?? 140),
    height: Number(s.height ?? 80)
  };
}
function rf(t, e) {
  return bo(t).some((n) => {
    const i = Oi(n);
    return i ? An(i.x, e.x) && An(i.y, e.y) && An(i.width, e.width) && An(i.height, e.height) : !1;
  });
}
function An(t, e) {
  return Math.abs(Number(t) - Number(e)) < 0.5;
}
function Zi(t) {
  return !t || typeof t != "object" ? t : wo(t).find((e) => {
    var n, i;
    return !e || typeof e != "object" ? !1 : !!(e.pos || e.position || e._pos || (n = e.layout) != null && n.position || (i = e.state) != null && i.position || e.x !== void 0 || e.y !== void 0 || e.bounding || e.bounds);
  }) ?? t;
}
function po(t) {
  return !!(t != null && t.bounding || t != null && t.computeInsideNodes || t != null && t.recomputeInsideNodes);
}
function Et(t) {
  return t && typeof t == "object" && typeof t.length == "number" && t.length >= 2 ? t : null;
}
function go(t) {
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
      const r = Number(n.right) - Number(n.left), o = Number(n.bottom) - Number(n.top);
      return {
        x: Number((i == null ? void 0 : i.x) ?? n.left ?? 0),
        y: Number((i == null ? void 0 : i.y) ?? n.top ?? 0),
        width: Nn(s == null ? void 0 : s.width, Nn(r, 140)),
        height: Nn(s == null ? void 0 : s.height, Nn(o, 80))
      };
    }
  }
  return null;
}
function Nn(t, e) {
  const n = Number(t);
  return Number.isFinite(n) ? n : e;
}
function yo(t, e) {
  var n, i, s, r, o, l, c, u;
  return Lt(t == null ? void 0 : t.pos) ?? Lt(t == null ? void 0 : t.position) ?? Lt(t == null ? void 0 : t.positionAbsolute) ?? Lt(t == null ? void 0 : t.computedPosition) ?? Lt((n = t == null ? void 0 : t.internals) == null ? void 0 : n.positionAbsolute) ?? Lt(t == null ? void 0 : t._pos) ?? Lt((i = t == null ? void 0 : t.layout) == null ? void 0 : i.position) ?? Lt((s = t == null ? void 0 : t.state) == null ? void 0 : s.position) ?? Lt((r = t == null ? void 0 : t.data) == null ? void 0 : r.position) ?? Lt((l = (o = t == null ? void 0 : t.data) == null ? void 0 : o.node) == null ? void 0 : l.pos) ?? Lt((u = (c = t == null ? void 0 : t.data) == null ? void 0 : c.node) == null ? void 0 : u.position) ?? e ?? {
    x: Number((t == null ? void 0 : t.x) ?? (t == null ? void 0 : t.left) ?? 0),
    y: Number((t == null ? void 0 : t.y) ?? (t == null ? void 0 : t.top) ?? 0)
  };
}
function mo(t, e) {
  var n, i, s, r, o, l, c, u;
  return Vt(t == null ? void 0 : t.size) ?? Vt(t == null ? void 0 : t.dimensions) ?? Vt(t == null ? void 0 : t.measured) ?? Vt(t == null ? void 0 : t.computedSize) ?? Vt((n = t == null ? void 0 : t.internals) == null ? void 0 : n.dimensions) ?? Vt(t == null ? void 0 : t._size) ?? Vt((i = t == null ? void 0 : t.layout) == null ? void 0 : i.size) ?? Vt((s = t == null ? void 0 : t.state) == null ? void 0 : s.size) ?? Vt((r = t == null ? void 0 : t.data) == null ? void 0 : r.size) ?? Vt((l = (o = t == null ? void 0 : t.data) == null ? void 0 : o.node) == null ? void 0 : l.size) ?? Vt((u = (c = t == null ? void 0 : t.data) == null ? void 0 : c.node) == null ? void 0 : u.dimensions) ?? e ?? {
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
function Bt(t, e, n) {
  return !t || typeof t != "object" ? !1 : Et(t) ? (t[0] = e, t[1] = n, !0) : "x" in t || "y" in t ? (t.x = e, t.y = n, !0) : "left" in t || "top" in t ? (t.left = e, t.top = n, !0) : !1;
}
function Dt(t, e, n) {
  return !t || typeof t != "object" ? !1 : Et(t) ? (t[0] = e, t[1] = n, !0) : "width" in t || "height" in t ? (t.width = e, t.height = n, !0) : "w" in t || "h" in t ? (t.w = e, t.h = n, !0) : !1;
}
function Hs(t, e) {
  if (!t || typeof t != "object")
    return !1;
  if (Et(t) && t.length >= 4)
    return t[0] = e.x, t[1] = e.y, t[2] = e.width, t[3] = e.height, !0;
  let n = Bt(t, e.x, e.y);
  return n = Dt(t, e.width, e.height) || n, ("right" in t || "bottom" in t) && (t.right = e.x + e.width, t.bottom = e.y + e.height, n = !0), n;
}
function mi(t, e) {
  for (const n of bo(t))
    lf(n, e);
}
function bo(t) {
  const e = Zi(t), n = [t, e, ...wo(t)], i = /* @__PURE__ */ new Set();
  return n.filter((s) => !s || typeof s != "object" || i.has(s) ? !1 : (i.add(s), !0));
}
function wo(t) {
  const e = [], n = /* @__PURE__ */ new Set(), i = (s, r) => {
    if (!(!s || typeof s != "object" || n.has(s) || r > 4)) {
      n.add(s), e.push(s);
      for (const o of of(s))
        i(o, r + 1);
    }
  };
  return i(t, 0), e;
}
function of(t) {
  var e, n, i, s, r, o, l, c, u, f, d, y, g, w, _, N, M, C, j, O, H, bt, ut, G, k, X, yt, ht, ot, Kt, ie, it, U, q, p, A, R, F, L, Y, et, lt, wt, vt, St, Pt, si, a, h, m, v, b, S, T, P, I, x, B, E, V, $, W, Z, tt, ft, mt, Ot, jt, ge, Ge, At;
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
    (l = (o = t.internals) == null ? void 0 : o.userNode) == null ? void 0 : l.rawNode,
    (u = (c = t.internals) == null ? void 0 : c.userNode) == null ? void 0 : u.liteGraphNode,
    (d = (f = t.internals) == null ? void 0 : f.userNode) == null ? void 0 : d.litegraphNode,
    (g = (y = t.internals) == null ? void 0 : y.userNode) == null ? void 0 : g.comfyNode,
    (N = (_ = (w = t.internals) == null ? void 0 : w.userNode) == null ? void 0 : _.data) == null ? void 0 : N.node,
    (j = (C = (M = t.internals) == null ? void 0 : M.userNode) == null ? void 0 : C.data) == null ? void 0 : j._node,
    (bt = (H = (O = t.internals) == null ? void 0 : O.userNode) == null ? void 0 : H.data) == null ? void 0 : bt.rawNode,
    (k = (G = (ut = t.internals) == null ? void 0 : ut.userNode) == null ? void 0 : G.data) == null ? void 0 : k.liteGraphNode,
    (ht = (yt = (X = t.internals) == null ? void 0 : X.userNode) == null ? void 0 : yt.data) == null ? void 0 : ht.litegraphNode,
    (ie = (Kt = (ot = t.internals) == null ? void 0 : ot.userNode) == null ? void 0 : Kt.data) == null ? void 0 : ie.comfyNode,
    (it = t.data) == null ? void 0 : it.node,
    (U = t.data) == null ? void 0 : U._node,
    (q = t.data) == null ? void 0 : q.rawNode,
    (p = t.data) == null ? void 0 : p.liteGraphNode,
    (A = t.data) == null ? void 0 : A.litegraphNode,
    (R = t.data) == null ? void 0 : R.comfyNode,
    (F = t.data) == null ? void 0 : F.value,
    (L = t.data) == null ? void 0 : L.ref,
    (Y = t.data) == null ? void 0 : Y.item,
    (et = t.data) == null ? void 0 : et.target,
    (wt = (lt = t.data) == null ? void 0 : lt.node) == null ? void 0 : wt.node,
    (St = (vt = t.data) == null ? void 0 : vt.node) == null ? void 0 : St._node,
    (si = (Pt = t.data) == null ? void 0 : Pt.node) == null ? void 0 : si.rawNode,
    (h = (a = t.data) == null ? void 0 : a.node) == null ? void 0 : h.liteGraphNode,
    (v = (m = t.data) == null ? void 0 : m.node) == null ? void 0 : v.litegraphNode,
    (S = (b = t.data) == null ? void 0 : b.node) == null ? void 0 : S.comfyNode,
    (I = (P = (T = t.data) == null ? void 0 : T.node) == null ? void 0 : P.data) == null ? void 0 : I.node,
    (E = (B = (x = t.data) == null ? void 0 : x.node) == null ? void 0 : B.data) == null ? void 0 : E._node,
    (W = ($ = (V = t.data) == null ? void 0 : V.node) == null ? void 0 : $.data) == null ? void 0 : W.rawNode,
    (ft = (tt = (Z = t.data) == null ? void 0 : Z.node) == null ? void 0 : tt.data) == null ? void 0 : ft.liteGraphNode,
    (jt = (Ot = (mt = t.data) == null ? void 0 : mt.node) == null ? void 0 : Ot.data) == null ? void 0 : jt.litegraphNode,
    (At = (Ge = (ge = t.data) == null ? void 0 : ge.node) == null ? void 0 : Ge.data) == null ? void 0 : At.comfyNode
  ].filter(Boolean);
}
function lf(t, e) {
  var r, o, l, c, u, f, d, y, g, w, _, N, M, C, j, O;
  cf(t, e);
  const n = Hs(t.bounding, e) || Hs(t.bounds, e);
  let i = Bt(t.pos, e.x, e.y);
  i = Bt(t.position, e.x, e.y) || i, i = Bt(t.positionAbsolute, e.x, e.y) || i, i = Bt(t.computedPosition, e.x, e.y) || i, i = Bt((r = t.internals) == null ? void 0 : r.positionAbsolute, e.x, e.y) || i, i = Bt(t._pos, e.x, e.y) || i, i = Bt((o = t.layout) == null ? void 0 : o.position, e.x, e.y) || i, i = Bt((l = t.state) == null ? void 0 : l.position, e.x, e.y) || i, i = Bt((c = t.data) == null ? void 0 : c.position, e.x, e.y) || i, i = Bt((f = (u = t.data) == null ? void 0 : u.node) == null ? void 0 : f.pos, e.x, e.y) || i, i = Bt((y = (d = t.data) == null ? void 0 : d.node) == null ? void 0 : y.position, e.x, e.y) || i;
  let s = Dt(t.size, e.width, e.height);
  s = Dt(t.dimensions, e.width, e.height) || s, s = Dt(t.measured, e.width, e.height) || s, s = Dt(t.computedSize, e.width, e.height) || s, s = Dt((g = t.internals) == null ? void 0 : g.dimensions, e.width, e.height) || s, s = Dt(t._size, e.width, e.height) || s, s = Dt((w = t.layout) == null ? void 0 : w.size, e.width, e.height) || s, s = Dt((_ = t.state) == null ? void 0 : _.size, e.width, e.height) || s, s = Dt((N = t.data) == null ? void 0 : N.size, e.width, e.height) || s, s = Dt((C = (M = t.data) == null ? void 0 : M.node) == null ? void 0 : C.size, e.width, e.height) || s, s = Dt((O = (j = t.data) == null ? void 0 : j.node) == null ? void 0 : O.dimensions, e.width, e.height) || s, uf(t, e), ff(t, e), !n && !i && (t.x = e.x, t.y = e.y, t.position = { x: e.x, y: e.y }), !n && !s && (t.width = e.width, t.height = e.height, t.dimensions = { width: e.width, height: e.height }), Oe(t, "setPosition", af(t, e)), Oe(t, "setPos", e.x, e.y), Oe(t, "setSize", df(t, e)), Oe(t, "onResize", [e.width, e.height]), Oe(t, "setDirty"), Oe(t, "setDirtyCanvas", !0, !0);
}
function cf(t, e) {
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
function uf(t, e) {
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
function ff(t, e) {
  ve(t, "dimensions", e), ve(t, "measured", e), ve(t, "computedSize", e), ve(t == null ? void 0 : t.internals, "dimensions", e), ve(t == null ? void 0 : t.layout, "size", e), ve(t == null ? void 0 : t.state, "size", e), ve(t == null ? void 0 : t.data, "size", e);
}
function ve(t, e, n) {
  if (!(!t || !t[e] || typeof t[e] != "object" || Et(t[e]))) {
    if ("width" in t[e] || "height" in t[e]) {
      t[e] = { ...t[e], width: n.width, height: n.height };
      return;
    }
    ("w" in t[e] || "h" in t[e]) && (t[e] = { ...t[e], w: n.width, h: n.height });
  }
}
function af(t, e) {
  return t != null && t.position && !Et(t.position) ? { x: e.x, y: e.y } : [e.x, e.y];
}
function df(t, e) {
  return t != null && t.dimensions && !Et(t.dimensions) ? { width: e.width, height: e.height } : [e.width, e.height];
}
function Oe(t, e, ...n) {
  const i = t == null ? void 0 : t[e];
  if (typeof i == "function")
    try {
      i.apply(t, n);
    } catch (s) {
      console.warn(`[SmartAlign] ${e} failed`, s);
    }
}
function hf(t, e) {
  var s, r, o, l, c, u, f, d, y, g, w;
  const n = t == null ? void 0 : t.canvas, i = e.graph;
  pf(n), (s = i == null ? void 0 : i.setDirtyCanvas) == null || s.call(i, !0, !0), (r = i == null ? void 0 : i.change) == null || r.call(i), (o = i == null ? void 0 : i.setDirty) == null || o.call(i), (l = i == null ? void 0 : i.afterChange) == null || l.call(i), (c = n == null ? void 0 : n.setDirty) == null || c.call(n, !0, !0), (u = n == null ? void 0 : n.setDirtyCanvas) == null || u.call(n, !0, !0), (f = n == null ? void 0 : n.setDirtyCanvas) == null || f.call(n, !0), (d = n == null ? void 0 : n.draw) == null || d.call(n, !0, !0), (y = n == null ? void 0 : n.draw) == null || y.call(n, !0), (w = (g = t == null ? void 0 : t.graph) == null ? void 0 : g.setDirtyCanvas) == null || w.call(g, !0, !0);
}
function pf(t) {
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
function gf(t, e, n) {
  var s, r;
  const i = ((s = t == null ? void 0 : t.extensionManager) == null ? void 0 : s.toast) ?? ((r = t == null ? void 0 : t.ui) == null ? void 0 : r.toast);
  if (i != null && i.add) {
    i.add({ severity: n, summary: "Smart Align", detail: e, life: 2500 });
    return;
  }
  console[n === "error" ? "error" : n === "warning" ? "warn" : "log"](`[SmartAlign] ${e}`);
}
function Gs(t, e) {
  return t.find((n) => n.locatorId === e);
}
class ks {
  constructor(e) {
    _n(this, "mode", "canvas");
    this.app = e;
  }
  isAvailable() {
    var e, n, i;
    return !!(((n = (e = this.app) == null ? void 0 : e.canvas) == null ? void 0 : n.graph) ?? ((i = this.app) == null ? void 0 : i.graph));
  }
  getActiveGraphContext() {
    return Ju(this.app);
  }
  getSelectedItems(e) {
    return Qu(this.app, e).map((n) => yi(n, e)).filter((n) => !!n).filter((n) => !n.locked);
  }
  applyTransforms(e, n) {
    this.applyTransformsToItems(e, this.getSelectedItems(e), n);
  }
  applyTransformsToItems(e, n, i) {
    let s = 0;
    const r = [], o = this.selectedGroupChildLocatorIds(e, n);
    for (const l of i) {
      const c = Gs(n, l.locatorId);
      if (!c) {
        r.push({ locatorId: l.locatorId, reason: "item-not-found", transform: l });
        continue;
      }
      if (c.type !== "group" && o.has(c.locatorId)) {
        s += 1;
        continue;
      }
      const u = Oi(c.ref);
      mi(c.ref, l), this.applyVueFlowTransform(c, l);
      const f = c.type === "group" ? this.moveGroupChildren(e, c, l) : 0, d = Oi(c.ref), y = rf(c.ref, l) || this.vueFlowStateMatches(c, l);
      y && (s += 1), r.push({
        locatorId: c.locatorId,
        id: c.id,
        before: u,
        transform: l,
        after: d,
        matched: y,
        movedGroupChildren: f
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
    const i = n.graph, r = [
      ...Array.isArray((i == null ? void 0 : i._nodes) ?? (i == null ? void 0 : i.nodes)) ? (i == null ? void 0 : i._nodes) ?? (i == null ? void 0 : i.nodes) : [],
      ...Array.isArray((i == null ? void 0 : i._groups) ?? (i == null ? void 0 : i.groups)) ? (i == null ? void 0 : i._groups) ?? (i == null ? void 0 : i.groups) : []
    ].map((o) => yi(o, n)).filter((o) => !!o);
    for (const o of e.items) {
      const l = Gs(r, o.locatorId);
      l && (mi(l.ref, o), this.applyVueFlowTransform(l, o));
    }
    this.refresh(n);
  }
  refresh(e) {
    hf(this.app, e);
  }
  showToast(e, n = "info") {
    gf(this.app, e, n);
  }
  getGroupChildren(e, n) {
    const i = [], s = /* @__PURE__ */ new Set();
    for (const r of n)
      if (r.type === "group")
        for (const o of this.groupChildItems(e, r))
          s.has(o.locatorId) || (s.add(o.locatorId), i.push(o));
    return i;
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
    let o = 0;
    for (const l of this.groupChildItems(e, n)) {
      const c = {
        locatorId: l.locatorId,
        x: l.x + s,
        y: l.y + r,
        width: l.width,
        height: l.height
      };
      mi(l.ref, c), this.applyVueFlowTransform(l, c), o += 1;
    }
    return o;
  }
  groupChildItems(e, n) {
    const i = e.graph, s = (i == null ? void 0 : i._nodes) ?? (i == null ? void 0 : i.nodes) ?? [];
    if (!Array.isArray(s))
      return [];
    const r = this.nativeGroupChildren(n.ref, s);
    return (r.length > 0 ? r : s).map((l) => yi(l, e)).filter((l) => !!l).filter((l) => l.type !== "group").filter((l) => r.length > 0 || mf(l, n));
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
          const o = r.call(i, n);
          if (Array.isArray(o))
            return o;
          if (Array.isArray(i._nodes))
            return i._nodes;
        } catch (o) {
          console.warn(`[SmartAlign] ${s} failed`, o);
        }
    }
    return [];
  }
  applyVueFlowTransform(e, n) {
    var o, l, c, u, f, d, y, g, w, _, N, M, C;
    const i = {
      position: { x: n.x, y: n.y },
      dimensions: { width: n.width, height: n.height },
      style: {
        width: n.width,
        height: n.height
      }
    }, s = String(e.id), r = [
      (o = this.app) == null ? void 0 : o.vueFlow,
      (c = (l = this.app) == null ? void 0 : l.canvas) == null ? void 0 : c.vueFlow,
      (f = (u = this.app) == null ? void 0 : u.extensionManager) == null ? void 0 : f.vueFlow,
      (g = (y = (d = this.app) == null ? void 0 : d.extensionManager) == null ? void 0 : y.workspace) == null ? void 0 : g.vueFlow,
      (_ = (w = this.app) == null ? void 0 : w.workflowStore) == null ? void 0 : _.vueFlow,
      (N = this.app) == null ? void 0 : N.nodeStore,
      (C = (M = this.app) == null ? void 0 : M.canvas) == null ? void 0 : C.nodeStore,
      ...this.discoverNodeUpdateTargets()
    ];
    for (const j of r)
      this.safeApplyVueFlowUpdate(j, s, i);
    this.forceRenderedNodePosition(s, n);
  }
  forceRenderedNodePosition(e, n) {
    if (typeof document > "u")
      return;
    const i = yf(e), s = [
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
          } catch (o) {
            console.warn(`[SmartAlign] ${s} failed`, o);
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
    var r, o, l, c, u;
    const s = ((r = e == null ? void 0 : e.nodes) == null ? void 0 : r.value) ?? (e == null ? void 0 : e.nodes);
    if (Array.isArray(s)) {
      const f = s.findIndex((y) => String(y == null ? void 0 : y.id) === n), d = f >= 0 ? s[f] : null;
      d && s.splice(f, 1, this.patchedVueFlowNode(d, i));
    }
    for (const f of [
      ((o = e == null ? void 0 : e.nodeLookup) == null ? void 0 : o.value) ?? (e == null ? void 0 : e.nodeLookup),
      ((l = e == null ? void 0 : e.nodeInternals) == null ? void 0 : l.value) ?? (e == null ? void 0 : e.nodeInternals),
      ((c = e == null ? void 0 : e.nodeMap) == null ? void 0 : c.value) ?? (e == null ? void 0 : e.nodeMap),
      ((u = e == null ? void 0 : e.nodesById) == null ? void 0 : u.value) ?? (e == null ? void 0 : e.nodesById)
    ])
      this.patchNodeMap(f, n, i);
  }
  findNodeInUpdateTarget(e, n) {
    var s, r, o, l, c;
    const i = ((s = e == null ? void 0 : e.nodes) == null ? void 0 : s.value) ?? (e == null ? void 0 : e.nodes);
    if (Array.isArray(i)) {
      const u = i.find((f) => String(f == null ? void 0 : f.id) === n);
      if (u)
        return u;
    }
    for (const u of [
      ((r = e == null ? void 0 : e.nodeLookup) == null ? void 0 : r.value) ?? (e == null ? void 0 : e.nodeLookup),
      ((o = e == null ? void 0 : e.nodeInternals) == null ? void 0 : o.value) ?? (e == null ? void 0 : e.nodeInternals),
      ((l = e == null ? void 0 : e.nodeMap) == null ? void 0 : l.value) ?? (e == null ? void 0 : e.nodeMap),
      ((c = e == null ? void 0 : e.nodesById) == null ? void 0 : c.value) ?? (e == null ? void 0 : e.nodesById)
    ]) {
      const f = this.findNodeInMap(u, n);
      if (f)
        return f;
    }
    return null;
  }
  findNodeInMap(e, n) {
    return e ? e instanceof Map ? e.get(n) ?? null : typeof e == "object" ? e[n] ?? null : null : null;
  }
  nodePayloadMatches(e, n) {
    var r;
    const i = (r = e == null ? void 0 : e.internals) == null ? void 0 : r.userNode;
    return [e, i].filter(Boolean).some((o) => {
      const l = o.position ?? o.positionAbsolute ?? o.computedPosition, c = o.dimensions ?? o.measured;
      return Math.abs(Number(l == null ? void 0 : l.x) - n.x) < 0.5 && Math.abs(Number(l == null ? void 0 : l.y) - n.y) < 0.5 && (c === void 0 || Math.abs(Number(c == null ? void 0 : c.width) - n.width) < 0.5 && Math.abs(Number(c == null ? void 0 : c.height) - n.height) < 0.5);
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
    var r, o, l, c;
    const e = [
      this.app,
      (r = this.app) == null ? void 0 : r.canvas,
      (o = this.app) == null ? void 0 : o.extensionManager,
      (c = (l = this.app) == null ? void 0 : l.extensionManager) == null ? void 0 : c.workspace,
      ...this.vueRuntimeRoots()
    ], n = [], i = /* @__PURE__ */ new Set(), s = (u, f) => {
      if (!(!u || typeof u != "object" || i.has(u) || f > 2)) {
        i.add(u), this.looksLikeNodeUpdateTarget(u) && n.push(u);
        for (const d of Object.keys(u).slice(0, 80))
          try {
            s(u[d], f + 1);
          } catch {
          }
      }
    };
    for (const u of e)
      s(u, 0);
    return n;
  }
  vueRuntimeRoots() {
    var i, s, r, o, l, c, u, f;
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
        const w = (o = (r = (s = y.config) == null ? void 0 : s.globalProperties) == null ? void 0 : r.$pinia) == null ? void 0 : o._s;
        w instanceof Map && e.push(...Array.from(w.values()));
      }
      let g = d.__vueParentComponent;
      for (let w = 0; g && w < 5; w += 1) {
        e.push(g, g.proxy, g.exposed, g.setupState, g.props, g.appContext);
        const _ = (f = (u = (c = (l = g.appContext) == null ? void 0 : l.config) == null ? void 0 : c.globalProperties) == null ? void 0 : u.$pinia) == null ? void 0 : f._s;
        _ instanceof Map && e.push(...Array.from(_.values())), g = g.parent;
      }
    }
    return e;
  }
  looksLikeNodeUpdateTarget(e) {
    var s, r, o;
    if (!e || typeof e != "object")
      return !1;
    if (typeof e.updateNode == "function" || typeof e.setNode == "function" || typeof e.patchNode == "function")
      return !0;
    const n = ((s = e.nodes) == null ? void 0 : s.value) ?? e.nodes;
    return Array.isArray(n) && n.some((l) => (l == null ? void 0 : l.id) !== void 0 && (l == null ? void 0 : l.position)) ? !0 : [((r = e.nodeLookup) == null ? void 0 : r.value) ?? e.nodeLookup, ((o = e.nodeInternals) == null ? void 0 : o.value) ?? e.nodeInternals].some((l) => l instanceof Map ? Array.from(l.values()).some((c) => {
      var u, f;
      return (c == null ? void 0 : c.id) !== void 0 || ((f = (u = c == null ? void 0 : c.internals) == null ? void 0 : u.userNode) == null ? void 0 : f.id) !== void 0;
    }) : !1);
  }
}
function yf(t) {
  return typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(t) : t.replace(/["\\]/g, "\\$&");
}
function mf(t, e) {
  return t.left >= e.left - 2 && t.right <= e.right + 2 && t.top >= e.top - 2 && t.bottom <= e.bottom + 2;
}
class bf {
  constructor(e) {
    _n(this, "mode", "vue");
    this.app = e;
  }
  isAvailable() {
    var e, n, i, s, r, o;
    return !!((n = (e = this.app) == null ? void 0 : e.canvas) != null && n.vueFlow || (i = this.app) != null && i.vueFlow || (s = this.app) != null && s.nodeStore || (o = (r = this.app) == null ? void 0 : r.canvas) != null && o.nodeStore || window.__comfy__);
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
    var r, o, l;
    let s = 0;
    for (const c of i) {
      const u = n.find((_) => _.locatorId === c.locatorId);
      if (!u) continue;
      const f = u.type === "group" ? this.groupChildEntries(e, u) : [], d = c.x - u.x, y = c.y - u.y, g = u.ref;
      let w = !1;
      this.updateVueFlowNode(g, c) && (w = !0), this.setNodeProps(g, c) && (w = !0), (r = g.data) != null && r.node && typeof g.data.node == "object" && (this.applyToLiteNode(g.data.node, c), w = !0), (o = g.internals) != null && o.userNode && typeof g.internals.userNode == "object" && (this.setNodeProps(g.internals.userNode, c), w = !0), this.forceDomPosition(String(g.id), c);
      for (const _ of f.filter((N) => !N.parentLinked)) {
        const N = {
          locatorId: _.item.locatorId,
          x: _.item.x + d,
          y: _.item.y + y,
          width: _.item.width,
          height: _.item.height
        };
        this.updateVueFlowNode(_.item.ref, N), this.setNodeProps(_.item.ref, N);
        const M = _.item.ref;
        (l = M.data) != null && l.node && this.applyToLiteNode(M.data.node, N), this.forceDomPosition(String(M.id), N);
      }
      w && s++;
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
    const n = this.getActiveGraphContext(), i = this.getAllV2Nodes().map((r) => this.normalizeVueFlowNode(r, n)).filter((r) => r !== null);
    for (const r of e.items) {
      const o = i.find((c) => c.locatorId === r.locatorId);
      if (!o) continue;
      const l = o.ref;
      this.updateVueFlowNode(l, r), this.setNodeProps(l, r), this.forceDomPosition(String(l.id), r), (s = l.data) != null && s.node && this.applyToLiteNode(l.data.node, r);
    }
    this.refresh(n);
  }
  refresh(e) {
    var n, i, s, r, o, l;
    this.safeCall((i = (n = this.app) == null ? void 0 : n.canvas) == null ? void 0 : i.graph, "setDirtyCanvas", !0, !0), this.safeCall((s = this.app) == null ? void 0 : s.canvas, "setDirty", !0, !0), this.safeCall((r = this.app) == null ? void 0 : r.canvas, "setDirtyCanvas", !0, !0), this.safeCall((o = this.app) == null ? void 0 : o.canvas, "draw", !0, !0), this.safeCall((l = this.app) == null ? void 0 : l.graph, "setDirtyCanvas", !0, !0), this.triggerVueFlowRender();
  }
  showToast(e, n = "info") {
    var r, o, l, c;
    const i = ((o = (r = this.app) == null ? void 0 : r.extensionManager) == null ? void 0 : o.toast) ?? ((c = (l = this.app) == null ? void 0 : l.ui) == null ? void 0 : c.toast);
    if (i != null && i.add) {
      i.add({ severity: n, summary: "Smart Align", detail: e, life: 2500 });
      return;
    }
    console[n === "error" ? "error" : n === "warning" ? "warn" : "log"](`[SmartAlign] ${e}`);
  }
  getGroupChildren(e, n) {
    const i = [], s = /* @__PURE__ */ new Set();
    for (const r of n)
      if (r.type === "group")
        for (const o of this.groupChildEntries(e, r)) {
          const l = o.item;
          s.has(l.locatorId) || (s.add(l.locatorId), i.push(l));
        }
    return i;
  }
  // 返回组内节点，并记录节点是否由 VueFlow 父子关系自动带动。
  groupChildEntries(e, n) {
    var y, g, w, _;
    const i = this.getAllV2Nodes();
    if (i.length === 0) return [];
    const s = String(n.id), r = [], o = /* @__PURE__ */ new Set(), l = (N, M) => {
      const C = this.normalizeVueFlowNode(N, e);
      !C || C.type === "group" || o.has(C.locatorId) || (o.add(C.locatorId), r.push({ item: C, parentLinked: M }));
    };
    for (const N of i)
      String(N.parentId ?? N.parentNode ?? N.parent_node ?? "") === s && l(N, !0);
    const c = n.ref, u = ((y = c == null ? void 0 : c.data) == null ? void 0 : y.node) ?? ((_ = (w = (g = c == null ? void 0 : c.internals) == null ? void 0 : g.userNode) == null ? void 0 : w.data) == null ? void 0 : _.node) ?? c, f = i.map((N) => {
      var M, C;
      return ((M = N == null ? void 0 : N.data) == null ? void 0 : M.node) ?? ((C = N == null ? void 0 : N.internals) == null ? void 0 : C.userNode) ?? N;
    });
    let d = Array.isArray(u == null ? void 0 : u._nodes) ? u._nodes : [];
    if (d.length === 0)
      for (const N of ["computeInsideNodes", "recomputeInsideNodes"]) {
        const M = u == null ? void 0 : u[N];
        if (typeof M == "function") {
          try {
            const C = M.call(u, f);
            d = Array.isArray(C) ? C : Array.isArray(u == null ? void 0 : u._nodes) ? u._nodes : [];
          } catch (C) {
            console.warn(`[SmartAlign] ${N} failed`, C);
          }
          if (d.length > 0) break;
        }
      }
    for (const N of d) {
      const M = String((N == null ? void 0 : N.id) ?? (N == null ? void 0 : N.graph_node_id) ?? ""), C = i.find((j) => {
        var O, H;
        return j === N || ((O = j == null ? void 0 : j.data) == null ? void 0 : O.node) === N || ((H = j == null ? void 0 : j.internals) == null ? void 0 : H.userNode) === N || M !== "" && this.v2NodeMatchesId(j, M);
      });
      C && l(C, !1);
    }
    if (r.length === 0) {
      const N = this.absoluteBounds(c, n);
      for (const M of i) {
        if (String(this.v2NodeId(M) ?? "") === s) continue;
        const C = this.normalizeVueFlowNode(M, e);
        if (!C || C.type === "group") continue;
        const j = this.absoluteBounds(M, C);
        this.boundsInside(j, N) && l(M, !1);
      }
    }
    return r;
  }
  // 读取节点在整个画布上的绝对范围。
  absoluteBounds(e, n) {
    var s;
    const i = this.readPositionObject(e == null ? void 0 : e.positionAbsolute) ?? this.readPositionObject((s = e == null ? void 0 : e.internals) == null ? void 0 : s.positionAbsolute) ?? this.readPositionObject(e == null ? void 0 : e.computedPosition) ?? { x: n.x, y: n.y };
    return {
      left: i.x,
      top: i.y,
      right: i.x + n.width,
      bottom: i.y + n.height
    };
  }
  // 判断一个节点是否完整位于组框范围内。
  boundsInside(e, n) {
    return e.left >= n.left - 2 && e.right <= n.right + 2 && e.top >= n.top - 2 && e.bottom <= n.bottom + 2;
  }
  getAllV2Nodes() {
    const e = this.v2SelectionRoots(), n = [], i = /* @__PURE__ */ new Set();
    for (const s of e) {
      const r = [
        s == null ? void 0 : s.nodes,
        s == null ? void 0 : s.nodeLookup,
        s == null ? void 0 : s.nodeInternals,
        s == null ? void 0 : s.nodeMap,
        s == null ? void 0 : s.nodesById
      ];
      for (const o of r)
        for (const l of this.nodesFromCollection(o))
          i.has(l) || (i.add(l), n.push(l));
    }
    return n;
  }
  getSelectedV2Nodes() {
    var s, r, o, l;
    const e = this.v2SelectionRoots(), n = [];
    for (const c of e)
      n.push(...this.resolveSelectionCollection(c == null ? void 0 : c.selected_nodes, e)), n.push(...this.resolveSelectionCollection(c == null ? void 0 : c.selectedNodes, e)), n.push(...this.resolveSelectionCollection(c == null ? void 0 : c.selectedItems, e)), n.push(...this.resolveSelectionCollection((s = c == null ? void 0 : c.selection) == null ? void 0 : s.nodes, e)), n.push(...this.resolveSelectionCollection((r = c == null ? void 0 : c.selection) == null ? void 0 : r.items, e)), n.push(...this.resolveSelectionCollection((o = c == null ? void 0 : c.selection) == null ? void 0 : o.selectedNodes, e)), n.push(...this.resolveSelectionCollection((l = c == null ? void 0 : c.selection) == null ? void 0 : l.selectedItems, e));
    const i = this.uniqueV2Nodes(n, e);
    if (i.length > 0) return i;
    for (const c of e)
      n.push(...this.selectedNodesFromCollections(c));
    return n.push(...this.selectedNodesFromDom(e)), this.uniqueV2Nodes(n, e);
  }
  v2SelectionRoots() {
    var i, s, r, o, l, c, u, f, d, y;
    const e = [
      (s = (i = this.app) == null ? void 0 : i.canvas) == null ? void 0 : s.vueFlow,
      (r = this.app) == null ? void 0 : r.vueFlow,
      (l = (o = this.app) == null ? void 0 : o.canvas) == null ? void 0 : l.nodeStore,
      (c = this.app) == null ? void 0 : c.nodeStore,
      (u = this.app) == null ? void 0 : u.canvas,
      this.app,
      (f = this.app) == null ? void 0 : f.extensionManager,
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
      return Array.from(i.entries()).map(([r, o]) => this.resolveSelectedEntry(r, o, n)).filter(Boolean);
    if (i instanceof Set)
      return Array.from(i.values()).map((r) => this.resolveSelectedNode(r, n)).filter(Boolean);
    if (typeof i == "object") {
      if (this.looksLikeV2Node(i)) {
        const r = this.resolveSelectedNode(i, n);
        return r ? [r] : [];
      }
      return Object.entries(i).map(([r, o]) => this.resolveSelectedEntry(r, o, n)).filter(Boolean);
    }
    const s = this.resolveSelectedNode(i, n);
    return s ? [s] : [];
  }
  resolveSelectedEntry(e, n, i) {
    return n === !1 || n === null || n === void 0 ? null : n === !0 || n === 1 || n === "true" ? this.findV2NodeById(e, i) : this.resolveSelectedNode(n, i) ?? this.findV2NodeById(e, i);
  }
  resolveSelectedNode(e, n) {
    var r, o;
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
      (o = i.internals) == null ? void 0 : o.userNode,
      i
    ];
    for (const l of s) {
      if (l == null) continue;
      if (typeof l != "object") {
        const u = this.findV2NodeById(l, n);
        if (u) return u;
        continue;
      }
      const c = this.v2NodeId(l);
      if (c !== null)
        return this.findV2NodeById(c, n) ?? l;
      if (this.looksLikeV2Node(l))
        return l;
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
    var s, r, o, l, c, u;
    if (typeof document > "u") return [];
    const n = [
      ".vue-flow__node.selected",
      ".vue-flow__node.vue-flow__node-selected",
      '.vue-flow__node[aria-selected="true"]',
      '.vue-flow__node[data-selected="true"]'
    ], i = [];
    for (const f of Array.from(document.querySelectorAll(n.join(",")))) {
      const d = ((s = f.dataset) == null ? void 0 : s.id) ?? ((r = f.dataset) == null ? void 0 : r.nodeId) ?? f.getAttribute("data-id") ?? f.id, y = d ? this.findV2NodeById(d, e) : null;
      if (y) {
        i.push(y);
        continue;
      }
      const g = f.__vueParentComponent, w = ((o = g == null ? void 0 : g.exposed) == null ? void 0 : o.node) ?? ((l = g == null ? void 0 : g.props) == null ? void 0 : l.node) ?? ((c = g == null ? void 0 : g.setupState) == null ? void 0 : c.node) ?? ((u = g == null ? void 0 : g.proxy) == null ? void 0 : u.node), _ = this.resolveSelectedNode(w, e);
      _ && i.push(_);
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
      for (const o of r)
        for (const l of this.nodesFromCollection(o))
          if (this.v2NodeMatchesId(l, i)) return l;
    }
    return null;
  }
  uniqueV2Nodes(e, n) {
    const i = [], s = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
    for (const o of e) {
      const l = this.resolveSelectedNode(o, n) ?? o;
      if (!l || typeof l != "object") continue;
      const c = this.v2NodeId(l);
      if (c !== null) {
        if (s.has(c)) continue;
        s.add(c);
      } else {
        if (r.has(l)) continue;
        r.add(l);
      }
      i.push(l);
    }
    return i;
  }
  vueRuntimeRoots() {
    var i, s, r, o, l, c, u, f;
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
        const w = (o = (r = (s = y.config) == null ? void 0 : s.globalProperties) == null ? void 0 : r.$pinia) == null ? void 0 : o._s;
        w instanceof Map && e.push(...Array.from(w.values()));
      }
      let g = d.__vueParentComponent;
      for (let w = 0; g && w < 5; w += 1) {
        e.push(g, g.proxy, g.exposed, g.setupState, g.props, g.appContext);
        const _ = (f = (u = (c = (l = g.appContext) == null ? void 0 : l.config) == null ? void 0 : c.globalProperties) == null ? void 0 : u.$pinia) == null ? void 0 : f._s;
        _ instanceof Map && e.push(...Array.from(_.values())), g = g.parent;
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
    var i, s, r, o;
    return this.v2NodeId(e) === n || String(((s = (i = e == null ? void 0 : e.data) == null ? void 0 : i.node) == null ? void 0 : s.id) ?? "") === n || String(((o = (r = e == null ? void 0 : e.internals) == null ? void 0 : r.userNode) == null ? void 0 : o.id) ?? "") === n;
  }
  v2NodeId(e) {
    var i, s, r, o, l;
    const n = (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e.graph_node_id) ?? ((i = e == null ? void 0 : e.data) == null ? void 0 : i.id) ?? ((r = (s = e == null ? void 0 : e.data) == null ? void 0 : s.node) == null ? void 0 : r.id) ?? ((l = (o = e == null ? void 0 : e.internals) == null ? void 0 : o.userNode) == null ? void 0 : l.id);
    return n == null || n === "" ? null : String(n);
  }
  unwrapRef(e) {
    return (e == null ? void 0 : e.value) ?? e;
  }
  cssEscape(e) {
    return typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : e.replace(/["\\]/g, "\\$&");
  }
  normalizeVueFlowNode(e, n) {
    var o, l, c, u;
    if (!e) return null;
    const i = String(e.id ?? e.graph_node_id ?? "");
    if (!i) return null;
    const s = this.readPosition(e), r = this.readSize(e);
    return lo({
      id: i,
      graphId: n.graphId,
      type: this.isGroupLike(e) ? "group" : "node",
      ref: e,
      x: s.x,
      y: s.y,
      width: r.width,
      height: r.height,
      locked: !!(e.locked ?? ((o = e.data) == null ? void 0 : o.locked) ?? ((c = (l = e.data) == null ? void 0 : l.node) == null ? void 0 : c.locked) ?? !1),
      collapsed: !!(e.collapsed ?? ((u = e.data) == null ? void 0 : u.collapsed) ?? !1)
    });
  }
  readPosition(e) {
    var i, s, r, o, l, c;
    const n = this.readPositionObject(e.position) ?? this.readPositionObject(e.computedPosition) ?? this.readPositionObject(e.positionAbsolute) ?? this.readPositionObject((i = e.internals) == null ? void 0 : i.positionAbsolute) ?? this.readPositionObject((s = e.data) == null ? void 0 : s.position) ?? this.readPositionObject((o = (r = e.data) == null ? void 0 : r.node) == null ? void 0 : o.pos) ?? this.readPositionObject((c = (l = e.data) == null ? void 0 : l.node) == null ? void 0 : c.position);
    return n || { x: Number(e.x ?? 0), y: Number(e.y ?? 0) };
  }
  readSize(e) {
    var i, s, r, o, l, c, u;
    const n = this.readSizeObject(e.size) ?? this.readSizeObject(e.dimensions) ?? this.readSizeObject(e.measured) ?? this.readSizeObject(e.computedSize) ?? this.readSizeObject((i = e.internals) == null ? void 0 : i.dimensions) ?? this.readSizeObject((s = e.data) == null ? void 0 : s.size) ?? this.readSizeObject((r = e.data) == null ? void 0 : r.dimensions) ?? this.readSizeObject((l = (o = e.data) == null ? void 0 : o.node) == null ? void 0 : l.size) ?? this.readSizeObject((u = (c = e.data) == null ? void 0 : c.node) == null ? void 0 : u.dimensions) ?? this.readDomSize(e);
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
        const o = r.getBoundingClientRect(), l = r.offsetWidth || parseFloat(r.style.width) || o.width, c = r.offsetHeight || parseFloat(r.style.height) || o.height;
        if (Number.isFinite(l) && Number.isFinite(c) && l > 0 && c > 0)
          return { width: l, height: c };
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
    var c, u, f, d, y, g, w;
    const i = ((u = (c = this.app) == null ? void 0 : c.canvas) == null ? void 0 : u.vueFlow) ?? ((f = this.app) == null ? void 0 : f.vueFlow), s = ((y = (d = this.app) == null ? void 0 : d.canvas) == null ? void 0 : y.nodeStore) ?? ((g = this.app) == null ? void 0 : g.nodeStore), r = String(e.id);
    let o = !1;
    const l = {
      position: { x: n.x, y: n.y },
      dimensions: { width: n.width, height: n.height }
    };
    for (const _ of [i, s].filter(Boolean)) {
      for (const C of ["updateNode", "setNode", "patchNode"]) {
        const j = _[C];
        if (typeof j == "function")
          try {
            j.call(_, r, C === "patchNode" ? { position: l.position } : l), o = !0;
          } catch {
          }
      }
      const N = this.unwrapArray(_.nodes), M = N.findIndex((C) => String(C.id) === r);
      if (M >= 0)
        try {
          N[M] = { ...N[M], ...l }, o = !0;
        } catch {
        }
    }
    try {
      const _ = document.querySelector(`[data-id="${CSS.escape(r)}"]`);
      if (_) {
        const N = _.__vueParentComponent;
        if ((w = N == null ? void 0 : N.exposed) != null && w.node) {
          const M = N.exposed.node;
          M.position && (M.position.x = n.x, M.position.y = n.y, o = !0);
        }
      }
    } catch {
    }
    return o;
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
    var n, i, s, r, o;
    const e = ((i = (n = this.app) == null ? void 0 : n.canvas) == null ? void 0 : i.vueFlow) ?? ((s = this.app) == null ? void 0 : s.vueFlow);
    if (e) {
      if (typeof e.emit == "function")
        try {
          e.emit("viewport-changed", {});
        } catch {
        }
      try {
        const l = ((r = e.nodes) == null ? void 0 : r.value) ?? e.nodes;
        if (Array.isArray(l)) {
          const c = [...l];
          Array.isArray((o = e.nodes) == null ? void 0 : o.value) ? e.nodes.value = c : e.nodes = c;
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
class Qi {
  constructor() {
    _n(this, "mode", "unknown");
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
  getGroupChildren() {
    return [];
  }
}
function wf(t) {
  var e, n, i, s, r, o, l, c;
  return t ? (e = t.canvas) != null && e.vueFlow || t.vueFlow || t.nodeStore || (n = t.canvas) != null && n.nodeStore || window.__comfy__ ? "v2" : (s = (i = t.canvas) == null ? void 0 : i.graph) != null && s._nodes || (o = (r = t.canvas) == null ? void 0 : r.graph) != null && o.nodes || (l = t.graph) != null && l._nodes || (c = t.graph) != null && c.nodes || window.LiteGraph ? "v1" : "unknown" : "unknown";
}
function ts(t) {
  switch (wf(t)) {
    case "v1":
      return console.log("[SmartAlign] 检测到 ComfyUI 1.0 (LiteGraph) 画布"), new ks(t);
    case "v2":
      return console.log("[SmartAlign] 检测到 ComfyUI 2.0 (VueFlow) 画布"), new bf(t);
    case "unknown":
    default:
      return console.warn("[SmartAlign] 无法检测画布版本，尝试 GraphAdapter"), t ? new ks(t) : new Qi();
  }
}
let Me = null, He = null;
function _f(t) {
  return He = t, Me = ts(t), Me;
}
function ni() {
  return Me || (console.warn("[SmartAlign] adapter has not been initialized"), Me = He ? ts(He) : new Qi()), Me;
}
function wn(t = He) {
  return He = t, Me = t ? ts(t) : new Qi(), Me;
}
function ji() {
  return He;
}
function _o(t, e, n) {
  const i = e.length > 0 && e.every((r) => r.type === "group"), s = t === "distribute-vertical";
  return i ? s ? n.groupVerticalSpacing : n.groupHorizontalSpacing : s ? n.nodeVerticalSpacing : n.nodeHorizontalSpacing;
}
const ne = /* @__PURE__ */ au("smart-align-panel", {
  state: () => ({
    isAlignPanelOpen: !1,
    holdMode: !1,
    holdOpenSuppressed: !1,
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
    suppressHoldOpenUntilKeyup() {
      this.holdOpenSuppressed = !0;
    },
    clearHoldOpenSuppression() {
      this.holdOpenSuppressed = !1;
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
}), Sf = { class: "sa-spacing-control sa-spacing-horizontal" }, xf = { class: "sa-spacing-control sa-spacing-vertical" }, vf = /* @__PURE__ */ Yn({
  __name: "AlignFloatingPanel",
  setup(t) {
    const e = ne(), n = hn({
      get: () => e.nodeHorizontalSpacing,
      set: (l) => e.setNodeHorizontalSpacing(l)
    }), i = hn({
      get: () => e.nodeVerticalSpacing,
      set: (l) => e.setNodeVerticalSpacing(l)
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
    function r(l) {
      const c = wn(), u = c.getActiveGraphContext(), f = c.getSelectedItems(u), d = uo(c, u, f).items;
      new fo(ni()).execute(l, {
        reverse: e.isAltPressed,
        spacing: _o(l, d, e)
      }), e.holdMode && (e.suppressHoldOpenUntilKeyup(), e.closeAll());
    }
    function o(l) {
      e.setHoveredAction(l);
    }
    return (l, c) => (ct(), at("section", {
      class: Be(["sa-align-panel", { "is-alt": be(e).isAltPressed }]),
      style: kn({ left: `${be(e).position.x}px`, top: `${be(e).position.y}px` })
    }, [
      (ct(), at($t, null, Er(s, (u) => Ht(Pu, {
        key: u.action,
        class: Be(`sa-area-${u.area}`),
        action: u.action,
        title: u.title,
        icon: u.icon,
        active: be(e).hoveredAction === u.action,
        onTrigger: r,
        onHover: o
      }, null, 8, ["class", "action", "title", "icon", "active"])), 64)),
      D("label", Sf, [
        c[2] || (c[2] = D("span", null, "横向间距", -1)),
        cs(D("input", {
          "onUpdate:modelValue": c[0] || (c[0] = (u) => n.value = u),
          type: "number",
          min: "0",
          max: "999",
          step: "1"
        }, null, 512), [
          [
            Ls,
            n.value,
            void 0,
            { number: !0 }
          ]
        ])
      ]),
      D("label", xf, [
        c[3] || (c[3] = D("span", null, "纵向间距", -1)),
        cs(D("input", {
          "onUpdate:modelValue": c[1] || (c[1] = (u) => i.value = u),
          type: "number",
          min: "0",
          max: "999",
          step: "1"
        }, null, 512), [
          [
            Ls,
            i.value,
            void 0,
            { number: !0 }
          ]
        ])
      ])
    ], 6));
  }
}), Af = {
  key: 0,
  class: "sa-cyberpunk-overlay"
}, Nf = ["x", "y", "width", "height"], Cf = /* @__PURE__ */ Yn({
  __name: "CyberpunkGlowOverlay",
  setup(t) {
    const e = ne(), n = /* @__PURE__ */ In([]), i = hn(() => O(e.cyberpunkLinkGlowColor, "#00e5ff")), s = /* @__PURE__ */ In(/* @__PURE__ */ new Set()), r = /* @__PURE__ */ In(!1), o = [
      '[role="dialog"]',
      '[aria-modal="true"]',
      ".p-dialog",
      ".p-dialog-mask",
      ".modal",
      ".comfy-modal",
      ".settings-container",
      ".settings-dialog"
    ];
    let l = 0, c = 0, u = null, f = null;
    const d = /* @__PURE__ */ new Map();
    function y(p) {
      var R, F;
      const A = ((R = p == null ? void 0 : p.canvas) == null ? void 0 : R.canvas) ?? (p == null ? void 0 : p.canvasEl) ?? document.querySelector("canvas");
      return ((F = A == null ? void 0 : A.getBoundingClientRect) == null ? void 0 : F.call(A)) ?? null;
    }
    function g(p) {
      const A = p.getBoundingClientRect(), R = window.getComputedStyle(p);
      return A.width > 0 && A.height > 0 && R.display !== "none" && R.visibility !== "hidden";
    }
    function w() {
      return o.some(
        (p) => Array.from(document.querySelectorAll(p)).some(
          (A) => !A.closest("#smart-align-root") && g(A)
        )
      );
    }
    function _(p, A, R) {
      var vt, St, Pt;
      const F = y(p), L = (vt = p == null ? void 0 : p.canvas) == null ? void 0 : vt.ds, Y = Number((L == null ? void 0 : L.scale) ?? ((St = p == null ? void 0 : p.canvas) == null ? void 0 : St.scale) ?? 1), et = (L == null ? void 0 : L.offset) ?? ((Pt = p == null ? void 0 : p.canvas) == null ? void 0 : Pt.offset) ?? [0, 0], lt = (F == null ? void 0 : F.left) ?? 0, wt = (F == null ? void 0 : F.top) ?? 0;
      return [lt + (A + Number((et == null ? void 0 : et[0]) ?? 0)) * Y, wt + (R + Number((et == null ? void 0 : et[1]) ?? 0)) * Y];
    }
    function N(p, A) {
      var et, lt;
      const [R, F] = _(p, A.x, A.y), L = (et = p == null ? void 0 : p.canvas) == null ? void 0 : et.ds, Y = Number((L == null ? void 0 : L.scale) ?? ((lt = p == null ? void 0 : p.canvas) == null ? void 0 : lt.scale) ?? 1);
      return {
        id: A.locatorId,
        x: R,
        y: F,
        width: A.width * Y,
        height: A.height * Y
      };
    }
    function M(p) {
      const A = (p == null ? void 0 : p._nodes) ?? (p == null ? void 0 : p.nodes) ?? [];
      return Array.isArray(A) ? A.filter(Boolean) : [];
    }
    function C(p) {
      const A = p == null ? void 0 : p.links, R = [];
      Array.isArray(A) ? R.push(...A.filter((L) => L && typeof L == "object")) : A instanceof Map ? R.push(...Array.from(A.values()).filter((L) => L && typeof L == "object")) : A && typeof A == "object" && R.push(...Object.values(A).filter((L) => L && typeof L == "object"));
      const F = new Set(R.map((L) => X(L)));
      for (const L of j(p))
        F.has(X(L)) || (R.push(L), F.add(X(L)));
      return R;
    }
    function j(p) {
      const A = /* @__PURE__ */ new Map();
      for (const F of M(p))
        (Array.isArray(F == null ? void 0 : F.inputs) ? F.inputs : []).forEach((Y, et) => {
          (Y == null ? void 0 : Y.link) !== void 0 && (Y == null ? void 0 : Y.link) !== null && A.set(String(Y.link), { nodeId: F == null ? void 0 : F.id, slot: et });
        });
      const R = [];
      for (const F of M(p))
        (Array.isArray(F == null ? void 0 : F.outputs) ? F.outputs : []).forEach((Y, et) => {
          const lt = Array.isArray(Y == null ? void 0 : Y.links) ? Y.links : [];
          for (const wt of lt) {
            const vt = A.get(String(wt));
            vt && R.push({
              id: wt,
              origin_id: F == null ? void 0 : F.id,
              origin_slot: et,
              target_id: vt.nodeId,
              target_slot: vt.slot
            });
          }
        });
      return R;
    }
    function O(p, A) {
      var R, F;
      if (typeof p == "string") {
        const L = H(p);
        return L || (bt(p) ? p : A);
      }
      if (p && typeof p == "object") {
        const L = p;
        return O(L.value ?? L.color ?? ((R = L.target) == null ? void 0 : R.value) ?? ((F = L.detail) == null ? void 0 : F.value), A);
      }
      return A;
    }
    function H(p) {
      const A = p.trim();
      return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(A) ? A : /^([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(A) ? `#${A}` : null;
    }
    function bt(p) {
      var A;
      return !p || p === "[object Object]" ? !1 : typeof CSS < "u" && ((A = CSS.supports) != null && A.call(CSS, "color", p)) ? !0 : /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(p);
    }
    function ut(p) {
      return new Set(p.filter((A) => A.type !== "group").map((A) => A.id));
    }
    function G(p) {
      return Array.isArray(p) ? p[1] : (p == null ? void 0 : p.origin_id) ?? (p == null ? void 0 : p.originId) ?? (p == null ? void 0 : p.from_id) ?? (p == null ? void 0 : p.fromId) ?? (p == null ? void 0 : p.source_id) ?? (p == null ? void 0 : p.sourceId);
    }
    function k(p) {
      return Array.isArray(p) ? p[3] : (p == null ? void 0 : p.target_id) ?? (p == null ? void 0 : p.targetId) ?? (p == null ? void 0 : p.to_id) ?? (p == null ? void 0 : p.toId) ?? (p == null ? void 0 : p.destination_id) ?? (p == null ? void 0 : p.destinationId);
    }
    function X(p) {
      return String(Array.isArray(p) ? p[0] : (p == null ? void 0 : p.id) ?? `${G(p)}-${k(p)}`);
    }
    function yt(p, A = s.value) {
      return A.has(String(G(p))) || A.has(String(k(p)));
    }
    function ht(p = /* @__PURE__ */ new Set()) {
      for (const [A, R] of d.entries())
        p.has(A) || (R.color === void 0 ? (delete R.link.color, delete R.link._color) : (R.link.color = R.color, R.link._color = R.color), d.delete(A));
    }
    function ot(p, A, R) {
      var L, Y, et, lt, wt, vt;
      const F = new Set(A.map(X));
      ht(F);
      for (const St of A) {
        const Pt = X(St);
        d.has(Pt) || d.set(Pt, { link: St, color: St == null ? void 0 : St.color }), St.color = R, St._color = R, St.strokeStyle = R, St.fgcolor = R;
      }
      (Y = (L = p == null ? void 0 : p.canvas) == null ? void 0 : L.setDirty) == null || Y.call(L, !0, !0), (lt = (et = p == null ? void 0 : p.canvas) == null ? void 0 : et.setDirtyCanvas) == null || lt.call(et, !0, !0), (vt = (wt = p == null ? void 0 : p.graph) == null ? void 0 : wt.setDirtyCanvas) == null || vt.call(wt, !0, !0);
    }
    function Kt(p) {
      return p.find((A) => A ? Array.isArray(A) ? A.length >= 5 : typeof A == "object" && ("id" in A || "origin_id" in A || "originId" in A || "target_id" in A || "targetId" in A || "from_id" in A || "to_id" in A) : !1) ?? null;
    }
    function ie(p, A) {
      p.shadowColor = A, p.shadowBlur = 16, p.shadowOffsetX = 0, p.shadowOffsetY = 0;
    }
    function it() {
      const p = ji(), A = p == null ? void 0 : p.canvas;
      !A || u === A || typeof A.renderLink != "function" || (u && f && (u.renderLink = f), u = A, f = A.renderLink, A.renderLink = function(F, ...L) {
        const Y = Kt(L);
        if (!e.cyberpunkLinkGlow || !Y || !yt(Y))
          return f == null ? void 0 : f.apply(this, [F, ...L]);
        const et = i.value, lt = L.length >= 6 ? 5 : -1, wt = lt >= 0 ? L[lt] : void 0;
        lt >= 0 && (L[lt] = et), F.save(), ie(F, et);
        try {
          return f == null ? void 0 : f.apply(this, [F, ...L]);
        } finally {
          F.restore(), lt >= 0 && (L[lt] = wt);
        }
      });
    }
    function U() {
      it(), c = window.requestAnimationFrame(U);
    }
    function q() {
      try {
        if (r.value = w(), r.value) {
          s.value = /* @__PURE__ */ new Set(), ht(), n.value = [], l = window.requestAnimationFrame(q);
          return;
        }
        const p = ji(), A = ni(), R = A.getActiveGraphContext(), F = A.getSelectedItems(R), L = ut(F);
        if (s.value = L, n.value = e.cyberpunkNodeGlow ? F.map((Y) => N(p, Y)) : [], e.cyberpunkLinkGlow && R.graph) {
          const Y = C(R.graph).filter((et) => yt(et, L));
          ot(p, Y, i.value);
        } else
          ht();
      } catch {
        s.value = /* @__PURE__ */ new Set(), ht(), n.value = [];
      }
      l = window.requestAnimationFrame(q);
    }
    return Wi(() => {
      c = window.requestAnimationFrame(U), l = window.requestAnimationFrame(q);
    }), Jn(() => {
      window.cancelAnimationFrame(c), window.cancelAnimationFrame(l), u && f && (u.renderLink = f), ht();
    }), (p, A) => be(e).cyberpunkNodeGlow && !r.value ? (ct(), at("svg", Af, [
      A[0] || (A[0] = D("defs", null, [
        D("filter", {
          id: "sa-cyberpunk-node-glow",
          x: "-80%",
          y: "-80%",
          width: "260%",
          height: "260%"
        }, [
          D("feDropShadow", {
            dx: "0",
            dy: "0",
            stdDeviation: "4",
            "flood-color": "#00e5ff",
            "flood-opacity": "0.95"
          }),
          D("feDropShadow", {
            dx: "0",
            dy: "0",
            stdDeviation: "10",
            "flood-color": "#ff2bd6",
            "flood-opacity": "0.75"
          }),
          D("feDropShadow", {
            dx: "0",
            dy: "0",
            stdDeviation: "18",
            "flood-color": "#ffe600",
            "flood-opacity": "0.45"
          })
        ])
      ], -1)),
      (ct(!0), at($t, null, Er(n.value, (R) => (ct(), at("rect", {
        key: R.id,
        class: "sa-cyberpunk-node",
        x: R.x,
        y: R.y,
        width: R.width,
        height: R.height,
        rx: "12",
        ry: "12"
      }, null, 8, Nf))), 128))
    ])) : Xi("", !0);
  }
}), Us = 386, Ks = 356, Ws = 14, Ke = 8, If = /* @__PURE__ */ Yn({
  __name: "App",
  setup(t) {
    const e = ne();
    function n(d) {
      var g, w;
      const y = ((g = d == null ? void 0 : d.canvas) == null ? void 0 : g.canvas) ?? (d == null ? void 0 : d.canvasEl) ?? document.querySelector("canvas");
      return ((w = y == null ? void 0 : y.getBoundingClientRect) == null ? void 0 : w.call(y)) ?? null;
    }
    function i(d, y, g) {
      var O, H, bt;
      const w = n(d), _ = (O = d == null ? void 0 : d.canvas) == null ? void 0 : O.ds, N = Number((_ == null ? void 0 : _.scale) ?? ((H = d == null ? void 0 : d.canvas) == null ? void 0 : H.scale) ?? 1), M = (_ == null ? void 0 : _.offset) ?? ((bt = d == null ? void 0 : d.canvas) == null ? void 0 : bt.offset) ?? [0, 0], C = (w == null ? void 0 : w.left) ?? 0, j = (w == null ? void 0 : w.top) ?? 0;
      return [C + (y + Number((M == null ? void 0 : M[0]) ?? 0)) * N, j + (g + Number((M == null ? void 0 : M[1]) ?? 0)) * N];
    }
    function s(d, y, g) {
      return Math.min(Math.max(d, y), Math.max(y, g));
    }
    function r() {
      var d, y, g;
      try {
        const w = ji(), _ = ni(), N = _.getActiveGraphContext(), M = _.getSelectedItems(N);
        if (M.length < 1)
          return;
        const C = Number(((y = (d = w == null ? void 0 : w.canvas) == null ? void 0 : d.ds) == null ? void 0 : y.scale) ?? ((g = w == null ? void 0 : w.canvas) == null ? void 0 : g.scale) ?? 1), j = Math.min(...M.map((ot) => i(w, ot.left, ot.top)[0])), O = Math.min(...M.map((ot) => i(w, ot.left, ot.top)[1])), H = Math.max(...M.map((ot) => i(w, ot.right, ot.bottom)[0])), bt = Math.max(...M.map((ot) => i(w, ot.right, ot.bottom)[1])), ut = window.innerWidth - Us - Ke, G = window.innerHeight - Ks - Ke, k = H + Ws, X = j - Us - Ws, yt = k <= ut ? k : X >= Ke ? X : s(k, Ke, ut), ht = s(O + (bt - O) / 2 - Ks / 2, Ke, G);
        e.setPosition(Math.round(yt), Math.round(ht));
      } catch (w) {
        console.warn("[SmartAlign] failed to position panel near selection", w);
      }
    }
    function o(d) {
      d.key === "Alt" && e.setAltPressed(!0), d.key === "Escape" && e.closeAll();
    }
    function l(d) {
      d.key === "Alt" && e.setAltPressed(!1);
    }
    function c() {
      e.isAlignPanelOpen || r(), e.toggleAlignPanel();
    }
    function u() {
      r(), e.openAlignPanel();
    }
    function f() {
      e.closeAll();
    }
    return Wi(() => {
      window.addEventListener("keydown", o), window.addEventListener("keyup", l), window.addEventListener("smart-align:toggle-panel", c), window.addEventListener("smart-align:open-panel", u), window.addEventListener("smart-align:close-panel", f);
    }), Jn(() => {
      window.removeEventListener("keydown", o), window.removeEventListener("keyup", l), window.removeEventListener("smart-align:toggle-panel", c), window.removeEventListener("smart-align:open-panel", u), window.removeEventListener("smart-align:close-panel", f);
    }), (d, y) => (ct(), at($t, null, [
      Ht(Cf),
      be(e).isAlignPanelOpen ? (ct(), Xr(vf, { key: 0 })) : Xi("", !0)
    ], 64));
  }
}), Mf = ".smart-align-root{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;pointer-events:none;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#d8d8d8}.smart-align-root *{box-sizing:border-box}.sa-cyberpunk-overlay{position:fixed;top:0;right:0;bottom:0;left:0;z-index:0;width:100vw;height:100vh;pointer-events:none;overflow:visible}.sa-cyberpunk-node{fill:none;stroke:transparent;stroke-width:0;stroke-dasharray:none;filter:none;opacity:0}.sa-cyberpunk-link-glow,.sa-cyberpunk-link-core{fill:none;stroke-linecap:round}.sa-cyberpunk-link-glow{stroke-width:16;filter:url(#sa-cyberpunk-link-glow);opacity:.58}.sa-cyberpunk-link-core{stroke-width:5;opacity:1}.sa-align-panel{position:fixed;z-index:1;width:386px;height:356px;display:grid;grid-template-columns:repeat(7,48px);grid-template-rows:repeat(6,48px);gap:12px 6px;pointer-events:none}.sa-align-button{border:1px solid #1a1a1e;background:#0b0b0c;color:#d8d8d8;cursor:pointer;width:42px;height:42px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 8px 16px #00000052;pointer-events:auto}.sa-align-glyph{width:28px;height:28px;overflow:visible}.sa-align-glyph path,.sa-align-glyph rect{fill:none;stroke:currentColor;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}.sa-align-button:hover,.sa-align-button.is-active{background:#141416;color:#fff}.sa-align-panel.is-alt .sa-align-button{border-color:#ffc21a}.sa-align-button.is-disabled{opacity:.35;cursor:not-allowed}.sa-area-top-left{grid-column:3;grid-row:1}.sa-area-top-center{grid-column:4;grid-row:1}.sa-area-top-right{grid-column:5;grid-row:1}.sa-area-left-top{grid-column:1;grid-row:3}.sa-area-left-center{grid-column:1;grid-row:4}.sa-area-left-bottom{grid-column:1;grid-row:5}.sa-area-right-top{grid-column:7;grid-row:3}.sa-area-right-center{grid-column:7;grid-row:4}.sa-area-right-bottom{grid-column:7;grid-row:5}.sa-area-bottom-left{grid-column:3;grid-row:6}.sa-area-bottom-center{grid-column:4;grid-row:6}.sa-area-bottom-right{grid-column:5;grid-row:6}.sa-spacing-control{grid-column:3 / 6;align-self:center;justify-self:center;width:160px;height:32px;display:flex;align-items:center;justify-content:center;gap:8px;padding:5px 8px;border:1px solid #1a1a1e;border-radius:10px;background:#080809;box-shadow:0 8px 16px #00000052;pointer-events:auto}.sa-spacing-horizontal{grid-row:3}.sa-spacing-vertical{grid-row:4}.sa-spacing-control span{color:#8c8c92;font-size:12px;white-space:nowrap}.sa-spacing-control input{min-width:0;width:46px;border:0;outline:0;color:#d8d8d8;background:transparent}";
function Pf() {
  const t = "smart-align-styles";
  if (document.getElementById(t))
    return;
  const e = document.createElement("style");
  e.id = t, e.textContent = Mf, document.head.appendChild(e);
}
let qs = !1;
function Tf() {
  if (qs)
    return;
  Pf();
  let t = document.getElementById("smart-align-root");
  t || (t = document.createElement("div"), t.id = "smart-align-root", t.className = "smart-align-root", document.body.appendChild(t));
  const e = nu(If);
  e.use(ru()), e.mount(t), qs = !0;
}
function Ef(t) {
  var n, i;
  const e = () => {
    wn(t);
    try {
      ne().closeAll();
    } catch {
    }
  };
  (i = (n = t == null ? void 0 : t.canvas) == null ? void 0 : n.addEventListener) == null || i.call(n, "subgraph-opened", e), window.addEventListener("smart-align:graph-changed", e);
}
const Of = "smart-align.setting.";
function So(t) {
  return `${Of}${t}`;
}
function jf(t) {
  try {
    const e = localStorage.getItem(So(t.id));
    return e === null ? t.defaultValue : JSON.parse(e);
  } catch {
    return t.defaultValue;
  }
}
function xo(t, e) {
  try {
    localStorage.setItem(So(t.id), JSON.stringify(e));
  } catch {
  }
}
function Ff(t, e) {
  const n = Number(t);
  return Number.isFinite(n) ? n : e;
}
function vo(t, e) {
  var n, i;
  if (typeof t == "string")
    return Rf(t) || t || e;
  if (t && typeof t == "object") {
    const s = t;
    return vo(s.value ?? s.color ?? ((n = s.target) == null ? void 0 : n.value) ?? ((i = s.detail) == null ? void 0 : i.value), e);
  }
  return e;
}
function Rf(t) {
  const e = t.trim();
  return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(e) ? e : /^([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(e) ? `#${e}` : null;
}
function Lf(t) {
  var e, n, i;
  return ((e = t == null ? void 0 : t.ui) == null ? void 0 : e.settings) ?? ((n = t == null ? void 0 : t.extensionManager) == null ? void 0 : n.setting) ?? ((i = t == null ? void 0 : t.extensionManager) == null ? void 0 : i.settings);
}
function Vf(t, e) {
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
      const i = e.type === "number" ? Ff(n, e.defaultValue) : e.type === "boolean" ? !!n : vo(n, e.defaultValue);
      xo(e, i), e.onChange(i);
    }
  });
}
function Bf(t) {
  const e = ne(), n = [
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
  ], i = Lf(t);
  for (const s of n) {
    const r = jf(s);
    s.onChange(r), xo(s, r), Vf(i, s);
  }
  i != null && i.addSetting || console.warn("[SmartAlign] ComfyUI settings API not found; using localStorage settings fallback");
}
function Ao() {
  return new fo(ni());
}
function ii(t) {
  window.dispatchEvent(new CustomEvent(t));
}
function No() {
  wn(Ne);
  const t = ne();
  t.holdMode && t.holdOpenSuppressed || ii(t.holdMode ? "smart-align:open-panel" : "smart-align:toggle-panel");
}
function Df() {
  wn(Ne);
  const t = ne();
  t.holdMode && t.holdOpenSuppressed || ii("smart-align:open-panel");
}
function $f() {
  ii("smart-align:close-panel");
}
function zf() {
  const t = ne();
  if (!t.hoveredAction)
    return;
  const e = wn(Ne), n = e.getActiveGraphContext(), i = e.getSelectedItems(n);
  Ao().execute(t.hoveredAction, {
    reverse: t.isAltPressed,
    spacing: _o(t.hoveredAction, i, t)
  });
}
function Ys(t) {
  if (!(t instanceof HTMLElement))
    return !1;
  const e = t.tagName.toLowerCase();
  return e === "input" || e === "textarea" || e === "select" || t.isContentEditable || !!t.closest("[contenteditable='true']");
}
let Xs = !1;
function Hf() {
  Xs || (window.addEventListener(
    "keydown",
    (t) => {
      if (t.key !== "`" || t.repeat || t.defaultPrevented || Ys(t.target))
        return;
      if (t.preventDefault(), t.stopImmediatePropagation(), ne().holdMode) {
        Df();
        return;
      }
      No();
    },
    !0
  ), window.addEventListener(
    "keyup",
    (t) => {
      if (t.key !== "`" || t.defaultPrevented || Ys(t.target))
        return;
      const e = ne();
      e.holdMode && (t.preventDefault(), t.stopImmediatePropagation(), zf(), $f(), e.clearHoldOpenSuppression());
    },
    !0
  ), Xs = !0);
}
function We(t, e) {
  try {
    e();
  } catch (n) {
    console.error(`[SmartAlign] ${t} failed`, n);
  }
}
Ne.registerExtension({
  name: "ComfyUI.SmartAlign",
  async setup() {
    We("adapter initialization", () => _f(Ne)), We("Vue app mount", () => Tf()), We("settings registration", () => Bf(Ne)), We("graph event registration", () => Ef(Ne)), We("fallback keybinding registration", Hf), console.log("[SmartAlign] extension loaded");
  },
  commands: [
    {
      id: "smart-align.toggle-panel",
      label: "Smart Align: Toggle Panel",
      function: No
    },
    {
      id: "smart-align.close-panel",
      label: "Smart Align: Close Panel",
      function: () => ii("smart-align:close-panel")
    },
    {
      id: "smart-align.undo",
      label: "Smart Align: Undo Last Operation",
      function: () => Ao().undo()
    }
  ],
  keybindings: [
    {
      combo: { key: "`" },
      commandId: "smart-align.toggle-panel"
    }
  ]
});
