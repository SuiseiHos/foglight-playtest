// ../tmp/venice-probe/squashfs-root/resources/game-toolkit/engine/three.mjs
var Pf = 0;
var Tu = 1;
var Lf = 2;
var Kr = 1;
var Df = 2;
var ks = 3;
var $n = 0;
var Je = 1;
var Un = 2;
var Fn = 0;
var Hi = 1;
var Au = 2;
var Eu = 3;
var wu = 4;
var Nf = 5;
var mi = 100;
var Uf = 101;
var Ff = 102;
var Of = 103;
var Bf = 104;
var zf = 200;
var Vf = 201;
var kf = 202;
var Gf = 203;
var so = 204;
var ro = 205;
var Hf = 206;
var Wf = 207;
var Xf = 208;
var qf = 209;
var Yf = 210;
var Zf = 211;
var Jf = 212;
var $f = 213;
var Kf = 214;
var ao = 0;
var oo = 1;
var lo = 2;
var Wi = 3;
var co = 4;
var ho = 5;
var uo = 6;
var fo = 7;
var Qr = 0;
var Qf = 1;
var jf = 2;
var Sn = 0;
var Cu = 1;
var Ru = 2;
var Iu = 3;
var Pu = 4;
var Lu = 5;
var Du = 6;
var Nu = 7;
var wl = 300;
var On = 301;
var Mi = 302;
var jr = 303;
var ta = 304;
var Gs = 306;
var dr = 1e3;
var je = 1001;
var fr = 1002;
var Ee = 1003;
var Uu = 1004;
var Hs = 1005;
var _e = 1006;
var ea = 1007;
var Bn = 1008;
var sn = 1009;
var Fu = 1010;
var Ou = 1011;
var Ws = 1012;
var Cl = 1013;
var mn = 1014;
var qe = 1015;
var zn = 1016;
var Rl = 1017;
var Il = 1018;
var Xs = 1020;
var Bu = 35902;
var zu = 35899;
var Vu = 1021;
var ku = 1022;
var Ye = 1023;
var Pn = 1026;
var Si = 1027;
var Pl = 1028;
var na = 1029;
var bi = 1030;
var Ll = 1031;
var Dl = 1033;
var ia = 33776;
var sa = 33777;
var ra = 33778;
var aa = 33779;
var Nl = 35840;
var Ul = 35841;
var Fl = 35842;
var Ol = 35843;
var Bl = 36196;
var zl = 37492;
var Vl = 37496;
var kl = 37488;
var Gl = 37489;
var oa = 37490;
var Hl = 37491;
var Wl = 37808;
var Xl = 37809;
var ql = 37810;
var Yl = 37811;
var Zl = 37812;
var Jl = 37813;
var $l = 37814;
var Kl = 37815;
var Ql = 37816;
var jl = 37817;
var tc = 37818;
var ec = 37819;
var nc = 37820;
var ic = 37821;
var sc = 36492;
var rc = 36494;
var ac = 36495;
var oc = 36283;
var lc = 36284;
var la = 36285;
var cc = 36286;
var pr = 2300;
var po = 2301;
var io = 2302;
var oh = 2303;
var zi = 2400;
var Vi = 2401;
var mr = 2402;
var sp = 3200;
var ei = 0;
var rp = 1;
var ni = "";
var Qe = "srgb";
var gr = "srgb-linear";
var _r = "linear";
var ae = "srgb";
var Bi = 7680;
var lh = 519;
var ap = 512;
var op = 513;
var lp = 514;
var uc = 515;
var cp = 516;
var hp = 517;
var dc = 518;
var up = 519;
var xr = 35044;
var Hu = "300 es";
var ln = 2e3;
var Xi = 2001;
function ig(s36) {
  for (let t = s36.length - 1; t >= 0; --t) if (s36[t] >= 65535) return true;
  return false;
}
function dp(s36) {
  return ArrayBuffer.isView(s36) && !(s36 instanceof DataView);
}
function Cs(s36) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s36);
}
function fp() {
  let s36 = Cs("canvas");
  return s36.style.display = "block", s36;
}
var vd = {};
var gi = null;
function vr(...s36) {
  let t = "THREE." + s36.shift();
  gi ? gi("log", t, ...s36) : console.log(t, ...s36);
}
function pp(s36) {
  let t = s36[0];
  if (typeof t == "string" && t.startsWith("TSL:")) {
    let e = s36[1];
    e && e.isStackTrace ? s36[0] += " " + e.getLocation() : s36[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return s36;
}
function ot(...s36) {
  s36 = pp(s36);
  let t = "THREE." + s36.shift();
  if (gi) gi("warn", t, ...s36);
  else {
    let e = s36[0];
    e && e.isStackTrace ? console.warn(e.getError(t)) : console.warn(t, ...s36);
  }
}
function Rt(...s36) {
  s36 = pp(s36);
  let t = "THREE." + s36.shift();
  if (gi) gi("error", t, ...s36);
  else {
    let e = s36[0];
    e && e.isStackTrace ? console.error(e.getError(t)) : console.error(t, ...s36);
  }
}
function pi(...s36) {
  let t = s36.join(" ");
  t in vd || (vd[t] = true, ot(...s36));
}
function mp(s36, t, e) {
  return new Promise(function(n, i) {
    function r() {
      switch (s36.clientWaitSync(t, s36.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case s36.WAIT_FAILED:
          i();
          break;
        case s36.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
var gp = { [ao]: oo, [lo]: uo, [co]: fo, [Wi]: ho, [oo]: ao, [uo]: lo, [fo]: co, [ho]: Wi };
var hn = class {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    let n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    let n = this._listeners;
    return n === void 0 ? false : n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    let n = this._listeners;
    if (n === void 0) return;
    let i = n[t];
    if (i !== void 0) {
      let r = i.indexOf(e);
      r !== -1 && i.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    let e = this._listeners;
    if (e === void 0) return;
    let n = e[t.type];
    if (n !== void 0) {
      t.target = this;
      let i = n.slice(0);
      for (let r = 0, a = i.length; r < a; r++) i[r].call(this, t);
      t.target = null;
    }
  }
};
var ze = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
var yd = 1234567;
var Gi = Math.PI / 180;
var qi = 180 / Math.PI;
function cn() {
  let s36 = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (ze[s36 & 255] + ze[s36 >> 8 & 255] + ze[s36 >> 16 & 255] + ze[s36 >> 24 & 255] + "-" + ze[t & 255] + ze[t >> 8 & 255] + "-" + ze[t >> 16 & 15 | 64] + ze[t >> 24 & 255] + "-" + ze[e & 63 | 128] + ze[e >> 8 & 255] + "-" + ze[e >> 16 & 255] + ze[e >> 24 & 255] + ze[n & 255] + ze[n >> 8 & 255] + ze[n >> 16 & 255] + ze[n >> 24 & 255]).toLowerCase();
}
function Vt(s36, t, e) {
  return Math.max(t, Math.min(e, s36));
}
function Wu(s36, t) {
  return (s36 % t + t) % t;
}
function og(s36, t, e, n, i) {
  return n + (s36 - t) * (i - n) / (e - t);
}
function lg(s36, t, e) {
  return s36 !== t ? (e - s36) / (t - s36) : 0;
}
function cr(s36, t, e) {
  return (1 - e) * s36 + e * t;
}
function cg(s36, t, e, n) {
  return cr(s36, t, 1 - Math.exp(-e * n));
}
function hg(s36, t = 1) {
  return t - Math.abs(Wu(s36, t * 2) - t);
}
function ug(s36, t, e) {
  return s36 <= t ? 0 : s36 >= e ? 1 : (s36 = (s36 - t) / (e - t), s36 * s36 * (3 - 2 * s36));
}
function dg(s36, t, e) {
  return s36 <= t ? 0 : s36 >= e ? 1 : (s36 = (s36 - t) / (e - t), s36 * s36 * s36 * (s36 * (s36 * 6 - 15) + 10));
}
function fg(s36, t) {
  return s36 + Math.floor(Math.random() * (t - s36 + 1));
}
function pg(s36, t) {
  return s36 + Math.random() * (t - s36);
}
function mg(s36) {
  return s36 * (0.5 - Math.random());
}
function gg(s36) {
  s36 !== void 0 && (yd = s36);
  let t = yd += 1831565813;
  return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function _g(s36) {
  return s36 * Gi;
}
function xg(s36) {
  return s36 * qi;
}
function vg(s36) {
  return (s36 & s36 - 1) === 0 && s36 !== 0;
}
function yg(s36) {
  return Math.pow(2, Math.ceil(Math.log(s36) / Math.LN2));
}
function Mg(s36) {
  return Math.pow(2, Math.floor(Math.log(s36) / Math.LN2));
}
function Sg(s36, t, e, n, i) {
  let r = Math.cos, a = Math.sin, o = r(e / 2), l = a(e / 2), c = r((t + n) / 2), h = a((t + n) / 2), d = r((t - n) / 2), u = a((t - n) / 2), f = r((n - t) / 2), p = a((n - t) / 2);
  switch (i) {
    case "XYX":
      s36.set(o * h, l * d, l * u, o * c);
      break;
    case "YZY":
      s36.set(l * u, o * h, l * d, o * c);
      break;
    case "ZXZ":
      s36.set(l * d, l * u, o * h, o * c);
      break;
    case "XZX":
      s36.set(o * h, l * p, l * f, o * c);
      break;
    case "YXY":
      s36.set(l * f, o * h, l * p, o * c);
      break;
    case "ZYZ":
      s36.set(l * p, l * f, o * h, o * c);
      break;
    default:
      ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
  }
}
function Xe(s36, t) {
  switch (t.constructor) {
    case Float32Array:
      return s36;
    case Uint32Array:
      return s36 / 4294967295;
    case Uint16Array:
      return s36 / 65535;
    case Uint8Array:
      return s36 / 255;
    case Int32Array:
      return Math.max(s36 / 2147483647, -1);
    case Int16Array:
      return Math.max(s36 / 32767, -1);
    case Int8Array:
      return Math.max(s36 / 127, -1);
    default:
      throw new Error("THREE.MathUtils: Invalid component type.");
  }
}
function $t(s36, t) {
  switch (t.constructor) {
    case Float32Array:
      return s36;
    case Uint32Array:
      return Math.round(s36 * 4294967295);
    case Uint16Array:
      return Math.round(s36 * 65535);
    case Uint8Array:
      return Math.round(s36 * 255);
    case Int32Array:
      return Math.round(s36 * 2147483647);
    case Int16Array:
      return Math.round(s36 * 32767);
    case Int8Array:
      return Math.round(s36 * 127);
    default:
      throw new Error("THREE.MathUtils: Invalid component type.");
  }
}
var bg = { DEG2RAD: Gi, RAD2DEG: qi, generateUUID: cn, clamp: Vt, euclideanModulo: Wu, mapLinear: og, inverseLerp: lg, lerp: cr, damp: cg, pingpong: hg, smoothstep: ug, smootherstep: dg, randInt: fg, randFloat: pg, randFloatSpread: mg, seededRandom: gg, degToRad: _g, radToDeg: xg, isPowerOfTwo: vg, ceilPowerOfTwo: yg, floorPowerOfTwo: Mg, setQuaternionFromProperEuler: Sg, normalize: $t, denormalize: Xe };
var Q = class s {
  static {
    s.prototype.isVector2 = true;
  }
  constructor(t = 0, e = 0) {
    this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    let e = this.x, n = this.y, i = t.elements;
    return this.x = i[0] * e + i[3] * n + i[6], this.y = i[1] * e + i[4] * n + i[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Vt(this.x, t.x, e.x), this.y = Vt(this.y, t.y, e.y), this;
  }
  clampScalar(t, e) {
    return this.x = Vt(this.x, t, e), this.y = Vt(this.y, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Vt(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let n = this.dot(t) / e;
    return Math.acos(Vt(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    let e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    let n = Math.cos(e), i = Math.sin(e), r = this.x - t.x, a = this.y - t.y;
    return this.x = r * n - a * i + t.x, this.y = r * i + a * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
var Fe = class {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this.isQuaternion = true, this._x = t, this._y = e, this._z = n, this._w = i;
  }
  static slerpFlat(t, e, n, i, r, a, o) {
    let l = n[i + 0], c = n[i + 1], h = n[i + 2], d = n[i + 3], u = r[a + 0], f = r[a + 1], p = r[a + 2], _ = r[a + 3];
    if (d !== _ || l !== u || c !== f || h !== p) {
      let g = l * u + c * f + h * p + d * _;
      g < 0 && (u = -u, f = -f, p = -p, _ = -_, g = -g);
      let m = 1 - o;
      if (g < 0.9995) {
        let M = Math.acos(g), S = Math.sin(M);
        m = Math.sin(m * M) / S, o = Math.sin(o * M) / S, l = l * m + u * o, c = c * m + f * o, h = h * m + p * o, d = d * m + _ * o;
      } else {
        l = l * m + u * o, c = c * m + f * o, h = h * m + p * o, d = d * m + _ * o;
        let M = 1 / Math.sqrt(l * l + c * c + h * h + d * d);
        l *= M, c *= M, h *= M, d *= M;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = d;
  }
  static multiplyQuaternionsFlat(t, e, n, i, r, a) {
    let o = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], d = r[a], u = r[a + 1], f = r[a + 2], p = r[a + 3];
    return t[e] = o * p + h * d + l * f - c * u, t[e + 1] = l * p + h * u + c * d - o * f, t[e + 2] = c * p + h * f + o * u - l * d, t[e + 3] = h * p - o * d - l * u - c * f, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, i) {
    return this._x = t, this._y = e, this._z = n, this._w = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = true) {
    let n = t._x, i = t._y, r = t._z, a = t._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(i / 2), d = o(r / 2), u = l(n / 2), f = l(i / 2), p = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = u * h * d + c * f * p, this._y = c * f * d - u * h * p, this._z = c * h * p + u * f * d, this._w = c * h * d - u * f * p;
        break;
      case "YXZ":
        this._x = u * h * d + c * f * p, this._y = c * f * d - u * h * p, this._z = c * h * p - u * f * d, this._w = c * h * d + u * f * p;
        break;
      case "ZXY":
        this._x = u * h * d - c * f * p, this._y = c * f * d + u * h * p, this._z = c * h * p + u * f * d, this._w = c * h * d - u * f * p;
        break;
      case "ZYX":
        this._x = u * h * d - c * f * p, this._y = c * f * d + u * h * p, this._z = c * h * p - u * f * d, this._w = c * h * d + u * f * p;
        break;
      case "YZX":
        this._x = u * h * d + c * f * p, this._y = c * f * d + u * h * p, this._z = c * h * p - u * f * d, this._w = c * h * d - u * f * p;
        break;
      case "XZY":
        this._x = u * h * d - c * f * p, this._y = c * f * d - u * h * p, this._z = c * h * p + u * f * d, this._w = c * h * d + u * f * p;
        break;
      default:
        ot("Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return e === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    let n = e / 2, i = Math.sin(n);
    return this._x = t.x * i, this._y = t.y * i, this._z = t.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    let e = t.elements, n = e[0], i = e[4], r = e[8], a = e[1], o = e[5], l = e[9], c = e[2], h = e[6], d = e[10], u = n + o + d;
    if (u > 0) {
      let f = 0.5 / Math.sqrt(u + 1);
      this._w = 0.25 / f, this._x = (h - l) * f, this._y = (r - c) * f, this._z = (a - i) * f;
    } else if (n > o && n > d) {
      let f = 2 * Math.sqrt(1 + n - o - d);
      this._w = (h - l) / f, this._x = 0.25 * f, this._y = (i + a) / f, this._z = (r + c) / f;
    } else if (o > d) {
      let f = 2 * Math.sqrt(1 + o - n - d);
      this._w = (r - c) / f, this._x = (i + a) / f, this._y = 0.25 * f, this._z = (l + h) / f;
    } else {
      let f = 2 * Math.sqrt(1 + d - n - o);
      this._w = (a - i) / f, this._x = (r + c) / f, this._y = (l + h) / f, this._z = 0.25 * f;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Vt(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    let n = this.angleTo(t);
    if (n === 0) return this;
    let i = Math.min(1, e / n);
    return this.slerp(t, i), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    let n = t._x, i = t._y, r = t._z, a = t._w, o = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = n * h + a * o + i * c - r * l, this._y = i * h + a * l + r * o - n * c, this._z = r * h + a * c + n * l - i * o, this._w = a * h - n * o - i * l - r * c, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    let n = t._x, i = t._y, r = t._z, a = t._w, o = this.dot(t);
    o < 0 && (n = -n, i = -i, r = -r, a = -a, o = -o);
    let l = 1 - e;
    if (o < 0.9995) {
      let c = Math.acos(o), h = Math.sin(c);
      l = Math.sin(l * c) / h, e = Math.sin(e * c) / h, this._x = this._x * l + n * e, this._y = this._y * l + i * e, this._z = this._z * l + r * e, this._w = this._w * l + a * e, this._onChangeCallback();
    } else this._x = this._x * l + n * e, this._y = this._y * l + i * e, this._z = this._z * l + r * e, this._w = this._w * l + a * e, this.normalize();
    return this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    let t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), i = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(i * Math.sin(t), i * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
};
var C = class s2 {
  static {
    s2.prototype.isVector3 = true;
  }
  constructor(t = 0, e = 0, n = 0) {
    this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(Md.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Md.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    let e = this.x, n = this.y, i = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * i, this.y = r[1] * e + r[4] * n + r[7] * i, this.z = r[2] * e + r[5] * n + r[8] * i, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    let e = this.x, n = this.y, i = this.z, r = t.elements, a = 1 / (r[3] * e + r[7] * n + r[11] * i + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * i + r[12]) * a, this.y = (r[1] * e + r[5] * n + r[9] * i + r[13]) * a, this.z = (r[2] * e + r[6] * n + r[10] * i + r[14]) * a, this;
  }
  applyQuaternion(t) {
    let e = this.x, n = this.y, i = this.z, r = t.x, a = t.y, o = t.z, l = t.w, c = 2 * (a * i - o * n), h = 2 * (o * e - r * i), d = 2 * (r * n - a * e);
    return this.x = e + l * c + a * d - o * h, this.y = n + l * h + o * c - r * d, this.z = i + l * d + r * h - a * c, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    let e = this.x, n = this.y, i = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * i, this.y = r[1] * e + r[5] * n + r[9] * i, this.z = r[2] * e + r[6] * n + r[10] * i, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Vt(this.x, t.x, e.x), this.y = Vt(this.y, t.y, e.y), this.z = Vt(this.z, t.z, e.z), this;
  }
  clampScalar(t, e) {
    return this.x = Vt(this.x, t, e), this.y = Vt(this.y, t, e), this.z = Vt(this.z, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Vt(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    let n = t.x, i = t.y, r = t.z, a = e.x, o = e.y, l = e.z;
    return this.x = i * l - r * o, this.y = r * a - n * l, this.z = n * o - i * a, this;
  }
  projectOnVector(t) {
    let e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    let n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return Sc.copy(this).projectOnVector(t), this.sub(Sc);
  }
  reflect(t) {
    return this.sub(Sc.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let n = this.dot(t) / e;
    return Math.acos(Vt(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    let e = this.x - t.x, n = this.y - t.y, i = this.z - t.z;
    return e * e + n * n + i * i;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    let i = Math.sin(e) * t;
    return this.x = i * Math.sin(n), this.y = Math.cos(e) * t, this.z = i * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    let e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    let e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), i = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = i, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e);
    return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
};
var Sc = new C();
var Md = new Fe();
var Xt = class s3 {
  static {
    s3.prototype.isMatrix3 = true;
  }
  constructor(t, e, n, i, r, a, o, l, c) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, i, r, a, o, l, c);
  }
  set(t, e, n, i, r, a, o, l, c) {
    let h = this.elements;
    return h[0] = t, h[1] = i, h[2] = o, h[3] = e, h[4] = r, h[5] = l, h[6] = n, h[7] = a, h[8] = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(t) {
    let e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    let e = t.elements;
    return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], d = n[7], u = n[2], f = n[5], p = n[8], _ = i[0], g = i[3], m = i[6], M = i[1], S = i[4], v = i[7], E = i[2], T = i[5], R = i[8];
    return r[0] = a * _ + o * M + l * E, r[3] = a * g + o * S + l * T, r[6] = a * m + o * v + l * R, r[1] = c * _ + h * M + d * E, r[4] = c * g + h * S + d * T, r[7] = c * m + h * v + d * R, r[2] = u * _ + f * M + p * E, r[5] = u * g + f * S + p * T, r[8] = u * m + f * v + p * R, this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8];
    return e * a * h - e * o * c - n * r * h + n * o * l + i * r * c - i * a * l;
  }
  invert() {
    let t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], d = h * a - o * c, u = o * l - h * r, f = c * r - a * l, p = e * d + n * u + i * f;
    if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let _ = 1 / p;
    return t[0] = d * _, t[1] = (i * c - h * n) * _, t[2] = (o * n - i * a) * _, t[3] = u * _, t[4] = (h * e - i * l) * _, t[5] = (i * r - o * e) * _, t[6] = f * _, t[7] = (n * l - c * e) * _, t[8] = (a * e - n * r) * _, this;
  }
  transpose() {
    let t, e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    let e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, i, r, a, o) {
    let l = Math.cos(r), c = Math.sin(r);
    return this.set(n * l, n * c, -n * (l * a + c * o) + a + t, -i * c, i * l, -i * (-c * a + l * o) + o + e, 0, 0, 1), this;
  }
  scale(t, e) {
    return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(bc.makeScale(t, e)), this;
  }
  rotate(t) {
    return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(bc.makeRotation(-t)), this;
  }
  translate(t, e) {
    return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(bc.makeTranslation(t, e)), this;
  }
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this;
  }
  makeRotation(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, -n, 0, n, e, 0, 0, 0, 1), this;
  }
  makeScale(t, e) {
    return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this;
  }
  equals(t) {
    let e = this.elements, n = t.elements;
    for (let i = 0; i < 9; i++) if (e[i] !== n[i]) return false;
    return true;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    let n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
};
var bc = new Xt();
var Sd = new Xt().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322);
var bd = new Xt().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function Tg() {
  let s36 = { enabled: true, workingColorSpace: gr, spaces: {}, convert: function(i, r, a) {
    return this.enabled === false || r === a || !r || !a || (this.spaces[r].transfer === ae && (i.r = Jn(i.r), i.g = Jn(i.g), i.b = Jn(i.b)), this.spaces[r].primaries !== this.spaces[a].primaries && (i.applyMatrix3(this.spaces[r].toXYZ), i.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === ae && (i.r = ws(i.r), i.g = ws(i.g), i.b = ws(i.b))), i;
  }, workingToColorSpace: function(i, r) {
    return this.convert(i, this.workingColorSpace, r);
  }, colorSpaceToWorking: function(i, r) {
    return this.convert(i, r, this.workingColorSpace);
  }, getPrimaries: function(i) {
    return this.spaces[i].primaries;
  }, getTransfer: function(i) {
    return i === ni ? _r : this.spaces[i].transfer;
  }, getToneMappingMode: function(i) {
    return this.spaces[i].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(i, r = this.workingColorSpace) {
    return i.fromArray(this.spaces[r].luminanceCoefficients);
  }, define: function(i) {
    Object.assign(this.spaces, i);
  }, _getMatrix: function(i, r, a) {
    return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ);
  }, _getDrawingBufferColorSpace: function(i) {
    return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(i = this.workingColorSpace) {
    return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(i, r) {
    return pi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), s36.workingToColorSpace(i, r);
  }, toWorkingColorSpace: function(i, r) {
    return pi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), s36.colorSpaceToWorking(i, r);
  } }, t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], e = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return s36.define({ [gr]: { primaries: t, whitePoint: n, transfer: _r, toXYZ: Sd, fromXYZ: bd, luminanceCoefficients: e, workingColorSpaceConfig: { unpackColorSpace: Qe }, outputColorSpaceConfig: { drawingBufferColorSpace: Qe } }, [Qe]: { primaries: t, whitePoint: n, transfer: ae, toXYZ: Sd, fromXYZ: bd, luminanceCoefficients: e, outputColorSpaceConfig: { drawingBufferColorSpace: Qe } } }), s36;
}
var ee = Tg();
function Jn(s36) {
  return s36 < 0.04045 ? s36 * 0.0773993808 : Math.pow(s36 * 0.9478672986 + 0.0521327014, 2.4);
}
function ws(s36) {
  return s36 < 31308e-7 ? s36 * 12.92 : 1.055 * Math.pow(s36, 0.41666) - 0.055;
}
var as;
var mo = class {
  static getDataURL(t, e = "image/png") {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
    let n;
    if (t instanceof HTMLCanvasElement) n = t;
    else {
      as === void 0 && (as = Cs("canvas")), as.width = t.width, as.height = t.height;
      let i = as.getContext("2d");
      t instanceof ImageData ? i.putImageData(t, 0, 0) : i.drawImage(t, 0, 0, t.width, t.height), n = as;
    }
    return n.toDataURL(e);
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      let e = Cs("canvas");
      e.width = t.width, e.height = t.height;
      let n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      let i = n.getImageData(0, 0, t.width, t.height), r = i.data;
      for (let a = 0; a < r.length; a++) r[a] = Jn(r[a] / 255) * 255;
      return n.putImageData(i, 0, 0), e;
    } else if (t.data) {
      let e = t.data.slice(0);
      for (let n = 0; n < e.length; n++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Jn(e[n] / 255) * 255) : e[n] = Jn(e[n]);
      return { data: e, width: t.width, height: t.height };
    } else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
};
var Ag = 0;
var Rn = class {
  constructor(t = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: Ag++ }), this.uuid = cn(), this.data = t, this.dataReady = true, this.version = 0;
  }
  getSize(t) {
    let e = this.data;
    return typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement ? t.set(e.videoWidth, e.videoHeight, 0) : typeof VideoFrame < "u" && e instanceof VideoFrame ? t.set(e.displayWidth, e.displayHeight, 0) : e !== null ? t.set(e.width, e.height, e.depth || 0) : t.set(0, 0, 0), t;
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
    let n = { uuid: this.uuid, url: "" }, i = this.data;
    if (i !== null) {
      let r;
      if (Array.isArray(i)) {
        r = [];
        for (let a = 0, o = i.length; a < o; a++) i[a].isDataTexture ? r.push(Tc(i[a].image)) : r.push(Tc(i[a]));
      } else r = Tc(i);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
};
function Tc(s36) {
  return typeof HTMLImageElement < "u" && s36 instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s36 instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s36 instanceof ImageBitmap ? mo.getDataURL(s36) : s36.data ? { data: Array.from(s36.data), width: s36.width, height: s36.height, type: s36.data.constructor.name } : (ot("Texture: Unable to serialize Texture."), {});
}
var Eg = 0;
var Ac = new C();
var we = class s4 extends hn {
  constructor(t = s4.DEFAULT_IMAGE, e = s4.DEFAULT_MAPPING, n = je, i = je, r = _e, a = Bn, o = Ye, l = sn, c = s4.DEFAULT_ANISOTROPY, h = ni) {
    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: Eg++ }), this.uuid = cn(), this.name = "", this.source = new Rn(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new Q(0, 0), this.repeat = new Q(1, 1), this.center = new Q(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Xt(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0, this.normalized = false;
  }
  get width() {
    return this.source.getSize(Ac).x;
  }
  get height() {
    return this.source.getSize(Ac).y;
  }
  get depth() {
    return this.source.getSize(Ac).z;
  }
  get image() {
    return this.source.data;
  }
  set image(t) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.normalized = t.normalized, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.isArrayTexture = t.isArrayTexture, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = true, this;
  }
  setValues(t) {
    for (let e in t) {
      let n = t[e];
      if (n === void 0) {
        ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);
        continue;
      }
      let i = this[e];
      if (i === void 0) {
        ot(`Texture.setValues(): property '${e}' does not exist.`);
        continue;
      }
      i && n && i.isVector2 && n.isVector2 || i && n && i.isVector3 && n.isVector3 || i && n && i.isMatrix3 && n.isMatrix3 ? i.copy(n) : this[e] = n;
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
    let n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(t).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, normalized: this.normalized, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== wl) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
      case dr:
        t.x = t.x - Math.floor(t.x);
        break;
      case je:
        t.x = t.x < 0 ? 0 : 1;
        break;
      case fr:
        Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
        break;
    }
    if (t.y < 0 || t.y > 1) switch (this.wrapT) {
      case dr:
        t.y = t.y - Math.floor(t.y);
        break;
      case je:
        t.y = t.y < 0 ? 0 : 1;
        break;
      case fr:
        Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
        break;
    }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(t) {
    t === true && this.pmremVersion++;
  }
};
we.DEFAULT_IMAGE = null;
we.DEFAULT_MAPPING = wl;
we.DEFAULT_ANISOTROPY = 1;
var ce = class s5 {
  static {
    s5.prototype.isVector4 = true;
  }
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this.x = t, this.y = e, this.z = n, this.w = i;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, i) {
    return this.x = t, this.y = e, this.z = n, this.w = i, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    let e = this.x, n = this.y, i = this.z, r = this.w, a = t.elements;
    return this.x = a[0] * e + a[4] * n + a[8] * i + a[12] * r, this.y = a[1] * e + a[5] * n + a[9] * i + a[13] * r, this.z = a[2] * e + a[6] * n + a[10] * i + a[14] * r, this.w = a[3] * e + a[7] * n + a[11] * i + a[15] * r, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    let e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, i, r, l = t.elements, c = l[0], h = l[4], d = l[8], u = l[1], f = l[5], p = l[9], _ = l[2], g = l[6], m = l[10];
    if (Math.abs(h - u) < 0.01 && Math.abs(d - _) < 0.01 && Math.abs(p - g) < 0.01) {
      if (Math.abs(h + u) < 0.1 && Math.abs(d + _) < 0.1 && Math.abs(p + g) < 0.1 && Math.abs(c + f + m - 3) < 0.1) return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      let S = (c + 1) / 2, v = (f + 1) / 2, E = (m + 1) / 2, T = (h + u) / 4, R = (d + _) / 4, x = (p + g) / 4;
      return S > v && S > E ? S < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(S), i = T / n, r = R / n) : v > E ? v < 0.01 ? (n = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(v), n = T / i, r = x / i) : E < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(E), n = R / r, i = x / r), this.set(n, i, r, e), this;
    }
    let M = Math.sqrt((g - p) * (g - p) + (d - _) * (d - _) + (u - h) * (u - h));
    return Math.abs(M) < 1e-3 && (M = 1), this.x = (g - p) / M, this.y = (d - _) / M, this.z = (u - h) / M, this.w = Math.acos((c + f + m - 1) / 2), this;
  }
  setFromMatrixPosition(t) {
    let e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Vt(this.x, t.x, e.x), this.y = Vt(this.y, t.y, e.y), this.z = Vt(this.z, t.z, e.z), this.w = Vt(this.w, t.w, e.w), this;
  }
  clampScalar(t, e) {
    return this.x = Vt(this.x, t, e), this.y = Vt(this.y, t, e), this.z = Vt(this.z, t, e), this.w = Vt(this.w, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Vt(n, t, e));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
};
var yr = class extends hn {
  constructor(t = 1, e = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: _e, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true, resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false, useArrayDepthTexture: false }, n), this.isRenderTarget = true, this.width = t, this.height = e, this.depth = n.depth, this.scissor = new ce(0, 0, t, e), this.scissorTest = false, this.viewport = new ce(0, 0, t, e), this.textures = [];
    let i = { width: t, height: e, depth: n.depth }, r = new we(i), a = n.count;
    for (let o = 0; o < a; o++) this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = true, this.textures[o].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview, this.useArrayDepthTexture = n.useArrayDepthTexture;
  }
  _setTextureOptions(t = {}) {
    let e = { minFilter: _e, generateMipmaps: false, flipY: false, internalFormat: null };
    t.mapping !== void 0 && (e.mapping = t.mapping), t.wrapS !== void 0 && (e.wrapS = t.wrapS), t.wrapT !== void 0 && (e.wrapT = t.wrapT), t.wrapR !== void 0 && (e.wrapR = t.wrapR), t.magFilter !== void 0 && (e.magFilter = t.magFilter), t.minFilter !== void 0 && (e.minFilter = t.minFilter), t.format !== void 0 && (e.format = t.format), t.type !== void 0 && (e.type = t.type), t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy), t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace), t.flipY !== void 0 && (e.flipY = t.flipY), t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps), t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat);
    for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(e);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  set depthTexture(t) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), t !== null && (t.renderTarget = this), this._depthTexture = t;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      this.width = t, this.height = e, this.depth = n;
      for (let i = 0, r = this.textures.length; i < r; i++) this.textures[i].image.width = t, this.textures[i].image.height = e, this.textures[i].image.depth = n, this.textures[i].isData3DTexture !== true && (this.textures[i].isArrayTexture = this.textures[i].image.depth > 1);
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let e = 0, n = t.textures.length; e < n; e++) {
      this.textures[e] = t.textures[e].clone(), this.textures[e].isRenderTargetTexture = true, this.textures[e].renderTarget = this;
      let i = Object.assign({}, t.textures[e].image);
      this.textures[e].source = new Rn(i);
    }
    return this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this.multiview = t.multiview, this.useArrayDepthTexture = t.useArrayDepthTexture, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
};
var Ze = class extends yr {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = true;
  }
};
var Rs = class extends we {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = Ee, this.minFilter = Ee, this.wrapR = je, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var Is = class extends we {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = Ee, this.minFilter = Ee, this.wrapR = je, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var Ht = class s6 {
  static {
    s6.prototype.isMatrix4 = true;
  }
  constructor(t, e, n, i, r, a, o, l, c, h, d, u, f, p, _, g) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, i, r, a, o, l, c, h, d, u, f, p, _, g);
  }
  set(t, e, n, i, r, a, o, l, c, h, d, u, f, p, _, g) {
    let m = this.elements;
    return m[0] = t, m[4] = e, m[8] = n, m[12] = i, m[1] = r, m[5] = a, m[9] = o, m[13] = l, m[2] = c, m[6] = h, m[10] = d, m[14] = u, m[3] = f, m[7] = p, m[11] = _, m[15] = g, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new s6().fromArray(this.elements);
  }
  copy(t) {
    let e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    let e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    let e = t.elements;
    return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(t, e, n) {
    return this.determinantAffine() === 0 ? (t.set(1, 0, 0), e.set(0, 1, 0), n.set(0, 0, 1), this) : (t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(t, e, n) {
    return this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(t) {
    if (t.determinantAffine() === 0) return this.identity();
    let e = this.elements, n = t.elements, i = 1 / os.setFromMatrixColumn(t, 0).length(), r = 1 / os.setFromMatrixColumn(t, 1).length(), a = 1 / os.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    let e = this.elements, n = t.x, i = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(r), d = Math.sin(r);
    if (t.order === "XYZ") {
      let u = a * h, f = a * d, p = o * h, _ = o * d;
      e[0] = l * h, e[4] = -l * d, e[8] = c, e[1] = f + p * c, e[5] = u - _ * c, e[9] = -o * l, e[2] = _ - u * c, e[6] = p + f * c, e[10] = a * l;
    } else if (t.order === "YXZ") {
      let u = l * h, f = l * d, p = c * h, _ = c * d;
      e[0] = u + _ * o, e[4] = p * o - f, e[8] = a * c, e[1] = a * d, e[5] = a * h, e[9] = -o, e[2] = f * o - p, e[6] = _ + u * o, e[10] = a * l;
    } else if (t.order === "ZXY") {
      let u = l * h, f = l * d, p = c * h, _ = c * d;
      e[0] = u - _ * o, e[4] = -a * d, e[8] = p + f * o, e[1] = f + p * o, e[5] = a * h, e[9] = _ - u * o, e[2] = -a * c, e[6] = o, e[10] = a * l;
    } else if (t.order === "ZYX") {
      let u = a * h, f = a * d, p = o * h, _ = o * d;
      e[0] = l * h, e[4] = p * c - f, e[8] = u * c + _, e[1] = l * d, e[5] = _ * c + u, e[9] = f * c - p, e[2] = -c, e[6] = o * l, e[10] = a * l;
    } else if (t.order === "YZX") {
      let u = a * l, f = a * c, p = o * l, _ = o * c;
      e[0] = l * h, e[4] = _ - u * d, e[8] = p * d + f, e[1] = d, e[5] = a * h, e[9] = -o * h, e[2] = -c * h, e[6] = f * d + p, e[10] = u - _ * d;
    } else if (t.order === "XZY") {
      let u = a * l, f = a * c, p = o * l, _ = o * c;
      e[0] = l * h, e[4] = -d, e[8] = c * h, e[1] = u * d + _, e[5] = a * h, e[9] = f * d - p, e[2] = p * d - f, e[6] = o * h, e[10] = _ * d + u;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(wg, t, Cg);
  }
  lookAt(t, e, n) {
    let i = this.elements;
    return an.subVectors(t, e), an.lengthSq() === 0 && (an.z = 1), an.normalize(), ai.crossVectors(n, an), ai.lengthSq() === 0 && (Math.abs(n.z) === 1 ? an.x += 1e-4 : an.z += 1e-4, an.normalize(), ai.crossVectors(n, an)), ai.normalize(), pa.crossVectors(an, ai), i[0] = ai.x, i[4] = pa.x, i[8] = an.x, i[1] = ai.y, i[5] = pa.y, i[9] = an.y, i[2] = ai.z, i[6] = pa.z, i[10] = an.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], d = n[5], u = n[9], f = n[13], p = n[2], _ = n[6], g = n[10], m = n[14], M = n[3], S = n[7], v = n[11], E = n[15], T = i[0], R = i[4], x = i[8], A = i[12], I = i[1], P = i[5], N = i[9], H = i[13], X = i[2], O = i[6], W = i[10], G = i[14], K = i[3], it = i[7], ut = i[11], lt = i[15];
    return r[0] = a * T + o * I + l * X + c * K, r[4] = a * R + o * P + l * O + c * it, r[8] = a * x + o * N + l * W + c * ut, r[12] = a * A + o * H + l * G + c * lt, r[1] = h * T + d * I + u * X + f * K, r[5] = h * R + d * P + u * O + f * it, r[9] = h * x + d * N + u * W + f * ut, r[13] = h * A + d * H + u * G + f * lt, r[2] = p * T + _ * I + g * X + m * K, r[6] = p * R + _ * P + g * O + m * it, r[10] = p * x + _ * N + g * W + m * ut, r[14] = p * A + _ * H + g * G + m * lt, r[3] = M * T + S * I + v * X + E * K, r[7] = M * R + S * P + v * O + E * it, r[11] = M * x + S * N + v * W + E * ut, r[15] = M * A + S * H + v * G + E * lt, this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], n = t[4], i = t[8], r = t[12], a = t[1], o = t[5], l = t[9], c = t[13], h = t[2], d = t[6], u = t[10], f = t[14], p = t[3], _ = t[7], g = t[11], m = t[15], M = l * f - c * u, S = o * f - c * d, v = o * u - l * d, E = a * f - c * h, T = a * u - l * h, R = a * d - o * h;
    return e * (_ * M - g * S + m * v) - n * (p * M - g * E + m * T) + i * (p * S - _ * E + m * R) - r * (p * v - _ * T + g * R);
  }
  determinantAffine() {
    let t = this.elements, e = t[0], n = t[4], i = t[8], r = t[1], a = t[5], o = t[9], l = t[2], c = t[6], h = t[10];
    return e * (a * h - o * c) - n * (r * h - o * l) + i * (r * c - a * l);
  }
  transpose() {
    let t = this.elements, e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    let i = this.elements;
    return t.isVector3 ? (i[12] = t.x, i[13] = t.y, i[14] = t.z) : (i[12] = t, i[13] = e, i[14] = n), this;
  }
  invert() {
    let t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], d = t[9], u = t[10], f = t[11], p = t[12], _ = t[13], g = t[14], m = t[15], M = e * o - n * a, S = e * l - i * a, v = e * c - r * a, E = n * l - i * o, T = n * c - r * o, R = i * c - r * l, x = h * _ - d * p, A = h * g - u * p, I = h * m - f * p, P = d * g - u * _, N = d * m - f * _, H = u * m - f * g, X = M * H - S * N + v * P + E * I - T * A + R * x;
    if (X === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let O = 1 / X;
    return t[0] = (o * H - l * N + c * P) * O, t[1] = (i * N - n * H - r * P) * O, t[2] = (_ * R - g * T + m * E) * O, t[3] = (u * T - d * R - f * E) * O, t[4] = (l * I - a * H - c * A) * O, t[5] = (e * H - i * I + r * A) * O, t[6] = (g * v - p * R - m * S) * O, t[7] = (h * R - u * v + f * S) * O, t[8] = (a * N - o * I + c * x) * O, t[9] = (n * I - e * N - r * x) * O, t[10] = (p * T - _ * v + m * M) * O, t[11] = (d * v - h * T - f * M) * O, t[12] = (o * A - a * P - l * x) * O, t[13] = (e * P - n * A + i * x) * O, t[14] = (_ * S - p * E - g * M) * O, t[15] = (h * E - d * S + u * M) * O, this;
  }
  scale(t) {
    let e = this.elements, n = t.x, i = t.y, r = t.z;
    return e[0] *= n, e[4] *= i, e[8] *= r, e[1] *= n, e[5] *= i, e[9] *= r, e[2] *= n, e[6] *= i, e[10] *= r, e[3] *= n, e[7] *= i, e[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    let t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], i = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, i));
  }
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1), this;
  }
  makeRotationX(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(t, e) {
    let n = Math.cos(e), i = Math.sin(e), r = 1 - n, a = t.x, o = t.y, l = t.z, c = r * a, h = r * o;
    return this.set(c * a + n, c * o - i * l, c * l + i * o, 0, c * o + i * l, h * o + n, h * l - i * a, 0, c * l - i * o, h * l + i * a, r * l * l + n, 0, 0, 0, 0, 1), this;
  }
  makeScale(t, e, n) {
    return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(t, e, n, i, r, a) {
    return this.set(1, n, r, 0, t, 1, a, 0, e, i, 1, 0, 0, 0, 0, 1), this;
  }
  compose(t, e, n) {
    let i = this.elements, r = e._x, a = e._y, o = e._z, l = e._w, c = r + r, h = a + a, d = o + o, u = r * c, f = r * h, p = r * d, _ = a * h, g = a * d, m = o * d, M = l * c, S = l * h, v = l * d, E = n.x, T = n.y, R = n.z;
    return i[0] = (1 - (_ + m)) * E, i[1] = (f + v) * E, i[2] = (p - S) * E, i[3] = 0, i[4] = (f - v) * T, i[5] = (1 - (u + m)) * T, i[6] = (g + M) * T, i[7] = 0, i[8] = (p + S) * R, i[9] = (g - M) * R, i[10] = (1 - (u + _)) * R, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  decompose(t, e, n) {
    let i = this.elements;
    t.x = i[12], t.y = i[13], t.z = i[14];
    let r = this.determinantAffine();
    if (r === 0) return n.set(1, 1, 1), e.identity(), this;
    let a = os.set(i[0], i[1], i[2]).length(), o = os.set(i[4], i[5], i[6]).length(), l = os.set(i[8], i[9], i[10]).length();
    r < 0 && (a = -a), gn.copy(this);
    let c = 1 / a, h = 1 / o, d = 1 / l;
    return gn.elements[0] *= c, gn.elements[1] *= c, gn.elements[2] *= c, gn.elements[4] *= h, gn.elements[5] *= h, gn.elements[6] *= h, gn.elements[8] *= d, gn.elements[9] *= d, gn.elements[10] *= d, e.setFromRotationMatrix(gn), n.x = a, n.y = o, n.z = l, this;
  }
  makePerspective(t, e, n, i, r, a, o = ln, l = false) {
    let c = this.elements, h = 2 * r / (e - t), d = 2 * r / (n - i), u = (e + t) / (e - t), f = (n + i) / (n - i), p, _;
    if (l) p = r / (a - r), _ = a * r / (a - r);
    else if (o === ln) p = -(a + r) / (a - r), _ = -2 * a * r / (a - r);
    else if (o === Xi) p = -a / (a - r), _ = -a * r / (a - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return c[0] = h, c[4] = 0, c[8] = u, c[12] = 0, c[1] = 0, c[5] = d, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = p, c[14] = _, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(t, e, n, i, r, a, o = ln, l = false) {
    let c = this.elements, h = 2 / (e - t), d = 2 / (n - i), u = -(e + t) / (e - t), f = -(n + i) / (n - i), p, _;
    if (l) p = 1 / (a - r), _ = a / (a - r);
    else if (o === ln) p = -2 / (a - r), _ = -(a + r) / (a - r);
    else if (o === Xi) p = -1 / (a - r), _ = -r / (a - r);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return c[0] = h, c[4] = 0, c[8] = 0, c[12] = u, c[1] = 0, c[5] = d, c[9] = 0, c[13] = f, c[2] = 0, c[6] = 0, c[10] = p, c[14] = _, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(t) {
    let e = this.elements, n = t.elements;
    for (let i = 0; i < 16; i++) if (e[i] !== n[i]) return false;
    return true;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    let n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
  }
};
var os = new C();
var gn = new Ht();
var wg = new C(0, 0, 0);
var Cg = new C(1, 1, 1);
var ai = new C();
var pa = new C();
var an = new C();
var Td = new Ht();
var Ad = new Fe();
var yn = class s7 {
  constructor(t = 0, e = 0, n = 0, i = s7.DEFAULT_ORDER) {
    this.isEuler = true, this._x = t, this._y = e, this._z = n, this._order = i;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, i = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = true) {
    let i = t.elements, r = i[0], a = i[4], o = i[8], l = i[1], c = i[5], h = i[9], d = i[2], u = i[6], f = i[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Vt(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(u, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Vt(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-d, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Vt(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(-d, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Vt(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._x = Math.atan2(u, f), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Vt(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-d, r)) : (this._x = 0, this._y = Math.atan2(o, f));
        break;
      case "XZY":
        this._z = Math.asin(-Vt(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(u, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        ot("Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return Td.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Td, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Ad.setFromEuler(this), this.setFromQuaternion(Ad, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
yn.DEFAULT_ORDER = "XYZ";
var Ps = class {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
};
var Rg = 0;
var Ed = new C();
var ls = new Fe();
var Gn = new Ht();
var ma = new C();
var Js = new C();
var Ig = new C();
var Pg = new Fe();
var wd = new C(1, 0, 0);
var Cd = new C(0, 1, 0);
var Rd = new C(0, 0, 1);
var Id = { type: "added" };
var Lg = { type: "removed" };
var cs = { type: "childadded", child: null };
var Ec = { type: "childremoved", child: null };
var re = class s8 extends hn {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: Rg++ }), this.uuid = cn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = s8.DEFAULT_UP.clone();
    let t = new C(), e = new yn(), n = new Fe(), i = new C(1, 1, 1);
    function r() {
      n.setFromEuler(e, false);
    }
    function a() {
      e.setFromQuaternion(n, void 0, false);
    }
    e._onChange(r), n._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: t }, rotation: { configurable: true, enumerable: true, value: e }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true, enumerable: true, value: i }, modelViewMatrix: { value: new Ht() }, normalMatrix: { value: new Xt() } }), this.matrix = new Ht(), this.matrixWorld = new Ht(), this.matrixAutoUpdate = s8.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = s8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new Ps(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = false, this.userData = {}, this.pivot = null;
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, true);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return ls.setFromAxisAngle(t, e), this.quaternion.multiply(ls), this;
  }
  rotateOnWorldAxis(t, e) {
    return ls.setFromAxisAngle(t, e), this.quaternion.premultiply(ls), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(wd, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(Cd, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Rd, t);
  }
  translateOnAxis(t, e) {
    return Ed.copy(t).applyQuaternion(this.quaternion), this.position.add(Ed.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(wd, t);
  }
  translateY(t) {
    return this.translateOnAxis(Cd, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Rd, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(Gn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? ma.copy(t) : ma.set(t, e, n);
    let i = this.parent;
    this.updateWorldMatrix(true, false), Js.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Gn.lookAt(Js, ma, this.up) : Gn.lookAt(ma, Js, this.up), this.quaternion.setFromRotationMatrix(Gn), i && (Gn.extractRotation(i.matrixWorld), ls.setFromRotationMatrix(Gn), this.quaternion.premultiply(ls.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
      return this;
    }
    return t === this ? (Rt("Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Id), cs.child = t, this.dispatchEvent(cs), cs.child = null) : Rt("Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    let e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Lg), Ec.child = t, this.dispatchEvent(Ec), Ec.child = null), this;
  }
  removeFromParent() {
    let t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(true, false), Gn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(true, false), Gn.multiply(t.parent.matrixWorld)), t.applyMatrix4(Gn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(false, true), t.dispatchEvent(Id), cs.child = t, this.dispatchEvent(cs), cs.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, i = this.children.length; n < i; n++) {
      let a = this.children[n].getObjectByProperty(t, e);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    let i = this.children;
    for (let r = 0, a = i.length; r < a; r++) i[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(true, false), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Js, t, Ig), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Js, Pg, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(true, false);
    let e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    let e = this.children;
    for (let n = 0, i = e.length; n < i; n++) e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === false) return;
    t(this);
    let e = this.children;
    for (let n = 0, i = e.length; n < i; n++) e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    let e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    let t = this.pivot;
    if (t !== null) {
      let e = t.x, n = t.y, i = t.z, r = this.matrix.elements;
      r[12] += e - r[0] * e - r[4] * n - r[8] * i, r[13] += n - r[1] * e - r[5] * n - r[9] * i, r[14] += i - r[2] * e - r[6] * n - r[10] * i;
    }
    this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, t = true);
    let e = this.children;
    for (let n = 0, i = e.length; n < i; n++) e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e, n = false) {
    let i = this.parent;
    if (t === true && i !== null && i.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || n) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, n = true), e === true) {
      let r = this.children;
      for (let a = 0, o = r.length; a < o; a++) r[a].updateWorldMatrix(false, true, n);
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string", n = {};
    e && (t = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    let i = {};
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === true && (i.castShadow = true), this.receiveShadow === true && (i.receiveShadow = true), this.visible === false && (i.visible = false), this.frustumCulled === false && (i.frustumCulled = false), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder), this.static !== false && (i.static = this.static), Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), this.pivot !== null && (i.pivot = this.pivot.toArray()), this.matrixAutoUpdate === false && (i.matrixAutoUpdate = false), this.morphTargetDictionary !== void 0 && (i.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (i.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.geometryInfo = this._geometryInfo.map((o) => ({ ...o, boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0, boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0 })), i.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), i.availableInstanceIds = this._availableInstanceIds.slice(), i.availableGeometryIds = this._availableGeometryIds.slice(), i.nextIndexStart = this._nextIndexStart, i.nextVertexStart = this._nextVertexStart, i.geometryCount = this._geometryCount, i.maxInstanceCount = this._maxInstanceCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.matricesTexture = this._matricesTexture.toJSON(t), i.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (i.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (i.boundingBox = this.boundingBox.toJSON()));
    function r(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (i.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      i.geometry = r(t.geometries, this.geometry);
      let o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        let l = o.shapes;
        if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
          let d = l[c];
          r(t.shapes, d);
        }
        else r(t.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let o = [];
      for (let l = 0, c = this.material.length; l < c; l++) o.push(r(t.materials, this.material[l]));
      i.material = o;
    } else i.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      i.children = [];
      for (let o = 0; o < this.children.length; o++) i.children.push(this.children[o].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      i.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        let l = this.animations[o];
        i.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      let o = a(t.geometries), l = a(t.materials), c = a(t.textures), h = a(t.images), d = a(t.shapes), u = a(t.skeletons), f = a(t.animations), p = a(t.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), d.length > 0 && (n.shapes = d), u.length > 0 && (n.skeletons = u), f.length > 0 && (n.animations = f), p.length > 0 && (n.nodes = p);
    }
    return n.object = i, n;
    function a(o) {
      let l = [];
      for (let c in o) {
        let h = o[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = true) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.pivot = t.pivot !== null ? t.pivot.clone() : null, this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.static = t.static, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === true) for (let n = 0; n < t.children.length; n++) {
      let i = t.children[n];
      this.add(i.clone());
    }
    return this;
  }
};
re.DEFAULT_UP = new C(0, 1, 0);
re.DEFAULT_MATRIX_AUTO_UPDATE = true;
re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var fi = class extends re {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
};
var Dg = { type: "move" };
var Ls = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new fi(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new fi(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new C(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new C()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new fi(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new C(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new C(), this._grip.eventsEnabled = false), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      let e = this._hand;
      if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
  }
  update(t, e, n) {
    let i = null, r = null, a = null, o = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        a = true;
        for (let _ of t.hand.values()) {
          let g = e.getJointPose(_, n), m = this._getHandJoint(c, _);
          g !== null && (m.matrix.fromArray(g.transform.matrix), m.matrix.decompose(m.position, m.rotation, m.scale), m.matrixWorldNeedsUpdate = true, m.jointRadius = g.radius), m.visible = g !== null;
        }
        let h = c.joints["index-finger-tip"], d = c.joints["thumb-tip"], u = h.position.distanceTo(d.position), f = 0.02, p = 5e-3;
        c.inputState.pinching && u > f + p ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: t.handedness, target: this })) : !c.inputState.pinching && u <= f - p && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: t.handedness, target: this }));
      } else l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = true, r.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = false, r.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = false, l.eventsEnabled && l.dispatchEvent({ type: "gripUpdated", data: t, target: this })));
      o !== null && (i = e.getPose(t.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = true, i.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = false, i.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(Dg)));
    }
    return o !== null && (o.visible = i !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      let n = new fi();
      n.matrixAutoUpdate = false, n.visible = false, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
};
var _p = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
var oi = { h: 0, s: 0, l: 0 };
var ga = { h: 0, s: 0, l: 0 };
function wc(s36, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? s36 + (t - s36) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? s36 + (t - s36) * 6 * (2 / 3 - e) : s36;
}
var St = class {
  constructor(t, e, n) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      let i = t;
      i && i.isColor ? this.copy(i) : typeof i == "number" ? this.setHex(i) : typeof i == "string" && this.setStyle(i);
    } else this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Qe) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, ee.colorSpaceToWorking(this, e), this;
  }
  setRGB(t, e, n, i = ee.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, ee.colorSpaceToWorking(this, i), this;
  }
  setHSL(t, e, n, i = ee.workingColorSpace) {
    if (t = Wu(t, 1), e = Vt(e, 0, 1), n = Vt(n, 0, 1), e === 0) this.r = this.g = this.b = n;
    else {
      let r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = wc(a, r, t + 1 / 3), this.g = wc(a, r, t), this.b = wc(a, r, t - 1 / 3);
    }
    return ee.colorSpaceToWorking(this, i), this;
  }
  setStyle(t, e = Qe) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && ot("Color: Alpha component of " + t + " will be ignored.");
    }
    let i;
    if (i = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r, a = i[1], o = i[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e);
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e);
          break;
        default:
          ot("Color: Unknown color model " + t);
      }
    } else if (i = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      let r = i[1], a = r.length;
      if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
      if (a === 6) return this.setHex(parseInt(r, 16), e);
      ot("Color: Invalid hex color " + t);
    } else if (t && t.length > 0) return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Qe) {
    let n = _p[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : ot("Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Jn(t.r), this.g = Jn(t.g), this.b = Jn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = ws(t.r), this.g = ws(t.g), this.b = ws(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Qe) {
    return ee.workingToColorSpace(Ve.copy(this), t), Math.round(Vt(Ve.r * 255, 0, 255)) * 65536 + Math.round(Vt(Ve.g * 255, 0, 255)) * 256 + Math.round(Vt(Ve.b * 255, 0, 255));
  }
  getHexString(t = Qe) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = ee.workingColorSpace) {
    ee.workingToColorSpace(Ve.copy(this), e);
    let n = Ve.r, i = Ve.g, r = Ve.b, a = Math.max(n, i, r), o = Math.min(n, i, r), l, c, h = (o + a) / 2;
    if (o === a) l = 0, c = 0;
    else {
      let d = a - o;
      switch (c = h <= 0.5 ? d / (a + o) : d / (2 - a - o), a) {
        case n:
          l = (i - r) / d + (i < r ? 6 : 0);
          break;
        case i:
          l = (r - n) / d + 2;
          break;
        case r:
          l = (n - i) / d + 4;
          break;
      }
      l /= 6;
    }
    return t.h = l, t.s = c, t.l = h, t;
  }
  getRGB(t, e = ee.workingColorSpace) {
    return ee.workingToColorSpace(Ve.copy(this), e), t.r = Ve.r, t.g = Ve.g, t.b = Ve.b, t;
  }
  getStyle(t = Qe) {
    ee.workingToColorSpace(Ve.copy(this), t);
    let e = Ve.r, n = Ve.g, i = Ve.b;
    return t !== Qe ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(oi), this.setHSL(oi.h + t, oi.s + e, oi.l + n);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(oi), t.getHSL(ga);
    let n = cr(oi.h, ga.h, e), i = cr(oi.s, ga.s, e), r = cr(oi.l, ga.l, e);
    return this.setHSL(n, i, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    let e = this.r, n = this.g, i = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * i, this.g = r[1] * e + r[4] * n + r[7] * i, this.b = r[2] * e + r[5] * n + r[8] * i, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
};
var Ve = new St();
St.NAMES = _p;
var _o = class s9 {
  constructor(t, e = 1, n = 1e3) {
    this.isFog = true, this.name = "", this.color = new St(t), this.near = e, this.far = n;
  }
  clone() {
    return new s9(this.color, this.near, this.far);
  }
  toJSON() {
    return { type: "Fog", name: this.name, color: this.color.getHex(), near: this.near, far: this.far };
  }
};
var xo = class extends re {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new yn(), this.environmentIntensity = 1, this.environmentRotation = new yn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
};
var _n = new C();
var Hn = new C();
var Cc = new C();
var Wn = new C();
var hs = new C();
var us = new C();
var Pd = new C();
var Rc = new C();
var Ic = new C();
var Pc = new C();
var Lc = new ce();
var Dc = new ce();
var Nc = new ce();
var Cn = class s10 {
  constructor(t = new C(), e = new C(), n = new C()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, i) {
    i.subVectors(n, e), _n.subVectors(t, e), i.cross(_n);
    let r = i.lengthSq();
    return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
  }
  static getBarycoord(t, e, n, i, r) {
    _n.subVectors(i, e), Hn.subVectors(n, e), Cc.subVectors(t, e);
    let a = _n.dot(_n), o = _n.dot(Hn), l = _n.dot(Cc), c = Hn.dot(Hn), h = Hn.dot(Cc), d = a * c - o * o;
    if (d === 0) return r.set(0, 0, 0), null;
    let u = 1 / d, f = (c * l - o * h) * u, p = (a * h - o * l) * u;
    return r.set(1 - f - p, p, f);
  }
  static containsPoint(t, e, n, i) {
    return this.getBarycoord(t, e, n, i, Wn) === null ? false : Wn.x >= 0 && Wn.y >= 0 && Wn.x + Wn.y <= 1;
  }
  static getInterpolation(t, e, n, i, r, a, o, l) {
    return this.getBarycoord(t, e, n, i, Wn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, Wn.x), l.addScaledVector(a, Wn.y), l.addScaledVector(o, Wn.z), l);
  }
  static getInterpolatedAttribute(t, e, n, i, r, a) {
    return Lc.setScalar(0), Dc.setScalar(0), Nc.setScalar(0), Lc.fromBufferAttribute(t, e), Dc.fromBufferAttribute(t, n), Nc.fromBufferAttribute(t, i), a.setScalar(0), a.addScaledVector(Lc, r.x), a.addScaledVector(Dc, r.y), a.addScaledVector(Nc, r.z), a;
  }
  static isFrontFacing(t, e, n, i) {
    return _n.subVectors(n, e), Hn.subVectors(t, e), _n.cross(Hn).dot(i) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, i) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[i]), this;
  }
  setFromAttributeAndIndices(t, e, n, i) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, i), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return _n.subVectors(this.c, this.b), Hn.subVectors(this.a, this.b), _n.cross(Hn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return s10.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return s10.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, i, r) {
    return s10.getInterpolation(t, this.a, this.b, this.c, e, n, i, r);
  }
  containsPoint(t) {
    return s10.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return s10.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    let n = this.a, i = this.b, r = this.c, a, o;
    hs.subVectors(i, n), us.subVectors(r, n), Rc.subVectors(t, n);
    let l = hs.dot(Rc), c = us.dot(Rc);
    if (l <= 0 && c <= 0) return e.copy(n);
    Ic.subVectors(t, i);
    let h = hs.dot(Ic), d = us.dot(Ic);
    if (h >= 0 && d <= h) return e.copy(i);
    let u = l * d - h * c;
    if (u <= 0 && l >= 0 && h <= 0) return a = l / (l - h), e.copy(n).addScaledVector(hs, a);
    Pc.subVectors(t, r);
    let f = hs.dot(Pc), p = us.dot(Pc);
    if (p >= 0 && f <= p) return e.copy(r);
    let _ = f * c - l * p;
    if (_ <= 0 && c >= 0 && p <= 0) return o = c / (c - p), e.copy(n).addScaledVector(us, o);
    let g = h * p - f * d;
    if (g <= 0 && d - h >= 0 && f - p >= 0) return Pd.subVectors(r, i), o = (d - h) / (d - h + (f - p)), e.copy(i).addScaledVector(Pd, o);
    let m = 1 / (g + _ + u);
    return a = _ * m, o = u * m, e.copy(n).addScaledVector(hs, a).addScaledVector(us, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
};
var Ue = class {
  constructor(t = new C(1 / 0, 1 / 0, 1 / 0), e = new C(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3) this.expandByPoint(xn.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++) this.expandByPoint(xn.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    let n = xn.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t, e = false) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = false) {
    t.updateWorldMatrix(false, false);
    let n = t.geometry;
    if (n !== void 0) {
      let r = n.getAttribute("position");
      if (e === true && r !== void 0 && t.isInstancedMesh !== true) for (let a = 0, o = r.count; a < o; a++) t.isMesh === true ? t.getVertexPosition(a, xn) : xn.fromBufferAttribute(r, a), xn.applyMatrix4(t.matrixWorld), this.expandByPoint(xn);
      else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), _a.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), _a.copy(n.boundingBox)), _a.applyMatrix4(t.matrixWorld), this.union(_a);
    }
    let i = t.children;
    for (let r = 0, a = i.length; r < a; r++) this.expandByObject(i[r], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, xn), xn.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty()) return false;
    this.getCenter($s), xa.subVectors(this.max, $s), ds.subVectors(t.a, $s), fs.subVectors(t.b, $s), ps.subVectors(t.c, $s), li.subVectors(fs, ds), ci.subVectors(ps, fs), Ei.subVectors(ds, ps);
    let e = [0, -li.z, li.y, 0, -ci.z, ci.y, 0, -Ei.z, Ei.y, li.z, 0, -li.x, ci.z, 0, -ci.x, Ei.z, 0, -Ei.x, -li.y, li.x, 0, -ci.y, ci.x, 0, -Ei.y, Ei.x, 0];
    return !Uc(e, ds, fs, ps, xa) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Uc(e, ds, fs, ps, xa)) ? false : (va.crossVectors(li, ci), e = [va.x, va.y, va.z], Uc(e, ds, fs, ps, xa));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, xn).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(xn).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Xn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Xn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Xn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Xn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Xn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Xn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Xn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Xn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Xn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(t) {
    return this.min.fromArray(t.min), this.max.fromArray(t.max), this;
  }
};
var Xn = [new C(), new C(), new C(), new C(), new C(), new C(), new C(), new C()];
var xn = new C();
var _a = new Ue();
var ds = new C();
var fs = new C();
var ps = new C();
var li = new C();
var ci = new C();
var Ei = new C();
var $s = new C();
var xa = new C();
var va = new C();
var wi = new C();
function Uc(s36, t, e, n, i) {
  for (let r = 0, a = s36.length - 3; r <= a; r += 3) {
    wi.fromArray(s36, r);
    let o = i.x * Math.abs(wi.x) + i.y * Math.abs(wi.y) + i.z * Math.abs(wi.z), l = t.dot(wi), c = e.dot(wi), h = n.dot(wi);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o) return false;
  }
  return true;
}
var Zn = Ng();
function Ng() {
  let s36 = new ArrayBuffer(4), t = new Float32Array(s36), e = new Uint32Array(s36), n = new Uint32Array(512), i = new Uint32Array(512);
  for (let l = 0; l < 256; ++l) {
    let c = l - 127;
    c < -27 ? (n[l] = 0, n[l | 256] = 32768, i[l] = 24, i[l | 256] = 24) : c < -14 ? (n[l] = 1024 >> -c - 14, n[l | 256] = 1024 >> -c - 14 | 32768, i[l] = -c - 1, i[l | 256] = -c - 1) : c <= 15 ? (n[l] = c + 15 << 10, n[l | 256] = c + 15 << 10 | 32768, i[l] = 13, i[l | 256] = 13) : c < 128 ? (n[l] = 31744, n[l | 256] = 64512, i[l] = 24, i[l | 256] = 24) : (n[l] = 31744, n[l | 256] = 64512, i[l] = 13, i[l | 256] = 13);
  }
  let r = new Uint32Array(2048), a = new Uint32Array(64), o = new Uint32Array(64);
  for (let l = 1; l < 1024; ++l) {
    let c = l << 13, h = 0;
    for (; (c & 8388608) === 0; ) c <<= 1, h -= 8388608;
    c &= -8388609, h += 947912704, r[l] = c | h;
  }
  for (let l = 1024; l < 2048; ++l) r[l] = 939524096 + (l - 1024 << 13);
  for (let l = 1; l < 31; ++l) a[l] = l << 23;
  a[31] = 1199570944, a[32] = 2147483648;
  for (let l = 33; l < 63; ++l) a[l] = 2147483648 + (l - 32 << 23);
  a[63] = 3347054592;
  for (let l = 1; l < 64; ++l) l !== 32 && (o[l] = 1024);
  return { floatView: t, uint32View: e, baseTable: n, shiftTable: i, mantissaTable: r, exponentTable: a, offsetTable: o };
}
var Ce = new C();
var ya = new Q();
var Ug = 0;
var oe = class extends hn {
  constructor(t, e, n = false) {
    if (super(), Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: Ug++ }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = xr, this.updateRanges = [], this.gpuType = qe, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let i = 0, r = this.itemSize; i < r; i++) this.array[t + i] = e.array[n + i];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2) for (let e = 0, n = this.count; e < n; e++) ya.fromBufferAttribute(this, e), ya.applyMatrix3(t), this.setXY(e, ya.x, ya.y);
    else if (this.itemSize === 3) for (let e = 0, n = this.count; e < n; e++) Ce.fromBufferAttribute(this, e), Ce.applyMatrix3(t), this.setXYZ(e, Ce.x, Ce.y, Ce.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++) Ce.fromBufferAttribute(this, e), Ce.applyMatrix4(t), this.setXYZ(e, Ce.x, Ce.y, Ce.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++) Ce.fromBufferAttribute(this, e), Ce.applyNormalMatrix(t), this.setXYZ(e, Ce.x, Ce.y, Ce.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++) Ce.fromBufferAttribute(this, e), Ce.transformDirection(t), this.setXYZ(e, Ce.x, Ce.y, Ce.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = Xe(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = $t(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Xe(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = $t(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Xe(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = $t(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Xe(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = $t(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Xe(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = $t(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = $t(e, this.array), n = $t(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t *= this.itemSize, this.normalized && (e = $t(e, this.array), n = $t(n, this.array), i = $t(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t *= this.itemSize, this.normalized && (e = $t(e, this.array), n = $t(n, this.array), i = $t(i, this.array), r = $t(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let t = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (t.name = this.name), this.usage !== xr && (t.usage = this.usage), t;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
};
var Mr = class extends oe {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
};
var Sr = class extends oe {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
};
var Tt = class extends oe {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
};
var Fg = new Ue();
var Ks = new C();
var Fc = new C();
var Ie = class {
  constructor(t = new C(), e = -1) {
    this.isSphere = true, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    let n = this.center;
    e !== void 0 ? n.copy(e) : Fg.setFromPoints(t).getCenter(n);
    let i = 0;
    for (let r = 0, a = t.length; r < a; r++) i = Math.max(i, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(i), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    let e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    let n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
    Ks.subVectors(t, this.center);
    let e = Ks.lengthSq();
    if (e > this.radius * this.radius) {
      let n = Math.sqrt(e), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(Ks, i / n), this.radius += i;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === true ? this.radius = Math.max(this.radius, t.radius) : (Fc.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Ks.copy(t.center).add(Fc)), this.expandByPoint(Ks.copy(t.center).sub(Fc))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(t) {
    return this.radius = t.radius, this.center.fromArray(t.center), this;
  }
};
var Og = 0;
var fn = new Ht();
var Oc = new re();
var ms = new C();
var on = new Ue();
var Qs = new Ue();
var Ne = new C();
var Yt = class s11 extends hn {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: Og++ }), this.uuid = cn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = false;
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (ig(t) ? Sr : Mr)(t, 1) : this.index = t, this;
  }
  setIndirect(t, e = 0) {
    return this.indirect = t, this.indirectOffset = e, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({ start: t, count: e, materialIndex: n });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    let e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = true);
    let n = this.attributes.normal;
    if (n !== void 0) {
      let r = new Xt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = true;
    }
    let i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(t), i.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = true, this;
  }
  applyQuaternion(t) {
    return fn.makeRotationFromQuaternion(t), this.applyMatrix4(fn), this;
  }
  rotateX(t) {
    return fn.makeRotationX(t), this.applyMatrix4(fn), this;
  }
  rotateY(t) {
    return fn.makeRotationY(t), this.applyMatrix4(fn), this;
  }
  rotateZ(t) {
    return fn.makeRotationZ(t), this.applyMatrix4(fn), this;
  }
  translate(t, e, n) {
    return fn.makeTranslation(t, e, n), this.applyMatrix4(fn), this;
  }
  scale(t, e, n) {
    return fn.makeScale(t, e, n), this.applyMatrix4(fn), this;
  }
  lookAt(t) {
    return Oc.lookAt(t), Oc.updateMatrix(), this.applyMatrix4(Oc.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ms).negate(), this.translate(ms.x, ms.y, ms.z), this;
  }
  setFromPoints(t) {
    let e = this.getAttribute("position");
    if (e === void 0) {
      let n = [];
      for (let i = 0, r = t.length; i < r; i++) {
        let a = t[i];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new Tt(n, 3));
    } else {
      let n = Math.min(t.length, e.count);
      for (let i = 0; i < n; i++) {
        let r = t[i];
        e.setXYZ(i, r.x, r.y, r.z || 0);
      }
      t.length > e.count && ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Ue());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new C(-1 / 0, -1 / 0, -1 / 0), new C(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e) for (let n = 0, i = e.length; n < i; n++) {
        let r = e[n];
        on.setFromBufferAttribute(r), this.morphTargetsRelative ? (Ne.addVectors(this.boundingBox.min, on.min), this.boundingBox.expandByPoint(Ne), Ne.addVectors(this.boundingBox.max, on.max), this.boundingBox.expandByPoint(Ne)) : (this.boundingBox.expandByPoint(on.min), this.boundingBox.expandByPoint(on.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Ie());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new C(), 1 / 0);
      return;
    }
    if (t) {
      let n = this.boundingSphere.center;
      if (on.setFromBufferAttribute(t), e) for (let r = 0, a = e.length; r < a; r++) {
        let o = e[r];
        Qs.setFromBufferAttribute(o), this.morphTargetsRelative ? (Ne.addVectors(on.min, Qs.min), on.expandByPoint(Ne), Ne.addVectors(on.max, Qs.max), on.expandByPoint(Ne)) : (on.expandByPoint(Qs.min), on.expandByPoint(Qs.max));
      }
      on.getCenter(n);
      let i = 0;
      for (let r = 0, a = t.count; r < a; r++) Ne.fromBufferAttribute(t, r), i = Math.max(i, n.distanceToSquared(Ne));
      if (e) for (let r = 0, a = e.length; r < a; r++) {
        let o = e[r], l = this.morphTargetsRelative;
        for (let c = 0, h = o.count; c < h; c++) Ne.fromBufferAttribute(o, c), l && (ms.fromBufferAttribute(t, c), Ne.add(ms)), i = Math.max(i, n.distanceToSquared(Ne));
      }
      this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    let t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let n = e.position, i = e.normal, r = e.uv, a = this.getAttribute("tangent");
    (a === void 0 || a.count !== n.count) && (a = new oe(new Float32Array(4 * n.count), 4), this.setAttribute("tangent", a));
    let o = [], l = [];
    for (let x = 0; x < n.count; x++) o[x] = new C(), l[x] = new C();
    let c = new C(), h = new C(), d = new C(), u = new Q(), f = new Q(), p = new Q(), _ = new C(), g = new C();
    function m(x, A, I) {
      c.fromBufferAttribute(n, x), h.fromBufferAttribute(n, A), d.fromBufferAttribute(n, I), u.fromBufferAttribute(r, x), f.fromBufferAttribute(r, A), p.fromBufferAttribute(r, I), h.sub(c), d.sub(c), f.sub(u), p.sub(u);
      let P = 1 / (f.x * p.y - p.x * f.y);
      isFinite(P) && (_.copy(h).multiplyScalar(p.y).addScaledVector(d, -f.y).multiplyScalar(P), g.copy(d).multiplyScalar(f.x).addScaledVector(h, -p.x).multiplyScalar(P), o[x].add(_), o[A].add(_), o[I].add(_), l[x].add(g), l[A].add(g), l[I].add(g));
    }
    let M = this.groups;
    M.length === 0 && (M = [{ start: 0, count: t.count }]);
    for (let x = 0, A = M.length; x < A; ++x) {
      let I = M[x], P = I.start, N = I.count;
      for (let H = P, X = P + N; H < X; H += 3) m(t.getX(H + 0), t.getX(H + 1), t.getX(H + 2));
    }
    let S = new C(), v = new C(), E = new C(), T = new C();
    function R(x) {
      E.fromBufferAttribute(i, x), T.copy(E);
      let A = o[x];
      S.copy(A), S.sub(E.multiplyScalar(E.dot(A))).normalize(), v.crossVectors(T, A);
      let P = v.dot(l[x]) < 0 ? -1 : 1;
      a.setXYZW(x, S.x, S.y, S.z, P);
    }
    for (let x = 0, A = M.length; x < A; ++x) {
      let I = M[x], P = I.start, N = I.count;
      for (let H = P, X = P + N; H < X; H += 3) R(t.getX(H + 0)), R(t.getX(H + 1)), R(t.getX(H + 2));
    }
    this._transformed = true;
  }
  computeVertexNormals() {
    let t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0 || n.count !== e.count) n = new oe(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else for (let u = 0, f = n.count; u < f; u++) n.setXYZ(u, 0, 0, 0);
      let i = new C(), r = new C(), a = new C(), o = new C(), l = new C(), c = new C(), h = new C(), d = new C();
      if (t) for (let u = 0, f = t.count; u < f; u += 3) {
        let p = t.getX(u + 0), _ = t.getX(u + 1), g = t.getX(u + 2);
        i.fromBufferAttribute(e, p), r.fromBufferAttribute(e, _), a.fromBufferAttribute(e, g), h.subVectors(a, r), d.subVectors(i, r), h.cross(d), o.fromBufferAttribute(n, p), l.fromBufferAttribute(n, _), c.fromBufferAttribute(n, g), o.add(h), l.add(h), c.add(h), n.setXYZ(p, o.x, o.y, o.z), n.setXYZ(_, l.x, l.y, l.z), n.setXYZ(g, c.x, c.y, c.z);
      }
      else for (let u = 0, f = e.count; u < f; u += 3) i.fromBufferAttribute(e, u + 0), r.fromBufferAttribute(e, u + 1), a.fromBufferAttribute(e, u + 2), h.subVectors(a, r), d.subVectors(i, r), h.cross(d), n.setXYZ(u + 0, h.x, h.y, h.z), n.setXYZ(u + 1, h.x, h.y, h.z), n.setXYZ(u + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++) Ne.fromBufferAttribute(t, e), Ne.normalize(), t.setXYZ(e, Ne.x, Ne.y, Ne.z);
  }
  toNonIndexed() {
    function t(o, l) {
      let c = o.array, h = o.itemSize, d = o.normalized, u = new c.constructor(l.length * h), f = 0, p = 0;
      for (let _ = 0, g = l.length; _ < g; _++) {
        o.isInterleavedBufferAttribute ? f = l[_] * o.data.stride + o.offset : f = l[_] * h;
        for (let m = 0; m < h; m++) u[p++] = c[f++];
      }
      return new oe(u, h, d);
    }
    if (this.index === null) return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let e = new s11(), n = this.index.array, i = this.attributes;
    for (let o in i) {
      let l = i[o], c = t(l, n);
      e.setAttribute(o, c);
    }
    let r = this.morphAttributes;
    for (let o in r) {
      let l = [], c = r[o];
      for (let h = 0, d = c.length; h < d; h++) {
        let u = c[h], f = t(u, n);
        l.push(f);
      }
      e.morphAttributes[o] = l;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    let a = this.groups;
    for (let o = 0, l = a.length; o < l; o++) {
      let c = a[o];
      e.addGroup(c.start, c.count, c.materialIndex);
    }
    return e;
  }
  toJSON() {
    let t = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (t.uuid = this.uuid, t.type = this.parameters !== void 0 && this._transformed === true ? "BufferGeometry" : this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0 && this._transformed !== true) {
      let l = this.parameters;
      for (let c in l) l[c] !== void 0 && (t[c] = l[c]);
      return t;
    }
    t.data = { attributes: {} };
    let e = this.index;
    e !== null && (t.data.index = { type: e.array.constructor.name, array: Array.prototype.slice.call(e.array) });
    let n = this.attributes;
    for (let l in n) {
      let c = n[l];
      t.data.attributes[l] = c.toJSON(t.data);
    }
    let i = {}, r = false;
    for (let l in this.morphAttributes) {
      let c = this.morphAttributes[l], h = [];
      for (let d = 0, u = c.length; d < u; d++) {
        let f = c[d];
        h.push(f.toJSON(t.data));
      }
      h.length > 0 && (i[l] = h, r = true);
    }
    r && (t.data.morphAttributes = i, t.data.morphTargetsRelative = this.morphTargetsRelative);
    let a = this.groups;
    a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
    let o = this.boundingSphere;
    return o !== null && (t.data.boundingSphere = o.toJSON()), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let e = {};
    this.name = t.name;
    let n = t.index;
    n !== null && this.setIndex(n.clone());
    let i = t.attributes;
    for (let c in i) {
      let h = i[c];
      this.setAttribute(c, h.clone(e));
    }
    let r = t.morphAttributes;
    for (let c in r) {
      let h = [], d = r[c];
      for (let u = 0, f = d.length; u < f; u++) h.push(d[u].clone(e));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    let a = t.groups;
    for (let c = 0, h = a.length; c < h; c++) {
      let d = a[c];
      this.addGroup(d.start, d.count, d.materialIndex);
    }
    let o = t.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    let l = t.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this._transformed = t._transformed, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
};
var Ds = class {
  constructor(t, e) {
    this.isInterleavedBuffer = true, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = xr, this.updateRanges = [], this.version = 0, this.uuid = cn();
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
  }
  copyAt(t, e, n) {
    t *= this.stride, n *= e.stride;
    for (let i = 0, r = this.stride; i < r; i++) this.array[t + i] = e.array[n + i];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = cn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    let e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = cn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
  }
};
var We = new C();
var Yi = class s12 {
  constructor(t, e, n, i = false) {
    this.isInterleavedBufferAttribute = true, this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = i;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(t) {
    this.data.needsUpdate = t;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.data.count; e < n; e++) We.fromBufferAttribute(this, e), We.applyMatrix4(t), this.setXYZ(e, We.x, We.y, We.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++) We.fromBufferAttribute(this, e), We.applyNormalMatrix(t), this.setXYZ(e, We.x, We.y, We.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++) We.fromBufferAttribute(this, e), We.transformDirection(t), this.setXYZ(e, We.x, We.y, We.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = Xe(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = $t(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = $t(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = $t(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = $t(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = $t(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = Xe(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = Xe(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = Xe(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = Xe(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = $t(e, this.array), n = $t(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = $t(e, this.array), n = $t(n, this.array), i = $t(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = $t(e, this.array), n = $t(n, this.array), i = $t(i, this.array), r = $t(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this.data.array[t + 3] = r, this;
  }
  clone(t) {
    if (t === void 0) {
      vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      let e = [];
      for (let n = 0; n < this.count; n++) {
        let i = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[i + r]);
      }
      return new oe(new this.array.constructor(e), this.itemSize, this.normalized);
    } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new s12(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      let e = [];
      for (let n = 0; n < this.count; n++) {
        let i = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[i + r]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: e, normalized: this.normalized };
    } else return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
};
var Bg = 0;
var Pe = class extends hn {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: Bg++ }), this.uuid = cn(), this.name = "", this.type = "Material", this.blending = Hi, this.side = $n, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = so, this.blendDst = ro, this.blendEquation = mi, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new St(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Wi, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = lh, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Bi, this.stencilZFail = Bi, this.stencilZPass = Bi, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0) for (let e in t) {
      let n = t[e];
      if (n === void 0) {
        ot(`Material: parameter '${e}' has value of undefined.`);
        continue;
      }
      let i = this[e];
      if (i === void 0) {
        ot(`Material: '${e}' is not a property of THREE.${this.type}.`);
        continue;
      }
      i && i.isColor ? i.set(n) : i && i.isVector2 && n && n.isVector2 || i && i.isEuler && n && n.isEuler || i && i.isVector3 && n && n.isVector3 ? i.copy(n) : this[e] = n;
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    e && (t = { textures: {}, images: {} });
    let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(t).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== Hi && (n.blending = this.blending), this.side !== $n && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== so && (n.blendSrc = this.blendSrc), this.blendDst !== ro && (n.blendDst = this.blendDst), this.blendEquation !== mi && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== Wi && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite), this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== lh && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== Bi && (n.stencilFail = this.stencilFail), this.stencilZFail !== Bi && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== Bi && (n.stencilZPass = this.stencilZPass), this.stencilWrite === true && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === true && (n.polygonOffset = true), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === true && (n.dithering = true), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === true && (n.alphaHash = true), this.alphaToCoverage === true && (n.alphaToCoverage = true), this.premultipliedAlpha === true && (n.premultipliedAlpha = true), this.forceSinglePass === true && (n.forceSinglePass = true), this.allowOverride === false && (n.allowOverride = false), this.wireframe === true && (n.wireframe = true), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (n.flatShading = true), this.visible === false && (n.visible = false), this.toneMapped === false && (n.toneMapped = false), this.fog === false && (n.fog = false), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function i(r) {
      let a = [];
      for (let o in r) {
        let l = r[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (e) {
      let r = i(t.textures), a = i(t.images);
      r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
    }
    return n;
  }
  fromJSON(t, e) {
    if (t.uuid !== void 0 && (this.uuid = t.uuid), t.name !== void 0 && (this.name = t.name), t.color !== void 0 && this.color !== void 0 && this.color.setHex(t.color), t.roughness !== void 0 && (this.roughness = t.roughness), t.metalness !== void 0 && (this.metalness = t.metalness), t.sheen !== void 0 && (this.sheen = t.sheen), t.sheenColor !== void 0 && (this.sheenColor = new St().setHex(t.sheenColor)), t.sheenRoughness !== void 0 && (this.sheenRoughness = t.sheenRoughness), t.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(t.emissive), t.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(t.specular), t.specularIntensity !== void 0 && (this.specularIntensity = t.specularIntensity), t.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(t.specularColor), t.shininess !== void 0 && (this.shininess = t.shininess), t.clearcoat !== void 0 && (this.clearcoat = t.clearcoat), t.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = t.clearcoatRoughness), t.dispersion !== void 0 && (this.dispersion = t.dispersion), t.iridescence !== void 0 && (this.iridescence = t.iridescence), t.iridescenceIOR !== void 0 && (this.iridescenceIOR = t.iridescenceIOR), t.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessRange = t.iridescenceThicknessRange), t.transmission !== void 0 && (this.transmission = t.transmission), t.thickness !== void 0 && (this.thickness = t.thickness), t.attenuationDistance !== void 0 && (this.attenuationDistance = t.attenuationDistance), t.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(t.attenuationColor), t.anisotropy !== void 0 && (this.anisotropy = t.anisotropy), t.anisotropyRotation !== void 0 && (this.anisotropyRotation = t.anisotropyRotation), t.fog !== void 0 && (this.fog = t.fog), t.flatShading !== void 0 && (this.flatShading = t.flatShading), t.blending !== void 0 && (this.blending = t.blending), t.combine !== void 0 && (this.combine = t.combine), t.side !== void 0 && (this.side = t.side), t.shadowSide !== void 0 && (this.shadowSide = t.shadowSide), t.opacity !== void 0 && (this.opacity = t.opacity), t.transparent !== void 0 && (this.transparent = t.transparent), t.alphaTest !== void 0 && (this.alphaTest = t.alphaTest), t.alphaHash !== void 0 && (this.alphaHash = t.alphaHash), t.depthFunc !== void 0 && (this.depthFunc = t.depthFunc), t.depthTest !== void 0 && (this.depthTest = t.depthTest), t.depthWrite !== void 0 && (this.depthWrite = t.depthWrite), t.colorWrite !== void 0 && (this.colorWrite = t.colorWrite), t.blendSrc !== void 0 && (this.blendSrc = t.blendSrc), t.blendDst !== void 0 && (this.blendDst = t.blendDst), t.blendEquation !== void 0 && (this.blendEquation = t.blendEquation), t.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = t.blendSrcAlpha), t.blendDstAlpha !== void 0 && (this.blendDstAlpha = t.blendDstAlpha), t.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = t.blendEquationAlpha), t.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(t.blendColor), t.blendAlpha !== void 0 && (this.blendAlpha = t.blendAlpha), t.stencilWriteMask !== void 0 && (this.stencilWriteMask = t.stencilWriteMask), t.stencilFunc !== void 0 && (this.stencilFunc = t.stencilFunc), t.stencilRef !== void 0 && (this.stencilRef = t.stencilRef), t.stencilFuncMask !== void 0 && (this.stencilFuncMask = t.stencilFuncMask), t.stencilFail !== void 0 && (this.stencilFail = t.stencilFail), t.stencilZFail !== void 0 && (this.stencilZFail = t.stencilZFail), t.stencilZPass !== void 0 && (this.stencilZPass = t.stencilZPass), t.stencilWrite !== void 0 && (this.stencilWrite = t.stencilWrite), t.wireframe !== void 0 && (this.wireframe = t.wireframe), t.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = t.wireframeLinewidth), t.wireframeLinecap !== void 0 && (this.wireframeLinecap = t.wireframeLinecap), t.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = t.wireframeLinejoin), t.rotation !== void 0 && (this.rotation = t.rotation), t.linewidth !== void 0 && (this.linewidth = t.linewidth), t.dashSize !== void 0 && (this.dashSize = t.dashSize), t.gapSize !== void 0 && (this.gapSize = t.gapSize), t.scale !== void 0 && (this.scale = t.scale), t.polygonOffset !== void 0 && (this.polygonOffset = t.polygonOffset), t.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = t.polygonOffsetFactor), t.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = t.polygonOffsetUnits), t.dithering !== void 0 && (this.dithering = t.dithering), t.alphaToCoverage !== void 0 && (this.alphaToCoverage = t.alphaToCoverage), t.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = t.premultipliedAlpha), t.forceSinglePass !== void 0 && (this.forceSinglePass = t.forceSinglePass), t.allowOverride !== void 0 && (this.allowOverride = t.allowOverride), t.visible !== void 0 && (this.visible = t.visible), t.toneMapped !== void 0 && (this.toneMapped = t.toneMapped), t.userData !== void 0 && (this.userData = t.userData), t.vertexColors !== void 0 && (typeof t.vertexColors == "number" ? this.vertexColors = t.vertexColors > 0 : this.vertexColors = t.vertexColors), t.size !== void 0 && (this.size = t.size), t.sizeAttenuation !== void 0 && (this.sizeAttenuation = t.sizeAttenuation), t.map !== void 0 && (this.map = e[t.map] || null), t.matcap !== void 0 && (this.matcap = e[t.matcap] || null), t.alphaMap !== void 0 && (this.alphaMap = e[t.alphaMap] || null), t.bumpMap !== void 0 && (this.bumpMap = e[t.bumpMap] || null), t.bumpScale !== void 0 && (this.bumpScale = t.bumpScale), t.normalMap !== void 0 && (this.normalMap = e[t.normalMap] || null), t.normalMapType !== void 0 && (this.normalMapType = t.normalMapType), t.normalScale !== void 0) {
      let n = t.normalScale;
      Array.isArray(n) === false && (n = [n, n]), this.normalScale = new Q().fromArray(n);
    }
    return t.displacementMap !== void 0 && (this.displacementMap = e[t.displacementMap] || null), t.displacementScale !== void 0 && (this.displacementScale = t.displacementScale), t.displacementBias !== void 0 && (this.displacementBias = t.displacementBias), t.roughnessMap !== void 0 && (this.roughnessMap = e[t.roughnessMap] || null), t.metalnessMap !== void 0 && (this.metalnessMap = e[t.metalnessMap] || null), t.emissiveMap !== void 0 && (this.emissiveMap = e[t.emissiveMap] || null), t.emissiveIntensity !== void 0 && (this.emissiveIntensity = t.emissiveIntensity), t.specularMap !== void 0 && (this.specularMap = e[t.specularMap] || null), t.specularIntensityMap !== void 0 && (this.specularIntensityMap = e[t.specularIntensityMap] || null), t.specularColorMap !== void 0 && (this.specularColorMap = e[t.specularColorMap] || null), t.envMap !== void 0 && (this.envMap = e[t.envMap] || null), t.envMapRotation !== void 0 && this.envMapRotation.fromArray(t.envMapRotation), t.envMapIntensity !== void 0 && (this.envMapIntensity = t.envMapIntensity), t.reflectivity !== void 0 && (this.reflectivity = t.reflectivity), t.refractionRatio !== void 0 && (this.refractionRatio = t.refractionRatio), t.lightMap !== void 0 && (this.lightMap = e[t.lightMap] || null), t.lightMapIntensity !== void 0 && (this.lightMapIntensity = t.lightMapIntensity), t.aoMap !== void 0 && (this.aoMap = e[t.aoMap] || null), t.aoMapIntensity !== void 0 && (this.aoMapIntensity = t.aoMapIntensity), t.gradientMap !== void 0 && (this.gradientMap = e[t.gradientMap] || null), t.clearcoatMap !== void 0 && (this.clearcoatMap = e[t.clearcoatMap] || null), t.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = e[t.clearcoatRoughnessMap] || null), t.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = e[t.clearcoatNormalMap] || null), t.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new Q().fromArray(t.clearcoatNormalScale)), t.iridescenceMap !== void 0 && (this.iridescenceMap = e[t.iridescenceMap] || null), t.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = e[t.iridescenceThicknessMap] || null), t.transmissionMap !== void 0 && (this.transmissionMap = e[t.transmissionMap] || null), t.thicknessMap !== void 0 && (this.thicknessMap = e[t.thicknessMap] || null), t.anisotropyMap !== void 0 && (this.anisotropyMap = e[t.anisotropyMap] || null), t.sheenColorMap !== void 0 && (this.sheenColorMap = e[t.sheenColorMap] || null), t.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = e[t.sheenRoughnessMap] || null), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    let e = t.clippingPlanes, n = null;
    if (e !== null) {
      let i = e.length;
      n = new Array(i);
      for (let r = 0; r !== i; ++r) n[r] = e[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.allowOverride = t.allowOverride, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
};
var br = class extends Pe {
  constructor(t) {
    super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new St(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
};
var gs;
var js = new C();
var _s = new C();
var xs = new C();
var vs = new Q();
var tr = new Q();
var xp = new Ht();
var Ma = new C();
var er = new C();
var Sa = new C();
var Ld = new Q();
var Bc = new Q();
var Dd = new Q();
var vo = class extends re {
  constructor(t = new br()) {
    if (super(), this.isSprite = true, this.type = "Sprite", gs === void 0) {
      gs = new Yt();
      let e = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), n = new Ds(e, 5);
      gs.setIndex([0, 1, 2, 0, 2, 3]), gs.setAttribute("position", new Yi(n, 3, 0, false)), gs.setAttribute("uv", new Yi(n, 2, 3, false));
    }
    this.geometry = gs, this.material = t, this.center = new Q(0.5, 0.5), this.count = 1;
  }
  raycast(t, e) {
    t.camera === null && Rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), _s.setFromMatrixScale(this.matrixWorld), xp.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), xs.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && _s.multiplyScalar(-xs.z);
    let n = this.material.rotation, i, r;
    n !== 0 && (r = Math.cos(n), i = Math.sin(n));
    let a = this.center;
    ba(Ma.set(-0.5, -0.5, 0), xs, a, _s, i, r), ba(er.set(0.5, -0.5, 0), xs, a, _s, i, r), ba(Sa.set(0.5, 0.5, 0), xs, a, _s, i, r), Ld.set(0, 0), Bc.set(1, 0), Dd.set(1, 1);
    let o = t.ray.intersectTriangle(Ma, er, Sa, false, js);
    if (o === null && (ba(er.set(-0.5, 0.5, 0), xs, a, _s, i, r), Bc.set(0, 1), o = t.ray.intersectTriangle(Ma, Sa, er, false, js), o === null)) return;
    let l = t.ray.origin.distanceTo(js);
    l < t.near || l > t.far || e.push({ distance: l, point: js.clone(), uv: Cn.getInterpolation(js, Ma, er, Sa, Ld, Bc, Dd, new Q()), face: null, object: this });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
};
function ba(s36, t, e, n, i, r) {
  vs.subVectors(s36, e).addScalar(0.5).multiply(n), i !== void 0 ? (tr.x = r * vs.x - i * vs.y, tr.y = i * vs.x + r * vs.y) : tr.copy(vs), s36.copy(t), s36.x += tr.x, s36.y += tr.y, s36.applyMatrix4(xp);
}
var Ta = new C();
var Nd = new C();
var qn = new C();
var zc = new C();
var Aa = new C();
var hi = new C();
var Vc = new C();
var Ea = new C();
var kc = new C();
var _i = class {
  constructor(t = new C(), e = new C(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, qn)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    let n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    let e = qn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (qn.copy(this.origin).addScaledVector(this.direction, e), qn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, i) {
    zc.copy(t).add(e).multiplyScalar(0.5), Aa.copy(e).sub(t).normalize(), hi.copy(this.origin).sub(zc);
    let r = t.distanceTo(e) * 0.5, a = -this.direction.dot(Aa), o = hi.dot(this.direction), l = -hi.dot(Aa), c = hi.lengthSq(), h = Math.abs(1 - a * a), d, u, f, p;
    if (h > 0) if (d = a * l - o, u = a * o - l, p = r * h, d >= 0) if (u >= -p) if (u <= p) {
      let _ = 1 / h;
      d *= _, u *= _, f = d * (d + a * u + 2 * o) + u * (a * d + u + 2 * l) + c;
    } else u = r, d = Math.max(0, -(a * u + o)), f = -d * d + u * (u + 2 * l) + c;
    else u = -r, d = Math.max(0, -(a * u + o)), f = -d * d + u * (u + 2 * l) + c;
    else u <= -p ? (d = Math.max(0, -(-a * r + o)), u = d > 0 ? -r : Math.min(Math.max(-r, -l), r), f = -d * d + u * (u + 2 * l) + c) : u <= p ? (d = 0, u = Math.min(Math.max(-r, -l), r), f = u * (u + 2 * l) + c) : (d = Math.max(0, -(a * r + o)), u = d > 0 ? r : Math.min(Math.max(-r, -l), r), f = -d * d + u * (u + 2 * l) + c);
    else u = a > 0 ? -r : r, d = Math.max(0, -(a * u + o)), f = -d * d + u * (u + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, d), i && i.copy(zc).addScaledVector(Aa, u), f;
  }
  intersectSphere(t, e) {
    qn.subVectors(t.center, this.origin);
    let n = qn.dot(this.direction), i = qn.dot(qn) - n * n, r = t.radius * t.radius;
    if (i > r) return null;
    let a = Math.sqrt(r - i), o = n - a, l = n + a;
    return l < 0 ? null : o < 0 ? this.at(l, e) : this.at(o, e);
  }
  intersectsSphere(t) {
    return t.radius < 0 ? false : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    let e = t.normal.dot(this.direction);
    if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    let n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    let n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    let e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, i, r, a, o, l, c = 1 / this.direction.x, h = 1 / this.direction.y, d = 1 / this.direction.z, u = this.origin;
    return c >= 0 ? (n = (t.min.x - u.x) * c, i = (t.max.x - u.x) * c) : (n = (t.max.x - u.x) * c, i = (t.min.x - u.x) * c), h >= 0 ? (r = (t.min.y - u.y) * h, a = (t.max.y - u.y) * h) : (r = (t.max.y - u.y) * h, a = (t.min.y - u.y) * h), n > a || r > i || ((r > n || isNaN(n)) && (n = r), (a < i || isNaN(i)) && (i = a), d >= 0 ? (o = (t.min.z - u.z) * d, l = (t.max.z - u.z) * d) : (o = (t.max.z - u.z) * d, l = (t.min.z - u.z) * d), n > l || o > i) || ((o > n || n !== n) && (n = o), (l < i || i !== i) && (i = l), i < 0) ? null : this.at(n >= 0 ? n : i, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, qn) !== null;
  }
  intersectTriangle(t, e, n, i, r) {
    Vc.subVectors(e, t), Ea.subVectors(n, t), kc.crossVectors(Vc, Ea);
    let a = this.direction.dot(kc), o;
    if (a > 0) {
      if (i) return null;
      o = 1;
    } else if (a < 0) o = -1, a = -a;
    else return null;
    hi.subVectors(this.origin, t);
    let l = o * this.direction.dot(Ea.crossVectors(hi, Ea));
    if (l < 0) return null;
    let c = o * this.direction.dot(Vc.cross(hi));
    if (c < 0 || l + c > a) return null;
    let h = -o * hi.dot(kc);
    return h < 0 ? null : this.at(h / a, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var Ln = class extends Pe {
  constructor(t) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new St(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new yn(), this.combine = Qr, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
};
var Ud = new Ht();
var Ci = new _i();
var wa = new Ie();
var Fd = new C();
var Ca = new C();
var Ra = new C();
var Ia = new C();
var Gc = new C();
var Pa = new C();
var Od = new C();
var La = new C();
var Se = class extends re {
  constructor(t = new Yt(), e = new Ln()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      let i = e[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = i.length; r < a; r++) {
          let o = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    let n = this.geometry, i = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    e.fromBufferAttribute(i, t);
    let o = this.morphTargetInfluences;
    if (r && o) {
      Pa.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        let h = o[l], d = r[l];
        h !== 0 && (Gc.fromBufferAttribute(d, t), a ? Pa.addScaledVector(Gc, h) : Pa.addScaledVector(Gc.sub(e), h));
      }
      e.add(Pa);
    }
    return e;
  }
  raycast(t, e) {
    let n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), wa.copy(n.boundingSphere), wa.applyMatrix4(r), Ci.copy(t.ray).recast(t.near), !(wa.containsPoint(Ci.origin) === false && (Ci.intersectSphere(wa, Fd) === null || Ci.origin.distanceToSquared(Fd) > (t.far - t.near) ** 2)) && (Ud.copy(r).invert(), Ci.copy(t.ray).applyMatrix4(Ud), !(n.boundingBox !== null && Ci.intersectsBox(n.boundingBox) === false) && this._computeIntersections(t, e, Ci)));
  }
  _computeIntersections(t, e, n) {
    let i, r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, d = r.attributes.normal, u = r.groups, f = r.drawRange;
    if (o !== null) if (Array.isArray(a)) for (let p = 0, _ = u.length; p < _; p++) {
      let g = u[p], m = a[g.materialIndex], M = Math.max(g.start, f.start), S = Math.min(o.count, Math.min(g.start + g.count, f.start + f.count));
      for (let v = M, E = S; v < E; v += 3) {
        let T = o.getX(v), R = o.getX(v + 1), x = o.getX(v + 2);
        i = Da(this, m, t, n, c, h, d, T, R, x), i && (i.faceIndex = Math.floor(v / 3), i.face.materialIndex = g.materialIndex, e.push(i));
      }
    }
    else {
      let p = Math.max(0, f.start), _ = Math.min(o.count, f.start + f.count);
      for (let g = p, m = _; g < m; g += 3) {
        let M = o.getX(g), S = o.getX(g + 1), v = o.getX(g + 2);
        i = Da(this, a, t, n, c, h, d, M, S, v), i && (i.faceIndex = Math.floor(g / 3), e.push(i));
      }
    }
    else if (l !== void 0) if (Array.isArray(a)) for (let p = 0, _ = u.length; p < _; p++) {
      let g = u[p], m = a[g.materialIndex], M = Math.max(g.start, f.start), S = Math.min(l.count, Math.min(g.start + g.count, f.start + f.count));
      for (let v = M, E = S; v < E; v += 3) {
        let T = v, R = v + 1, x = v + 2;
        i = Da(this, m, t, n, c, h, d, T, R, x), i && (i.faceIndex = Math.floor(v / 3), i.face.materialIndex = g.materialIndex, e.push(i));
      }
    }
    else {
      let p = Math.max(0, f.start), _ = Math.min(l.count, f.start + f.count);
      for (let g = p, m = _; g < m; g += 3) {
        let M = g, S = g + 1, v = g + 2;
        i = Da(this, a, t, n, c, h, d, M, S, v), i && (i.faceIndex = Math.floor(g / 3), e.push(i));
      }
    }
  }
};
function zg(s36, t, e, n, i, r, a, o) {
  let l;
  if (t.side === Je ? l = n.intersectTriangle(a, r, i, true, o) : l = n.intersectTriangle(i, r, a, t.side === $n, o), l === null) return null;
  La.copy(o), La.applyMatrix4(s36.matrixWorld);
  let c = e.ray.origin.distanceTo(La);
  return c < e.near || c > e.far ? null : { distance: c, point: La.clone(), object: s36 };
}
function Da(s36, t, e, n, i, r, a, o, l, c) {
  s36.getVertexPosition(o, Ca), s36.getVertexPosition(l, Ra), s36.getVertexPosition(c, Ia);
  let h = zg(s36, t, e, n, Ca, Ra, Ia, Od);
  if (h) {
    let d = new C();
    Cn.getBarycoord(Od, Ca, Ra, Ia, d), i && (h.uv = Cn.getInterpolatedAttribute(i, o, l, c, d, new Q())), r && (h.uv1 = Cn.getInterpolatedAttribute(r, o, l, c, d, new Q())), a && (h.normal = Cn.getInterpolatedAttribute(a, o, l, c, d, new C()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    let u = { a: o, b: l, c, normal: new C(), materialIndex: 0 };
    Cn.getNormal(Ca, Ra, Ia, u.normal), h.face = u, h.barycoord = d;
  }
  return h;
}
var nr = new ce();
var Bd = new ce();
var zd = new ce();
var Vg = new ce();
var Vd = new Ht();
var Na = new C();
var Hc = new Ie();
var kd = new Ht();
var Wc = new _i();
var tn = class extends we {
  constructor(t = null, e = 1, n = 1, i, r, a, o, l, c = Ee, h = Ee, d, u) {
    super(null, a, o, l, c, h, i, r, d, u), this.isDataTexture = true, this.image = { data: t, width: e, height: n }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var Gd = new Ht();
var kg = new Ht();
var xi = class extends oe {
  constructor(t, e, n, i = 1) {
    super(t, e, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = i;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = true, t;
  }
};
var ys = new Ht();
var Hd = new Ht();
var Ua = [];
var Wd = new Ue();
var Gg = new Ht();
var ir = new Se();
var sr = new Ie();
var bo = class extends Se {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = true, this.instanceMatrix = new xi(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let i = 0; i < n; i++) this.setMatrixAt(i, Gg);
  }
  computeBoundingBox() {
    let t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Ue()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++) this.getMatrixAt(n, ys), Wd.copy(t.boundingBox).applyMatrix4(ys), this.boundingBox.union(Wd);
  }
  computeBoundingSphere() {
    let t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Ie()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++) this.getMatrixAt(n, ys), sr.copy(t.boundingSphere).applyMatrix4(ys), this.boundingSphere.union(sr);
  }
  copy(t, e) {
    return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  getColorAt(t, e) {
    return this.instanceColor === null ? e.setRGB(1, 1, 1) : e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    return e.fromArray(this.instanceMatrix.array, t * 16);
  }
  getMorphAt(t, e) {
    let n = e.morphTargetInfluences, i = this.morphTexture.source.data.data, r = n.length + 1, a = t * r + 1;
    for (let o = 0; o < n.length; o++) n[o] = i[a + o];
  }
  raycast(t, e) {
    let n = this.matrixWorld, i = this.count;
    if (ir.geometry = this.geometry, ir.material = this.material, ir.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), sr.copy(this.boundingSphere), sr.applyMatrix4(n), t.ray.intersectsSphere(sr) !== false)) for (let r = 0; r < i; r++) {
      this.getMatrixAt(r, ys), Hd.multiplyMatrices(n, ys), ir.matrixWorld = Hd, ir.raycast(t, Ua);
      for (let a = 0, o = Ua.length; a < o; a++) {
        let l = Ua[a];
        l.instanceId = r, l.object = this, e.push(l);
      }
      Ua.length = 0;
    }
  }
  setColorAt(t, e) {
    return this.instanceColor === null && (this.instanceColor = new xi(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3), this;
  }
  setMatrixAt(t, e) {
    return e.toArray(this.instanceMatrix.array, t * 16), this;
  }
  setMorphAt(t, e) {
    let n = e.morphTargetInfluences, i = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new tn(new Float32Array(i * this.count), i, this.count, Pl, qe));
    let r = this.morphTexture.source.data.data, a = 0;
    for (let c = 0; c < n.length; c++) a += n[c];
    let o = this.geometry.morphTargetsRelative ? 1 : 1 - a, l = i * t;
    return r[l] = o, r.set(n, l + 1), this;
  }
  updateMorphTargets() {
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
};
var Xc = new C();
var Hg = new C();
var Wg = new Xt();
var wn = class {
  constructor(t = new C(1, 0, 0), e = 0) {
    this.isPlane = true, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, i) {
    return this.normal.set(t, e, n), this.constant = i, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    let i = Xc.subVectors(n, e).cross(Hg.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(i, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    let t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e, n = true) {
    let i = t.delta(Xc), r = this.normal.dot(i);
    if (r === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    let a = -(t.start.dot(this.normal) + this.constant) / r;
    return n === true && (a < 0 || a > 1) ? null : e.copy(t.start).addScaledVector(i, a);
  }
  intersectsLine(t) {
    let e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    let n = e || Wg.getNormalMatrix(t), i = this.coplanarPoint(Xc).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -i.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var Ri = new Ie();
var Xg = new Q(0.5, 0.5);
var Fa = new C();
var Kn = class {
  constructor(t = new wn(), e = new wn(), n = new wn(), i = new wn(), r = new wn(), a = new wn()) {
    this.planes = [t, e, n, i, r, a];
  }
  set(t, e, n, i, r, a) {
    let o = this.planes;
    return o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(i), o[4].copy(r), o[5].copy(a), this;
  }
  copy(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = ln, n = false) {
    let i = this.planes, r = t.elements, a = r[0], o = r[1], l = r[2], c = r[3], h = r[4], d = r[5], u = r[6], f = r[7], p = r[8], _ = r[9], g = r[10], m = r[11], M = r[12], S = r[13], v = r[14], E = r[15];
    if (i[0].setComponents(c - a, f - h, m - p, E - M).normalize(), i[1].setComponents(c + a, f + h, m + p, E + M).normalize(), i[2].setComponents(c + o, f + d, m + _, E + S).normalize(), i[3].setComponents(c - o, f - d, m - _, E - S).normalize(), n) i[4].setComponents(l, u, g, v).normalize(), i[5].setComponents(c - l, f - u, m - g, E - v).normalize();
    else if (i[4].setComponents(c - l, f - u, m - g, E - v).normalize(), e === ln) i[5].setComponents(c + l, f + u, m + g, E + v).normalize();
    else if (e === Xi) i[5].setComponents(l, u, g, v).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      let e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(Ri);
  }
  intersectsSprite(t) {
    Ri.center.set(0, 0, 0);
    let e = Xg.distanceTo(t.center);
    return Ri.radius = 0.7071067811865476 + e, Ri.applyMatrix4(t.matrixWorld), this.intersectsSphere(Ri);
  }
  intersectsSphere(t) {
    let e = this.planes, n = t.center, i = -t.radius;
    for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < i) return false;
    return true;
  }
  intersectsBox(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) {
      let i = e[n];
      if (Fa.x = i.normal.x > 0 ? t.max.x : t.min.x, Fa.y = i.normal.y > 0 ? t.max.y : t.min.y, Fa.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(Fa) < 0) return false;
    }
    return true;
  }
  containsPoint(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var Xd = new Ht();
var To = class s13 {
  constructor() {
    this.coordinateSystem = ln, this._frustums = [], this._count = 0;
  }
  setFromArrayCamera(t) {
    let e = t.cameras, n = this._frustums;
    for (let i = 0; i < e.length; i++) {
      let r = e[i];
      Xd.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse), n[i] === void 0 && (n[i] = new Kn()), n[i].setFromProjectionMatrix(Xd, r.coordinateSystem, r.reversedDepth);
    }
    return this._count = e.length, this;
  }
  intersectsObject(t) {
    let e = this._frustums;
    for (let n = 0; n < this._count; n++) if (e[n].intersectsObject(t)) return true;
    return false;
  }
  intersectsSprite(t) {
    let e = this._frustums;
    for (let n = 0; n < this._count; n++) if (e[n].intersectsSprite(t)) return true;
    return false;
  }
  intersectsSphere(t) {
    let e = this._frustums;
    for (let n = 0; n < this._count; n++) if (e[n].intersectsSphere(t)) return true;
    return false;
  }
  intersectsBox(t) {
    let e = this._frustums;
    for (let n = 0; n < this._count; n++) if (e[n].intersectsBox(t)) return true;
    return false;
  }
  containsPoint(t) {
    let e = this._frustums;
    for (let n = 0; n < this._count; n++) if (e[n].containsPoint(t)) return true;
    return false;
  }
  copy(t) {
    this.coordinateSystem = t.coordinateSystem;
    let e = this._frustums, n = t._frustums;
    for (let i = 0; i < t._count; i++) e[i] === void 0 && (e[i] = new Kn()), e[i].copy(n[i]);
    return this._count = t._count, this;
  }
  clone() {
    return new s13().copy(this);
  }
};
var xh = class {
  constructor() {
    this.index = 0, this.pool = [], this.list = [];
  }
  push(t, e, n, i) {
    let r = this.pool, a = this.list;
    this.index >= r.length && r.push({ start: -1, count: -1, z: -1, index: -1 });
    let o = r[this.index];
    a.push(o), this.index++, o.start = t, o.count = e, o.z = n, o.index = i;
  }
  reset() {
    this.list.length = 0, this.index = 0;
  }
};
var $e = new Ht();
var Zg = new St(1, 1, 1);
var Jg = new Kn();
var $g = new To();
var Oa = new Ue();
var Ii = new Ie();
var rr = new C();
var qd = new C();
var Kg = new C();
var Yc = new xh();
var ke = new Se();
var Eo = new C();
var wo = new C();
var Yd = new Ht();
var ar = new _i();
var za = new Ie();
var Zc = new C();
var Zd = new C();
var Jd = new C();
var $d = new C();
var Ar = class extends Pe {
  constructor(t) {
    super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new St(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
};
var Kd = new Ht();
var vh = new _i();
var ka = new Ie();
var Ga = new C();
var Ro = class extends re {
  constructor(t = new Yt(), e = new Ar()) {
    super(), this.isPoints = true, this.type = "Points", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    let n = this.geometry, i = this.matrixWorld, r = t.params.Points.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), ka.copy(n.boundingSphere), ka.applyMatrix4(i), ka.radius += r, t.ray.intersectsSphere(ka) === false) return;
    Kd.copy(i).invert(), vh.copy(t.ray).applyMatrix4(Kd);
    let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = n.index, d = n.attributes.position;
    if (c !== null) {
      let u = Math.max(0, a.start), f = Math.min(c.count, a.start + a.count);
      for (let p = u, _ = f; p < _; p++) {
        let g = c.getX(p);
        Ga.fromBufferAttribute(d, g), Qd(Ga, g, l, i, t, e, this);
      }
    } else {
      let u = Math.max(0, a.start), f = Math.min(d.count, a.start + a.count);
      for (let p = u, _ = f; p < _; p++) Ga.fromBufferAttribute(d, p), Qd(Ga, p, l, i, t, e, this);
    }
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      let i = e[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = i.length; r < a; r++) {
          let o = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
};
function Qd(s36, t, e, n, i, r, a) {
  let o = vh.distanceSqToPoint(s36);
  if (o < e) {
    let l = new C();
    vh.closestPointToPoint(s36, l), l.applyMatrix4(n);
    let c = i.ray.origin.distanceTo(l);
    if (c < i.near || c > i.far) return;
    r.push({ distance: c, distanceToRay: Math.sqrt(o), point: l, index: t, face: null, faceIndex: null, barycoord: null, object: a });
  }
}
var Zi = class extends we {
  constructor(t = [], e = On, n, i, r, a, o, l, c, h) {
    super(t, e, n, i, r, a, o, l, c, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
};
var Th = class extends we {
  constructor(t, e, n, i, r, a, o, l, c) {
    super(t, e, n, i, r, a, o, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
  }
};
var Qn = class extends we {
  constructor(t, e, n = mn, i, r, a, o = Ee, l = Ee, c, h = Pn, d = 1) {
    if (h !== Pn && h !== Si) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    let u = { width: t, height: e, depth: d };
    super(u, i, r, a, o, l, h, n, c), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.source = new Rn(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
};
var Po = class extends Qn {
  constructor(t, e = mn, n = On, i, r, a = Ee, o = Ee, l, c = Pn) {
    let h = { width: t, height: t, depth: 1 }, d = [h, h, h, h, h, h];
    super(t, t, e, n, i, r, a, o, l, c), this.image = d, this.isCubeDepthTexture = true, this.isCubeTexture = true;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
};
var Er = class extends we {
  constructor(t = null) {
    super(), this.sourceTexture = t, this.isExternalTexture = true;
  }
  copy(t) {
    return super.copy(t), this.sourceTexture = t.sourceTexture, this;
  }
};
var Ji = class s14 extends Yt {
  constructor(t = 1, e = 1, n = 1, i = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: t, height: e, depth: n, widthSegments: i, heightSegments: r, depthSegments: a };
    let o = this;
    i = Math.floor(i), r = Math.floor(r), a = Math.floor(a);
    let l = [], c = [], h = [], d = [], u = 0, f = 0;
    p("z", "y", "x", -1, -1, n, e, t, a, r, 0), p("z", "y", "x", 1, -1, n, e, -t, a, r, 1), p("x", "z", "y", 1, 1, t, n, e, i, a, 2), p("x", "z", "y", 1, -1, t, n, -e, i, a, 3), p("x", "y", "z", 1, -1, t, e, n, i, r, 4), p("x", "y", "z", -1, -1, t, e, -n, i, r, 5), this.setIndex(l), this.setAttribute("position", new Tt(c, 3)), this.setAttribute("normal", new Tt(h, 3)), this.setAttribute("uv", new Tt(d, 2));
    function p(_, g, m, M, S, v, E, T, R, x, A) {
      let I = v / R, P = E / x, N = v / 2, H = E / 2, X = T / 2, O = R + 1, W = x + 1, G = 0, K = 0, it = new C();
      for (let ut = 0; ut < W; ut++) {
        let lt = ut * P - H;
        for (let bt = 0; bt < O; bt++) {
          let Qt = bt * I - N;
          it[_] = Qt * M, it[g] = lt * S, it[m] = X, c.push(it.x, it.y, it.z), it[_] = 0, it[g] = 0, it[m] = T > 0 ? 1 : -1, h.push(it.x, it.y, it.z), d.push(bt / R), d.push(1 - ut / x), G += 1;
        }
      }
      for (let ut = 0; ut < x; ut++) for (let lt = 0; lt < R; lt++) {
        let bt = u + lt + O * ut, Qt = u + lt + O * (ut + 1), de = u + (lt + 1) + O * (ut + 1), ne = u + (lt + 1) + O * ut;
        l.push(bt, Qt, ne), l.push(Qt, de, ne), K += 6;
      }
      o.addGroup(f, K, A), f += K, u += G;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s14(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
};
var Lo = class s15 extends Yt {
  constructor(t = 1, e = 1, n = 4, i = 8, r = 1) {
    super(), this.type = "CapsuleGeometry", this.parameters = { radius: t, height: e, capSegments: n, radialSegments: i, heightSegments: r }, e = Math.max(0, e), n = Math.max(1, Math.floor(n)), i = Math.max(3, Math.floor(i)), r = Math.max(1, Math.floor(r));
    let a = [], o = [], l = [], c = [], h = e / 2, d = Math.PI / 2 * t, u = e, f = 2 * d + u, p = n * 2 + r, _ = i + 1, g = new C(), m = new C();
    for (let M = 0; M <= p; M++) {
      let S = 0, v = 0, E = 0, T = 0;
      if (M <= n) {
        let A = M / n, I = A * Math.PI / 2;
        v = -h - t * Math.cos(I), E = t * Math.sin(I), T = -t * Math.cos(I), S = A * d;
      } else if (M <= n + r) {
        let A = (M - n) / r;
        v = -h + A * e, E = t, T = 0, S = d + A * u;
      } else {
        let A = (M - n - r) / n, I = A * Math.PI / 2;
        v = h + t * Math.sin(I), E = t * Math.cos(I), T = t * Math.sin(I), S = d + u + A * d;
      }
      let R = Math.max(0, Math.min(1, S / f)), x = 0;
      M === 0 ? x = 0.5 / i : M === p && (x = -0.5 / i);
      for (let A = 0; A <= i; A++) {
        let I = A / i, P = I * Math.PI * 2, N = Math.sin(P), H = Math.cos(P);
        m.x = -E * H, m.y = v, m.z = E * N, o.push(m.x, m.y, m.z), g.set(-E * H, T, E * N), g.normalize(), l.push(g.x, g.y, g.z), c.push(I + x, R);
      }
      if (M > 0) {
        let A = (M - 1) * _;
        for (let I = 0; I < i; I++) {
          let P = A + I, N = A + I + 1, H = M * _ + I, X = M * _ + I + 1;
          a.push(P, N, H), a.push(N, X, H);
        }
      }
    }
    this.setIndex(a), this.setAttribute("position", new Tt(o, 3)), this.setAttribute("normal", new Tt(l, 3)), this.setAttribute("uv", new Tt(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s15(t.radius, t.height, t.capSegments, t.radialSegments, t.heightSegments);
  }
};
var Do = class s16 extends Yt {
  constructor(t = 1, e = 32, n = 0, i = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = { radius: t, segments: e, thetaStart: n, thetaLength: i }, e = Math.max(3, e);
    let r = [], a = [], o = [], l = [], c = new C(), h = new Q();
    a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5);
    for (let d = 0, u = 3; d <= e; d++, u += 3) {
      let f = n + d / e * i;
      c.x = t * Math.cos(f), c.y = t * Math.sin(f), a.push(c.x, c.y, c.z), o.push(0, 0, 1), h.x = (a[u] / t + 1) / 2, h.y = (a[u + 1] / t + 1) / 2, l.push(h.x, h.y);
    }
    for (let d = 1; d <= e; d++) r.push(d, d + 1, 0);
    this.setIndex(r), this.setAttribute("position", new Tt(a, 3)), this.setAttribute("normal", new Tt(o, 3)), this.setAttribute("uv", new Tt(l, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s16(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
};
var wr = class s17 extends Yt {
  constructor(t = 1, e = 1, n = 1, i = 32, r = 1, a = false, o = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t, radiusBottom: e, height: n, radialSegments: i, heightSegments: r, openEnded: a, thetaStart: o, thetaLength: l };
    let c = this;
    i = Math.floor(i), r = Math.floor(r);
    let h = [], d = [], u = [], f = [], p = 0, _ = [], g = n / 2, m = 0;
    M(), a === false && (t > 0 && S(true), e > 0 && S(false)), this.setIndex(h), this.setAttribute("position", new Tt(d, 3)), this.setAttribute("normal", new Tt(u, 3)), this.setAttribute("uv", new Tt(f, 2));
    function M() {
      let v = new C(), E = new C(), T = 0, R = (e - t) / n;
      for (let x = 0; x <= r; x++) {
        let A = [], I = x / r, P = I * (e - t) + t;
        for (let N = 0; N <= i; N++) {
          let H = N / i, X = H * l + o, O = Math.sin(X), W = Math.cos(X);
          E.x = P * O, E.y = -I * n + g, E.z = P * W, d.push(E.x, E.y, E.z), v.set(O, R, W).normalize(), u.push(v.x, v.y, v.z), f.push(H, 1 - I), A.push(p++);
        }
        _.push(A);
      }
      for (let x = 0; x < i; x++) for (let A = 0; A < r; A++) {
        let I = _[A][x], P = _[A + 1][x], N = _[A + 1][x + 1], H = _[A][x + 1];
        (t > 0 || A !== 0) && (h.push(I, P, H), T += 3), (e > 0 || A !== r - 1) && (h.push(P, N, H), T += 3);
      }
      c.addGroup(m, T, 0), m += T;
    }
    function S(v) {
      let E = p, T = new Q(), R = new C(), x = 0, A = v === true ? t : e, I = v === true ? 1 : -1;
      for (let N = 1; N <= i; N++) d.push(0, g * I, 0), u.push(0, I, 0), f.push(0.5, 0.5), p++;
      let P = p;
      for (let N = 0; N <= i; N++) {
        let X = N / i * l + o, O = Math.cos(X), W = Math.sin(X);
        R.x = A * W, R.y = g * I, R.z = A * O, d.push(R.x, R.y, R.z), u.push(0, I, 0), T.x = O * 0.5 + 0.5, T.y = W * 0.5 * I + 0.5, f.push(T.x, T.y), p++;
      }
      for (let N = 0; N < i; N++) {
        let H = E + N, X = P + N;
        v === true ? h.push(X, X + 1, H) : h.push(X + 1, X, H), x += 3;
      }
      c.addGroup(m, x, v === true ? 1 : 2), m += x;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s17(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
};
var Cr = class s18 extends wr {
  constructor(t = 1, e = 1, n = 32, i = 1, r = false, a = 0, o = Math.PI * 2) {
    super(0, t, e, n, i, r, a, o), this.type = "ConeGeometry", this.parameters = { radius: t, height: e, radialSegments: n, heightSegments: i, openEnded: r, thetaStart: a, thetaLength: o };
  }
  static fromJSON(t) {
    return new s18(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
};
var vi = class s19 extends Yt {
  constructor(t = [], e = [], n = 1, i = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: t, indices: e, radius: n, detail: i };
    let r = [], a = [];
    o(i), c(n), h(), this.setAttribute("position", new Tt(r, 3)), this.setAttribute("normal", new Tt(r.slice(), 3)), this.setAttribute("uv", new Tt(a, 2)), i === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(M) {
      let S = new C(), v = new C(), E = new C();
      for (let T = 0; T < e.length; T += 3) f(e[T + 0], S), f(e[T + 1], v), f(e[T + 2], E), l(S, v, E, M);
    }
    function l(M, S, v, E) {
      let T = E + 1, R = [];
      for (let x = 0; x <= T; x++) {
        R[x] = [];
        let A = M.clone().lerp(v, x / T), I = S.clone().lerp(v, x / T), P = T - x;
        for (let N = 0; N <= P; N++) N === 0 && x === T ? R[x][N] = A : R[x][N] = A.clone().lerp(I, N / P);
      }
      for (let x = 0; x < T; x++) for (let A = 0; A < 2 * (T - x) - 1; A++) {
        let I = Math.floor(A / 2);
        A % 2 === 0 ? (u(R[x][I + 1]), u(R[x + 1][I]), u(R[x][I])) : (u(R[x][I + 1]), u(R[x + 1][I + 1]), u(R[x + 1][I]));
      }
    }
    function c(M) {
      let S = new C();
      for (let v = 0; v < r.length; v += 3) S.x = r[v + 0], S.y = r[v + 1], S.z = r[v + 2], S.normalize().multiplyScalar(M), r[v + 0] = S.x, r[v + 1] = S.y, r[v + 2] = S.z;
    }
    function h() {
      let M = new C();
      for (let S = 0; S < r.length; S += 3) {
        M.x = r[S + 0], M.y = r[S + 1], M.z = r[S + 2];
        let v = g(M) / 2 / Math.PI + 0.5, E = m(M) / Math.PI + 0.5;
        a.push(v, 1 - E);
      }
      p(), d();
    }
    function d() {
      for (let M = 0; M < a.length; M += 6) {
        let S = a[M + 0], v = a[M + 2], E = a[M + 4], T = Math.max(S, v, E), R = Math.min(S, v, E);
        T > 0.9 && R < 0.1 && (S < 0.2 && (a[M + 0] += 1), v < 0.2 && (a[M + 2] += 1), E < 0.2 && (a[M + 4] += 1));
      }
    }
    function u(M) {
      r.push(M.x, M.y, M.z);
    }
    function f(M, S) {
      let v = M * 3;
      S.x = t[v + 0], S.y = t[v + 1], S.z = t[v + 2];
    }
    function p() {
      let M = new C(), S = new C(), v = new C(), E = new C(), T = new Q(), R = new Q(), x = new Q();
      for (let A = 0, I = 0; A < r.length; A += 9, I += 6) {
        M.set(r[A + 0], r[A + 1], r[A + 2]), S.set(r[A + 3], r[A + 4], r[A + 5]), v.set(r[A + 6], r[A + 7], r[A + 8]), T.set(a[I + 0], a[I + 1]), R.set(a[I + 2], a[I + 3]), x.set(a[I + 4], a[I + 5]), E.copy(M).add(S).add(v).divideScalar(3);
        let P = g(E);
        _(T, I + 0, M, P), _(R, I + 2, S, P), _(x, I + 4, v, P);
      }
    }
    function _(M, S, v, E) {
      E < 0 && M.x === 1 && (a[S] = M.x - 1), v.x === 0 && v.z === 0 && (a[S] = E / 2 / Math.PI + 0.5);
    }
    function g(M) {
      return Math.atan2(M.z, -M.x);
    }
    function m(M) {
      return Math.atan2(-M.y, Math.sqrt(M.x * M.x + M.z * M.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s19(t.vertices, t.indices, t.radius, t.detail);
  }
};
var No = class s20 extends vi {
  constructor(t = 1, e = 0) {
    let n = (1 + Math.sqrt(5)) / 2, i = 1 / n, r = [-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -i, -n, 0, -i, n, 0, i, -n, 0, i, n, -i, -n, 0, -i, n, 0, i, -n, 0, i, n, 0, -n, 0, -i, n, 0, -i, -n, 0, i, n, 0, i], a = [3, 11, 7, 3, 7, 15, 3, 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2, 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19, 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9];
    super(r, a, t, e), this.type = "DodecahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new s20(t.radius, t.detail);
  }
};
var Ha = new C();
var Wa = new C();
var Jc = new C();
var Xa = new Cn();
var Uo = class extends Yt {
  constructor(t = null, e = 1) {
    if (super(), this.type = "EdgesGeometry", this.parameters = { geometry: t, thresholdAngle: e }, t !== null) {
      let i = Math.pow(10, 4), r = Math.cos(Gi * e), a = t.getIndex(), o = t.getAttribute("position"), l = a ? a.count : o.count, c = [0, 0, 0], h = ["a", "b", "c"], d = new Array(3), u = {}, f = [];
      for (let p = 0; p < l; p += 3) {
        a ? (c[0] = a.getX(p), c[1] = a.getX(p + 1), c[2] = a.getX(p + 2)) : (c[0] = p, c[1] = p + 1, c[2] = p + 2);
        let { a: _, b: g, c: m } = Xa;
        if (_.fromBufferAttribute(o, c[0]), g.fromBufferAttribute(o, c[1]), m.fromBufferAttribute(o, c[2]), Xa.getNormal(Jc), d[0] = `${Math.round(_.x * i)},${Math.round(_.y * i)},${Math.round(_.z * i)}`, d[1] = `${Math.round(g.x * i)},${Math.round(g.y * i)},${Math.round(g.z * i)}`, d[2] = `${Math.round(m.x * i)},${Math.round(m.y * i)},${Math.round(m.z * i)}`, !(d[0] === d[1] || d[1] === d[2] || d[2] === d[0])) for (let M = 0; M < 3; M++) {
          let S = (M + 1) % 3, v = d[M], E = d[S], T = Xa[h[M]], R = Xa[h[S]], x = `${v}_${E}`, A = `${E}_${v}`;
          A in u && u[A] ? (Jc.dot(u[A].normal) <= r && (f.push(T.x, T.y, T.z), f.push(R.x, R.y, R.z)), u[A] = null) : x in u || (u[x] = { index0: c[M], index1: c[S], normal: Jc.clone() });
        }
      }
      for (let p in u) if (u[p]) {
        let { index0: _, index1: g } = u[p];
        Ha.fromBufferAttribute(o, _), Wa.fromBufferAttribute(o, g), f.push(Ha.x, Ha.y, Ha.z), f.push(Wa.x, Wa.y, Wa.z);
      }
      this.setAttribute("position", new Tt(f, 3));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
};
var un = class {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = false, this.cacheArcLengths = null;
  }
  getPoint() {
    ot("Curve: .getPoint() not implemented.");
  }
  getPointAt(t, e) {
    let n = this.getUtoTmapping(t);
    return this.getPoint(n, e);
  }
  getPoints(t = 5) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
    return e;
  }
  getSpacedPoints(t = 5) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPointAt(n / t));
    return e;
  }
  getLength() {
    let t = this.getLengths();
    return t[t.length - 1];
  }
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    let e = [], n, i = this.getPoint(0), r = 0;
    e.push(0);
    for (let a = 1; a <= t; a++) n = this.getPoint(a / t), r += n.distanceTo(i), e.push(r), i = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(t, e = null) {
    let n = this.getLengths(), i = 0, r = n.length, a;
    e ? a = e : a = t * n[r - 1];
    let o = 0, l = r - 1, c;
    for (; o <= l; ) if (i = Math.floor(o + (l - o) / 2), c = n[i] - a, c < 0) o = i + 1;
    else if (c > 0) l = i - 1;
    else {
      l = i;
      break;
    }
    if (i = l, n[i] === a) return i / (r - 1);
    let h = n[i], u = n[i + 1] - h, f = (a - h) / u;
    return (i + f) / (r - 1);
  }
  getTangent(t, e) {
    let i = t - 1e-4, r = t + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    let a = this.getPoint(i), o = this.getPoint(r), l = e || (a.isVector2 ? new Q() : new C());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(t, e) {
    let n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e = false) {
    let n = new C(), i = [], r = [], a = [], o = new C(), l = new Ht();
    for (let f = 0; f <= t; f++) {
      let p = f / t;
      i[f] = this.getTangentAt(p, new C());
    }
    r[0] = new C(), a[0] = new C();
    let c = Number.MAX_VALUE, h = Math.abs(i[0].x), d = Math.abs(i[0].y), u = Math.abs(i[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), d <= c && (c = d, n.set(0, 1, 0)), u <= c && n.set(0, 0, 1), o.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0], o), a[0].crossVectors(i[0], r[0]);
    for (let f = 1; f <= t; f++) {
      if (r[f] = r[f - 1].clone(), a[f] = a[f - 1].clone(), o.crossVectors(i[f - 1], i[f]), o.length() > Number.EPSILON) {
        o.normalize();
        let p = Math.acos(Vt(i[f - 1].dot(i[f]), -1, 1));
        r[f].applyMatrix4(l.makeRotationAxis(o, p));
      }
      a[f].crossVectors(i[f], r[f]);
    }
    if (e === true) {
      let f = Math.acos(Vt(r[0].dot(r[t]), -1, 1));
      f /= t, i[0].dot(o.crossVectors(r[0], r[t])) > 0 && (f = -f);
      for (let p = 1; p <= t; p++) r[p].applyMatrix4(l.makeRotationAxis(i[p], f * p)), a[p].crossVectors(i[p], r[p]);
    }
    return { tangents: i, normals: r, binormals: a };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  toJSON() {
    let t = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
};
var Us = class extends un {
  constructor(t = 0, e = 0, n = 1, i = 1, r = 0, a = Math.PI * 2, o = false, l = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = i, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(t, e = new Q()) {
    let n = e, i = Math.PI * 2, r = this.aEndAngle - this.aStartAngle, a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += i;
    for (; r > i; ) r -= i;
    r < Number.EPSILON && (a ? r = 0 : r = i), this.aClockwise === true && !a && (r === i ? r = -i : r = r - i);
    let o = this.aStartAngle + t * r, l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      let h = Math.cos(this.aRotation), d = Math.sin(this.aRotation), u = l - this.aX, f = c - this.aY;
      l = u * h - f * d + this.aX, c = u * d + f * h + this.aY;
    }
    return n.set(l, c);
  }
  copy(t) {
    return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
};
var Fo = class extends Us {
  constructor(t, e, n, i, r, a) {
    super(t, e, n, n, i, r, a), this.isArcCurve = true, this.type = "ArcCurve";
  }
};
function Xu() {
  let s36 = 0, t = 0, e = 0, n = 0;
  function i(r, a, o, l) {
    s36 = r, t = o, e = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return { initCatmullRom: function(r, a, o, l, c) {
    i(a, o, c * (o - r), c * (l - a));
  }, initNonuniformCatmullRom: function(r, a, o, l, c, h, d) {
    let u = (a - r) / c - (o - r) / (c + h) + (o - a) / h, f = (o - a) / h - (l - a) / (h + d) + (l - o) / d;
    u *= h, f *= h, i(a, o, u, f);
  }, calc: function(r) {
    let a = r * r, o = a * r;
    return s36 + t * r + e * a + n * o;
  } };
}
var jd = new C();
var tf = new C();
var $c = new Xu();
var Kc = new Xu();
var Qc = new Xu();
var Oo = class extends un {
  constructor(t = [], e = false, n = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = i;
  }
  getPoint(t, e = new C()) {
    let n = e, i = this.points, r = i.length, a = (r - (this.closed ? 0 : 1)) * t, o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = i[(o - 1) % r] : (tf.subVectors(i[0], i[1]).add(i[0]), c = tf);
    let d = i[o % r], u = i[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = i[(o + 2) % r] : (jd.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), h = jd), this.curveType === "centripetal" || this.curveType === "chordal") {
      let f = this.curveType === "chordal" ? 0.5 : 0.25, p = Math.pow(c.distanceToSquared(d), f), _ = Math.pow(d.distanceToSquared(u), f), g = Math.pow(u.distanceToSquared(h), f);
      _ < 1e-4 && (_ = 1), p < 1e-4 && (p = _), g < 1e-4 && (g = _), $c.initNonuniformCatmullRom(c.x, d.x, u.x, h.x, p, _, g), Kc.initNonuniformCatmullRom(c.y, d.y, u.y, h.y, p, _, g), Qc.initNonuniformCatmullRom(c.z, d.z, u.z, h.z, p, _, g);
    } else this.curveType === "catmullrom" && ($c.initCatmullRom(c.x, d.x, u.x, h.x, this.tension), Kc.initCatmullRom(c.y, d.y, u.y, h.y, this.tension), Qc.initCatmullRom(c.z, d.z, u.z, h.z, this.tension));
    return n.set($c.calc(l), Kc.calc(l), Qc.calc(l)), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let i = t.points[e];
      this.points.push(i.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    let t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      let i = this.points[e];
      t.points.push(i.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let i = t.points[e];
      this.points.push(new C().fromArray(i));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
};
function ef(s36, t, e, n, i) {
  let r = (n - t) * 0.5, a = (i - e) * 0.5, o = s36 * s36, l = s36 * o;
  return (2 * e - 2 * n + r + a) * l + (-3 * e + 3 * n - 2 * r - a) * o + r * s36 + e;
}
function jg(s36, t) {
  let e = 1 - s36;
  return e * e * t;
}
function t0(s36, t) {
  return 2 * (1 - s36) * s36 * t;
}
function e0(s36, t) {
  return s36 * s36 * t;
}
function hr(s36, t, e, n) {
  return jg(s36, t) + t0(s36, e) + e0(s36, n);
}
function n0(s36, t) {
  let e = 1 - s36;
  return e * e * e * t;
}
function i0(s36, t) {
  let e = 1 - s36;
  return 3 * e * e * s36 * t;
}
function s0(s36, t) {
  return 3 * (1 - s36) * s36 * s36 * t;
}
function r0(s36, t) {
  return s36 * s36 * s36 * t;
}
function ur(s36, t, e, n, i) {
  return n0(s36, t) + i0(s36, e) + s0(s36, n) + r0(s36, i);
}
var Rr = class extends un {
  constructor(t = new Q(), e = new Q(), n = new Q(), i = new Q()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new Q()) {
    let n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(ur(t, i.x, r.x, a.x, o.x), ur(t, i.y, r.y, a.y, o.y)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
};
var Bo = class extends un {
  constructor(t = new C(), e = new C(), n = new C(), i = new C()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new C()) {
    let n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(ur(t, i.x, r.x, a.x, o.x), ur(t, i.y, r.y, a.y, o.y), ur(t, i.z, r.z, a.z, o.z)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
};
var Ir = class extends un {
  constructor(t = new Q(), e = new Q()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new Q()) {
    let n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new Q()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
};
var zo = class extends un {
  constructor(t = new C(), e = new C()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new C()) {
    let n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new C()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
};
var Pr = class extends un {
  constructor(t = new Q(), e = new Q(), n = new Q()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new Q()) {
    let n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(hr(t, i.x, r.x, a.x), hr(t, i.y, r.y, a.y)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
};
var Lr = class extends un {
  constructor(t = new C(), e = new C(), n = new C()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new C()) {
    let n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(hr(t, i.x, r.x, a.x), hr(t, i.y, r.y, a.y), hr(t, i.z, r.z, a.z)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
};
var Dr = class extends un {
  constructor(t = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new Q()) {
    let n = e, i = this.points, r = (i.length - 1) * t, a = Math.floor(r), o = r - a, l = i[a === 0 ? a : a - 1], c = i[a], h = i[a > i.length - 2 ? i.length - 1 : a + 1], d = i[a > i.length - 3 ? i.length - 1 : a + 2];
    return n.set(ef(o, l.x, c.x, h.x, d.x), ef(o, l.y, c.y, h.y, d.y)), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let i = t.points[e];
      this.points.push(i.clone());
    }
    return this;
  }
  toJSON() {
    let t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      let i = this.points[e];
      t.points.push(i.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let i = t.points[e];
      this.points.push(new Q().fromArray(i));
    }
    return this;
  }
};
var Vo = Object.freeze({ __proto__: null, ArcCurve: Fo, CatmullRomCurve3: Oo, CubicBezierCurve: Rr, CubicBezierCurve3: Bo, EllipseCurve: Us, LineCurve: Ir, LineCurve3: zo, QuadraticBezierCurve: Pr, QuadraticBezierCurve3: Lr, SplineCurve: Dr });
var ko = class extends un {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
  }
  add(t) {
    this.curves.push(t);
  }
  closePath() {
    let t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
    if (!t.equals(e)) {
      let n = t.isVector2 === true ? "LineCurve" : "LineCurve3";
      this.curves.push(new Vo[n](e, t));
    }
    return this;
  }
  getPoint(t, e) {
    let n = t * this.getLength(), i = this.getCurveLengths(), r = 0;
    for (; r < i.length; ) {
      if (i[r] >= n) {
        let a = i[r] - n, o = this.curves[r], l = o.getLength(), c = l === 0 ? 0 : 1 - a / l;
        return o.getPointAt(c, e);
      }
      r++;
    }
    return null;
  }
  getLength() {
    let t = this.getCurveLengths();
    return t[t.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
    let t = [], e = 0;
    for (let n = 0, i = this.curves.length; n < i; n++) e += this.curves[n].getLength(), t.push(e);
    return this.cacheLengths = t, t;
  }
  getSpacedPoints(t = 40) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
    return this.autoClose && e.push(e[0]), e;
  }
  getPoints(t = 12) {
    let e = [], n;
    for (let i = 0, r = this.curves; i < r.length; i++) {
      let a = r[i], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, l = a.getPoints(o);
      for (let c = 0; c < l.length; c++) {
        let h = l[c];
        n && n.equals(h) || (e.push(h), n = h);
      }
    }
    return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
  }
  copy(t) {
    super.copy(t), this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      let i = t.curves[e];
      this.curves.push(i.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    let t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, n = this.curves.length; e < n; e++) {
      let i = this.curves[e];
      t.curves.push(i.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      let i = t.curves[e];
      this.curves.push(new Vo[i.type]().fromJSON(i));
    }
    return this;
  }
};
var $i = class extends ko {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new Q(), t && this.setFromPoints(t);
  }
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, n = t.length; e < n; e++) this.lineTo(t[e].x, t[e].y);
    return this;
  }
  moveTo(t, e) {
    return this.currentPoint.set(t, e), this;
  }
  lineTo(t, e) {
    let n = new Ir(this.currentPoint.clone(), new Q(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, i) {
    let r = new Pr(this.currentPoint.clone(), new Q(t, e), new Q(n, i));
    return this.curves.push(r), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(t, e, n, i, r, a) {
    let o = new Rr(this.currentPoint.clone(), new Q(t, e), new Q(n, i), new Q(r, a));
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    let e = [this.currentPoint.clone()].concat(t), n = new Dr(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, i, r, a) {
    let o = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(t + o, e + l, n, i, r, a), this;
  }
  absarc(t, e, n, i, r, a) {
    return this.absellipse(t, e, n, n, i, r, a), this;
  }
  ellipse(t, e, n, i, r, a, o, l) {
    let c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + c, e + h, n, i, r, a, o, l), this;
  }
  absellipse(t, e, n, i, r, a, o, l) {
    let c = new Us(t, e, n, i, r, a, o, l);
    if (this.curves.length > 0) {
      let d = c.getPoint(0);
      d.equals(this.currentPoint) || this.lineTo(d.x, d.y);
    }
    this.curves.push(c);
    let h = c.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(t) {
    return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.currentPoint = this.currentPoint.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
  }
};
var Ki = class extends $i {
  constructor(t) {
    super(t), this.uuid = cn(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(t) {
    let e = [];
    for (let n = 0, i = this.holes.length; n < i; n++) e[n] = this.holes[n].getPoints(t);
    return e;
  }
  extractPoints(t) {
    return { shape: this.getPoints(t), holes: this.getPointsHoles(t) };
  }
  copy(t) {
    super.copy(t), this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      let i = t.holes[e];
      this.holes.push(i.clone());
    }
    return this;
  }
  toJSON() {
    let t = super.toJSON();
    t.uuid = this.uuid, t.holes = [];
    for (let e = 0, n = this.holes.length; e < n; e++) {
      let i = this.holes[e];
      t.holes.push(i.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      let i = t.holes[e];
      this.holes.push(new $i().fromJSON(i));
    }
    return this;
  }
};
function a0(s36, t, e = 2) {
  let n = t && t.length, i = n ? t[0] * e : s36.length, r = vp(s36, 0, i, e, true), a = [];
  if (!r || r.next === r.prev) return a;
  let o, l, c;
  if (n && (r = u0(s36, t, r, e)), s36.length > 80 * e) {
    o = s36[0], l = s36[1];
    let h = o, d = l;
    for (let u = e; u < i; u += e) {
      let f = s36[u], p = s36[u + 1];
      f < o && (o = f), p < l && (l = p), f > h && (h = f), p > d && (d = p);
    }
    c = Math.max(h - o, d - l), c = c !== 0 ? 32767 / c : 0;
  }
  return Nr(r, a, e, o, l, c, 0), a;
}
function vp(s36, t, e, n, i) {
  let r;
  if (i === S0(s36, t, e, n) > 0) for (let a = t; a < e; a += n) r = nf(a / n | 0, s36[a], s36[a + 1], r);
  else for (let a = e - n; a >= t; a -= n) r = nf(a / n | 0, s36[a], s36[a + 1], r);
  return r && Fs(r, r.next) && (Fr(r), r = r.next), r;
}
function Qi(s36, t) {
  if (!s36) return s36;
  t || (t = s36);
  let e = s36, n;
  do
    if (n = false, !e.steiner && (Fs(e, e.next) || xe(e.prev, e, e.next) === 0)) {
      if (Fr(e), e = t = e.prev, e === e.next) break;
      n = true;
    } else e = e.next;
  while (n || e !== t);
  return t;
}
function Nr(s36, t, e, n, i, r, a) {
  if (!s36) return;
  !a && r && g0(s36, n, i, r);
  let o = s36;
  for (; s36.prev !== s36.next; ) {
    let l = s36.prev, c = s36.next;
    if (r ? l0(s36, n, i, r) : o0(s36)) {
      t.push(l.i, s36.i, c.i), Fr(s36), s36 = c.next, o = c.next;
      continue;
    }
    if (s36 = c, s36 === o) {
      a ? a === 1 ? (s36 = c0(Qi(s36), t), Nr(s36, t, e, n, i, r, 2)) : a === 2 && h0(s36, t, e, n, i, r) : Nr(Qi(s36), t, e, n, i, r, 1);
      break;
    }
  }
}
function o0(s36) {
  let t = s36.prev, e = s36, n = s36.next;
  if (xe(t, e, n) >= 0) return false;
  let i = t.x, r = e.x, a = n.x, o = t.y, l = e.y, c = n.y, h = Math.min(i, r, a), d = Math.min(o, l, c), u = Math.max(i, r, a), f = Math.max(o, l, c), p = n.next;
  for (; p !== t; ) {
    if (p.x >= h && p.x <= u && p.y >= d && p.y <= f && lr(i, o, r, l, a, c, p.x, p.y) && xe(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  }
  return true;
}
function l0(s36, t, e, n) {
  let i = s36.prev, r = s36, a = s36.next;
  if (xe(i, r, a) >= 0) return false;
  let o = i.x, l = r.x, c = a.x, h = i.y, d = r.y, u = a.y, f = Math.min(o, l, c), p = Math.min(h, d, u), _ = Math.max(o, l, c), g = Math.max(h, d, u), m = Eh(f, p, t, e, n), M = Eh(_, g, t, e, n), S = s36.prevZ, v = s36.nextZ;
  for (; S && S.z >= m && v && v.z <= M; ) {
    if (S.x >= f && S.x <= _ && S.y >= p && S.y <= g && S !== i && S !== a && lr(o, h, l, d, c, u, S.x, S.y) && xe(S.prev, S, S.next) >= 0 || (S = S.prevZ, v.x >= f && v.x <= _ && v.y >= p && v.y <= g && v !== i && v !== a && lr(o, h, l, d, c, u, v.x, v.y) && xe(v.prev, v, v.next) >= 0)) return false;
    v = v.nextZ;
  }
  for (; S && S.z >= m; ) {
    if (S.x >= f && S.x <= _ && S.y >= p && S.y <= g && S !== i && S !== a && lr(o, h, l, d, c, u, S.x, S.y) && xe(S.prev, S, S.next) >= 0) return false;
    S = S.prevZ;
  }
  for (; v && v.z <= M; ) {
    if (v.x >= f && v.x <= _ && v.y >= p && v.y <= g && v !== i && v !== a && lr(o, h, l, d, c, u, v.x, v.y) && xe(v.prev, v, v.next) >= 0) return false;
    v = v.nextZ;
  }
  return true;
}
function c0(s36, t) {
  let e = s36;
  do {
    let n = e.prev, i = e.next.next;
    !Fs(n, i) && Mp(n, e, e.next, i) && Ur(n, i) && Ur(i, n) && (t.push(n.i, e.i, i.i), Fr(e), Fr(e.next), e = s36 = i), e = e.next;
  } while (e !== s36);
  return Qi(e);
}
function h0(s36, t, e, n, i, r) {
  let a = s36;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && v0(a, o)) {
        let l = Sp(a, o);
        a = Qi(a, a.next), l = Qi(l, l.next), Nr(a, t, e, n, i, r, 0), Nr(l, t, e, n, i, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== s36);
}
function u0(s36, t, e, n) {
  let i = [];
  for (let r = 0, a = t.length; r < a; r++) {
    let o = t[r] * n, l = r < a - 1 ? t[r + 1] * n : s36.length, c = vp(s36, o, l, n, false);
    c === c.next && (c.steiner = true), i.push(x0(c));
  }
  i.sort(d0);
  for (let r = 0; r < i.length; r++) e = f0(i[r], e);
  return e;
}
function d0(s36, t) {
  let e = s36.x - t.x;
  if (e === 0 && (e = s36.y - t.y, e === 0)) {
    let n = (s36.next.y - s36.y) / (s36.next.x - s36.x), i = (t.next.y - t.y) / (t.next.x - t.x);
    e = n - i;
  }
  return e;
}
function f0(s36, t) {
  let e = p0(s36, t);
  if (!e) return t;
  let n = Sp(e, s36);
  return Qi(n, n.next), Qi(e, e.next);
}
function p0(s36, t) {
  let e = t, n = s36.x, i = s36.y, r = -1 / 0, a;
  if (Fs(s36, e)) return e;
  do {
    if (Fs(s36, e.next)) return e.next;
    if (i <= e.y && i >= e.next.y && e.next.y !== e.y) {
      let d = e.x + (i - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (d <= n && d > r && (r = d, a = e.x < e.next.x ? e : e.next, d === n)) return a;
    }
    e = e.next;
  } while (e !== t);
  if (!a) return null;
  let o = a, l = a.x, c = a.y, h = 1 / 0;
  e = a;
  do {
    if (n >= e.x && e.x >= l && n !== e.x && yp(i < c ? n : r, i, l, c, i < c ? r : n, i, e.x, e.y)) {
      let d = Math.abs(i - e.y) / (n - e.x);
      Ur(e, s36) && (d < h || d === h && (e.x > a.x || e.x === a.x && m0(a, e))) && (a = e, h = d);
    }
    e = e.next;
  } while (e !== o);
  return a;
}
function m0(s36, t) {
  return xe(s36.prev, s36, t.prev) < 0 && xe(t.next, s36, s36.next) < 0;
}
function g0(s36, t, e, n) {
  let i = s36;
  do
    i.z === 0 && (i.z = Eh(i.x, i.y, t, e, n)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
  while (i !== s36);
  i.prevZ.nextZ = null, i.prevZ = null, _0(i);
}
function _0(s36) {
  let t, e = 1;
  do {
    let n = s36, i;
    s36 = null;
    let r = null;
    for (t = 0; n; ) {
      t++;
      let a = n, o = 0;
      for (let c = 0; c < e && (o++, a = a.nextZ, !!a); c++) ;
      let l = e;
      for (; o > 0 || l > 0 && a; ) o !== 0 && (l === 0 || !a || n.z <= a.z) ? (i = n, n = n.nextZ, o--) : (i = a, a = a.nextZ, l--), r ? r.nextZ = i : s36 = i, i.prevZ = r, r = i;
      n = a;
    }
    r.nextZ = null, e *= 2;
  } while (t > 1);
  return s36;
}
function Eh(s36, t, e, n, i) {
  return s36 = (s36 - e) * i | 0, t = (t - n) * i | 0, s36 = (s36 | s36 << 8) & 16711935, s36 = (s36 | s36 << 4) & 252645135, s36 = (s36 | s36 << 2) & 858993459, s36 = (s36 | s36 << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, s36 | t << 1;
}
function x0(s36) {
  let t = s36, e = s36;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== s36);
  return e;
}
function yp(s36, t, e, n, i, r, a, o) {
  return (i - a) * (t - o) >= (s36 - a) * (r - o) && (s36 - a) * (n - o) >= (e - a) * (t - o) && (e - a) * (r - o) >= (i - a) * (n - o);
}
function lr(s36, t, e, n, i, r, a, o) {
  return !(s36 === a && t === o) && yp(s36, t, e, n, i, r, a, o);
}
function v0(s36, t) {
  return s36.next.i !== t.i && s36.prev.i !== t.i && !y0(s36, t) && (Ur(s36, t) && Ur(t, s36) && M0(s36, t) && (xe(s36.prev, s36, t.prev) || xe(s36, t.prev, t)) || Fs(s36, t) && xe(s36.prev, s36, s36.next) > 0 && xe(t.prev, t, t.next) > 0);
}
function xe(s36, t, e) {
  return (t.y - s36.y) * (e.x - t.x) - (t.x - s36.x) * (e.y - t.y);
}
function Fs(s36, t) {
  return s36.x === t.x && s36.y === t.y;
}
function Mp(s36, t, e, n) {
  let i = Ya(xe(s36, t, e)), r = Ya(xe(s36, t, n)), a = Ya(xe(e, n, s36)), o = Ya(xe(e, n, t));
  return !!(i !== r && a !== o || i === 0 && qa(s36, e, t) || r === 0 && qa(s36, n, t) || a === 0 && qa(e, s36, n) || o === 0 && qa(e, t, n));
}
function qa(s36, t, e) {
  return t.x <= Math.max(s36.x, e.x) && t.x >= Math.min(s36.x, e.x) && t.y <= Math.max(s36.y, e.y) && t.y >= Math.min(s36.y, e.y);
}
function Ya(s36) {
  return s36 > 0 ? 1 : s36 < 0 ? -1 : 0;
}
function y0(s36, t) {
  let e = s36;
  do {
    if (e.i !== s36.i && e.next.i !== s36.i && e.i !== t.i && e.next.i !== t.i && Mp(e, e.next, s36, t)) return true;
    e = e.next;
  } while (e !== s36);
  return false;
}
function Ur(s36, t) {
  return xe(s36.prev, s36, s36.next) < 0 ? xe(s36, t, s36.next) >= 0 && xe(s36, s36.prev, t) >= 0 : xe(s36, t, s36.prev) < 0 || xe(s36, s36.next, t) < 0;
}
function M0(s36, t) {
  let e = s36, n = false, i = (s36.x + t.x) / 2, r = (s36.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && i < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== s36);
  return n;
}
function Sp(s36, t) {
  let e = wh(s36.i, s36.x, s36.y), n = wh(t.i, t.x, t.y), i = s36.next, r = t.prev;
  return s36.next = t, t.prev = s36, e.next = i, i.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n;
}
function nf(s36, t, e, n) {
  let i = wh(s36, t, e);
  return n ? (i.next = n.next, i.prev = n, n.next.prev = i, n.next = i) : (i.prev = i, i.next = i), i;
}
function Fr(s36) {
  s36.next.prev = s36.prev, s36.prev.next = s36.next, s36.prevZ && (s36.prevZ.nextZ = s36.nextZ), s36.nextZ && (s36.nextZ.prevZ = s36.prevZ);
}
function wh(s36, t, e) {
  return { i: s36, x: t, y: e, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function S0(s36, t, e, n) {
  let i = 0;
  for (let r = t, a = e - n; r < e; r += n) i += (s36[a] - s36[r]) * (s36[r + 1] + s36[a + 1]), a = r;
  return i;
}
var Ch = class {
  static triangulate(t, e, n = 2) {
    return a0(t, e, n);
  }
};
var vn = class s21 {
  static area(t) {
    let e = t.length, n = 0;
    for (let i = e - 1, r = 0; r < e; i = r++) n += t[i].x * t[r].y - t[r].x * t[i].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return s21.area(t) < 0;
  }
  static triangulateShape(t, e) {
    let n = [], i = [], r = [];
    sf(t), rf(n, t);
    let a = t.length;
    e.forEach(sf);
    for (let l = 0; l < e.length; l++) i.push(a), a += e[l].length, rf(n, e[l]);
    let o = Ch.triangulate(n, i);
    for (let l = 0; l < o.length; l += 3) r.push(o.slice(l, l + 3));
    return r;
  }
};
function sf(s36) {
  let t = s36.length;
  t > 2 && s36[t - 1].equals(s36[0]) && s36.pop();
}
function rf(s36, t) {
  for (let e = 0; e < t.length; e++) s36.push(t[e].x), s36.push(t[e].y);
}
var Go = class s22 extends Yt {
  constructor(t = new Ki([new Q(0.5, 0.5), new Q(-0.5, 0.5), new Q(-0.5, -0.5), new Q(0.5, -0.5)]), e = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: t, options: e }, t = Array.isArray(t) ? t : [t];
    let n = this, i = [], r = [];
    for (let o = 0, l = t.length; o < l; o++) {
      let c = t[o];
      a(c);
    }
    this.setAttribute("position", new Tt(i, 3)), this.setAttribute("uv", new Tt(r, 2)), this.computeVertexNormals();
    function a(o) {
      let l = [], c = e.curveSegments !== void 0 ? e.curveSegments : 12, h = e.steps !== void 0 ? e.steps : 1, d = e.depth !== void 0 ? e.depth : 1, u = e.bevelEnabled !== void 0 ? e.bevelEnabled : true, f = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2, p = e.bevelSize !== void 0 ? e.bevelSize : f - 0.1, _ = e.bevelOffset !== void 0 ? e.bevelOffset : 0, g = e.bevelSegments !== void 0 ? e.bevelSegments : 3, m = e.extrudePath, M = e.UVGenerator !== void 0 ? e.UVGenerator : b0, S, v = false, E, T, R, x;
      if (m) {
        S = m.getSpacedPoints(h), v = true, u = false;
        let j = m.isCatmullRomCurve3 ? m.closed : false;
        E = m.computeFrenetFrames(h, j), T = new C(), R = new C(), x = new C();
      }
      u || (g = 0, f = 0, p = 0, _ = 0);
      let A = o.extractPoints(c), I = A.shape, P = A.holes;
      if (!vn.isClockWise(I)) {
        I = I.reverse();
        for (let j = 0, nt = P.length; j < nt; j++) {
          let et = P[j];
          vn.isClockWise(et) && (P[j] = et.reverse());
        }
      }
      function H(j) {
        let et = 10000000000000001e-36, xt = j[0];
        for (let mt = 1; mt <= j.length; mt++) {
          let Bt = mt % j.length, Pt = j[Bt], Gt = Pt.x - xt.x, qt = Pt.y - xt.y, L = Gt * Gt + qt * qt, he = Math.max(Math.abs(Pt.x), Math.abs(Pt.y), Math.abs(xt.x), Math.abs(xt.y)), te = et * he * he;
          if (L <= te) {
            j.splice(Bt, 1), mt--;
            continue;
          }
          xt = Pt;
        }
      }
      H(I), P.forEach(H);
      let X = P.length, O = I;
      for (let j = 0; j < X; j++) {
        let nt = P[j];
        I = I.concat(nt);
      }
      function W(j, nt, et) {
        return nt || Rt("ExtrudeGeometry: vec does not exist"), j.clone().addScaledVector(nt, et);
      }
      let G = I.length;
      function K(j, nt, et) {
        let xt, mt, Bt, Pt = j.x - nt.x, Gt = j.y - nt.y, qt = et.x - j.x, L = et.y - j.y, he = Pt * Pt + Gt * Gt, te = Pt * L - Gt * qt;
        if (Math.abs(te) > Number.EPSILON) {
          let w = Math.sqrt(he), y = Math.sqrt(qt * qt + L * L), F = nt.x - Gt / w, V = nt.y + Pt / w, q = et.x - L / y, rt = et.y + qt / y, at = ((q - F) * L - (rt - V) * qt) / (Pt * L - Gt * qt);
          xt = F + Pt * at - j.x, mt = V + Gt * at - j.y;
          let Y = xt * xt + mt * mt;
          if (Y <= 2) return new Q(xt, mt);
          Bt = Math.sqrt(Y / 2);
        } else {
          let w = false;
          Pt > Number.EPSILON ? qt > Number.EPSILON && (w = true) : Pt < -Number.EPSILON ? qt < -Number.EPSILON && (w = true) : Math.sign(Gt) === Math.sign(L) && (w = true), w ? (xt = -Gt, mt = Pt, Bt = Math.sqrt(he)) : (xt = Pt, mt = Gt, Bt = Math.sqrt(he / 2));
        }
        return new Q(xt / Bt, mt / Bt);
      }
      let it = [];
      for (let j = 0, nt = O.length, et = nt - 1, xt = j + 1; j < nt; j++, et++, xt++) et === nt && (et = 0), xt === nt && (xt = 0), it[j] = K(O[j], O[et], O[xt]);
      let ut = [], lt, bt = it.concat();
      for (let j = 0, nt = X; j < nt; j++) {
        let et = P[j];
        lt = [];
        for (let xt = 0, mt = et.length, Bt = mt - 1, Pt = xt + 1; xt < mt; xt++, Bt++, Pt++) Bt === mt && (Bt = 0), Pt === mt && (Pt = 0), lt[xt] = K(et[xt], et[Bt], et[Pt]);
        ut.push(lt), bt = bt.concat(lt);
      }
      let Qt;
      if (g === 0) Qt = vn.triangulateShape(O, P);
      else {
        let j = [], nt = [];
        for (let et = 0; et < g; et++) {
          let xt = et / g, mt = f * Math.cos(xt * Math.PI / 2), Bt = p * Math.sin(xt * Math.PI / 2) + _;
          for (let Pt = 0, Gt = O.length; Pt < Gt; Pt++) {
            let qt = W(O[Pt], it[Pt], Bt);
            Nt(qt.x, qt.y, -mt), xt === 0 && j.push(qt);
          }
          for (let Pt = 0, Gt = X; Pt < Gt; Pt++) {
            let qt = P[Pt];
            lt = ut[Pt];
            let L = [];
            for (let he = 0, te = qt.length; he < te; he++) {
              let w = W(qt[he], lt[he], Bt);
              Nt(w.x, w.y, -mt), xt === 0 && L.push(w);
            }
            xt === 0 && nt.push(L);
          }
        }
        Qt = vn.triangulateShape(j, nt);
      }
      let de = Qt.length, ne = p + _;
      for (let j = 0; j < G; j++) {
        let nt = u ? W(I[j], bt[j], ne) : I[j];
        v ? (R.copy(E.normals[0]).multiplyScalar(nt.x), T.copy(E.binormals[0]).multiplyScalar(nt.y), x.copy(S[0]).add(R).add(T), Nt(x.x, x.y, x.z)) : Nt(nt.x, nt.y, 0);
      }
      for (let j = 1; j <= h; j++) for (let nt = 0; nt < G; nt++) {
        let et = u ? W(I[nt], bt[nt], ne) : I[nt];
        v ? (R.copy(E.normals[j]).multiplyScalar(et.x), T.copy(E.binormals[j]).multiplyScalar(et.y), x.copy(S[j]).add(R).add(T), Nt(x.x, x.y, x.z)) : Nt(et.x, et.y, d / h * j);
      }
      for (let j = g - 1; j >= 0; j--) {
        let nt = j / g, et = f * Math.cos(nt * Math.PI / 2), xt = p * Math.sin(nt * Math.PI / 2) + _;
        for (let mt = 0, Bt = O.length; mt < Bt; mt++) {
          let Pt = W(O[mt], it[mt], xt);
          Nt(Pt.x, Pt.y, d + et);
        }
        for (let mt = 0, Bt = P.length; mt < Bt; mt++) {
          let Pt = P[mt];
          lt = ut[mt];
          for (let Gt = 0, qt = Pt.length; Gt < qt; Gt++) {
            let L = W(Pt[Gt], lt[Gt], xt);
            v ? Nt(L.x, L.y + S[h - 1].y, S[h - 1].x + et) : Nt(L.x, L.y, d + et);
          }
        }
      }
      J(), ct();
      function J() {
        let j = i.length / 3;
        if (u) {
          let nt = 0, et = G * nt;
          for (let xt = 0; xt < de; xt++) {
            let mt = Qt[xt];
            kt(mt[2] + et, mt[1] + et, mt[0] + et);
          }
          nt = h + g * 2, et = G * nt;
          for (let xt = 0; xt < de; xt++) {
            let mt = Qt[xt];
            kt(mt[0] + et, mt[1] + et, mt[2] + et);
          }
        } else {
          for (let nt = 0; nt < de; nt++) {
            let et = Qt[nt];
            kt(et[2], et[1], et[0]);
          }
          for (let nt = 0; nt < de; nt++) {
            let et = Qt[nt];
            kt(et[0] + G * h, et[1] + G * h, et[2] + G * h);
          }
        }
        n.addGroup(j, i.length / 3 - j, 0);
      }
      function ct() {
        let j = i.length / 3, nt = 0;
        st(O, nt), nt += O.length;
        for (let et = 0, xt = P.length; et < xt; et++) {
          let mt = P[et];
          st(mt, nt), nt += mt.length;
        }
        n.addGroup(j, i.length / 3 - j, 1);
      }
      function st(j, nt) {
        let et = j.length;
        for (; --et >= 0; ) {
          let xt = et, mt = et - 1;
          mt < 0 && (mt = j.length - 1);
          for (let Bt = 0, Pt = h + g * 2; Bt < Pt; Bt++) {
            let Gt = G * Bt, qt = G * (Bt + 1), L = nt + xt + Gt, he = nt + mt + Gt, te = nt + mt + qt, w = nt + xt + qt;
            Ot(L, he, te, w);
          }
        }
      }
      function Nt(j, nt, et) {
        l.push(j), l.push(nt), l.push(et);
      }
      function kt(j, nt, et) {
        se(j), se(nt), se(et);
        let xt = i.length / 3, mt = M.generateTopUV(n, i, xt - 3, xt - 2, xt - 1);
        Wt(mt[0]), Wt(mt[1]), Wt(mt[2]);
      }
      function Ot(j, nt, et, xt) {
        se(j), se(nt), se(xt), se(nt), se(et), se(xt);
        let mt = i.length / 3, Bt = M.generateSideWallUV(n, i, mt - 6, mt - 3, mt - 2, mt - 1);
        Wt(Bt[0]), Wt(Bt[1]), Wt(Bt[3]), Wt(Bt[1]), Wt(Bt[2]), Wt(Bt[3]);
      }
      function se(j) {
        i.push(l[j * 3 + 0]), i.push(l[j * 3 + 1]), i.push(l[j * 3 + 2]);
      }
      function Wt(j) {
        r.push(j.x), r.push(j.y);
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    let t = super.toJSON(), e = this.parameters.shapes, n = this.parameters.options;
    return T0(e, n, t);
  }
  static fromJSON(t, e) {
    let n = [];
    for (let r = 0, a = t.shapes.length; r < a; r++) {
      let o = e[t.shapes[r]];
      n.push(o);
    }
    let i = t.options.extrudePath;
    return i !== void 0 && (t.options.extrudePath = new Vo[i.type]().fromJSON(i)), new s22(n, t.options);
  }
};
var b0 = { generateTopUV: function(s36, t, e, n, i) {
  let r = t[e * 3], a = t[e * 3 + 1], o = t[n * 3], l = t[n * 3 + 1], c = t[i * 3], h = t[i * 3 + 1];
  return [new Q(r, a), new Q(o, l), new Q(c, h)];
}, generateSideWallUV: function(s36, t, e, n, i, r) {
  let a = t[e * 3], o = t[e * 3 + 1], l = t[e * 3 + 2], c = t[n * 3], h = t[n * 3 + 1], d = t[n * 3 + 2], u = t[i * 3], f = t[i * 3 + 1], p = t[i * 3 + 2], _ = t[r * 3], g = t[r * 3 + 1], m = t[r * 3 + 2];
  return Math.abs(o - h) < Math.abs(a - c) ? [new Q(a, 1 - l), new Q(c, 1 - d), new Q(u, 1 - p), new Q(_, 1 - m)] : [new Q(o, 1 - l), new Q(h, 1 - d), new Q(f, 1 - p), new Q(g, 1 - m)];
} };
function T0(s36, t, e) {
  if (e.shapes = [], Array.isArray(s36)) for (let n = 0, i = s36.length; n < i; n++) {
    let r = s36[n];
    e.shapes.push(r.uuid);
  }
  else e.shapes.push(s36.uuid);
  return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
var Ho = class s23 extends vi {
  constructor(t = 1, e = 0) {
    let n = (1 + Math.sqrt(5)) / 2, i = [-1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n, 0, -1, -n, 0, 1], r = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
    super(i, r, t, e), this.type = "IcosahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new s23(t.radius, t.detail);
  }
};
var Wo = class s24 extends Yt {
  constructor(t = [new Q(0, -0.5), new Q(0.5, 0), new Q(0, 0.5)], e = 12, n = 0, i = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = { points: t, segments: e, phiStart: n, phiLength: i }, e = Math.floor(e), i = Vt(i, 0, Math.PI * 2);
    let r = [], a = [], o = [], l = [], c = [], h = 1 / e, d = new C(), u = new Q(), f = new C(), p = new C(), _ = new C(), g = 0, m = 0;
    for (let M = 0; M <= t.length - 1; M++) switch (M) {
      case 0:
        g = t[M + 1].x - t[M].x, m = t[M + 1].y - t[M].y, f.x = m * 1, f.y = -g, f.z = m * 0, _.copy(f), f.normalize(), l.push(f.x, f.y, f.z);
        break;
      case t.length - 1:
        l.push(_.x, _.y, _.z);
        break;
      default:
        g = t[M + 1].x - t[M].x, m = t[M + 1].y - t[M].y, f.x = m * 1, f.y = -g, f.z = m * 0, p.copy(f), f.x += _.x, f.y += _.y, f.z += _.z, f.normalize(), l.push(f.x, f.y, f.z), _.copy(p);
    }
    for (let M = 0; M <= e; M++) {
      let S = n + M * h * i, v = Math.sin(S), E = Math.cos(S);
      for (let T = 0; T <= t.length - 1; T++) {
        d.x = t[T].x * v, d.y = t[T].y, d.z = t[T].x * E, a.push(d.x, d.y, d.z), u.x = M / e, u.y = T / (t.length - 1), o.push(u.x, u.y);
        let R = l[3 * T + 0] * v, x = l[3 * T + 1], A = l[3 * T + 0] * E;
        c.push(R, x, A);
      }
    }
    for (let M = 0; M < e; M++) for (let S = 0; S < t.length - 1; S++) {
      let v = S + M * t.length, E = v, T = v + t.length, R = v + t.length + 1, x = v + 1;
      r.push(E, T, x), r.push(R, x, T);
    }
    this.setIndex(r), this.setAttribute("position", new Tt(a, 3)), this.setAttribute("uv", new Tt(o, 2)), this.setAttribute("normal", new Tt(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s24(t.points, t.segments, t.phiStart, t.phiLength);
  }
};
var Or = class s25 extends vi {
  constructor(t = 1, e = 0) {
    let n = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], i = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2];
    super(n, i, t, e), this.type = "OctahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new s25(t.radius, t.detail);
  }
};
var Os = class s26 extends Yt {
  constructor(t = 1, e = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: t, height: e, widthSegments: n, heightSegments: i };
    let r = t / 2, a = e / 2, o = Math.floor(n), l = Math.floor(i), c = o + 1, h = l + 1, d = t / o, u = e / l, f = [], p = [], _ = [], g = [];
    for (let m = 0; m < h; m++) {
      let M = m * u - a;
      for (let S = 0; S < c; S++) {
        let v = S * d - r;
        p.push(v, -M, 0), _.push(0, 0, 1), g.push(S / o), g.push(1 - m / l);
      }
    }
    for (let m = 0; m < l; m++) for (let M = 0; M < o; M++) {
      let S = M + c * m, v = M + c * (m + 1), E = M + 1 + c * (m + 1), T = M + 1 + c * m;
      f.push(S, v, T), f.push(v, E, T);
    }
    this.setIndex(f), this.setAttribute("position", new Tt(p, 3)), this.setAttribute("normal", new Tt(_, 3)), this.setAttribute("uv", new Tt(g, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s26(t.width, t.height, t.widthSegments, t.heightSegments);
  }
};
var Xo = class s27 extends Yt {
  constructor(t = 0.5, e = 1, n = 32, i = 1, r = 0, a = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = { innerRadius: t, outerRadius: e, thetaSegments: n, phiSegments: i, thetaStart: r, thetaLength: a }, n = Math.max(3, n), i = Math.max(1, i);
    let o = [], l = [], c = [], h = [], d = t, u = (e - t) / i, f = new C(), p = new Q();
    for (let _ = 0; _ <= i; _++) {
      for (let g = 0; g <= n; g++) {
        let m = r + g / n * a;
        f.x = d * Math.cos(m), f.y = d * Math.sin(m), l.push(f.x, f.y, f.z), c.push(0, 0, 1), p.x = (f.x / e + 1) / 2, p.y = (f.y / e + 1) / 2, h.push(p.x, p.y);
      }
      d += u;
    }
    for (let _ = 0; _ < i; _++) {
      let g = _ * (n + 1);
      for (let m = 0; m < n; m++) {
        let M = m + g, S = M, v = M + n + 1, E = M + n + 2, T = M + 1;
        o.push(S, v, T), o.push(v, E, T);
      }
    }
    this.setIndex(o), this.setAttribute("position", new Tt(l, 3)), this.setAttribute("normal", new Tt(c, 3)), this.setAttribute("uv", new Tt(h, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s27(t.innerRadius, t.outerRadius, t.thetaSegments, t.phiSegments, t.thetaStart, t.thetaLength);
  }
};
var qo = class s28 extends Yt {
  constructor(t = new Ki([new Q(0, 0.5), new Q(-0.5, -0.5), new Q(0.5, -0.5)]), e = 12) {
    super(), this.type = "ShapeGeometry", this.parameters = { shapes: t, curveSegments: e };
    let n = [], i = [], r = [], a = [], o = 0, l = 0;
    if (Array.isArray(t) === false) c(t);
    else for (let h = 0; h < t.length; h++) c(t[h]), this.addGroup(o, l, h), o += l, l = 0;
    this.setIndex(n), this.setAttribute("position", new Tt(i, 3)), this.setAttribute("normal", new Tt(r, 3)), this.setAttribute("uv", new Tt(a, 2));
    function c(h) {
      let d = i.length / 3, u = h.extractPoints(e), f = u.shape, p = u.holes;
      vn.isClockWise(f) === false && (f = f.reverse());
      for (let g = 0, m = p.length; g < m; g++) {
        let M = p[g];
        vn.isClockWise(M) === true && (p[g] = M.reverse());
      }
      let _ = vn.triangulateShape(f, p);
      for (let g = 0, m = p.length; g < m; g++) {
        let M = p[g];
        f = f.concat(M);
      }
      for (let g = 0, m = f.length; g < m; g++) {
        let M = f[g];
        i.push(M.x, M.y, 0), r.push(0, 0, 1), a.push(M.x, M.y);
      }
      for (let g = 0, m = _.length; g < m; g++) {
        let M = _[g], S = M[0] + d, v = M[1] + d, E = M[2] + d;
        n.push(S, v, E), l += 3;
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    let t = super.toJSON(), e = this.parameters.shapes;
    return A0(e, t);
  }
  static fromJSON(t, e) {
    let n = [];
    for (let i = 0, r = t.shapes.length; i < r; i++) {
      let a = e[t.shapes[i]];
      n.push(a);
    }
    return new s28(n, t.curveSegments);
  }
};
function A0(s36, t) {
  if (t.shapes = [], Array.isArray(s36)) for (let e = 0, n = s36.length; e < n; e++) {
    let i = s36[e];
    t.shapes.push(i.uuid);
  }
  else t.shapes.push(s36.uuid);
  return t;
}
var Br = class s29 extends Yt {
  constructor(t = 1, e = 32, n = 16, i = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: t, widthSegments: e, heightSegments: n, phiStart: i, phiLength: r, thetaStart: a, thetaLength: o }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    let l = Math.min(a + o, Math.PI), c = 0, h = [], d = new C(), u = new C(), f = [], p = [], _ = [], g = [];
    for (let m = 0; m <= n; m++) {
      let M = [], S = m / n, v = a + S * o, E = t * Math.cos(v), T = Math.sqrt(t * t - E * E), R = 0;
      m === 0 && a === 0 ? R = 0.5 / e : m === n && l === Math.PI && (R = -0.5 / e);
      for (let x = 0; x <= e; x++) {
        let A = x / e, I = i + A * r;
        d.x = -T * Math.cos(I), d.y = E, d.z = T * Math.sin(I), p.push(d.x, d.y, d.z), u.copy(d).normalize(), _.push(u.x, u.y, u.z), g.push(A + R, 1 - S), M.push(c++);
      }
      h.push(M);
    }
    for (let m = 0; m < n; m++) for (let M = 0; M < e; M++) {
      let S = h[m][M + 1], v = h[m][M], E = h[m + 1][M], T = h[m + 1][M + 1];
      (m !== 0 || a > 0) && f.push(S, v, T), (m !== n - 1 || l < Math.PI) && f.push(v, E, T);
    }
    this.setIndex(f), this.setAttribute("position", new Tt(p, 3)), this.setAttribute("normal", new Tt(_, 3)), this.setAttribute("uv", new Tt(g, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s29(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
};
var Yo = class s30 extends vi {
  constructor(t = 1, e = 0) {
    let n = [1, 1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1], i = [2, 1, 0, 0, 3, 2, 1, 3, 0, 2, 3, 1];
    super(n, i, t, e), this.type = "TetrahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new s30(t.radius, t.detail);
  }
};
var Zo = class s31 extends Yt {
  constructor(t = 1, e = 0.4, n = 12, i = 48, r = Math.PI * 2, a = 0, o = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: t, tube: e, radialSegments: n, tubularSegments: i, arc: r, thetaStart: a, thetaLength: o }, n = Math.floor(n), i = Math.floor(i);
    let l = [], c = [], h = [], d = [], u = new C(), f = new C(), p = new C();
    for (let _ = 0; _ <= n; _++) {
      let g = a + _ / n * o;
      for (let m = 0; m <= i; m++) {
        let M = m / i * r;
        f.x = (t + e * Math.cos(g)) * Math.cos(M), f.y = (t + e * Math.cos(g)) * Math.sin(M), f.z = e * Math.sin(g), c.push(f.x, f.y, f.z), u.x = t * Math.cos(M), u.y = t * Math.sin(M), p.subVectors(f, u).normalize(), h.push(p.x, p.y, p.z), d.push(m / i), d.push(_ / n);
      }
    }
    for (let _ = 1; _ <= n; _++) for (let g = 1; g <= i; g++) {
      let m = (i + 1) * _ + g - 1, M = (i + 1) * (_ - 1) + g - 1, S = (i + 1) * (_ - 1) + g, v = (i + 1) * _ + g;
      l.push(m, M, v), l.push(M, S, v);
    }
    this.setIndex(l), this.setAttribute("position", new Tt(c, 3)), this.setAttribute("normal", new Tt(h, 3)), this.setAttribute("uv", new Tt(d, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s31(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
};
var Jo = class s32 extends Yt {
  constructor(t = 1, e = 0.4, n = 64, i = 8, r = 2, a = 3) {
    super(), this.type = "TorusKnotGeometry", this.parameters = { radius: t, tube: e, tubularSegments: n, radialSegments: i, p: r, q: a }, n = Math.floor(n), i = Math.floor(i);
    let o = [], l = [], c = [], h = [], d = new C(), u = new C(), f = new C(), p = new C(), _ = new C(), g = new C(), m = new C();
    for (let S = 0; S <= n; ++S) {
      let v = S / n * r * Math.PI * 2;
      M(v, r, a, t, f), M(v + 0.01, r, a, t, p), g.subVectors(p, f), m.addVectors(p, f), _.crossVectors(g, m), m.crossVectors(_, g), _.normalize(), m.normalize();
      for (let E = 0; E <= i; ++E) {
        let T = E / i * Math.PI * 2, R = -e * Math.cos(T), x = e * Math.sin(T);
        d.x = f.x + (R * m.x + x * _.x), d.y = f.y + (R * m.y + x * _.y), d.z = f.z + (R * m.z + x * _.z), l.push(d.x, d.y, d.z), u.subVectors(d, f).normalize(), c.push(u.x, u.y, u.z), h.push(S / n), h.push(E / i);
      }
    }
    for (let S = 1; S <= n; S++) for (let v = 1; v <= i; v++) {
      let E = (i + 1) * (S - 1) + (v - 1), T = (i + 1) * S + (v - 1), R = (i + 1) * S + v, x = (i + 1) * (S - 1) + v;
      o.push(E, T, x), o.push(T, R, x);
    }
    this.setIndex(o), this.setAttribute("position", new Tt(l, 3)), this.setAttribute("normal", new Tt(c, 3)), this.setAttribute("uv", new Tt(h, 2));
    function M(S, v, E, T, R) {
      let x = Math.cos(S), A = Math.sin(S), I = E / v * S, P = Math.cos(I);
      R.x = T * (2 + P) * 0.5 * x, R.y = T * (2 + P) * A * 0.5, R.z = T * Math.sin(I) * 0.5;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new s32(t.radius, t.tube, t.tubularSegments, t.radialSegments, t.p, t.q);
  }
};
var $o = class s33 extends Yt {
  constructor(t = new Lr(new C(-1, -1, 0), new C(-1, 1, 0), new C(1, 1, 0)), e = 64, n = 1, i = 8, r = false) {
    super(), this.type = "TubeGeometry", this.parameters = { path: t, tubularSegments: e, radius: n, radialSegments: i, closed: r };
    let a = t.computeFrenetFrames(e, r);
    this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
    let o = new C(), l = new C(), c = new Q(), h = new C(), d = [], u = [], f = [], p = [];
    _(), this.setIndex(p), this.setAttribute("position", new Tt(d, 3)), this.setAttribute("normal", new Tt(u, 3)), this.setAttribute("uv", new Tt(f, 2));
    function _() {
      for (let S = 0; S < e; S++) g(S);
      g(r === false ? e : 0), M(), m();
    }
    function g(S) {
      h = t.getPointAt(S / e, h);
      let v = a.normals[S], E = a.binormals[S];
      for (let T = 0; T <= i; T++) {
        let R = T / i * Math.PI * 2, x = Math.sin(R), A = -Math.cos(R);
        l.x = A * v.x + x * E.x, l.y = A * v.y + x * E.y, l.z = A * v.z + x * E.z, l.normalize(), u.push(l.x, l.y, l.z), o.x = h.x + n * l.x, o.y = h.y + n * l.y, o.z = h.z + n * l.z, d.push(o.x, o.y, o.z);
      }
    }
    function m() {
      for (let S = 1; S <= e; S++) for (let v = 1; v <= i; v++) {
        let E = (i + 1) * (S - 1) + (v - 1), T = (i + 1) * S + (v - 1), R = (i + 1) * S + v, x = (i + 1) * (S - 1) + v;
        p.push(E, T, x), p.push(T, R, x);
      }
    }
    function M() {
      for (let S = 0; S <= e; S++) for (let v = 0; v <= i; v++) c.x = S / e, c.y = v / i, f.push(c.x, c.y);
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.path = this.parameters.path.toJSON(), t;
  }
  static fromJSON(t) {
    return new s33(new Vo[t.path.type]().fromJSON(t.path), t.tubularSegments, t.radius, t.radialSegments, t.closed);
  }
};
var Ko = class extends Yt {
  constructor(t = null) {
    if (super(), this.type = "WireframeGeometry", this.parameters = { geometry: t }, t !== null) {
      let e = [], n = /* @__PURE__ */ new Set(), i = new C(), r = new C();
      if (t.index !== null) {
        let a = t.attributes.position, o = t.index, l = t.groups;
        l.length === 0 && (l = [{ start: 0, count: o.count, materialIndex: 0 }]);
        for (let c = 0, h = l.length; c < h; ++c) {
          let d = l[c], u = d.start, f = d.count;
          for (let p = u, _ = u + f; p < _; p += 3) for (let g = 0; g < 3; g++) {
            let m = o.getX(p + g), M = o.getX(p + (g + 1) % 3);
            i.fromBufferAttribute(a, m), r.fromBufferAttribute(a, M), af(i, r, n) === true && (e.push(i.x, i.y, i.z), e.push(r.x, r.y, r.z));
          }
        }
      } else {
        let a = t.attributes.position;
        for (let o = 0, l = a.count / 3; o < l; o++) for (let c = 0; c < 3; c++) {
          let h = 3 * o + c, d = 3 * o + (c + 1) % 3;
          i.fromBufferAttribute(a, h), r.fromBufferAttribute(a, d), af(i, r, n) === true && (e.push(i.x, i.y, i.z), e.push(r.x, r.y, r.z));
        }
      }
      this.setAttribute("position", new Tt(e, 3));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
};
function af(s36, t, e) {
  let n = `${s36.x},${s36.y},${s36.z}-${t.x},${t.y},${t.z}`, i = `${t.x},${t.y},${t.z}-${s36.x},${s36.y},${s36.z}`;
  return e.has(n) === true || e.has(i) === true ? false : (e.add(n), e.add(i), true);
}
var of = Object.freeze({ __proto__: null, BoxGeometry: Ji, CapsuleGeometry: Lo, CircleGeometry: Do, ConeGeometry: Cr, CylinderGeometry: wr, DodecahedronGeometry: No, EdgesGeometry: Uo, ExtrudeGeometry: Go, IcosahedronGeometry: Ho, LatheGeometry: Wo, OctahedronGeometry: Or, PlaneGeometry: Os, PolyhedronGeometry: vi, RingGeometry: Xo, ShapeGeometry: qo, SphereGeometry: Br, TetrahedronGeometry: Yo, TorusGeometry: Zo, TorusKnotGeometry: Jo, TubeGeometry: $o, WireframeGeometry: Ko });
function ns(s36) {
  let t = {};
  for (let e in s36) {
    t[e] = {};
    for (let n in s36[e]) {
      let i = s36[e][n];
      if (lf(i)) i.isRenderTargetTexture ? (ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = i.clone();
      else if (Array.isArray(i)) if (lf(i[0])) {
        let r = [];
        for (let a = 0, o = i.length; a < o; a++) r[a] = i[a].clone();
        t[e][n] = r;
      } else t[e][n] = i.slice();
      else t[e][n] = i;
    }
  }
  return t;
}
function He(s36) {
  let t = {};
  for (let e = 0; e < s36.length; e++) {
    let n = ns(s36[e]);
    for (let i in n) t[i] = n[i];
  }
  return t;
}
function lf(s36) {
  return s36 && (s36.isColor || s36.isMatrix3 || s36.isMatrix4 || s36.isVector2 || s36.isVector3 || s36.isVector4 || s36.isTexture || s36.isQuaternion);
}
function E0(s36) {
  let t = [];
  for (let e = 0; e < s36.length; e++) t.push(s36[e].clone());
  return t;
}
function qu(s36) {
  let t = s36.getRenderTarget();
  return t === null ? s36.outputColorSpace : t.isXRRenderTarget === true ? t.texture.colorSpace : ee.workingColorSpace;
}
var bp = { clone: ns, merge: He };
var w0 = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`;
var C0 = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
var en = class extends Pe {
  constructor(t) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = w0, this.fragmentShader = C0, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = ns(t.uniforms), this.uniformsGroups = E0(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this.defaultAttributeValues = Object.assign({}, t.defaultAttributeValues), this.index0AttributeName = t.index0AttributeName, this.uniformsNeedUpdate = t.uniformsNeedUpdate, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (let i in this.uniforms) {
      let a = this.uniforms[i].value;
      a && a.isTexture ? e.uniforms[i] = { type: "t", value: a.toJSON(t).uuid } : a && a.isColor ? e.uniforms[i] = { type: "c", value: a.getHex() } : a && a.isVector2 ? e.uniforms[i] = { type: "v2", value: a.toArray() } : a && a.isVector3 ? e.uniforms[i] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? e.uniforms[i] = { type: "v4", value: a.toArray() } : a && a.isMatrix3 ? e.uniforms[i] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? e.uniforms[i] = { type: "m4", value: a.toArray() } : e.uniforms[i] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    let n = {};
    for (let i in this.extensions) this.extensions[i] === true && (n[i] = true);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
  fromJSON(t, e) {
    if (super.fromJSON(t, e), t.uniforms !== void 0) for (let n in t.uniforms) {
      let i = t.uniforms[n];
      switch (this.uniforms[n] = {}, i.type) {
        case "t":
          this.uniforms[n].value = e[i.value] || null;
          break;
        case "c":
          this.uniforms[n].value = new St().setHex(i.value);
          break;
        case "v2":
          this.uniforms[n].value = new Q().fromArray(i.value);
          break;
        case "v3":
          this.uniforms[n].value = new C().fromArray(i.value);
          break;
        case "v4":
          this.uniforms[n].value = new ce().fromArray(i.value);
          break;
        case "m3":
          this.uniforms[n].value = new Xt().fromArray(i.value);
          break;
        case "m4":
          this.uniforms[n].value = new Ht().fromArray(i.value);
          break;
        default:
          this.uniforms[n].value = i.value;
      }
    }
    if (t.defines !== void 0 && (this.defines = t.defines), t.vertexShader !== void 0 && (this.vertexShader = t.vertexShader), t.fragmentShader !== void 0 && (this.fragmentShader = t.fragmentShader), t.glslVersion !== void 0 && (this.glslVersion = t.glslVersion), t.extensions !== void 0) for (let n in t.extensions) this.extensions[n] = t.extensions[n];
    return t.lights !== void 0 && (this.lights = t.lights), t.clipping !== void 0 && (this.clipping = t.clipping), this;
  }
};
var zr = class extends en {
  constructor(t) {
    super(t), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
  }
};
var Vr = class extends Pe {
  constructor(t) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new St(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new St(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = ei, this.normalScale = new Q(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new yn(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
};
var il = class extends Pe {
  constructor(t) {
    super(), this.isMeshLambertMaterial = true, this.type = "MeshLambertMaterial", this.color = new St(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new St(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = ei, this.normalScale = new Q(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new yn(), this.combine = Qr, this.reflectivity = 1, this.envMapIntensity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.envMapIntensity = t.envMapIntensity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
};
var kr = class extends Pe {
  constructor(t) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = sp, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
};
var Gr = class extends Pe {
  constructor(t) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
};
function ki(s36, t) {
  return !s36 || s36.constructor === t ? s36 : typeof t.BYTES_PER_ELEMENT == "number" ? new t(s36) : Array.prototype.slice.call(s36);
}
var yi = class {
  constructor(t, e, n, i) {
    this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = i !== void 0 ? i : new e.constructor(n), this.sampleValues = e, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(t) {
    let e = this.parameterPositions, n = this._cachedIndex, i = e[n], r = e[n - 1];
    t: {
      e: {
        let a;
        n: {
          i: if (!(t < i)) {
            for (let o = n + 2; ; ) {
              if (i === void 0) {
                if (t < r) break i;
                return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
              }
              if (n === o) break;
              if (r = i, i = e[++n], t < i) break e;
            }
            a = e.length;
            break n;
          }
          if (!(t >= r)) {
            let o = e[1];
            t < o && (n = 2, r = o);
            for (let l = n - 2; ; ) {
              if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (n === l) break;
              if (i = r, r = e[--n - 1], t >= r) break e;
            }
            a = n, n = 0;
            break n;
          }
          break t;
        }
        for (; n < a; ) {
          let o = n + a >>> 1;
          t < e[o] ? a = o : n = o + 1;
        }
        if (i = e[n], r = e[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (i === void 0) return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
      }
      this._cachedIndex = n, this.intervalChanged_(n, r, i);
    }
    return this.interpolate_(n, r, t, i);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(t) {
    let e = this.resultBuffer, n = this.sampleValues, i = this.valueSize, r = t * i;
    for (let a = 0; a !== i; ++a) e[a] = n[r + a];
    return e;
  }
  interpolate_() {
    throw new Error("THREE.Interpolant: Call to abstract method.");
  }
  intervalChanged_() {
  }
};
var al = class extends yi {
  constructor(t, e, n, i) {
    super(t, e, n, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: zi, endingEnd: zi };
  }
  intervalChanged_(t, e, n) {
    let i = this.parameterPositions, r = t - 2, a = t + 1, o = i[r], l = i[a];
    if (o === void 0) switch (this.getSettings_().endingStart) {
      case Vi:
        r = t, o = 2 * e - n;
        break;
      case mr:
        r = i.length - 2, o = e + i[r] - i[r + 1];
        break;
      default:
        r = t, o = n;
    }
    if (l === void 0) switch (this.getSettings_().endingEnd) {
      case Vi:
        a = t, l = 2 * n - e;
        break;
      case mr:
        a = 1, l = n + i[1] - i[0];
        break;
      default:
        a = t - 1, l = e;
    }
    let c = (n - e) * 0.5, h = this.valueSize;
    this._weightPrev = c / (e - o), this._weightNext = c / (l - n), this._offsetPrev = r * h, this._offsetNext = a * h;
  }
  interpolate_(t, e, n, i) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = t * o, c = l - o, h = this._offsetPrev, d = this._offsetNext, u = this._weightPrev, f = this._weightNext, p = (n - e) / (i - e), _ = p * p, g = _ * p, m = -u * g + 2 * u * _ - u * p, M = (1 + u) * g + (-1.5 - 2 * u) * _ + (-0.5 + u) * p + 1, S = (-1 - f) * g + (1.5 + f) * _ + 0.5 * p, v = f * g - f * _;
    for (let E = 0; E !== o; ++E) r[E] = m * a[h + E] + M * a[c + E] + S * a[l + E] + v * a[d + E];
    return r;
  }
};
var Hr = class extends yi {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
  interpolate_(t, e, n, i) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = t * o, c = l - o, h = (n - e) / (i - e), d = 1 - h;
    for (let u = 0; u !== o; ++u) r[u] = a[c + u] * d + a[l + u] * h;
    return r;
  }
};
var ol = class extends yi {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
  interpolate_(t) {
    return this.copySampleValue_(t - 1);
  }
};
var ll = class extends yi {
  interpolate_(t, e, n, i) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = t * o, c = l - o, h = this.inTangents, d = this.outTangents;
    if (!h || !d) {
      let p = (n - e) / (i - e), _ = 1 - p;
      for (let g = 0; g !== o; ++g) r[g] = a[c + g] * _ + a[l + g] * p;
      return r;
    }
    let u = o * 2, f = t - 1;
    for (let p = 0; p !== o; ++p) {
      let _ = a[c + p], g = a[l + p], m = f * u + p * 2, M = d[m], S = d[m + 1], v = t * u + p * 2, E = h[v], T = h[v + 1], R = (n - e) / (i - e), x, A, I, P, N;
      for (let H = 0; H < 8; H++) {
        x = R * R, A = x * R, I = 1 - R, P = I * I, N = P * I;
        let O = N * e + 3 * P * R * M + 3 * I * x * E + A * i - n;
        if (Math.abs(O) < 1e-10) break;
        let W = 3 * P * (M - e) + 6 * I * R * (E - M) + 3 * x * (i - E);
        if (Math.abs(W) < 1e-10) break;
        R = R - O / W, R = Math.max(0, Math.min(1, R));
      }
      r[p] = N * _ + 3 * P * R * S + 3 * I * x * T + A * g;
    }
    return r;
  }
};
var nn = class {
  constructor(t, e, n, i) {
    if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
    this.name = t, this.times = ki(e, this.TimeBufferType), this.values = ki(n, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
  }
  static toJSON(t) {
    let e = t.constructor, n;
    if (e.toJSON !== this.toJSON) n = e.toJSON(t);
    else {
      n = { name: t.name, times: ki(t.times, Array), values: ki(t.values, Array) };
      let i = t.getInterpolation();
      i !== t.DefaultInterpolation && (n.interpolation = i);
    }
    return n.type = t.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(t) {
    return new ol(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodLinear(t) {
    return new Hr(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodSmooth(t) {
    return new al(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodBezier(t) {
    let e = new ll(this.times, this.values, this.getValueSize(), t);
    return this.settings && (e.inTangents = this.settings.inTangents, e.outTangents = this.settings.outTangents), e;
  }
  setInterpolation(t) {
    let e;
    switch (t) {
      case pr:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case po:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case io:
        e = this.InterpolantFactoryMethodSmooth;
        break;
      case oh:
        e = this.InterpolantFactoryMethodBezier;
        break;
    }
    if (e === void 0) {
      let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0) if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
      else throw new Error(n);
      return ot("KeyframeTrack:", n), this;
    }
    return this.createInterpolant = e, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return pr;
      case this.InterpolantFactoryMethodLinear:
        return po;
      case this.InterpolantFactoryMethodSmooth:
        return io;
      case this.InterpolantFactoryMethodBezier:
        return oh;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(t) {
    if (t !== 0) {
      let e = this.times;
      for (let n = 0, i = e.length; n !== i; ++n) e[n] += t;
    }
    return this;
  }
  scale(t) {
    if (t !== 1) {
      let e = this.times;
      for (let n = 0, i = e.length; n !== i; ++n) e[n] *= t;
    }
    return this;
  }
  trim(t, e) {
    let n = this.times, i = n.length, r = 0, a = i - 1;
    for (; r !== i && n[r] < t; ) ++r;
    for (; a !== -1 && n[a] > e; ) --a;
    if (++a, r !== 0 || a !== i) {
      r >= a && (a = Math.max(a, 1), r = a - 1);
      let o = this.getValueSize();
      this.times = n.slice(r, a), this.values = this.values.slice(r * o, a * o);
    }
    return this;
  }
  validate() {
    let t = true, e = this.getValueSize();
    e - Math.floor(e) !== 0 && (Rt("KeyframeTrack: Invalid value size in track.", this), t = false);
    let n = this.times, i = this.values, r = n.length;
    r === 0 && (Rt("KeyframeTrack: Track is empty.", this), t = false);
    let a = null;
    for (let o = 0; o !== r; o++) {
      let l = n[o];
      if (typeof l == "number" && isNaN(l)) {
        Rt("KeyframeTrack: Time is not a valid number.", this, o, l), t = false;
        break;
      }
      if (a !== null && a > l) {
        Rt("KeyframeTrack: Out of order keys.", this, o, l, a), t = false;
        break;
      }
      a = l;
    }
    if (i !== void 0 && dp(i)) for (let o = 0, l = i.length; o !== l; ++o) {
      let c = i[o];
      if (isNaN(c)) {
        Rt("KeyframeTrack: Value is not a valid number.", this, o, c), t = false;
        break;
      }
    }
    return t;
  }
  optimize() {
    let t = this.times.slice(), e = this.values.slice(), n = this.getValueSize(), i = this.getInterpolation() === io, r = t.length - 1, a = 1;
    for (let o = 1; o < r; ++o) {
      let l = false, c = t[o], h = t[o + 1];
      if (c !== h && (o !== 1 || c !== t[0])) if (i) l = true;
      else {
        let d = o * n, u = d - n, f = d + n;
        for (let p = 0; p !== n; ++p) {
          let _ = e[d + p];
          if (_ !== e[u + p] || _ !== e[f + p]) {
            l = true;
            break;
          }
        }
      }
      if (l) {
        if (o !== a) {
          t[a] = t[o];
          let d = o * n, u = a * n;
          for (let f = 0; f !== n; ++f) e[u + f] = e[d + f];
        }
        ++a;
      }
    }
    if (r > 0) {
      t[a] = t[r];
      for (let o = r * n, l = a * n, c = 0; c !== n; ++c) e[l + c] = e[o + c];
      ++a;
    }
    return a !== t.length ? (this.times = t.slice(0, a), this.values = e.slice(0, a * n)) : (this.times = t, this.values = e), this;
  }
  clone() {
    let t = this.times.slice(), e = this.values.slice(), n = this.constructor, i = new n(this.name, t, e);
    return i.createInterpolant = this.createInterpolant, i;
  }
};
nn.prototype.ValueTypeName = "";
nn.prototype.TimeBufferType = Float32Array;
nn.prototype.ValueBufferType = Float32Array;
nn.prototype.DefaultInterpolation = po;
var jn = class extends nn {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
jn.prototype.ValueTypeName = "bool";
jn.prototype.ValueBufferType = Array;
jn.prototype.DefaultInterpolation = pr;
jn.prototype.InterpolantFactoryMethodLinear = void 0;
jn.prototype.InterpolantFactoryMethodSmooth = void 0;
var Wr = class extends nn {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
};
Wr.prototype.ValueTypeName = "color";
var Bs = class extends nn {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
};
Bs.prototype.ValueTypeName = "number";
var cl = class extends yi {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
  interpolate_(t, e, n, i) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = (n - e) / (i - e), c = t * o;
    for (let h = c + o; c !== h; c += 4) Fe.slerpFlat(r, 0, a, c - o, a, c, l);
    return r;
  }
};
var zs = class extends nn {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
  InterpolantFactoryMethodLinear(t) {
    return new cl(this.times, this.values, this.getValueSize(), t);
  }
};
zs.prototype.ValueTypeName = "quaternion";
zs.prototype.InterpolantFactoryMethodSmooth = void 0;
var ti = class extends nn {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
ti.prototype.ValueTypeName = "string";
ti.prototype.ValueBufferType = Array;
ti.prototype.DefaultInterpolation = pr;
ti.prototype.InterpolantFactoryMethodLinear = void 0;
ti.prototype.InterpolantFactoryMethodSmooth = void 0;
var Xr = class extends nn {
  constructor(t, e, n, i) {
    super(t, e, n, i);
  }
};
Xr.prototype.ValueTypeName = "vector";
var qr = class {
  constructor(t, e, n) {
    let i = this, r = false, a = 0, o = 0, l, c = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this._abortController = null, this.itemStart = function(h) {
      o++, r === false && i.onStart !== void 0 && i.onStart(h, a, o), r = true;
    }, this.itemEnd = function(h) {
      a++, i.onProgress !== void 0 && i.onProgress(h, a, o), a === o && (r = false, i.onLoad !== void 0 && i.onLoad());
    }, this.itemError = function(h) {
      i.onError !== void 0 && i.onError(h);
    }, this.resolveURL = function(h) {
      return h = h.normalize("NFC"), l ? l(h) : h;
    }, this.setURLModifier = function(h) {
      return l = h, this;
    }, this.addHandler = function(h, d) {
      return c.push(h, d), this;
    }, this.removeHandler = function(h) {
      let d = c.indexOf(h);
      return d !== -1 && c.splice(d, 2), this;
    }, this.getHandler = function(h) {
      for (let d = 0, u = c.length; d < u; d += 2) {
        let f = c[d], p = c[d + 1];
        if (f.global && (f.lastIndex = 0), f.test(h)) return p;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this._abortController = null, this;
    };
  }
  get abortController() {
    return this._abortController || (this._abortController = new AbortController()), this._abortController;
  }
};
var Ep = new qr();
var Ge = class {
  constructor(t) {
    this.manager = t !== void 0 ? t : Ep, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  load() {
  }
  loadAsync(t, e) {
    let n = this;
    return new Promise(function(i, r) {
      n.load(t, i, e, r);
    });
  }
  parse() {
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setWithCredentials(t) {
    return this.withCredentials = t, this;
  }
  setPath(t) {
    return this.path = t, this;
  }
  setResourcePath(t) {
    return this.resourcePath = t, this;
  }
  setRequestHeader(t) {
    return this.requestHeader = t, this;
  }
  abort() {
    return this;
  }
};
Ge.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var Nn = class extends re {
  constructor(t, e = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new St(t), this.intensity = e;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, e;
  }
};
var hl = class extends Nn {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(re.DEFAULT_UP), this.updateMatrix(), this.groundColor = new St(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.groundColor = this.groundColor.getHex(), e;
  }
};
var jc = new Ht();
var hf = new C();
var uf = new C();
var Yr = class {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.biasNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Q(512, 512), this.mapType = sn, this.map = null, this.mapPass = null, this.matrix = new Ht(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new Kn(), this._frameExtents = new Q(1, 1), this._viewportCount = 1, this._viewports = [new ce(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    let e = this.camera, n = this.matrix;
    hf.setFromMatrixPosition(t.matrixWorld), e.position.copy(hf), uf.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(uf), e.updateMatrixWorld(), jc.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(jc, e.coordinateSystem, e.reversedDepth), e.coordinateSystem === Xi || e.reversedDepth ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), n.multiply(jc);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.autoUpdate = t.autoUpdate, this.needsUpdate = t.needsUpdate, this.normalBias = t.normalBias, this.blurSamples = t.blurSamples, this.mapSize.copy(t.mapSize), this.biasNode = t.biasNode, this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    let t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(false).object, delete t.camera.matrix, t;
  }
};
var Za = new C();
var Ja = new Fe();
var En = new C();
var Vs = class extends re {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new Ht(), this.projectionMatrix = new Ht(), this.projectionMatrixInverse = new Ht(), this.coordinateSystem = ln, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorld.decompose(Za, Ja, En), En.x === 1 && En.y === 1 && En.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Za, Ja, En.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(t, e, n = false) {
    super.updateWorldMatrix(t, e, n), this.matrixWorld.decompose(Za, Ja, En), En.x === 1 && En.y === 1 && En.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Za, Ja, En.set(1, 1, 1)).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var ui = new C();
var df = new Q();
var ff = new Q();
var Re = class extends Vs {
  constructor(t = 50, e = 1, n = 0.1, i = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = i, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  setFocalLength(t) {
    let e = 0.5 * this.getFilmHeight() / t;
    this.fov = qi * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let t = Math.tan(Gi * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return qi * 2 * Math.atan(Math.tan(Gi * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(t, e, n) {
    ui.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(ui.x, ui.y).multiplyScalar(-t / ui.z), ui.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(ui.x, ui.y).multiplyScalar(-t / ui.z);
  }
  getViewSize(t, e) {
    return this.getViewBounds(t, df, ff), e.subVectors(ff, df);
  }
  setViewOffset(t, e, n, i, r, a) {
    this.aspect = t / e, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = this.near, e = t * Math.tan(Gi * 0.5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, r = -0.5 * i, a = this.view;
    if (this.view !== null && this.view.enabled) {
      let l = a.fullWidth, c = a.fullHeight;
      r += a.offsetX * i / l, e -= a.offsetY * n / c, i *= a.width / l, n *= a.height / c;
    }
    let o = this.filmOffset;
    o !== 0 && (r += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, e, e - n, t, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
};
var Bh = class extends Yr {
  constructor() {
    super(new Re(90, 1, 0.5, 500)), this.isPointLightShadow = true;
  }
};
var dl = class extends Nn {
  constructor(t, e, n = 0, i = 2) {
    super(t, e), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new Bh();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(t) {
    this.intensity = t / (4 * Math.PI);
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.distance = this.distance, e.object.decay = this.decay, e.object.shadow = this.shadow.toJSON(), e;
  }
};
var es = class extends Vs {
  constructor(t = -1, e = 1, n = 1, i = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = i, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, i, r, a) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2, r = n - t, a = n + t, o = i + e, l = i - e;
    if (this.view !== null && this.view.enabled) {
      let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, a = r + c * this.view.width, o -= h * this.view.offsetY, l = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
};
var zh = class extends Yr {
  constructor() {
    super(new es(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
};
var fl = class extends Nn {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(re.DEFAULT_UP), this.updateMatrix(), this.target = new re(), this.shadow = new zh();
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.shadow = this.shadow.toJSON(), e.object.target = this.target.uuid, e;
  }
};
var _f = new Ht();
var xf = new Ht();
var Li = new Ht();
var Ss = -90;
var bs = 1;
var yl = class extends re {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let i = new Re(Ss, bs, t, e);
    i.layers = this.layers, this.add(i);
    let r = new Re(Ss, bs, t, e);
    r.layers = this.layers, this.add(r);
    let a = new Re(Ss, bs, t, e);
    a.layers = this.layers, this.add(a);
    let o = new Re(Ss, bs, t, e);
    o.layers = this.layers, this.add(o);
    let l = new Re(Ss, bs, t, e);
    l.layers = this.layers, this.add(l);
    let c = new Re(Ss, bs, t, e);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    let t = this.coordinateSystem, e = this.children.concat(), [n, i, r, a, o, l] = e;
    for (let c of e) this.remove(c);
    if (t === ln) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === Xi) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (let c of e) this.add(c), c.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n, activeMipmapLevel: i } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    let [r, a, o, l, c, h] = this.children, d = t.getRenderTarget(), u = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), p = t.xr.enabled;
    t.xr.enabled = false;
    let _ = n.texture.generateMipmaps;
    n.texture.generateMipmaps = false;
    let g = false;
    t.isWebGLRenderer === true ? g = t.state.buffers.depth.getReversed() : g = t.reversedDepthBuffer, t.setRenderTarget(n, 0, i), g && t.autoClear === false && t.clearDepth(), t.render(e, r), t.setRenderTarget(n, 1, i), g && t.autoClear === false && t.clearDepth(), t.render(e, a), t.setRenderTarget(n, 2, i), g && t.autoClear === false && t.clearDepth(), t.render(e, o), t.setRenderTarget(n, 3, i), g && t.autoClear === false && t.clearDepth(), t.render(e, l), t.setRenderTarget(n, 4, i), g && t.autoClear === false && t.clearDepth(), t.render(e, c), n.texture.generateMipmaps = _, t.setRenderTarget(n, 5, i), g && t.autoClear === false && t.clearDepth(), t.render(e, h), t.setRenderTarget(d, u, f), t.xr.enabled = p, n.texture.needsPMREMUpdate = true;
  }
};
var Ml = class extends Re {
  constructor(t = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = t;
  }
};
var Sl = class {
  constructor() {
    this._previousTime = 0, this._currentTime = 0, this._startTime = performance.now(), this._delta = 0, this._elapsed = 0, this._timescale = 1, this._document = null, this._pageVisibilityHandler = null;
  }
  connect(t) {
    this._document = t, t.hidden !== void 0 && (this._pageVisibilityHandler = N0.bind(this), t.addEventListener("visibilitychange", this._pageVisibilityHandler, false));
  }
  disconnect() {
    this._pageVisibilityHandler !== null && (this._document.removeEventListener("visibilitychange", this._pageVisibilityHandler), this._pageVisibilityHandler = null), this._document = null;
  }
  getDelta() {
    return this._delta / 1e3;
  }
  getElapsed() {
    return this._elapsed / 1e3;
  }
  getTimescale() {
    return this._timescale;
  }
  setTimescale(t) {
    return this._timescale = t, this;
  }
  reset() {
    return this._currentTime = performance.now() - this._startTime, this;
  }
  dispose() {
    this.disconnect();
  }
  update(t) {
    return this._pageVisibilityHandler !== null && this._document.hidden === true ? this._delta = 0 : (this._previousTime = this._currentTime, this._currentTime = (t !== void 0 ? t : performance.now()) - this._startTime, this._delta = (this._currentTime - this._previousTime) * this._timescale, this._elapsed += this._delta), this;
  }
};
function N0() {
  this._document.hidden === false && this.reset();
}
var Di = new C();
var nh = new Fe();
var U0 = new C();
var Ni = new C();
var Ui = new C();
var Fi = new C();
var vf = new Fe();
var F0 = new C();
var Oi = new C();
var Yu = "\\[\\]\\.:\\/";
var O0 = new RegExp("[" + Yu + "]", "g");
var Zu = "[^" + Yu + "]";
var B0 = "[^" + Yu.replace("\\.", "") + "]";
var z0 = /((?:WC+[\/:])*)/.source.replace("WC", Zu);
var V0 = /(WCOD+)?/.source.replace("WCOD", B0);
var k0 = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Zu);
var G0 = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Zu);
var H0 = new RegExp("^" + z0 + V0 + k0 + G0 + "$");
var W0 = ["material", "materials", "bones", "map"];
var Yh = class {
  constructor(t, e, n) {
    let i = n || le.parseTrackName(e);
    this._targetGroup = t, this._bindings = t.subscribe_(e, i);
  }
  getValue(t, e) {
    this.bind();
    let n = this._targetGroup.nCachedObjects_, i = this._bindings[n];
    i !== void 0 && i.getValue(t, e);
  }
  setValue(t, e) {
    let n = this._bindings;
    for (let i = this._targetGroup.nCachedObjects_, r = n.length; i !== r; ++i) n[i].setValue(t, e);
  }
  bind() {
    let t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].bind();
  }
  unbind() {
    let t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].unbind();
  }
};
var le = class s34 {
  constructor(t, e, n) {
    this.path = e, this.parsedPath = n || s34.parseTrackName(e), this.node = s34.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
  static create(t, e, n) {
    return t && t.isAnimationObjectGroup ? new s34.Composite(t, e, n) : new s34(t, e, n);
  }
  static sanitizeNodeName(t) {
    return t.replace(/\s/g, "_").replace(O0, "");
  }
  static parseTrackName(t) {
    let e = H0.exec(t);
    if (e === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + t);
    let n = { nodeName: e[2], objectName: e[3], objectIndex: e[4], propertyName: e[5], propertyIndex: e[6] }, i = n.nodeName && n.nodeName.lastIndexOf(".");
    if (i !== void 0 && i !== -1) {
      let r = n.nodeName.substring(i + 1);
      W0.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, i), n.objectName = r);
    }
    if (n.propertyName === null || n.propertyName.length === 0) throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + t);
    return n;
  }
  static findNode(t, e) {
    if (e === void 0 || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid) return t;
    if (t.skeleton) {
      let n = t.skeleton.getBoneByName(e);
      if (n !== void 0) return n;
    }
    if (t.children) {
      let n = function(r) {
        for (let a = 0; a < r.length; a++) {
          let o = r[a];
          if (o.name === e || o.uuid === e) return o;
          let l = n(o.children);
          if (l) return l;
        }
        return null;
      }, i = n(t.children);
      if (i) return i;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(t, e) {
    t[e] = this.targetObject[this.propertyName];
  }
  _getValue_array(t, e) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) t[e++] = n[i];
  }
  _getValue_arrayElement(t, e) {
    t[e] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(t, e) {
    this.resolvedProperty.toArray(t, e);
  }
  _setValue_direct(t, e) {
    this.targetObject[this.propertyName] = t[e];
  }
  _setValue_direct_setNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = true;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_array(t, e) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = t[e++];
  }
  _setValue_array_setNeedsUpdate(t, e) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = t[e++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = t[e++];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_arrayElement(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e];
  }
  _setValue_arrayElement_setNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = true;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_fromArray(t, e) {
    this.resolvedProperty.fromArray(t, e);
  }
  _setValue_fromArray_setNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = true;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _getValue_unbound(t, e) {
    this.bind(), this.getValue(t, e);
  }
  _setValue_unbound(t, e) {
    this.bind(), this.setValue(t, e);
  }
  bind() {
    let t = this.node, e = this.parsedPath, n = e.objectName, i = e.propertyName, r = e.propertyIndex;
    if (t || (t = s34.findNode(this.rootNode, e.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
      ot("PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (n) {
      let c = e.objectIndex;
      switch (n) {
        case "materials":
          if (!t.material) {
            Rt("PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.materials) {
            Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          t = t.material.materials;
          break;
        case "bones":
          if (!t.skeleton) {
            Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          t = t.skeleton.bones;
          for (let h = 0; h < t.length; h++) if (t[h].name === c) {
            c = h;
            break;
          }
          break;
        case "map":
          if ("map" in t) {
            t = t.map;
            break;
          }
          if (!t.material) {
            Rt("PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.map) {
            Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            return;
          }
          t = t.material.map;
          break;
        default:
          if (t[n] === void 0) {
            Rt("PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          t = t[n];
      }
      if (c !== void 0) {
        if (t[c] === void 0) {
          Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
          return;
        }
        t = t[c];
      }
    }
    let a = t[i];
    if (a === void 0) {
      let c = e.nodeName;
      Rt("PropertyBinding: Trying to update property for track: " + c + "." + i + " but it wasn't found.", t);
      return;
    }
    let o = this.Versioning.None;
    this.targetObject = t, t.isMaterial === true ? o = this.Versioning.NeedsUpdate : t.isObject3D === true && (o = this.Versioning.MatrixWorldNeedsUpdate);
    let l = this.BindingType.Direct;
    if (r !== void 0) {
      if (i === "morphTargetInfluences") {
        if (!t.geometry) {
          Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          return;
        }
        if (!t.geometry.morphAttributes) {
          Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
          return;
        }
        t.morphTargetDictionary[r] !== void 0 && (r = t.morphTargetDictionary[r]);
      }
      l = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = r;
    } else a.fromArray !== void 0 && a.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (l = this.BindingType.EntireArray, this.resolvedProperty = a) : this.propertyName = i;
    this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
le.Composite = Yh;
le.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
le.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
le.prototype.GetterByBindingType = [le.prototype._getValue_direct, le.prototype._getValue_array, le.prototype._getValue_arrayElement, le.prototype._getValue_toArray];
le.prototype.SetterByBindingTypeAndVersioning = [[le.prototype._setValue_direct, le.prototype._setValue_direct_setNeedsUpdate, le.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [le.prototype._setValue_array, le.prototype._setValue_array_setNeedsUpdate, le.prototype._setValue_array_setMatrixWorldNeedsUpdate], [le.prototype._setValue_arrayElement, le.prototype._setValue_arrayElement_setNeedsUpdate, le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [le.prototype._setValue_fromArray, le.prototype._setValue_fromArray_setNeedsUpdate, le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var X0 = new Float32Array(1);
var yf = new Ht();
var au = class s35 {
  static {
    s35.prototype.isMatrix2 = true;
  }
  constructor(t, e, n, i) {
    this.elements = [1, 0, 0, 1], t !== void 0 && this.set(t, e, n, i);
  }
  identity() {
    return this.set(1, 0, 0, 1), this;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 4; n++) this.elements[n] = t[n + e];
    return this;
  }
  set(t, e, n, i) {
    let r = this.elements;
    return r[0] = t, r[2] = e, r[1] = n, r[3] = i, this;
  }
};
var Sf = new Q();
var bf = new C();
var Ka = new C();
var Ts = new C();
var As = new C();
var ih = new C();
var Y0 = new C();
var Z0 = new C();
var Tf = new C();
var di = new C();
var Qa = new Ht();
var sh = new Ht();
var J0 = new C();
var Af = new St();
var Ef = new St();
var wf = new C();
var ja = new C();
var Cf = new C();
var to = new C();
var Me = new Vs();
var eo = new Ue();
var Rf = new C();
function fc(s36, t, e, n) {
  let i = j0(n);
  switch (e) {
    case Vu:
      return s36 * t;
    case Pl:
      return s36 * t / i.components * i.byteLength;
    case na:
      return s36 * t / i.components * i.byteLength;
    case bi:
      return s36 * t * 2 / i.components * i.byteLength;
    case Ll:
      return s36 * t * 2 / i.components * i.byteLength;
    case ku:
      return s36 * t * 3 / i.components * i.byteLength;
    case Ye:
      return s36 * t * 4 / i.components * i.byteLength;
    case Dl:
      return s36 * t * 4 / i.components * i.byteLength;
    case ia:
    case sa:
      return Math.floor((s36 + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case ra:
    case aa:
      return Math.floor((s36 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Ul:
    case Ol:
      return Math.max(s36, 16) * Math.max(t, 8) / 4;
    case Nl:
    case Fl:
      return Math.max(s36, 8) * Math.max(t, 8) / 2;
    case Bl:
    case zl:
    case kl:
    case Gl:
      return Math.floor((s36 + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Vl:
    case oa:
    case Hl:
      return Math.floor((s36 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Wl:
      return Math.floor((s36 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Xl:
      return Math.floor((s36 + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case ql:
      return Math.floor((s36 + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case Yl:
      return Math.floor((s36 + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case Zl:
      return Math.floor((s36 + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case Jl:
      return Math.floor((s36 + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case $l:
      return Math.floor((s36 + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case Kl:
      return Math.floor((s36 + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case Ql:
      return Math.floor((s36 + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case jl:
      return Math.floor((s36 + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case tc:
      return Math.floor((s36 + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case ec:
      return Math.floor((s36 + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case nc:
      return Math.floor((s36 + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case ic:
      return Math.floor((s36 + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case sc:
    case rc:
    case ac:
      return Math.ceil(s36 / 4) * Math.ceil(t / 4) * 16;
    case oc:
    case lc:
      return Math.ceil(s36 / 4) * Math.ceil(t / 4) * 8;
    case la:
    case cc:
      return Math.ceil(s36 / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function j0(s36) {
  switch (s36) {
    case sn:
    case Fu:
      return { byteLength: 1, components: 1 };
    case Ws:
    case Ou:
    case zn:
      return { byteLength: 2, components: 1 };
    case Rl:
    case Il:
      return { byteLength: 2, components: 4 };
    case mn:
    case Cl:
    case qe:
      return { byteLength: 4, components: 1 };
    case Bu:
    case zu:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${s36}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "185" } }));
typeof window < "u" && (window.__THREE__ ? ot("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "185");
function Kp() {
  let s36 = null, t = false, e = null, n = null;
  function i(r, a) {
    e(r, a), n = s36.requestAnimationFrame(i);
  }
  return { start: function() {
    t !== true && e !== null && s36 !== null && (n = s36.requestAnimationFrame(i), t = true);
  }, stop: function() {
    s36 !== null && s36.cancelAnimationFrame(n), t = false;
  }, setAnimationLoop: function(r) {
    e = r;
  }, setContext: function(r) {
    s36 = r;
  } };
}
function t_(s36) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, l) {
    let c = o.array, h = o.usage, d = c.byteLength, u = s36.createBuffer();
    s36.bindBuffer(l, u), s36.bufferData(l, c, h), o.onUploadCallback();
    let f;
    if (c instanceof Float32Array) f = s36.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array) f = s36.HALF_FLOAT;
    else if (c instanceof Uint16Array) o.isFloat16BufferAttribute ? f = s36.HALF_FLOAT : f = s36.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) f = s36.SHORT;
    else if (c instanceof Uint32Array) f = s36.UNSIGNED_INT;
    else if (c instanceof Int32Array) f = s36.INT;
    else if (c instanceof Int8Array) f = s36.BYTE;
    else if (c instanceof Uint8Array) f = s36.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) f = s36.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: u, type: f, bytesPerElement: c.BYTES_PER_ELEMENT, version: o.version, size: d };
  }
  function n(o, l, c) {
    let h = l.array, d = l.updateRanges;
    if (s36.bindBuffer(c, o), d.length === 0) s36.bufferSubData(c, 0, h);
    else {
      d.sort((f, p) => f.start - p.start);
      let u = 0;
      for (let f = 1; f < d.length; f++) {
        let p = d[u], _ = d[f];
        _.start <= p.start + p.count + 1 ? p.count = Math.max(p.count, _.start + _.count - p.start) : (++u, d[u] = _);
      }
      d.length = u + 1;
      for (let f = 0, p = d.length; f < p; f++) {
        let _ = d[f];
        s36.bufferSubData(c, _.start * h.BYTES_PER_ELEMENT, h, _.start, _.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function i(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), t.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let l = t.get(o);
    l && (s36.deleteBuffer(l.buffer), t.delete(o));
  }
  function a(o, l) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      let h = t.get(o);
      (!h || h.version < o.version) && t.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    let c = t.get(o);
    if (c === void 0) t.set(o, e(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, o, l), c.version = o.version;
    }
  }
  return { get: i, remove: r, update: a };
}
var e_ = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`;
var n_ = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`;
var i_ = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`;
var s_ = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`;
var r_ = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`;
var a_ = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`;
var o_ = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`;
var l_ = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`;
var c_ = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`;
var h_ = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`;
var u_ = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`;
var d_ = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`;
var f_ = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`;
var p_ = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`;
var m_ = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`;
var g_ = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`;
var __ = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`;
var x_ = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`;
var v_ = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`;
var y_ = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`;
var M_ = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`;
var S_ = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`;
var b_ = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`;
var T_ = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`;
var A_ = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`;
var E_ = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`;
var w_ = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`;
var C_ = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`;
var R_ = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`;
var I_ = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`;
var P_ = "gl_FragColor = linearToOutputTexel( gl_FragColor );";
var L_ = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`;
var D_ = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`;
var N_ = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`;
var U_ = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`;
var F_ = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`;
var O_ = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`;
var B_ = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`;
var z_ = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`;
var V_ = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;
var k_ = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`;
var G_ = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`;
var H_ = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`;
var W_ = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`;
var X_ = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`;
var q_ = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`;
var Y_ = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`;
var Z_ = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`;
var J_ = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`;
var $_ = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`;
var K_ = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`;
var Q_ = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`;
var j_ = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`;
var tx = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`;
var ex = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`;
var nx = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`;
var ix = `#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`;
var sx = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`;
var rx = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`;
var ax = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`;
var ox = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`;
var lx = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`;
var cx = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`;
var hx = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`;
var ux = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`;
var dx = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`;
var fx = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`;
var px = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`;
var mx = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`;
var gx = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`;
var _x = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`;
var xx = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`;
var vx = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`;
var yx = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`;
var Mx = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`;
var Sx = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`;
var bx = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`;
var Tx = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`;
var Ax = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`;
var Ex = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`;
var wx = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`;
var Cx = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`;
var Rx = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`;
var Ix = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`;
var Px = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`;
var Lx = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`;
var Dx = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`;
var Nx = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`;
var Ux = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`;
var Fx = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`;
var Ox = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`;
var Bx = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`;
var zx = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`;
var Vx = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`;
var kx = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`;
var Gx = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`;
var Hx = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`;
var Wx = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`;
var Xx = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`;
var qx = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`;
var Yx = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`;
var Zx = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`;
var Jx = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`;
var $x = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`;
var Kx = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`;
var Qx = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`;
var jx = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`;
var tv = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
var ev = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`;
var nv = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`;
var iv = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`;
var sv = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`;
var rv = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`;
var av = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`;
var ov = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`;
var lv = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`;
var cv = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`;
var hv = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`;
var uv = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`;
var dv = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`;
var fv = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`;
var pv = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`;
var mv = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`;
var gv = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var _v = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`;
var xv = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var vv = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`;
var yv = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var Mv = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`;
var Sv = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`;
var bv = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`;
var Tv = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var Av = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`;
var Ev = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var wv = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`;
var Cv = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`;
var Rv = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`;
var Iv = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`;
var Pv = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`;
var Lv = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`;
var Dv = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`;
var Nv = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`;
var Kt = { alphahash_fragment: e_, alphahash_pars_fragment: n_, alphamap_fragment: i_, alphamap_pars_fragment: s_, alphatest_fragment: r_, alphatest_pars_fragment: a_, aomap_fragment: o_, aomap_pars_fragment: l_, batching_pars_vertex: c_, batching_vertex: h_, begin_vertex: u_, beginnormal_vertex: d_, bsdfs: f_, iridescence_fragment: p_, bumpmap_pars_fragment: m_, clipping_planes_fragment: g_, clipping_planes_pars_fragment: __, clipping_planes_pars_vertex: x_, clipping_planes_vertex: v_, color_fragment: y_, color_pars_fragment: M_, color_pars_vertex: S_, color_vertex: b_, common: T_, cube_uv_reflection_fragment: A_, defaultnormal_vertex: E_, displacementmap_pars_vertex: w_, displacementmap_vertex: C_, emissivemap_fragment: R_, emissivemap_pars_fragment: I_, colorspace_fragment: P_, colorspace_pars_fragment: L_, envmap_fragment: D_, envmap_common_pars_fragment: N_, envmap_pars_fragment: U_, envmap_pars_vertex: F_, envmap_physical_pars_fragment: Y_, envmap_vertex: O_, fog_vertex: B_, fog_pars_vertex: z_, fog_fragment: V_, fog_pars_fragment: k_, gradientmap_pars_fragment: G_, lightmap_pars_fragment: H_, lights_lambert_fragment: W_, lights_lambert_pars_fragment: X_, lights_pars_begin: q_, lights_toon_fragment: Z_, lights_toon_pars_fragment: J_, lights_phong_fragment: $_, lights_phong_pars_fragment: K_, lights_physical_fragment: Q_, lights_physical_pars_fragment: j_, lights_fragment_begin: tx, lights_fragment_maps: ex, lights_fragment_end: nx, lightprobes_pars_fragment: ix, logdepthbuf_fragment: sx, logdepthbuf_pars_fragment: rx, logdepthbuf_pars_vertex: ax, logdepthbuf_vertex: ox, map_fragment: lx, map_pars_fragment: cx, map_particle_fragment: hx, map_particle_pars_fragment: ux, metalnessmap_fragment: dx, metalnessmap_pars_fragment: fx, morphinstance_vertex: px, morphcolor_vertex: mx, morphnormal_vertex: gx, morphtarget_pars_vertex: _x, morphtarget_vertex: xx, normal_fragment_begin: vx, normal_fragment_maps: yx, normal_pars_fragment: Mx, normal_pars_vertex: Sx, normal_vertex: bx, normalmap_pars_fragment: Tx, clearcoat_normal_fragment_begin: Ax, clearcoat_normal_fragment_maps: Ex, clearcoat_pars_fragment: wx, iridescence_pars_fragment: Cx, opaque_fragment: Rx, packing: Ix, premultiplied_alpha_fragment: Px, project_vertex: Lx, dithering_fragment: Dx, dithering_pars_fragment: Nx, roughnessmap_fragment: Ux, roughnessmap_pars_fragment: Fx, shadowmap_pars_fragment: Ox, shadowmap_pars_vertex: Bx, shadowmap_vertex: zx, shadowmask_pars_fragment: Vx, skinbase_vertex: kx, skinning_pars_vertex: Gx, skinning_vertex: Hx, skinnormal_vertex: Wx, specularmap_fragment: Xx, specularmap_pars_fragment: qx, tonemapping_fragment: Yx, tonemapping_pars_fragment: Zx, transmission_fragment: Jx, transmission_pars_fragment: $x, uv_pars_fragment: Kx, uv_pars_vertex: Qx, uv_vertex: jx, worldpos_vertex: tv, background_vert: ev, background_frag: nv, backgroundCube_vert: iv, backgroundCube_frag: sv, cube_vert: rv, cube_frag: av, depth_vert: ov, depth_frag: lv, distance_vert: cv, distance_frag: hv, equirect_vert: uv, equirect_frag: dv, linedashed_vert: fv, linedashed_frag: pv, meshbasic_vert: mv, meshbasic_frag: gv, meshlambert_vert: _v, meshlambert_frag: xv, meshmatcap_vert: vv, meshmatcap_frag: yv, meshnormal_vert: Mv, meshnormal_frag: Sv, meshphong_vert: bv, meshphong_frag: Tv, meshphysical_vert: Av, meshphysical_frag: Ev, meshtoon_vert: wv, meshtoon_frag: Cv, points_vert: Rv, points_frag: Iv, shadow_vert: Pv, shadow_frag: Lv, sprite_vert: Dv, sprite_frag: Nv };
var _t = { common: { diffuse: { value: new St(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Xt() }, alphaMap: { value: null }, alphaMapTransform: { value: new Xt() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Xt() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Xt() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Xt() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Xt() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Xt() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Xt() }, normalScale: { value: new Q(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Xt() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Xt() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Xt() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Xt() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new St(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: null }, probesMin: { value: new C() }, probesMax: { value: new C() }, probesResolution: { value: new C() } }, points: { diffuse: { value: new St(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Xt() }, alphaTest: { value: 0 }, uvTransform: { value: new Xt() } }, sprite: { diffuse: { value: new St(16777215) }, opacity: { value: 1 }, center: { value: new Q(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Xt() }, alphaMap: { value: null }, alphaMapTransform: { value: new Xt() }, alphaTest: { value: 0 } } };
var kn = { basic: { uniforms: He([_t.common, _t.specularmap, _t.envmap, _t.aomap, _t.lightmap, _t.fog]), vertexShader: Kt.meshbasic_vert, fragmentShader: Kt.meshbasic_frag }, lambert: { uniforms: He([_t.common, _t.specularmap, _t.envmap, _t.aomap, _t.lightmap, _t.emissivemap, _t.bumpmap, _t.normalmap, _t.displacementmap, _t.fog, _t.lights, { emissive: { value: new St(0) }, envMapIntensity: { value: 1 } }]), vertexShader: Kt.meshlambert_vert, fragmentShader: Kt.meshlambert_frag }, phong: { uniforms: He([_t.common, _t.specularmap, _t.envmap, _t.aomap, _t.lightmap, _t.emissivemap, _t.bumpmap, _t.normalmap, _t.displacementmap, _t.fog, _t.lights, { emissive: { value: new St(0) }, specular: { value: new St(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: Kt.meshphong_vert, fragmentShader: Kt.meshphong_frag }, standard: { uniforms: He([_t.common, _t.envmap, _t.aomap, _t.lightmap, _t.emissivemap, _t.bumpmap, _t.normalmap, _t.displacementmap, _t.roughnessmap, _t.metalnessmap, _t.fog, _t.lights, { emissive: { value: new St(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Kt.meshphysical_vert, fragmentShader: Kt.meshphysical_frag }, toon: { uniforms: He([_t.common, _t.aomap, _t.lightmap, _t.emissivemap, _t.bumpmap, _t.normalmap, _t.displacementmap, _t.gradientmap, _t.fog, _t.lights, { emissive: { value: new St(0) } }]), vertexShader: Kt.meshtoon_vert, fragmentShader: Kt.meshtoon_frag }, matcap: { uniforms: He([_t.common, _t.bumpmap, _t.normalmap, _t.displacementmap, _t.fog, { matcap: { value: null } }]), vertexShader: Kt.meshmatcap_vert, fragmentShader: Kt.meshmatcap_frag }, points: { uniforms: He([_t.points, _t.fog]), vertexShader: Kt.points_vert, fragmentShader: Kt.points_frag }, dashed: { uniforms: He([_t.common, _t.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Kt.linedashed_vert, fragmentShader: Kt.linedashed_frag }, depth: { uniforms: He([_t.common, _t.displacementmap]), vertexShader: Kt.depth_vert, fragmentShader: Kt.depth_frag }, normal: { uniforms: He([_t.common, _t.bumpmap, _t.normalmap, _t.displacementmap, { opacity: { value: 1 } }]), vertexShader: Kt.meshnormal_vert, fragmentShader: Kt.meshnormal_frag }, sprite: { uniforms: He([_t.sprite, _t.fog]), vertexShader: Kt.sprite_vert, fragmentShader: Kt.sprite_frag }, background: { uniforms: { uvTransform: { value: new Xt() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Kt.background_vert, fragmentShader: Kt.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Xt() } }, vertexShader: Kt.backgroundCube_vert, fragmentShader: Kt.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Kt.cube_vert, fragmentShader: Kt.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: Kt.equirect_vert, fragmentShader: Kt.equirect_frag }, distance: { uniforms: He([_t.common, _t.displacementmap, { referencePosition: { value: new C() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Kt.distance_vert, fragmentShader: Kt.distance_frag }, shadow: { uniforms: He([_t.lights, _t.fog, { color: { value: new St(0) }, opacity: { value: 1 } }]), vertexShader: Kt.shadow_vert, fragmentShader: Kt.shadow_frag } };
kn.physical = { uniforms: He([kn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Xt() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Xt() }, clearcoatNormalScale: { value: new Q(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Xt() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Xt() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Xt() }, sheen: { value: 0 }, sheenColor: { value: new St(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Xt() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Xt() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Xt() }, transmissionSamplerSize: { value: new Q() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Xt() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new St(0) }, specularColor: { value: new St(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Xt() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Xt() }, anisotropyVector: { value: new Q() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Xt() } }]), vertexShader: Kt.meshphysical_vert, fragmentShader: Kt.meshphysical_frag };
var pc = { r: 0, b: 0, g: 0 };
var Uv = new Ht();
var Qp = new Xt();
Qp.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Fv(s36, t, e, n, i, r) {
  let a = new St(0), o = i === true ? 0 : 1, l, c, h = null, d = 0, u = null;
  function f(M) {
    let S = M.isScene === true ? M.background : null;
    if (S && S.isTexture) {
      let v = M.backgroundBlurriness > 0;
      S = t.get(S, v);
    }
    return S;
  }
  function p(M) {
    let S = false, v = f(M);
    v === null ? g(a, o) : v && v.isColor && (g(v, 1), S = true);
    let E = s36.xr.getEnvironmentBlendMode();
    E === "additive" ? e.buffers.color.setClear(0, 0, 0, 1, r) : E === "alpha-blend" && e.buffers.color.setClear(0, 0, 0, 0, r), (s36.autoClear || S) && (e.buffers.depth.setTest(true), e.buffers.depth.setMask(true), e.buffers.color.setMask(true), s36.clear(s36.autoClearColor, s36.autoClearDepth, s36.autoClearStencil));
  }
  function _(M, S) {
    let v = f(S);
    v && (v.isCubeTexture || v.mapping === Gs) ? (c === void 0 && (c = new Se(new Ji(1, 1, 1), new en({ name: "BackgroundCubeMaterial", uniforms: ns(kn.backgroundCube.uniforms), vertexShader: kn.backgroundCube.vertexShader, fragmentShader: kn.backgroundCube.fragmentShader, side: Je, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function(E, T, R) {
      this.matrixWorld.copyPosition(R.matrixWorld);
    }, Object.defineProperty(c.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), n.update(c)), c.material.uniforms.envMap.value = v, c.material.uniforms.backgroundBlurriness.value = S.backgroundBlurriness, c.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(S.backgroundRotation)).transpose(), v.isCubeTexture && v.isRenderTargetTexture === false && c.material.uniforms.backgroundRotation.value.premultiply(Qp), c.material.toneMapped = ee.getTransfer(v.colorSpace) !== ae, (h !== v || d !== v.version || u !== s36.toneMapping) && (c.material.needsUpdate = true, h = v, d = v.version, u = s36.toneMapping), c.layers.enableAll(), M.unshift(c, c.geometry, c.material, 0, 0, null)) : v && v.isTexture && (l === void 0 && (l = new Se(new Os(2, 2), new en({ name: "BackgroundMaterial", uniforms: ns(kn.background.uniforms), vertexShader: kn.background.vertexShader, fragmentShader: kn.background.fragmentShader, side: $n, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), n.update(l)), l.material.uniforms.t2D.value = v, l.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, l.material.toneMapped = ee.getTransfer(v.colorSpace) !== ae, v.matrixAutoUpdate === true && v.updateMatrix(), l.material.uniforms.uvTransform.value.copy(v.matrix), (h !== v || d !== v.version || u !== s36.toneMapping) && (l.material.needsUpdate = true, h = v, d = v.version, u = s36.toneMapping), l.layers.enableAll(), M.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function g(M, S) {
    M.getRGB(pc, qu(s36)), e.buffers.color.setClear(pc.r, pc.g, pc.b, S, r);
  }
  function m() {
    c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0), l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0);
  }
  return { getClearColor: function() {
    return a;
  }, setClearColor: function(M, S = 1) {
    a.set(M), o = S, g(a, o);
  }, getClearAlpha: function() {
    return o;
  }, setClearAlpha: function(M) {
    o = M, g(a, o);
  }, render: p, addToRenderList: _, dispose: m };
}
function Ov(s36, t) {
  let e = s36.getParameter(s36.MAX_VERTEX_ATTRIBS), n = {}, i = u(null), r = i, a = false;
  function o(P, N, H, X, O) {
    let W = false, G = d(P, X, H, N);
    r !== G && (r = G, c(r.object)), W = f(P, X, H, O), W && p(P, X, H, O), O !== null && t.update(O, s36.ELEMENT_ARRAY_BUFFER), (W || a) && (a = false, v(P, N, H, X), O !== null && s36.bindBuffer(s36.ELEMENT_ARRAY_BUFFER, t.get(O).buffer));
  }
  function l() {
    return s36.createVertexArray();
  }
  function c(P) {
    return s36.bindVertexArray(P);
  }
  function h(P) {
    return s36.deleteVertexArray(P);
  }
  function d(P, N, H, X) {
    let O = X.wireframe === true, W = n[N.id];
    W === void 0 && (W = {}, n[N.id] = W);
    let G = P.isInstancedMesh === true ? P.id : 0, K = W[G];
    K === void 0 && (K = {}, W[G] = K);
    let it = K[H.id];
    it === void 0 && (it = {}, K[H.id] = it);
    let ut = it[O];
    return ut === void 0 && (ut = u(l()), it[O] = ut), ut;
  }
  function u(P) {
    let N = [], H = [], X = [];
    for (let O = 0; O < e; O++) N[O] = 0, H[O] = 0, X[O] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: N, enabledAttributes: H, attributeDivisors: X, object: P, attributes: {}, index: null };
  }
  function f(P, N, H, X) {
    let O = r.attributes, W = N.attributes, G = 0, K = H.getAttributes();
    for (let it in K) if (K[it].location >= 0) {
      let lt = O[it], bt = W[it];
      if (bt === void 0 && (it === "instanceMatrix" && P.instanceMatrix && (bt = P.instanceMatrix), it === "instanceColor" && P.instanceColor && (bt = P.instanceColor)), lt === void 0 || lt.attribute !== bt || bt && lt.data !== bt.data) return true;
      G++;
    }
    return r.attributesNum !== G || r.index !== X;
  }
  function p(P, N, H, X) {
    let O = {}, W = N.attributes, G = 0, K = H.getAttributes();
    for (let it in K) if (K[it].location >= 0) {
      let lt = W[it];
      lt === void 0 && (it === "instanceMatrix" && P.instanceMatrix && (lt = P.instanceMatrix), it === "instanceColor" && P.instanceColor && (lt = P.instanceColor));
      let bt = {};
      bt.attribute = lt, lt && lt.data && (bt.data = lt.data), O[it] = bt, G++;
    }
    r.attributes = O, r.attributesNum = G, r.index = X;
  }
  function _() {
    let P = r.newAttributes;
    for (let N = 0, H = P.length; N < H; N++) P[N] = 0;
  }
  function g(P) {
    m(P, 0);
  }
  function m(P, N) {
    let H = r.newAttributes, X = r.enabledAttributes, O = r.attributeDivisors;
    H[P] = 1, X[P] === 0 && (s36.enableVertexAttribArray(P), X[P] = 1), O[P] !== N && (s36.vertexAttribDivisor(P, N), O[P] = N);
  }
  function M() {
    let P = r.newAttributes, N = r.enabledAttributes;
    for (let H = 0, X = N.length; H < X; H++) N[H] !== P[H] && (s36.disableVertexAttribArray(H), N[H] = 0);
  }
  function S(P, N, H, X, O, W, G) {
    G === true ? s36.vertexAttribIPointer(P, N, H, O, W) : s36.vertexAttribPointer(P, N, H, X, O, W);
  }
  function v(P, N, H, X) {
    _();
    let O = X.attributes, W = H.getAttributes(), G = N.defaultAttributeValues;
    for (let K in W) {
      let it = W[K];
      if (it.location >= 0) {
        let ut = O[K];
        if (ut === void 0 && (K === "instanceMatrix" && P.instanceMatrix && (ut = P.instanceMatrix), K === "instanceColor" && P.instanceColor && (ut = P.instanceColor)), ut !== void 0) {
          let lt = ut.normalized, bt = ut.itemSize, Qt = t.get(ut);
          if (Qt === void 0) continue;
          let de = Qt.buffer, ne = Qt.type, J = Qt.bytesPerElement, ct = ne === s36.INT || ne === s36.UNSIGNED_INT || ut.gpuType === Cl;
          if (ut.isInterleavedBufferAttribute) {
            let st = ut.data, Nt = st.stride, kt = ut.offset;
            if (st.isInstancedInterleavedBuffer) {
              for (let Ot = 0; Ot < it.locationSize; Ot++) m(it.location + Ot, st.meshPerAttribute);
              P.isInstancedMesh !== true && X._maxInstanceCount === void 0 && (X._maxInstanceCount = st.meshPerAttribute * st.count);
            } else for (let Ot = 0; Ot < it.locationSize; Ot++) g(it.location + Ot);
            s36.bindBuffer(s36.ARRAY_BUFFER, de);
            for (let Ot = 0; Ot < it.locationSize; Ot++) S(it.location + Ot, bt / it.locationSize, ne, lt, Nt * J, (kt + bt / it.locationSize * Ot) * J, ct);
          } else {
            if (ut.isInstancedBufferAttribute) {
              for (let st = 0; st < it.locationSize; st++) m(it.location + st, ut.meshPerAttribute);
              P.isInstancedMesh !== true && X._maxInstanceCount === void 0 && (X._maxInstanceCount = ut.meshPerAttribute * ut.count);
            } else for (let st = 0; st < it.locationSize; st++) g(it.location + st);
            s36.bindBuffer(s36.ARRAY_BUFFER, de);
            for (let st = 0; st < it.locationSize; st++) S(it.location + st, bt / it.locationSize, ne, lt, bt * J, bt / it.locationSize * st * J, ct);
          }
        } else if (G !== void 0) {
          let lt = G[K];
          if (lt !== void 0) switch (lt.length) {
            case 2:
              s36.vertexAttrib2fv(it.location, lt);
              break;
            case 3:
              s36.vertexAttrib3fv(it.location, lt);
              break;
            case 4:
              s36.vertexAttrib4fv(it.location, lt);
              break;
            default:
              s36.vertexAttrib1fv(it.location, lt);
          }
        }
      }
    }
    M();
  }
  function E() {
    A();
    for (let P in n) {
      let N = n[P];
      for (let H in N) {
        let X = N[H];
        for (let O in X) {
          let W = X[O];
          for (let G in W) h(W[G].object), delete W[G];
          delete X[O];
        }
      }
      delete n[P];
    }
  }
  function T(P) {
    if (n[P.id] === void 0) return;
    let N = n[P.id];
    for (let H in N) {
      let X = N[H];
      for (let O in X) {
        let W = X[O];
        for (let G in W) h(W[G].object), delete W[G];
        delete X[O];
      }
    }
    delete n[P.id];
  }
  function R(P) {
    for (let N in n) {
      let H = n[N];
      for (let X in H) {
        let O = H[X];
        if (O[P.id] === void 0) continue;
        let W = O[P.id];
        for (let G in W) h(W[G].object), delete W[G];
        delete O[P.id];
      }
    }
  }
  function x(P) {
    for (let N in n) {
      let H = n[N], X = P.isInstancedMesh === true ? P.id : 0, O = H[X];
      if (O !== void 0) {
        for (let W in O) {
          let G = O[W];
          for (let K in G) h(G[K].object), delete G[K];
          delete O[W];
        }
        delete H[X], Object.keys(H).length === 0 && delete n[N];
      }
    }
  }
  function A() {
    I(), a = true, r !== i && (r = i, c(r.object));
  }
  function I() {
    i.geometry = null, i.program = null, i.wireframe = false;
  }
  return { setup: o, reset: A, resetDefaultState: I, dispose: E, releaseStatesOfGeometry: T, releaseStatesOfObject: x, releaseStatesOfProgram: R, initAttributes: _, enableAttribute: g, disableUnusedAttributes: M };
}
function Bv(s36, t, e) {
  let n;
  function i(l) {
    n = l;
  }
  function r(l, c) {
    s36.drawArrays(n, l, c), e.update(c, n, 1);
  }
  function a(l, c, h) {
    h !== 0 && (s36.drawArraysInstanced(n, l, c, h), e.update(c, n, h));
  }
  function o(l, c, h) {
    if (h === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, c, 0, h);
    let u = 0;
    for (let f = 0; f < h; f++) u += c[f];
    e.update(u, n, 1);
  }
  this.setMode = i, this.render = r, this.renderInstances = a, this.renderMultiDraw = o;
}
function zv(s36, t, e, n) {
  let i;
  function r() {
    if (i !== void 0) return i;
    if (t.has("EXT_texture_filter_anisotropic") === true) {
      let R = t.get("EXT_texture_filter_anisotropic");
      i = s36.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else i = 0;
    return i;
  }
  function a(R) {
    return !(R !== Ye && n.convert(R) !== s36.getParameter(s36.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(R) {
    let x = R === zn && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(R !== sn && n.convert(R) !== s36.getParameter(s36.IMPLEMENTATION_COLOR_READ_TYPE) && R !== qe && !x);
  }
  function l(R) {
    if (R === "highp") {
      if (s36.getShaderPrecisionFormat(s36.VERTEX_SHADER, s36.HIGH_FLOAT).precision > 0 && s36.getShaderPrecisionFormat(s36.FRAGMENT_SHADER, s36.HIGH_FLOAT).precision > 0) return "highp";
      R = "mediump";
    }
    return R === "mediump" && s36.getShaderPrecisionFormat(s36.VERTEX_SHADER, s36.MEDIUM_FLOAT).precision > 0 && s36.getShaderPrecisionFormat(s36.FRAGMENT_SHADER, s36.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp", h = l(c);
  h !== c && (ot("WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  let d = e.logarithmicDepthBuffer === true, u = e.reversedDepthBuffer === true && t.has("EXT_clip_control");
  e.reversedDepthBuffer === true && u === false && ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");
  let f = s36.getParameter(s36.MAX_TEXTURE_IMAGE_UNITS), p = s36.getParameter(s36.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = s36.getParameter(s36.MAX_TEXTURE_SIZE), g = s36.getParameter(s36.MAX_CUBE_MAP_TEXTURE_SIZE), m = s36.getParameter(s36.MAX_VERTEX_ATTRIBS), M = s36.getParameter(s36.MAX_VERTEX_UNIFORM_VECTORS), S = s36.getParameter(s36.MAX_VARYING_VECTORS), v = s36.getParameter(s36.MAX_FRAGMENT_UNIFORM_VECTORS), E = s36.getParameter(s36.MAX_SAMPLES), T = s36.getParameter(s36.SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: a, textureTypeReadable: o, precision: c, logarithmicDepthBuffer: d, reversedDepthBuffer: u, maxTextures: f, maxVertexTextures: p, maxTextureSize: _, maxCubemapSize: g, maxAttributes: m, maxVertexUniforms: M, maxVaryings: S, maxFragmentUniforms: v, maxSamples: E, samples: T };
}
function Vv(s36) {
  let t = this, e = null, n = 0, i = false, r = false, a = new wn(), o = new Xt(), l = { value: null, needsUpdate: false };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(d, u) {
    let f = d.length !== 0 || u || n !== 0 || i;
    return i = u, n = d.length, f;
  }, this.beginShadows = function() {
    r = true, h(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(d, u) {
    e = h(d, u, 0);
  }, this.setState = function(d, u, f) {
    let p = d.clippingPlanes, _ = d.clipIntersection, g = d.clipShadows, m = s36.get(d);
    if (!i || p === null || p.length === 0 || r && !g) r ? h(null) : c();
    else {
      let M = r ? 0 : n, S = M * 4, v = m.clippingState || null;
      l.value = v, v = h(p, u, S, f);
      for (let E = 0; E !== S; ++E) v[E] = e[E];
      m.clippingState = v, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += M;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(d, u, f, p) {
    let _ = d !== null ? d.length : 0, g = null;
    if (_ !== 0) {
      if (g = l.value, p !== true || g === null) {
        let m = f + _ * 4, M = u.matrixWorldInverse;
        o.getNormalMatrix(M), (g === null || g.length < m) && (g = new Float32Array(m));
        for (let S = 0, v = f; S !== _; ++S, v += 4) a.copy(d[S]).applyMatrix4(M, o), a.normal.toArray(g, v), g[v + 3] = a.constant;
      }
      l.value = g, l.needsUpdate = true;
    }
    return t.numPlanes = _, t.numIntersection = 0, g;
  }
}
var Ti = 4;
var Cp = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582];
var is = 20;
var kv = 256;
var ca = new es();
var Rp = new St();
var Ju = null;
var $u = 0;
var Ku = 0;
var Qu = false;
var Gv = new C();
var gc = class {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._sizeLods = [], this._sigmas = [], this._lodMeshes = [], this._backgroundBox = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null;
  }
  fromScene(t, e = 0, n = 0.1, i = 100, r = {}) {
    let { size: a = 256, position: o = Gv } = r;
    Ju = this._renderer.getRenderTarget(), $u = this._renderer.getActiveCubeFace(), Ku = this._renderer.getActiveMipmapLevel(), Qu = this._renderer.xr.enabled, this._renderer.xr.enabled = false, this._setSize(a);
    let l = this._allocateTargets();
    return l.depthBuffer = true, this._sceneToCubeUV(t, n, i, l, o), e > 0 && this._blur(l, 0, 0, e), this._applyPMREM(l), this._cleanup(l), l;
  }
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Lp(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Pp(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._backgroundBox !== null && (this._backgroundBox.geometry.dispose(), this._backgroundBox.material.dispose());
  }
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodMeshes.length; t++) this._lodMeshes[t].geometry.dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(Ju, $u, Ku), this._renderer.xr.enabled = Qu, t.scissorTest = false, qs(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === On || t.mapping === Mi ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Ju = this._renderer.getRenderTarget(), $u = this._renderer.getActiveCubeFace(), Ku = this._renderer.getActiveMipmapLevel(), Qu = this._renderer.xr.enabled, this._renderer.xr.enabled = false;
    let n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    let t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = { magFilter: _e, minFilter: _e, generateMipmaps: false, type: zn, format: Ye, colorSpace: gr, depthBuffer: false }, i = Ip(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Ip(t, e, n);
      let { _lodMax: r } = this;
      ({ lodMeshes: this._lodMeshes, sizeLods: this._sizeLods, sigmas: this._sigmas } = Hv(r)), this._blurMaterial = Xv(r, t, e), this._ggxMaterial = Wv(r, t, e);
    }
    return i;
  }
  _compileMaterial(t) {
    let e = new Se(new Yt(), t);
    this._renderer.compile(e, ca);
  }
  _sceneToCubeUV(t, e, n, i, r) {
    let l = new Re(90, 1, e, n), c = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], d = this._renderer, u = d.autoClear, f = d.toneMapping;
    d.getClearColor(Rp), d.toneMapping = Sn, d.autoClear = false, d.state.buffers.depth.getReversed() && (d.setRenderTarget(i), d.clearDepth(), d.setRenderTarget(null)), this._backgroundBox === null && (this._backgroundBox = new Se(new Ji(), new Ln({ name: "PMREM.Background", side: Je, depthWrite: false, depthTest: false })));
    let _ = this._backgroundBox, g = _.material, m = false, M = t.background;
    M ? M.isColor && (g.color.copy(M), t.background = null, m = true) : (g.color.copy(Rp), m = true);
    for (let S = 0; S < 6; S++) {
      let v = S % 3;
      v === 0 ? (l.up.set(0, c[S], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x + h[S], r.y, r.z)) : v === 1 ? (l.up.set(0, 0, c[S]), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y + h[S], r.z)) : (l.up.set(0, c[S], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y, r.z + h[S]));
      let E = this._cubeSize;
      qs(i, v * E, S > 2 ? E : 0, E, E), d.setRenderTarget(i), m && d.render(_, l), d.render(t, l);
    }
    d.toneMapping = f, d.autoClear = u, t.background = M;
  }
  _textureToCubeUV(t, e) {
    let n = this._renderer, i = t.mapping === On || t.mapping === Mi;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = Lp()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Pp());
    let r = i ? this._cubemapMaterial : this._equirectMaterial, a = this._lodMeshes[0];
    a.material = r;
    let o = r.uniforms;
    o.envMap.value = t;
    let l = this._cubeSize;
    qs(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(a, ca);
  }
  _applyPMREM(t) {
    let e = this._renderer, n = e.autoClear;
    e.autoClear = false;
    let i = this._lodMeshes.length;
    for (let r = 1; r < i; r++) this._applyGGXFilter(t, r - 1, r);
    e.autoClear = n;
  }
  _applyGGXFilter(t, e, n) {
    let i = this._renderer, r = this._pingPongRenderTarget, a = this._ggxMaterial, o = this._lodMeshes[n];
    o.material = a;
    let l = a.uniforms, c = n / (this._lodMeshes.length - 1), h = e / (this._lodMeshes.length - 1), d = Math.sqrt(c * c - h * h), u = 0 + c * 1.25, f = d * u, { _lodMax: p } = this, _ = this._sizeLods[n], g = 3 * _ * (n > p - Ti ? n - p + Ti : 0), m = 4 * (this._cubeSize - _);
    l.envMap.value = t.texture, l.roughness.value = f, l.mipInt.value = p - e, qs(r, g, m, 3 * _, 2 * _), i.setRenderTarget(r), i.render(o, ca), l.envMap.value = r.texture, l.roughness.value = 0, l.mipInt.value = p - n, qs(t, g, m, 3 * _, 2 * _), i.setRenderTarget(t), i.render(o, ca);
  }
  _blur(t, e, n, i, r) {
    let a = this._pingPongRenderTarget;
    this._halfBlur(t, a, e, n, i, "latitudinal", r), this._halfBlur(a, t, n, n, i, "longitudinal", r);
  }
  _halfBlur(t, e, n, i, r, a, o) {
    let l = this._renderer, c = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && Rt("blur direction must be either latitudinal or longitudinal!");
    let h = 3, d = this._lodMeshes[i];
    d.material = c;
    let u = c.uniforms, f = this._sizeLods[n] - 1, p = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * is - 1), _ = r / p, g = isFinite(r) ? 1 + Math.floor(h * _) : is;
    g > is && ot(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${is}`);
    let m = [], M = 0;
    for (let R = 0; R < is; ++R) {
      let x = R / _, A = Math.exp(-x * x / 2);
      m.push(A), R === 0 ? M += A : R < g && (M += 2 * A);
    }
    for (let R = 0; R < m.length; R++) m[R] = m[R] / M;
    u.envMap.value = t.texture, u.samples.value = g, u.weights.value = m, u.latitudinal.value = a === "latitudinal", o && (u.poleAxis.value = o);
    let { _lodMax: S } = this;
    u.dTheta.value = p, u.mipInt.value = S - n;
    let v = this._sizeLods[i], E = 3 * v * (i > S - Ti ? i - S + Ti : 0), T = 4 * (this._cubeSize - v);
    qs(e, E, T, 3 * v, 2 * v), l.setRenderTarget(e), l.render(d, ca);
  }
};
function Hv(s36) {
  let t = [], e = [], n = [], i = s36, r = s36 - Ti + 1 + Cp.length;
  for (let a = 0; a < r; a++) {
    let o = Math.pow(2, i);
    t.push(o);
    let l = 1 / o;
    a > s36 - Ti ? l = Cp[a - s36 + Ti - 1] : a === 0 && (l = 0), e.push(l);
    let c = 1 / (o - 2), h = -c, d = 1 + c, u = [h, h, d, h, d, d, h, h, d, d, h, d], f = 6, p = 6, _ = 3, g = 2, m = 1, M = new Float32Array(_ * p * f), S = new Float32Array(g * p * f), v = new Float32Array(m * p * f);
    for (let T = 0; T < f; T++) {
      let R = T % 3 * 2 / 3 - 1, x = T > 2 ? 0 : -1, A = [R, x, 0, R + 2 / 3, x, 0, R + 2 / 3, x + 1, 0, R, x, 0, R + 2 / 3, x + 1, 0, R, x + 1, 0];
      M.set(A, _ * p * T), S.set(u, g * p * T);
      let I = [T, T, T, T, T, T];
      v.set(I, m * p * T);
    }
    let E = new Yt();
    E.setAttribute("position", new oe(M, _)), E.setAttribute("uv", new oe(S, g)), E.setAttribute("faceIndex", new oe(v, m)), n.push(new Se(E, null)), i > Ti && i--;
  }
  return { lodMeshes: n, sizeLods: t, sigmas: e };
}
function Ip(s36, t, e) {
  let n = new Ze(s36, t, e);
  return n.texture.mapping = Gs, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
}
function qs(s36, t, e, n, i) {
  s36.viewport.set(t, e, n, i), s36.scissor.set(t, e, n, i);
}
function Wv(s36, t, e) {
  return new en({ name: "PMREMGGXConvolution", defines: { GGX_SAMPLES: kv, CUBEUV_TEXEL_WIDTH: 1 / t, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${s36}.0` }, uniforms: { envMap: { value: null }, roughness: { value: 0 }, mipInt: { value: 0 } }, vertexShader: xc(), fragmentShader: `

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`, blending: Fn, depthTest: false, depthWrite: false });
}
function Xv(s36, t, e) {
  let n = new Float32Array(is), i = new C(0, 1, 0);
  return new en({ name: "SphericalGaussianBlur", defines: { n: is, CUBEUV_TEXEL_WIDTH: 1 / t, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${s36}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: i } }, vertexShader: xc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`, blending: Fn, depthTest: false, depthWrite: false });
}
function Pp() {
  return new en({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: xc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`, blending: Fn, depthTest: false, depthWrite: false });
}
function Lp() {
  return new en({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: xc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: Fn, depthTest: false, depthWrite: false });
}
function xc() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
var _c = class extends Ze {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = true;
    let n = { width: t, height: t, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new Zi(i), this._setTextureOptions(e), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    let n = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, i = new Ji(5, 5, 5), r = new en({ name: "CubemapFromEquirect", uniforms: ns(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader, side: Je, blending: Fn });
    r.uniforms.tEquirect.value = e;
    let a = new Se(i, r), o = e.minFilter;
    return e.minFilter === Bn && (e.minFilter = _e), new yl(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e = true, n = true, i = true) {
    let r = t.getRenderTarget();
    for (let a = 0; a < 6; a++) t.setRenderTarget(this, a), t.clear(e, n, i);
    t.setRenderTarget(r);
  }
};
function qv(s36) {
  let t = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakMap(), n = null;
  function i(u, f = false) {
    return u == null ? null : f ? a(u) : r(u);
  }
  function r(u) {
    if (u && u.isTexture) {
      let f = u.mapping;
      if (f === jr || f === ta) if (t.has(u)) {
        let p = t.get(u).texture;
        return o(p, u.mapping);
      } else {
        let p = u.image;
        if (p && p.height > 0) {
          let _ = new _c(p.height);
          return _.fromEquirectangularTexture(s36, u), t.set(u, _), u.addEventListener("dispose", c), o(_.texture, u.mapping);
        } else return null;
      }
    }
    return u;
  }
  function a(u) {
    if (u && u.isTexture) {
      let f = u.mapping, p = f === jr || f === ta, _ = f === On || f === Mi;
      if (p || _) {
        let g = e.get(u), m = g !== void 0 ? g.texture.pmremVersion : 0;
        if (u.isRenderTargetTexture && u.pmremVersion !== m) return n === null && (n = new gc(s36)), g = p ? n.fromEquirectangular(u, g) : n.fromCubemap(u, g), g.texture.pmremVersion = u.pmremVersion, e.set(u, g), g.texture;
        if (g !== void 0) return g.texture;
        {
          let M = u.image;
          return p && M && M.height > 0 || _ && M && l(M) ? (n === null && (n = new gc(s36)), g = p ? n.fromEquirectangular(u) : n.fromCubemap(u), g.texture.pmremVersion = u.pmremVersion, e.set(u, g), u.addEventListener("dispose", h), g.texture) : null;
        }
      }
    }
    return u;
  }
  function o(u, f) {
    return f === jr ? u.mapping = On : f === ta && (u.mapping = Mi), u;
  }
  function l(u) {
    let f = 0, p = 6;
    for (let _ = 0; _ < p; _++) u[_] !== void 0 && f++;
    return f === p;
  }
  function c(u) {
    let f = u.target;
    f.removeEventListener("dispose", c);
    let p = t.get(f);
    p !== void 0 && (t.delete(f), p.dispose());
  }
  function h(u) {
    let f = u.target;
    f.removeEventListener("dispose", h);
    let p = e.get(f);
    p !== void 0 && (e.delete(f), p.dispose());
  }
  function d() {
    t = /* @__PURE__ */ new WeakMap(), e = /* @__PURE__ */ new WeakMap(), n !== null && (n.dispose(), n = null);
  }
  return { get: i, dispose: d };
}
function Yv(s36) {
  let t = {};
  function e(n) {
    if (t[n] !== void 0) return t[n];
    let i = s36.getExtension(n);
    return t[n] = i, i;
  }
  return { has: function(n) {
    return e(n) !== null;
  }, init: function() {
    e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
  }, get: function(n) {
    let i = e(n);
    return i === null && pi("WebGLRenderer: " + n + " extension not supported."), i;
  } };
}
function Zv(s36, t, e, n) {
  let i = {}, r = /* @__PURE__ */ new WeakMap();
  function a(d) {
    let u = d.target;
    u.index !== null && t.remove(u.index);
    for (let p in u.attributes) t.remove(u.attributes[p]);
    u.removeEventListener("dispose", a), delete i[u.id];
    let f = r.get(u);
    f && (t.remove(f), r.delete(u)), n.releaseStatesOfGeometry(u), u.isInstancedBufferGeometry === true && delete u._maxInstanceCount, e.memory.geometries--;
  }
  function o(d, u) {
    return i[u.id] === true || (u.addEventListener("dispose", a), i[u.id] = true, e.memory.geometries++), u;
  }
  function l(d) {
    let u = d.attributes;
    for (let f in u) t.update(u[f], s36.ARRAY_BUFFER);
  }
  function c(d) {
    let u = [], f = d.index, p = d.attributes.position, _ = 0;
    if (p === void 0) return;
    if (f !== null) {
      let M = f.array;
      _ = f.version;
      for (let S = 0, v = M.length; S < v; S += 3) {
        let E = M[S + 0], T = M[S + 1], R = M[S + 2];
        u.push(E, T, T, R, R, E);
      }
    } else {
      let M = p.array;
      _ = p.version;
      for (let S = 0, v = M.length / 3 - 1; S < v; S += 3) {
        let E = S + 0, T = S + 1, R = S + 2;
        u.push(E, T, T, R, R, E);
      }
    }
    let g = new (p.count >= 65535 ? Sr : Mr)(u, 1);
    g.version = _;
    let m = r.get(d);
    m && t.remove(m), r.set(d, g);
  }
  function h(d) {
    let u = r.get(d);
    if (u) {
      let f = d.index;
      f !== null && u.version < f.version && c(d);
    } else c(d);
    return r.get(d);
  }
  return { get: o, update: l, getWireframeAttribute: h };
}
function Jv(s36, t, e) {
  let n;
  function i(d) {
    n = d;
  }
  let r, a;
  function o(d) {
    r = d.type, a = d.bytesPerElement;
  }
  function l(d, u) {
    s36.drawElements(n, u, r, d * a), e.update(u, n, 1);
  }
  function c(d, u, f) {
    f !== 0 && (s36.drawElementsInstanced(n, u, r, d * a, f), e.update(u, n, f));
  }
  function h(d, u, f) {
    if (f === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, u, 0, r, d, 0, f);
    let _ = 0;
    for (let g = 0; g < f; g++) _ += u[g];
    e.update(_, n, 1);
  }
  this.setMode = i, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h;
}
function $v(s36) {
  let t = { geometries: 0, textures: 0 }, e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch (e.calls++, a) {
      case s36.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case s36.LINES:
        e.lines += o * (r / 2);
        break;
      case s36.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case s36.LINE_LOOP:
        e.lines += o * r;
        break;
      case s36.POINTS:
        e.points += o * r;
        break;
      default:
        Rt("WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function i() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return { memory: t, render: e, programs: null, autoReset: true, reset: i, update: n };
}
function Kv(s36, t, e) {
  let n = /* @__PURE__ */ new WeakMap(), i = new ce();
  function r(a, o, l) {
    let c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, d = h !== void 0 ? h.length : 0, u = n.get(o);
    if (u === void 0 || u.count !== d) {
      let A = function() {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", A);
      };
      u !== void 0 && u.texture.dispose();
      let f = o.morphAttributes.position !== void 0, p = o.morphAttributes.normal !== void 0, _ = o.morphAttributes.color !== void 0, g = o.morphAttributes.position || [], m = o.morphAttributes.normal || [], M = o.morphAttributes.color || [], S = 0;
      f === true && (S = 1), p === true && (S = 2), _ === true && (S = 3);
      let v = o.attributes.position.count * S, E = 1;
      v > t.maxTextureSize && (E = Math.ceil(v / t.maxTextureSize), v = t.maxTextureSize);
      let T = new Float32Array(v * E * 4 * d), R = new Rs(T, v, E, d);
      R.type = qe, R.needsUpdate = true;
      let x = S * 4;
      for (let I = 0; I < d; I++) {
        let P = g[I], N = m[I], H = M[I], X = v * E * 4 * I;
        for (let O = 0; O < P.count; O++) {
          let W = O * x;
          f === true && (i.fromBufferAttribute(P, O), T[X + W + 0] = i.x, T[X + W + 1] = i.y, T[X + W + 2] = i.z, T[X + W + 3] = 0), p === true && (i.fromBufferAttribute(N, O), T[X + W + 4] = i.x, T[X + W + 5] = i.y, T[X + W + 6] = i.z, T[X + W + 7] = 0), _ === true && (i.fromBufferAttribute(H, O), T[X + W + 8] = i.x, T[X + W + 9] = i.y, T[X + W + 10] = i.z, T[X + W + 11] = H.itemSize === 4 ? i.w : 1);
        }
      }
      u = { count: d, texture: R, size: new Q(v, E) }, n.set(o, u), o.addEventListener("dispose", A);
    }
    if (a.isInstancedMesh === true && a.morphTexture !== null) l.getUniforms().setValue(s36, "morphTexture", a.morphTexture, e);
    else {
      let f = 0;
      for (let _ = 0; _ < c.length; _++) f += c[_];
      let p = o.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(s36, "morphTargetBaseInfluence", p), l.getUniforms().setValue(s36, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(s36, "morphTargetsTexture", u.texture, e), l.getUniforms().setValue(s36, "morphTargetsTextureSize", u.size);
  }
  return { update: r };
}
function Qv(s36, t, e, n, i) {
  let r = /* @__PURE__ */ new WeakMap();
  function a(c) {
    let h = i.render.frame, d = c.geometry, u = t.get(c, d);
    if (r.get(u) !== h && (t.update(u), r.set(u, h)), c.isInstancedMesh && (c.hasEventListener("dispose", l) === false && c.addEventListener("dispose", l), r.get(c) !== h && (e.update(c.instanceMatrix, s36.ARRAY_BUFFER), c.instanceColor !== null && e.update(c.instanceColor, s36.ARRAY_BUFFER), r.set(c, h))), c.isSkinnedMesh) {
      let f = c.skeleton;
      r.get(f) !== h && (f.update(), r.set(f, h));
    }
    return u;
  }
  function o() {
    r = /* @__PURE__ */ new WeakMap();
  }
  function l(c) {
    let h = c.target;
    h.removeEventListener("dispose", l), n.releaseStatesOfObject(h), e.remove(h.instanceMatrix), h.instanceColor !== null && e.remove(h.instanceColor);
  }
  return { update: a, dispose: o };
}
var jv = { [Cu]: "LINEAR_TONE_MAPPING", [Ru]: "REINHARD_TONE_MAPPING", [Iu]: "CINEON_TONE_MAPPING", [Pu]: "ACES_FILMIC_TONE_MAPPING", [Du]: "AGX_TONE_MAPPING", [Nu]: "NEUTRAL_TONE_MAPPING", [Lu]: "CUSTOM_TONE_MAPPING" };
function ty(s36, t, e, n, i, r) {
  let a = new Ze(t, e, { type: s36, depthBuffer: i, stencilBuffer: r, samples: n ? 4 : 0, depthTexture: i ? new Qn(t, e) : void 0 }), o = new Ze(t, e, { type: zn, depthBuffer: false, stencilBuffer: false }), l = new Yt();
  l.setAttribute("position", new Tt([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), l.setAttribute("uv", new Tt([0, 2, 0, 0, 2, 0], 2));
  let c = new zr({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`, fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`, depthTest: false, depthWrite: false }), h = new Se(l, c), d = new es(-1, 1, 1, -1, 0, 1), u = null, f = null, p = false, _, g = null, m = [], M = false;
  this.setSize = function(S, v) {
    a.setSize(S, v), o.setSize(S, v);
    for (let E = 0; E < m.length; E++) {
      let T = m[E];
      T.setSize && T.setSize(S, v);
    }
  }, this.setEffects = function(S) {
    m = S, M = m.length > 0 && m[0].isRenderPass === true;
    let v = a.width, E = a.height;
    for (let T = 0; T < m.length; T++) {
      let R = m[T];
      R.setSize && R.setSize(v, E);
    }
  }, this.begin = function(S, v) {
    if (p || S.toneMapping === Sn && m.length === 0) return false;
    if (g = v, v !== null) {
      let E = v.width, T = v.height;
      (a.width !== E || a.height !== T) && this.setSize(E, T);
    }
    return M === false && S.setRenderTarget(a), _ = S.toneMapping, S.toneMapping = Sn, true;
  }, this.hasRenderPass = function() {
    return M;
  }, this.end = function(S, v) {
    S.toneMapping = _, p = true;
    let E = a, T = o;
    for (let R = 0; R < m.length; R++) {
      let x = m[R];
      if (x.enabled !== false && (x.render(S, T, E, v), x.needsSwap !== false)) {
        let A = E;
        E = T, T = A;
      }
    }
    if (u !== S.outputColorSpace || f !== S.toneMapping) {
      u = S.outputColorSpace, f = S.toneMapping, c.defines = {}, ee.getTransfer(u) === ae && (c.defines.SRGB_TRANSFER = "");
      let R = jv[f];
      R && (c.defines[R] = ""), c.needsUpdate = true;
    }
    c.uniforms.tDiffuse.value = E.texture, S.setRenderTarget(g), S.render(h, d), g = null, p = false;
  }, this.isCompositing = function() {
    return p;
  }, this.dispose = function() {
    a.depthTexture && a.depthTexture.dispose(), a.dispose(), o.dispose(), l.dispose(), c.dispose();
  };
}
var jp = new we();
var ed = new Qn(1, 1);
var tm = new Rs();
var em = new Is();
var nm = new Zi();
var Dp = [];
var Np = [];
var Up = new Float32Array(16);
var Fp = new Float32Array(9);
var Op = new Float32Array(4);
function Zs(s36, t, e) {
  let n = s36[0];
  if (n <= 0 || n > 0) return s36;
  let i = t * e, r = Dp[i];
  if (r === void 0 && (r = new Float32Array(i), Dp[i] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a) o += e, s36[a].toArray(r, o);
  }
  return r;
}
function Le(s36, t) {
  if (s36.length !== t.length) return false;
  for (let e = 0, n = s36.length; e < n; e++) if (s36[e] !== t[e]) return false;
  return true;
}
function De(s36, t) {
  for (let e = 0, n = t.length; e < n; e++) s36[e] = t[e];
}
function vc(s36, t) {
  let e = Np[t];
  e === void 0 && (e = new Int32Array(t), Np[t] = e);
  for (let n = 0; n !== t; ++n) e[n] = s36.allocateTextureUnit();
  return e;
}
function ey(s36, t) {
  let e = this.cache;
  e[0] !== t && (s36.uniform1f(this.addr, t), e[0] = t);
}
function ny(s36, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (s36.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Le(e, t)) return;
    s36.uniform2fv(this.addr, t), De(e, t);
  }
}
function iy(s36, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s36.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0) (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (s36.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (Le(e, t)) return;
    s36.uniform3fv(this.addr, t), De(e, t);
  }
}
function sy(s36, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s36.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Le(e, t)) return;
    s36.uniform4fv(this.addr, t), De(e, t);
  }
}
function ry(s36, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Le(e, t)) return;
    s36.uniformMatrix2fv(this.addr, false, t), De(e, t);
  } else {
    if (Le(e, n)) return;
    Op.set(n), s36.uniformMatrix2fv(this.addr, false, Op), De(e, n);
  }
}
function ay(s36, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Le(e, t)) return;
    s36.uniformMatrix3fv(this.addr, false, t), De(e, t);
  } else {
    if (Le(e, n)) return;
    Fp.set(n), s36.uniformMatrix3fv(this.addr, false, Fp), De(e, n);
  }
}
function oy(s36, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Le(e, t)) return;
    s36.uniformMatrix4fv(this.addr, false, t), De(e, t);
  } else {
    if (Le(e, n)) return;
    Up.set(n), s36.uniformMatrix4fv(this.addr, false, Up), De(e, n);
  }
}
function ly(s36, t) {
  let e = this.cache;
  e[0] !== t && (s36.uniform1i(this.addr, t), e[0] = t);
}
function cy(s36, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (s36.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Le(e, t)) return;
    s36.uniform2iv(this.addr, t), De(e, t);
  }
}
function hy(s36, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s36.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Le(e, t)) return;
    s36.uniform3iv(this.addr, t), De(e, t);
  }
}
function uy(s36, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s36.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Le(e, t)) return;
    s36.uniform4iv(this.addr, t), De(e, t);
  }
}
function dy(s36, t) {
  let e = this.cache;
  e[0] !== t && (s36.uniform1ui(this.addr, t), e[0] = t);
}
function fy(s36, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (s36.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Le(e, t)) return;
    s36.uniform2uiv(this.addr, t), De(e, t);
  }
}
function py(s36, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s36.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Le(e, t)) return;
    s36.uniform3uiv(this.addr, t), De(e, t);
  }
}
function my(s36, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s36.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Le(e, t)) return;
    s36.uniform4uiv(this.addr, t), De(e, t);
  }
}
function gy(s36, t, e) {
  let n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s36.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s36.SAMPLER_2D_SHADOW ? (ed.compareFunction = e.isReversedDepthBuffer() ? dc : uc, r = ed) : r = jp, e.setTexture2D(t || r, i);
}
function _y(s36, t, e) {
  let n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s36.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || em, i);
}
function xy(s36, t, e) {
  let n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s36.uniform1i(this.addr, i), n[0] = i), e.setTextureCube(t || nm, i);
}
function vy(s36, t, e) {
  let n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s36.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || tm, i);
}
function yy(s36) {
  switch (s36) {
    case 5126:
      return ey;
    case 35664:
      return ny;
    case 35665:
      return iy;
    case 35666:
      return sy;
    case 35674:
      return ry;
    case 35675:
      return ay;
    case 35676:
      return oy;
    case 5124:
    case 35670:
      return ly;
    case 35667:
    case 35671:
      return cy;
    case 35668:
    case 35672:
      return hy;
    case 35669:
    case 35673:
      return uy;
    case 5125:
      return dy;
    case 36294:
      return fy;
    case 36295:
      return py;
    case 36296:
      return my;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return gy;
    case 35679:
    case 36299:
    case 36307:
      return _y;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return xy;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return vy;
  }
}
function My(s36, t) {
  s36.uniform1fv(this.addr, t);
}
function Sy(s36, t) {
  let e = Zs(t, this.size, 2);
  s36.uniform2fv(this.addr, e);
}
function by(s36, t) {
  let e = Zs(t, this.size, 3);
  s36.uniform3fv(this.addr, e);
}
function Ty(s36, t) {
  let e = Zs(t, this.size, 4);
  s36.uniform4fv(this.addr, e);
}
function Ay(s36, t) {
  let e = Zs(t, this.size, 4);
  s36.uniformMatrix2fv(this.addr, false, e);
}
function Ey(s36, t) {
  let e = Zs(t, this.size, 9);
  s36.uniformMatrix3fv(this.addr, false, e);
}
function wy(s36, t) {
  let e = Zs(t, this.size, 16);
  s36.uniformMatrix4fv(this.addr, false, e);
}
function Cy(s36, t) {
  s36.uniform1iv(this.addr, t);
}
function Ry(s36, t) {
  s36.uniform2iv(this.addr, t);
}
function Iy(s36, t) {
  s36.uniform3iv(this.addr, t);
}
function Py(s36, t) {
  s36.uniform4iv(this.addr, t);
}
function Ly(s36, t) {
  s36.uniform1uiv(this.addr, t);
}
function Dy(s36, t) {
  s36.uniform2uiv(this.addr, t);
}
function Ny(s36, t) {
  s36.uniform3uiv(this.addr, t);
}
function Uy(s36, t) {
  s36.uniform4uiv(this.addr, t);
}
function Fy(s36, t, e) {
  let n = this.cache, i = t.length, r = vc(e, i);
  Le(n, r) || (s36.uniform1iv(this.addr, r), De(n, r));
  let a;
  this.type === s36.SAMPLER_2D_SHADOW ? a = ed : a = jp;
  for (let o = 0; o !== i; ++o) e.setTexture2D(t[o] || a, r[o]);
}
function Oy(s36, t, e) {
  let n = this.cache, i = t.length, r = vc(e, i);
  Le(n, r) || (s36.uniform1iv(this.addr, r), De(n, r));
  for (let a = 0; a !== i; ++a) e.setTexture3D(t[a] || em, r[a]);
}
function By(s36, t, e) {
  let n = this.cache, i = t.length, r = vc(e, i);
  Le(n, r) || (s36.uniform1iv(this.addr, r), De(n, r));
  for (let a = 0; a !== i; ++a) e.setTextureCube(t[a] || nm, r[a]);
}
function zy(s36, t, e) {
  let n = this.cache, i = t.length, r = vc(e, i);
  Le(n, r) || (s36.uniform1iv(this.addr, r), De(n, r));
  for (let a = 0; a !== i; ++a) e.setTexture2DArray(t[a] || tm, r[a]);
}
function Vy(s36) {
  switch (s36) {
    case 5126:
      return My;
    case 35664:
      return Sy;
    case 35665:
      return by;
    case 35666:
      return Ty;
    case 35674:
      return Ay;
    case 35675:
      return Ey;
    case 35676:
      return wy;
    case 5124:
    case 35670:
      return Cy;
    case 35667:
    case 35671:
      return Ry;
    case 35668:
    case 35672:
      return Iy;
    case 35669:
    case 35673:
      return Py;
    case 5125:
      return Ly;
    case 36294:
      return Dy;
    case 36295:
      return Ny;
    case 36296:
      return Uy;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Fy;
    case 35679:
    case 36299:
    case 36307:
      return Oy;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return By;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return zy;
  }
}
var nd = class {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = yy(e.type);
  }
};
var id = class {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Vy(e.type);
  }
};
var sd = class {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    let i = this.seq;
    for (let r = 0, a = i.length; r !== a; ++r) {
      let o = i[r];
      o.setValue(t, e[o.id], n);
    }
  }
};
var ju = /(\w+)(\])?(\[|\.)?/g;
function Bp(s36, t) {
  s36.seq.push(t), s36.map[t.id] = t;
}
function ky(s36, t, e) {
  let n = s36.name, i = n.length;
  for (ju.lastIndex = 0; ; ) {
    let r = ju.exec(n), a = ju.lastIndex, o = r[1], l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === i) {
      Bp(e, c === void 0 ? new nd(o, s36, t) : new id(o, s36, t));
      break;
    } else {
      let d = e.map[o];
      d === void 0 && (d = new sd(o), Bp(e, d)), e = d;
    }
  }
}
var Ys = class {
  constructor(t, e) {
    this.seq = [], this.map = {};
    let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let a = 0; a < n; ++a) {
      let o = t.getActiveUniform(e, a), l = t.getUniformLocation(e, o.name);
      ky(o, l, this);
    }
    let i = [], r = [];
    for (let a of this.seq) a.type === t.SAMPLER_2D_SHADOW || a.type === t.SAMPLER_CUBE_SHADOW || a.type === t.SAMPLER_2D_ARRAY_SHADOW ? i.push(a) : r.push(a);
    i.length > 0 && (this.seq = i.concat(r));
  }
  setValue(t, e, n, i) {
    let r = this.map[e];
    r !== void 0 && r.setValue(t, n, i);
  }
  setOptional(t, e, n) {
    let i = e[n];
    i !== void 0 && this.setValue(t, n, i);
  }
  static upload(t, e, n, i) {
    for (let r = 0, a = e.length; r !== a; ++r) {
      let o = e[r], l = n[o.id];
      l.needsUpdate !== false && o.setValue(t, l.value, i);
    }
  }
  static seqWithValue(t, e) {
    let n = [];
    for (let i = 0, r = t.length; i !== r; ++i) {
      let a = t[i];
      a.id in e && n.push(a);
    }
    return n;
  }
};
function zp(s36, t, e) {
  let n = s36.createShader(t);
  return s36.shaderSource(n, e), s36.compileShader(n), n;
}
var Gy = 37297;
var Hy = 0;
function Wy(s36, t) {
  let e = s36.split(`
`), n = [], i = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = i; a < r; a++) {
    let o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
var Vp = new Xt();
function Xy(s36) {
  ee._getMatrix(Vp, ee.workingColorSpace, s36);
  let t = `mat3( ${Vp.elements.map((e) => e.toFixed(4))} )`;
  switch (ee.getTransfer(s36)) {
    case _r:
      return [t, "LinearTransferOETF"];
    case ae:
      return [t, "sRGBTransferOETF"];
    default:
      return ot("WebGLProgram: Unsupported color space: ", s36), [t, "LinearTransferOETF"];
  }
}
function kp(s36, t, e) {
  let n = s36.getShaderParameter(t, s36.COMPILE_STATUS), r = (s36.getShaderInfoLog(t) || "").trim();
  if (n && r === "") return "";
  let a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    let o = parseInt(a[1]);
    return e.toUpperCase() + `

` + r + `

` + Wy(s36.getShaderSource(t), o);
  } else return r;
}
function qy(s36, t) {
  let e = Xy(t);
  return [`vec4 ${s36}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`);
}
var Yy = { [Cu]: "Linear", [Ru]: "Reinhard", [Iu]: "Cineon", [Pu]: "ACESFilmic", [Du]: "AgX", [Nu]: "Neutral", [Lu]: "Custom" };
function Zy(s36, t) {
  let e = Yy[t];
  return e === void 0 ? (ot("WebGLProgram: Unsupported toneMapping:", t), "vec3 " + s36 + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + s36 + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
var mc = new C();
function Jy() {
  ee.getLuminanceCoefficients(mc);
  let s36 = mc.x.toFixed(4), t = mc.y.toFixed(4), e = mc.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${s36}, ${t}, ${e} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function $y(s36) {
  return [s36.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", s36.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(ua).join(`
`);
}
function Ky(s36) {
  let t = [];
  for (let e in s36) {
    let n = s36[e];
    n !== false && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function Qy(s36, t) {
  let e = {}, n = s36.getProgramParameter(t, s36.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < n; i++) {
    let r = s36.getActiveAttrib(t, i), a = r.name, o = 1;
    r.type === s36.FLOAT_MAT2 && (o = 2), r.type === s36.FLOAT_MAT3 && (o = 3), r.type === s36.FLOAT_MAT4 && (o = 4), e[a] = { type: r.type, location: s36.getAttribLocation(t, a), locationSize: o };
  }
  return e;
}
function ua(s36) {
  return s36 !== "";
}
function Gp(s36, t) {
  let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return s36.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Hp(s36, t) {
  return s36.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var jy = /^[ \t]*#include +<([\w\d./]+)>/gm;
function rd(s36) {
  return s36.replace(jy, eM);
}
var tM = /* @__PURE__ */ new Map();
function eM(s36, t) {
  let e = Kt[t];
  if (e === void 0) {
    let n = tM.get(t);
    if (n !== void 0) e = Kt[n], ot('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else throw new Error("THREE.WebGLProgram: Can not resolve #include <" + t + ">");
  }
  return rd(e);
}
var nM = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Wp(s36) {
  return s36.replace(nM, iM);
}
function iM(s36, t, e, n) {
  let i = "";
  for (let r = parseInt(t); r < parseInt(e); r++) i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function Xp(s36) {
  let t = `precision ${s36.precision} float;
	precision ${s36.precision} int;
	precision ${s36.precision} sampler2D;
	precision ${s36.precision} samplerCube;
	precision ${s36.precision} sampler3D;
	precision ${s36.precision} sampler2DArray;
	precision ${s36.precision} sampler2DShadow;
	precision ${s36.precision} samplerCubeShadow;
	precision ${s36.precision} sampler2DArrayShadow;
	precision ${s36.precision} isampler2D;
	precision ${s36.precision} isampler3D;
	precision ${s36.precision} isamplerCube;
	precision ${s36.precision} isampler2DArray;
	precision ${s36.precision} usampler2D;
	precision ${s36.precision} usampler3D;
	precision ${s36.precision} usamplerCube;
	precision ${s36.precision} usampler2DArray;
	`;
  return s36.precision === "highp" ? t += `
#define HIGH_PRECISION` : s36.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : s36.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
var sM = { [Kr]: "SHADOWMAP_TYPE_PCF", [ks]: "SHADOWMAP_TYPE_VSM" };
function rM(s36) {
  return sM[s36.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
var aM = { [On]: "ENVMAP_TYPE_CUBE", [Mi]: "ENVMAP_TYPE_CUBE", [Gs]: "ENVMAP_TYPE_CUBE_UV" };
function oM(s36) {
  return s36.envMap === false ? "ENVMAP_TYPE_CUBE" : aM[s36.envMapMode] || "ENVMAP_TYPE_CUBE";
}
var lM = { [Mi]: "ENVMAP_MODE_REFRACTION" };
function cM(s36) {
  return s36.envMap === false ? "ENVMAP_MODE_REFLECTION" : lM[s36.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
var hM = { [Qr]: "ENVMAP_BLENDING_MULTIPLY", [Qf]: "ENVMAP_BLENDING_MIX", [jf]: "ENVMAP_BLENDING_ADD" };
function uM(s36) {
  return s36.envMap === false ? "ENVMAP_BLENDING_NONE" : hM[s36.combine] || "ENVMAP_BLENDING_NONE";
}
function dM(s36) {
  let t = s36.envMapCubeUVHeight;
  if (t === null) return null;
  let e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function fM(s36, t, e, n) {
  let i = s36.getContext(), r = e.defines, a = e.vertexShader, o = e.fragmentShader, l = rM(e), c = oM(e), h = cM(e), d = uM(e), u = dM(e), f = $y(e), p = Ky(r), _ = i.createProgram(), g, m, M = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (g = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, p].filter(ua).join(`
`), g.length > 0 && (g += `
`), m = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, p].filter(ua).join(`
`), m.length > 0 && (m += `
`)) : (g = [Xp(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, p, e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", e.batching ? "#define USE_BATCHING" : "", e.batchingColor ? "#define USE_BATCHING_COLOR" : "", e.instancing ? "#define USE_INSTANCING" : "", e.instancingColor ? "#define USE_INSTANCING_COLOR" : "", e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.map ? "#define USE_MAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + h : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.mapUv ? "#define MAP_UV " + e.mapUv : "", e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "", e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "", e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "", e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "", e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "", e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "", e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "", e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "", e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "", e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "", e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "", e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "", e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "", e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "", e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "", e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "", e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "", e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "", e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "", e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "", e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "", e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "", e.vertexTangents && e.flatShading === false ? "#define USE_TANGENT" : "", e.vertexNormals ? "#define HAS_NORMAL" : "", e.vertexColors ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.skinning ? "#define USE_SKINNING" : "", e.morphTargets ? "#define USE_MORPHTARGETS" : "", e.morphNormals && e.flatShading === false ? "#define USE_MORPHNORMALS" : "", e.morphColors ? "#define USE_MORPHCOLORS" : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(ua).join(`
`), m = [Xp(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, p, e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", e.map ? "#define USE_MAP" : "", e.matcap ? "#define USE_MATCAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + c : "", e.envMap ? "#define " + h : "", e.envMap ? "#define " + d : "", u ? "#define CUBEUV_TEXEL_WIDTH " + u.texelWidth : "", u ? "#define CUBEUV_TEXEL_HEIGHT " + u.texelHeight : "", u ? "#define CUBEUV_MAX_MIP " + u.maxMip + ".0" : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoat ? "#define USE_CLEARCOAT" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.dispersion ? "#define USE_DISPERSION" : "", e.iridescence ? "#define USE_IRIDESCENCE" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaTest ? "#define USE_ALPHATEST" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.sheen ? "#define USE_SHEEN" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.vertexTangents && e.flatShading === false ? "#define USE_TANGENT" : "", e.vertexColors || e.instancingColor ? "#define USE_COLOR" : "", e.vertexAlphas || e.batchingColor ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.gradientMap ? "#define USE_GRADIENTMAP" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.numLightProbeGrids > 0 ? "#define USE_LIGHT_PROBES_GRID" : "", e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", e.toneMapping !== Sn ? "#define TONE_MAPPING" : "", e.toneMapping !== Sn ? Kt.tonemapping_pars_fragment : "", e.toneMapping !== Sn ? Zy("toneMapping", e.toneMapping) : "", e.dithering ? "#define DITHERING" : "", e.opaque ? "#define OPAQUE" : "", Kt.colorspace_pars_fragment, qy("linearToOutputTexel", e.outputColorSpace), Jy(), e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "", `
`].filter(ua).join(`
`)), a = rd(a), a = Gp(a, e), a = Hp(a, e), o = rd(o), o = Gp(o, e), o = Hp(o, e), a = Wp(a), o = Wp(o), e.isRawShaderMaterial !== true && (M = `#version 300 es
`, g = [f, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + g, m = ["#define varying in", e.glslVersion === Hu ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", e.glslVersion === Hu ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + m);
  let S = M + g + a, v = M + m + o, E = zp(i, i.VERTEX_SHADER, S), T = zp(i, i.FRAGMENT_SHADER, v);
  i.attachShader(_, E), i.attachShader(_, T), e.index0AttributeName !== void 0 ? i.bindAttribLocation(_, 0, e.index0AttributeName) : e.hasPositionAttribute === true && i.bindAttribLocation(_, 0, "position"), i.linkProgram(_);
  function R(P) {
    if (s36.debug.checkShaderErrors) {
      let N = i.getProgramInfoLog(_) || "", H = i.getShaderInfoLog(E) || "", X = i.getShaderInfoLog(T) || "", O = N.trim(), W = H.trim(), G = X.trim(), K = true, it = true;
      if (i.getProgramParameter(_, i.LINK_STATUS) === false) if (K = false, typeof s36.debug.onShaderError == "function") s36.debug.onShaderError(i, _, E, T);
      else {
        let ut = kp(i, E, "vertex"), lt = kp(i, T, "fragment");
        Rt("WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(_, i.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + O + `
` + ut + `
` + lt);
      }
      else O !== "" ? ot("WebGLProgram: Program Info Log:", O) : (W === "" || G === "") && (it = false);
      it && (P.diagnostics = { runnable: K, programLog: O, vertexShader: { log: W, prefix: g }, fragmentShader: { log: G, prefix: m } });
    }
    i.deleteShader(E), i.deleteShader(T), x = new Ys(i, _), A = Qy(i, _);
  }
  let x;
  this.getUniforms = function() {
    return x === void 0 && R(this), x;
  };
  let A;
  this.getAttributes = function() {
    return A === void 0 && R(this), A;
  };
  let I = e.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return I === false && (I = i.getProgramParameter(_, Gy)), I;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(_), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = Hy++, this.cacheKey = t, this.usedTimes = 1, this.program = _, this.vertexShader = E, this.fragmentShader = T, this;
}
var pM = 0;
var ad = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t, e, n) {
    let i = this._getShaderCacheForMaterial(t);
    return i.has(e) === false && (i.add(e), e.usedTimes++), i.has(n) === false && (i.add(n), n.usedTimes++), this;
  }
  remove(t) {
    let e = this.materialCache.get(t);
    for (let n of e) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderStage(t) {
    return this._getShaderStage(t.vertexShader);
  }
  getFragmentShaderStage(t) {
    return this._getShaderStage(t.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    let e = this.materialCache, n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    let e = this.shaderCache, n = e.get(t);
    return n === void 0 && (n = new od(t), e.set(t, n)), n;
  }
};
var od = class {
  constructor(t) {
    this.id = pM++, this.code = t, this.usedTimes = 0;
  }
};
function mM(s36) {
  return s36 === bi || s36 === oa || s36 === la;
}
function gM(s36, t, e, n, i, r) {
  let a = new Ps(), o = new ad(), l = /* @__PURE__ */ new Set(), c = [], h = /* @__PURE__ */ new Map(), d = n.logarithmicDepthBuffer, u = n.precision, f = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function p(x) {
    return l.add(x), x === 0 ? "uv" : `uv${x}`;
  }
  function _(x, A, I, P, N, H) {
    let X = P.fog, O = N.geometry, W = x.isMeshStandardMaterial || x.isMeshLambertMaterial || x.isMeshPhongMaterial ? P.environment : null, G = x.isMeshStandardMaterial || x.isMeshLambertMaterial && !x.envMap || x.isMeshPhongMaterial && !x.envMap, K = t.get(x.envMap || W, G), it = K && K.mapping === Gs ? K.image.height : null, ut = f[x.type];
    x.precision !== null && (u = n.getMaxPrecision(x.precision), u !== x.precision && ot("WebGLProgram.getParameters:", x.precision, "not supported, using", u, "instead."));
    let lt = O.morphAttributes.position || O.morphAttributes.normal || O.morphAttributes.color, bt = lt !== void 0 ? lt.length : 0, Qt = 0;
    O.morphAttributes.position !== void 0 && (Qt = 1), O.morphAttributes.normal !== void 0 && (Qt = 2), O.morphAttributes.color !== void 0 && (Qt = 3);
    let de, ne, J, ct;
    if (ut) {
      let wt = kn[ut];
      de = wt.vertexShader, ne = wt.fragmentShader;
    } else {
      de = x.vertexShader, ne = x.fragmentShader;
      let wt = o.getVertexShaderStage(x), ve = o.getFragmentShaderStage(x);
      o.update(x, wt, ve), J = wt.id, ct = ve.id;
    }
    let st = s36.getRenderTarget(), Nt = s36.state.buffers.depth.getReversed(), kt = N.isInstancedMesh === true, Ot = N.isBatchedMesh === true, se = !!x.map, Wt = !!x.matcap, j = !!K, nt = !!x.aoMap, et = !!x.lightMap, xt = !!x.bumpMap && x.wireframe === false, mt = !!x.normalMap, Bt = !!x.displacementMap, Pt = !!x.emissiveMap, Gt = !!x.metalnessMap, qt = !!x.roughnessMap, L = x.anisotropy > 0, he = x.clearcoat > 0, te = x.dispersion > 0, w = x.iridescence > 0, y = x.sheen > 0, F = x.transmission > 0, V = L && !!x.anisotropyMap, q = he && !!x.clearcoatMap, rt = he && !!x.clearcoatNormalMap, at = he && !!x.clearcoatRoughnessMap, Y = w && !!x.iridescenceMap, $ = w && !!x.iridescenceThicknessMap, dt = y && !!x.sheenColorMap, Lt = y && !!x.sheenRoughnessMap, gt = !!x.specularMap, ft = !!x.specularColorMap, Ft = !!x.specularIntensityMap, zt = F && !!x.transmissionMap, Zt = F && !!x.thicknessMap, D = !!x.gradientMap, ht = !!x.alphaMap, Z = x.alphaTest > 0, pt = !!x.alphaHash, Mt = !!x.extensions, tt = Sn;
    x.toneMapped && (st === null || st.isXRRenderTarget === true) && (tt = s36.toneMapping);
    let It = { shaderID: ut, shaderType: x.type, shaderName: x.name, vertexShader: de, fragmentShader: ne, defines: x.defines, customVertexShaderID: J, customFragmentShaderID: ct, isRawShaderMaterial: x.isRawShaderMaterial === true, glslVersion: x.glslVersion, precision: u, batching: Ot, batchingColor: Ot && N._colorsTexture !== null, instancing: kt, instancingColor: kt && N.instanceColor !== null, instancingMorph: kt && N.morphTexture !== null, outputColorSpace: st === null ? s36.outputColorSpace : st.isXRRenderTarget === true ? st.texture.colorSpace : ee.workingColorSpace, alphaToCoverage: !!x.alphaToCoverage, map: se, matcap: Wt, envMap: j, envMapMode: j && K.mapping, envMapCubeUVHeight: it, aoMap: nt, lightMap: et, bumpMap: xt, normalMap: mt, displacementMap: Bt, emissiveMap: Pt, normalMapObjectSpace: mt && x.normalMapType === rp, normalMapTangentSpace: mt && x.normalMapType === ei, packedNormalMap: mt && x.normalMapType === ei && mM(x.normalMap.format), metalnessMap: Gt, roughnessMap: qt, anisotropy: L, anisotropyMap: V, clearcoat: he, clearcoatMap: q, clearcoatNormalMap: rt, clearcoatRoughnessMap: at, dispersion: te, iridescence: w, iridescenceMap: Y, iridescenceThicknessMap: $, sheen: y, sheenColorMap: dt, sheenRoughnessMap: Lt, specularMap: gt, specularColorMap: ft, specularIntensityMap: Ft, transmission: F, transmissionMap: zt, thicknessMap: Zt, gradientMap: D, opaque: x.transparent === false && x.blending === Hi && x.alphaToCoverage === false, alphaMap: ht, alphaTest: Z, alphaHash: pt, combine: x.combine, mapUv: se && p(x.map.channel), aoMapUv: nt && p(x.aoMap.channel), lightMapUv: et && p(x.lightMap.channel), bumpMapUv: xt && p(x.bumpMap.channel), normalMapUv: mt && p(x.normalMap.channel), displacementMapUv: Bt && p(x.displacementMap.channel), emissiveMapUv: Pt && p(x.emissiveMap.channel), metalnessMapUv: Gt && p(x.metalnessMap.channel), roughnessMapUv: qt && p(x.roughnessMap.channel), anisotropyMapUv: V && p(x.anisotropyMap.channel), clearcoatMapUv: q && p(x.clearcoatMap.channel), clearcoatNormalMapUv: rt && p(x.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: at && p(x.clearcoatRoughnessMap.channel), iridescenceMapUv: Y && p(x.iridescenceMap.channel), iridescenceThicknessMapUv: $ && p(x.iridescenceThicknessMap.channel), sheenColorMapUv: dt && p(x.sheenColorMap.channel), sheenRoughnessMapUv: Lt && p(x.sheenRoughnessMap.channel), specularMapUv: gt && p(x.specularMap.channel), specularColorMapUv: ft && p(x.specularColorMap.channel), specularIntensityMapUv: Ft && p(x.specularIntensityMap.channel), transmissionMapUv: zt && p(x.transmissionMap.channel), thicknessMapUv: Zt && p(x.thicknessMap.channel), alphaMapUv: ht && p(x.alphaMap.channel), vertexTangents: !!O.attributes.tangent && (mt || L), vertexNormals: !!O.attributes.normal, vertexColors: x.vertexColors, vertexAlphas: x.vertexColors === true && !!O.attributes.color && O.attributes.color.itemSize === 4, pointsUvs: N.isPoints === true && !!O.attributes.uv && (se || ht), fog: !!X, useFog: x.fog === true, fogExp2: !!X && X.isFogExp2, flatShading: x.wireframe === false && (x.flatShading === true || O.attributes.normal === void 0 && mt === false && (x.isMeshLambertMaterial || x.isMeshPhongMaterial || x.isMeshStandardMaterial || x.isMeshPhysicalMaterial)), sizeAttenuation: x.sizeAttenuation === true, logarithmicDepthBuffer: d, reversedDepthBuffer: Nt, skinning: N.isSkinnedMesh === true, hasPositionAttribute: O.attributes.position !== void 0, morphTargets: O.morphAttributes.position !== void 0, morphNormals: O.morphAttributes.normal !== void 0, morphColors: O.morphAttributes.color !== void 0, morphTargetsCount: bt, morphTextureStride: Qt, numDirLights: A.directional.length, numPointLights: A.point.length, numSpotLights: A.spot.length, numSpotLightMaps: A.spotLightMap.length, numRectAreaLights: A.rectArea.length, numHemiLights: A.hemi.length, numDirLightShadows: A.directionalShadowMap.length, numPointLightShadows: A.pointShadowMap.length, numSpotLightShadows: A.spotShadowMap.length, numSpotLightShadowsWithMaps: A.numSpotLightShadowsWithMaps, numLightProbes: A.numLightProbes, numLightProbeGrids: H.length, numClippingPlanes: r.numPlanes, numClipIntersection: r.numIntersection, dithering: x.dithering, shadowMapEnabled: s36.shadowMap.enabled && I.length > 0, shadowMapType: s36.shadowMap.type, toneMapping: tt, decodeVideoTexture: se && x.map.isVideoTexture === true && ee.getTransfer(x.map.colorSpace) === ae, decodeVideoTextureEmissive: Pt && x.emissiveMap.isVideoTexture === true && ee.getTransfer(x.emissiveMap.colorSpace) === ae, premultipliedAlpha: x.premultipliedAlpha, doubleSided: x.side === Un, flipSided: x.side === Je, useDepthPacking: x.depthPacking >= 0, depthPacking: x.depthPacking || 0, index0AttributeName: x.index0AttributeName, extensionClipCullDistance: Mt && x.extensions.clipCullDistance === true && e.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Mt && x.extensions.multiDraw === true || Ot) && e.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: e.has("KHR_parallel_shader_compile"), customProgramCacheKey: x.customProgramCacheKey() };
    return It.vertexUv1s = l.has(1), It.vertexUv2s = l.has(2), It.vertexUv3s = l.has(3), l.clear(), It;
  }
  function g(x) {
    let A = [];
    if (x.shaderID ? A.push(x.shaderID) : (A.push(x.customVertexShaderID), A.push(x.customFragmentShaderID)), x.defines !== void 0) for (let I in x.defines) A.push(I), A.push(x.defines[I]);
    return x.isRawShaderMaterial === false && (m(A, x), M(A, x), A.push(s36.outputColorSpace)), A.push(x.customProgramCacheKey), A.join();
  }
  function m(x, A) {
    x.push(A.precision), x.push(A.outputColorSpace), x.push(A.envMapMode), x.push(A.envMapCubeUVHeight), x.push(A.mapUv), x.push(A.alphaMapUv), x.push(A.lightMapUv), x.push(A.aoMapUv), x.push(A.bumpMapUv), x.push(A.normalMapUv), x.push(A.displacementMapUv), x.push(A.emissiveMapUv), x.push(A.metalnessMapUv), x.push(A.roughnessMapUv), x.push(A.anisotropyMapUv), x.push(A.clearcoatMapUv), x.push(A.clearcoatNormalMapUv), x.push(A.clearcoatRoughnessMapUv), x.push(A.iridescenceMapUv), x.push(A.iridescenceThicknessMapUv), x.push(A.sheenColorMapUv), x.push(A.sheenRoughnessMapUv), x.push(A.specularMapUv), x.push(A.specularColorMapUv), x.push(A.specularIntensityMapUv), x.push(A.transmissionMapUv), x.push(A.thicknessMapUv), x.push(A.combine), x.push(A.fogExp2), x.push(A.sizeAttenuation), x.push(A.morphTargetsCount), x.push(A.morphAttributeCount), x.push(A.numDirLights), x.push(A.numPointLights), x.push(A.numSpotLights), x.push(A.numSpotLightMaps), x.push(A.numHemiLights), x.push(A.numRectAreaLights), x.push(A.numDirLightShadows), x.push(A.numPointLightShadows), x.push(A.numSpotLightShadows), x.push(A.numSpotLightShadowsWithMaps), x.push(A.numLightProbes), x.push(A.shadowMapType), x.push(A.toneMapping), x.push(A.numClippingPlanes), x.push(A.numClipIntersection), x.push(A.depthPacking);
  }
  function M(x, A) {
    a.disableAll(), A.instancing && a.enable(0), A.instancingColor && a.enable(1), A.instancingMorph && a.enable(2), A.matcap && a.enable(3), A.envMap && a.enable(4), A.normalMapObjectSpace && a.enable(5), A.normalMapTangentSpace && a.enable(6), A.clearcoat && a.enable(7), A.iridescence && a.enable(8), A.alphaTest && a.enable(9), A.vertexColors && a.enable(10), A.vertexAlphas && a.enable(11), A.vertexUv1s && a.enable(12), A.vertexUv2s && a.enable(13), A.vertexUv3s && a.enable(14), A.vertexTangents && a.enable(15), A.anisotropy && a.enable(16), A.alphaHash && a.enable(17), A.batching && a.enable(18), A.dispersion && a.enable(19), A.batchingColor && a.enable(20), A.gradientMap && a.enable(21), A.packedNormalMap && a.enable(22), A.vertexNormals && a.enable(23), x.push(a.mask), a.disableAll(), A.fog && a.enable(0), A.useFog && a.enable(1), A.flatShading && a.enable(2), A.logarithmicDepthBuffer && a.enable(3), A.reversedDepthBuffer && a.enable(4), A.skinning && a.enable(5), A.morphTargets && a.enable(6), A.morphNormals && a.enable(7), A.morphColors && a.enable(8), A.premultipliedAlpha && a.enable(9), A.shadowMapEnabled && a.enable(10), A.doubleSided && a.enable(11), A.flipSided && a.enable(12), A.useDepthPacking && a.enable(13), A.dithering && a.enable(14), A.transmission && a.enable(15), A.sheen && a.enable(16), A.opaque && a.enable(17), A.pointsUvs && a.enable(18), A.decodeVideoTexture && a.enable(19), A.decodeVideoTextureEmissive && a.enable(20), A.alphaToCoverage && a.enable(21), A.numLightProbeGrids > 0 && a.enable(22), A.hasPositionAttribute && a.enable(23), x.push(a.mask);
  }
  function S(x) {
    let A = f[x.type], I;
    if (A) {
      let P = kn[A];
      I = bp.clone(P.uniforms);
    } else I = x.uniforms;
    return I;
  }
  function v(x, A) {
    let I = h.get(A);
    return I !== void 0 ? ++I.usedTimes : (I = new fM(s36, A, x, i), c.push(I), h.set(A, I)), I;
  }
  function E(x) {
    if (--x.usedTimes === 0) {
      let A = c.indexOf(x);
      c[A] = c[c.length - 1], c.pop(), h.delete(x.cacheKey), x.destroy();
    }
  }
  function T(x) {
    o.remove(x);
  }
  function R() {
    o.dispose();
  }
  return { getParameters: _, getProgramCacheKey: g, getUniforms: S, acquireProgram: v, releaseProgram: E, releaseShaderCache: T, programs: c, dispose: R };
}
function _M() {
  let s36 = /* @__PURE__ */ new WeakMap();
  function t(a) {
    return s36.has(a);
  }
  function e(a) {
    let o = s36.get(a);
    return o === void 0 && (o = {}, s36.set(a, o)), o;
  }
  function n(a) {
    s36.delete(a);
  }
  function i(a, o, l) {
    s36.get(a)[o] = l;
  }
  function r() {
    s36 = /* @__PURE__ */ new WeakMap();
  }
  return { has: t, get: e, remove: n, update: i, dispose: r };
}
function xM(s36, t) {
  return s36.groupOrder !== t.groupOrder ? s36.groupOrder - t.groupOrder : s36.renderOrder !== t.renderOrder ? s36.renderOrder - t.renderOrder : s36.material.id !== t.material.id ? s36.material.id - t.material.id : s36.materialVariant !== t.materialVariant ? s36.materialVariant - t.materialVariant : s36.z !== t.z ? s36.z - t.z : s36.id - t.id;
}
function qp(s36, t) {
  return s36.groupOrder !== t.groupOrder ? s36.groupOrder - t.groupOrder : s36.renderOrder !== t.renderOrder ? s36.renderOrder - t.renderOrder : s36.z !== t.z ? t.z - s36.z : s36.id - t.id;
}
function Yp() {
  let s36 = [], t = 0, e = [], n = [], i = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, i.length = 0;
  }
  function a(u) {
    let f = 0;
    return u.isInstancedMesh && (f += 2), u.isSkinnedMesh && (f += 1), f;
  }
  function o(u, f, p, _, g, m) {
    let M = s36[t];
    return M === void 0 ? (M = { id: u.id, object: u, geometry: f, material: p, materialVariant: a(u), groupOrder: _, renderOrder: u.renderOrder, z: g, group: m }, s36[t] = M) : (M.id = u.id, M.object = u, M.geometry = f, M.material = p, M.materialVariant = a(u), M.groupOrder = _, M.renderOrder = u.renderOrder, M.z = g, M.group = m), t++, M;
  }
  function l(u, f, p, _, g, m) {
    let M = o(u, f, p, _, g, m);
    p.transmission > 0 ? n.push(M) : p.transparent === true ? i.push(M) : e.push(M);
  }
  function c(u, f, p, _, g, m) {
    let M = o(u, f, p, _, g, m);
    p.transmission > 0 ? n.unshift(M) : p.transparent === true ? i.unshift(M) : e.unshift(M);
  }
  function h(u, f, p) {
    e.length > 1 && e.sort(u || xM), n.length > 1 && n.sort(f || qp), i.length > 1 && i.sort(f || qp), p && (e.reverse(), n.reverse(), i.reverse());
  }
  function d() {
    for (let u = t, f = s36.length; u < f; u++) {
      let p = s36[u];
      if (p.id === null) break;
      p.id = null, p.object = null, p.geometry = null, p.material = null, p.group = null;
    }
  }
  return { opaque: e, transmissive: n, transparent: i, init: r, push: l, unshift: c, finish: d, sort: h };
}
function vM() {
  let s36 = /* @__PURE__ */ new WeakMap();
  function t(n, i) {
    let r = s36.get(n), a;
    return r === void 0 ? (a = new Yp(), s36.set(n, [a])) : i >= r.length ? (a = new Yp(), r.push(a)) : a = r[i], a;
  }
  function e() {
    s36 = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: e };
}
function yM() {
  let s36 = {};
  return { get: function(t) {
    if (s36[t.id] !== void 0) return s36[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { direction: new C(), color: new St() };
        break;
      case "SpotLight":
        e = { position: new C(), direction: new C(), color: new St(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        e = { position: new C(), color: new St(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        e = { direction: new C(), skyColor: new St(), groundColor: new St() };
        break;
      case "RectAreaLight":
        e = { color: new St(), position: new C(), halfWidth: new C(), halfHeight: new C() };
        break;
    }
    return s36[t.id] = e, e;
  } };
}
function MM() {
  let s36 = {};
  return { get: function(t) {
    if (s36[t.id] !== void 0) return s36[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Q() };
        break;
      case "SpotLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Q() };
        break;
      case "PointLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Q(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return s36[t.id] = e, e;
  } };
}
var SM = 0;
function bM(s36, t) {
  return (t.castShadow ? 2 : 0) - (s36.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (s36.map ? 1 : 0);
}
function TM(s36) {
  let t = new yM(), e = MM(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let c = 0; c < 9; c++) n.probe.push(new C());
  let i = new C(), r = new Ht(), a = new Ht();
  function o(c) {
    let h = 0, d = 0, u = 0;
    for (let A = 0; A < 9; A++) n.probe[A].set(0, 0, 0);
    let f = 0, p = 0, _ = 0, g = 0, m = 0, M = 0, S = 0, v = 0, E = 0, T = 0, R = 0;
    c.sort(bM);
    for (let A = 0, I = c.length; A < I; A++) {
      let P = c[A], N = P.color, H = P.intensity, X = P.distance, O = null;
      if (P.shadow && P.shadow.map && (P.shadow.map.texture.format === bi ? O = P.shadow.map.texture : O = P.shadow.map.depthTexture || P.shadow.map.texture), P.isAmbientLight) h += N.r * H, d += N.g * H, u += N.b * H;
      else if (P.isLightProbe) {
        for (let W = 0; W < 9; W++) n.probe[W].addScaledVector(P.sh.coefficients[W], H);
        R++;
      } else if (P.isDirectionalLight) {
        let W = t.get(P);
        if (W.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
          let G = P.shadow, K = e.get(P);
          K.shadowIntensity = G.intensity, K.shadowBias = G.bias, K.shadowNormalBias = G.normalBias, K.shadowRadius = G.radius, K.shadowMapSize = G.mapSize, n.directionalShadow[f] = K, n.directionalShadowMap[f] = O, n.directionalShadowMatrix[f] = P.shadow.matrix, M++;
        }
        n.directional[f] = W, f++;
      } else if (P.isSpotLight) {
        let W = t.get(P);
        W.position.setFromMatrixPosition(P.matrixWorld), W.color.copy(N).multiplyScalar(H), W.distance = X, W.coneCos = Math.cos(P.angle), W.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)), W.decay = P.decay, n.spot[_] = W;
        let G = P.shadow;
        if (P.map && (n.spotLightMap[E] = P.map, E++, G.updateMatrices(P), P.castShadow && T++), n.spotLightMatrix[_] = G.matrix, P.castShadow) {
          let K = e.get(P);
          K.shadowIntensity = G.intensity, K.shadowBias = G.bias, K.shadowNormalBias = G.normalBias, K.shadowRadius = G.radius, K.shadowMapSize = G.mapSize, n.spotShadow[_] = K, n.spotShadowMap[_] = O, v++;
        }
        _++;
      } else if (P.isRectAreaLight) {
        let W = t.get(P);
        W.color.copy(N).multiplyScalar(H), W.halfWidth.set(P.width * 0.5, 0, 0), W.halfHeight.set(0, P.height * 0.5, 0), n.rectArea[g] = W, g++;
      } else if (P.isPointLight) {
        let W = t.get(P);
        if (W.color.copy(P.color).multiplyScalar(P.intensity), W.distance = P.distance, W.decay = P.decay, P.castShadow) {
          let G = P.shadow, K = e.get(P);
          K.shadowIntensity = G.intensity, K.shadowBias = G.bias, K.shadowNormalBias = G.normalBias, K.shadowRadius = G.radius, K.shadowMapSize = G.mapSize, K.shadowCameraNear = G.camera.near, K.shadowCameraFar = G.camera.far, n.pointShadow[p] = K, n.pointShadowMap[p] = O, n.pointShadowMatrix[p] = P.shadow.matrix, S++;
        }
        n.point[p] = W, p++;
      } else if (P.isHemisphereLight) {
        let W = t.get(P);
        W.skyColor.copy(P.color).multiplyScalar(H), W.groundColor.copy(P.groundColor).multiplyScalar(H), n.hemi[m] = W, m++;
      }
    }
    g > 0 && (s36.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = _t.LTC_FLOAT_1, n.rectAreaLTC2 = _t.LTC_FLOAT_2) : (n.rectAreaLTC1 = _t.LTC_HALF_1, n.rectAreaLTC2 = _t.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = d, n.ambient[2] = u;
    let x = n.hash;
    (x.directionalLength !== f || x.pointLength !== p || x.spotLength !== _ || x.rectAreaLength !== g || x.hemiLength !== m || x.numDirectionalShadows !== M || x.numPointShadows !== S || x.numSpotShadows !== v || x.numSpotMaps !== E || x.numLightProbes !== R) && (n.directional.length = f, n.spot.length = _, n.rectArea.length = g, n.point.length = p, n.hemi.length = m, n.directionalShadow.length = M, n.directionalShadowMap.length = M, n.pointShadow.length = S, n.pointShadowMap.length = S, n.spotShadow.length = v, n.spotShadowMap.length = v, n.directionalShadowMatrix.length = M, n.pointShadowMatrix.length = S, n.spotLightMatrix.length = v + E - T, n.spotLightMap.length = E, n.numSpotLightShadowsWithMaps = T, n.numLightProbes = R, x.directionalLength = f, x.pointLength = p, x.spotLength = _, x.rectAreaLength = g, x.hemiLength = m, x.numDirectionalShadows = M, x.numPointShadows = S, x.numSpotShadows = v, x.numSpotMaps = E, x.numLightProbes = R, n.version = SM++);
  }
  function l(c, h) {
    let d = 0, u = 0, f = 0, p = 0, _ = 0, g = h.matrixWorldInverse;
    for (let m = 0, M = c.length; m < M; m++) {
      let S = c[m];
      if (S.isDirectionalLight) {
        let v = n.directional[d];
        v.direction.setFromMatrixPosition(S.matrixWorld), i.setFromMatrixPosition(S.target.matrixWorld), v.direction.sub(i), v.direction.transformDirection(g), d++;
      } else if (S.isSpotLight) {
        let v = n.spot[f];
        v.position.setFromMatrixPosition(S.matrixWorld), v.position.applyMatrix4(g), v.direction.setFromMatrixPosition(S.matrixWorld), i.setFromMatrixPosition(S.target.matrixWorld), v.direction.sub(i), v.direction.transformDirection(g), f++;
      } else if (S.isRectAreaLight) {
        let v = n.rectArea[p];
        v.position.setFromMatrixPosition(S.matrixWorld), v.position.applyMatrix4(g), a.identity(), r.copy(S.matrixWorld), r.premultiply(g), a.extractRotation(r), v.halfWidth.set(S.width * 0.5, 0, 0), v.halfHeight.set(0, S.height * 0.5, 0), v.halfWidth.applyMatrix4(a), v.halfHeight.applyMatrix4(a), p++;
      } else if (S.isPointLight) {
        let v = n.point[u];
        v.position.setFromMatrixPosition(S.matrixWorld), v.position.applyMatrix4(g), u++;
      } else if (S.isHemisphereLight) {
        let v = n.hemi[_];
        v.direction.setFromMatrixPosition(S.matrixWorld), v.direction.transformDirection(g), _++;
      }
    }
  }
  return { setup: o, setupView: l, state: n };
}
function Zp(s36) {
  let t = new TM(s36), e = [], n = [], i = [];
  function r(u) {
    d.camera = u, e.length = 0, n.length = 0, i.length = 0;
  }
  function a(u) {
    e.push(u);
  }
  function o(u) {
    n.push(u);
  }
  function l(u) {
    i.push(u);
  }
  function c() {
    t.setup(e);
  }
  function h(u) {
    t.setupView(e, u);
  }
  let d = { lightsArray: e, shadowsArray: n, lightProbeGridArray: i, camera: null, lights: t, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: r, state: d, setupLights: c, setupLightsView: h, pushLight: a, pushShadow: o, pushLightProbeGrid: l };
}
function AM(s36) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(i, r = 0) {
    let a = t.get(i), o;
    return a === void 0 ? (o = new Zp(s36), t.set(i, [o])) : r >= a.length ? (o = new Zp(s36), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: n };
}
var EM = `void main() {
	gl_Position = vec4( position, 1.0 );
}`;
var wM = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`;
var CM = [new C(1, 0, 0), new C(-1, 0, 0), new C(0, 1, 0), new C(0, -1, 0), new C(0, 0, 1), new C(0, 0, -1)];
var RM = [new C(0, -1, 0), new C(0, -1, 0), new C(0, 0, 1), new C(0, 0, -1), new C(0, -1, 0), new C(0, -1, 0)];
var Jp = new Ht();
var ha = new C();
var td = new C();
function IM(s36, t, e) {
  let n = new Kn(), i = new Q(), r = new Q(), a = new ce(), o = new kr(), l = new Gr(), c = {}, h = e.maxTextureSize, d = { [$n]: Je, [Je]: $n, [Un]: Un }, u = new en({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Q() }, radius: { value: 4 } }, vertexShader: EM, fragmentShader: wM }), f = u.clone();
  f.defines.HORIZONTAL_PASS = 1;
  let p = new Yt();
  p.setAttribute("position", new oe(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let _ = new Se(p, u), g = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = Kr;
  let m = this.type;
  this.render = function(T, R, x) {
    if (g.enabled === false || g.autoUpdate === false && g.needsUpdate === false || T.length === 0) return;
    this.type === Df && (ot("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."), this.type = Kr);
    let A = s36.getRenderTarget(), I = s36.getActiveCubeFace(), P = s36.getActiveMipmapLevel(), N = s36.state;
    N.setBlending(Fn), N.buffers.depth.getReversed() === true ? N.buffers.color.setClear(0, 0, 0, 0) : N.buffers.color.setClear(1, 1, 1, 1), N.buffers.depth.setTest(true), N.setScissorTest(false);
    let H = m !== this.type;
    H && R.traverse(function(X) {
      X.material && (Array.isArray(X.material) ? X.material.forEach((O) => O.needsUpdate = true) : X.material.needsUpdate = true);
    });
    for (let X = 0, O = T.length; X < O; X++) {
      let W = T[X], G = W.shadow;
      if (G === void 0) {
        ot("WebGLShadowMap:", W, "has no shadow.");
        continue;
      }
      if (G.autoUpdate === false && G.needsUpdate === false) continue;
      i.copy(G.mapSize);
      let K = G.getFrameExtents();
      i.multiply(K), r.copy(G.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / K.x), i.x = r.x * K.x, G.mapSize.x = r.x), i.y > h && (r.y = Math.floor(h / K.y), i.y = r.y * K.y, G.mapSize.y = r.y));
      let it = s36.state.buffers.depth.getReversed();
      if (G.camera._reversedDepth = it, G.map === null || H === true) {
        if (G.map !== null && (G.map.depthTexture !== null && (G.map.depthTexture.dispose(), G.map.depthTexture = null), G.map.dispose()), this.type === ks) {
          if (W.isPointLight) {
            ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          G.map = new Ze(i.x, i.y, { format: bi, type: zn, minFilter: _e, magFilter: _e, generateMipmaps: false }), G.map.texture.name = W.name + ".shadowMap", G.map.depthTexture = new Qn(i.x, i.y, qe), G.map.depthTexture.name = W.name + ".shadowMapDepth", G.map.depthTexture.format = Pn, G.map.depthTexture.compareFunction = null, G.map.depthTexture.minFilter = Ee, G.map.depthTexture.magFilter = Ee;
        } else W.isPointLight ? (G.map = new _c(i.x), G.map.depthTexture = new Po(i.x, mn)) : (G.map = new Ze(i.x, i.y), G.map.depthTexture = new Qn(i.x, i.y, mn)), G.map.depthTexture.name = W.name + ".shadowMap", G.map.depthTexture.format = Pn, this.type === Kr ? (G.map.depthTexture.compareFunction = it ? dc : uc, G.map.depthTexture.minFilter = _e, G.map.depthTexture.magFilter = _e) : (G.map.depthTexture.compareFunction = null, G.map.depthTexture.minFilter = Ee, G.map.depthTexture.magFilter = Ee);
        G.camera.updateProjectionMatrix();
      }
      let ut = G.map.isWebGLCubeRenderTarget ? 6 : 1;
      for (let lt = 0; lt < ut; lt++) {
        if (G.map.isWebGLCubeRenderTarget) s36.setRenderTarget(G.map, lt), s36.clear();
        else {
          lt === 0 && (s36.setRenderTarget(G.map), s36.clear());
          let bt = G.getViewport(lt);
          a.set(r.x * bt.x, r.y * bt.y, r.x * bt.z, r.y * bt.w), N.viewport(a);
        }
        if (W.isPointLight) {
          let bt = G.camera, Qt = G.matrix, de = W.distance || bt.far;
          de !== bt.far && (bt.far = de, bt.updateProjectionMatrix()), ha.setFromMatrixPosition(W.matrixWorld), bt.position.copy(ha), td.copy(bt.position), td.add(CM[lt]), bt.up.copy(RM[lt]), bt.lookAt(td), bt.updateMatrixWorld(), Qt.makeTranslation(-ha.x, -ha.y, -ha.z), Jp.multiplyMatrices(bt.projectionMatrix, bt.matrixWorldInverse), G._frustum.setFromProjectionMatrix(Jp, bt.coordinateSystem, bt.reversedDepth);
        } else G.updateMatrices(W);
        n = G.getFrustum(), v(R, x, G.camera, W, this.type);
      }
      G.isPointLightShadow !== true && this.type === ks && M(G, x), G.needsUpdate = false;
    }
    m = this.type, g.needsUpdate = false, s36.setRenderTarget(A, I, P);
  };
  function M(T, R) {
    let x = t.update(_);
    u.defines.VSM_SAMPLES !== T.blurSamples && (u.defines.VSM_SAMPLES = T.blurSamples, f.defines.VSM_SAMPLES = T.blurSamples, u.needsUpdate = true, f.needsUpdate = true), T.mapPass === null && (T.mapPass = new Ze(i.x, i.y, { format: bi, type: zn })), u.uniforms.shadow_pass.value = T.map.depthTexture, u.uniforms.resolution.value = T.mapSize, u.uniforms.radius.value = T.radius, s36.setRenderTarget(T.mapPass), s36.clear(), s36.renderBufferDirect(R, null, x, u, _, null), f.uniforms.shadow_pass.value = T.mapPass.texture, f.uniforms.resolution.value = T.mapSize, f.uniforms.radius.value = T.radius, s36.setRenderTarget(T.map), s36.clear(), s36.renderBufferDirect(R, null, x, f, _, null);
  }
  function S(T, R, x, A) {
    let I = null, P = x.isPointLight === true ? T.customDistanceMaterial : T.customDepthMaterial;
    if (P !== void 0) I = P;
    else if (I = x.isPointLight === true ? l : o, s36.localClippingEnabled && R.clipShadows === true && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0 || R.alphaToCoverage === true) {
      let N = I.uuid, H = R.uuid, X = c[N];
      X === void 0 && (X = {}, c[N] = X);
      let O = X[H];
      O === void 0 && (O = I.clone(), X[H] = O, R.addEventListener("dispose", E)), I = O;
    }
    if (I.visible = R.visible, I.wireframe = R.wireframe, A === ks ? I.side = R.shadowSide !== null ? R.shadowSide : R.side : I.side = R.shadowSide !== null ? R.shadowSide : d[R.side], I.alphaMap = R.alphaMap, I.alphaTest = R.alphaToCoverage === true ? 0.5 : R.alphaTest, I.map = R.map, I.clipShadows = R.clipShadows, I.clippingPlanes = R.clippingPlanes, I.clipIntersection = R.clipIntersection, I.displacementMap = R.displacementMap, I.displacementScale = R.displacementScale, I.displacementBias = R.displacementBias, I.wireframeLinewidth = R.wireframeLinewidth, I.linewidth = R.linewidth, x.isPointLight === true && I.isMeshDistanceMaterial === true) {
      let N = s36.properties.get(I);
      N.light = x;
    }
    return I;
  }
  function v(T, R, x, A, I) {
    if (T.visible === false) return;
    if (T.layers.test(R.layers) && (T.isMesh || T.isLine || T.isPoints) && (T.castShadow || T.receiveShadow && I === ks) && (!T.frustumCulled || n.intersectsObject(T))) {
      T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse, T.matrixWorld);
      let H = t.update(T), X = T.material;
      if (Array.isArray(X)) {
        let O = H.groups;
        for (let W = 0, G = O.length; W < G; W++) {
          let K = O[W], it = X[K.materialIndex];
          if (it && it.visible) {
            let ut = S(T, it, A, I);
            T.onBeforeShadow(s36, T, R, x, H, ut, K), s36.renderBufferDirect(x, null, H, ut, T, K), T.onAfterShadow(s36, T, R, x, H, ut, K);
          }
        }
      } else if (X.visible) {
        let O = S(T, X, A, I);
        T.onBeforeShadow(s36, T, R, x, H, O, null), s36.renderBufferDirect(x, null, H, O, T, null), T.onAfterShadow(s36, T, R, x, H, O, null);
      }
    }
    let N = T.children;
    for (let H = 0, X = N.length; H < X; H++) v(N[H], R, x, A, I);
  }
  function E(T) {
    T.target.removeEventListener("dispose", E);
    for (let x in c) {
      let A = c[x], I = T.target.uuid;
      I in A && (A[I].dispose(), delete A[I]);
    }
  }
}
function PM(s36, t) {
  function e() {
    let D = false, ht = new ce(), Z = null, pt = new ce(0, 0, 0, 0);
    return { setMask: function(Mt) {
      Z !== Mt && !D && (s36.colorMask(Mt, Mt, Mt, Mt), Z = Mt);
    }, setLocked: function(Mt) {
      D = Mt;
    }, setClear: function(Mt, tt, It, wt, ve) {
      ve === true && (Mt *= wt, tt *= wt, It *= wt), ht.set(Mt, tt, It, wt), pt.equals(ht) === false && (s36.clearColor(Mt, tt, It, wt), pt.copy(ht));
    }, reset: function() {
      D = false, Z = null, pt.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let D = false, ht = false, Z = null, pt = null, Mt = null;
    return { setReversed: function(tt) {
      if (ht !== tt) {
        let It = t.get("EXT_clip_control");
        tt ? It.clipControlEXT(It.LOWER_LEFT_EXT, It.ZERO_TO_ONE_EXT) : It.clipControlEXT(It.LOWER_LEFT_EXT, It.NEGATIVE_ONE_TO_ONE_EXT), ht = tt;
        let wt = Mt;
        Mt = null, this.setClear(wt);
      }
    }, getReversed: function() {
      return ht;
    }, setTest: function(tt) {
      tt ? st(s36.DEPTH_TEST) : Nt(s36.DEPTH_TEST);
    }, setMask: function(tt) {
      Z !== tt && !D && (s36.depthMask(tt), Z = tt);
    }, setFunc: function(tt) {
      if (ht && (tt = gp[tt]), pt !== tt) {
        switch (tt) {
          case ao:
            s36.depthFunc(s36.NEVER);
            break;
          case oo:
            s36.depthFunc(s36.ALWAYS);
            break;
          case lo:
            s36.depthFunc(s36.LESS);
            break;
          case Wi:
            s36.depthFunc(s36.LEQUAL);
            break;
          case co:
            s36.depthFunc(s36.EQUAL);
            break;
          case ho:
            s36.depthFunc(s36.GEQUAL);
            break;
          case uo:
            s36.depthFunc(s36.GREATER);
            break;
          case fo:
            s36.depthFunc(s36.NOTEQUAL);
            break;
          default:
            s36.depthFunc(s36.LEQUAL);
        }
        pt = tt;
      }
    }, setLocked: function(tt) {
      D = tt;
    }, setClear: function(tt) {
      Mt !== tt && (Mt = tt, ht && (tt = 1 - tt), s36.clearDepth(tt));
    }, reset: function() {
      D = false, Z = null, pt = null, Mt = null, ht = false;
    } };
  }
  function i() {
    let D = false, ht = null, Z = null, pt = null, Mt = null, tt = null, It = null, wt = null, ve = null;
    return { setTest: function(me) {
      D || (me ? st(s36.STENCIL_TEST) : Nt(s36.STENCIL_TEST));
    }, setMask: function(me) {
      ht !== me && !D && (s36.stencilMask(me), ht = me);
    }, setFunc: function(me, bn, Tn) {
      (Z !== me || pt !== bn || Mt !== Tn) && (s36.stencilFunc(me, bn, Tn), Z = me, pt = bn, Mt = Tn);
    }, setOp: function(me, bn, Tn) {
      (tt !== me || It !== bn || wt !== Tn) && (s36.stencilOp(me, bn, Tn), tt = me, It = bn, wt = Tn);
    }, setLocked: function(me) {
      D = me;
    }, setClear: function(me) {
      ve !== me && (s36.clearStencil(me), ve = me);
    }, reset: function() {
      D = false, ht = null, Z = null, pt = null, Mt = null, tt = null, It = null, wt = null, ve = null;
    } };
  }
  let r = new e(), a = new n(), o = new i(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), h = {}, d = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), p = [], _ = null, g = false, m = null, M = null, S = null, v = null, E = null, T = null, R = null, x = new St(0, 0, 0), A = 0, I = false, P = null, N = null, H = null, X = null, O = null, W = s36.getParameter(s36.MAX_COMBINED_TEXTURE_IMAGE_UNITS), G = false, K = 0, it = s36.getParameter(s36.VERSION);
  it.indexOf("WebGL") !== -1 ? (K = parseFloat(/^WebGL (\d)/.exec(it)[1]), G = K >= 1) : it.indexOf("OpenGL ES") !== -1 && (K = parseFloat(/^OpenGL ES (\d)/.exec(it)[1]), G = K >= 2);
  let ut = null, lt = {}, bt = s36.getParameter(s36.SCISSOR_BOX), Qt = s36.getParameter(s36.VIEWPORT), de = new ce().fromArray(bt), ne = new ce().fromArray(Qt);
  function J(D, ht, Z, pt) {
    let Mt = new Uint8Array(4), tt = s36.createTexture();
    s36.bindTexture(D, tt), s36.texParameteri(D, s36.TEXTURE_MIN_FILTER, s36.NEAREST), s36.texParameteri(D, s36.TEXTURE_MAG_FILTER, s36.NEAREST);
    for (let It = 0; It < Z; It++) D === s36.TEXTURE_3D || D === s36.TEXTURE_2D_ARRAY ? s36.texImage3D(ht, 0, s36.RGBA, 1, 1, pt, 0, s36.RGBA, s36.UNSIGNED_BYTE, Mt) : s36.texImage2D(ht + It, 0, s36.RGBA, 1, 1, 0, s36.RGBA, s36.UNSIGNED_BYTE, Mt);
    return tt;
  }
  let ct = {};
  ct[s36.TEXTURE_2D] = J(s36.TEXTURE_2D, s36.TEXTURE_2D, 1), ct[s36.TEXTURE_CUBE_MAP] = J(s36.TEXTURE_CUBE_MAP, s36.TEXTURE_CUBE_MAP_POSITIVE_X, 6), ct[s36.TEXTURE_2D_ARRAY] = J(s36.TEXTURE_2D_ARRAY, s36.TEXTURE_2D_ARRAY, 1, 1), ct[s36.TEXTURE_3D] = J(s36.TEXTURE_3D, s36.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), st(s36.DEPTH_TEST), a.setFunc(Wi), xt(false), mt(Tu), st(s36.CULL_FACE), nt(Fn);
  function st(D) {
    h[D] !== true && (s36.enable(D), h[D] = true);
  }
  function Nt(D) {
    h[D] !== false && (s36.disable(D), h[D] = false);
  }
  function kt(D, ht) {
    return u[D] !== ht ? (s36.bindFramebuffer(D, ht), u[D] = ht, D === s36.DRAW_FRAMEBUFFER && (u[s36.FRAMEBUFFER] = ht), D === s36.FRAMEBUFFER && (u[s36.DRAW_FRAMEBUFFER] = ht), true) : false;
  }
  function Ot(D, ht) {
    let Z = p, pt = false;
    if (D) {
      Z = f.get(ht), Z === void 0 && (Z = [], f.set(ht, Z));
      let Mt = D.textures;
      if (Z.length !== Mt.length || Z[0] !== s36.COLOR_ATTACHMENT0) {
        for (let tt = 0, It = Mt.length; tt < It; tt++) Z[tt] = s36.COLOR_ATTACHMENT0 + tt;
        Z.length = Mt.length, pt = true;
      }
    } else Z[0] !== s36.BACK && (Z[0] = s36.BACK, pt = true);
    pt && s36.drawBuffers(Z);
  }
  function se(D) {
    return _ !== D ? (s36.useProgram(D), _ = D, true) : false;
  }
  let Wt = { [mi]: s36.FUNC_ADD, [Uf]: s36.FUNC_SUBTRACT, [Ff]: s36.FUNC_REVERSE_SUBTRACT };
  Wt[Of] = s36.MIN, Wt[Bf] = s36.MAX;
  let j = { [zf]: s36.ZERO, [Vf]: s36.ONE, [kf]: s36.SRC_COLOR, [so]: s36.SRC_ALPHA, [Yf]: s36.SRC_ALPHA_SATURATE, [Xf]: s36.DST_COLOR, [Hf]: s36.DST_ALPHA, [Gf]: s36.ONE_MINUS_SRC_COLOR, [ro]: s36.ONE_MINUS_SRC_ALPHA, [qf]: s36.ONE_MINUS_DST_COLOR, [Wf]: s36.ONE_MINUS_DST_ALPHA, [Zf]: s36.CONSTANT_COLOR, [Jf]: s36.ONE_MINUS_CONSTANT_COLOR, [$f]: s36.CONSTANT_ALPHA, [Kf]: s36.ONE_MINUS_CONSTANT_ALPHA };
  function nt(D, ht, Z, pt, Mt, tt, It, wt, ve, me) {
    if (D === Fn) {
      g === true && (Nt(s36.BLEND), g = false);
      return;
    }
    if (g === false && (st(s36.BLEND), g = true), D !== Nf) {
      if (D !== m || me !== I) {
        if ((M !== mi || E !== mi) && (s36.blendEquation(s36.FUNC_ADD), M = mi, E = mi), me) switch (D) {
          case Hi:
            s36.blendFuncSeparate(s36.ONE, s36.ONE_MINUS_SRC_ALPHA, s36.ONE, s36.ONE_MINUS_SRC_ALPHA);
            break;
          case Au:
            s36.blendFunc(s36.ONE, s36.ONE);
            break;
          case Eu:
            s36.blendFuncSeparate(s36.ZERO, s36.ONE_MINUS_SRC_COLOR, s36.ZERO, s36.ONE);
            break;
          case wu:
            s36.blendFuncSeparate(s36.DST_COLOR, s36.ONE_MINUS_SRC_ALPHA, s36.ZERO, s36.ONE);
            break;
          default:
            Rt("WebGLState: Invalid blending: ", D);
            break;
        }
        else switch (D) {
          case Hi:
            s36.blendFuncSeparate(s36.SRC_ALPHA, s36.ONE_MINUS_SRC_ALPHA, s36.ONE, s36.ONE_MINUS_SRC_ALPHA);
            break;
          case Au:
            s36.blendFuncSeparate(s36.SRC_ALPHA, s36.ONE, s36.ONE, s36.ONE);
            break;
          case Eu:
            Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case wu:
            Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            Rt("WebGLState: Invalid blending: ", D);
            break;
        }
        S = null, v = null, T = null, R = null, x.set(0, 0, 0), A = 0, m = D, I = me;
      }
      return;
    }
    Mt = Mt || ht, tt = tt || Z, It = It || pt, (ht !== M || Mt !== E) && (s36.blendEquationSeparate(Wt[ht], Wt[Mt]), M = ht, E = Mt), (Z !== S || pt !== v || tt !== T || It !== R) && (s36.blendFuncSeparate(j[Z], j[pt], j[tt], j[It]), S = Z, v = pt, T = tt, R = It), (wt.equals(x) === false || ve !== A) && (s36.blendColor(wt.r, wt.g, wt.b, ve), x.copy(wt), A = ve), m = D, I = false;
  }
  function et(D, ht) {
    D.side === Un ? Nt(s36.CULL_FACE) : st(s36.CULL_FACE);
    let Z = D.side === Je;
    ht && (Z = !Z), xt(Z), D.blending === Hi && D.transparent === false ? nt(Fn) : nt(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha, D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), a.setFunc(D.depthFunc), a.setTest(D.depthTest), a.setMask(D.depthWrite), r.setMask(D.colorWrite);
    let pt = D.stencilWrite;
    o.setTest(pt), pt && (o.setMask(D.stencilWriteMask), o.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), o.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)), Pt(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === true ? st(s36.SAMPLE_ALPHA_TO_COVERAGE) : Nt(s36.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function xt(D) {
    P !== D && (D ? s36.frontFace(s36.CW) : s36.frontFace(s36.CCW), P = D);
  }
  function mt(D) {
    D !== Pf ? (st(s36.CULL_FACE), D !== N && (D === Tu ? s36.cullFace(s36.BACK) : D === Lf ? s36.cullFace(s36.FRONT) : s36.cullFace(s36.FRONT_AND_BACK))) : Nt(s36.CULL_FACE), N = D;
  }
  function Bt(D) {
    D !== H && (G && s36.lineWidth(D), H = D);
  }
  function Pt(D, ht, Z) {
    D ? (st(s36.POLYGON_OFFSET_FILL), (X !== ht || O !== Z) && (X = ht, O = Z, a.getReversed() && (ht = -ht), s36.polygonOffset(ht, Z))) : Nt(s36.POLYGON_OFFSET_FILL);
  }
  function Gt(D) {
    D ? st(s36.SCISSOR_TEST) : Nt(s36.SCISSOR_TEST);
  }
  function qt(D) {
    D === void 0 && (D = s36.TEXTURE0 + W - 1), ut !== D && (s36.activeTexture(D), ut = D);
  }
  function L(D, ht, Z) {
    Z === void 0 && (ut === null ? Z = s36.TEXTURE0 + W - 1 : Z = ut);
    let pt = lt[Z];
    pt === void 0 && (pt = { type: void 0, texture: void 0 }, lt[Z] = pt), (pt.type !== D || pt.texture !== ht) && (ut !== Z && (s36.activeTexture(Z), ut = Z), s36.bindTexture(D, ht || ct[D]), pt.type = D, pt.texture = ht);
  }
  function he() {
    let D = lt[ut];
    D !== void 0 && D.type !== void 0 && (s36.bindTexture(D.type, null), D.type = void 0, D.texture = void 0);
  }
  function te() {
    try {
      s36.compressedTexImage2D(...arguments);
    } catch (D) {
      Rt("WebGLState:", D);
    }
  }
  function w() {
    try {
      s36.compressedTexImage3D(...arguments);
    } catch (D) {
      Rt("WebGLState:", D);
    }
  }
  function y() {
    try {
      s36.texSubImage2D(...arguments);
    } catch (D) {
      Rt("WebGLState:", D);
    }
  }
  function F() {
    try {
      s36.texSubImage3D(...arguments);
    } catch (D) {
      Rt("WebGLState:", D);
    }
  }
  function V() {
    try {
      s36.compressedTexSubImage2D(...arguments);
    } catch (D) {
      Rt("WebGLState:", D);
    }
  }
  function q() {
    try {
      s36.compressedTexSubImage3D(...arguments);
    } catch (D) {
      Rt("WebGLState:", D);
    }
  }
  function rt() {
    try {
      s36.texStorage2D(...arguments);
    } catch (D) {
      Rt("WebGLState:", D);
    }
  }
  function at() {
    try {
      s36.texStorage3D(...arguments);
    } catch (D) {
      Rt("WebGLState:", D);
    }
  }
  function Y() {
    try {
      s36.texImage2D(...arguments);
    } catch (D) {
      Rt("WebGLState:", D);
    }
  }
  function $() {
    try {
      s36.texImage3D(...arguments);
    } catch (D) {
      Rt("WebGLState:", D);
    }
  }
  function dt(D) {
    return d[D] !== void 0 ? d[D] : s36.getParameter(D);
  }
  function Lt(D, ht) {
    d[D] !== ht && (s36.pixelStorei(D, ht), d[D] = ht);
  }
  function gt(D) {
    de.equals(D) === false && (s36.scissor(D.x, D.y, D.z, D.w), de.copy(D));
  }
  function ft(D) {
    ne.equals(D) === false && (s36.viewport(D.x, D.y, D.z, D.w), ne.copy(D));
  }
  function Ft(D, ht) {
    let Z = c.get(ht);
    Z === void 0 && (Z = /* @__PURE__ */ new WeakMap(), c.set(ht, Z));
    let pt = Z.get(D);
    pt === void 0 && (pt = s36.getUniformBlockIndex(ht, D.name), Z.set(D, pt));
  }
  function zt(D, ht) {
    let pt = c.get(ht).get(D);
    l.get(ht) !== pt && (s36.uniformBlockBinding(ht, pt, D.__bindingPointIndex), l.set(ht, pt));
  }
  function Zt() {
    s36.disable(s36.BLEND), s36.disable(s36.CULL_FACE), s36.disable(s36.DEPTH_TEST), s36.disable(s36.POLYGON_OFFSET_FILL), s36.disable(s36.SCISSOR_TEST), s36.disable(s36.STENCIL_TEST), s36.disable(s36.SAMPLE_ALPHA_TO_COVERAGE), s36.blendEquation(s36.FUNC_ADD), s36.blendFunc(s36.ONE, s36.ZERO), s36.blendFuncSeparate(s36.ONE, s36.ZERO, s36.ONE, s36.ZERO), s36.blendColor(0, 0, 0, 0), s36.colorMask(true, true, true, true), s36.clearColor(0, 0, 0, 0), s36.depthMask(true), s36.depthFunc(s36.LESS), a.setReversed(false), s36.clearDepth(1), s36.stencilMask(4294967295), s36.stencilFunc(s36.ALWAYS, 0, 4294967295), s36.stencilOp(s36.KEEP, s36.KEEP, s36.KEEP), s36.clearStencil(0), s36.cullFace(s36.BACK), s36.frontFace(s36.CCW), s36.polygonOffset(0, 0), s36.activeTexture(s36.TEXTURE0), s36.bindFramebuffer(s36.FRAMEBUFFER, null), s36.bindFramebuffer(s36.DRAW_FRAMEBUFFER, null), s36.bindFramebuffer(s36.READ_FRAMEBUFFER, null), s36.useProgram(null), s36.lineWidth(1), s36.scissor(0, 0, s36.canvas.width, s36.canvas.height), s36.viewport(0, 0, s36.canvas.width, s36.canvas.height), s36.pixelStorei(s36.PACK_ALIGNMENT, 4), s36.pixelStorei(s36.UNPACK_ALIGNMENT, 4), s36.pixelStorei(s36.UNPACK_FLIP_Y_WEBGL, false), s36.pixelStorei(s36.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), s36.pixelStorei(s36.UNPACK_COLORSPACE_CONVERSION_WEBGL, s36.BROWSER_DEFAULT_WEBGL), s36.pixelStorei(s36.PACK_ROW_LENGTH, 0), s36.pixelStorei(s36.PACK_SKIP_PIXELS, 0), s36.pixelStorei(s36.PACK_SKIP_ROWS, 0), s36.pixelStorei(s36.UNPACK_ROW_LENGTH, 0), s36.pixelStorei(s36.UNPACK_IMAGE_HEIGHT, 0), s36.pixelStorei(s36.UNPACK_SKIP_PIXELS, 0), s36.pixelStorei(s36.UNPACK_SKIP_ROWS, 0), s36.pixelStorei(s36.UNPACK_SKIP_IMAGES, 0), h = {}, d = {}, ut = null, lt = {}, u = {}, f = /* @__PURE__ */ new WeakMap(), p = [], _ = null, g = false, m = null, M = null, S = null, v = null, E = null, T = null, R = null, x = new St(0, 0, 0), A = 0, I = false, P = null, N = null, H = null, X = null, O = null, de.set(0, 0, s36.canvas.width, s36.canvas.height), ne.set(0, 0, s36.canvas.width, s36.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return { buffers: { color: r, depth: a, stencil: o }, enable: st, disable: Nt, bindFramebuffer: kt, drawBuffers: Ot, useProgram: se, setBlending: nt, setMaterial: et, setFlipSided: xt, setCullFace: mt, setLineWidth: Bt, setPolygonOffset: Pt, setScissorTest: Gt, activeTexture: qt, bindTexture: L, unbindTexture: he, compressedTexImage2D: te, compressedTexImage3D: w, texImage2D: Y, texImage3D: $, pixelStorei: Lt, getParameter: dt, updateUBOMapping: Ft, uniformBlockBinding: zt, texStorage2D: rt, texStorage3D: at, texSubImage2D: y, texSubImage3D: F, compressedTexSubImage2D: V, compressedTexSubImage3D: q, scissor: gt, viewport: ft, reset: Zt };
}
function LM(s36, t, e, n, i, r, a) {
  let o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), c = new Q(), h = /* @__PURE__ */ new WeakMap(), d = /* @__PURE__ */ new Set(), u, f = /* @__PURE__ */ new WeakMap(), p = false;
  try {
    p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function _(w, y) {
    return p ? new OffscreenCanvas(w, y) : Cs("canvas");
  }
  function g(w, y, F) {
    let V = 1, q = te(w);
    if ((q.width > F || q.height > F) && (V = F / Math.max(q.width, q.height)), V < 1) if (typeof HTMLImageElement < "u" && w instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && w instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && w instanceof ImageBitmap || typeof VideoFrame < "u" && w instanceof VideoFrame) {
      let rt = Math.floor(V * q.width), at = Math.floor(V * q.height);
      u === void 0 && (u = _(rt, at));
      let Y = y ? _(rt, at) : u;
      return Y.width = rt, Y.height = at, Y.getContext("2d").drawImage(w, 0, 0, rt, at), ot("WebGLRenderer: Texture has been resized from (" + q.width + "x" + q.height + ") to (" + rt + "x" + at + ")."), Y;
    } else return "data" in w && ot("WebGLRenderer: Image in DataTexture is too big (" + q.width + "x" + q.height + ")."), w;
    return w;
  }
  function m(w) {
    return w.generateMipmaps;
  }
  function M(w) {
    s36.generateMipmap(w);
  }
  function S(w) {
    return w.isWebGLCubeRenderTarget ? s36.TEXTURE_CUBE_MAP : w.isWebGL3DRenderTarget ? s36.TEXTURE_3D : w.isWebGLArrayRenderTarget || w.isCompressedArrayTexture ? s36.TEXTURE_2D_ARRAY : s36.TEXTURE_2D;
  }
  function v(w, y, F, V, q, rt = false) {
    if (w !== null) {
      if (s36[w] !== void 0) return s36[w];
      ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + w + "'");
    }
    let at;
    V && (at = t.get("EXT_texture_norm16"), at || ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let Y = y;
    if (y === s36.RED && (F === s36.FLOAT && (Y = s36.R32F), F === s36.HALF_FLOAT && (Y = s36.R16F), F === s36.UNSIGNED_BYTE && (Y = s36.R8), F === s36.UNSIGNED_SHORT && at && (Y = at.R16_EXT), F === s36.SHORT && at && (Y = at.R16_SNORM_EXT)), y === s36.RED_INTEGER && (F === s36.UNSIGNED_BYTE && (Y = s36.R8UI), F === s36.UNSIGNED_SHORT && (Y = s36.R16UI), F === s36.UNSIGNED_INT && (Y = s36.R32UI), F === s36.BYTE && (Y = s36.R8I), F === s36.SHORT && (Y = s36.R16I), F === s36.INT && (Y = s36.R32I)), y === s36.RG && (F === s36.FLOAT && (Y = s36.RG32F), F === s36.HALF_FLOAT && (Y = s36.RG16F), F === s36.UNSIGNED_BYTE && (Y = s36.RG8), F === s36.UNSIGNED_SHORT && at && (Y = at.RG16_EXT), F === s36.SHORT && at && (Y = at.RG16_SNORM_EXT)), y === s36.RG_INTEGER && (F === s36.UNSIGNED_BYTE && (Y = s36.RG8UI), F === s36.UNSIGNED_SHORT && (Y = s36.RG16UI), F === s36.UNSIGNED_INT && (Y = s36.RG32UI), F === s36.BYTE && (Y = s36.RG8I), F === s36.SHORT && (Y = s36.RG16I), F === s36.INT && (Y = s36.RG32I)), y === s36.RGB_INTEGER && (F === s36.UNSIGNED_BYTE && (Y = s36.RGB8UI), F === s36.UNSIGNED_SHORT && (Y = s36.RGB16UI), F === s36.UNSIGNED_INT && (Y = s36.RGB32UI), F === s36.BYTE && (Y = s36.RGB8I), F === s36.SHORT && (Y = s36.RGB16I), F === s36.INT && (Y = s36.RGB32I)), y === s36.RGBA_INTEGER && (F === s36.UNSIGNED_BYTE && (Y = s36.RGBA8UI), F === s36.UNSIGNED_SHORT && (Y = s36.RGBA16UI), F === s36.UNSIGNED_INT && (Y = s36.RGBA32UI), F === s36.BYTE && (Y = s36.RGBA8I), F === s36.SHORT && (Y = s36.RGBA16I), F === s36.INT && (Y = s36.RGBA32I)), y === s36.RGB && (F === s36.UNSIGNED_SHORT && at && (Y = at.RGB16_EXT), F === s36.SHORT && at && (Y = at.RGB16_SNORM_EXT), F === s36.UNSIGNED_INT_5_9_9_9_REV && (Y = s36.RGB9_E5), F === s36.UNSIGNED_INT_10F_11F_11F_REV && (Y = s36.R11F_G11F_B10F)), y === s36.RGBA) {
      let $ = rt ? _r : ee.getTransfer(q);
      F === s36.FLOAT && (Y = s36.RGBA32F), F === s36.HALF_FLOAT && (Y = s36.RGBA16F), F === s36.UNSIGNED_BYTE && (Y = $ === ae ? s36.SRGB8_ALPHA8 : s36.RGBA8), F === s36.UNSIGNED_SHORT && at && (Y = at.RGBA16_EXT), F === s36.SHORT && at && (Y = at.RGBA16_SNORM_EXT), F === s36.UNSIGNED_SHORT_4_4_4_4 && (Y = s36.RGBA4), F === s36.UNSIGNED_SHORT_5_5_5_1 && (Y = s36.RGB5_A1);
    }
    return (Y === s36.R16F || Y === s36.R32F || Y === s36.RG16F || Y === s36.RG32F || Y === s36.RGBA16F || Y === s36.RGBA32F) && t.get("EXT_color_buffer_float"), Y;
  }
  function E(w, y) {
    let F;
    return w ? y === null || y === mn || y === Xs ? F = s36.DEPTH24_STENCIL8 : y === qe ? F = s36.DEPTH32F_STENCIL8 : y === Ws && (F = s36.DEPTH24_STENCIL8, ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : y === null || y === mn || y === Xs ? F = s36.DEPTH_COMPONENT24 : y === qe ? F = s36.DEPTH_COMPONENT32F : y === Ws && (F = s36.DEPTH_COMPONENT16), F;
  }
  function T(w, y) {
    return m(w) === true || w.isFramebufferTexture && w.minFilter !== Ee && w.minFilter !== _e ? Math.log2(Math.max(y.width, y.height)) + 1 : w.mipmaps !== void 0 && w.mipmaps.length > 0 ? w.mipmaps.length : w.isCompressedTexture && Array.isArray(w.image) ? y.mipmaps.length : 1;
  }
  function R(w) {
    let y = w.target;
    y.removeEventListener("dispose", R), A(y), y.isVideoTexture && h.delete(y), y.isHTMLTexture && d.delete(y);
  }
  function x(w) {
    let y = w.target;
    y.removeEventListener("dispose", x), P(y);
  }
  function A(w) {
    let y = n.get(w);
    if (y.__webglInit === void 0) return;
    let F = w.source, V = f.get(F);
    if (V) {
      let q = V[y.__cacheKey];
      q.usedTimes--, q.usedTimes === 0 && I(w), Object.keys(V).length === 0 && f.delete(F);
    }
    n.remove(w);
  }
  function I(w) {
    let y = n.get(w);
    s36.deleteTexture(y.__webglTexture);
    let F = w.source, V = f.get(F);
    delete V[y.__cacheKey], a.memory.textures--;
  }
  function P(w) {
    let y = n.get(w);
    if (w.depthTexture && (w.depthTexture.dispose(), n.remove(w.depthTexture)), w.isWebGLCubeRenderTarget) for (let V = 0; V < 6; V++) {
      if (Array.isArray(y.__webglFramebuffer[V])) for (let q = 0; q < y.__webglFramebuffer[V].length; q++) s36.deleteFramebuffer(y.__webglFramebuffer[V][q]);
      else s36.deleteFramebuffer(y.__webglFramebuffer[V]);
      y.__webglDepthbuffer && s36.deleteRenderbuffer(y.__webglDepthbuffer[V]);
    }
    else {
      if (Array.isArray(y.__webglFramebuffer)) for (let V = 0; V < y.__webglFramebuffer.length; V++) s36.deleteFramebuffer(y.__webglFramebuffer[V]);
      else s36.deleteFramebuffer(y.__webglFramebuffer);
      if (y.__webglDepthbuffer && s36.deleteRenderbuffer(y.__webglDepthbuffer), y.__webglMultisampledFramebuffer && s36.deleteFramebuffer(y.__webglMultisampledFramebuffer), y.__webglColorRenderbuffer) for (let V = 0; V < y.__webglColorRenderbuffer.length; V++) y.__webglColorRenderbuffer[V] && s36.deleteRenderbuffer(y.__webglColorRenderbuffer[V]);
      y.__webglDepthRenderbuffer && s36.deleteRenderbuffer(y.__webglDepthRenderbuffer);
    }
    let F = w.textures;
    for (let V = 0, q = F.length; V < q; V++) {
      let rt = n.get(F[V]);
      rt.__webglTexture && (s36.deleteTexture(rt.__webglTexture), a.memory.textures--), n.remove(F[V]);
    }
    n.remove(w);
  }
  let N = 0;
  function H() {
    N = 0;
  }
  function X() {
    return N;
  }
  function O(w) {
    N = w;
  }
  function W() {
    let w = N;
    return w >= i.maxTextures && ot("WebGLTextures: Trying to use " + w + " texture units while this GPU supports only " + i.maxTextures), N += 1, w;
  }
  function G(w) {
    let y = [];
    return y.push(w.wrapS), y.push(w.wrapT), y.push(w.wrapR || 0), y.push(w.magFilter), y.push(w.minFilter), y.push(w.anisotropy), y.push(w.internalFormat), y.push(w.format), y.push(w.type), y.push(w.generateMipmaps), y.push(w.premultiplyAlpha), y.push(w.flipY), y.push(w.unpackAlignment), y.push(w.colorSpace), y.join();
  }
  function K(w, y) {
    let F = n.get(w);
    if (w.isVideoTexture && L(w), w.isRenderTargetTexture === false && w.isExternalTexture !== true && w.version > 0 && F.__version !== w.version) {
      let V = w.image;
      if (V === null) ot("WebGLRenderer: Texture marked for update but no image data found.");
      else if (V.complete === false) ot("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Nt(F, w, y);
        return;
      }
    } else w.isExternalTexture && (F.__webglTexture = w.sourceTexture ? w.sourceTexture : null);
    e.bindTexture(s36.TEXTURE_2D, F.__webglTexture, s36.TEXTURE0 + y);
  }
  function it(w, y) {
    let F = n.get(w);
    if (w.isRenderTargetTexture === false && w.version > 0 && F.__version !== w.version) {
      Nt(F, w, y);
      return;
    } else w.isExternalTexture && (F.__webglTexture = w.sourceTexture ? w.sourceTexture : null);
    e.bindTexture(s36.TEXTURE_2D_ARRAY, F.__webglTexture, s36.TEXTURE0 + y);
  }
  function ut(w, y) {
    let F = n.get(w);
    if (w.isRenderTargetTexture === false && w.version > 0 && F.__version !== w.version) {
      Nt(F, w, y);
      return;
    }
    e.bindTexture(s36.TEXTURE_3D, F.__webglTexture, s36.TEXTURE0 + y);
  }
  function lt(w, y) {
    let F = n.get(w);
    if (w.isCubeDepthTexture !== true && w.version > 0 && F.__version !== w.version) {
      kt(F, w, y);
      return;
    }
    e.bindTexture(s36.TEXTURE_CUBE_MAP, F.__webglTexture, s36.TEXTURE0 + y);
  }
  let bt = { [dr]: s36.REPEAT, [je]: s36.CLAMP_TO_EDGE, [fr]: s36.MIRRORED_REPEAT }, Qt = { [Ee]: s36.NEAREST, [Uu]: s36.NEAREST_MIPMAP_NEAREST, [Hs]: s36.NEAREST_MIPMAP_LINEAR, [_e]: s36.LINEAR, [ea]: s36.LINEAR_MIPMAP_NEAREST, [Bn]: s36.LINEAR_MIPMAP_LINEAR }, de = { [ap]: s36.NEVER, [up]: s36.ALWAYS, [op]: s36.LESS, [uc]: s36.LEQUAL, [lp]: s36.EQUAL, [dc]: s36.GEQUAL, [cp]: s36.GREATER, [hp]: s36.NOTEQUAL };
  function ne(w, y) {
    if (y.type === qe && t.has("OES_texture_float_linear") === false && (y.magFilter === _e || y.magFilter === ea || y.magFilter === Hs || y.magFilter === Bn || y.minFilter === _e || y.minFilter === ea || y.minFilter === Hs || y.minFilter === Bn) && ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), s36.texParameteri(w, s36.TEXTURE_WRAP_S, bt[y.wrapS]), s36.texParameteri(w, s36.TEXTURE_WRAP_T, bt[y.wrapT]), (w === s36.TEXTURE_3D || w === s36.TEXTURE_2D_ARRAY) && s36.texParameteri(w, s36.TEXTURE_WRAP_R, bt[y.wrapR]), s36.texParameteri(w, s36.TEXTURE_MAG_FILTER, Qt[y.magFilter]), s36.texParameteri(w, s36.TEXTURE_MIN_FILTER, Qt[y.minFilter]), y.compareFunction && (s36.texParameteri(w, s36.TEXTURE_COMPARE_MODE, s36.COMPARE_REF_TO_TEXTURE), s36.texParameteri(w, s36.TEXTURE_COMPARE_FUNC, de[y.compareFunction])), t.has("EXT_texture_filter_anisotropic") === true) {
      if (y.magFilter === Ee || y.minFilter !== Hs && y.minFilter !== Bn || y.type === qe && t.has("OES_texture_float_linear") === false) return;
      if (y.anisotropy > 1 || n.get(y).__currentAnisotropy) {
        let F = t.get("EXT_texture_filter_anisotropic");
        s36.texParameterf(w, F.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(y.anisotropy, i.getMaxAnisotropy())), n.get(y).__currentAnisotropy = y.anisotropy;
      }
    }
  }
  function J(w, y) {
    let F = false;
    w.__webglInit === void 0 && (w.__webglInit = true, y.addEventListener("dispose", R));
    let V = y.source, q = f.get(V);
    q === void 0 && (q = {}, f.set(V, q));
    let rt = G(y);
    if (rt !== w.__cacheKey) {
      q[rt] === void 0 && (q[rt] = { texture: s36.createTexture(), usedTimes: 0 }, a.memory.textures++, F = true), q[rt].usedTimes++;
      let at = q[w.__cacheKey];
      at !== void 0 && (q[w.__cacheKey].usedTimes--, at.usedTimes === 0 && I(y)), w.__cacheKey = rt, w.__webglTexture = q[rt].texture;
    }
    return F;
  }
  function ct(w, y, F) {
    return Math.floor(Math.floor(w / F) / y);
  }
  function st(w, y, F, V) {
    let rt = w.updateRanges;
    if (rt.length === 0) e.texSubImage2D(s36.TEXTURE_2D, 0, 0, 0, y.width, y.height, F, V, y.data);
    else {
      rt.sort((Lt, gt) => Lt.start - gt.start);
      let at = 0;
      for (let Lt = 1; Lt < rt.length; Lt++) {
        let gt = rt[at], ft = rt[Lt], Ft = gt.start + gt.count, zt = ct(ft.start, y.width, 4), Zt = ct(gt.start, y.width, 4);
        ft.start <= Ft + 1 && zt === Zt && ct(ft.start + ft.count - 1, y.width, 4) === zt ? gt.count = Math.max(gt.count, ft.start + ft.count - gt.start) : (++at, rt[at] = ft);
      }
      rt.length = at + 1;
      let Y = e.getParameter(s36.UNPACK_ROW_LENGTH), $ = e.getParameter(s36.UNPACK_SKIP_PIXELS), dt = e.getParameter(s36.UNPACK_SKIP_ROWS);
      e.pixelStorei(s36.UNPACK_ROW_LENGTH, y.width);
      for (let Lt = 0, gt = rt.length; Lt < gt; Lt++) {
        let ft = rt[Lt], Ft = Math.floor(ft.start / 4), zt = Math.ceil(ft.count / 4), Zt = Ft % y.width, D = Math.floor(Ft / y.width), ht = zt, Z = 1;
        e.pixelStorei(s36.UNPACK_SKIP_PIXELS, Zt), e.pixelStorei(s36.UNPACK_SKIP_ROWS, D), e.texSubImage2D(s36.TEXTURE_2D, 0, Zt, D, ht, Z, F, V, y.data);
      }
      w.clearUpdateRanges(), e.pixelStorei(s36.UNPACK_ROW_LENGTH, Y), e.pixelStorei(s36.UNPACK_SKIP_PIXELS, $), e.pixelStorei(s36.UNPACK_SKIP_ROWS, dt);
    }
  }
  function Nt(w, y, F) {
    let V = s36.TEXTURE_2D;
    (y.isDataArrayTexture || y.isCompressedArrayTexture) && (V = s36.TEXTURE_2D_ARRAY), y.isData3DTexture && (V = s36.TEXTURE_3D);
    let q = J(w, y), rt = y.source;
    e.bindTexture(V, w.__webglTexture, s36.TEXTURE0 + F);
    let at = n.get(rt);
    if (rt.version !== at.__version || q === true) {
      if (e.activeTexture(s36.TEXTURE0 + F), (typeof ImageBitmap < "u" && y.image instanceof ImageBitmap) === false) {
        let Z = ee.getPrimaries(ee.workingColorSpace), pt = y.colorSpace === ni ? null : ee.getPrimaries(y.colorSpace), Mt = y.colorSpace === ni || Z === pt ? s36.NONE : s36.BROWSER_DEFAULT_WEBGL;
        e.pixelStorei(s36.UNPACK_FLIP_Y_WEBGL, y.flipY), e.pixelStorei(s36.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), e.pixelStorei(s36.UNPACK_COLORSPACE_CONVERSION_WEBGL, Mt);
      }
      e.pixelStorei(s36.UNPACK_ALIGNMENT, y.unpackAlignment);
      let $ = g(y.image, false, i.maxTextureSize);
      $ = he(y, $);
      let dt = r.convert(y.format, y.colorSpace), Lt = r.convert(y.type), gt = v(y.internalFormat, dt, Lt, y.normalized, y.colorSpace, y.isVideoTexture);
      ne(V, y);
      let ft, Ft = y.mipmaps, zt = y.isVideoTexture !== true, Zt = at.__version === void 0 || q === true, D = rt.dataReady, ht = T(y, $);
      if (y.isDepthTexture) gt = E(y.format === Si, y.type), Zt && (zt ? e.texStorage2D(s36.TEXTURE_2D, 1, gt, $.width, $.height) : e.texImage2D(s36.TEXTURE_2D, 0, gt, $.width, $.height, 0, dt, Lt, null));
      else if (y.isDataTexture) if (Ft.length > 0) {
        zt && Zt && e.texStorage2D(s36.TEXTURE_2D, ht, gt, Ft[0].width, Ft[0].height);
        for (let Z = 0, pt = Ft.length; Z < pt; Z++) ft = Ft[Z], zt ? D && e.texSubImage2D(s36.TEXTURE_2D, Z, 0, 0, ft.width, ft.height, dt, Lt, ft.data) : e.texImage2D(s36.TEXTURE_2D, Z, gt, ft.width, ft.height, 0, dt, Lt, ft.data);
        y.generateMipmaps = false;
      } else zt ? (Zt && e.texStorage2D(s36.TEXTURE_2D, ht, gt, $.width, $.height), D && st(y, $, dt, Lt)) : e.texImage2D(s36.TEXTURE_2D, 0, gt, $.width, $.height, 0, dt, Lt, $.data);
      else if (y.isCompressedTexture) if (y.isCompressedArrayTexture) {
        zt && Zt && e.texStorage3D(s36.TEXTURE_2D_ARRAY, ht, gt, Ft[0].width, Ft[0].height, $.depth);
        for (let Z = 0, pt = Ft.length; Z < pt; Z++) if (ft = Ft[Z], y.format !== Ye) if (dt !== null) if (zt) {
          if (D) if (y.layerUpdates.size > 0) {
            let Mt = fc(ft.width, ft.height, y.format, y.type);
            for (let tt of y.layerUpdates) {
              let It = ft.data.subarray(tt * Mt / ft.data.BYTES_PER_ELEMENT, (tt + 1) * Mt / ft.data.BYTES_PER_ELEMENT);
              e.compressedTexSubImage3D(s36.TEXTURE_2D_ARRAY, Z, 0, 0, tt, ft.width, ft.height, 1, dt, It);
            }
            y.clearLayerUpdates();
          } else e.compressedTexSubImage3D(s36.TEXTURE_2D_ARRAY, Z, 0, 0, 0, ft.width, ft.height, $.depth, dt, ft.data);
        } else e.compressedTexImage3D(s36.TEXTURE_2D_ARRAY, Z, gt, ft.width, ft.height, $.depth, 0, ft.data, 0, 0);
        else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else zt ? D && e.texSubImage3D(s36.TEXTURE_2D_ARRAY, Z, 0, 0, 0, ft.width, ft.height, $.depth, dt, Lt, ft.data) : e.texImage3D(s36.TEXTURE_2D_ARRAY, Z, gt, ft.width, ft.height, $.depth, 0, dt, Lt, ft.data);
      } else {
        zt && Zt && e.texStorage2D(s36.TEXTURE_2D, ht, gt, Ft[0].width, Ft[0].height);
        for (let Z = 0, pt = Ft.length; Z < pt; Z++) ft = Ft[Z], y.format !== Ye ? dt !== null ? zt ? D && e.compressedTexSubImage2D(s36.TEXTURE_2D, Z, 0, 0, ft.width, ft.height, dt, ft.data) : e.compressedTexImage2D(s36.TEXTURE_2D, Z, gt, ft.width, ft.height, 0, ft.data) : ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : zt ? D && e.texSubImage2D(s36.TEXTURE_2D, Z, 0, 0, ft.width, ft.height, dt, Lt, ft.data) : e.texImage2D(s36.TEXTURE_2D, Z, gt, ft.width, ft.height, 0, dt, Lt, ft.data);
      }
      else if (y.isDataArrayTexture) if (zt) {
        if (Zt && e.texStorage3D(s36.TEXTURE_2D_ARRAY, ht, gt, $.width, $.height, $.depth), D) if (y.layerUpdates.size > 0) {
          let Z = fc($.width, $.height, y.format, y.type);
          for (let pt of y.layerUpdates) {
            let Mt = $.data.subarray(pt * Z / $.data.BYTES_PER_ELEMENT, (pt + 1) * Z / $.data.BYTES_PER_ELEMENT);
            e.texSubImage3D(s36.TEXTURE_2D_ARRAY, 0, 0, 0, pt, $.width, $.height, 1, dt, Lt, Mt);
          }
          y.clearLayerUpdates();
        } else e.texSubImage3D(s36.TEXTURE_2D_ARRAY, 0, 0, 0, 0, $.width, $.height, $.depth, dt, Lt, $.data);
      } else e.texImage3D(s36.TEXTURE_2D_ARRAY, 0, gt, $.width, $.height, $.depth, 0, dt, Lt, $.data);
      else if (y.isData3DTexture) zt ? (Zt && e.texStorage3D(s36.TEXTURE_3D, ht, gt, $.width, $.height, $.depth), D && e.texSubImage3D(s36.TEXTURE_3D, 0, 0, 0, 0, $.width, $.height, $.depth, dt, Lt, $.data)) : e.texImage3D(s36.TEXTURE_3D, 0, gt, $.width, $.height, $.depth, 0, dt, Lt, $.data);
      else if (y.isFramebufferTexture) {
        if (Zt) if (zt) e.texStorage2D(s36.TEXTURE_2D, ht, gt, $.width, $.height);
        else {
          let Z = $.width, pt = $.height;
          for (let Mt = 0; Mt < ht; Mt++) e.texImage2D(s36.TEXTURE_2D, Mt, gt, Z, pt, 0, dt, Lt, null), Z >>= 1, pt >>= 1;
        }
      } else if (y.isHTMLTexture) {
        if ("texElementImage2D" in s36) {
          let Z = s36.canvas;
          if (Z.hasAttribute("layoutsubtree") || Z.setAttribute("layoutsubtree", "true"), $.parentNode !== Z) {
            Z.appendChild($), d.add(y), Z.onpaint = (pt) => {
              let Mt = pt.changedElements;
              for (let tt of d) Mt.includes(tt.image) && (tt.needsUpdate = true);
            }, Z.requestPaint();
            return;
          }
          if (s36.texElementImage2D.length === 3) s36.texElementImage2D(s36.TEXTURE_2D, s36.RGBA8, $);
          else {
            let Mt = s36.RGBA, tt = s36.RGBA, It = s36.UNSIGNED_BYTE;
            s36.texElementImage2D(s36.TEXTURE_2D, 0, Mt, tt, It, $);
          }
          s36.texParameteri(s36.TEXTURE_2D, s36.TEXTURE_MIN_FILTER, s36.LINEAR), s36.texParameteri(s36.TEXTURE_2D, s36.TEXTURE_WRAP_S, s36.CLAMP_TO_EDGE), s36.texParameteri(s36.TEXTURE_2D, s36.TEXTURE_WRAP_T, s36.CLAMP_TO_EDGE);
        }
      } else if (Ft.length > 0) {
        if (zt && Zt) {
          let Z = te(Ft[0]);
          e.texStorage2D(s36.TEXTURE_2D, ht, gt, Z.width, Z.height);
        }
        for (let Z = 0, pt = Ft.length; Z < pt; Z++) ft = Ft[Z], zt ? D && e.texSubImage2D(s36.TEXTURE_2D, Z, 0, 0, dt, Lt, ft) : e.texImage2D(s36.TEXTURE_2D, Z, gt, dt, Lt, ft);
        y.generateMipmaps = false;
      } else if (zt) {
        if (Zt) {
          let Z = te($);
          e.texStorage2D(s36.TEXTURE_2D, ht, gt, Z.width, Z.height);
        }
        D && e.texSubImage2D(s36.TEXTURE_2D, 0, 0, 0, dt, Lt, $);
      } else e.texImage2D(s36.TEXTURE_2D, 0, gt, dt, Lt, $);
      m(y) && M(V), at.__version = rt.version, y.onUpdate && y.onUpdate(y);
    }
    w.__version = y.version;
  }
  function kt(w, y, F) {
    if (y.image.length !== 6) return;
    let V = J(w, y), q = y.source;
    e.bindTexture(s36.TEXTURE_CUBE_MAP, w.__webglTexture, s36.TEXTURE0 + F);
    let rt = n.get(q);
    if (q.version !== rt.__version || V === true) {
      e.activeTexture(s36.TEXTURE0 + F);
      let at = ee.getPrimaries(ee.workingColorSpace), Y = y.colorSpace === ni ? null : ee.getPrimaries(y.colorSpace), $ = y.colorSpace === ni || at === Y ? s36.NONE : s36.BROWSER_DEFAULT_WEBGL;
      e.pixelStorei(s36.UNPACK_FLIP_Y_WEBGL, y.flipY), e.pixelStorei(s36.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), e.pixelStorei(s36.UNPACK_ALIGNMENT, y.unpackAlignment), e.pixelStorei(s36.UNPACK_COLORSPACE_CONVERSION_WEBGL, $);
      let dt = y.isCompressedTexture || y.image[0].isCompressedTexture, Lt = y.image[0] && y.image[0].isDataTexture, gt = [];
      for (let tt = 0; tt < 6; tt++) !dt && !Lt ? gt[tt] = g(y.image[tt], true, i.maxCubemapSize) : gt[tt] = Lt ? y.image[tt].image : y.image[tt], gt[tt] = he(y, gt[tt]);
      let ft = gt[0], Ft = r.convert(y.format, y.colorSpace), zt = r.convert(y.type), Zt = v(y.internalFormat, Ft, zt, y.normalized, y.colorSpace), D = y.isVideoTexture !== true, ht = rt.__version === void 0 || V === true, Z = q.dataReady, pt = T(y, ft);
      ne(s36.TEXTURE_CUBE_MAP, y);
      let Mt;
      if (dt) {
        D && ht && e.texStorage2D(s36.TEXTURE_CUBE_MAP, pt, Zt, ft.width, ft.height);
        for (let tt = 0; tt < 6; tt++) {
          Mt = gt[tt].mipmaps;
          for (let It = 0; It < Mt.length; It++) {
            let wt = Mt[It];
            y.format !== Ye ? Ft !== null ? D ? Z && e.compressedTexSubImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, It, 0, 0, wt.width, wt.height, Ft, wt.data) : e.compressedTexImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, It, Zt, wt.width, wt.height, 0, wt.data) : ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : D ? Z && e.texSubImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, It, 0, 0, wt.width, wt.height, Ft, zt, wt.data) : e.texImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, It, Zt, wt.width, wt.height, 0, Ft, zt, wt.data);
          }
        }
      } else {
        if (Mt = y.mipmaps, D && ht) {
          Mt.length > 0 && pt++;
          let tt = te(gt[0]);
          e.texStorage2D(s36.TEXTURE_CUBE_MAP, pt, Zt, tt.width, tt.height);
        }
        for (let tt = 0; tt < 6; tt++) if (Lt) {
          D ? Z && e.texSubImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, 0, 0, gt[tt].width, gt[tt].height, Ft, zt, gt[tt].data) : e.texImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, Zt, gt[tt].width, gt[tt].height, 0, Ft, zt, gt[tt].data);
          for (let It = 0; It < Mt.length; It++) {
            let ve = Mt[It].image[tt].image;
            D ? Z && e.texSubImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, It + 1, 0, 0, ve.width, ve.height, Ft, zt, ve.data) : e.texImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, It + 1, Zt, ve.width, ve.height, 0, Ft, zt, ve.data);
          }
        } else {
          D ? Z && e.texSubImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, 0, 0, Ft, zt, gt[tt]) : e.texImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, Zt, Ft, zt, gt[tt]);
          for (let It = 0; It < Mt.length; It++) {
            let wt = Mt[It];
            D ? Z && e.texSubImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, It + 1, 0, 0, Ft, zt, wt.image[tt]) : e.texImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + tt, It + 1, Zt, Ft, zt, wt.image[tt]);
          }
        }
      }
      m(y) && M(s36.TEXTURE_CUBE_MAP), rt.__version = q.version, y.onUpdate && y.onUpdate(y);
    }
    w.__version = y.version;
  }
  function Ot(w, y, F, V, q, rt) {
    let at = r.convert(F.format, F.colorSpace), Y = r.convert(F.type), $ = v(F.internalFormat, at, Y, F.normalized, F.colorSpace), dt = n.get(y), Lt = n.get(F);
    if (Lt.__renderTarget = y, !dt.__hasExternalTextures) {
      let gt = Math.max(1, y.width >> rt), ft = Math.max(1, y.height >> rt);
      q === s36.TEXTURE_3D || q === s36.TEXTURE_2D_ARRAY ? e.texImage3D(q, rt, $, gt, ft, y.depth, 0, at, Y, null) : e.texImage2D(q, rt, $, gt, ft, 0, at, Y, null);
    }
    e.bindFramebuffer(s36.FRAMEBUFFER, w), qt(y) ? o.framebufferTexture2DMultisampleEXT(s36.FRAMEBUFFER, V, q, Lt.__webglTexture, 0, Gt(y)) : (q === s36.TEXTURE_2D || q >= s36.TEXTURE_CUBE_MAP_POSITIVE_X && q <= s36.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s36.framebufferTexture2D(s36.FRAMEBUFFER, V, q, Lt.__webglTexture, rt), e.bindFramebuffer(s36.FRAMEBUFFER, null);
  }
  function se(w, y, F) {
    if (s36.bindRenderbuffer(s36.RENDERBUFFER, w), y.depthBuffer) {
      let V = y.depthTexture, q = V && V.isDepthTexture ? V.type : null, rt = E(y.stencilBuffer, q), at = y.stencilBuffer ? s36.DEPTH_STENCIL_ATTACHMENT : s36.DEPTH_ATTACHMENT;
      qt(y) ? o.renderbufferStorageMultisampleEXT(s36.RENDERBUFFER, Gt(y), rt, y.width, y.height) : F ? s36.renderbufferStorageMultisample(s36.RENDERBUFFER, Gt(y), rt, y.width, y.height) : s36.renderbufferStorage(s36.RENDERBUFFER, rt, y.width, y.height), s36.framebufferRenderbuffer(s36.FRAMEBUFFER, at, s36.RENDERBUFFER, w);
    } else {
      let V = y.textures;
      for (let q = 0; q < V.length; q++) {
        let rt = V[q], at = r.convert(rt.format, rt.colorSpace), Y = r.convert(rt.type), $ = v(rt.internalFormat, at, Y, rt.normalized, rt.colorSpace);
        qt(y) ? o.renderbufferStorageMultisampleEXT(s36.RENDERBUFFER, Gt(y), $, y.width, y.height) : F ? s36.renderbufferStorageMultisample(s36.RENDERBUFFER, Gt(y), $, y.width, y.height) : s36.renderbufferStorage(s36.RENDERBUFFER, $, y.width, y.height);
      }
    }
    s36.bindRenderbuffer(s36.RENDERBUFFER, null);
  }
  function Wt(w, y, F) {
    let V = y.isWebGLCubeRenderTarget === true;
    if (e.bindFramebuffer(s36.FRAMEBUFFER, w), !(y.depthTexture && y.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    let q = n.get(y.depthTexture);
    if (q.__renderTarget = y, (!q.__webglTexture || y.depthTexture.image.width !== y.width || y.depthTexture.image.height !== y.height) && (y.depthTexture.image.width = y.width, y.depthTexture.image.height = y.height, y.depthTexture.needsUpdate = true), V) {
      if (q.__webglInit === void 0 && (q.__webglInit = true, y.depthTexture.addEventListener("dispose", R)), q.__webglTexture === void 0) {
        q.__webglTexture = s36.createTexture(), e.bindTexture(s36.TEXTURE_CUBE_MAP, q.__webglTexture), ne(s36.TEXTURE_CUBE_MAP, y.depthTexture);
        let dt = r.convert(y.depthTexture.format), Lt = r.convert(y.depthTexture.type), gt;
        y.depthTexture.format === Pn ? gt = s36.DEPTH_COMPONENT24 : y.depthTexture.format === Si && (gt = s36.DEPTH24_STENCIL8);
        for (let ft = 0; ft < 6; ft++) s36.texImage2D(s36.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0, gt, y.width, y.height, 0, dt, Lt, null);
      }
    } else K(y.depthTexture, 0);
    let rt = q.__webglTexture, at = Gt(y), Y = V ? s36.TEXTURE_CUBE_MAP_POSITIVE_X + F : s36.TEXTURE_2D, $ = y.depthTexture.format === Si ? s36.DEPTH_STENCIL_ATTACHMENT : s36.DEPTH_ATTACHMENT;
    if (y.depthTexture.format === Pn) qt(y) ? o.framebufferTexture2DMultisampleEXT(s36.FRAMEBUFFER, $, Y, rt, 0, at) : s36.framebufferTexture2D(s36.FRAMEBUFFER, $, Y, rt, 0);
    else if (y.depthTexture.format === Si) qt(y) ? o.framebufferTexture2DMultisampleEXT(s36.FRAMEBUFFER, $, Y, rt, 0, at) : s36.framebufferTexture2D(s36.FRAMEBUFFER, $, Y, rt, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function j(w) {
    let y = n.get(w), F = w.isWebGLCubeRenderTarget === true;
    if (y.__boundDepthTexture !== w.depthTexture) {
      let V = w.depthTexture;
      if (y.__depthDisposeCallback && y.__depthDisposeCallback(), V) {
        let q = () => {
          delete y.__boundDepthTexture, delete y.__depthDisposeCallback, V.removeEventListener("dispose", q);
        };
        V.addEventListener("dispose", q), y.__depthDisposeCallback = q;
      }
      y.__boundDepthTexture = V;
    }
    if (w.depthTexture && !y.__autoAllocateDepthBuffer) if (F) for (let V = 0; V < 6; V++) Wt(y.__webglFramebuffer[V], w, V);
    else {
      let V = w.texture.mipmaps;
      V && V.length > 0 ? Wt(y.__webglFramebuffer[0], w, 0) : Wt(y.__webglFramebuffer, w, 0);
    }
    else if (F) {
      y.__webglDepthbuffer = [];
      for (let V = 0; V < 6; V++) if (e.bindFramebuffer(s36.FRAMEBUFFER, y.__webglFramebuffer[V]), y.__webglDepthbuffer[V] === void 0) y.__webglDepthbuffer[V] = s36.createRenderbuffer(), se(y.__webglDepthbuffer[V], w, false);
      else {
        let q = w.stencilBuffer ? s36.DEPTH_STENCIL_ATTACHMENT : s36.DEPTH_ATTACHMENT, rt = y.__webglDepthbuffer[V];
        s36.bindRenderbuffer(s36.RENDERBUFFER, rt), s36.framebufferRenderbuffer(s36.FRAMEBUFFER, q, s36.RENDERBUFFER, rt);
      }
    } else {
      let V = w.texture.mipmaps;
      if (V && V.length > 0 ? e.bindFramebuffer(s36.FRAMEBUFFER, y.__webglFramebuffer[0]) : e.bindFramebuffer(s36.FRAMEBUFFER, y.__webglFramebuffer), y.__webglDepthbuffer === void 0) y.__webglDepthbuffer = s36.createRenderbuffer(), se(y.__webglDepthbuffer, w, false);
      else {
        let q = w.stencilBuffer ? s36.DEPTH_STENCIL_ATTACHMENT : s36.DEPTH_ATTACHMENT, rt = y.__webglDepthbuffer;
        s36.bindRenderbuffer(s36.RENDERBUFFER, rt), s36.framebufferRenderbuffer(s36.FRAMEBUFFER, q, s36.RENDERBUFFER, rt);
      }
    }
    e.bindFramebuffer(s36.FRAMEBUFFER, null);
  }
  function nt(w, y, F) {
    let V = n.get(w);
    y !== void 0 && Ot(V.__webglFramebuffer, w, w.texture, s36.COLOR_ATTACHMENT0, s36.TEXTURE_2D, 0), F !== void 0 && j(w);
  }
  function et(w) {
    let y = w.texture, F = n.get(w), V = n.get(y);
    w.addEventListener("dispose", x);
    let q = w.textures, rt = w.isWebGLCubeRenderTarget === true, at = q.length > 1;
    if (at || (V.__webglTexture === void 0 && (V.__webglTexture = s36.createTexture()), V.__version = y.version, a.memory.textures++), rt) {
      F.__webglFramebuffer = [];
      for (let Y = 0; Y < 6; Y++) if (y.mipmaps && y.mipmaps.length > 0) {
        F.__webglFramebuffer[Y] = [];
        for (let $ = 0; $ < y.mipmaps.length; $++) F.__webglFramebuffer[Y][$] = s36.createFramebuffer();
      } else F.__webglFramebuffer[Y] = s36.createFramebuffer();
    } else {
      if (y.mipmaps && y.mipmaps.length > 0) {
        F.__webglFramebuffer = [];
        for (let Y = 0; Y < y.mipmaps.length; Y++) F.__webglFramebuffer[Y] = s36.createFramebuffer();
      } else F.__webglFramebuffer = s36.createFramebuffer();
      if (at) for (let Y = 0, $ = q.length; Y < $; Y++) {
        let dt = n.get(q[Y]);
        dt.__webglTexture === void 0 && (dt.__webglTexture = s36.createTexture(), a.memory.textures++);
      }
      if (w.samples > 0 && qt(w) === false) {
        F.__webglMultisampledFramebuffer = s36.createFramebuffer(), F.__webglColorRenderbuffer = [], e.bindFramebuffer(s36.FRAMEBUFFER, F.__webglMultisampledFramebuffer);
        for (let Y = 0; Y < q.length; Y++) {
          let $ = q[Y];
          F.__webglColorRenderbuffer[Y] = s36.createRenderbuffer(), s36.bindRenderbuffer(s36.RENDERBUFFER, F.__webglColorRenderbuffer[Y]);
          let dt = r.convert($.format, $.colorSpace), Lt = r.convert($.type), gt = v($.internalFormat, dt, Lt, $.normalized, $.colorSpace, w.isXRRenderTarget === true), ft = Gt(w);
          s36.renderbufferStorageMultisample(s36.RENDERBUFFER, ft, gt, w.width, w.height), s36.framebufferRenderbuffer(s36.FRAMEBUFFER, s36.COLOR_ATTACHMENT0 + Y, s36.RENDERBUFFER, F.__webglColorRenderbuffer[Y]);
        }
        s36.bindRenderbuffer(s36.RENDERBUFFER, null), w.depthBuffer && (F.__webglDepthRenderbuffer = s36.createRenderbuffer(), se(F.__webglDepthRenderbuffer, w, true)), e.bindFramebuffer(s36.FRAMEBUFFER, null);
      }
    }
    if (rt) {
      e.bindTexture(s36.TEXTURE_CUBE_MAP, V.__webglTexture), ne(s36.TEXTURE_CUBE_MAP, y);
      for (let Y = 0; Y < 6; Y++) if (y.mipmaps && y.mipmaps.length > 0) for (let $ = 0; $ < y.mipmaps.length; $++) Ot(F.__webglFramebuffer[Y][$], w, y, s36.COLOR_ATTACHMENT0, s36.TEXTURE_CUBE_MAP_POSITIVE_X + Y, $);
      else Ot(F.__webglFramebuffer[Y], w, y, s36.COLOR_ATTACHMENT0, s36.TEXTURE_CUBE_MAP_POSITIVE_X + Y, 0);
      m(y) && M(s36.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (at) {
      for (let Y = 0, $ = q.length; Y < $; Y++) {
        let dt = q[Y], Lt = n.get(dt), gt = s36.TEXTURE_2D;
        (w.isWebGL3DRenderTarget || w.isWebGLArrayRenderTarget) && (gt = w.isWebGL3DRenderTarget ? s36.TEXTURE_3D : s36.TEXTURE_2D_ARRAY), e.bindTexture(gt, Lt.__webglTexture), ne(gt, dt), Ot(F.__webglFramebuffer, w, dt, s36.COLOR_ATTACHMENT0 + Y, gt, 0), m(dt) && M(gt);
      }
      e.unbindTexture();
    } else {
      let Y = s36.TEXTURE_2D;
      if ((w.isWebGL3DRenderTarget || w.isWebGLArrayRenderTarget) && (Y = w.isWebGL3DRenderTarget ? s36.TEXTURE_3D : s36.TEXTURE_2D_ARRAY), e.bindTexture(Y, V.__webglTexture), ne(Y, y), y.mipmaps && y.mipmaps.length > 0) for (let $ = 0; $ < y.mipmaps.length; $++) Ot(F.__webglFramebuffer[$], w, y, s36.COLOR_ATTACHMENT0, Y, $);
      else Ot(F.__webglFramebuffer, w, y, s36.COLOR_ATTACHMENT0, Y, 0);
      m(y) && M(Y), e.unbindTexture();
    }
    w.depthBuffer && j(w);
  }
  function xt(w) {
    let y = w.textures;
    for (let F = 0, V = y.length; F < V; F++) {
      let q = y[F];
      if (m(q)) {
        let rt = S(w), at = n.get(q).__webglTexture;
        e.bindTexture(rt, at), M(rt), e.unbindTexture();
      }
    }
  }
  let mt = [], Bt = [];
  function Pt(w) {
    if (w.samples > 0) {
      if (qt(w) === false) {
        let y = w.textures, F = w.width, V = w.height, q = s36.COLOR_BUFFER_BIT, rt = w.stencilBuffer ? s36.DEPTH_STENCIL_ATTACHMENT : s36.DEPTH_ATTACHMENT, at = n.get(w), Y = y.length > 1;
        if (Y) for (let dt = 0; dt < y.length; dt++) e.bindFramebuffer(s36.FRAMEBUFFER, at.__webglMultisampledFramebuffer), s36.framebufferRenderbuffer(s36.FRAMEBUFFER, s36.COLOR_ATTACHMENT0 + dt, s36.RENDERBUFFER, null), e.bindFramebuffer(s36.FRAMEBUFFER, at.__webglFramebuffer), s36.framebufferTexture2D(s36.DRAW_FRAMEBUFFER, s36.COLOR_ATTACHMENT0 + dt, s36.TEXTURE_2D, null, 0);
        e.bindFramebuffer(s36.READ_FRAMEBUFFER, at.__webglMultisampledFramebuffer);
        let $ = w.texture.mipmaps;
        $ && $.length > 0 ? e.bindFramebuffer(s36.DRAW_FRAMEBUFFER, at.__webglFramebuffer[0]) : e.bindFramebuffer(s36.DRAW_FRAMEBUFFER, at.__webglFramebuffer);
        for (let dt = 0; dt < y.length; dt++) {
          if (w.resolveDepthBuffer && (w.depthBuffer && (q |= s36.DEPTH_BUFFER_BIT), w.stencilBuffer && w.resolveStencilBuffer && (q |= s36.STENCIL_BUFFER_BIT)), Y) {
            s36.framebufferRenderbuffer(s36.READ_FRAMEBUFFER, s36.COLOR_ATTACHMENT0, s36.RENDERBUFFER, at.__webglColorRenderbuffer[dt]);
            let Lt = n.get(y[dt]).__webglTexture;
            s36.framebufferTexture2D(s36.DRAW_FRAMEBUFFER, s36.COLOR_ATTACHMENT0, s36.TEXTURE_2D, Lt, 0);
          }
          s36.blitFramebuffer(0, 0, F, V, 0, 0, F, V, q, s36.NEAREST), l === true && (mt.length = 0, Bt.length = 0, mt.push(s36.COLOR_ATTACHMENT0 + dt), w.depthBuffer && w.resolveDepthBuffer === false && (mt.push(rt), Bt.push(rt), s36.invalidateFramebuffer(s36.DRAW_FRAMEBUFFER, Bt)), s36.invalidateFramebuffer(s36.READ_FRAMEBUFFER, mt));
        }
        if (e.bindFramebuffer(s36.READ_FRAMEBUFFER, null), e.bindFramebuffer(s36.DRAW_FRAMEBUFFER, null), Y) for (let dt = 0; dt < y.length; dt++) {
          e.bindFramebuffer(s36.FRAMEBUFFER, at.__webglMultisampledFramebuffer), s36.framebufferRenderbuffer(s36.FRAMEBUFFER, s36.COLOR_ATTACHMENT0 + dt, s36.RENDERBUFFER, at.__webglColorRenderbuffer[dt]);
          let Lt = n.get(y[dt]).__webglTexture;
          e.bindFramebuffer(s36.FRAMEBUFFER, at.__webglFramebuffer), s36.framebufferTexture2D(s36.DRAW_FRAMEBUFFER, s36.COLOR_ATTACHMENT0 + dt, s36.TEXTURE_2D, Lt, 0);
        }
        e.bindFramebuffer(s36.DRAW_FRAMEBUFFER, at.__webglMultisampledFramebuffer);
      } else if (w.depthBuffer && w.resolveDepthBuffer === false && l) {
        let y = w.stencilBuffer ? s36.DEPTH_STENCIL_ATTACHMENT : s36.DEPTH_ATTACHMENT;
        s36.invalidateFramebuffer(s36.DRAW_FRAMEBUFFER, [y]);
      }
    }
  }
  function Gt(w) {
    return Math.min(i.maxSamples, w.samples);
  }
  function qt(w) {
    let y = n.get(w);
    return w.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === true && y.__useRenderToTexture !== false;
  }
  function L(w) {
    let y = a.render.frame;
    h.get(w) !== y && (h.set(w, y), w.update());
  }
  function he(w, y) {
    let F = w.colorSpace, V = w.format, q = w.type;
    return w.isCompressedTexture === true || w.isVideoTexture === true || F !== gr && F !== ni && (ee.getTransfer(F) === ae ? (V !== Ye || q !== sn) && ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : Rt("WebGLTextures: Unsupported texture color space:", F)), y;
  }
  function te(w) {
    return typeof HTMLImageElement < "u" && w instanceof HTMLImageElement ? (c.width = w.naturalWidth || w.width, c.height = w.naturalHeight || w.height) : typeof VideoFrame < "u" && w instanceof VideoFrame ? (c.width = w.displayWidth, c.height = w.displayHeight) : (c.width = w.width, c.height = w.height), c;
  }
  this.allocateTextureUnit = W, this.resetTextureUnits = H, this.getTextureUnits = X, this.setTextureUnits = O, this.setTexture2D = K, this.setTexture2DArray = it, this.setTexture3D = ut, this.setTextureCube = lt, this.rebindTextures = nt, this.setupRenderTarget = et, this.updateRenderTargetMipmap = xt, this.updateMultisampleRenderTarget = Pt, this.setupDepthRenderbuffer = j, this.setupFrameBufferTexture = Ot, this.useMultisampledRTT = qt, this.isReversedDepthBuffer = function() {
    return e.buffers.depth.getReversed();
  };
}
function DM(s36, t) {
  function e(n, i = ni) {
    let r, a = ee.getTransfer(i);
    if (n === sn) return s36.UNSIGNED_BYTE;
    if (n === Rl) return s36.UNSIGNED_SHORT_4_4_4_4;
    if (n === Il) return s36.UNSIGNED_SHORT_5_5_5_1;
    if (n === Bu) return s36.UNSIGNED_INT_5_9_9_9_REV;
    if (n === zu) return s36.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === Fu) return s36.BYTE;
    if (n === Ou) return s36.SHORT;
    if (n === Ws) return s36.UNSIGNED_SHORT;
    if (n === Cl) return s36.INT;
    if (n === mn) return s36.UNSIGNED_INT;
    if (n === qe) return s36.FLOAT;
    if (n === zn) return s36.HALF_FLOAT;
    if (n === Vu) return s36.ALPHA;
    if (n === ku) return s36.RGB;
    if (n === Ye) return s36.RGBA;
    if (n === Pn) return s36.DEPTH_COMPONENT;
    if (n === Si) return s36.DEPTH_STENCIL;
    if (n === Pl) return s36.RED;
    if (n === na) return s36.RED_INTEGER;
    if (n === bi) return s36.RG;
    if (n === Ll) return s36.RG_INTEGER;
    if (n === Dl) return s36.RGBA_INTEGER;
    if (n === ia || n === sa || n === ra || n === aa) if (a === ae) if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (n === ia) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === sa) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === ra) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === aa) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (n === ia) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === sa) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === ra) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === aa) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === Nl || n === Ul || n === Fl || n === Ol) if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (n === Nl) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === Ul) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === Fl) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === Ol) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === Bl || n === zl || n === Vl || n === kl || n === Gl || n === oa || n === Hl) if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (n === Bl || n === zl) return a === ae ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (n === Vl) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      if (n === kl) return r.COMPRESSED_R11_EAC;
      if (n === Gl) return r.COMPRESSED_SIGNED_R11_EAC;
      if (n === oa) return r.COMPRESSED_RG11_EAC;
      if (n === Hl) return r.COMPRESSED_SIGNED_RG11_EAC;
    } else return null;
    if (n === Wl || n === Xl || n === ql || n === Yl || n === Zl || n === Jl || n === $l || n === Kl || n === Ql || n === jl || n === tc || n === ec || n === nc || n === ic) if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
      if (n === Wl) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === Xl) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === ql) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === Yl) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === Zl) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === Jl) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === $l) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === Kl) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === Ql) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === jl) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === tc) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === ec) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === nc) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === ic) return a === ae ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === sc || n === rc || n === ac) if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
      if (n === sc) return a === ae ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === rc) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === ac) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === oc || n === lc || n === la || n === cc) if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
      if (n === oc) return r.COMPRESSED_RED_RGTC1_EXT;
      if (n === lc) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === la) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === cc) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === Xs ? s36.UNSIGNED_INT_24_8 : s36[n] !== void 0 ? s36[n] : null;
  }
  return { convert: e };
}
var NM = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`;
var UM = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
var ld = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e) {
    if (this.texture === null) {
      let n = new Er(t.texture);
      (t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = n;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      let e = t.cameras[0].viewport, n = new en({ vertexShader: NM, fragmentShader: UM, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: e.z }, depthHeight: { value: e.w } } });
      this.mesh = new Se(new Os(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
};
var cd = class extends hn {
  constructor(t, e) {
    super();
    let n = this, i = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, d = null, u = null, f = null, p = null, _ = typeof XRWebGLBinding < "u", g = new ld(), m = {}, M = e.getContextAttributes(), S = null, v = null, E = [], T = [], R = new Q(), x = null, A = new Re();
    A.viewport = new ce();
    let I = new Re();
    I.viewport = new ce();
    let P = [A, I], N = new Ml(), H = null, X = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(J) {
      let ct = E[J];
      return ct === void 0 && (ct = new Ls(), E[J] = ct), ct.getTargetRaySpace();
    }, this.getControllerGrip = function(J) {
      let ct = E[J];
      return ct === void 0 && (ct = new Ls(), E[J] = ct), ct.getGripSpace();
    }, this.getHand = function(J) {
      let ct = E[J];
      return ct === void 0 && (ct = new Ls(), E[J] = ct), ct.getHandSpace();
    };
    function O(J) {
      let ct = T.indexOf(J.inputSource);
      if (ct === -1) return;
      let st = E[ct];
      st !== void 0 && (st.update(J.inputSource, J.frame, c || a), st.dispatchEvent({ type: J.type, data: J.inputSource }));
    }
    function W() {
      i.removeEventListener("select", O), i.removeEventListener("selectstart", O), i.removeEventListener("selectend", O), i.removeEventListener("squeeze", O), i.removeEventListener("squeezestart", O), i.removeEventListener("squeezeend", O), i.removeEventListener("end", W), i.removeEventListener("inputsourceschange", G);
      for (let J = 0; J < E.length; J++) {
        let ct = T[J];
        ct !== null && (T[J] = null, E[J].disconnect(ct));
      }
      H = null, X = null, g.reset();
      for (let J in m) delete m[J];
      t.setRenderTarget(S), f = null, u = null, d = null, i = null, v = null, ne.stop(), n.isPresenting = false, t.setPixelRatio(x), t.setSize(R.width, R.height, false), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(J) {
      r = J, n.isPresenting === true && ot("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(J) {
      o = J, n.isPresenting === true && ot("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(J) {
      c = J;
    }, this.getBaseLayer = function() {
      return u !== null ? u : f;
    }, this.getBinding = function() {
      return d === null && _ && (d = new XRWebGLBinding(i, e)), d;
    }, this.getFrame = function() {
      return p;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(J) {
      if (i = J, i !== null) {
        if (S = t.getRenderTarget(), i.addEventListener("select", O), i.addEventListener("selectstart", O), i.addEventListener("selectend", O), i.addEventListener("squeeze", O), i.addEventListener("squeezestart", O), i.addEventListener("squeezeend", O), i.addEventListener("end", W), i.addEventListener("inputsourceschange", G), M.xrCompatible !== true && await e.makeXRCompatible(), x = t.getPixelRatio(), t.getSize(R), _ && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let st = null, Nt = null, kt = null;
          M.depth && (kt = M.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, st = M.stencil ? Si : Pn, Nt = M.stencil ? Xs : mn);
          let Ot = { colorFormat: e.RGBA8, depthFormat: kt, scaleFactor: r };
          d = this.getBinding(), u = d.createProjectionLayer(Ot), i.updateRenderState({ layers: [u] }), t.setPixelRatio(1), t.setSize(u.textureWidth, u.textureHeight, false), v = new Ze(u.textureWidth, u.textureHeight, { format: Ye, type: sn, depthTexture: new Qn(u.textureWidth, u.textureHeight, Nt, void 0, void 0, void 0, void 0, void 0, void 0, st), stencilBuffer: M.stencil, colorSpace: t.outputColorSpace, samples: M.antialias ? 4 : 0, resolveDepthBuffer: u.ignoreDepthValues === false, resolveStencilBuffer: u.ignoreDepthValues === false });
        } else {
          let st = { antialias: M.antialias, alpha: true, depth: M.depth, stencil: M.stencil, framebufferScaleFactor: r };
          f = new XRWebGLLayer(i, e, st), i.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, false), v = new Ze(f.framebufferWidth, f.framebufferHeight, { format: Ye, type: sn, colorSpace: t.outputColorSpace, stencilBuffer: M.stencil, resolveDepthBuffer: f.ignoreDepthValues === false, resolveStencilBuffer: f.ignoreDepthValues === false });
        }
        v.isXRRenderTarget = true, this.setFoveation(l), c = null, a = await i.requestReferenceSpace(o), ne.setContext(i), ne.start(), n.isPresenting = true, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null) return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return g.getDepthTexture();
    };
    function G(J) {
      for (let ct = 0; ct < J.removed.length; ct++) {
        let st = J.removed[ct], Nt = T.indexOf(st);
        Nt >= 0 && (T[Nt] = null, E[Nt].disconnect(st));
      }
      for (let ct = 0; ct < J.added.length; ct++) {
        let st = J.added[ct], Nt = T.indexOf(st);
        if (Nt === -1) {
          for (let Ot = 0; Ot < E.length; Ot++) if (Ot >= T.length) {
            T.push(st), Nt = Ot;
            break;
          } else if (T[Ot] === null) {
            T[Ot] = st, Nt = Ot;
            break;
          }
          if (Nt === -1) break;
        }
        let kt = E[Nt];
        kt && kt.connect(st);
      }
    }
    let K = new C(), it = new C();
    function ut(J, ct, st) {
      K.setFromMatrixPosition(ct.matrixWorld), it.setFromMatrixPosition(st.matrixWorld);
      let Nt = K.distanceTo(it), kt = ct.projectionMatrix.elements, Ot = st.projectionMatrix.elements, se = kt[14] / (kt[10] - 1), Wt = kt[14] / (kt[10] + 1), j = (kt[9] + 1) / kt[5], nt = (kt[9] - 1) / kt[5], et = (kt[8] - 1) / kt[0], xt = (Ot[8] + 1) / Ot[0], mt = se * et, Bt = se * xt, Pt = Nt / (-et + xt), Gt = Pt * -et;
      if (ct.matrixWorld.decompose(J.position, J.quaternion, J.scale), J.translateX(Gt), J.translateZ(Pt), J.matrixWorld.compose(J.position, J.quaternion, J.scale), J.matrixWorldInverse.copy(J.matrixWorld).invert(), kt[10] === -1) J.projectionMatrix.copy(ct.projectionMatrix), J.projectionMatrixInverse.copy(ct.projectionMatrixInverse);
      else {
        let qt = se + Pt, L = Wt + Pt, he = mt - Gt, te = Bt + (Nt - Gt), w = j * Wt / L * qt, y = nt * Wt / L * qt;
        J.projectionMatrix.makePerspective(he, te, w, y, qt, L), J.projectionMatrixInverse.copy(J.projectionMatrix).invert();
      }
    }
    function lt(J, ct) {
      ct === null ? J.matrixWorld.copy(J.matrix) : J.matrixWorld.multiplyMatrices(ct.matrixWorld, J.matrix), J.matrixWorldInverse.copy(J.matrixWorld).invert();
    }
    this.updateCamera = function(J) {
      if (i === null) return;
      let ct = J.near, st = J.far;
      g.texture !== null && (g.depthNear > 0 && (ct = g.depthNear), g.depthFar > 0 && (st = g.depthFar)), N.near = I.near = A.near = ct, N.far = I.far = A.far = st, (H !== N.near || X !== N.far) && (i.updateRenderState({ depthNear: N.near, depthFar: N.far }), H = N.near, X = N.far), N.layers.mask = J.layers.mask | 6, A.layers.mask = N.layers.mask & -5, I.layers.mask = N.layers.mask & -3;
      let Nt = J.parent, kt = N.cameras;
      lt(N, Nt);
      for (let Ot = 0; Ot < kt.length; Ot++) lt(kt[Ot], Nt);
      kt.length === 2 ? ut(N, A, I) : N.projectionMatrix.copy(A.projectionMatrix), bt(J, N, Nt);
    };
    function bt(J, ct, st) {
      st === null ? J.matrix.copy(ct.matrixWorld) : (J.matrix.copy(st.matrixWorld), J.matrix.invert(), J.matrix.multiply(ct.matrixWorld)), J.matrix.decompose(J.position, J.quaternion, J.scale), J.updateMatrixWorld(true), J.projectionMatrix.copy(ct.projectionMatrix), J.projectionMatrixInverse.copy(ct.projectionMatrixInverse), J.isPerspectiveCamera && (J.fov = qi * 2 * Math.atan(1 / J.projectionMatrix.elements[5]), J.zoom = 1);
    }
    this.getCamera = function() {
      return N;
    }, this.getFoveation = function() {
      if (!(u === null && f === null)) return l;
    }, this.setFoveation = function(J) {
      l = J, u !== null && (u.fixedFoveation = J), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = J);
    }, this.hasDepthSensing = function() {
      return g.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return g.getMesh(N);
    }, this.getCameraTexture = function(J) {
      return m[J];
    };
    let Qt = null;
    function de(J, ct) {
      if (h = ct.getViewerPose(c || a), p = ct, h !== null) {
        let st = h.views;
        f !== null && (t.setRenderTargetFramebuffer(v, f.framebuffer), t.setRenderTarget(v));
        let Nt = false;
        st.length !== N.cameras.length && (N.cameras.length = 0, Nt = true);
        for (let Wt = 0; Wt < st.length; Wt++) {
          let j = st[Wt], nt = null;
          if (f !== null) nt = f.getViewport(j);
          else {
            let xt = d.getViewSubImage(u, j);
            nt = xt.viewport, Wt === 0 && (t.setRenderTargetTextures(v, xt.colorTexture, xt.depthStencilTexture), t.setRenderTarget(v));
          }
          let et = P[Wt];
          et === void 0 && (et = new Re(), et.layers.enable(Wt), et.viewport = new ce(), P[Wt] = et), et.matrix.fromArray(j.transform.matrix), et.matrix.decompose(et.position, et.quaternion, et.scale), et.projectionMatrix.fromArray(j.projectionMatrix), et.projectionMatrixInverse.copy(et.projectionMatrix).invert(), et.viewport.set(nt.x, nt.y, nt.width, nt.height), Wt === 0 && (N.matrix.copy(et.matrix), N.matrix.decompose(N.position, N.quaternion, N.scale)), Nt === true && N.cameras.push(et);
        }
        let kt = i.enabledFeatures;
        if (kt && kt.includes("depth-sensing") && i.depthUsage == "gpu-optimized" && _) {
          d = n.getBinding();
          let Wt = d.getDepthInformation(st[0]);
          Wt && Wt.isValid && Wt.texture && g.init(Wt, i.renderState);
        }
        if (kt && kt.includes("camera-access") && _) {
          t.state.unbindTexture(), d = n.getBinding();
          for (let Wt = 0; Wt < st.length; Wt++) {
            let j = st[Wt].camera;
            if (j) {
              let nt = m[j];
              nt || (nt = new Er(), m[j] = nt);
              let et = d.getCameraImage(j);
              nt.sourceTexture = et;
            }
          }
        }
      }
      for (let st = 0; st < E.length; st++) {
        let Nt = T[st], kt = E[st];
        Nt !== null && kt !== void 0 && kt.update(Nt, ct, c || a);
      }
      Qt && Qt(J, ct), ct.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: ct }), p = null;
    }
    let ne = new Kp();
    ne.setAnimationLoop(de), this.setAnimationLoop = function(J) {
      Qt = J;
    }, this.dispose = function() {
    };
  }
};
var FM = new Ht();
var im = new Xt();
im.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function OM(s36, t) {
  function e(g, m) {
    g.matrixAutoUpdate === true && g.updateMatrix(), m.value.copy(g.matrix);
  }
  function n(g, m) {
    m.color.getRGB(g.fogColor.value, qu(s36)), m.isFog ? (g.fogNear.value = m.near, g.fogFar.value = m.far) : m.isFogExp2 && (g.fogDensity.value = m.density);
  }
  function i(g, m, M, S, v) {
    m.isNodeMaterial ? m.uniformsNeedUpdate = false : m.isMeshBasicMaterial ? r(g, m) : m.isMeshLambertMaterial ? (r(g, m), m.envMap && (g.envMapIntensity.value = m.envMapIntensity)) : m.isMeshToonMaterial ? (r(g, m), d(g, m)) : m.isMeshPhongMaterial ? (r(g, m), h(g, m), m.envMap && (g.envMapIntensity.value = m.envMapIntensity)) : m.isMeshStandardMaterial ? (r(g, m), u(g, m), m.isMeshPhysicalMaterial && f(g, m, v)) : m.isMeshMatcapMaterial ? (r(g, m), p(g, m)) : m.isMeshDepthMaterial ? r(g, m) : m.isMeshDistanceMaterial ? (r(g, m), _(g, m)) : m.isMeshNormalMaterial ? r(g, m) : m.isLineBasicMaterial ? (a(g, m), m.isLineDashedMaterial && o(g, m)) : m.isPointsMaterial ? l(g, m, M, S) : m.isSpriteMaterial ? c(g, m) : m.isShadowMaterial ? (g.color.value.copy(m.color), g.opacity.value = m.opacity) : m.isShaderMaterial && (m.uniformsNeedUpdate = false);
  }
  function r(g, m) {
    g.opacity.value = m.opacity, m.color && g.diffuse.value.copy(m.color), m.emissive && g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity), m.map && (g.map.value = m.map, e(m.map, g.mapTransform)), m.alphaMap && (g.alphaMap.value = m.alphaMap, e(m.alphaMap, g.alphaMapTransform)), m.bumpMap && (g.bumpMap.value = m.bumpMap, e(m.bumpMap, g.bumpMapTransform), g.bumpScale.value = m.bumpScale, m.side === Je && (g.bumpScale.value *= -1)), m.normalMap && (g.normalMap.value = m.normalMap, e(m.normalMap, g.normalMapTransform), g.normalScale.value.copy(m.normalScale), m.side === Je && g.normalScale.value.negate()), m.displacementMap && (g.displacementMap.value = m.displacementMap, e(m.displacementMap, g.displacementMapTransform), g.displacementScale.value = m.displacementScale, g.displacementBias.value = m.displacementBias), m.emissiveMap && (g.emissiveMap.value = m.emissiveMap, e(m.emissiveMap, g.emissiveMapTransform)), m.specularMap && (g.specularMap.value = m.specularMap, e(m.specularMap, g.specularMapTransform)), m.alphaTest > 0 && (g.alphaTest.value = m.alphaTest);
    let M = t.get(m), S = M.envMap, v = M.envMapRotation;
    S && (g.envMap.value = S, g.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(v)).transpose(), S.isCubeTexture && S.isRenderTargetTexture === false && g.envMapRotation.value.premultiply(im), g.reflectivity.value = m.reflectivity, g.ior.value = m.ior, g.refractionRatio.value = m.refractionRatio), m.lightMap && (g.lightMap.value = m.lightMap, g.lightMapIntensity.value = m.lightMapIntensity, e(m.lightMap, g.lightMapTransform)), m.aoMap && (g.aoMap.value = m.aoMap, g.aoMapIntensity.value = m.aoMapIntensity, e(m.aoMap, g.aoMapTransform));
  }
  function a(g, m) {
    g.diffuse.value.copy(m.color), g.opacity.value = m.opacity, m.map && (g.map.value = m.map, e(m.map, g.mapTransform));
  }
  function o(g, m) {
    g.dashSize.value = m.dashSize, g.totalSize.value = m.dashSize + m.gapSize, g.scale.value = m.scale;
  }
  function l(g, m, M, S) {
    g.diffuse.value.copy(m.color), g.opacity.value = m.opacity, g.size.value = m.size * M, g.scale.value = S * 0.5, m.map && (g.map.value = m.map, e(m.map, g.uvTransform)), m.alphaMap && (g.alphaMap.value = m.alphaMap, e(m.alphaMap, g.alphaMapTransform)), m.alphaTest > 0 && (g.alphaTest.value = m.alphaTest);
  }
  function c(g, m) {
    g.diffuse.value.copy(m.color), g.opacity.value = m.opacity, g.rotation.value = m.rotation, m.map && (g.map.value = m.map, e(m.map, g.mapTransform)), m.alphaMap && (g.alphaMap.value = m.alphaMap, e(m.alphaMap, g.alphaMapTransform)), m.alphaTest > 0 && (g.alphaTest.value = m.alphaTest);
  }
  function h(g, m) {
    g.specular.value.copy(m.specular), g.shininess.value = Math.max(m.shininess, 1e-4);
  }
  function d(g, m) {
    m.gradientMap && (g.gradientMap.value = m.gradientMap);
  }
  function u(g, m) {
    g.metalness.value = m.metalness, m.metalnessMap && (g.metalnessMap.value = m.metalnessMap, e(m.metalnessMap, g.metalnessMapTransform)), g.roughness.value = m.roughness, m.roughnessMap && (g.roughnessMap.value = m.roughnessMap, e(m.roughnessMap, g.roughnessMapTransform)), m.envMap && (g.envMapIntensity.value = m.envMapIntensity);
  }
  function f(g, m, M) {
    g.ior.value = m.ior, m.sheen > 0 && (g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen), g.sheenRoughness.value = m.sheenRoughness, m.sheenColorMap && (g.sheenColorMap.value = m.sheenColorMap, e(m.sheenColorMap, g.sheenColorMapTransform)), m.sheenRoughnessMap && (g.sheenRoughnessMap.value = m.sheenRoughnessMap, e(m.sheenRoughnessMap, g.sheenRoughnessMapTransform))), m.clearcoat > 0 && (g.clearcoat.value = m.clearcoat, g.clearcoatRoughness.value = m.clearcoatRoughness, m.clearcoatMap && (g.clearcoatMap.value = m.clearcoatMap, e(m.clearcoatMap, g.clearcoatMapTransform)), m.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap, e(m.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)), m.clearcoatNormalMap && (g.clearcoatNormalMap.value = m.clearcoatNormalMap, e(m.clearcoatNormalMap, g.clearcoatNormalMapTransform), g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale), m.side === Je && g.clearcoatNormalScale.value.negate())), m.dispersion > 0 && (g.dispersion.value = m.dispersion), m.iridescence > 0 && (g.iridescence.value = m.iridescence, g.iridescenceIOR.value = m.iridescenceIOR, g.iridescenceThicknessMinimum.value = m.iridescenceThicknessRange[0], g.iridescenceThicknessMaximum.value = m.iridescenceThicknessRange[1], m.iridescenceMap && (g.iridescenceMap.value = m.iridescenceMap, e(m.iridescenceMap, g.iridescenceMapTransform)), m.iridescenceThicknessMap && (g.iridescenceThicknessMap.value = m.iridescenceThicknessMap, e(m.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))), m.transmission > 0 && (g.transmission.value = m.transmission, g.transmissionSamplerMap.value = M.texture, g.transmissionSamplerSize.value.set(M.width, M.height), m.transmissionMap && (g.transmissionMap.value = m.transmissionMap, e(m.transmissionMap, g.transmissionMapTransform)), g.thickness.value = m.thickness, m.thicknessMap && (g.thicknessMap.value = m.thicknessMap, e(m.thicknessMap, g.thicknessMapTransform)), g.attenuationDistance.value = m.attenuationDistance, g.attenuationColor.value.copy(m.attenuationColor)), m.anisotropy > 0 && (g.anisotropyVector.value.set(m.anisotropy * Math.cos(m.anisotropyRotation), m.anisotropy * Math.sin(m.anisotropyRotation)), m.anisotropyMap && (g.anisotropyMap.value = m.anisotropyMap, e(m.anisotropyMap, g.anisotropyMapTransform))), g.specularIntensity.value = m.specularIntensity, g.specularColor.value.copy(m.specularColor), m.specularColorMap && (g.specularColorMap.value = m.specularColorMap, e(m.specularColorMap, g.specularColorMapTransform)), m.specularIntensityMap && (g.specularIntensityMap.value = m.specularIntensityMap, e(m.specularIntensityMap, g.specularIntensityMapTransform));
  }
  function p(g, m) {
    m.matcap && (g.matcap.value = m.matcap);
  }
  function _(g, m) {
    let M = t.get(m).light;
    g.referencePosition.value.setFromMatrixPosition(M.matrixWorld), g.nearDistance.value = M.shadow.camera.near, g.farDistance.value = M.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: i };
}
function BM(s36, t, e, n) {
  let i = {}, r = {}, a = [], o = s36.getParameter(s36.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(v, E) {
    let T = E.program;
    n.uniformBlockBinding(v, T);
  }
  function c(v, E) {
    let T = i[v.id];
    T === void 0 && (g(v), T = h(v), i[v.id] = T, v.addEventListener("dispose", M));
    let R = E.program;
    n.updateUBOMapping(v, R);
    let x = t.render.frame;
    r[v.id] !== x && (u(v), r[v.id] = x);
  }
  function h(v) {
    let E = d();
    v.__bindingPointIndex = E;
    let T = s36.createBuffer(), R = v.__size, x = v.usage;
    return s36.bindBuffer(s36.UNIFORM_BUFFER, T), s36.bufferData(s36.UNIFORM_BUFFER, R, x), s36.bindBuffer(s36.UNIFORM_BUFFER, null), s36.bindBufferBase(s36.UNIFORM_BUFFER, E, T), T;
  }
  function d() {
    for (let v = 0; v < o; v++) if (a.indexOf(v) === -1) return a.push(v), v;
    return Rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function u(v) {
    let E = i[v.id], T = v.uniforms, R = v.__cache;
    s36.bindBuffer(s36.UNIFORM_BUFFER, E);
    for (let x = 0, A = T.length; x < A; x++) {
      let I = T[x];
      if (Array.isArray(I)) for (let P = 0, N = I.length; P < N; P++) f(I[P], x, P, R);
      else f(I, x, 0, R);
    }
    s36.bindBuffer(s36.UNIFORM_BUFFER, null);
  }
  function f(v, E, T, R) {
    if (_(v, E, T, R) === true) {
      let x = v.__offset, A = v.value;
      if (Array.isArray(A)) {
        let I = 0;
        for (let P = 0; P < A.length; P++) {
          let N = A[P], H = m(N);
          p(N, v.__data, I), typeof N != "number" && typeof N != "boolean" && !N.isMatrix3 && !ArrayBuffer.isView(N) && (I += H.storage / Float32Array.BYTES_PER_ELEMENT);
        }
      } else p(A, v.__data, 0);
      s36.bufferSubData(s36.UNIFORM_BUFFER, x, v.__data);
    }
  }
  function p(v, E, T) {
    typeof v == "number" || typeof v == "boolean" ? E[0] = v : v.isMatrix3 ? (E[0] = v.elements[0], E[1] = v.elements[1], E[2] = v.elements[2], E[3] = 0, E[4] = v.elements[3], E[5] = v.elements[4], E[6] = v.elements[5], E[7] = 0, E[8] = v.elements[6], E[9] = v.elements[7], E[10] = v.elements[8], E[11] = 0) : ArrayBuffer.isView(v) ? E.set(new v.constructor(v.buffer, v.byteOffset, E.length)) : v.toArray(E, T);
  }
  function _(v, E, T, R) {
    let x = v.value, A = E + "_" + T;
    if (R[A] === void 0) return typeof x == "number" || typeof x == "boolean" ? R[A] = x : ArrayBuffer.isView(x) ? R[A] = x.slice() : R[A] = x.clone(), true;
    {
      let I = R[A];
      if (typeof x == "number" || typeof x == "boolean") {
        if (I !== x) return R[A] = x, true;
      } else {
        if (ArrayBuffer.isView(x)) return true;
        if (I.equals(x) === false) return I.copy(x), true;
      }
    }
    return false;
  }
  function g(v) {
    let E = v.uniforms, T = 0, R = 16;
    for (let A = 0, I = E.length; A < I; A++) {
      let P = Array.isArray(E[A]) ? E[A] : [E[A]];
      for (let N = 0, H = P.length; N < H; N++) {
        let X = P[N], O = Array.isArray(X.value) ? X.value : [X.value];
        for (let W = 0, G = O.length; W < G; W++) {
          let K = O[W], it = m(K), ut = T % R, lt = ut % it.boundary, bt = ut + lt;
          T += lt, bt !== 0 && R - bt < it.storage && (T += R - bt), X.__data = new Float32Array(it.storage / Float32Array.BYTES_PER_ELEMENT), X.__offset = T, T += it.storage;
        }
      }
    }
    let x = T % R;
    return x > 0 && (T += R - x), v.__size = T, v.__cache = {}, this;
  }
  function m(v) {
    let E = { boundary: 0, storage: 0 };
    return typeof v == "number" || typeof v == "boolean" ? (E.boundary = 4, E.storage = 4) : v.isVector2 ? (E.boundary = 8, E.storage = 8) : v.isVector3 || v.isColor ? (E.boundary = 16, E.storage = 12) : v.isVector4 ? (E.boundary = 16, E.storage = 16) : v.isMatrix3 ? (E.boundary = 48, E.storage = 48) : v.isMatrix4 ? (E.boundary = 64, E.storage = 64) : v.isTexture ? ot("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(v) ? (E.boundary = 16, E.storage = v.byteLength) : ot("WebGLRenderer: Unsupported uniform value type.", v), E;
  }
  function M(v) {
    let E = v.target;
    E.removeEventListener("dispose", M);
    let T = a.indexOf(E.__bindingPointIndex);
    a.splice(T, 1), s36.deleteBuffer(i[E.id]), delete i[E.id], delete r[E.id];
  }
  function S() {
    for (let v in i) s36.deleteBuffer(i[v]);
    a = [], i = {}, r = {};
  }
  return { bind: l, update: c, dispose: S };
}
var zM = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]);
var Vn = null;
function VM() {
  return Vn === null && (Vn = new tn(zM, 16, 16, bi, zn), Vn.name = "DFG_LUT", Vn.minFilter = _e, Vn.magFilter = _e, Vn.wrapS = je, Vn.wrapT = je, Vn.generateMipmaps = false, Vn.needsUpdate = true), Vn;
}
var $p = class {
  constructor(t = {}) {
    let { canvas: e = fp(), context: n = null, depth: i = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: l = true, preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: d = false, reversedDepthBuffer: u = false, outputBufferType: f = sn } = t;
    this.isWebGLRenderer = true;
    let p;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      p = n.getContextAttributes().alpha;
    } else p = a;
    let _ = f, g = /* @__PURE__ */ new Set([Dl, Ll, na]), m = /* @__PURE__ */ new Set([sn, mn, Ws, Xs, Rl, Il]), M = new Uint32Array(4), S = new Int32Array(4), v = new C(), E = null, T = null, R = [], x = [], A = null;
    this.domElement = e, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = Sn, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    let I = this, P = false, N = null, H = null, X = null, O = null;
    this._outputColorSpace = Qe;
    let W = 0, G = 0, K = null, it = -1, ut = null, lt = new ce(), bt = new ce(), Qt = null, de = new St(0), ne = 0, J = e.width, ct = e.height, st = 1, Nt = null, kt = null, Ot = new ce(0, 0, J, ct), se = new ce(0, 0, J, ct), Wt = false, j = new Kn(), nt = false, et = false, xt = new Ht(), mt = new C(), Bt = new ce(), Pt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, Gt = false;
    function qt() {
      return K === null ? st : 1;
    }
    let L = n;
    function he(b, U) {
      return e.getContext(b, U);
    }
    try {
      let b = { alpha: true, depth: i, stencil: r, antialias: o, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: d };
      if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${"185"}`), e.addEventListener("webglcontextlost", ve, false), e.addEventListener("webglcontextrestored", me, false), e.addEventListener("webglcontextcreationerror", bn, false), L === null) {
        let U = "webgl2";
        if (L = he(U, b), L === null) throw he(U) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
    } catch (b) {
      throw Rt("WebGLRenderer: " + b.message), b;
    }
    let te, w, y, F, V, q, rt, at, Y, $, dt, Lt, gt, ft, Ft, zt, Zt, D, ht, Z, pt, Mt, tt;
    function It() {
      te = new Yv(L), te.init(), pt = new DM(L, te), w = new zv(L, te, t, pt), y = new PM(L, te), w.reversedDepthBuffer && u && y.buffers.depth.setReversed(true), H = L.createFramebuffer(), X = L.createFramebuffer(), O = L.createFramebuffer(), F = new $v(L), V = new _M(), q = new LM(L, te, y, V, w, pt, F), rt = new qv(I), at = new t_(L), Mt = new Ov(L, at), Y = new Zv(L, at, F, Mt), $ = new Qv(L, Y, at, Mt, F), D = new Kv(L, w, q), Ft = new Vv(V), dt = new gM(I, rt, te, w, Mt, Ft), Lt = new OM(I, V), gt = new vM(), ft = new AM(te), Zt = new Fv(I, rt, y, $, p, l), zt = new IM(I, $, w), tt = new BM(L, F, w, y), ht = new Bv(L, te, F), Z = new Jv(L, te, F), F.programs = dt.programs, I.capabilities = w, I.extensions = te, I.properties = V, I.renderLists = gt, I.shadowMap = zt, I.state = y, I.info = F;
    }
    It(), _ !== sn && (A = new ty(_, e.width, e.height, o, i, r));
    let wt = new cd(I, L);
    this.xr = wt, this.getContext = function() {
      return L;
    }, this.getContextAttributes = function() {
      return L.getContextAttributes();
    }, this.forceContextLoss = function() {
      let b = te.get("WEBGL_lose_context");
      b && b.loseContext();
    }, this.forceContextRestore = function() {
      let b = te.get("WEBGL_lose_context");
      b && b.restoreContext();
    }, this.getPixelRatio = function() {
      return st;
    }, this.setPixelRatio = function(b) {
      b !== void 0 && (st = b, this.setSize(J, ct, false));
    }, this.getSize = function(b) {
      return b.set(J, ct);
    }, this.setSize = function(b, U, k = true) {
      if (wt.isPresenting) {
        ot("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      J = b, ct = U, e.width = Math.floor(b * st), e.height = Math.floor(U * st), k === true && (e.style.width = b + "px", e.style.height = U + "px"), A !== null && A.setSize(e.width, e.height), this.setViewport(0, 0, b, U);
    }, this.getDrawingBufferSize = function(b) {
      return b.set(J * st, ct * st).floor();
    }, this.setDrawingBufferSize = function(b, U, k) {
      J = b, ct = U, st = k, e.width = Math.floor(b * k), e.height = Math.floor(U * k), this.setViewport(0, 0, b, U);
    }, this.setEffects = function(b) {
      if (_ === sn) {
        Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (b) {
        for (let U = 0; U < b.length; U++) if (b[U].isOutputPass === true) {
          ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
          break;
        }
      }
      A.setEffects(b || []);
    }, this.getCurrentViewport = function(b) {
      return b.copy(lt);
    }, this.getViewport = function(b) {
      return b.copy(Ot);
    }, this.setViewport = function(b, U, k, B) {
      b.isVector4 ? Ot.set(b.x, b.y, b.z, b.w) : Ot.set(b, U, k, B), y.viewport(lt.copy(Ot).multiplyScalar(st).round());
    }, this.getScissor = function(b) {
      return b.copy(se);
    }, this.setScissor = function(b, U, k, B) {
      b.isVector4 ? se.set(b.x, b.y, b.z, b.w) : se.set(b, U, k, B), y.scissor(bt.copy(se).multiplyScalar(st).round());
    }, this.getScissorTest = function() {
      return Wt;
    }, this.setScissorTest = function(b) {
      y.setScissorTest(Wt = b);
    }, this.setOpaqueSort = function(b) {
      Nt = b;
    }, this.setTransparentSort = function(b) {
      kt = b;
    }, this.getClearColor = function(b) {
      return b.copy(Zt.getClearColor());
    }, this.setClearColor = function() {
      Zt.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Zt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Zt.setClearAlpha(...arguments);
    }, this.clear = function(b = true, U = true, k = true) {
      let B = 0;
      if (b) {
        let z = false;
        if (K !== null) {
          let yt = K.texture.format;
          z = g.has(yt);
        }
        if (z) {
          let yt = K.texture.type, Et = m.has(yt), vt = Zt.getClearColor(), Ct = Zt.getClearAlpha(), Dt = vt.r, Jt = vt.g, jt = vt.b;
          Et ? (M[0] = Dt, M[1] = Jt, M[2] = jt, M[3] = Ct, L.clearBufferuiv(L.COLOR, 0, M)) : (S[0] = Dt, S[1] = Jt, S[2] = jt, S[3] = Ct, L.clearBufferiv(L.COLOR, 0, S));
        } else B |= L.COLOR_BUFFER_BIT;
      }
      U && (B |= L.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(true)), k && (B |= L.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), B !== 0 && L.clear(B);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.setNodesHandler = function(b) {
      b.setRenderer(this), N = b;
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", ve, false), e.removeEventListener("webglcontextrestored", me, false), e.removeEventListener("webglcontextcreationerror", bn, false), Zt.dispose(), gt.dispose(), ft.dispose(), V.dispose(), rt.dispose(), $.dispose(), Mt.dispose(), tt.dispose(), dt.dispose(), wt.dispose(), wt.removeEventListener("sessionstart", ud), wt.removeEventListener("sessionend", dd), Ai.stop();
    };
    function ve(b) {
      b.preventDefault(), vr("WebGLRenderer: Context Lost."), P = true;
    }
    function me() {
      vr("WebGLRenderer: Context Restored."), P = false;
      let b = F.autoReset, U = zt.enabled, k = zt.autoUpdate, B = zt.needsUpdate, z = zt.type;
      It(), F.autoReset = b, zt.enabled = U, zt.autoUpdate = k, zt.needsUpdate = B, zt.type = z;
    }
    function bn(b) {
      Rt("WebGLRenderer: A WebGL context could not be created. Reason: ", b.statusMessage);
    }
    function Tn(b) {
      let U = b.target;
      U.removeEventListener("dispose", Tn), sm(U);
    }
    function sm(b) {
      rm(b), V.remove(b);
    }
    function rm(b) {
      let U = V.get(b).programs;
      U !== void 0 && (U.forEach(function(k) {
        dt.releaseProgram(k);
      }), b.isShaderMaterial && dt.releaseShaderCache(b));
    }
    this.renderBufferDirect = function(b, U, k, B, z, yt) {
      U === null && (U = Pt);
      let Et = z.isMesh && z.matrixWorld.determinantAffine() < 0, vt = lm(b, U, k, B, z);
      y.setMaterial(B, Et);
      let Ct = k.index, Dt = 1;
      if (B.wireframe === true) {
        if (Ct = Y.getWireframeAttribute(k), Ct === void 0) return;
        Dt = 2;
      }
      let Jt = k.drawRange, jt = k.attributes.position, Ut = Jt.start * Dt, ue = (Jt.start + Jt.count) * Dt;
      yt !== null && (Ut = Math.max(Ut, yt.start * Dt), ue = Math.min(ue, (yt.start + yt.count) * Dt)), Ct !== null ? (Ut = Math.max(Ut, 0), ue = Math.min(ue, Ct.count)) : jt != null && (Ut = Math.max(Ut, 0), ue = Math.min(ue, jt.count));
      let be = ue - Ut;
      if (be < 0 || be === 1 / 0) return;
      Mt.setup(z, B, vt, k, Ct);
      let ye, fe = ht;
      if (Ct !== null && (ye = at.get(Ct), fe = Z, fe.setIndex(ye)), z.isMesh) B.wireframe === true ? (y.setLineWidth(B.wireframeLinewidth * qt()), fe.setMode(L.LINES)) : fe.setMode(L.TRIANGLES);
      else if (z.isLine) {
        let Be = B.linewidth;
        Be === void 0 && (Be = 1), y.setLineWidth(Be * qt()), z.isLineSegments ? fe.setMode(L.LINES) : z.isLineLoop ? fe.setMode(L.LINE_LOOP) : fe.setMode(L.LINE_STRIP);
      } else z.isPoints ? fe.setMode(L.POINTS) : z.isSprite && fe.setMode(L.TRIANGLES);
      if (z.isBatchedMesh) if (te.get("WEBGL_multi_draw")) fe.renderMultiDraw(z._multiDrawStarts, z._multiDrawCounts, z._multiDrawCount);
      else {
        let Be = z._multiDrawStarts, At = z._multiDrawCounts, rn = z._multiDrawCount, ie = Ct ? at.get(Ct).bytesPerElement : 1, dn = V.get(B).currentProgram.getUniforms();
        for (let An = 0; An < rn; An++) dn.setValue(L, "_gl_DrawID", An), fe.render(Be[An] / ie, At[An]);
      }
      else if (z.isInstancedMesh) fe.renderInstances(Ut, be, z.count);
      else if (k.isInstancedBufferGeometry) {
        let Be = k._maxInstanceCount !== void 0 ? k._maxInstanceCount : 1 / 0, At = Math.min(k.instanceCount, Be);
        fe.renderInstances(Ut, be, At);
      } else fe.render(Ut, be);
    };
    function hd(b, U, k) {
      b.transparent === true && b.side === Un && b.forceSinglePass === false ? (b.side = Je, b.needsUpdate = true, fa(b, U, k), b.side = $n, b.needsUpdate = true, fa(b, U, k), b.side = Un) : fa(b, U, k);
    }
    this.compile = function(b, U, k = null) {
      k === null && (k = b), T = ft.get(k), T.init(U), x.push(T), k.traverseVisible(function(z) {
        z.isLight && z.layers.test(U.layers) && (T.pushLight(z), z.castShadow && T.pushShadow(z));
      }), b !== k && b.traverseVisible(function(z) {
        z.isLight && z.layers.test(U.layers) && (T.pushLight(z), z.castShadow && T.pushShadow(z));
      }), T.setupLights();
      let B = /* @__PURE__ */ new Set();
      return b.traverse(function(z) {
        if (!(z.isMesh || z.isPoints || z.isLine || z.isSprite)) return;
        let yt = z.material;
        if (yt) if (Array.isArray(yt)) for (let Et = 0; Et < yt.length; Et++) {
          let vt = yt[Et];
          hd(vt, k, z), B.add(vt);
        }
        else hd(yt, k, z), B.add(yt);
      }), T = x.pop(), B;
    }, this.compileAsync = function(b, U, k = null) {
      let B = this.compile(b, U, k);
      return new Promise((z) => {
        function yt() {
          if (B.forEach(function(Et) {
            V.get(Et).currentProgram.isReady() && B.delete(Et);
          }), B.size === 0) {
            z(b);
            return;
          }
          setTimeout(yt, 10);
        }
        te.get("KHR_parallel_shader_compile") !== null ? yt() : setTimeout(yt, 10);
      });
    };
    let yc = null;
    function am(b) {
      yc && yc(b);
    }
    function ud() {
      Ai.stop();
    }
    function dd() {
      Ai.start();
    }
    let Ai = new Kp();
    Ai.setAnimationLoop(am), typeof self < "u" && Ai.setContext(self), this.setAnimationLoop = function(b) {
      yc = b, wt.setAnimationLoop(b), b === null ? Ai.stop() : Ai.start();
    }, wt.addEventListener("sessionstart", ud), wt.addEventListener("sessionend", dd), this.render = function(b, U) {
      if (U !== void 0 && U.isCamera !== true) {
        Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (P === true) return;
      N !== null && N.renderStart(b, U);
      let k = wt.enabled === true && wt.isPresenting === true, B = A !== null && (K === null || k) && A.begin(I, K);
      if (b.matrixWorldAutoUpdate === true && b.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === true && U.updateMatrixWorld(), wt.enabled === true && wt.isPresenting === true && (A === null || A.isCompositing() === false) && (wt.cameraAutoUpdate === true && wt.updateCamera(U), U = wt.getCamera()), b.isScene === true && b.onBeforeRender(I, b, U, K), T = ft.get(b, x.length), T.init(U), T.state.textureUnits = q.getTextureUnits(), x.push(T), xt.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), j.setFromProjectionMatrix(xt, ln, U.reversedDepth), et = this.localClippingEnabled, nt = Ft.init(this.clippingPlanes, et), E = gt.get(b, R.length), E.init(), R.push(E), wt.enabled === true && wt.isPresenting === true) {
        let Et = I.xr.getDepthSensingMesh();
        Et !== null && Mc(Et, U, -1 / 0, I.sortObjects);
      }
      Mc(b, U, 0, I.sortObjects), E.finish(), I.sortObjects === true && E.sort(Nt, kt, U.reversedDepth), Gt = wt.enabled === false || wt.isPresenting === false || wt.hasDepthSensing() === false, Gt && Zt.addToRenderList(E, b), this.info.render.frame++, this.info.autoReset === true && this.info.reset(), nt === true && Ft.beginShadows();
      let z = T.state.shadowsArray;
      if (zt.render(z, b, U), nt === true && Ft.endShadows(), (B && A.hasRenderPass()) === false) {
        let Et = E.opaque, vt = E.transmissive;
        if (T.setupLights(), U.isArrayCamera) {
          let Ct = U.cameras;
          if (vt.length > 0) for (let Dt = 0, Jt = Ct.length; Dt < Jt; Dt++) {
            let jt = Ct[Dt];
            pd(Et, vt, b, jt);
          }
          Gt && Zt.render(b);
          for (let Dt = 0, Jt = Ct.length; Dt < Jt; Dt++) {
            let jt = Ct[Dt];
            fd(E, b, jt, jt.viewport);
          }
        } else vt.length > 0 && pd(Et, vt, b, U), Gt && Zt.render(b), fd(E, b, U);
      }
      K !== null && G === 0 && (q.updateMultisampleRenderTarget(K), q.updateRenderTargetMipmap(K)), B && A.end(I), b.isScene === true && b.onAfterRender(I, b, U), Mt.resetDefaultState(), it = -1, ut = null, x.pop(), x.length > 0 ? (T = x[x.length - 1], q.setTextureUnits(T.state.textureUnits), nt === true && Ft.setGlobalState(I.clippingPlanes, T.state.camera)) : T = null, R.pop(), R.length > 0 ? E = R[R.length - 1] : E = null, N !== null && N.renderEnd();
    };
    function Mc(b, U, k, B) {
      if (b.visible === false) return;
      if (b.layers.test(U.layers)) {
        if (b.isGroup) k = b.renderOrder;
        else if (b.isLOD) b.autoUpdate === true && b.update(U);
        else if (b.isLightProbeGrid) T.pushLightProbeGrid(b);
        else if (b.isLight) T.pushLight(b), b.castShadow && T.pushShadow(b);
        else if (b.isSprite) {
          if (!b.frustumCulled || j.intersectsSprite(b)) {
            B && Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(xt);
            let Et = $.update(b), vt = b.material;
            vt.visible && E.push(b, Et, vt, k, Bt.z, null);
          }
        } else if ((b.isMesh || b.isLine || b.isPoints) && (!b.frustumCulled || j.intersectsObject(b))) {
          let Et = $.update(b), vt = b.material;
          if (B && (b.boundingSphere !== void 0 ? (b.boundingSphere === null && b.computeBoundingSphere(), Bt.copy(b.boundingSphere.center)) : (Et.boundingSphere === null && Et.computeBoundingSphere(), Bt.copy(Et.boundingSphere.center)), Bt.applyMatrix4(b.matrixWorld).applyMatrix4(xt)), Array.isArray(vt)) {
            let Ct = Et.groups;
            for (let Dt = 0, Jt = Ct.length; Dt < Jt; Dt++) {
              let jt = Ct[Dt], Ut = vt[jt.materialIndex];
              Ut && Ut.visible && E.push(b, Et, Ut, k, Bt.z, jt);
            }
          } else vt.visible && E.push(b, Et, vt, k, Bt.z, null);
        }
      }
      let yt = b.children;
      for (let Et = 0, vt = yt.length; Et < vt; Et++) Mc(yt[Et], U, k, B);
    }
    function fd(b, U, k, B) {
      let { opaque: z, transmissive: yt, transparent: Et } = b;
      T.setupLightsView(k), nt === true && Ft.setGlobalState(I.clippingPlanes, k), B && y.viewport(lt.copy(B)), z.length > 0 && da(z, U, k), yt.length > 0 && da(yt, U, k), Et.length > 0 && da(Et, U, k), y.buffers.depth.setTest(true), y.buffers.depth.setMask(true), y.buffers.color.setMask(true), y.setPolygonOffset(false);
    }
    function pd(b, U, k, B) {
      if ((k.isScene === true ? k.overrideMaterial : null) !== null) return;
      if (T.state.transmissionRenderTarget[B.id] === void 0) {
        let Ut = te.has("EXT_color_buffer_half_float") || te.has("EXT_color_buffer_float");
        T.state.transmissionRenderTarget[B.id] = new Ze(1, 1, { generateMipmaps: true, type: Ut ? zn : sn, minFilter: Bn, samples: Math.max(4, w.samples), stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: ee.workingColorSpace });
      }
      let yt = T.state.transmissionRenderTarget[B.id], Et = B.viewport || lt;
      yt.setSize(Et.z * I.transmissionResolutionScale, Et.w * I.transmissionResolutionScale);
      let vt = I.getRenderTarget(), Ct = I.getActiveCubeFace(), Dt = I.getActiveMipmapLevel();
      I.setRenderTarget(yt), I.getClearColor(de), ne = I.getClearAlpha(), ne < 1 && I.setClearColor(16777215, 0.5), I.clear(), Gt && Zt.render(k);
      let Jt = I.toneMapping;
      I.toneMapping = Sn;
      let jt = B.viewport;
      if (B.viewport !== void 0 && (B.viewport = void 0), T.setupLightsView(B), nt === true && Ft.setGlobalState(I.clippingPlanes, B), da(b, k, B), q.updateMultisampleRenderTarget(yt), q.updateRenderTargetMipmap(yt), te.has("WEBGL_multisampled_render_to_texture") === false) {
        let Ut = false;
        for (let ue = 0, be = U.length; ue < be; ue++) {
          let ye = U[ue], { object: fe, geometry: Be, material: At, group: rn } = ye;
          if (At.side === Un && fe.layers.test(B.layers)) {
            let ie = At.side;
            At.side = Je, At.needsUpdate = true, md(fe, k, B, Be, At, rn), At.side = ie, At.needsUpdate = true, Ut = true;
          }
        }
        Ut === true && (q.updateMultisampleRenderTarget(yt), q.updateRenderTargetMipmap(yt));
      }
      I.setRenderTarget(vt, Ct, Dt), I.setClearColor(de, ne), jt !== void 0 && (B.viewport = jt), I.toneMapping = Jt;
    }
    function da(b, U, k) {
      let B = U.isScene === true ? U.overrideMaterial : null;
      for (let z = 0, yt = b.length; z < yt; z++) {
        let Et = b[z], { object: vt, geometry: Ct, group: Dt } = Et, Jt = Et.material;
        Jt.allowOverride === true && B !== null && (Jt = B), vt.layers.test(k.layers) && md(vt, U, k, Ct, Jt, Dt);
      }
    }
    function md(b, U, k, B, z, yt) {
      b.onBeforeRender(I, U, k, B, z, yt), b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse, b.matrixWorld), b.normalMatrix.getNormalMatrix(b.modelViewMatrix), z.onBeforeRender(I, U, k, B, b, yt), z.transparent === true && z.side === Un && z.forceSinglePass === false ? (z.side = Je, z.needsUpdate = true, I.renderBufferDirect(k, U, B, z, b, yt), z.side = $n, z.needsUpdate = true, I.renderBufferDirect(k, U, B, z, b, yt), z.side = Un) : I.renderBufferDirect(k, U, B, z, b, yt), b.onAfterRender(I, U, k, B, z, yt);
    }
    function fa(b, U, k) {
      U.isScene !== true && (U = Pt);
      let B = V.get(b), z = T.state.lights, yt = T.state.shadowsArray, Et = z.state.version, vt = dt.getParameters(b, z.state, yt, U, k, T.state.lightProbeGridArray), Ct = dt.getProgramCacheKey(vt), Dt = B.programs;
      B.environment = b.isMeshStandardMaterial || b.isMeshLambertMaterial || b.isMeshPhongMaterial ? U.environment : null, B.fog = U.fog;
      let Jt = b.isMeshStandardMaterial || b.isMeshLambertMaterial && !b.envMap || b.isMeshPhongMaterial && !b.envMap;
      B.envMap = rt.get(b.envMap || B.environment, Jt), B.envMapRotation = B.environment !== null && b.envMap === null ? U.environmentRotation : b.envMapRotation, Dt === void 0 && (b.addEventListener("dispose", Tn), Dt = /* @__PURE__ */ new Map(), B.programs = Dt);
      let jt = Dt.get(Ct);
      if (jt !== void 0) {
        if (B.currentProgram === jt && B.lightsStateVersion === Et) return _d(b, vt), jt;
      } else vt.uniforms = dt.getUniforms(b), N !== null && b.isNodeMaterial && N.build(b, k, vt), b.onBeforeCompile(vt, I), jt = dt.acquireProgram(vt, Ct), Dt.set(Ct, jt), B.uniforms = vt.uniforms;
      let Ut = B.uniforms;
      return (!b.isShaderMaterial && !b.isRawShaderMaterial || b.clipping === true) && (Ut.clippingPlanes = Ft.uniform), _d(b, vt), B.needsLights = hm(b), B.lightsStateVersion = Et, B.needsLights && (Ut.ambientLightColor.value = z.state.ambient, Ut.lightProbe.value = z.state.probe, Ut.directionalLights.value = z.state.directional, Ut.directionalLightShadows.value = z.state.directionalShadow, Ut.spotLights.value = z.state.spot, Ut.spotLightShadows.value = z.state.spotShadow, Ut.rectAreaLights.value = z.state.rectArea, Ut.ltc_1.value = z.state.rectAreaLTC1, Ut.ltc_2.value = z.state.rectAreaLTC2, Ut.pointLights.value = z.state.point, Ut.pointLightShadows.value = z.state.pointShadow, Ut.hemisphereLights.value = z.state.hemi, Ut.directionalShadowMatrix.value = z.state.directionalShadowMatrix, Ut.spotLightMatrix.value = z.state.spotLightMatrix, Ut.spotLightMap.value = z.state.spotLightMap, Ut.pointShadowMatrix.value = z.state.pointShadowMatrix), B.lightProbeGrid = T.state.lightProbeGridArray.length > 0, B.currentProgram = jt, B.uniformsList = null, jt;
    }
    function gd(b) {
      if (b.uniformsList === null) {
        let U = b.currentProgram.getUniforms();
        b.uniformsList = Ys.seqWithValue(U.seq, b.uniforms);
      }
      return b.uniformsList;
    }
    function _d(b, U) {
      let k = V.get(b);
      k.outputColorSpace = U.outputColorSpace, k.batching = U.batching, k.batchingColor = U.batchingColor, k.instancing = U.instancing, k.instancingColor = U.instancingColor, k.instancingMorph = U.instancingMorph, k.skinning = U.skinning, k.morphTargets = U.morphTargets, k.morphNormals = U.morphNormals, k.morphColors = U.morphColors, k.morphTargetsCount = U.morphTargetsCount, k.numClippingPlanes = U.numClippingPlanes, k.numIntersection = U.numClipIntersection, k.vertexAlphas = U.vertexAlphas, k.vertexTangents = U.vertexTangents, k.toneMapping = U.toneMapping;
    }
    function om(b, U) {
      if (b.length === 0) return null;
      if (b.length === 1) return b[0].texture !== null ? b[0] : null;
      v.setFromMatrixPosition(U.matrixWorld);
      for (let k = 0, B = b.length; k < B; k++) {
        let z = b[k];
        if (z.texture !== null && z.boundingBox.containsPoint(v)) return z;
      }
      return null;
    }
    function lm(b, U, k, B, z) {
      U.isScene !== true && (U = Pt), q.resetTextureUnits();
      let yt = U.fog, Et = B.isMeshStandardMaterial || B.isMeshLambertMaterial || B.isMeshPhongMaterial ? U.environment : null, vt = K === null ? I.outputColorSpace : K.isXRRenderTarget === true ? K.texture.colorSpace : ee.workingColorSpace, Ct = B.isMeshStandardMaterial || B.isMeshLambertMaterial && !B.envMap || B.isMeshPhongMaterial && !B.envMap, Dt = rt.get(B.envMap || Et, Ct), Jt = B.vertexColors === true && !!k.attributes.color && k.attributes.color.itemSize === 4, jt = !!k.attributes.tangent && (!!B.normalMap || B.anisotropy > 0), Ut = !!k.morphAttributes.position, ue = !!k.morphAttributes.normal, be = !!k.morphAttributes.color, ye = Sn;
      B.toneMapped && (K === null || K.isXRRenderTarget === true) && (ye = I.toneMapping);
      let fe = k.morphAttributes.position || k.morphAttributes.normal || k.morphAttributes.color, Be = fe !== void 0 ? fe.length : 0, At = V.get(B), rn = T.state.lights;
      if (nt === true && (et === true || b !== ut)) {
        let ge = b === ut && B.id === it;
        Ft.setState(B, b, ge);
      }
      let ie = false;
      B.version === At.__version ? (At.needsLights && At.lightsStateVersion !== rn.state.version || At.outputColorSpace !== vt || z.isBatchedMesh && At.batching === false || !z.isBatchedMesh && At.batching === true || z.isBatchedMesh && At.batchingColor === true && z.colorTexture === null || z.isBatchedMesh && At.batchingColor === false && z.colorTexture !== null || z.isInstancedMesh && At.instancing === false || !z.isInstancedMesh && At.instancing === true || z.isSkinnedMesh && At.skinning === false || !z.isSkinnedMesh && At.skinning === true || z.isInstancedMesh && At.instancingColor === true && z.instanceColor === null || z.isInstancedMesh && At.instancingColor === false && z.instanceColor !== null || z.isInstancedMesh && At.instancingMorph === true && z.morphTexture === null || z.isInstancedMesh && At.instancingMorph === false && z.morphTexture !== null || At.envMap !== Dt || B.fog === true && At.fog !== yt || At.numClippingPlanes !== void 0 && (At.numClippingPlanes !== Ft.numPlanes || At.numIntersection !== Ft.numIntersection) || At.vertexAlphas !== Jt || At.vertexTangents !== jt || At.morphTargets !== Ut || At.morphNormals !== ue || At.morphColors !== be || At.toneMapping !== ye || At.morphTargetsCount !== Be || !!At.lightProbeGrid != T.state.lightProbeGridArray.length > 0) && (ie = true) : (ie = true, At.__version = B.version);
      let dn = At.currentProgram;
      ie === true && (dn = fa(B, U, z), N && B.isNodeMaterial && N.onUpdateProgram(B, dn, At));
      let An = false, ii = false, ss = false, pe = dn.getUniforms(), Te = At.uniforms;
      if (y.useProgram(dn.program) && (An = true, ii = true, ss = true), B.id !== it && (it = B.id, ii = true), At.needsLights) {
        let ge = om(T.state.lightProbeGridArray, z);
        At.lightProbeGrid !== ge && (At.lightProbeGrid = ge, ii = true);
      }
      if (An || ut !== b) {
        y.buffers.depth.getReversed() && b.reversedDepth !== true && (b._reversedDepth = true, b.updateProjectionMatrix()), pe.setValue(L, "projectionMatrix", b.projectionMatrix), pe.setValue(L, "viewMatrix", b.matrixWorldInverse);
        let ri = pe.map.cameraPosition;
        ri !== void 0 && ri.setValue(L, mt.setFromMatrixPosition(b.matrixWorld)), w.logarithmicDepthBuffer && pe.setValue(L, "logDepthBufFC", 2 / (Math.log(b.far + 1) / Math.LN2)), (B.isMeshPhongMaterial || B.isMeshToonMaterial || B.isMeshLambertMaterial || B.isMeshBasicMaterial || B.isMeshStandardMaterial || B.isShaderMaterial) && pe.setValue(L, "isOrthographic", b.isOrthographicCamera === true), ut !== b && (ut = b, ii = true, ss = true);
      }
      if (At.needsLights && (rn.state.directionalShadowMap.length > 0 && pe.setValue(L, "directionalShadowMap", rn.state.directionalShadowMap, q), rn.state.spotShadowMap.length > 0 && pe.setValue(L, "spotShadowMap", rn.state.spotShadowMap, q), rn.state.pointShadowMap.length > 0 && pe.setValue(L, "pointShadowMap", rn.state.pointShadowMap, q)), z.isSkinnedMesh) {
        pe.setOptional(L, z, "bindMatrix"), pe.setOptional(L, z, "bindMatrixInverse");
        let ge = z.skeleton;
        ge && (ge.boneTexture === null && ge.computeBoneTexture(), pe.setValue(L, "boneTexture", ge.boneTexture, q));
      }
      z.isBatchedMesh && (pe.setOptional(L, z, "batchingTexture"), pe.setValue(L, "batchingTexture", z._matricesTexture, q), pe.setOptional(L, z, "batchingIdTexture"), pe.setValue(L, "batchingIdTexture", z._indirectTexture, q), pe.setOptional(L, z, "batchingColorTexture"), z._colorsTexture !== null && pe.setValue(L, "batchingColorTexture", z._colorsTexture, q));
      let si = k.morphAttributes;
      if ((si.position !== void 0 || si.normal !== void 0 || si.color !== void 0) && D.update(z, k, dn), (ii || At.receiveShadow !== z.receiveShadow) && (At.receiveShadow = z.receiveShadow, pe.setValue(L, "receiveShadow", z.receiveShadow)), (B.isMeshStandardMaterial || B.isMeshLambertMaterial || B.isMeshPhongMaterial) && B.envMap === null && U.environment !== null && (Te.envMapIntensity.value = U.environmentIntensity), Te.dfgLUT !== void 0 && (Te.dfgLUT.value = VM()), ii) {
        if (pe.setValue(L, "toneMappingExposure", I.toneMappingExposure), At.needsLights && cm(Te, ss), yt && B.fog === true && Lt.refreshFogUniforms(Te, yt), Lt.refreshMaterialUniforms(Te, B, st, ct, T.state.transmissionRenderTarget[b.id]), At.needsLights && At.lightProbeGrid) {
          let ge = At.lightProbeGrid;
          Te.probesSH.value = ge.texture, Te.probesMin.value.copy(ge.boundingBox.min), Te.probesMax.value.copy(ge.boundingBox.max), Te.probesResolution.value.copy(ge.resolution);
        }
        Ys.upload(L, gd(At), Te, q);
      }
      if (B.isShaderMaterial && B.uniformsNeedUpdate === true && (Ys.upload(L, gd(At), Te, q), B.uniformsNeedUpdate = false), B.isSpriteMaterial && pe.setValue(L, "center", z.center), pe.setValue(L, "modelViewMatrix", z.modelViewMatrix), pe.setValue(L, "normalMatrix", z.normalMatrix), pe.setValue(L, "modelMatrix", z.matrixWorld), B.uniformsGroups !== void 0) {
        let ge = B.uniformsGroups;
        for (let ri = 0, rs = ge.length; ri < rs; ri++) {
          let xd = ge[ri];
          tt.update(xd, dn), tt.bind(xd, dn);
        }
      }
      return dn;
    }
    function cm(b, U) {
      b.ambientLightColor.needsUpdate = U, b.lightProbe.needsUpdate = U, b.directionalLights.needsUpdate = U, b.directionalLightShadows.needsUpdate = U, b.pointLights.needsUpdate = U, b.pointLightShadows.needsUpdate = U, b.spotLights.needsUpdate = U, b.spotLightShadows.needsUpdate = U, b.rectAreaLights.needsUpdate = U, b.hemisphereLights.needsUpdate = U;
    }
    function hm(b) {
      return b.isMeshLambertMaterial || b.isMeshToonMaterial || b.isMeshPhongMaterial || b.isMeshStandardMaterial || b.isShadowMaterial || b.isShaderMaterial && b.lights === true;
    }
    this.getActiveCubeFace = function() {
      return W;
    }, this.getActiveMipmapLevel = function() {
      return G;
    }, this.getRenderTarget = function() {
      return K;
    }, this.setRenderTargetTextures = function(b, U, k) {
      let B = V.get(b);
      B.__autoAllocateDepthBuffer = b.resolveDepthBuffer === false, B.__autoAllocateDepthBuffer === false && (B.__useRenderToTexture = false), V.get(b.texture).__webglTexture = U, V.get(b.depthTexture).__webglTexture = B.__autoAllocateDepthBuffer ? void 0 : k, B.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(b, U) {
      let k = V.get(b);
      k.__webglFramebuffer = U, k.__useDefaultFramebuffer = U === void 0;
    }, this.setRenderTarget = function(b, U = 0, k = 0) {
      K = b, W = U, G = k;
      let B = null, z = false, yt = false;
      if (b) {
        let vt = V.get(b);
        if (vt.__useDefaultFramebuffer !== void 0) {
          y.bindFramebuffer(L.FRAMEBUFFER, vt.__webglFramebuffer), lt.copy(b.viewport), bt.copy(b.scissor), Qt = b.scissorTest, y.viewport(lt), y.scissor(bt), y.setScissorTest(Qt), it = -1;
          return;
        } else if (vt.__webglFramebuffer === void 0) q.setupRenderTarget(b);
        else if (vt.__hasExternalTextures) q.rebindTextures(b, V.get(b.texture).__webglTexture, V.get(b.depthTexture).__webglTexture);
        else if (b.depthBuffer) {
          let Jt = b.depthTexture;
          if (vt.__boundDepthTexture !== Jt) {
            if (Jt !== null && V.has(Jt) && (b.width !== Jt.image.width || b.height !== Jt.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            q.setupDepthRenderbuffer(b);
          }
        }
        let Ct = b.texture;
        (Ct.isData3DTexture || Ct.isDataArrayTexture || Ct.isCompressedArrayTexture) && (yt = true);
        let Dt = V.get(b).__webglFramebuffer;
        b.isWebGLCubeRenderTarget ? (Array.isArray(Dt[U]) ? B = Dt[U][k] : B = Dt[U], z = true) : b.samples > 0 && q.useMultisampledRTT(b) === false ? B = V.get(b).__webglMultisampledFramebuffer : Array.isArray(Dt) ? B = Dt[k] : B = Dt, lt.copy(b.viewport), bt.copy(b.scissor), Qt = b.scissorTest;
      } else lt.copy(Ot).multiplyScalar(st).floor(), bt.copy(se).multiplyScalar(st).floor(), Qt = Wt;
      if (k !== 0 && (B = H), y.bindFramebuffer(L.FRAMEBUFFER, B) && y.drawBuffers(b, B), y.viewport(lt), y.scissor(bt), y.setScissorTest(Qt), z) {
        let vt = V.get(b.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_CUBE_MAP_POSITIVE_X + U, vt.__webglTexture, k);
      } else if (yt) {
        let vt = U;
        for (let Ct = 0; Ct < b.textures.length; Ct++) {
          let Dt = V.get(b.textures[Ct]);
          L.framebufferTextureLayer(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0 + Ct, Dt.__webglTexture, k, vt);
        }
      } else if (b !== null && k !== 0) {
        let vt = V.get(b.texture);
        L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, vt.__webglTexture, k);
      }
      it = -1;
    }, this.readRenderTargetPixels = function(b, U, k, B, z, yt, Et, vt = 0) {
      if (!(b && b.isWebGLRenderTarget)) {
        Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Ct = V.get(b).__webglFramebuffer;
      if (b.isWebGLCubeRenderTarget && Et !== void 0 && (Ct = Ct[Et]), Ct) {
        y.bindFramebuffer(L.FRAMEBUFFER, Ct);
        try {
          let Dt = b.textures[vt], Jt = Dt.format, jt = Dt.type;
          if (b.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + vt), !w.textureFormatReadable(Jt)) {
            Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!w.textureTypeReadable(jt)) {
            Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= b.width - B && k >= 0 && k <= b.height - z && L.readPixels(U, k, B, z, pt.convert(Jt), pt.convert(jt), yt);
        } finally {
          let Dt = K !== null ? V.get(K).__webglFramebuffer : null;
          y.bindFramebuffer(L.FRAMEBUFFER, Dt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(b, U, k, B, z, yt, Et, vt = 0) {
      if (!(b && b.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Ct = V.get(b).__webglFramebuffer;
      if (b.isWebGLCubeRenderTarget && Et !== void 0 && (Ct = Ct[Et]), Ct) if (U >= 0 && U <= b.width - B && k >= 0 && k <= b.height - z) {
        y.bindFramebuffer(L.FRAMEBUFFER, Ct);
        let Dt = b.textures[vt], Jt = Dt.format, jt = Dt.type;
        if (b.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + vt), !w.textureFormatReadable(Jt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!w.textureTypeReadable(jt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        let Ut = L.createBuffer();
        L.bindBuffer(L.PIXEL_PACK_BUFFER, Ut), L.bufferData(L.PIXEL_PACK_BUFFER, yt.byteLength, L.STREAM_READ), L.readPixels(U, k, B, z, pt.convert(Jt), pt.convert(jt), 0);
        let ue = K !== null ? V.get(K).__webglFramebuffer : null;
        y.bindFramebuffer(L.FRAMEBUFFER, ue);
        let be = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return L.flush(), await mp(L, be, 4), L.bindBuffer(L.PIXEL_PACK_BUFFER, Ut), L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, yt), L.deleteBuffer(Ut), L.deleteSync(be), yt;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(b, U = null, k = 0) {
      let B = Math.pow(2, -k), z = Math.floor(b.image.width * B), yt = Math.floor(b.image.height * B), Et = U !== null ? U.x : 0, vt = U !== null ? U.y : 0;
      q.setTexture2D(b, 0), L.copyTexSubImage2D(L.TEXTURE_2D, k, 0, 0, Et, vt, z, yt), y.unbindTexture();
    }, this.copyTextureToTexture = function(b, U, k = null, B = null, z = 0, yt = 0) {
      let Et, vt, Ct, Dt, Jt, jt, Ut, ue, be, ye = b.isCompressedTexture ? b.mipmaps[yt] : b.image;
      if (k !== null) Et = k.max.x - k.min.x, vt = k.max.y - k.min.y, Ct = k.isBox3 ? k.max.z - k.min.z : 1, Dt = k.min.x, Jt = k.min.y, jt = k.isBox3 ? k.min.z : 0;
      else {
        let Te = Math.pow(2, -z);
        Et = Math.floor(ye.width * Te), vt = Math.floor(ye.height * Te), b.isDataArrayTexture ? Ct = ye.depth : b.isData3DTexture ? Ct = Math.floor(ye.depth * Te) : Ct = 1, Dt = 0, Jt = 0, jt = 0;
      }
      B !== null ? (Ut = B.x, ue = B.y, be = B.z) : (Ut = 0, ue = 0, be = 0);
      let fe = pt.convert(U.format), Be = pt.convert(U.type), At;
      U.isData3DTexture ? (q.setTexture3D(U, 0), At = L.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (q.setTexture2DArray(U, 0), At = L.TEXTURE_2D_ARRAY) : (q.setTexture2D(U, 0), At = L.TEXTURE_2D), y.activeTexture(L.TEXTURE0), y.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, U.flipY), y.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), y.pixelStorei(L.UNPACK_ALIGNMENT, U.unpackAlignment);
      let rn = y.getParameter(L.UNPACK_ROW_LENGTH), ie = y.getParameter(L.UNPACK_IMAGE_HEIGHT), dn = y.getParameter(L.UNPACK_SKIP_PIXELS), An = y.getParameter(L.UNPACK_SKIP_ROWS), ii = y.getParameter(L.UNPACK_SKIP_IMAGES);
      y.pixelStorei(L.UNPACK_ROW_LENGTH, ye.width), y.pixelStorei(L.UNPACK_IMAGE_HEIGHT, ye.height), y.pixelStorei(L.UNPACK_SKIP_PIXELS, Dt), y.pixelStorei(L.UNPACK_SKIP_ROWS, Jt), y.pixelStorei(L.UNPACK_SKIP_IMAGES, jt);
      let ss = b.isDataArrayTexture || b.isData3DTexture, pe = U.isDataArrayTexture || U.isData3DTexture;
      if (b.isDepthTexture) {
        let Te = V.get(b), si = V.get(U), ge = V.get(Te.__renderTarget), ri = V.get(si.__renderTarget);
        y.bindFramebuffer(L.READ_FRAMEBUFFER, ge.__webglFramebuffer), y.bindFramebuffer(L.DRAW_FRAMEBUFFER, ri.__webglFramebuffer);
        for (let rs = 0; rs < Ct; rs++) ss && (L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, V.get(b).__webglTexture, z, jt + rs), L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, V.get(U).__webglTexture, yt, be + rs)), L.blitFramebuffer(Dt, Jt, Et, vt, Ut, ue, Et, vt, L.DEPTH_BUFFER_BIT, L.NEAREST);
        y.bindFramebuffer(L.READ_FRAMEBUFFER, null), y.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else if (z !== 0 || b.isRenderTargetTexture || V.has(b)) {
        let Te = V.get(b), si = V.get(U);
        y.bindFramebuffer(L.READ_FRAMEBUFFER, X), y.bindFramebuffer(L.DRAW_FRAMEBUFFER, O);
        for (let ge = 0; ge < Ct; ge++) ss ? L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Te.__webglTexture, z, jt + ge) : L.framebufferTexture2D(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Te.__webglTexture, z), pe ? L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, si.__webglTexture, yt, be + ge) : L.framebufferTexture2D(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, si.__webglTexture, yt), z !== 0 ? L.blitFramebuffer(Dt, Jt, Et, vt, Ut, ue, Et, vt, L.COLOR_BUFFER_BIT, L.NEAREST) : pe ? L.copyTexSubImage3D(At, yt, Ut, ue, be + ge, Dt, Jt, Et, vt) : L.copyTexSubImage2D(At, yt, Ut, ue, Dt, Jt, Et, vt);
        y.bindFramebuffer(L.READ_FRAMEBUFFER, null), y.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
      } else pe ? b.isDataTexture || b.isData3DTexture ? L.texSubImage3D(At, yt, Ut, ue, be, Et, vt, Ct, fe, Be, ye.data) : U.isCompressedArrayTexture ? L.compressedTexSubImage3D(At, yt, Ut, ue, be, Et, vt, Ct, fe, ye.data) : L.texSubImage3D(At, yt, Ut, ue, be, Et, vt, Ct, fe, Be, ye) : b.isDataTexture ? L.texSubImage2D(L.TEXTURE_2D, yt, Ut, ue, Et, vt, fe, Be, ye.data) : b.isCompressedTexture ? L.compressedTexSubImage2D(L.TEXTURE_2D, yt, Ut, ue, ye.width, ye.height, fe, ye.data) : L.texSubImage2D(L.TEXTURE_2D, yt, Ut, ue, Et, vt, fe, Be, ye);
      y.pixelStorei(L.UNPACK_ROW_LENGTH, rn), y.pixelStorei(L.UNPACK_IMAGE_HEIGHT, ie), y.pixelStorei(L.UNPACK_SKIP_PIXELS, dn), y.pixelStorei(L.UNPACK_SKIP_ROWS, An), y.pixelStorei(L.UNPACK_SKIP_IMAGES, ii), yt === 0 && U.generateMipmaps && L.generateMipmap(At), y.unbindTexture();
    }, this.initRenderTarget = function(b) {
      V.get(b).__webglFramebuffer === void 0 && q.setupRenderTarget(b);
    }, this.initTexture = function(b) {
      b.isCubeTexture ? q.setTextureCube(b, 0) : b.isData3DTexture ? q.setTexture3D(b, 0) : b.isDataArrayTexture || b.isCompressedArrayTexture ? q.setTexture2DArray(b, 0) : q.setTexture2D(b, 0), y.unbindTexture();
    }, this.resetState = function() {
      W = 0, G = 0, K = null, y.reset(), Mt.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return ln;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    let e = this.getContext();
    e.drawingBufferColorSpace = ee._getDrawingBufferColorSpace(t), e.unpackColorSpace = ee._getUnpackColorSpace();
  }
};

// ../tmp/venice-probe/squashfs-root/resources/game-toolkit/engine/addons/environments/RoomEnvironment.js
var RoomEnvironment = class extends xo {
  constructor() {
    super();
    this.name = "RoomEnvironment";
    this.position.y = -3.5;
    const geometry = new Ji();
    geometry.deleteAttribute("uv");
    const roomMaterial = new Vr({ side: Je });
    const boxMaterial = new Vr();
    const mainLight = new dl(16777215, 900, 28, 2);
    mainLight.position.set(0.418, 16.199, 0.3);
    this.add(mainLight);
    const room = new Se(geometry, roomMaterial);
    room.position.set(-0.757, 13.219, 0.717);
    room.scale.set(31.713, 28.305, 28.591);
    this.add(room);
    const boxes = new bo(geometry, boxMaterial, 6);
    const transform = new re();
    transform.position.set(-10.906, 2.009, 1.846);
    transform.rotation.set(0, -0.195, 0);
    transform.scale.set(2.328, 7.905, 4.651);
    transform.updateMatrix();
    boxes.setMatrixAt(0, transform.matrix);
    transform.position.set(-5.607, -0.754, -0.758);
    transform.rotation.set(0, 0.994, 0);
    transform.scale.set(1.97, 1.534, 3.955);
    transform.updateMatrix();
    boxes.setMatrixAt(1, transform.matrix);
    transform.position.set(6.167, 0.857, 7.803);
    transform.rotation.set(0, 0.561, 0);
    transform.scale.set(3.927, 6.285, 3.687);
    transform.updateMatrix();
    boxes.setMatrixAt(2, transform.matrix);
    transform.position.set(-2.017, 0.018, 6.124);
    transform.rotation.set(0, 0.333, 0);
    transform.scale.set(2.002, 4.566, 2.064);
    transform.updateMatrix();
    boxes.setMatrixAt(3, transform.matrix);
    transform.position.set(2.291, -0.756, -2.621);
    transform.rotation.set(0, -0.286, 0);
    transform.scale.set(1.546, 1.552, 1.496);
    transform.updateMatrix();
    boxes.setMatrixAt(4, transform.matrix);
    transform.position.set(-2.193, -0.369, -5.547);
    transform.rotation.set(0, 0.516, 0);
    transform.scale.set(3.875, 3.487, 2.986);
    transform.updateMatrix();
    boxes.setMatrixAt(5, transform.matrix);
    this.add(boxes);
    const light1 = new Se(geometry, createAreaLightMaterial(50));
    light1.position.set(-16.116, 14.37, 8.208);
    light1.scale.set(0.1, 2.428, 2.739);
    this.add(light1);
    const light2 = new Se(geometry, createAreaLightMaterial(50));
    light2.position.set(-16.109, 18.021, -8.207);
    light2.scale.set(0.1, 2.425, 2.751);
    this.add(light2);
    const light3 = new Se(geometry, createAreaLightMaterial(17));
    light3.position.set(14.904, 12.198, -1.832);
    light3.scale.set(0.15, 4.265, 6.331);
    this.add(light3);
    const light4 = new Se(geometry, createAreaLightMaterial(43));
    light4.position.set(-0.462, 8.89, 14.52);
    light4.scale.set(4.38, 5.441, 0.088);
    this.add(light4);
    const light5 = new Se(geometry, createAreaLightMaterial(20));
    light5.position.set(3.235, 11.486, -12.541);
    light5.scale.set(2.5, 2, 0.1);
    this.add(light5);
    const light6 = new Se(geometry, createAreaLightMaterial(100));
    light6.position.set(0, 20, 0);
    light6.scale.set(1, 0.1, 1);
    this.add(light6);
  }
  /**
   * Frees internal resources. This method should be called
   * when the environment is no longer required.
   */
  dispose() {
    const resources = /* @__PURE__ */ new Set();
    this.traverse((object) => {
      if (object.isMesh) {
        resources.add(object.geometry);
        resources.add(object.material);
      }
    });
    for (const resource of resources) {
      resource.dispose();
    }
  }
};
function createAreaLightMaterial(intensity) {
  const material = new il({
    color: 0,
    emissive: 16777215,
    emissiveIntensity: intensity
  });
  return material;
}

// remix.ts
var EMPTY_CONTENT_INSETS = { top: 0, right: 0, bottom: 0, left: 0 };
var finite = (n) => typeof n === "number" && Number.isFinite(n);
var nonnegative = (n) => finite(n) && n >= 0;
var validInsets = (v) => {
  if (!v || typeof v !== "object") return false;
  const i = v;
  return [i.top, i.right, i.bottom, i.left].every(nonnegative);
};
function isContentLayout(value) {
  if (!value || typeof value !== "object") return false;
  const v = value;
  return !!v.viewport && finite(v.viewport.width) && v.viewport.width > 0 && finite(v.viewport.height) && v.viewport.height > 0 && validInsets(v.safeAreaInset) && Array.isArray(v.exclusions) && v.exclusions.length <= 100 && v.exclusions.every((r) => !!r && typeof r.id === "string" && (r.kind === "control" || r.kind === "cutout") && [r.x, r.y, r.width, r.height].every(nonnegative));
}
function resolveContentLayout(info3, viewport) {
  const width = finite(viewport.width) && viewport.width > 0 ? viewport.width : 1;
  const height = finite(viewport.height) && viewport.height > 0 ? viewport.height : 1;
  const source = info3?.contentLayout;
  if (!isContentLayout(source)) return {
    viewport: { width, height },
    safeAreaInset: validInsets(info3?.contentSafeAreaInset) ? { ...info3.contentSafeAreaInset } : { ...EMPTY_CONTENT_INSETS },
    exclusions: []
  };
  const sx2 = width / source.viewport.width;
  const sy2 = height / source.viewport.height;
  return {
    viewport: { width, height },
    safeAreaInset: {
      top: source.safeAreaInset.top * sy2,
      right: source.safeAreaInset.right * sx2,
      bottom: source.safeAreaInset.bottom * sy2,
      left: source.safeAreaInset.left * sx2
    },
    exclusions: source.exclusions.map((r) => ({
      ...r,
      x: r.x * sx2,
      y: r.y * sy2,
      width: r.width * sx2,
      height: r.height * sy2
    }))
  };
}
function isContentRectSafe(rect, layout) {
  if (![rect.x, rect.y, rect.width, rect.height].every(finite) || rect.width <= 0 || rect.height <= 0) return false;
  const i = layout.safeAreaInset;
  if (rect.x < i.left || rect.y < i.top || rect.x + rect.width > layout.viewport.width - i.right || rect.y + rect.height > layout.viewport.height - i.bottom) return false;
  return !layout.exclusions.some((r) => rect.x < r.x + r.width && rect.x + rect.width > r.x && rect.y < r.y + r.height && rect.y + rect.height > r.y);
}
var NO_INSET = { top: 0, right: 0, bottom: 0, left: 0 };
var LOCAL_PLAYER = { id: "local", name: "Player", purchasedItems: [] };
var STANDALONE = {
  player: LOCAL_PLAYER,
  players: [LOCAL_PLAYER],
  viewContext: "full_screen",
  contentSafeAreaInset: NO_INSET,
  initialGameState: null
};
var LOCK_PRESS_MS = 5e3;
var GESTURES = ["pointerdown", "keydown", "touchend"];
var sdk = null;
var connecting = null;
var info = null;
var over = false;
var muted = false;
var levels = { master: 1, music: 1, sfx: 1 };
var graph = null;
var sound = null;
var usedChannels = /* @__PURE__ */ new Set();
var detachAudio = null;
var playAgainListeners = /* @__PURE__ */ new Set();
var contentLayoutListeners = /* @__PURE__ */ new Set();
var notifyContentLayout = () => {
  for (const listener of [...contentLayoutListeners]) listener(remix.contentLayout);
};
var muteListeners = /* @__PURE__ */ new Set();
function findSdk() {
  const host2 = window;
  return host2.RemixSDK ?? host2.FarcadeSDK ?? null;
}
function waitForSdk(timeoutMs = 2e3) {
  return new Promise((resolve) => {
    const deadline = performance.now() + timeoutMs;
    const poll = () => {
      const found = findSdk();
      if (found || performance.now() >= deadline) resolve(found);
      else requestAnimationFrame(poll);
    };
    poll();
  });
}
function applyInfo(next) {
  info = next;
  notifyContentLayout();
  const inset = next.contentSafeAreaInset ?? NO_INSET;
  for (const side of ["top", "right", "bottom", "left"])
    document.documentElement.style.setProperty(`--remix-safe-${side}`, `${inset[side]}px`);
}
function applyLevels() {
  if (!graph) return;
  const now = graph.context.currentTime;
  for (const [node, value] of [
    [graph.output, muted ? 0 : levels.master],
    [graph.music, levels.music],
    [graph.sfx, levels.sfx]
  ]) {
    node.gain.cancelScheduledValues(now);
    node.gain.setValueAtTime(node.gain.value, now);
    node.gain.linearRampToValueAtTime(value, now + 0.05);
  }
}
function setMuted(next) {
  const changed = next !== muted;
  muted = next;
  applyLevels();
  if (changed) for (const listener of [...muteListeners]) listener(next);
}
var advertising = false;
var advertised = null;
function advertiseAudio() {
  if (advertising) return;
  advertising = true;
  queueMicrotask(() => {
    advertising = false;
    const host2 = sdk?.audio;
    if (!sound || !host2) return;
    const channels = [...usedChannels];
    if (detachAudio && advertised === channels.join()) return;
    detachAudio?.();
    detachAudio = null;
    try {
      detachAudio = host2.attach({
        channels,
        apply(settings) {
          levels = { master: settings.master, music: settings.music, sfx: settings.sfx };
          setMuted(settings.muted);
        }
      });
      advertised = channels.join();
    } catch {
    }
  });
}
function attach(host2) {
  sdk = host2;
  host2.onGameInfo(applyInfo);
  host2.onToggleMute((data) => setMuted(data.isMuted));
  host2.onPlayAgain((data) => {
    over = false;
    for (const listener of [...playAgainListeners]) listener(data);
  });
  advertiseAudio();
  return host2.ready().then((answer) => {
    applyInfo(answer);
    return answer;
  });
}
var lastPressAt = Number.NEGATIVE_INFINITY;
var lockTarget = null;
var lockAttempt = null;
var lockPressed = false;
var standIn = false;
var announcedLock = false;
var cursorBefore = "";
var watching = false;
var lockListeners = /* @__PURE__ */ new Set();
var lookListeners = /* @__PURE__ */ new Set();
var reallyLocked = () => document.pointerLockElement != null;
var isLocked = () => reallyLocked() || standIn;
var userActive = () => navigator.userActivation?.isActive === true;
function announceLock() {
  const next = isLocked();
  if (next === announcedLock) return;
  announcedLock = next;
  for (const listener of [...lockListeners]) listener(next);
}
function endStandIn() {
  if (!standIn) return;
  standIn = false;
  if (lockTarget) lockTarget.style.cursor = cursorBefore;
  announceLock();
}
function askBrowser(target) {
  if (document.pointerLockElement === target) return Promise.resolve(true);
  return new Promise((resolve) => {
    const settle = (held) => {
      document.removeEventListener("pointerlockchange", onChange);
      document.removeEventListener("pointerlockerror", onError);
      resolve(held);
    };
    const onChange = () => settle(document.pointerLockElement === target);
    const onError = () => settle(false);
    document.addEventListener("pointerlockchange", onChange);
    document.addEventListener("pointerlockerror", onError);
    try {
      const answer = target.requestPointerLock();
      answer?.catch?.(() => settle(false));
    } catch {
      settle(false);
    }
  });
}
async function attemptLock(target) {
  lockTarget = target;
  if (await askBrowser(target)) return true;
  if (!lockPressed) return false;
  standIn = true;
  cursorBefore = target.style.cursor;
  target.style.cursor = "none";
  announceLock();
  return true;
}
function watchPointer() {
  if (watching) return;
  watching = true;
  document.addEventListener(
    "pointerdown",
    () => {
      lastPressAt = performance.now();
      if (standIn && lockTarget && !reallyLocked()) void askBrowser(lockTarget);
    },
    true
  );
  document.addEventListener("pointermove", (event) => {
    if (!isLocked() || event.movementX === 0 && event.movementY === 0) return;
    for (const listener of [...lookListeners]) listener(event.movementX, event.movementY);
  });
  document.addEventListener("pointerlockchange", () => {
    if (reallyLocked() && standIn && lockTarget) {
      standIn = false;
      lockTarget.style.cursor = cursorBefore;
    }
    announceLock();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") endStandIn();
  });
}
var sceneEditRead = false;
var sceneEdit = null;
var remix = {
  /** Connects on the first call; resolves with the host's game info (a stand-in when standalone). */
  ready() {
    if (!connecting) {
      watchPointer();
      window.addEventListener("resize", notifyContentLayout);
      const found = findSdk();
      connecting = found ? attach(found) : waitForSdk().then((late) => {
        if (late) return attach(late);
        applyInfo(STANDALONE);
        return STANDALONE;
      });
    }
    return connecting;
  },
  get info() {
    return info;
  },
  /**
   * CSS pixels to keep clear of the notch and home indicator. Also set as
   * --remix-safe-top/right/bottom/left on <html> for DOM HUDs; it can change
   * after boot, so read it when you place things rather than once.
   */
  get safeArea() {
    return info?.contentSafeAreaInset ?? NO_INSET;
  },
  /** Precise available space. Exclusions already include host padding; legacy hosts fall back to edge insets. */
  get contentLayout() {
    return resolveContentLayout(info, { width: window.innerWidth, height: window.innerHeight });
  },
  isUiRectSafe(rect) {
    return isContentRectSafe(rect, remix.contentLayout);
  },
  onContentLayout(listener) {
    contentLayoutListeners.add(listener);
    if (info) listener(remix.contentLayout);
    return () => contentLayoutListeners.delete(listener);
  },
  /** End the run. The first call per run counts; Play Again re-arms it. Level games pass the attempt. */
  gameOver(score, level2) {
    if (over) return;
    over = true;
    sdk?.singlePlayer.actions.gameOver(level2 ? { score, levelAttempt: level2 } : { score });
  },
  /** The host's Play Again, with the level to play in a level game. */
  onPlayAgain(listener) {
    playAgainListeners.add(listener);
    return () => playAgainListeners.delete(listener);
  },
  get muted() {
    return muted;
  },
  onMute(listener) {
    muteListeners.add(listener);
    return () => muteListeners.delete(listener);
  },
  /**
   * One AudioContext, made on first use. Connect music to `music`, other effects
   * to `sfx`, and anything else to `output`: all three follow the player's Sound
   * menu (Everything, Music, Game Sounds and Mute), so build no volume settings.
   */
  audio() {
    if (sound) return sound;
    const context = new AudioContext();
    const output = context.createGain();
    const music = context.createGain();
    const sfx = context.createGain();
    output.gain.value = muted ? 0 : levels.master;
    music.gain.value = levels.music;
    sfx.gain.value = levels.sfx;
    music.connect(output);
    sfx.connect(output);
    output.connect(context.destination);
    graph = { context, output, music, sfx };
    const channel = (name, node) => () => {
      if (!usedChannels.has(name)) {
        usedChannels.add(name);
        advertiseAudio();
      }
      return node;
    };
    const musicNode = channel("music", music);
    const sfxNode = channel("sfx", sfx);
    sound = {
      context,
      output,
      get music() {
        return musicNode();
      },
      get sfx() {
        return sfxNode();
      }
    };
    const resume = () => {
      if (context.state === "suspended" && !document.hidden) void context.resume();
    };
    for (const type of GESTURES) window.addEventListener(type, resume, true);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) void context.suspend();
      else resume();
    });
    advertiseAudio();
    return sound;
  },
  /** Persist progress a player would hate to lose; it returns as info.initialGameState. */
  saveState(state2) {
    sdk?.singlePlayer.actions.saveGameState({ gameState: state2 });
  },
  /**
   * Studio reloads the game after every code change while the creator plays. Register what
   * to carry across that reload - the player's place, inventory, the current wave - and the
   * new code restores it. Call once, after the first startRun; keep the snapshot JSON-plain.
   * A Restart, Play Again and published play start fresh: then nothing is restored.
   */
  keepPlace(hook) {
    const studio = globalThis.__remixStudio;
    studio?.keepPlace(hook, "game");
  },
  /**
   * The game's authored data (scene.edit.json), which the build embeds in the page so it can
   * change without the code changing. Null for a game that declares no editor. Read it at boot
   * and build from it; never import scene.edit.json (the build refuses it).
   */
  sceneEdit() {
    if (sceneEditRead) return sceneEdit;
    sceneEditRead = true;
    try {
      const text = document.getElementById("remix-scene-edit")?.textContent;
      const data = text ? JSON.parse(text) : null;
      if (data && typeof data.entities === "object" && typeof data.parameters === "object") {
        sceneEdit = { entities: data.entities ?? {}, parameters: data.parameters ?? {} };
      }
    } catch {
    }
    return sceneEdit;
  },
  /**
   * Let Studio change this object (or tunable) while the creator plays: a recolor or a new
   * speed lands without a reload. Use the id its scene.edit.json entry has. Does nothing
   * outside Studio. Returns a function that unregisters it; call it when the object goes.
   */
  editable(id2, editable) {
    const studio = globalThis.__remixStudio;
    return studio?.register?.(id2, editable) ?? (() => {
    });
  },
  liveWorld(adapter) {
    const studio = globalThis.__remixStudio;
    return studio?.registerWorld?.(adapter) ?? (() => {
    });
  },
  /** A buzz on phones; nothing on desktop. */
  haptic(type) {
    sdk?.singlePlayer.actions.hapticFeedback(type);
  },
  /**
   * Lock the pointer to `target` for mouse look; call it from a press. Resolves
   * true once locked — by the browser, or by this file standing in when an
   * embedded browser refuses a lock asked for from a press (look then rides
   * movementX, the cursor hides, Escape ends it). False with no press behind it.
   */
  async lockPointer(target) {
    watchPointer();
    if (isLocked()) return true;
    lockPressed ||= performance.now() - lastPressAt <= LOCK_PRESS_MS || userActive();
    lockAttempt ??= attemptLock(target).finally(() => {
      lockAttempt = null;
      lockPressed = false;
    });
    return lockAttempt;
  },
  unlockPointer() {
    if (reallyLocked()) document.exitPointerLock?.();
    else endStandIn();
  },
  get pointerLocked() {
    return isLocked();
  },
  onPointerLock(listener) {
    watchPointer();
    lockListeners.add(listener);
    return () => lockListeners.delete(listener);
  },
  /** Relative mouse motion in CSS pixels while the pointer is locked. */
  onLook(listener) {
    watchPointer();
    lookListeners.add(listener);
    return () => lookListeners.delete(listener);
  },
  /** The raw host SDK (remix.sdk?.realtime, ?.multiplayer, ?.leaderboards, ?.saves, ...); null when standalone. */
  get sdk() {
    return sdk;
  }
};

// systems/state.ts
function xpNeededFor(level2) {
  return 5 + (level2 - 1) * 4;
}
function createState() {
  return {
    phase: "playing",
    time: 0,
    runTime: 0,
    night: 1,
    intermission: 0,
    nightLength: 45,
    score: 0,
    kills: 0,
    level: 1,
    xp: 0,
    xpNeeded: xpNeededFor(1),
    hp: 4,
    maxHp: 4,
    speedMult: 1,
    bootsLevel: 0,
    sunLevel: 0,
    bellowsLevel: 0,
    echoLevel: 0,
    bossSpawned: false,
    bossKilled: false,
    victory: false,
    endless: false,
    emberTimer: 0,
    secretInvuln: 0,
    secretsFound: 0,
    ironHeartLevel: 0,
    lantern: { level: 1, radius: 3, damage: 1, cooldown: 0.9, timer: 0, evolved: false },
    blades: { owned: false, level: 0, count: 2, damage: 1, angle: 0, radius: 1.9, evolved: false },
    bell: { owned: false, level: 0, damage: 1, cooldown: 4, timer: 0, radius: 4, evolved: false },
    plague: { owned: false, level: 0, damage: 1, interval: 0.55, timer: 0, radius: 0.7, duration: 5, evolved: false }
  };
}

// systems/endless.ts
function toRoman(n) {
  if (n < 1) return "I";
  const table = [
    [1e3, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"]
  ];
  let out = "";
  let rest = Math.floor(n);
  for (const [value, numeral] of table) {
    while (rest >= value) {
      out += numeral;
      rest -= value;
    }
  }
  return out;
}
var BOSS_BASE = {
  ferryman: { hp: 45, speed: 1.15 },
  doge: { hp: 90, speed: 1.3 },
  shadow: { hp: 135, speed: 1.5 }
};
function bossHp(baseHp, cycle) {
  const x = baseHp * (1 + 0.25 * cycle);
  const f = Math.floor(x);
  const diff = x - f;
  if (diff < 0.5) return f;
  if (diff > 0.5) return f + 1;
  return f % 2 === 0 ? f : f + 1;
}
function bossForNight(night) {
  if (night < 2 || night % 2 !== 0) return null;
  const idx = night / 2 - 1;
  const cycle = Math.floor(idx / 3);
  const kindIdx = idx % 3;
  const kind = kindIdx === 0 ? "ferryman" : kindIdx === 1 ? "doge" : "shadow";
  const base = BOSS_BASE[kind];
  return {
    kind,
    cycle,
    hpMult: 1 + 0.25 * cycle,
    speedBonus: 0.05 * cycle,
    baseHp: base.hp,
    hp: bossHp(base.hp, cycle),
    speed: base.speed + 0.05 * cycle
  };
}
function resolveDawnChoice(state2, choice) {
  if (choice === "walk-on") {
    state2.endless = true;
    state2.victory = true;
    return "continue";
  }
  state2.victory = true;
  return "end";
}
function dawnOptions() {
  return [
    {
      id: "walk-on",
      title: "Walk On \u2014 Endless Night",
      desc: "Nights without end. The ladder climbs: harder foes, and no dawn to save you.",
      levelText: "ENDLESS",
      apply: () => {
      }
    },
    {
      id: "rest",
      title: "Rest at Dawn",
      desc: "End the run a victor. Your score stands as the dawn you earned.",
      levelText: "VICTORY",
      apply: () => {
      }
    }
  ];
}

// systems/input.ts
var Input = class {
  keys = /* @__PURE__ */ new Set();
  onKeyDown = (event) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) {
      event.preventDefault();
    }
    this.keys.add(event.key.toLowerCase());
  };
  onKeyUp = (event) => {
    this.keys.delete(event.key.toLowerCase());
  };
  onBlur = () => {
    this.keys.clear();
  };
  constructor() {
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
    window.addEventListener("blur", this.onBlur);
  }
  /** Normalised movement vector on the XZ plane. W/up = -z (up-screen). */
  moveVector() {
    let x = 0;
    let z = 0;
    if (this.keys.has("a") || this.keys.has("arrowleft")) x -= 1;
    if (this.keys.has("d") || this.keys.has("arrowright")) x += 1;
    if (this.keys.has("w") || this.keys.has("arrowup")) z -= 1;
    if (this.keys.has("s") || this.keys.has("arrowdown")) z += 1;
    if (x !== 0 && z !== 0) {
      const inv = 1 / Math.SQRT2;
      x *= inv;
      z *= inv;
    }
    return { x, z };
  }
  dispose() {
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
    window.removeEventListener("blur", this.onBlur);
  }
};

// systems/spawn.ts
var NIGHTS = [
  // Night 1: trickle, Shambler only — the verified numbers, unchanged.
  { intervalStart: 1.6, intervalEnd: 0.9, cap: 12, hpMult: 1, weights: [1, 0, 0], kindFrom: [0, 999, 999], eliteTimes: [] },
  // Night 2: + Stalker (from 8 s), denser.
  { intervalStart: 1.5, intervalEnd: 0.8, cap: 16, hpMult: 1.25, weights: [0.65, 0.35, 0], kindFrom: [0, 8, 999], eliteTimes: [] },
  // Night 3: + first elite (20 s) + Brute (from 12 s).
  { intervalStart: 1.4, intervalEnd: 0.75, cap: 18, hpMult: 1.5, weights: [0.5, 0.3, 0.2], kindFrom: [0, 0, 12], eliteTimes: [20] },
  // Night 4: dense — two elites.
  { intervalStart: 1.2, intervalEnd: 0.6, cap: 20, hpMult: 1.75, weights: [0.4, 0.35, 0.25], kindFrom: [0, 0, 0], eliteTimes: [15, 35] },
  // Night 5: fast + tank.
  { intervalStart: 1, intervalEnd: 0.55, cap: 20, hpMult: 2, weights: [0.35, 0.4, 0.25], kindFrom: [0, 0, 0], eliteTimes: [10, 30] },
  // Night 6: maximum — three elites.
  { intervalStart: 0.9, intervalEnd: 0.5, cap: 22, hpMult: 2.25, weights: [0.3, 0.4, 0.3], kindFrom: [0, 0, 0], eliteTimes: [8, 22, 36] },
  // Night 7: endless begins — cap frozen at 22, hpMult climbs.
  { intervalStart: 0.9, intervalEnd: 0.5, cap: 22, hpMult: 2.5, weights: [0.25, 0.4, 0.35], kindFrom: [0, 0, 0], eliteTimes: [8, 22, 36] },
  // Night 8: + Ferryman (boss cycle 1).
  { intervalStart: 0.9, intervalEnd: 0.5, cap: 22, hpMult: 2.75, weights: [0.2, 0.4, 0.4], kindFrom: [0, 0, 0], eliteTimes: [8, 22, 36] },
  // Night 9.
  { intervalStart: 0.9, intervalEnd: 0.5, cap: 22, hpMult: 3, weights: [0.2, 0.4, 0.4], kindFrom: [0, 0, 0], eliteTimes: [8, 22, 36] },
  // Night 10: + Doge (boss cycle 1).
  { intervalStart: 0.9, intervalEnd: 0.5, cap: 22, hpMult: 3.25, weights: [0.2, 0.4, 0.4], kindFrom: [0, 0, 0], eliteTimes: [8, 22, 36] },
  // Night 11: hpMult soft-cap 3.5.
  { intervalStart: 0.9, intervalEnd: 0.5, cap: 22, hpMult: 3.5, weights: [0.2, 0.4, 0.4], kindFrom: [0, 0, 0], eliteTimes: [8, 22, 36] },
  // Night 12: + Shadow (boss cycle 1). Nights 13+ reuse this row.
  { intervalStart: 0.9, intervalEnd: 0.5, cap: 22, hpMult: 3.5, weights: [0.2, 0.4, 0.4], kindFrom: [0, 0, 0], eliteTimes: [8, 22, 36] }
];
function nightRow(night) {
  return NIGHTS[Math.min(Math.max(night, 1), 12) - 1];
}
var SpawnDirector = class {
  timer = 0;
  eliteIdx = 0;
  lastTime = 0;
  /** Resets spawn timers and elite schedule for a fresh night or run. */
  reset() {
    this.timer = 0;
    this.eliteIdx = 0;
    this.lastTime = 0;
  }
  update(dt, time, nightLength, night, alive, bounds, spawnAt) {
    if (time < this.lastTime) {
      this.reset();
    }
    this.lastTime = time;
    const row = nightRow(night);
    if (alive >= row.cap) return;
    this.timer -= dt;
    if (this.timer > 0) return;
    const t = Math.min(time / nightLength, 1);
    this.timer = row.intervalStart - (row.intervalStart - row.intervalEnd) * t;
    const side = Math.floor(Math.random() * 4);
    let x = 0;
    let z = 0;
    if (side === 0) {
      x = bounds.minX + Math.random() * (bounds.maxX - bounds.minX);
      z = bounds.minZ;
    } else if (side === 1) {
      x = bounds.minX + Math.random() * (bounds.maxX - bounds.minX);
      z = bounds.maxZ;
    } else if (side === 2) {
      x = bounds.minX;
      z = bounds.minZ + Math.random() * (bounds.maxZ - bounds.minZ);
    } else {
      x = bounds.maxX;
      z = bounds.minZ + Math.random() * (bounds.maxZ - bounds.minZ);
    }
    if (this.eliteIdx < row.eliteTimes.length && time >= row.eliteTimes[this.eliteIdx] && time < nightLength - 3) {
      this.eliteIdx += 1;
      spawnAt(x, z, "elite", Math.round(40 * row.hpMult), 1.1);
      return;
    }
    const roll = Math.random();
    let kind = "shambler";
    let acc = 0;
    const kinds = ["shambler", "stalker", "brute"];
    for (let i = 0; i < 3; i++) {
      if (time < row.kindFrom[i]) continue;
      acc += row.weights[i];
      if (roll < acc) {
        kind = kinds[i];
        break;
      }
    }
    const ramp = time >= 30 ? 2 : time >= 15 ? 1 : 0;
    let hp2 = 3;
    let speed = 1.6 + time * 5e-3;
    if (kind === "stalker") {
      hp2 = 2;
      speed = 2.6 + 0.05 * (night - 1);
    } else if (kind === "brute") {
      hp2 = 10;
      speed = 1;
    }
    hp2 = Math.round((hp2 + ramp) * row.hpMult);
    if (kind === "shambler") speed += 0.1 * (night - 1);
    spawnAt(x, z, kind, hp2, speed);
  }
};

// objects/materials.ts
var matClothDark = new Vr({ color: 1451051, roughness: 0.9 });
var matRemyTeal = new Vr({ color: 861740, roughness: 0.85 });
var matHoodDark = new Vr({ color: 1054752, roughness: 0.92 });
var matRemyLime = new Vr({
  color: 8319510,
  emissive: 2513924,
  emissiveIntensity: 0.35,
  roughness: 0.45
});
var matOutlineBlack = new Vr({ color: 592912, roughness: 0.95 });
var matScarfTeal = new Vr({ color: 1997434, roughness: 0.78 });
var matScarfDark = new Vr({ color: 1331796, roughness: 0.85 });
var matGold = new Vr({
  color: 14923863,
  roughness: 0.28,
  metalness: 0.92,
  emissive: 3876870,
  emissiveIntensity: 0.35
});
var matBrass = new Vr({
  color: 10254386,
  roughness: 0.32,
  metalness: 0.85,
  emissive: 2760197,
  emissiveIntensity: 0.6
});
var matLanternCore = new Vr({
  color: 16762477,
  emissive: 16757575,
  emissiveIntensity: 3.4
});
var matGhostLantern = new Vr({
  color: 8322272,
  emissive: 3006640,
  emissiveIntensity: 3
});
var matShadowLantern = new Vr({
  color: 12616956,
  emissive: 8266446,
  emissiveIntensity: 3.2
});
var matMaskPorcelain = new Vr({
  color: 16052196,
  roughness: 0.35,
  metalness: 0.08
});
var matMaskPale = new Vr({ color: 15130577, roughness: 0.5 });
var matMaskCracked = new Vr({ color: 13945784, roughness: 0.72 });
var matStalkerCloth = new Vr({ color: 3873065, roughness: 0.9 });
var matBruteCloth = new Vr({ color: 2240550, roughness: 0.9 });
var matEliteCrimson = new Vr({
  color: 8001058,
  roughness: 0.45,
  metalness: 0.35
});
var matDogeCrimson = new Vr({ color: 7214112, roughness: 0.8 });
var matShadowCloak = new Vr({ color: 1248543, roughness: 0.92 });
var matFerrymanTattered = new Vr({ color: 1581340, roughness: 0.96 });
var matBonePale = new Vr({ color: 14210501, roughness: 0.65 });
var matErmine = new Vr({ color: 15788764, roughness: 0.88 });
var matStoneLight = new Vr({ color: 9410467, roughness: 0.85 });
var matStoneDark = new Vr({ color: 5134441, roughness: 0.9 });
var matPalazzoWarm = new Vr({ color: 10255192, roughness: 0.88 });
var matPalazzoTerra = new Vr({ color: 9393734, roughness: 0.88 });
var matPalazzoCream = new Vr({ color: 12098936, roughness: 0.88 });
var matWoodDark = new Vr({ color: 4863267, roughness: 0.85 });
var matWaxSealCrimson = new Vr({
  color: 9051180,
  roughness: 0.42,
  metalness: 0.15,
  emissive: 3868432,
  emissiveIntensity: 0.5
});
var matCipherCyan = new Vr({
  color: 3003583,
  emissive: 889992,
  emissiveIntensity: 2.6,
  roughness: 0.25,
  metalness: 0.5
});
var matCipherViolet = new Vr({
  color: 11032055,
  emissive: 7020968,
  emissiveIntensity: 2.5,
  roughness: 0.3
});
var matWater = new Vr({
  color: 1454646,
  roughness: 0.15,
  metalness: 0.72,
  emissive: 530200,
  emissiveIntensity: 0.9
});
var matCanalWater = new Vr({
  color: 1454646,
  roughness: 0.14,
  metalness: 0.75,
  emissive: 530200,
  emissiveIntensity: 0.9
});
matCanalWater.onBeforeCompile = (shader) => {
  shader.uniforms.uTime = { value: 0 };
  matCanalWater.userData.shader = shader;
  shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vCanalWorldPos;").replace(
    "#include <worldpos_vertex>",
    "#include <worldpos_vertex>\nvCanalWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;"
  );
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <common>",
    `#include <common>
varying vec3 vCanalWorldPos;
uniform float uTime;
float canalRipple(vec2 p, float t) {
  float a = sin(p.x * 0.9 + t * 0.7) * sin(p.y * 2.1 - t * 1.1);
  float b = sin((p.x + p.y) * 1.4 + t * 0.45);
  return a + 0.6 * b;
}`
  ).replace(
    "#include <color_fragment>",
    `#include <color_fragment>
{
  float ripple = canalRipple(vCanalWorldPos.xz, uTime) * 0.5;
  diffuseColor.rgb *= 1.0 + ripple * 0.08;
}`
  ).replace(
    "#include <emissivemap_fragment>",
    `#include <emissivemap_fragment>
{
  float band = sin(vCanalWorldPos.x * 0.35 - uTime * 0.12) * 0.5 + 0.5;
  float breakup = sin(vCanalWorldPos.z * 1.7 + uTime * 0.05) * 0.5 + 0.5;
  float gold = smoothstep(0.60, 0.92, band * 0.75 + breakup * 0.25);
  totalEmissiveRadiance += vec3(0.890, 0.722, 0.341) * gold * 0.26;
  float fres = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
  totalEmissiveRadiance += vec3(0.10, 0.18, 0.18) * fres * 0.48;
}`
  );
};
function setCanalTime(t) {
  const shader = matCanalWater.userData.shader;
  if (shader?.uniforms.uTime) shader.uniforms.uTime.value = t;
}
var matEyes = new Ln({ color: 16771496 });
var matEyesRed = new Ln({ color: 16722492 });
var matEyesViolet = new Ln({ color: 12616956 });
var matEyeSocket = new Vr({ color: 592656, roughness: 1 });
function buildFiligreeTexture(bgHex, strokeHex) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = strokeHex;
  ctx.lineWidth = 4;
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(128, 70);
    ctx.scale(dir, 1);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(45, -15, 75, 25, 35, 55);
    ctx.bezierCurveTo(10, 72, 55, 105, 18, 130);
    ctx.bezierCurveTo(6, 138, 2, 155, 0, 165);
    ctx.stroke();
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(12, 22);
    ctx.bezierCurveTo(55, 18, 62, 65, 22, 82);
    ctx.stroke();
    ctx.restore();
  }
  ctx.lineWidth = 5;
  ctx.strokeRect(10, 226, 236, 18);
  for (let x = 22; x < 230; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 226);
    ctx.lineTo(x + 14, 244);
    ctx.lineTo(x + 28, 226);
    ctx.stroke();
  }
  const tex = new Th(canvas);
  tex.userData.shared = true;
  return tex;
}
var matRemyCapeFiligree = new Vr({
  map: buildFiligreeTexture("#0d262c", "#e3b857"),
  roughness: 0.8
});
var matDogeCapeFiligree = new Vr({
  map: buildFiligreeTexture("#6e1420", "#f3ca64"),
  roughness: 0.75
});
var matShadowCapeFiligree = new Vr({
  map: buildFiligreeTexture("#130d1f", "#a855f7"),
  roughness: 0.85
});
for (const m of [
  matClothDark,
  matRemyTeal,
  matHoodDark,
  matRemyLime,
  matOutlineBlack,
  matScarfTeal,
  matScarfDark,
  matGold,
  matBrass,
  matLanternCore,
  matGhostLantern,
  matShadowLantern,
  matMaskPorcelain,
  matMaskPale,
  matMaskCracked,
  matStalkerCloth,
  matBruteCloth,
  matEliteCrimson,
  matDogeCrimson,
  matShadowCloak,
  matFerrymanTattered,
  matBonePale,
  matErmine,
  matStoneLight,
  matStoneDark,
  matPalazzoWarm,
  matPalazzoTerra,
  matPalazzoCream,
  matWoodDark,
  matWaxSealCrimson,
  matCipherCyan,
  matCipherViolet,
  matWater,
  matCanalWater,
  matEyes,
  matEyesRed,
  matEyesViolet,
  matEyeSocket,
  matRemyCapeFiligree,
  matDogeCapeFiligree,
  matShadowCapeFiligree
]) {
  m.userData.shared = true;
}
var glowTexture = null;
function getGlowTexture() {
  if (glowTexture) return glowTexture;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("glow texture: no 2d context");
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.5)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  glowTexture = new Th(canvas);
  glowTexture.userData.shared = true;
  return glowTexture;
}
function makeGlowSprite(color, scale, opacity) {
  const material = new br({
    map: getGlowTexture(),
    color,
    transparent: true,
    opacity,
    blending: Au,
    depthWrite: false
  });
  const sprite = new vo(material);
  sprite.scale.setScalar(scale);
  return sprite;
}
function latheGeometry(profile, segments = 24) {
  const points = profile.map(([x, y]) => new Q(x, y));
  const geo = new Wo(points, segments);
  geo.userData.shared = true;
  return geo;
}

// systems/weapons.ts
var stilettoBladeShape = new Ki();
stilettoBladeShape.moveTo(0, 0.54);
stilettoBladeShape.lineTo(0.072, 0.08);
stilettoBladeShape.lineTo(0.036, -0.02);
stilettoBladeShape.lineTo(-0.036, -0.02);
stilettoBladeShape.lineTo(-0.072, 0.08);
stilettoBladeShape.closePath();
var geoStilettoBlade = new Go(stilettoBladeShape, {
  depth: 0.022,
  bevelEnabled: true,
  bevelThickness: 8e-3,
  bevelSize: 8e-3,
  bevelSegments: 2
});
geoStilettoBlade.center();
geoStilettoBlade.rotateX(Math.PI / 2);
var geoCrossguard = new Ji(0.34, 0.036, 0.055);
var geoHilt = new wr(0.024, 0.028, 0.18, 10);
geoHilt.rotateX(Math.PI / 2);
var geoPommel = new Or(0.046, 0);
var geoTempestOrbitRing = new Xo(0.96, 1, 64);
geoTempestOrbitRing.rotateX(-Math.PI / 2);
var geoPulse = new Xo(0.89, 1, 56);
geoPulse.rotateX(-Math.PI / 2);
var flareShape = new Ki();
var RAYS = 12;
for (let i = 0; i < RAYS * 2; i++) {
  const angle = i / (RAYS * 2) * Math.PI * 2;
  const r = i % 2 === 0 ? 1 : 0.72;
  const x = Math.cos(angle) * r;
  const y = Math.sin(angle) * r;
  if (i === 0) flareShape.moveTo(x, y);
  else flareShape.lineTo(x, y);
}
flareShape.closePath();
var flareHole = new $i();
flareHole.absarc(0, 0, 0.58, 0, Math.PI * 2, true);
flareShape.holes.push(flareHole);
var geoSolarFlare = new qo(flareShape);
geoSolarFlare.rotateX(-Math.PI / 2);
var geoBellBody = latheGeometry(
  [
    [1e-3, 0],
    [0.24, 0],
    [0.28, 0.04],
    [0.25, 0.12],
    [0.2, 0.24],
    [0.16, 0.32],
    [0.1, 0.38],
    [0.13, 0.42],
    [1e-3, 0.46]
  ],
  20
);
var geoBellYoke = new Ji(0.34, 0.06, 0.08);
var geoBellClapper = new Br(0.055, 10, 8);
var geoBellCrown = new Zo(0.06, 0.016, 8, 16);
var geoBellRingOuter = new Xo(0.84, 1, 56);
geoBellRingOuter.rotateX(-Math.PI / 2);
var geoBellRingInner = new Xo(0.66, 0.72, 56);
geoBellRingInner.rotateX(-Math.PI / 2);
var puddleShape = new Ki();
var PUDDLE_PTS = 24;
for (let i = 0; i < PUDDLE_PTS; i++) {
  const a = i / PUDDLE_PTS * Math.PI * 2;
  const wobble = 0.92 + 0.08 * Math.sin(a * 3) + 0.04 * Math.cos(a * 5);
  const x = Math.cos(a) * wobble;
  const y = Math.sin(a) * wobble;
  if (i === 0) puddleShape.moveTo(x, y);
  else puddleShape.lineTo(x, y);
}
puddleShape.closePath();
var geoPuddleBase = new qo(puddleShape);
geoPuddleBase.rotateX(-Math.PI / 2);
var geoPuddleInnerRing = new Xo(0.55, 0.72, 24);
geoPuddleInnerRing.rotateX(-Math.PI / 2);
var geoBubble = new Br(0.06, 8, 6);
var geoEmberDiamond = new Or(0.18, 0);
var geoEmberTail = new Cr(0.11, 0.52, 8);
geoEmberTail.rotateX(-Math.PI / 2);
var geoProjectileRing = new Zo(0.22, 0.022, 6, 18);
var matBladeSteel = new Vr({
  color: 14476012,
  roughness: 0.22,
  metalness: 0.9
});
var matTempestSteel = new Vr({
  color: 9692671,
  roughness: 0.18,
  metalness: 0.86,
  emissive: 1926028,
  emissiveIntensity: 0.85
});
var matHiltVelvet = new Vr({
  color: 2756888,
  roughness: 0.72,
  metalness: 0.1
});
var matGemCrimson = new Vr({
  color: 12066104,
  emissive: 5376020,
  emissiveIntensity: 0.55,
  roughness: 0.22
});
var matGemTempest = new Vr({
  color: 3725055,
  emissive: 818088,
  emissiveIntensity: 1.05,
  roughness: 0.16
});
var matTempestWake = new Ln({
  color: 6211832,
  transparent: true,
  opacity: 0.26,
  side: Un,
  depthWrite: false
});
var matPulse = new Ln({
  color: 16758861,
  transparent: true,
  opacity: 0.44,
  side: Un,
  depthWrite: false
});
var matFlarePulse = new Ln({
  color: 16771496,
  transparent: true,
  opacity: 0.72,
  side: Un,
  depthWrite: false
});
var matBellRing = new Ln({
  color: 14927205,
  transparent: true,
  opacity: 0.62,
  side: Un,
  depthWrite: false
});
var matDawnRing = new Ln({
  color: 16769704,
  transparent: true,
  opacity: 0.84,
  side: Un,
  depthWrite: false
});
var matBellYoke = new Vr({
  color: 3875862,
  roughness: 0.75,
  metalness: 0.1
});
var matPuddle = new Ln({
  color: 6128179,
  transparent: true,
  opacity: 0.52,
  side: Un,
  depthWrite: false
});
var matPuddleVein = new Ln({
  color: 9356361,
  transparent: true,
  opacity: 0.45,
  side: Un,
  depthWrite: false
});
var matBubble = new Ln({
  color: 10410325,
  transparent: true,
  opacity: 0.65
});
var matEmberProjectile = new Vr({
  color: 16763504,
  emissive: 16749604,
  emissiveIntensity: 1.55,
  roughness: 0.24
});
var matSolarProjectile = new Vr({
  color: 16774084,
  emissive: 16765527,
  emissiveIntensity: 1.95,
  roughness: 0.18
});
var matProjectileTrail = new Ln({
  color: 16758861,
  transparent: true,
  opacity: 0.48,
  blending: Au,
  depthWrite: false
});
var matTempestTrail = new Ln({
  color: 6211832,
  transparent: true,
  opacity: 0.55,
  blending: Au,
  depthWrite: false
});
for (const g of [
  geoStilettoBlade,
  geoCrossguard,
  geoHilt,
  geoPommel,
  geoTempestOrbitRing,
  geoPulse,
  geoSolarFlare,
  geoBellBody,
  geoBellYoke,
  geoBellClapper,
  geoBellCrown,
  geoBellRingOuter,
  geoBellRingInner,
  geoPuddleBase,
  geoPuddleInnerRing,
  geoBubble,
  geoEmberDiamond,
  geoEmberTail,
  geoProjectileRing
]) {
  g.userData.shared = true;
}
for (const m of [
  matBladeSteel,
  matTempestSteel,
  matHiltVelvet,
  matGemCrimson,
  matGemTempest,
  matTempestWake,
  matPulse,
  matFlarePulse,
  matBellRing,
  matDawnRing,
  matBellYoke,
  matPuddle,
  matPuddleVein,
  matBubble,
  matEmberProjectile,
  matSolarProjectile,
  matProjectileTrail,
  matTempestTrail
]) {
  m.userData.shared = true;
}
function areaMult(state2) {
  return 1 + 0.08 * state2.sunLevel;
}
function damageBonus(state2) {
  return state2.sunLevel;
}
function cdrMult(state2) {
  return Math.max(0.6, 1 - 0.08 * state2.bellowsLevel);
}
function emberMult(state2) {
  return state2.emberTimer > 0 ? 1.5 : 1;
}
var MAX_PUDDLES = 10;
var RING_LIFE = 0.6;
var PUDDLE_TICK = 0.8;
var Weapons = class _Weapons {
  parent;
  onPulse = null;
  bladeGroups = [];
  bladeStyle = "normal";
  tempestWakeMesh = null;
  pulses = [];
  projectiles = [];
  throwTimer = 0;
  bellGroup = null;
  bellClapper = null;
  bellSwing = 0;
  rings = [];
  pendingRings = [];
  puddles = [];
  lastPos = new C();
  constructor(parent) {
    this.parent = parent;
    for (let i = 0; i < MAX_PUDDLES; i++) {
      const group = new fi();
      group.visible = false;
      group.position.y = 0.055;
      const baseMat = matPuddle.clone();
      const baseMesh = new Se(geoPuddleBase, baseMat);
      group.add(baseMesh);
      const veinMat = matPuddleVein.clone();
      const veinMesh = new Se(geoPuddleInnerRing, veinMat);
      veinMesh.position.y = 5e-3;
      group.add(veinMesh);
      const bubbleMat = matBubble.clone();
      const bubbles = [];
      for (let b = 0; b < 3; b++) {
        const bubble = new Se(geoBubble, bubbleMat);
        const angle = b / 3 * Math.PI * 2 + 0.5;
        bubble.position.set(Math.cos(angle) * 0.42, 0.03, Math.sin(angle) * 0.42);
        group.add(bubble);
        bubbles.push(bubble);
      }
      this.parent.add(group);
      this.puddles.push({
        group,
        baseMat,
        veinMesh,
        veinMat,
        bubbles,
        bubbleMat,
        active: false,
        age: 0,
        duration: 0,
        radius: 0,
        nextTick: 0,
        baseOpacity: 0.52
      });
    }
  }
  createStilettoMesh(tempest) {
    const dagger = new fi();
    const blade = new Se(
      geoStilettoBlade,
      tempest ? matTempestSteel : matBladeSteel
    );
    blade.position.z = 0.24;
    dagger.add(blade);
    const guard = new Se(geoCrossguard, matGold);
    guard.position.z = -0.02;
    dagger.add(guard);
    const hilt = new Se(geoHilt, matHiltVelvet);
    hilt.position.z = -0.12;
    dagger.add(hilt);
    const pommel = new Se(
      geoPommel,
      tempest ? matGemTempest : matGemCrimson
    );
    pommel.position.z = -0.23;
    dagger.add(pommel);
    return dagger;
  }
  /**
   * Ranged projectiles only auto-aim at enemies the player can SEE.
   * Fog hides every regular enemy beyond LIGHT_RADIUS + 1.5 = 7.0
   * (game-main.ts LIGHT_RADIUS = 5.5; objects/enemy.ts applyFog).
   * Keep this in sync if LIGHT_RADIUS changes. The boss is always
   * visible by design, so it keeps the weapon's full maxRange.
   */
  static VISIBLE_RANGE = 7;
  /**
   * Finds the nearest living target for auto-aimed ranged projectiles.
   * Regular enemies only within VISIBLE_RANGE (they are invisible in
   * the fog beyond it); the boss within maxRange (always visible).
   */
  findNearestTarget(origin, enemies2, boss2, maxRange = 16) {
    let best = null;
    let bestDistSq = Infinity;
    const visibleSq = _Weapons.VISIBLE_RANGE * _Weapons.VISIBLE_RANGE;
    for (const enemy of enemies2) {
      if (enemy.dead) continue;
      const dx2 = enemy.group.position.x - origin.x;
      const dz = enemy.group.position.z - origin.z;
      const d2 = dx2 * dx2 + dz * dz;
      if (d2 < visibleSq && d2 < bestDistSq) {
        bestDistSq = d2;
        best = enemy;
      }
    }
    if (boss2 && !boss2.dead) {
      const dx2 = boss2.group.position.x - origin.x;
      const dz = boss2.group.position.z - origin.z;
      const d2 = dx2 * dx2 + dz * dz;
      if (d2 < maxRange * maxRange && d2 < bestDistSq) {
        best = boss2;
      }
    }
    return best;
  }
  /** Spawns a stylized ranged projectile (Lantern Ember Bolt, Solar Lance, Thrown Stiletto, or Harmonic Bell Orb). */
  spawnProjectile(origin, angle, speed, damage, kind, pierce = 1) {
    const group = new fi();
    group.position.set(
      origin.x + Math.sin(angle) * 0.65,
      0.88,
      origin.z + Math.cos(angle) * 0.65
    );
    group.rotation.y = angle;
    if (kind === "stiletto" || kind === "tempest") {
      const dagger = this.createStilettoMesh(kind === "tempest");
      dagger.scale.setScalar(kind === "tempest" ? 1.25 : 1.05);
      group.add(dagger);
      const wake = new Se(
        geoEmberTail,
        kind === "tempest" ? matTempestTrail : matProjectileTrail
      );
      wake.position.z = -0.35;
      group.add(wake);
    } else {
      const matCore2 = kind === "solar" ? matSolarProjectile : kind === "bell" ? matGold : matEmberProjectile;
      const core = new Se(geoEmberDiamond, matCore2);
      core.scale.setScalar(kind === "solar" ? 1.32 : 1);
      group.add(core);
      const tail = new Se(geoEmberTail, matProjectileTrail);
      tail.position.z = -0.28;
      tail.scale.setScalar(kind === "solar" ? 1.28 : 1);
      group.add(tail);
      const ring = new Se(geoProjectileRing, matGold);
      ring.rotation.x = Math.PI / 2;
      ring.scale.setScalar(kind === "solar" ? 1.25 : 0.9);
      group.add(ring);
    }
    this.parent.add(group);
    this.projectiles.push({
      group,
      vel: new C(Math.sin(angle) * speed, 0, Math.cos(angle) * speed),
      age: 0,
      maxAge: 1.5,
      damage,
      radius: kind === "solar" ? 0.68 : 0.52,
      pierce,
      spin: kind === "stiletto" || kind === "tempest" ? 18 : 6,
      hit: /* @__PURE__ */ new Set()
    });
  }
  updateProjectiles(dt, enemies2, boss2, killed) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i];
      proj.age += dt;
      proj.group.position.addScaledVector(proj.vel, dt);
      proj.group.children[0].rotation.z += dt * proj.spin;
      let remove = proj.age >= proj.maxAge;
      if (!remove) {
        const px2 = proj.group.position.x;
        const pz = proj.group.position.z;
        for (const enemy of enemies2) {
          if (enemy.dead || proj.hit.has(enemy)) continue;
          const dx2 = enemy.group.position.x - px2;
          const dz = enemy.group.position.z - pz;
          const hitR = proj.radius + 0.45;
          if (dx2 * dx2 + dz * dz <= hitR * hitR) {
            proj.hit.add(enemy);
            if (enemy.takeDamage(proj.damage)) killed.push(enemy);
            proj.pierce -= 1;
            if (proj.pierce <= 0) {
              remove = true;
              break;
            }
          }
        }
        if (!remove && boss2 && !boss2.dead && !proj.hit.has(boss2)) {
          const dx2 = boss2.group.position.x - px2;
          const dz = boss2.group.position.z - pz;
          const hitR = proj.radius + 0.95;
          if (dx2 * dx2 + dz * dz <= hitR * hitR) {
            proj.hit.add(boss2);
            if (boss2.takeDamage(proj.damage)) killed.push(boss2);
            proj.pierce -= 1;
            if (proj.pierce <= 0) remove = true;
          }
        }
      }
      if (remove) {
        this.parent.remove(proj.group);
        this.projectiles.splice(i, 1);
      }
    }
  }
  /** Rebuilds the Venetian stiletto meshes when count or evolution style changes. */
  syncBlades(state2) {
    const style = state2.blades.evolved ? "tempest" : "normal";
    const want = state2.blades.owned ? state2.blades.evolved ? 4 : state2.blades.count + state2.echoLevel : 0;
    if (style !== this.bladeStyle) {
      this.bladeStyle = style;
      for (const blade of this.bladeGroups) this.parent.remove(blade);
      this.bladeGroups.length = 0;
    }
    const bladeScale = (style === "tempest" ? 1.45 : 1) * (state2.blades.level >= 5 ? 1.25 : 1);
    while (this.bladeGroups.length < want) {
      const blade = this.createStilettoMesh(style === "tempest");
      this.bladeGroups.push(blade);
      this.parent.add(blade);
    }
    while (this.bladeGroups.length > want) {
      const blade = this.bladeGroups.pop();
      if (blade) this.parent.remove(blade);
    }
    for (const blade of this.bladeGroups) blade.scale.setScalar(bladeScale);
    if (state2.blades.owned && style === "tempest") {
      if (!this.tempestWakeMesh) {
        this.tempestWakeMesh = new Se(geoTempestOrbitRing, matTempestWake);
        this.tempestWakeMesh.position.y = 0.78;
        this.parent.add(this.tempestWakeMesh);
      }
    } else if (this.tempestWakeMesh) {
      this.parent.remove(this.tempestWakeMesh);
      this.tempestWakeMesh = null;
    }
  }
  /** Creates (or removes) the ornate Venetian brass bell above the player. */
  syncBell(state2) {
    if (state2.bell.owned && !this.bellGroup) {
      const group = new fi();
      const body = new Se(geoBellBody, matGold);
      body.castShadow = true;
      group.add(body);
      const yoke = new Se(geoBellYoke, matBellYoke);
      yoke.position.y = 0.44;
      group.add(yoke);
      const crown = new Se(geoBellCrown, matGold);
      crown.position.y = 0.49;
      group.add(crown);
      const clapper = new Se(geoBellClapper, matGold);
      clapper.position.y = 0.04;
      group.add(clapper);
      this.bellClapper = clapper;
      this.bellGroup = group;
      this.parent.add(group);
    } else if (!state2.bell.owned && this.bellGroup) {
      this.parent.remove(this.bellGroup);
      this.bellGroup = null;
      this.bellClapper = null;
    }
  }
  spawnPulse(playerPos, radius, flare = false) {
    const geo = flare ? geoSolarFlare : geoPulse;
    const mat = (flare ? matFlarePulse : matPulse).clone();
    const mesh = new Se(geo, mat);
    mesh.position.set(playerPos.x, 0.07, playerPos.z);
    mesh.scale.setScalar(0.2);
    this.parent.add(mesh);
    this.pulses.push({
      mesh,
      age: 0,
      radius,
      baseOpacity: flare ? 0.72 : 0.44,
      isFlare: flare
    });
  }
  updatePulses(dt) {
    for (let i = this.pulses.length - 1; i >= 0; i--) {
      const pulse = this.pulses[i];
      pulse.age += dt;
      const t = pulse.age / 0.45;
      if (t >= 1) {
        this.parent.remove(pulse.mesh);
        pulse.mesh.material.dispose();
        this.pulses.splice(i, 1);
        continue;
      }
      const ease = 1 - (1 - t) * (1 - t);
      pulse.mesh.scale.setScalar(0.2 + ease * pulse.radius);
      if (pulse.isFlare) {
        pulse.mesh.rotation.y += dt * 1.8;
      }
      ;
      pulse.mesh.material.opacity = pulse.baseOpacity * (1 - t);
    }
  }
  spawnBellRing(cx2, cz, radius, damage, dawn = false) {
    const group = new fi();
    group.position.set(cx2, 0.08, cz);
    group.scale.setScalar(0.2);
    const outerMat = (dawn ? matDawnRing : matBellRing).clone();
    const innerMat = (dawn ? matDawnRing : matBellRing).clone();
    const baseOpacity = dawn ? 0.84 : 0.62;
    const outerMesh = new Se(geoBellRingOuter, outerMat);
    const innerMesh = new Se(geoBellRingInner, innerMat);
    innerMesh.position.y = 5e-3;
    group.add(outerMesh, innerMesh);
    this.parent.add(group);
    this.rings.push({
      group,
      outerMat,
      innerMat,
      age: 0,
      radius,
      damage,
      cx: cx2,
      cz,
      baseOpacity,
      hit: /* @__PURE__ */ new Set()
    });
    this.bellSwing = 1;
  }
  damageInRing(ring, enemies2, boss2, killed) {
    const r = 0.2 + ring.age / RING_LIFE * ring.radius;
    for (const enemy of enemies2) {
      if (enemy.dead || ring.hit.has(enemy)) continue;
      const dx2 = enemy.group.position.x - ring.cx;
      const dz = enemy.group.position.z - ring.cz;
      if (Math.abs(Math.sqrt(dx2 * dx2 + dz * dz) - r) < 0.65) {
        ring.hit.add(enemy);
        if (enemy.takeDamage(ring.damage)) killed.push(enemy);
      }
    }
    if (boss2 && !boss2.dead && !ring.hit.has(boss2)) {
      const dx2 = boss2.group.position.x - ring.cx;
      const dz = boss2.group.position.z - ring.cz;
      if (Math.abs(Math.sqrt(dx2 * dx2 + dz * dz) - r) < 1.05) {
        ring.hit.add(boss2);
        if (boss2.takeDamage(ring.damage)) killed.push(boss2);
      }
    }
  }
  updateRings(dt, enemies2, boss2, killed) {
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const ring = this.rings[i];
      ring.age += dt;
      const t = ring.age / RING_LIFE;
      if (t >= 1) {
        this.parent.remove(ring.group);
        ring.outerMat.dispose();
        ring.innerMat.dispose();
        this.rings.splice(i, 1);
        continue;
      }
      ring.group.scale.setScalar(0.2 + t * ring.radius);
      const fade = ring.baseOpacity * (1 - t);
      ring.outerMat.opacity = fade;
      ring.innerMat.opacity = fade * 0.65;
      this.damageInRing(ring, enemies2, boss2, killed);
    }
  }
  dropPuddle(x, z, radius, duration, tide = false) {
    let puddle = this.puddles.find((p) => !p.active);
    if (!puddle) {
      puddle = this.puddles.reduce((a, b) => a.age > b.age ? a : b);
    }
    puddle.active = true;
    puddle.age = 0;
    puddle.duration = duration;
    puddle.radius = radius;
    puddle.nextTick = PUDDLE_TICK;
    puddle.baseOpacity = tide ? 0.68 : 0.52;
    puddle.baseMat.color.setHex(tide ? 2758730 : 6128179);
    puddle.veinMat.color.setHex(tide ? 10184447 : 9356361);
    puddle.bubbleMat.color.setHex(tide ? 12754687 : 10410325);
    puddle.baseMat.opacity = puddle.baseOpacity;
    puddle.veinMat.opacity = puddle.baseOpacity * 0.85;
    puddle.bubbleMat.opacity = puddle.baseOpacity * 1.1;
    puddle.group.position.set(x, 0.055, z);
    puddle.group.rotation.y = Math.random() * Math.PI * 2;
    puddle.group.scale.setScalar(radius);
    puddle.group.visible = true;
  }
  updatePuddles(dt, damage, enemies2, boss2, killed) {
    for (const puddle of this.puddles) {
      if (!puddle.active) continue;
      puddle.age += dt;
      if (puddle.age >= puddle.duration) {
        puddle.active = false;
        puddle.group.visible = false;
        continue;
      }
      const fade = Math.min(1, (puddle.duration - puddle.age) / 1);
      puddle.baseMat.opacity = puddle.baseOpacity * fade;
      puddle.veinMat.opacity = puddle.baseOpacity * 0.85 * fade;
      puddle.bubbleMat.opacity = puddle.baseOpacity * 1.1 * fade;
      const breathe = 1 + 0.045 * Math.sin(puddle.age * 5.5);
      puddle.group.scale.setScalar(puddle.radius * breathe);
      puddle.veinMesh.rotation.y += dt * 0.6;
      for (let b = 0; b < puddle.bubbles.length; b++) {
        const cycle = (puddle.age * 1.4 + b * 0.33) % 1;
        const bubble = puddle.bubbles[b];
        bubble.position.y = 0.02 + cycle * 0.09;
        const s36 = Math.sin(cycle * Math.PI) * 1.1;
        bubble.scale.setScalar(Math.max(0.01, s36));
      }
      puddle.nextTick -= dt;
      if (puddle.nextTick > 0) continue;
      puddle.nextTick = PUDDLE_TICK;
      const px2 = puddle.group.position.x;
      const pz = puddle.group.position.z;
      for (const enemy of enemies2) {
        if (enemy.dead) continue;
        const dx2 = enemy.group.position.x - px2;
        const dz = enemy.group.position.z - pz;
        if (dx2 * dx2 + dz * dz < (puddle.radius + 0.3) * (puddle.radius + 0.3)) {
          if (enemy.takeDamage(damage)) killed.push(enemy);
        }
      }
      if (boss2 && !boss2.dead) {
        const dx2 = boss2.group.position.x - px2;
        const dz = boss2.group.position.z - pz;
        if (dx2 * dx2 + dz * dz < (puddle.radius + 0.8) * (puddle.radius + 0.8)) {
          if (boss2.takeDamage(damage)) killed.push(boss2);
        }
      }
    }
  }
  /** Returns the list of targets killed by weapons this frame. */
  update(dt, time, state2, playerPos, enemies2, boss2) {
    const killed = [];
    const area = areaMult(state2);
    const dmgBonus = damageBonus(state2);
    const cdr = cdrMult(state2);
    const ember = emberMult(state2);
    this.updatePulses(dt);
    this.updateRings(dt, enemies2, boss2, killed);
    this.updateProjectiles(dt, enemies2, boss2, killed);
    const lantern = state2.lantern;
    lantern.timer += dt;
    const lanternCd = lantern.cooldown * cdr * (lantern.evolved ? 0.7 : 1);
    if (lantern.timer >= lanternCd) {
      lantern.timer = 0;
      const radius = lantern.radius * area * (lantern.evolved ? 1.6 : 1);
      this.spawnPulse(playerPos, radius, lantern.evolved);
      this.onPulse?.();
      const damage = (lantern.damage + dmgBonus) * (lantern.evolved ? 2 : 1) * ember;
      for (const enemy of enemies2) {
        if (enemy.dead) continue;
        const dx2 = enemy.group.position.x - playerPos.x;
        const dz = enemy.group.position.z - playerPos.z;
        if (dx2 * dx2 + dz * dz < radius * radius) {
          if (enemy.takeDamage(damage)) killed.push(enemy);
        }
      }
      if (boss2 && !boss2.dead) {
        const dx2 = boss2.group.position.x - playerPos.x;
        const dz = boss2.group.position.z - playerPos.z;
        if (dx2 * dx2 + dz * dz < radius * radius) {
          if (boss2.takeDamage(damage)) killed.push(boss2);
        }
      }
      const target = this.findNearestTarget(playerPos, enemies2, boss2, 16);
      if (target) {
        const baseAngle = Math.atan2(
          target.group.position.x - playerPos.x,
          target.group.position.z - playerPos.z
        );
        const boltCount = (lantern.evolved ? 3 : 1) + state2.echoLevel;
        const spread = 0.22;
        for (let b = 0; b < boltCount; b++) {
          const offset = (b - (boltCount - 1) / 2) * spread;
          this.spawnProjectile(
            playerPos,
            baseAngle + offset,
            lantern.evolved ? 16.5 : 13.5,
            damage * 0.85,
            lantern.evolved ? "solar" : "ember",
            lantern.evolved ? 3 : 1
          );
        }
      }
    }
    if (state2.blades.owned) {
      const blades = state2.blades;
      blades.angle += dt * 3.5 * (blades.evolved ? 1.6 : 1);
      this.syncBlades(state2);
      const damage = (blades.damage + dmgBonus) * (blades.evolved ? 2 : 1) * ember;
      const orbitRadius = (blades.evolved ? 2.4 : blades.radius) * (blades.level >= 5 ? 1.5 : 1);
      if (this.tempestWakeMesh) {
        this.tempestWakeMesh.position.set(playerPos.x, 0.78, playerPos.z);
        this.tempestWakeMesh.scale.setScalar(orbitRadius);
      }
      for (let i = 0; i < this.bladeGroups.length; i++) {
        const angle = blades.angle + i / this.bladeGroups.length * Math.PI * 2;
        const bx2 = playerPos.x + Math.cos(angle) * orbitRadius;
        const bz = playerPos.z + Math.sin(angle) * orbitRadius;
        const mesh = this.bladeGroups[i];
        mesh.position.set(bx2, 0.82 + Math.sin(time * 6 + i) * 0.04, bz);
        mesh.rotation.y = -angle;
        mesh.rotation.z = blades.evolved ? 0.25 : 0.14;
        for (const enemy of enemies2) {
          if (enemy.dead || time - enemy.lastBladeHit < 0.4) continue;
          const dx2 = enemy.group.position.x - bx2;
          const dz = enemy.group.position.z - bz;
          if (dx2 * dx2 + dz * dz < 0.95 * 0.95) {
            enemy.lastBladeHit = time;
            if (enemy.takeDamage(damage)) killed.push(enemy);
          }
        }
        if (boss2 && !boss2.dead && time - boss2.lastBladeHit >= 0.4) {
          const dx2 = boss2.group.position.x - bx2;
          const dz = boss2.group.position.z - bz;
          if (dx2 * dx2 + dz * dz < 1.2 * 1.2) {
            boss2.lastBladeHit = time;
            if (boss2.takeDamage(damage)) killed.push(boss2);
          }
        }
      }
      this.throwTimer += dt;
      const throwCd = (blades.evolved ? 0.72 : 1.05) * cdr;
      if (this.throwTimer >= throwCd) {
        const target = this.findNearestTarget(playerPos, enemies2, boss2, 17);
        if (target) {
          this.throwTimer = 0;
          const baseAngle = Math.atan2(
            target.group.position.x - playerPos.x,
            target.group.position.z - playerPos.z
          );
          const fanCount = (blades.evolved ? 3 : 1) + Math.floor(state2.echoLevel / 2);
          for (let f = 0; f < fanCount; f++) {
            const offset = (f - (fanCount - 1) / 2) * 0.18;
            this.spawnProjectile(
              playerPos,
              baseAngle + offset,
              blades.evolved ? 19.5 : 16,
              damage * 0.95,
              blades.evolved ? "tempest" : "stiletto",
              blades.evolved ? 2 : 1
            );
          }
        }
      }
    }
    if (state2.bell.owned) {
      this.syncBell(state2);
      const bell = state2.bell;
      bell.timer += dt;
      if (bell.timer >= bell.cooldown * cdr) {
        bell.timer = 0;
        const radius = bell.radius * area * (bell.evolved ? 1.3 : 1);
        const damage = (bell.damage + dmgBonus) * (bell.evolved ? 2 : 1) * ember;
        const rings = (bell.evolved ? 3 : 1) + state2.echoLevel;
        for (let i = 0; i < rings; i++) {
          this.pendingRings.push({
            delay: i * 0.12,
            radius,
            damage,
            cx: playerPos.x,
            cz: playerPos.z
          });
        }
        const target = this.findNearestTarget(playerPos, enemies2, boss2, 18);
        if (target) {
          const angle = Math.atan2(
            target.group.position.x - playerPos.x,
            target.group.position.z - playerPos.z
          );
          this.spawnProjectile(
            playerPos,
            angle,
            14.5,
            damage * 0.9,
            "bell",
            bell.evolved ? 3 : 2
          );
        }
      }
      for (let i = this.pendingRings.length - 1; i >= 0; i--) {
        const pending = this.pendingRings[i];
        pending.delay -= dt;
        if (pending.delay <= 0) {
          this.spawnBellRing(
            pending.cx,
            pending.cz,
            pending.radius,
            pending.damage,
            bell.evolved
          );
          this.pendingRings.splice(i, 1);
        }
      }
      if (this.bellGroup) {
        this.bellSwing = Math.max(0, this.bellSwing - dt * 2);
        const swingAngle = Math.sin(time * 2) * 0.1 + Math.sin(time * 14) * 0.28 * this.bellSwing;
        this.bellGroup.position.set(
          playerPos.x,
          2.28 + Math.sin(time * 3) * 0.04,
          playerPos.z
        );
        this.bellGroup.rotation.z = swingAngle;
        if (this.bellClapper) {
          this.bellClapper.position.x = -Math.sin(swingAngle) * 0.08;
        }
      }
    }
    if (state2.plague.owned) {
      const plague = state2.plague;
      const moved = (playerPos.x - this.lastPos.x) * (playerPos.x - this.lastPos.x) + (playerPos.z - this.lastPos.z) * (playerPos.z - this.lastPos.z) > 25e-4;
      plague.timer += dt;
      if (moved && plague.timer >= plague.interval * cdr) {
        plague.timer = 0;
        this.dropPuddle(
          playerPos.x,
          playerPos.z,
          plague.radius * area * (plague.evolved ? 1.5 : 1),
          plague.duration * (plague.evolved ? 1.5 : 1),
          plague.evolved
        );
      }
      this.updatePuddles(
        dt,
        (plague.damage + dmgBonus) * (plague.evolved ? 2 : 1) * ember,
        enemies2,
        boss2,
        killed
      );
    }
    this.lastPos.copy(playerPos);
    return killed;
  }
};

// systems/audio.ts
var SFX_FILES = {
  bell: "assets/audio/bell.ogg",
  "kill-hiss": "assets/audio/kill-hiss.ogg",
  hit: "assets/audio/hit.ogg",
  gem: "assets/audio/gem.ogg",
  chest: "assets/audio/chest.ogg",
  sweep: "assets/audio/sweep.ogg",
  "boss-spawn": "assets/audio/boss-spawn.ogg",
  evolve: "assets/audio/evolve.ogg",
  victory: "assets/audio/victory.ogg",
  defeat: "assets/audio/defeat.ogg",
  whisper: "assets/audio/whisper.ogg"
};
var SFX_GAIN = 0.6;
var SFX_LOWPASS_HZ = 4200;
var SFX_VOLUME = { bell: 0.35 };
function createNoiseBuffer(ctx, seconds = 4, type = "brown") {
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  if (type === "brown") {
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.015 * white) / 1.015;
      data[i] = lastOut * 2.4;
    }
    return buffer;
  }
  let b02 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b02 = 0.99886 * b02 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    data[i] = (b02 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.03;
    b6 = white * 0.115926;
  }
  return buffer;
}
var VenetianCanalAmbient = class {
  ctx;
  busGain;
  windFilter;
  windGain;
  rippleFilter;
  rippleGain;
  windSrc = null;
  rippleSrc = null;
  windLfo = null;
  windAmpLfo = null;
  rippleLfo = null;
  rippleAmpLfo = null;
  active = false;
  constructor(ctx, destination) {
    this.ctx = ctx;
    this.busGain = ctx.createGain();
    this.busGain.gain.value = 0.65;
    this.busGain.connect(destination);
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = "lowpass";
    this.windFilter.frequency.value = 240;
    this.windFilter.Q.value = 0.7;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.016;
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.busGain);
    this.rippleFilter = ctx.createBiquadFilter();
    this.rippleFilter.type = "lowpass";
    this.rippleFilter.frequency.value = 175;
    this.rippleFilter.Q.value = 1.1;
    this.rippleGain = ctx.createGain();
    this.rippleGain.gain.value = 0.022;
    this.rippleFilter.connect(this.rippleGain);
    this.rippleGain.connect(this.busGain);
  }
  start() {
    if (this.active) return;
    this.active = true;
    const now = this.ctx.currentTime;
    this.busGain.gain.cancelScheduledValues(now);
    this.busGain.gain.setValueAtTime(1e-4, now);
    this.busGain.gain.linearRampToValueAtTime(0.65, now + 2.2);
    const windBuffer = createNoiseBuffer(this.ctx, 5, "pink");
    this.windSrc = this.ctx.createBufferSource();
    this.windSrc.buffer = windBuffer;
    this.windSrc.loop = true;
    this.windSrc.connect(this.windFilter);
    this.windSrc.start(now);
    this.windLfo = this.ctx.createOscillator();
    this.windLfo.type = "sine";
    this.windLfo.frequency.value = 0.08;
    const windLfoGain = this.ctx.createGain();
    windLfoGain.gain.value = 65;
    this.windLfo.connect(windLfoGain);
    windLfoGain.connect(this.windFilter.frequency);
    this.windAmpLfo = this.ctx.createOscillator();
    this.windAmpLfo.type = "sine";
    this.windAmpLfo.frequency.value = 0.06;
    const windAmpGain = this.ctx.createGain();
    windAmpGain.gain.value = 6e-3;
    this.windAmpLfo.connect(windAmpGain);
    windAmpGain.connect(this.windGain.gain);
    this.windLfo.start(now);
    this.windAmpLfo.start(now);
    const rippleBuffer = createNoiseBuffer(this.ctx, 5, "brown");
    this.rippleSrc = this.ctx.createBufferSource();
    this.rippleSrc.buffer = rippleBuffer;
    this.rippleSrc.loop = true;
    this.rippleSrc.connect(this.rippleFilter);
    this.rippleSrc.start(now);
    this.rippleLfo = this.ctx.createOscillator();
    this.rippleLfo.type = "sine";
    this.rippleLfo.frequency.value = 0.25;
    const rippleLfoGain = this.ctx.createGain();
    rippleLfoGain.gain.value = 42;
    this.rippleLfo.connect(rippleLfoGain);
    rippleLfoGain.connect(this.rippleFilter.frequency);
    this.rippleAmpLfo = this.ctx.createOscillator();
    this.rippleAmpLfo.type = "sine";
    this.rippleAmpLfo.frequency.value = 0.18;
    const rippleAmpGain = this.ctx.createGain();
    rippleAmpGain.gain.value = 8e-3;
    this.rippleAmpLfo.connect(rippleAmpGain);
    rippleAmpGain.connect(this.rippleGain.gain);
    this.rippleLfo.start(now);
    this.rippleAmpLfo.start(now);
  }
  setIntensity(intensity) {
    const clamped = Math.max(0.5, Math.min(1.25, intensity));
    const now = this.ctx.currentTime;
    this.windGain.gain.setTargetAtTime(0.015 * clamped, now, 0.5);
    this.rippleGain.gain.setTargetAtTime(0.021 * (0.9 + 0.1 * clamped), now, 0.5);
  }
  stop() {
    if (!this.active) return;
    this.active = false;
    const now = this.ctx.currentTime;
    this.busGain.gain.cancelScheduledValues(now);
    this.busGain.gain.setValueAtTime(Math.max(1e-4, this.busGain.gain.value), now);
    this.busGain.gain.exponentialRampToValueAtTime(1e-4, now + 0.6);
    window.setTimeout(() => {
      try {
        this.windSrc?.stop();
        this.rippleSrc?.stop();
        this.windLfo?.stop();
        this.windAmpLfo?.stop();
        this.rippleLfo?.stop();
        this.rippleAmpLfo?.stop();
      } catch {
      }
      this.windSrc?.disconnect();
      this.rippleSrc?.disconnect();
      this.windLfo?.disconnect();
      this.windAmpLfo?.disconnect();
      this.rippleLfo?.disconnect();
      this.rippleAmpLfo?.disconnect();
      this.windSrc = null;
      this.rippleSrc = null;
      this.windLfo = null;
      this.windAmpLfo = null;
      this.rippleLfo = null;
      this.rippleAmpLfo = null;
    }, 650);
  }
};
var VenetianGothicBgm = class {
  ctx;
  bgmGain;
  filter;
  timerId = null;
  step = 0;
  running = false;
  intensity = 1;
  // Muted D Phrygian Dominant palette
  scaleMidi = [50, 51, 54, 55, 57, 58, 60, 62];
  constructor(ctx, destination, volume = 0.042) {
    this.ctx = ctx;
    this.bgmGain = ctx.createGain();
    this.bgmGain.gain.value = volume;
    this.filter = ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.value = 340;
    this.filter.Q.value = 0.9;
    this.filter.connect(this.bgmGain);
    this.bgmGain.connect(destination);
  }
  midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }
  triggerSoftTone(freq, duration, peakGain) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    env.gain.setValueAtTime(1e-4, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.14);
    env.gain.exponentialRampToValueAtTime(1e-4, now + duration);
    osc.connect(env);
    env.connect(this.filter);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }
  setIntensity(intensity) {
    this.intensity = Math.max(0.7, Math.min(1.2, intensity));
  }
  start() {
    if (this.running) return;
    this.running = true;
    this.step = 0;
    const tickMs = 560;
    this.timerId = window.setInterval(() => {
      if (!this.running || this.ctx.state !== "running") return;
      const now = this.ctx.currentTime;
      const modFreq = 280 + Math.sin(now * 0.22) * 75 * this.intensity;
      this.filter.frequency.setTargetAtTime(modFreq, now, 0.35);
      if (this.step % 8 === 0) {
        this.triggerSoftTone(this.midiToFreq(38), 4.2, 0.14 * this.intensity);
      }
      const pattern = [0, -1, -1, 1, -1, -1, 4, -1, -1, 2, -1, -1, 5, -1, 0, -1];
      const idx = pattern[this.step % pattern.length];
      if (idx >= 0) {
        this.triggerSoftTone(this.midiToFreq(this.scaleMidi[idx]), 2.1, 0.065 * this.intensity);
      }
      this.step += 1;
    }, tickMs);
  }
  stop() {
    this.running = false;
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
};
var AudioEngine = class {
  sound = null;
  buffers = /* @__PURE__ */ new Map();
  loadPromise = null;
  unlocked = false;
  wantMusic = false;
  lastPlayed = /* @__PURE__ */ new Map();
  whisperTimer = 4 + Math.random() * 3;
  /**
   * Last requested night intensity. startNight() runs BEFORE startMusic()
   * (game-main.ts:246 vs :259), so setNightIntensity() may arrive while
   * bgm/ambient do not exist yet — the value is stored here and applied
   * when the classes are constructed in ensureSound(). (Bug found by the
   * audio-bgm harness 29 Nov 13:48 WIB: night-1 intensity stayed 1.0.)
   */
  intensity = 1;
  /** Synthesized BGM + ambient (Alvin's classes, wired to remix.audio()). */
  bgm = null;
  ambient = null;
  /** Trim gain for the ambient bus (rebalance 29 Nov 14:10 WIB: x30). */
  ambientTrim = null;
  /** Gentle lowpass on the SFX bus (Alvin 29 Nov 13:44 WIB: menusuk). */
  sfxFilter = null;
  constructor() {
    const unlock = () => {
      this.unlocked = true;
      if (this.wantMusic) this.tryStartMusic();
    };
    window.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("pointerdown", unlock, { once: true });
  }
  ensureSound() {
    if (!this.sound) {
      this.sound = remix.audio();
      const ctx = this.sound.context;
      this.sfxFilter = ctx.createBiquadFilter();
      this.sfxFilter.type = "lowpass";
      this.sfxFilter.frequency.value = SFX_LOWPASS_HZ;
      this.sfxFilter.Q.value = 0.7;
      this.sfxFilter.connect(this.sound.sfx);
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.knee.value = 24;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.02;
      compressor.release.value = 0.25;
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.72;
      masterGain.connect(compressor);
      compressor.connect(this.sound.music);
      this.bgm = new VenetianGothicBgm(ctx, masterGain, 1.35);
      this.ambientTrim = ctx.createGain();
      this.ambientTrim.gain.value = 30;
      this.ambientTrim.connect(masterGain);
      this.ambient = new VenetianCanalAmbient(ctx, this.ambientTrim);
      this.bgm.setIntensity(this.intensity);
      this.ambient.setIntensity(this.intensity);
      this.sound.context.addEventListener("statechange", () => {
        if (this.sound?.context.state === "running" && this.wantMusic) {
          this.tryStartMusic();
        }
      });
    }
    return this.sound;
  }
  /** Fetches + decodes every SFX file once. Safe to call before any gesture. */
  ensureLoaded() {
    if (this.loadPromise) return this.loadPromise;
    const sound2 = this.ensureSound();
    const entries = Object.entries(SFX_FILES);
    this.loadPromise = Promise.all(
      entries.map(async ([key, path]) => {
        try {
          const res = await fetch(path);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const buf = await sound2.context.decodeAudioData(await res.arrayBuffer());
          this.buffers.set(key, buf);
        } catch (err) {
          console.warn(`[audio] could not load ${path}:`, err);
        }
      })
    ).then(() => void 0);
    return this.loadPromise;
  }
  playSfx(key, opts = {}) {
    void this.ensureLoaded().then(() => {
      const buf = this.buffers.get(key);
      const sound2 = this.sound;
      if (!buf || !sound2 || sound2.context.state !== "running") return;
      const now = performance.now();
      const min = opts.minIntervalMs ?? 0;
      if (min > 0 && now - (this.lastPlayed.get(key) ?? -Infinity) < min) return;
      this.lastPlayed.set(key, now);
      const src = sound2.context.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = opts.rate ?? 1;
      const gain = sound2.context.createGain();
      gain.gain.value = (opts.volume ?? 1) * (SFX_VOLUME[key] ?? 1) * SFX_GAIN;
      const out = this.sfxFilter ?? sound2.sfx;
      src.connect(gain);
      if (opts.pan !== void 0) {
        const panner = sound2.context.createStereoPanner();
        panner.pan.value = Math.max(-1, Math.min(1, opts.pan));
        gain.connect(panner);
        panner.connect(out);
      } else {
        gain.connect(out);
      }
      src.start();
    });
  }
  /** Starts the synthesized BGM + canal ambient — pending until the first gesture. */
  startMusic() {
    this.wantMusic = true;
    this.ensureSound();
    void this.ensureLoaded();
    this.tryStartMusic();
  }
  tryStartMusic() {
    const sound2 = this.sound;
    if (!this.wantMusic || !this.unlocked || !sound2 || !this.bgm || !this.ambient) return;
    if (sound2.context.state !== "running") {
      void sound2.context.resume();
      return;
    }
    this.bgm.start();
    this.ambient.start();
  }
  /** Stops BGM + ambient (game over). Play Again re-arms it via startMusic(). */
  stopMusic() {
    this.wantMusic = false;
    this.bgm?.stop();
    this.ambient?.stop();
  }
  /** Night intensity for BGM + ambient (Alvin's API; called from startNight). */
  setNightIntensity(intensity) {
    this.intensity = intensity;
    this.bgm?.setIntensity(intensity);
    this.ambient?.setIntensity(intensity);
  }
  /** Enemy whisper: a quiet breathy cue on a random 4–9 s timer while
   * foes are alive. Call once per frame from the game loop. */
  updateWhisper(dt, foesAlive) {
    if (!foesAlive) {
      this.whisperTimer = 4 + Math.random() * 3;
      return;
    }
    this.whisperTimer -= dt;
    if (this.whisperTimer <= 0) {
      this.whisperTimer = 4 + Math.random() * 5;
      this.playSfx("whisper", {
        volume: 0.22,
        pan: Math.random() * 1.6 - 0.8
      });
    }
  }
};
var audio = new AudioEngine();

// ../tmp/venice-probe/squashfs-root/resources/game-toolkit/engine/addons/utils/BufferGeometryUtils.js
function mergeGeometries(geometries, useGroups = false) {
  const isIndexed = geometries[0].index !== null;
  const attributesUsed = new Set(Object.keys(geometries[0].attributes));
  const morphAttributesUsed = new Set(Object.keys(geometries[0].morphAttributes));
  const attributes = {};
  const morphAttributes = {};
  const morphTargetsRelative = geometries[0].morphTargetsRelative;
  const mergedGeometry = new Yt();
  let offset = 0;
  for (let i = 0; i < geometries.length; ++i) {
    const geometry = geometries[i];
    let attributesCount = 0;
    if (isIndexed !== (geometry.index !== null)) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");
      return null;
    }
    for (const name in geometry.attributes) {
      if (!attributesUsed.has(name)) {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + '. All geometries must have compatible attributes; make sure "' + name + '" attribute exists among all geometries, or in none of them.');
        return null;
      }
      if (attributes[name] === void 0) attributes[name] = [];
      attributes[name].push(geometry.attributes[name]);
      attributesCount++;
    }
    if (attributesCount !== attributesUsed.size) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". Make sure all geometries have the same number of attributes.");
      return null;
    }
    if (morphTargetsRelative !== geometry.morphTargetsRelative) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". .morphTargetsRelative must be consistent throughout all geometries.");
      return null;
    }
    for (const name in geometry.morphAttributes) {
      if (!morphAttributesUsed.has(name)) {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ".  .morphAttributes must be consistent throughout all geometries.");
        return null;
      }
      if (morphAttributes[name] === void 0) morphAttributes[name] = [];
      morphAttributes[name].push(geometry.morphAttributes[name]);
    }
    if (useGroups) {
      let count;
      if (isIndexed) {
        count = geometry.index.count;
      } else if (geometry.attributes.position !== void 0) {
        count = geometry.attributes.position.count;
      } else {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". The geometry must have either an index or a position attribute");
        return null;
      }
      mergedGeometry.addGroup(offset, count, i);
      offset += count;
    }
  }
  if (isIndexed) {
    let indexOffset = 0;
    const mergedIndex = [];
    for (let i = 0; i < geometries.length; ++i) {
      const index = geometries[i].index;
      for (let j = 0; j < index.count; ++j) {
        mergedIndex.push(index.getX(j) + indexOffset);
      }
      indexOffset += geometries[i].attributes.position.count;
    }
    mergedGeometry.setIndex(mergedIndex);
  }
  for (const name in attributes) {
    const mergedAttribute = mergeAttributes(attributes[name]);
    if (!mergedAttribute) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + name + " attribute.");
      return null;
    }
    mergedGeometry.setAttribute(name, mergedAttribute);
  }
  for (const name in morphAttributes) {
    const numMorphTargets = morphAttributes[name][0].length;
    if (numMorphTargets === 0) continue;
    mergedGeometry.morphAttributes = mergedGeometry.morphAttributes || {};
    mergedGeometry.morphAttributes[name] = [];
    for (let i = 0; i < numMorphTargets; ++i) {
      const morphAttributesToMerge = [];
      for (let j = 0; j < morphAttributes[name].length; ++j) {
        morphAttributesToMerge.push(morphAttributes[name][j][i]);
      }
      const mergedMorphAttribute = mergeAttributes(morphAttributesToMerge);
      if (!mergedMorphAttribute) {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + name + " morphAttribute.");
        return null;
      }
      mergedGeometry.morphAttributes[name].push(mergedMorphAttribute);
    }
  }
  return mergedGeometry;
}
function mergeAttributes(attributes) {
  let TypedArray;
  let itemSize;
  let normalized;
  let gpuType = -1;
  let arrayLength = 0;
  for (let i = 0; i < attributes.length; ++i) {
    const attribute = attributes[i];
    if (TypedArray === void 0) TypedArray = attribute.array.constructor;
    if (TypedArray !== attribute.array.constructor) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.");
      return null;
    }
    if (itemSize === void 0) itemSize = attribute.itemSize;
    if (itemSize !== attribute.itemSize) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.");
      return null;
    }
    if (normalized === void 0) normalized = attribute.normalized;
    if (normalized !== attribute.normalized) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.");
      return null;
    }
    if (gpuType === -1) gpuType = attribute.gpuType;
    if (gpuType !== attribute.gpuType) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.");
      return null;
    }
    arrayLength += attribute.count * itemSize;
  }
  const array = new TypedArray(arrayLength);
  const result = new oe(array, itemSize, normalized);
  let offset = 0;
  for (let i = 0; i < attributes.length; ++i) {
    const attribute = attributes[i];
    if (attribute.isInterleavedBufferAttribute) {
      const tupleOffset = offset / itemSize;
      for (let j = 0, l = attribute.count; j < l; j++) {
        for (let c = 0; c < itemSize; c++) {
          const value = attribute.getComponent(j, c);
          result.setComponent(j + tupleOffset, c, value);
        }
      }
    } else {
      array.set(attribute.array, offset);
    }
    offset += attribute.count * itemSize;
  }
  if (gpuType !== void 0) {
    result.gpuType = gpuType;
  }
  return result;
}

// objects/arena.ts
var BOUNDS = {
  minX: -22,
  maxX: 22,
  minZ: -13,
  maxZ: 13
};
var CANAL_Z = 15.8;
var WELL_COLLIDER = { x: -15.5, z: -5.5, r: 1.6 };
var LAMP_POSTS = [
  { x: -16, z: CANAL_Z - 0.5, lit: true },
  { x: -5.4, z: CANAL_Z - 0.5, lit: true },
  { x: 5.4, z: CANAL_Z - 0.5, lit: true },
  { x: 16, z: CANAL_Z - 0.5, lit: true },
  { x: -18, z: -11.5, lit: true },
  { x: -5.5, z: -12, lit: false },
  { x: 6.5, z: -12, lit: true },
  { x: 18, z: -11.5, lit: false },
  { x: -20.5, z: -2.5, lit: true },
  { x: 20.5, z: -2.5, lit: false },
  { x: -20.5, z: 7, lit: false },
  { x: 20.5, z: 7, lit: true }
];
var LAMP_COLLIDERS = LAMP_POSTS.filter((p) => p.x >= BOUNDS.minX && p.x <= BOUNDS.maxX && p.z >= BOUNDS.minZ && p.z <= BOUNDS.maxZ).map((p) => ({ x: p.x, z: p.z, r: 0.3 }));
function buildVenetianFloorTexture() {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#4e5563";
  ctx.fillRect(0, 0, size, size);
  const cell = 64;
  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      const ix2 = x / cell | 0;
      const iy2 = y / cell | 0;
      const checker = (ix2 + iy2) % 2 === 0;
      const v = (ix2 * 73856093 ^ iy2 * 19349663) >>> 0;
      const tone = v % 10 - 5;
      ctx.fillStyle = checker ? `rgb(${112 + tone}, ${116 + tone}, ${124 + tone})` : `rgb(${84 + tone}, ${86 + tone}, ${96 + tone})`;
      ctx.fillRect(x + 2, y + 2, cell - 4, cell - 4);
      ctx.fillStyle = "rgba(227, 184, 87, 0.14)";
      ctx.beginPath();
      ctx.moveTo(x, y - 5);
      ctx.lineTo(x + 5, y);
      ctx.lineTo(x, y + 5);
      ctx.lineTo(x - 5, y);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.strokeStyle = "rgba(227, 184, 87, 0.18)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 180, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 155, 0, Math.PI * 2);
  ctx.stroke();
  const tex = new Th(canvas);
  tex.wrapS = dr;
  tex.wrapT = dr;
  tex.repeat.set(6, 4);
  tex.anisotropy = 4;
  tex.userData.shared = true;
  return tex;
}
var matFloor = new Vr({
  map: buildVenetianFloorTexture(),
  roughness: 0.85,
  metalness: 0.08
});
matFloor.userData.shared = true;
var matGondolaHull = new Vr({
  color: 724500,
  roughness: 0.28,
  metalness: 0.35
});
matGondolaHull.userData.shared = true;
function addBox(list, w, h, d, x, y, z, rx2 = 0, ry2 = 0, rz = 0) {
  const g = new Ji(w, h, d).toNonIndexed();
  g.deleteAttribute("uv");
  if (rx2 !== 0) g.rotateX(rx2);
  if (ry2 !== 0) g.rotateY(ry2);
  if (rz !== 0) g.rotateZ(rz);
  g.translate(x, y, z);
  list.push(g);
}
function addCyl(list, rt, rb, h, seg, x, y, z, rx2 = 0, ry2 = 0, rz = 0) {
  const g = new wr(rt, rb, h, seg).toNonIndexed();
  g.deleteAttribute("uv");
  if (rx2 !== 0) g.rotateX(rx2);
  if (ry2 !== 0) g.rotateY(ry2);
  if (rz !== 0) g.rotateZ(rz);
  g.translate(x, y, z);
  list.push(g);
}
function pushMerged(parent, parts, material, castShadow = true, receiveShadow = true) {
  if (parts.length === 0) return;
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) return;
  const mesh = new Se(merged, material);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  parent.add(mesh);
}
var geoPost = latheGeometry([
  [0, 0],
  [0.22, 0],
  [0.2, 0.25],
  [0.1, 0.45],
  [0.06, 2.3],
  [0.14, 2.42],
  [0.18, 2.6],
  [0.16, 2.85],
  [0.06, 3.05],
  [0, 3.12]
], 12);
var geoLanternGlow = new wr(0.11, 0.1, 0.34, 8);
var geoMooringFinial = new Br(0.13, 10, 8);
var geoWellMask = new Do(0.28, 12);
var geoGondolaLantern = new wr(0.08, 0.07, 0.22, 6);
geoLanternGlow.userData.shared = true;
geoMooringFinial.userData.shared = true;
geoWellMask.userData.shared = true;
geoGondolaLantern.userData.shared = true;
function buildVenetianGondola(parent, x, z, yaw, phaseOffset) {
  const gondola = new fi();
  gondola.position.set(x, -0.26, z);
  gondola.rotation.y = yaw;
  const hullParts = [];
  const goldParts = [];
  const crimsonParts = [];
  const woodParts = [];
  const segments = 11;
  const halfLen = 2.85;
  for (let i = -segments; i <= segments; i++) {
    const t = i / segments;
    const absT = Math.abs(t);
    const segX = t * halfLen;
    const curveZ = Math.pow(t, 2) * 0.16;
    const width = Math.max(0.08, Math.cos(absT * (Math.PI * 0.48)) * 0.62);
    const sheerY = Math.pow(absT, 2.6) * 0.56;
    const keelDepth = 0.28 * (1 - absT * 0.45);
    addBox(hullParts, 0.32, keelDepth, width, segX, sheerY - keelDepth * 0.4, curveZ, 0, t * 0.08, -t * 0.18);
    addBox(hullParts, 0.34, 0.12, 0.07, segX, sheerY + 0.06, curveZ + width * 0.48, 0, t * 0.08, -t * 0.18);
    addBox(hullParts, 0.34, 0.12, 0.07, segX, sheerY + 0.06, curveZ - width * 0.48, 0, t * 0.08, -t * 0.18);
    addBox(goldParts, 0.33, 0.03, width + 0.03, segX, sheerY + 0.02, curveZ, 0, t * 0.08, -t * 0.18);
  }
  addBox(hullParts, 0.24, 0.72, 0.12, halfLen + 0.05, 0.72, 0.16, 0, 0, -0.34);
  addBox(hullParts, 0.2, 0.62, 0.11, -halfLen - 0.04, 0.66, 0.16, 0, 0, 0.32);
  addBox(goldParts, 0.06, 0.78, 0.04, halfLen + 0.18, 0.88, 0.16, 0, 0, -0.18);
  addBox(goldParts, 0.28, 0.14, 0.045, halfLen + 0.24, 1.24, 0.16, 0, 0, -0.15);
  for (let tooth = 0; tooth < 6; tooth++) {
    addBox(goldParts, 0.17, 0.035, 0.04, halfLen + 0.24, 0.62 + tooth * 0.09, 0.16, 0, 0, -0.12);
  }
  addBox(goldParts, 0.08, 0.42, 0.04, -halfLen - 0.12, 0.85, 0.16, 0, 0, 0.25);
  addBox(woodParts, 3.2, 0.05, 0.44, -0.1, 0.06, 0.02);
  addCyl(woodParts, 0.035, 0.04, 0.48, 8, -1.35, 0.34, -0.26, 0.12, 0, 0.08);
  addBox(crimsonParts, 0.92, 0.18, 0.52, -0.25, 0.16, 0.02);
  addBox(crimsonParts, 0.22, 0.56, 0.54, -0.62, 0.42, 0.02, 0, 0, 0.18);
  addBox(goldParts, 0.96, 0.06, 0.56, -0.25, 0.26, 0.02);
  addBox(goldParts, 0.25, 0.6, 0.58, -0.64, 0.44, 0.02, 0, 0, 0.18);
  for (const sz of [-0.26, 0.3]) {
    addBox(goldParts, 0.12, 0.34, 0.05, 0.18, 0.3, sz, 0, 0, -0.25);
  }
  pushMerged(gondola, hullParts, matGondolaHull);
  pushMerged(gondola, goldParts, matGold);
  pushMerged(gondola, crimsonParts, matWaxSealCrimson);
  pushMerged(gondola, woodParts, matWoodDark);
  const lanternPole = new Se(geoGondolaLantern, matGold);
  lanternPole.scale.set(0.3, 1.4, 0.3);
  lanternPole.position.set(halfLen - 0.32, 0.58, 0.14);
  gondola.add(lanternPole);
  const lanternCore = new Se(geoGondolaLantern, matLanternCore);
  lanternCore.position.set(halfLen - 0.32, 0.78, 0.14);
  gondola.add(lanternCore);
  const glow = makeGlowSprite(16758876, 1.6, 0.48);
  glow.position.set(halfLen - 0.32, 0.78, 0.14);
  gondola.add(glow);
  gondola.onBeforeRender = () => {
    const t = performance.now() * 16e-4 + phaseOffset;
    gondola.position.y = -0.26 + Math.sin(t) * 0.035;
    gondola.rotation.z = Math.sin(t * 0.85) * 0.022;
    gondola.rotation.x = Math.cos(t * 0.7) * 0.015;
  };
  parent.add(gondola);
  return gondola;
}
function buildArena(parent) {
  const group = new fi();
  const floor = new Se(new Os(54, 34), matFloor);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);
  const water = new Se(new Os(140, 26), matCanalWater);
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, -0.35, CANAL_Z + 11);
  group.add(water);
  const stoneLight = [];
  const stoneDark = [];
  const palazzoWarm = [];
  const palazzoTerra = [];
  const palazzoCream = [];
  const woodDark = [];
  const crimsonAccent = [];
  const goldAccent = [];
  addBox(stoneLight, 56, 0.82, 1.3, 0, 0.06, CANAL_Z - 0.5);
  for (let x = -24; x <= 24; x += 4.8) {
    addCyl(stoneLight, 0.2, 0.26, 0.62, 10, x, 0.68, CANAL_Z - 0.5);
    addCyl(goldAccent, 0.17, 0.19, 0.09, 10, x, 1.02, CANAL_Z - 0.5);
  }
  const farQuayZ = CANAL_Z + 9.2;
  addBox(stoneLight, 64, 0.85, 3.2, 0, 0.05, farQuayZ);
  addBox(stoneDark, 64, 0.45, 0.45, 0, 0.65, farQuayZ + 1.4);
  for (let x = -26; x <= 26; x += 3.2) {
    addBox(stoneLight, 0.35, 0.65, 0.35, x, 0.72, farQuayZ - 1.3);
    addBox(goldAccent, 0.42, 0.08, 0.42, x, 1.08, farQuayZ - 1.3);
  }
  const palinaXs = [-19.5, -13, -7.2, 7.2, 13, 19.5];
  for (const px2 of palinaXs) {
    const pz = CANAL_Z + 2.2 + Math.abs(px2 % 3) * 0.35;
    addCyl(woodDark, 0.11, 0.13, 3.5, 10, px2, 1.25, pz, 0.04, 0, -0.03);
    addCyl(crimsonAccent, 0.122, 0.122, 0.4, 10, px2, 1.35, pz, 0.04, 0, -0.03);
    addCyl(crimsonAccent, 0.122, 0.122, 0.4, 10, px2, 2.15, pz, 0.04, 0, -0.03);
    addCyl(goldAccent, 0.128, 0.128, 0.14, 10, px2, 2.75, pz, 0.04, 0, -0.03);
    const finial = new Se(geoMooringFinial, matGold);
    finial.position.set(px2 - 0.05, 3.12, pz + 0.07);
    group.add(finial);
  }
  const wx2 = -15.5;
  const wz = -5.5;
  addCyl(stoneLight, 1.35, 1.45, 0.18, 16, wx2, 0.09, wz);
  addCyl(stoneLight, 0.92, 0.86, 0.95, 12, wx2, 0.65, wz);
  addCyl(stoneDark, 0.74, 0.74, 0.98, 12, wx2, 0.66, wz);
  addCyl(goldAccent, 0.96, 0.96, 0.08, 12, wx2, 1.12, wz);
  addCyl(stoneDark, 0.045, 0.045, 1.85, 8, wx2 - 0.82, 1.95, wz);
  addCyl(stoneDark, 0.045, 0.045, 1.85, 8, wx2 + 0.82, 1.95, wz);
  addBox(stoneDark, 1.72, 0.08, 0.08, wx2, 2.86, wz);
  const wellMask = new Se(geoWellMask, matMaskPorcelain);
  wellMask.position.set(wx2, 0.68, wz + 0.91);
  group.add(wellMask);
  const bz = CANAL_Z + 3.6;
  for (let i = -3; i <= 3; i++) {
    const bx2 = i * 1.15;
    const arch = Math.cos(i / 3 * (Math.PI / 2)) * 0.85;
    addBox(stoneLight, 1.25, 0.42, 4.2, bx2, 0.25 + arch, bz);
    for (const side of [-1.95, 1.95]) {
      addBox(stoneLight, 0.42, 0.78, 0.32, bx2, 0.8 + arch, bz + side);
      addBox(goldAccent, 1.25, 0.11, 0.42, bx2, 1.24 + arch, bz + side);
    }
  }
  const palazzi = [
    { x: -17.5, z: -17.5, w: 9.5, h: 11, d: 6, tone: "warm" },
    { x: -6.5, z: -18.5, w: 11, h: 13.5, d: 6.5, tone: "terra" },
    { x: 5.5, z: -17.5, w: 9, h: 10.5, d: 6, tone: "cream" },
    { x: 16.5, z: -18, w: 10.5, h: 16, d: 6.5, tone: "warm", tower: true },
    { x: -27, z: -9, w: 6, h: 11.5, d: 9, tone: "cream" },
    { x: -27.5, z: 2.5, w: 6, h: 9.5, d: 10, tone: "terra" },
    { x: -27, z: 12, w: 6, h: 10, d: 6, tone: "warm" },
    { x: 27, z: -9, w: 6, h: 12, d: 9, tone: "terra" },
    { x: 27.5, z: 2, w: 6, h: 10.5, d: 10, tone: "warm" },
    { x: 27, z: 12, w: 6, h: 9, d: 6, tone: "cream" }
  ];
  for (const p of palazzi) {
    const bucket = p.tone === "warm" ? palazzoWarm : p.tone === "terra" ? palazzoTerra : palazzoCream;
    addBox(bucket, p.w, p.h, p.d, p.x, p.h / 2, p.z);
    addBox(stoneLight, p.w + 0.5, 0.45, p.d + 0.5, p.x, p.h + 0.2, p.z);
    addBox(goldAccent, p.w + 0.3, 0.14, p.d + 0.3, p.x, p.h * 0.52, p.z);
    addBox(stoneDark, p.w + 0.3, 0.9, p.d + 0.3, p.x, 0.45, p.z);
    if (p.tower) {
      addBox(stoneLight, 4.4, 3.6, 4.4, p.x, p.h + 1.8, p.z);
      addBox(stoneDark, 2.4, 2.4, 4.6, p.x, p.h + 1.8, p.z);
      addBox(stoneDark, 4.6, 2.4, 2.4, p.x, p.h + 1.8, p.z);
      addCyl(palazzoTerra, 0.1, 3.2, 4.4, 4, p.x, p.h + 5.8, p.z, 0, Math.PI / 4, 0);
      addCyl(goldAccent, 0.28, 0.28, 0.55, 10, p.x, p.h + 8.2, p.z);
    }
    if (p.z < -15) {
      const faceZ = p.z + p.d / 2 + 0.05;
      const cols = Math.max(2, Math.floor(p.w / 3.2));
      for (let row = 0; row < 2; row++) {
        const wy2 = 3.4 + row * 3.8;
        if (wy2 + 1.4 > p.h) continue;
        for (let c = 0; c < cols; c++) {
          const wx22 = p.x - p.w / 2 + p.w / (cols + 1) * (c + 1);
          addBox(stoneDark, 0.95, 1.85, 0.12, wx22, wy2, faceZ);
          addBox(stoneLight, 1.25, 0.28, 0.25, wx22, wy2 + 1, faceZ);
          addCyl(stoneLight, 0.05, 0.65, 0.45, 4, wx22, wy2 + 1.32, faceZ, 0, Math.PI / 4, 0);
        }
      }
    }
  }
  pushMerged(group, stoneLight, matStoneLight);
  pushMerged(group, stoneDark, matStoneDark);
  pushMerged(group, palazzoWarm, matPalazzoWarm);
  pushMerged(group, palazzoTerra, matPalazzoTerra);
  pushMerged(group, palazzoCream, matPalazzoCream);
  pushMerged(group, woodDark, matWoodDark);
  pushMerged(group, crimsonAccent, matWaxSealCrimson);
  pushMerged(group, goldAccent, matGold);
  buildVenetianGondola(group, -10.2, CANAL_Z + 1.75, 0.08, 0);
  buildVenetianGondola(group, 10.6, CANAL_Z + 1.9, Math.PI - 0.1, 2.3);
  for (const p of LAMP_POSTS) {
    const post = new Se(geoPost, matBrass);
    post.position.set(p.x, 0, p.z);
    post.castShadow = true;
    group.add(post);
    const core = new Se(geoLanternGlow, matLanternCore);
    core.position.set(p.x, 2.72, p.z);
    group.add(core);
    const sprite = makeGlowSprite(16758876, 2.2, 0.5);
    sprite.position.set(p.x, 2.72, p.z);
    group.add(sprite);
    if (p.lit) {
      const light = new dl(16755015, 16, 15, 2);
      light.position.set(p.x, 2.8, p.z);
      group.add(light);
    }
  }
  parent.add(group);
}

// objects/remy-model.ts
function buildRemyModel() {
  const root = new fi();
  const limeGreenMat = new Vr({
    color: 7798531,
    emissive: 2249984,
    emissiveIntensity: 0.22,
    roughness: 0.35,
    metalness: 0.05
  });
  const darkOutlineMat = new Ln({
    color: 593168,
    side: Je
  });
  const maskWhiteMat = new Vr({
    color: 16317180,
    roughness: 0.25,
    metalness: 0.05
  });
  const blackFeatureMat = new Ln({ color: 592912 });
  const cloakTealMat = new Vr({
    color: 730410,
    roughness: 0.68,
    metalness: 0.1
  });
  const goldTrimMat = new Vr({
    color: 15120476,
    emissive: 9067024,
    emissiveIntensity: 0.25,
    roughness: 0.32,
    metalness: 0.78
  });
  const bootGeo = new Ji(0.24, 0.26, 0.36);
  const leftBoot = new Se(bootGeo, cloakTealMat);
  leftBoot.position.set(-0.2, 0.13, 0.03);
  leftBoot.castShadow = true;
  root.add(leftBoot);
  const rightBoot = new Se(bootGeo, cloakTealMat);
  rightBoot.position.set(0.2, 0.13, 0.03);
  rightBoot.castShadow = true;
  root.add(rightBoot);
  const bodyGroup = new fi();
  bodyGroup.position.y = 0.22;
  root.add(bodyGroup);
  const tunic = new Se(new wr(0.32, 0.44, 1.15, 16), cloakTealMat);
  tunic.position.y = 0.58;
  tunic.castShadow = true;
  bodyGroup.add(tunic);
  const placket = new Se(new Ji(0.14, 1.05, 0.04), goldTrimMat);
  placket.position.set(0, 0.56, 0.37);
  placket.rotation.x = -0.1;
  bodyGroup.add(placket);
  for (let b = 0; b < 5; b++) {
    const btn = new Se(new Br(0.028, 8, 8), goldTrimMat);
    btn.position.set(0, 0.94 - b * 0.17, 0.39 + b * 0.017);
    bodyGroup.add(btn);
  }
  const capeGeo = new wr(
    0.38,
    0.68,
    1.22,
    32,
    1,
    true,
    0.36,
    Math.PI * 2 - 0.72
  );
  const cPos = capeGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const y = cPos.getY(i);
    const z = cPos.getZ(i);
    if (y < 0 && z < 0) {
      cPos.setZ(i, z * 1.24);
    }
  }
  capeGeo.computeVertexNormals();
  const capeMesh = new Se(capeGeo, matRemyCapeFiligree);
  capeMesh.position.y = 0.61;
  capeMesh.castShadow = true;
  capeMesh.receiveShadow = true;
  bodyGroup.add(capeMesh);
  const capeInnerMat = new Vr({
    color: 464923,
    side: Je,
    roughness: 0.8
  });
  const capeInner = new Se(capeGeo, capeInnerMat);
  capeInner.position.copy(capeMesh.position);
  bodyGroup.add(capeInner);
  const collar = new Se(new Zo(0.38, 0.065, 10, 24), cloakTealMat);
  collar.rotation.x = Math.PI * 0.46;
  collar.position.set(0, 1.18, -0.02);
  bodyGroup.add(collar);
  const collarGoldRim = new Se(new Zo(0.42, 0.018, 8, 24), goldTrimMat);
  collarGoldRim.rotation.x = Math.PI * 0.46;
  collarGoldRim.position.set(0, 1.15, -0.02);
  bodyGroup.add(collarGoldRim);
  const hoodGeo = new Br(0.38, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.65);
  const hood = new Se(hoodGeo, cloakTealMat);
  hood.scale.set(1.05, 0.85, 1.15);
  hood.rotation.x = -0.65;
  hood.position.set(0, 1.08, -0.26);
  hood.castShadow = true;
  bodyGroup.add(hood);
  const headGroup = new fi();
  headGroup.position.set(0, 1.32, 0.02);
  bodyGroup.add(headGroup);
  const headShape = new Ki();
  headShape.moveTo(-0.56, 0.96);
  headShape.lineTo(-0.22, 0.96);
  headShape.lineTo(-0.22, 0.56);
  headShape.lineTo(0.22, 0.56);
  headShape.lineTo(0.22, 0.96);
  headShape.lineTo(0.56, 0.96);
  headShape.lineTo(0.56, 0.22);
  headShape.lineTo(0, -0.06);
  headShape.lineTo(-0.56, 0.22);
  headShape.closePath();
  const headDepth = 0.56;
  const headExtrudeGeo = new Go(headShape, {
    depth: headDepth,
    bevelEnabled: true,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    bevelSegments: 2
  });
  headExtrudeGeo.translate(0, 0, -headDepth / 2);
  const headMesh = new Se(headExtrudeGeo, limeGreenMat);
  headMesh.castShadow = true;
  headGroup.add(headMesh);
  const headOutline = new Se(headExtrudeGeo, darkOutlineMat);
  headOutline.scale.set(1.055, 1.045, 1.07);
  headGroup.add(headOutline);
  const maskShape = new Ki();
  maskShape.moveTo(-0.58, 0.56);
  maskShape.lineTo(0.58, 0.56);
  maskShape.lineTo(0.58, 0.34);
  maskShape.quadraticCurveTo(0.32, 0.22, 0.06, 0.34);
  maskShape.lineTo(-0.06, 0.34);
  maskShape.quadraticCurveTo(-0.32, 0.22, -0.58, 0.34);
  maskShape.closePath();
  const leftEyeHole = new $i();
  leftEyeHole.moveTo(-0.42, 0.48);
  leftEyeHole.lineTo(-0.16, 0.48);
  leftEyeHole.lineTo(-0.16, 0.36);
  leftEyeHole.lineTo(-0.42, 0.36);
  leftEyeHole.closePath();
  maskShape.holes.push(leftEyeHole);
  const rightEyeHole = new $i();
  rightEyeHole.moveTo(0.16, 0.48);
  rightEyeHole.lineTo(0.42, 0.48);
  rightEyeHole.lineTo(0.42, 0.36);
  rightEyeHole.lineTo(0.16, 0.36);
  rightEyeHole.closePath();
  maskShape.holes.push(rightEyeHole);
  const maskGeo = new Go(maskShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelSize: 0.01,
    bevelThickness: 0.01
  });
  const maskMesh = new Se(maskGeo, maskWhiteMat);
  maskMesh.position.set(0, 0, headDepth / 2 + 0.015);
  headGroup.add(maskMesh);
  const eyeBacking = new Se(new Os(0.92, 0.22), blackFeatureMat);
  eyeBacking.position.set(0, 0.42, headDepth / 2 + 0.022);
  headGroup.add(eyeBacking);
  const mouthMesh = new Se(new Ji(0.32, 0.032, 0.02), blackFeatureMat);
  mouthMesh.position.set(0, 0.16, headDepth / 2 + 0.025);
  headGroup.add(mouthMesh);
  const lanternPivot = new fi();
  lanternPivot.position.set(-0.56, 0.72, 0.16);
  bodyGroup.add(lanternPivot);
  const sleeve = new Se(new wr(0.11, 0.14, 0.42, 10), cloakTealMat);
  sleeve.position.y = -0.15;
  sleeve.rotation.z = -0.15;
  lanternPivot.add(sleeve);
  const cuff = new Se(new wr(0.145, 0.145, 0.06, 10), goldTrimMat);
  cuff.position.set(-0.03, -0.34, 0);
  cuff.rotation.z = -0.15;
  lanternPivot.add(cuff);
  const lanternObj = new fi();
  lanternObj.position.set(-0.05, -0.45, 0.06);
  lanternPivot.add(lanternObj);
  const handle = new Se(new Zo(0.11, 0.016, 8, 16, Math.PI), goldTrimMat);
  handle.position.y = 0.02;
  lanternObj.add(handle);
  const lCap = new Se(new Cr(0.17, 0.12, 6), goldTrimMat);
  lCap.position.y = -0.05;
  lanternObj.add(lCap);
  const lBase = new Se(new wr(0.15, 0.17, 0.07, 6), goldTrimMat);
  lBase.position.y = -0.42;
  lanternObj.add(lBase);
  const lanternGlowMat = new Vr({
    color: 16774064,
    emissive: 16754470,
    emissiveIntensity: 2.2,
    roughness: 0.15
  });
  const lCore = new Se(new wr(0.12, 0.11, 0.32, 6), lanternGlowMat);
  lCore.position.y = -0.24;
  lanternObj.add(lCore);
  for (let s36 = 0; s36 < 4; s36++) {
    const ang = s36 * Math.PI / 2 + Math.PI / 4;
    const strut = new Se(new wr(0.012, 0.012, 0.34, 6), goldTrimMat);
    strut.position.set(Math.cos(ang) * 0.12, -0.24, Math.sin(ang) * 0.12);
    lanternObj.add(strut);
  }
  root.scale.setScalar(0.8);
  return { root, body: bodyGroup, head: headGroup, lanternArm: lanternPivot };
}

// objects/player.ts
var geoAuraRing = new Xo(0.88, 1, 48);
var geoShieldRing = new Xo(1.05, 1.25, 48);
var matShieldRing = new Ln({
  color: 16769658,
  transparent: true,
  opacity: 0.55,
  side: Un
});
var geoHalo = new Xo(0.36, 0.54, 32);
var geoBellowsBoard = new Ji(0.34, 0.05, 0.42);
var geoBellowsTrim = new Ji(0.38, 0.02, 0.46);
var wingShape = new Ki();
wingShape.moveTo(0, 0);
wingShape.quadraticCurveTo(0.18, 0.12, 0.38, 0.04);
wingShape.quadraticCurveTo(0.24, -0.02, 0.3, -0.06);
wingShape.quadraticCurveTo(0.12, -0.08, 0, -0.06);
wingShape.closePath();
var geoWing = new qo(wingShape);
geoWing.rotateX(-Math.PI / 2);
var matAuraRing = new Ln({
  color: 16757575,
  transparent: true,
  opacity: 0.18,
  side: Un
});
var matHalo = new Ln({
  color: 14927205,
  transparent: true,
  opacity: 0.7,
  side: Un
});
var matBellowsWood = new Vr({
  color: 10253384,
  roughness: 0.7,
  metalness: 0.1
});
for (const g of [
  geoAuraRing,
  geoShieldRing,
  geoHalo,
  geoBellowsBoard,
  geoBellowsTrim,
  geoWing
]) {
  g.userData.shared = true;
}
matAuraRing.userData.shared = true;
matShieldRing.userData.shared = true;
matHalo.userData.shared = true;
matBellowsWood.userData.shared = true;
var BASE_SPEED = 6;
var ACCEL = 42;
var DRAG = 6;
var Player = class {
  group = new fi();
  vel = new C();
  hp = 4;
  maxHp = 4;
  invulnTimer = 0;
  auraRing;
  shieldRing;
  auraBase = 0.18;
  auraFlash = 0;
  light;
  lightBase = 62;
  flickerTime = 0;
  halo;
  bellowsTop;
  bellowsBottom;
  wingL;
  wingR;
  bellowsLevel = 0;
  bodyGroup;
  headGroup;
  lanternArm;
  walkPhase = 0;
  constructor(parent) {
    const model = buildRemyModel();
    this.group.add(model.root);
    this.bodyGroup = model.body;
    this.headGroup = model.head;
    this.lanternArm = model.lanternArm;
    const glow = makeGlowSprite(16757575, 2.5, 0.55);
    glow.position.set(-0.49, 0.2, 0.18);
    this.group.add(glow);
    this.light = new dl(16752174, 62, 16, 2);
    this.light.position.set(0.78, 1.35, 0.12);
    this.group.add(this.light);
    this.auraRing = new Se(geoAuraRing, matAuraRing);
    this.auraRing.rotation.x = -Math.PI / 2;
    this.auraRing.position.y = 0.05;
    this.group.add(this.auraRing);
    this.shieldRing = new Se(geoShieldRing, matShieldRing);
    this.shieldRing.rotation.x = -Math.PI / 2;
    this.shieldRing.position.y = 0.08;
    this.shieldRing.visible = false;
    this.group.add(this.shieldRing);
    const halo = new Se(geoHalo, matHalo);
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 2.18;
    halo.visible = false;
    this.halo = halo;
    this.group.add(halo);
    const bellowsTop = new Se(geoBellowsBoard, matBellowsWood);
    bellowsTop.position.set(0, 1.02, -0.44);
    bellowsTop.visible = false;
    const trimTop = new Se(geoBellowsTrim, matGold);
    trimTop.position.y = -0.035;
    bellowsTop.add(trimTop);
    this.bellowsTop = bellowsTop;
    this.group.add(bellowsTop);
    const bellowsBottom = new Se(geoBellowsBoard, matBellowsWood);
    bellowsBottom.position.set(0, 0.88, -0.44);
    bellowsBottom.visible = false;
    const trimBottom = new Se(geoBellowsTrim, matGold);
    trimBottom.position.y = -0.035;
    bellowsBottom.add(trimBottom);
    this.bellowsBottom = bellowsBottom;
    this.group.add(bellowsBottom);
    const wingL = new Se(geoWing, matGold);
    wingL.position.set(-0.34, 0.16, -0.05);
    wingL.rotation.y = Math.PI;
    wingL.visible = false;
    this.wingL = wingL;
    this.group.add(wingL);
    const wingR = new Se(geoWing, matGold);
    wingR.position.set(0.34, 0.16, -0.05);
    wingR.visible = false;
    this.wingR = wingR;
    this.group.add(wingR);
    parent.add(this.group);
  }
  get pos() {
    return this.group.position;
  }
  setAuraRadius(radius) {
    this.auraRing.scale.setScalar(radius);
  }
  pulseAura() {
    this.auraFlash = 1;
  }
  get auraOpacity() {
    return this.auraRing.material.opacity;
  }
  get auraRadius() {
    return this.auraRing.scale.x;
  }
  setSecretShield(on2) {
    this.shieldRing.visible = on2;
  }
  setSolarFlare(on2) {
    const mat = this.auraRing.material;
    if (on2) {
      mat.color.setHex(16771496);
      this.auraBase = 0.22;
      this.lightBase = 68;
    } else {
      mat.color.setHex(16757575);
      this.auraBase = 0.18;
      this.lightBase = 62;
    }
  }
  setSunLevel(level2) {
    this.halo.visible = level2 > 0;
    if (level2 > 0) {
      this.halo.scale.setScalar(1 + 0.12 * (level2 - 1));
      this.halo.material.opacity = 0.5 + 0.08 * level2;
    }
  }
  setBellowsLevel(level2) {
    this.bellowsLevel = level2;
    this.bellowsTop.visible = level2 > 0;
    this.bellowsBottom.visible = level2 > 0;
  }
  setBootsLevel(level2) {
    const visible = level2 > 0;
    this.wingL.visible = visible;
    this.wingR.visible = visible;
    if (visible) {
      const s36 = 0.8 + 0.15 * level2;
      this.wingL.scale.setScalar(s36);
      this.wingR.scale.setScalar(s36);
    }
  }
  update(dt, input2, bounds, speedMult) {
    const mv2 = input2.moveVector();
    this.vel.x += mv2.x * ACCEL * dt;
    this.vel.z += mv2.z * ACCEL * dt;
    const drag = Math.exp(-DRAG * dt);
    this.vel.x *= drag;
    this.vel.z *= drag;
    const max = BASE_SPEED * speedMult;
    const speed = this.vel.length();
    if (speed > max) this.vel.multiplyScalar(max / speed);
    this.group.position.x = bg.clamp(
      this.group.position.x + this.vel.x * dt,
      bounds.minX,
      bounds.maxX
    );
    this.group.position.z = bg.clamp(
      this.group.position.z + this.vel.z * dt,
      bounds.minZ,
      bounds.maxZ
    );
    if (speed > 0.5) {
      const targetYaw = Math.atan2(this.vel.x, this.vel.z);
      let d = targetYaw - this.group.rotation.y;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      this.group.rotation.y += d * (1 - Math.exp(-10 * dt));
    }
    const speedNorm = bg.clamp(speed / max, 0, 1);
    this.walkPhase += dt * (3 + speedNorm * 9);
    const bob = Math.sin(this.walkPhase) * 0.05 * speedNorm;
    const breathe = Math.sin(this.flickerTime * 1.6) * 0.012;
    this.bodyGroup.position.y = 0.22 + bob + breathe;
    this.headGroup.position.y = 1.32 + bob * 0.15 + breathe;
    this.group.rotation.x = bg.clamp(this.vel.z * 0.012, -0.08, 0.08);
    this.group.rotation.z = bg.clamp(-this.vel.x * 0.012, -0.08, 0.08);
    this.lanternArm.rotation.z = Math.sin(this.walkPhase) * 0.07 * speedNorm;
    if (this.bellowsLevel > 0) {
      const pump = (Math.sin(this.flickerTime * 3) + 1) / 2;
      const amp = 0.03 + 0.02 * this.bellowsLevel;
      this.bellowsTop.position.y = 1.02 + pump * amp;
      this.bellowsBottom.position.y = 0.88 - pump * amp;
    }
    if (this.wingL.visible) {
      const flutter = Math.sin(this.walkPhase * 2) * 0.12 * (0.4 + speedNorm);
      this.wingL.rotation.z = flutter;
      this.wingR.rotation.z = -flutter;
    }
    if (this.shieldRing.visible) {
      this.shieldRing.rotation.z += dt * 1.2;
      this.shieldRing.material.opacity = 0.4 + 0.2 * Math.sin(this.flickerTime * 4);
    }
    if (this.auraFlash > 0) this.auraFlash = Math.max(0, this.auraFlash - dt * 3);
    this.auraRing.material.opacity = this.auraBase + this.auraFlash * 0.35;
    this.flickerTime += dt;
    this.light.intensity = this.lightBase * (1 + 0.07 * Math.sin(this.flickerTime * 13) + 0.05 * Math.sin(this.flickerTime * 29 + 1.7));
    if (this.invulnTimer > 0) {
      this.invulnTimer -= dt;
      this.group.visible = Math.floor(this.invulnTimer * 12) % 2 === 0;
      if (this.invulnTimer <= 0) this.group.visible = true;
    }
  }
  takeHit(fromPos) {
    if (this.invulnTimer > 0) return false;
    this.hp -= 1;
    this.invulnTimer = 1;
    const dir = this.group.position.clone().sub(fromPos);
    dir.y = 0;
    if (dir.lengthSq() < 1e-3) dir.set(1, 0, 0);
    dir.normalize();
    this.vel.addScaledVector(dir, 14);
    return true;
  }
};

// objects/enemy.ts
var geoBody = latheGeometry([
  [1e-3, 0],
  [0.56, 0],
  [0.63, 0.07],
  [0.56, 0.32],
  [0.47, 0.68],
  [0.41, 0.96],
  [0.35, 1.2],
  [1e-3, 1.3]
], 16);
var geoCowl = latheGeometry([
  [1e-3, 1.2],
  [0.42, 1.22],
  [0.47, 1.42],
  [0.37, 1.62],
  [0.2, 1.74],
  [1e-3, 1.8]
], 14);
var geoShoulderMantle = latheGeometry([
  [0.36, 0.86],
  [0.57, 0.9],
  [0.52, 1.08],
  [0.41, 1.26],
  [0.32, 1.32]
], 16);
var enemyMaskShape = new Ki();
enemyMaskShape.moveTo(-0.3, 0.14);
enemyMaskShape.quadraticCurveTo(-0.32, 0.3, 0, 0.32);
enemyMaskShape.quadraticCurveTo(0.32, 0.3, 0.3, 0.14);
enemyMaskShape.quadraticCurveTo(0.24, -0.14, 0, -0.3);
enemyMaskShape.quadraticCurveTo(-0.24, -0.14, -0.3, 0.14);
var geoEnemyMask = new Go(enemyMaskShape, {
  depth: 0.085,
  bevelEnabled: true,
  bevelThickness: 0.025,
  bevelSize: 0.025,
  bevelSegments: 2,
  curveSegments: 14
});
var geoEyeSocket = new Br(0.056, 8, 6);
var geoJesterRuff = new Zo(0.42, 0.072, 8, 18);
var geoRuffPetal = new Cr(0.078, 0.16, 5);
var geoJesterHorn = new Cr(0.09, 0.54, 8);
var geoGoldStar = new Or(0.066, 0);
var geoPlagueBeakBase = new Cr(0.125, 0.34, 8);
var geoPlagueBeakTip = new Cr(0.075, 0.28, 8);
var geoGoggleRim = new Zo(0.066, 0.016, 6, 14);
var geoHatBrim = new wr(0.68, 0.7, 0.045, 20);
var geoHatBand = new wr(0.32, 0.33, 0.06, 16);
var geoHatCrown = new wr(0.26, 0.32, 0.28, 16);
var eliteUShape = new Ki();
eliteUShape.moveTo(-0.34, 0.38);
eliteUShape.lineTo(-0.15, 0.38);
eliteUShape.lineTo(-0.15, 0.15);
eliteUShape.lineTo(0.15, 0.15);
eliteUShape.lineTo(0.15, 0.38);
eliteUShape.lineTo(0.34, 0.38);
eliteUShape.lineTo(0.34, -0.14);
eliteUShape.lineTo(0, -0.32);
eliteUShape.lineTo(-0.34, -0.14);
eliteUShape.closePath();
var geoEliteHead = new Go(eliteUShape, {
  depth: 0.32,
  bevelEnabled: true,
  bevelThickness: 0.02,
  bevelSize: 0.02,
  bevelSegments: 2
});
geoEliteHead.center();
var geoEliteHeadRim = new Go(eliteUShape, {
  depth: 0.3,
  bevelEnabled: true,
  bevelThickness: 0.025,
  bevelSize: 0.044,
  bevelSegments: 1
});
geoEliteHeadRim.center();
var geoEliteHorn = new Cr(0.065, 0.36, 6);
var geoPauldron = new Br(0.26, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
var geoPauldronTrim = new Zo(0.25, 0.022, 6, 16);
var geoCloakHem = new Zo(0.59, 0.028, 8, 22);
var geoBelt = new Zo(0.46, 0.038, 8, 20);
var geoCrackLine = new Ji(0.018, 0.24, 0.02);
var geoSwordBlade = new Ji(0.12, 1.32, 0.03);
var geoSwordFuller = new Ji(0.035, 1.12, 0.042);
var geoSwordGuard = new Ji(0.42, 0.075, 0.085);
var geoSwordPommel = new Or(0.08, 0);
var geoEnemyHitRing = new Xo(0.55, 0.82, 24);
for (const g of [
  geoBody,
  geoCowl,
  geoShoulderMantle,
  geoEnemyMask,
  geoEyeSocket,
  geoJesterRuff,
  geoRuffPetal,
  geoJesterHorn,
  geoGoldStar,
  geoPlagueBeakBase,
  geoPlagueBeakTip,
  geoGoggleRim,
  geoHatBrim,
  geoHatBand,
  geoHatCrown,
  geoEliteHead,
  geoEliteHeadRim,
  geoEliteHorn,
  geoPauldron,
  geoPauldronTrim,
  geoCloakHem,
  geoBelt,
  geoCrackLine,
  geoSwordBlade,
  geoSwordFuller,
  geoSwordGuard,
  geoSwordPommel,
  geoEnemyHitRing
]) {
  g.userData.shared = true;
}
var Enemy = class {
  group = new fi();
  hp;
  maxHp;
  speed;
  flashTimer = 0;
  baseScale = 1;
  bodyMaterials = [];
  originalEmissive = [];
  fogHideMeshes = [];
  hitRing;
  knockback = new C();
  phase = Math.random() * Math.PI * 2;
  lastTarget = new C();
  constructor(parent, x, z, hp2, speed) {
    this.hp = hp2;
    this.maxHp = hp2;
    this.speed = speed;
    const hitRingMat = new Ln({
      color: 16770180,
      transparent: true,
      opacity: 0,
      side: Un,
      blending: Au,
      depthWrite: false
    });
    this.hitRing = new Se(geoEnemyHitRing, hitRingMat);
    this.hitRing.rotation.x = -Math.PI / 2;
    this.hitRing.position.y = 0.06;
    this.hitRing.visible = false;
    this.group.add(this.hitRing);
    this.group.position.set(x, 0, z);
    parent.add(this.group);
  }
  get dead() {
    return this.hp <= 0;
  }
  /** Blade-hit cooldown timestamp (0.4s per target, used by Orbiting Blades). */
  lastBladeHit = -99;
  /**
   * Apply weapon damage. Returns true when this hit killed the enemy.
   * Every hit flashes (hit-ring + emissive + squash recoil) via flash().
   * DIPERTAHANKAN saat integrasi remodel enemy Alvin 29 Nov 13:07 WIB —
   * file kiriman Alvin tidak membawa method ini, padahal systems/weapons.ts
   * memanggilnya (12 error typecheck tanpa ini).
   */
  takeDamage(amount) {
    this.hp -= amount;
    this.flash();
    return this.hp <= 0;
  }
  registerFlashMat(mat) {
    this.bodyMaterials.push(mat);
    this.originalEmissive.push({ color: mat.emissive.getHex(), intensity: mat.emissiveIntensity });
  }
  /** Clear visual feedback when hit by player's weapons: bright flash, expanding ground hit-ring, squash recoil & micro-knockback. */
  flash() {
    this.flashTimer = 0.18;
    for (const mat of this.bodyMaterials) {
      mat.emissive.setHex(16771496);
      mat.emissiveIntensity = 2.4;
    }
    this.hitRing.visible = true;
    this.hitRing.scale.setScalar(0.75);
    this.hitRing.material.opacity = 0.92;
    const push = this.group.position.clone().sub(this.lastTarget);
    push.y = 0;
    if (push.lengthSq() > 1e-4) {
      push.normalize().multiplyScalar(this.baseScale > 1.2 ? 3.2 : 5.5);
      this.knockback.copy(push);
    }
  }
  applyFog(dist, lightRadius) {
    const visible = dist <= lightRadius + 1.5;
    for (const obj of this.fogHideMeshes) obj.visible = visible;
  }
  update(dt, target) {
    this.lastTarget.copy(target);
    const dir = target.clone().sub(this.group.position);
    dir.y = 0;
    const dist = dir.length();
    if (dist > 1e-3) {
      dir.divideScalar(dist);
      this.group.position.addScaledVector(dir, this.speed * dt);
      this.group.rotation.y = Math.atan2(dir.x, dir.z);
    }
    if (this.knockback.lengthSq() > 0.01) {
      this.group.position.addScaledVector(this.knockback, dt);
      this.knockback.multiplyScalar(Math.exp(-14 * dt));
    }
    this.phase += dt * 5;
    this.group.position.y = Math.abs(Math.sin(this.phase)) * 0.07;
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      const t = Math.max(0, this.flashTimer / 0.18);
      this.group.scale.set(
        this.baseScale * (1 + 0.14 * t),
        this.baseScale * (1 - 0.1 * t),
        this.baseScale * (1 + 0.14 * t)
      );
      this.hitRing.scale.setScalar(0.75 + (1 - t) * 1.15);
      this.hitRing.material.opacity = 0.92 * t;
      if (this.flashTimer <= 0) {
        this.group.scale.setScalar(this.baseScale);
        this.hitRing.visible = false;
        for (let i = 0; i < this.bodyMaterials.length; i++) {
          this.bodyMaterials[i].emissive.setHex(this.originalEmissive[i].color);
          this.bodyMaterials[i].emissiveIntensity = this.originalEmissive[i].intensity;
        }
      }
    }
  }
  dispose() {
    for (const mat of this.bodyMaterials) mat.dispose();
    this.hitRing.material.dispose();
  }
};
var Shambler = class extends Enemy {
  constructor(parent, x, z, hp2, speed) {
    super(parent, x, z, hp2, speed);
    this.baseScale = 0.9;
    const bodyMat = matClothDark.clone();
    this.registerFlashMat(bodyMat);
    const body = new Se(geoBody, bodyMat);
    body.castShadow = true;
    this.group.add(body);
    const shawl = new Se(geoShoulderMantle, bodyMat);
    shawl.castShadow = true;
    this.group.add(shawl);
    const hem = new Se(geoCloakHem, matMaskPale);
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.07;
    this.group.add(hem);
    const cowl = new Se(geoCowl, bodyMat);
    cowl.castShadow = true;
    this.group.add(cowl);
    const mask = new Se(geoEnemyMask, matMaskCracked);
    mask.position.set(0, 1.45, 0.33);
    this.group.add(mask);
    this.fogHideMeshes.push(body, shawl, hem, cowl, mask);
    for (const ex2 of [-0.11, 0.11]) {
      const eye = new Se(geoEyeSocket, matEyeSocket);
      eye.position.set(ex2, 1.48, 0.43);
      this.group.add(eye);
      this.fogHideMeshes.push(eye);
    }
    this.group.scale.setScalar(this.baseScale);
  }
};
var Stalker = class extends Enemy {
  constructor(parent, x, z, hp2, speed) {
    super(parent, x, z, hp2, speed);
    this.baseScale = 1.04;
    const bodyMat = matStalkerCloth.clone();
    this.registerFlashMat(bodyMat);
    const body = new Se(geoBody, bodyMat);
    body.castShadow = true;
    this.group.add(body);
    const cowl = new Se(geoCowl, bodyMat);
    cowl.castShadow = true;
    this.group.add(cowl);
    const ruff = new Se(geoJesterRuff, matMaskPorcelain);
    ruff.rotation.x = Math.PI / 2;
    ruff.position.set(0, 1.24, 0);
    this.group.add(ruff);
    this.fogHideMeshes.push(body, cowl, ruff);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      const petal = new Se(geoRuffPetal, i % 2 === 0 ? matGold : bodyMat);
      petal.position.set(Math.cos(a) * 0.47, 1.22, Math.sin(a) * 0.47);
      petal.rotation.z = -Math.cos(a) * 1.15;
      petal.rotation.x = Math.sin(a) * 1.15;
      this.group.add(petal);
      this.fogHideMeshes.push(petal);
    }
    const mask = new Se(geoEnemyMask, matMaskPorcelain);
    mask.position.set(0, 1.45, 0.33);
    this.group.add(mask);
    this.fogHideMeshes.push(mask);
    for (const ex2 of [-0.11, 0.11]) {
      const eye = new Se(geoEyeSocket, matEyeSocket);
      eye.position.set(ex2, 1.48, 0.43);
      this.group.add(eye);
      this.fogHideMeshes.push(eye);
    }
    for (const side of [-1, 1]) {
      const horn = new Se(geoJesterHorn, bodyMat);
      horn.position.set(side * 0.28, 1.86, 0.04);
      horn.rotation.z = -side * 0.62;
      const bell = new Se(geoGoldStar, matGold);
      bell.position.set(side * 0.44, 2.06, 0.04);
      this.group.add(horn, bell);
      this.fogHideMeshes.push(horn, bell);
    }
    const star = new Se(geoGoldStar, matGold);
    star.position.set(0.14, 1.36, 0.43);
    this.group.add(star);
    this.fogHideMeshes.push(star);
    this.group.scale.setScalar(this.baseScale);
  }
};
var Brute = class extends Enemy {
  elite;
  constructor(parent, x, z, hp2, speed, elite = false) {
    super(parent, x, z, hp2, speed);
    this.elite = elite;
    this.baseScale = elite ? 1.48 : 1.38;
    const bodyMat = (elite ? matEliteCrimson : matBruteCloth).clone();
    this.registerFlashMat(bodyMat);
    const body = new Se(geoBody, bodyMat);
    body.castShadow = true;
    this.group.add(body);
    this.fogHideMeshes.push(body);
    if (elite) {
      const cloakHem = new Se(geoCloakHem, matGold);
      cloakHem.rotation.x = Math.PI / 2;
      cloakHem.position.y = 0.08;
      this.group.add(cloakHem);
      const belt = new Se(geoBelt, matGold);
      belt.rotation.x = Math.PI / 2;
      belt.position.y = 0.72;
      this.group.add(belt);
      this.fogHideMeshes.push(cloakHem, belt);
      for (const side of [-1, 1]) {
        const pauldron = new Se(geoPauldron, bodyMat);
        pauldron.position.set(side * 0.46, 1.15, 0);
        pauldron.rotation.z = -side * 0.38;
        const pTrim = new Se(geoPauldronTrim, matGold);
        pTrim.rotation.x = Math.PI / 2;
        pTrim.position.y = 0.02;
        pauldron.add(pTrim);
        this.group.add(pauldron);
        this.fogHideMeshes.push(pauldron);
      }
      const headGroup = new fi();
      headGroup.position.set(0, 1.56, 0.02);
      this.group.add(headGroup);
      const headRim = new Se(geoEliteHeadRim, matGold);
      headRim.position.z = -0.01;
      headGroup.add(headRim);
      const headMesh = new Se(geoEliteHead, bodyMat);
      headGroup.add(headMesh);
      const mask = new Se(geoEnemyMask, matMaskPorcelain);
      mask.scale.set(1.08, 0.92, 1);
      mask.position.set(0, 0.02, 0.16);
      headGroup.add(mask);
      const crack = new Se(geoCrackLine, matGold);
      crack.position.set(0.14, -0.06, 0.25);
      crack.rotation.z = 0.32;
      headGroup.add(crack);
      for (const side of [-1, 1]) {
        const horn = new Se(geoEliteHorn, matGold);
        horn.position.set(side * 0.24, 0.28, 0.2);
        horn.rotation.z = -side * 0.45;
        horn.rotation.x = 0.25;
        headGroup.add(horn);
        this.fogHideMeshes.push(horn);
      }
      this.fogHideMeshes.push(headRim, headMesh, mask, crack);
      for (const ex2 of [-0.12, 0.12]) {
        const eye = new Se(geoEyeSocket, matEyesRed);
        eye.position.set(ex2, 0.06, 0.255);
        headGroup.add(eye);
        this.fogHideMeshes.push(eye);
      }
      const sword = new fi();
      const blade = new Se(geoSwordBlade, matGold);
      blade.position.y = 0.65;
      sword.add(blade);
      const fuller = new Se(geoSwordFuller, matBrass);
      fuller.position.y = 0.65;
      sword.add(fuller);
      const guard = new Se(geoSwordGuard, matBrass);
      sword.add(guard);
      const pommel = new Se(geoSwordPommel, matGold);
      pommel.position.y = -0.22;
      sword.add(pommel);
      sword.position.set(0.64, 0.72, 0.22);
      sword.rotation.set(0.35, 0, -0.22);
      this.group.add(sword);
      this.fogHideMeshes.push(sword);
    } else {
      const mantle = new Se(geoShoulderMantle, bodyMat);
      mantle.castShadow = true;
      this.group.add(mantle);
      const cowl = new Se(geoCowl, bodyMat);
      cowl.castShadow = true;
      this.group.add(cowl);
      const mask = new Se(geoEnemyMask, matMaskPale);
      mask.position.set(0, 1.45, 0.33);
      this.group.add(mask);
      const beakBase = new Se(geoPlagueBeakBase, matMaskPorcelain);
      beakBase.position.set(0, 1.41, 0.52);
      beakBase.rotation.x = Math.PI * 0.52;
      this.group.add(beakBase);
      const beakTip = new Se(geoPlagueBeakTip, matMaskPorcelain);
      beakTip.position.set(0, 1.33, 0.74);
      beakTip.rotation.x = Math.PI * 0.66;
      this.group.add(beakTip);
      const hatGroup = new fi();
      hatGroup.position.set(0, 1.74, 0.04);
      hatGroup.rotation.x = -0.06;
      this.group.add(hatGroup);
      const brim = new Se(geoHatBrim, matClothDark);
      hatGroup.add(brim);
      const band = new Se(geoHatBand, matGold);
      band.position.y = 0.04;
      hatGroup.add(band);
      const crown = new Se(geoHatCrown, matClothDark);
      crown.position.y = 0.14;
      hatGroup.add(crown);
      this.fogHideMeshes.push(mantle, cowl, mask, beakBase, beakTip, hatGroup);
      for (const ex2 of [-0.11, 0.11]) {
        const eye = new Se(geoEyeSocket, matEyeSocket);
        eye.position.set(ex2, 1.48, 0.43);
        this.group.add(eye);
        const goggle = new Se(geoGoggleRim, matBrass);
        goggle.position.set(ex2, 1.48, 0.44);
        this.group.add(goggle);
        this.fogHideMeshes.push(eye, goggle);
      }
    }
    this.group.scale.setScalar(this.baseScale);
  }
};

// objects/boss.ts
var BOSS_MAX_HP = 36;
var geoRobe = latheGeometry([
  [1e-3, 0],
  [0.6, 0],
  [0.66, 0.09],
  [0.59, 0.42],
  [0.51, 0.88],
  [0.44, 1.24],
  [0.38, 1.5],
  [1e-3, 1.62]
], 18);
var geoCowl2 = latheGeometry([
  [1e-3, 1.44],
  [0.44, 1.46],
  [0.49, 1.7],
  [0.38, 1.94],
  [0.19, 2.08],
  [1e-3, 2.14]
], 16);
var geoRibArc = new Zo(0.32, 0.022, 6, 14, Math.PI * 0.72);
var geoTatteredShawl = latheGeometry([
  [0.38, 1.05],
  [0.58, 1.1],
  [0.52, 1.32],
  [0.4, 1.48]
], 16);
var geoDogeBackMantle = new wr(0.41, 0.65, 1.4, 20, 1, true, Math.PI * 0.58, Math.PI * 0.84);
var geoDogeHighCollar = new wr(0.54, 0.42, 0.36, 20, 1, true, Math.PI * 0.55, Math.PI * 0.9);
var geoErmineCape = latheGeometry([
  [0.34, 1.15],
  [0.6, 1.18],
  [0.64, 1.34],
  [0.45, 1.5],
  [0.32, 1.54]
], 20);
var geoErmineSpot = new Br(0.026, 6, 4);
var geoCornoBase = new wr(0.28, 0.33, 0.26, 16);
var geoCornoHorn = new Cr(0.17, 0.42, 10);
var geoCornoBand = new Zo(0.31, 0.036, 8, 22);
var geoCornoCrest = new Or(0.065, 0);
var bossMaskShape = new Ki();
bossMaskShape.moveTo(-0.32, 0.16);
bossMaskShape.quadraticCurveTo(-0.34, 0.34, 0, 0.36);
bossMaskShape.quadraticCurveTo(0.34, 0.34, 0.32, 0.16);
bossMaskShape.quadraticCurveTo(0.26, -0.16, 0, -0.34);
bossMaskShape.quadraticCurveTo(-0.26, -0.16, -0.32, 0.16);
var geoBossMask = new Go(bossMaskShape, {
  depth: 0.09,
  bevelEnabled: true,
  bevelThickness: 0.03,
  bevelSize: 0.03,
  bevelSegments: 2,
  curveSegments: 14
});
var geoEyeSocket2 = new Br(0.06, 8, 6);
var geoSkullCrack = new Ji(0.02, 0.26, 0.025);
var geoStaff = new wr(0.04, 0.045, 2.45, 10);
var geoOarBlade = new Ji(0.24, 0.72, 0.045);
var geoOarTrim = new Ji(0.26, 0.06, 0.055);
var geoLanternCage = latheGeometry([
  [1e-3, 0],
  [0.14, 0],
  [0.19, 0.05],
  [0.2, 0.18],
  [0.17, 0.3],
  [0.1, 0.38],
  [1e-3, 0.42]
], 6);
var geoLanternCore = new wr(0.11, 0.1, 0.22, 6);
var geoOrb = new Or(0.23, 1);
var geoOrbRing = new Zo(0.31, 0.026, 6, 18);
var geoShadowShard = new Or(0.14, 0);
var geoShadowAuraRing = new Xo(0.62, 0.78, 32);
var geoDangerDisc = new Do(1.85, 32);
var geoDangerRing = new Xo(1.7, 1.9, 32);
var geoProjectile = new Or(0.36, 1);
var geoBossHitRing = new Xo(0.75, 1, 32);
var geoNovaRing = new Xo(0.84, 1, 48);
for (const g of [
  geoRobe,
  geoCowl2,
  geoRibArc,
  geoTatteredShawl,
  geoDogeBackMantle,
  geoDogeHighCollar,
  geoErmineCape,
  geoErmineSpot,
  geoCornoBase,
  geoCornoHorn,
  geoCornoBand,
  geoCornoCrest,
  geoBossMask,
  geoEyeSocket2,
  geoSkullCrack,
  geoStaff,
  geoOarBlade,
  geoOarTrim,
  geoLanternCage,
  geoLanternCore,
  geoOrb,
  geoOrbRing,
  geoShadowShard,
  geoShadowAuraRing,
  geoDangerDisc,
  geoDangerRing,
  geoProjectile,
  geoBossHitRing,
  geoNovaRing
]) {
  g.userData.shared = true;
}
var Boss = class {
  group = new fi();
  hp;
  maxHp;
  speed;
  flashTimer = 0;
  /** Blade-hit cooldown timestamp (0.4s, used by Orbiting Blades). */
  lastBladeHit = -99;
  throwAtk = {
    phase: "idle",
    target: new C(),
    landed: false,
    hitPlayer: false
  };
  baseScale = 1.5;
  robeMaterial;
  originalEmissiveColor;
  originalEmissiveIntensity;
  hitRing;
  parent;
  attackCooldown = 2.6;
  attackTimer = 0;
  attackCycle = 0;
  startPos = new C();
  zoneGroup;
  zoneDisc;
  projectile;
  // Special attack pools
  fanProjectiles = [];
  novas = [];
  hazards = [];
  constructor(parent, x, z, hp2, speed, robeMat) {
    this.parent = parent;
    this.hp = hp2;
    this.maxHp = hp2;
    this.speed = speed;
    this.robeMaterial = robeMat.clone();
    this.originalEmissiveColor = this.robeMaterial.emissive.getHex();
    this.originalEmissiveIntensity = this.robeMaterial.emissiveIntensity;
    const robe = new Se(geoRobe, this.robeMaterial);
    robe.castShadow = true;
    this.group.add(robe);
    const hitRingMat = new Ln({
      color: 16770180,
      transparent: true,
      opacity: 0,
      side: Un,
      blending: Au,
      depthWrite: false
    });
    this.hitRing = new Se(geoBossHitRing, hitRingMat);
    this.hitRing.rotation.x = -Math.PI / 2;
    this.hitRing.position.y = 0.06;
    this.hitRing.visible = false;
    this.group.add(this.hitRing);
    this.zoneGroup = new fi();
    const discMat = new Ln({
      color: 14427686,
      transparent: true,
      opacity: 0.25,
      side: Un,
      depthWrite: false
    });
    this.zoneDisc = new Se(geoDangerDisc, discMat);
    this.zoneDisc.rotation.x = -Math.PI / 2;
    this.zoneGroup.add(this.zoneDisc);
    const borderMat = new Ln({
      color: 16281969,
      transparent: true,
      opacity: 0.85,
      side: Un,
      depthWrite: false
    });
    const border = new Se(geoDangerRing, borderMat);
    border.rotation.x = -Math.PI / 2;
    this.zoneGroup.add(border);
    this.zoneGroup.position.y = 0.07;
    this.zoneGroup.visible = false;
    parent.add(this.zoneGroup);
    this.projectile = new Se(geoProjectile, matGold);
    this.projectile.visible = false;
    parent.add(this.projectile);
    this.group.position.set(x, 0, z);
    parent.add(this.group);
  }
  get dead() {
    return this.hp <= 0;
  }
  /** Clear visual feedback when hit by player weapons. */
  /**
   * Apply weapon damage. Returns true when this hit killed the boss.
   * Every hit flashes (hit-ring + emissive + squash recoil) via flash().
   * DIPERTAHANKAN saat integrasi remodel boss Alvin 29 Nov 13:07 WIB —
   * file kiriman Alvin tidak membawa method ini, padahal systems/weapons.ts
   * memanggilnya (12 error typecheck tanpa ini).
   */
  takeDamage(amount) {
    this.hp -= amount;
    this.flash();
    return this.hp <= 0;
  }
  flash() {
    this.flashTimer = 0.16;
    this.robeMaterial.emissive.setHex(16771496);
    this.robeMaterial.emissiveIntensity = 2.2;
    this.hitRing.visible = true;
    this.hitRing.scale.setScalar(0.85);
    this.hitRing.material.opacity = 0.92;
  }
  spawnFanWave(playerPos) {
    const dir = playerPos.clone().sub(this.group.position);
    dir.y = 0;
    const baseAngle = dir.lengthSq() > 1e-3 ? Math.atan2(dir.x, dir.z) : 0;
    for (const offset of [-0.36, 0, 0.36]) {
      const a = baseAngle + offset;
      const mesh = new Se(geoProjectile, matGhostLantern);
      mesh.position.set(
        this.group.position.x + Math.sin(a) * 1.4,
        0.75,
        this.group.position.z + Math.cos(a) * 1.4
      );
      this.parent.add(mesh);
      this.fanProjectiles.push({
        mesh,
        vel: new C(Math.sin(a) * 8.6, 0, Math.cos(a) * 8.6),
        life: 2.6
      });
    }
  }
  spawnGoldenNova() {
    const novaMat = new Ln({
      color: 16765545,
      transparent: true,
      opacity: 0.92,
      side: Un,
      blending: Au,
      depthWrite: false
    });
    const mesh = new Se(geoNovaRing, novaMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(this.group.position.x, 0.14, this.group.position.z);
    mesh.scale.setScalar(1.5);
    this.parent.add(mesh);
    this.novas.push({
      mesh,
      radius: 1.5,
      maxRadius: 9.2,
      speed: 7.4,
      hit: false
    });
  }
  spawnCipherEruption(playerPos) {
    for (let i = 0; i < 3; i++) {
      const angle = i / 3 * Math.PI * 2 + Math.random() * 0.8;
      const dist = i === 0 ? 0.4 : 2.3 + Math.random() * 1.2;
      const hx2 = bg.clamp(playerPos.x + Math.cos(angle) * dist, BOUNDS.minX + 1.5, BOUNDS.maxX - 1.5);
      const hz = bg.clamp(playerPos.z + Math.sin(angle) * dist, BOUNDS.minZ + 1.5, BOUNDS.maxZ - 1.5);
      const hzGroup = new fi();
      hzGroup.position.set(hx2, 0.08, hz);
      const discMat = new Ln({
        color: 11032055,
        transparent: true,
        opacity: 0.2,
        side: Un,
        depthWrite: false
      });
      const disc = new Se(geoDangerDisc, discMat);
      disc.rotation.x = -Math.PI / 2;
      hzGroup.add(disc);
      const borderMat = new Ln({
        color: 14202110,
        transparent: true,
        opacity: 0.82,
        side: Un,
        depthWrite: false
      });
      const border = new Se(geoDangerRing, borderMat);
      border.rotation.x = -Math.PI / 2;
      hzGroup.add(border);
      this.parent.add(hzGroup);
      this.hazards.push({
        group: hzGroup,
        disc,
        timer: 0.95,
        maxTime: 0.95,
        exploded: false
      });
    }
  }
  update(dt, playerPos) {
    this.throwAtk.landed = false;
    this.throwAtk.hitPlayer = false;
    const toPlayer = playerPos.clone().sub(this.group.position);
    toPlayer.y = 0;
    const dist = toPlayer.length();
    if (dist > 1e-3) {
      toPlayer.divideScalar(dist);
      this.group.position.addScaledVector(toPlayer, this.speed * dt);
      this.group.rotation.y = Math.atan2(toPlayer.x, toPlayer.z);
    }
    this.group.position.x = bg.clamp(this.group.position.x, BOUNDS.minX, BOUNDS.maxX);
    this.group.position.z = bg.clamp(this.group.position.z, BOUNDS.minZ, BOUNDS.maxZ);
    if (this.throwAtk.phase === "idle") {
      this.attackCooldown -= dt;
      if (this.attackCooldown <= 0) {
        this.attackCycle += 1;
        this.throwAtk.phase = "windup";
        this.attackTimer = 0.75;
        this.throwAtk.target.set(
          bg.clamp(playerPos.x, BOUNDS.minX + 1.5, BOUNDS.maxX - 1.5),
          0,
          bg.clamp(playerPos.z, BOUNDS.minZ + 1.5, BOUNDS.maxZ - 1.5)
        );
        this.zoneGroup.position.set(this.throwAtk.target.x, 0.07, this.throwAtk.target.z);
        this.zoneGroup.visible = true;
        if (this.attackCycle % 2 === 0) {
          this.launchSpecialAttack(playerPos);
        }
      }
    } else if (this.throwAtk.phase === "windup") {
      this.attackTimer -= dt;
      const charge = 1 - Math.max(0, this.attackTimer / 0.75);
      this.zoneDisc.scale.setScalar(0.35 + 0.65 * charge);
      if (this.attackTimer <= 0) {
        this.throwAtk.phase = "flight";
        this.attackTimer = 0.45;
        this.startPos.copy(this.group.position);
        this.projectile.visible = true;
      }
    } else if (this.throwAtk.phase === "flight") {
      this.attackTimer -= dt;
      const t = 1 - Math.max(0, this.attackTimer / 0.45);
      this.projectile.position.lerpVectors(this.startPos, this.throwAtk.target, t);
      this.projectile.position.y = 1.4 + Math.sin(t * Math.PI) * 3.8;
      this.projectile.rotation.x += dt * 10;
      this.projectile.rotation.y += dt * 8;
      if (this.attackTimer <= 0) {
        this.throwAtk.phase = "idle";
        this.throwAtk.landed = true;
        this.zoneGroup.visible = false;
        this.projectile.visible = false;
        this.attackCooldown = 2.8;
        const dx2 = playerPos.x - this.throwAtk.target.x;
        const dz = playerPos.z - this.throwAtk.target.z;
        if (dx2 * dx2 + dz * dz <= 1.85 * 1.85) {
          this.throwAtk.hitPlayer = true;
        }
      }
    }
    for (let i = this.fanProjectiles.length - 1; i >= 0; i--) {
      const p = this.fanProjectiles[i];
      p.life -= dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.y += dt * 6;
      const dx2 = p.mesh.position.x - playerPos.x;
      const dz = p.mesh.position.z - playerPos.z;
      if (dx2 * dx2 + dz * dz < 0.9 * 0.9) {
        this.throwAtk.landed = true;
        this.throwAtk.hitPlayer = true;
        p.life = 0;
      }
      if (p.life <= 0) {
        this.parent.remove(p.mesh);
        this.fanProjectiles.splice(i, 1);
      }
    }
    for (let i = this.novas.length - 1; i >= 0; i--) {
      const n = this.novas[i];
      n.radius += n.speed * dt;
      n.mesh.scale.setScalar(n.radius);
      const prog = n.radius / n.maxRadius;
      n.mesh.material.opacity = 0.92 * (1 - prog * 0.85);
      if (!n.hit) {
        const dx2 = n.mesh.position.x - playerPos.x;
        const dz = n.mesh.position.z - playerPos.z;
        const d = Math.sqrt(dx2 * dx2 + dz * dz);
        if (Math.abs(d - n.radius) < 0.75) {
          n.hit = true;
          this.throwAtk.landed = true;
          this.throwAtk.hitPlayer = true;
        }
      }
      if (n.radius >= n.maxRadius) {
        this.parent.remove(n.mesh);
        n.mesh.material.dispose();
        this.novas.splice(i, 1);
      }
    }
    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      h.timer -= dt;
      const charge = 1 - Math.max(0, h.timer / h.maxTime);
      h.disc.material.opacity = 0.2 + charge * 0.55;
      h.disc.scale.setScalar(0.35 + 0.65 * charge);
      if (h.timer <= 0 && !h.exploded) {
        h.exploded = true;
        const dx2 = h.group.position.x - playerPos.x;
        const dz = h.group.position.z - playerPos.z;
        if (dx2 * dx2 + dz * dz <= 1.85 * 1.85) {
          this.throwAtk.landed = true;
          this.throwAtk.hitPlayer = true;
        }
      }
      if (h.timer <= -0.18) {
        for (const c of h.group.children) c.material.dispose();
        this.parent.remove(h.group);
        this.hazards.splice(i, 1);
      }
    }
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      const t = Math.max(0, this.flashTimer / 0.16);
      this.group.scale.set(
        this.baseScale * (1 + 0.09 * t),
        this.baseScale * (1 - 0.06 * t),
        this.baseScale * (1 + 0.09 * t)
      );
      this.hitRing.scale.setScalar(0.85 + (1 - t) * 0.95);
      this.hitRing.material.opacity = 0.92 * t;
      if (this.flashTimer <= 0) {
        this.group.scale.setScalar(this.baseScale);
        this.hitRing.visible = false;
        this.robeMaterial.emissive.setHex(this.originalEmissiveColor);
        this.robeMaterial.emissiveIntensity = this.originalEmissiveIntensity;
      }
    }
  }
  dispose() {
    this.robeMaterial.dispose();
    this.hitRing.material.dispose();
    for (const c of this.zoneGroup.children) c.material.dispose();
    this.parent.remove(this.zoneGroup);
    this.parent.remove(this.projectile);
    for (const p of this.fanProjectiles) this.parent.remove(p.mesh);
    for (const n of this.novas) {
      this.parent.remove(n.mesh);
      n.mesh.material.dispose();
    }
    for (const h of this.hazards) {
      for (const c of h.group.children) c.material.dispose();
      this.parent.remove(h.group);
    }
  }
};
var Ferryman = class extends Boss {
  name = "THE FERRYMAN";
  kind = "ferryman";
  constructor(parent, x, z, hp2, speed) {
    super(parent, x, z, hp2, speed, matFerrymanTattered);
    this.baseScale = 1.54;
    const shawl = new Se(geoTatteredShawl, this.robeMaterial);
    shawl.castShadow = true;
    this.group.add(shawl);
    const cowl = new Se(geoCowl2, this.robeMaterial);
    cowl.castShadow = true;
    this.group.add(cowl);
    for (let r = 0; r < 3; r++) {
      const rib = new Se(geoRibArc, matBonePale);
      rib.rotation.x = Math.PI / 2;
      rib.rotation.z = Math.PI * 0.14;
      rib.position.set(0, 0.95 + r * 0.12, 0.12);
      this.group.add(rib);
    }
    const mask = new Se(geoBossMask, matBonePale);
    mask.position.set(0, 1.68, 0.35);
    this.group.add(mask);
    const crack = new Se(geoSkullCrack, matEyeSocket);
    crack.position.set(-0.08, 1.78, 0.45);
    crack.rotation.z = -0.35;
    this.group.add(crack);
    for (const ex2 of [-0.12, 0.12]) {
      const eye = new Se(geoEyeSocket2, matEyeSocket);
      eye.position.set(ex2, 1.72, 0.45);
      this.group.add(eye);
    }
    const oar = new Se(geoStaff, matWoodDark);
    oar.position.set(-0.64, 1.28, 0.12);
    oar.rotation.z = 0.12;
    this.group.add(oar);
    const blade = new Se(geoOarBlade, matWoodDark);
    blade.position.set(-0.76, 0.34, 0.12);
    blade.rotation.z = 0.12;
    this.group.add(blade);
    const bladeTrim = new Se(geoOarTrim, matGold);
    bladeTrim.position.set(-0.72, 0.68, 0.12);
    bladeTrim.rotation.z = 0.12;
    this.group.add(bladeTrim);
    const pole = new Se(geoStaff, matWoodDark);
    pole.scale.set(0.7, 0.9, 0.7);
    pole.position.set(0.7, 1.05, 0.25);
    this.group.add(pole);
    const cage = new Se(geoLanternCage, matGold);
    cage.position.set(0.7, 1.62, 0.25);
    this.group.add(cage);
    const core = new Se(geoLanternCore, matGhostLantern);
    core.position.set(0.7, 1.81, 0.25);
    this.group.add(core);
    const glow = makeGlowSprite(3006640, 3.2, 0.68);
    glow.position.set(0.7, 1.81, 0.25);
    this.group.add(glow);
    this.group.scale.setScalar(this.baseScale);
  }
  launchSpecialAttack(playerPos) {
    this.spawnFanWave(playerPos);
  }
};
var MaskedDoge = class extends Boss {
  name = "THE MASKED DOGE";
  kind = "doge";
  constructor(parent, x, z, hp2, speed) {
    super(parent, x, z, hp2, speed, matDogeCrimson);
    this.baseScale = 1.88;
    const backMantle = new Se(geoDogeBackMantle, matDogeCapeFiligree);
    backMantle.position.set(0, 0.72, -0.02);
    this.group.add(backMantle);
    const highCollar = new Se(geoDogeHighCollar, matDogeCapeFiligree);
    highCollar.position.set(0, 1.52, -0.05);
    this.group.add(highCollar);
    const ermine = new Se(geoErmineCape, matErmine);
    this.group.add(ermine);
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      const spot = new Se(geoErmineSpot, matEyeSocket);
      spot.position.set(Math.cos(a) * 0.58, 1.26, Math.sin(a) * 0.58);
      this.group.add(spot);
    }
    const capBase = new Se(geoCornoBase, this.robeMaterial);
    capBase.position.set(0, 1.96, 0);
    this.group.add(capBase);
    const capHorn = new Se(geoCornoHorn, this.robeMaterial);
    capHorn.position.set(0, 2.2, -0.07);
    capHorn.rotation.x = -0.38;
    this.group.add(capHorn);
    const capBand = new Se(geoCornoBand, matGold);
    capBand.rotation.x = Math.PI / 2;
    capBand.position.set(0, 1.85, 0);
    this.group.add(capBand);
    const capCrest = new Se(geoCornoCrest, matGold);
    capCrest.position.set(0, 2.02, 0.31);
    this.group.add(capCrest);
    const mask = new Se(geoBossMask, matMaskPorcelain);
    mask.position.set(0, 1.66, 0.32);
    this.group.add(mask);
    for (const ex2 of [-0.12, 0.12]) {
      const eye = new Se(geoEyeSocket2, matEyeSocket);
      eye.position.set(ex2, 1.7, 0.42);
      this.group.add(eye);
    }
    const staff = new Se(geoStaff, matGold);
    staff.position.set(0.74, 1.18, 0.25);
    this.group.add(staff);
    const orb = new Se(geoOrb, matGold);
    orb.position.set(0.74, 2.45, 0.25);
    this.group.add(orb);
    const orbRing = new Se(geoOrbRing, matGold);
    orbRing.position.set(0.74, 2.45, 0.25);
    orbRing.rotation.x = Math.PI / 3;
    this.group.add(orbRing);
    const glow = makeGlowSprite(16765565, 3.4, 0.75);
    glow.position.set(0.74, 2.45, 0.25);
    this.group.add(glow);
    this.group.scale.setScalar(this.baseScale);
  }
  launchSpecialAttack(_playerPos) {
    this.spawnGoldenNova();
  }
};
var ShadowDoge = class extends Boss {
  name = "SHADOW OF THE DOGE";
  kind = "shadow";
  constructor(parent, x, z, hp2, speed) {
    super(parent, x, z, hp2, speed, matShadowCloak);
    this.baseScale = 1.94;
    const backMantle = new Se(geoDogeBackMantle, matShadowCapeFiligree);
    backMantle.position.set(0, 0.72, -0.02);
    this.group.add(backMantle);
    const highCollar = new Se(geoDogeHighCollar, matShadowCapeFiligree);
    highCollar.position.set(0, 1.52, -0.05);
    this.group.add(highCollar);
    const shadowMantle = new Se(geoErmineCape, matShadowCloak);
    this.group.add(shadowMantle);
    const shadowAuraMat = new Ln({
      color: 9647082,
      transparent: true,
      opacity: 0.42,
      side: Un,
      depthWrite: false
    });
    const shadowAura = new Se(geoShadowAuraRing, shadowAuraMat);
    shadowAura.rotation.x = -Math.PI / 2;
    shadowAura.position.y = 0.05;
    this.group.add(shadowAura);
    for (let s36 = 0; s36 < 6; s36++) {
      const a = s36 / 6 * Math.PI * 2;
      const shard = new Se(geoShadowShard, matShadowCloak);
      shard.position.set(Math.cos(a) * 0.72, 0.55 + s36 % 3 * 0.38, Math.sin(a) * 0.72);
      shard.rotation.set(a, a * 0.7, 0.4);
      this.group.add(shard);
    }
    const capBase = new Se(geoCornoBase, matShadowCloak);
    capBase.position.set(0, 1.96, 0);
    this.group.add(capBase);
    const capHorn = new Se(geoCornoHorn, matShadowCloak);
    capHorn.position.set(0, 2.2, -0.07);
    capHorn.rotation.x = -0.38;
    this.group.add(capHorn);
    const capBand = new Se(geoCornoBand, matCipherViolet);
    capBand.rotation.x = Math.PI / 2;
    capBand.position.set(0, 1.85, 0);
    this.group.add(capBand);
    const capCrest = new Se(geoCornoCrest, matCipherViolet);
    capCrest.position.set(0, 2.02, 0.31);
    this.group.add(capCrest);
    const mask = new Se(geoBossMask, matMaskPorcelain);
    mask.position.set(0, 1.66, 0.32);
    this.group.add(mask);
    const vCrack = new Se(geoSkullCrack, matCipherViolet);
    vCrack.position.set(-0.09, 1.76, 0.425);
    vCrack.rotation.z = -0.3;
    this.group.add(vCrack);
    for (const ex2 of [-0.12, 0.12]) {
      const eye = new Se(geoEyeSocket2, matEyesViolet);
      eye.position.set(ex2, 1.7, 0.42);
      this.group.add(eye);
    }
    const staff = new Se(geoStaff, matShadowCloak);
    staff.position.set(0.74, 1.18, 0.25);
    this.group.add(staff);
    const orb = new Se(geoOrb, matShadowLantern);
    orb.position.set(0.74, 2.45, 0.25);
    this.group.add(orb);
    const orbRing1 = new Se(geoOrbRing, matCipherViolet);
    orbRing1.position.set(0.74, 2.45, 0.25);
    this.group.add(orbRing1);
    const orbRing2 = new Se(geoOrbRing, matCipherViolet);
    orbRing2.position.set(0.74, 2.45, 0.25);
    orbRing2.rotation.x = Math.PI / 2;
    this.group.add(orbRing2);
    const glow = makeGlowSprite(12616956, 3.8, 0.8);
    glow.position.set(0.74, 2.45, 0.25);
    this.group.add(glow);
    this.group.scale.setScalar(this.baseScale);
  }
  launchSpecialAttack(playerPos) {
    this.spawnCipherEruption(playerPos);
  }
};

// objects/gems.ts
var TIER_VALUE = { small: 1, medium: 3, large: 8 };
var TIER_RADIUS = { small: 0.4, medium: 0.54, large: 0.68 };
var TIER_GLOW = { small: 1.8, medium: 2.2, large: 2.8 };
var geoSmall = new wr(TIER_RADIUS.small, TIER_RADIUS.small * 0.75, 0.26, 6);
var geoMedium = new Or(TIER_RADIUS.medium, 0);
var geoLarge = new wr(TIER_RADIUS.large, TIER_RADIUS.large, 0.22, 8);
var geoSealRim = new Zo(0.56, 0.045, 6, 8);
var matSmall = new Vr({
  color: 3718648,
  emissive: 165063,
  emissiveIntensity: 2.3,
  flatShading: true,
  roughness: 0.25,
  metalness: 0.3
});
var matMedium = new Vr({
  color: 3462041,
  emissive: 366185,
  emissiveIntensity: 2.4,
  flatShading: true,
  roughness: 0.25,
  metalness: 0.3
});
var matLarge = new Vr({
  color: 16007006,
  emissive: 12456508,
  emissiveIntensity: 2.5,
  flatShading: true,
  roughness: 0.3,
  metalness: 0.2
});
for (const g of [geoSmall, geoMedium, geoLarge, geoSealRim]) g.userData.shared = true;
for (const m of [matSmall, matMedium, matLarge]) m.userData.shared = true;
var GEO = { small: geoSmall, medium: geoMedium, large: geoLarge };
var MAT = { small: matSmall, medium: matMedium, large: matLarge };
var MAX_GEMS = 60;
var COLLECT_RADIUS = 0.9;
var VACUUM_SPEED = 22;
var Gem = class {
  mesh;
  value;
  phase = Math.random() * Math.PI * 2;
  vacuumed = false;
  glow;
  constructor(tier, x, z) {
    this.value = TIER_VALUE[tier];
    this.mesh = new Se(GEO[tier], MAT[tier]);
    this.mesh.position.set(x, 0.38, z);
    if (tier === "large") {
      this.mesh.rotation.x = 0.55;
      const rim = new Se(geoSealRim, matGold);
      rim.rotation.x = Math.PI / 2;
      this.mesh.add(rim);
    }
    this.glow = makeGlowSprite(
      tier === "large" ? 16741775 : tier === "medium" ? 7268279 : 16765565,
      TIER_GLOW[tier],
      0.52
    );
    this.mesh.add(this.glow);
  }
  pulseGlow(time) {
    const mat = this.glow.material;
    mat.opacity = 0.44 + 0.18 * Math.sin(time * 2.5 + this.phase);
  }
  dispose() {
    ;
    this.glow.material.dispose();
  }
};
var GemPool = class {
  gems = [];
  parent;
  time = 0;
  constructor(parent) {
    this.parent = parent;
  }
  get count() {
    return this.gems.length;
  }
  get totalValue() {
    let total = 0;
    for (const gem of this.gems) total += gem.value;
    return total;
  }
  get positions() {
    return this.gems.map((g) => ({ x: g.mesh.position.x, z: g.mesh.position.z }));
  }
  spawn(x, z, tier) {
    if (this.gems.length >= MAX_GEMS) return;
    const gem = new Gem(tier, x, z);
    this.gems.push(gem);
    this.parent.add(gem.mesh);
  }
  vacuum() {
    let count = 0;
    for (const gem of this.gems) {
      if (!gem.vacuumed) {
        gem.vacuumed = true;
        count += 1;
      }
    }
    return count;
  }
  update(dt, playerPos) {
    let collected = 0;
    this.time += dt;
    for (let i = this.gems.length - 1; i >= 0; i--) {
      const gem = this.gems[i];
      gem.mesh.rotation.y += dt * 2.1;
      gem.mesh.position.y = 0.38 + Math.sin(this.time * 2.1 + gem.phase) * 0.08;
      gem.pulseGlow(this.time);
      const toPlayer = playerPos.clone().sub(gem.mesh.position);
      toPlayer.y = 0;
      const dist = toPlayer.length();
      if (dist < COLLECT_RADIUS) {
        collected += gem.value;
        gem.dispose();
        this.parent.remove(gem.mesh);
        this.gems.splice(i, 1);
      } else if (gem.vacuumed) {
        toPlayer.normalize();
        gem.mesh.position.addScaledVector(toPlayer, VACUUM_SPEED * dt);
      }
    }
    return collected;
  }
  clear() {
    for (const gem of this.gems) {
      gem.dispose();
      this.parent.remove(gem.mesh);
    }
    this.gems.length = 0;
  }
};

// objects/raredrop.ts
var geoBrazierBowl = new wr(0.48, 0.24, 0.34, 8);
var geoCore = new Or(0.42, 0);
var geoFlame = new Or(0.26, 0);
var geoTongue = new Cr(0.14, 0.5, 8);
var geoRing = new Zo(0.64, 0.045, 8, 32);
var geoBeacon = new wr(0.16, 0.16, 7, 12, 1, true);
var geoBeaconWide = new wr(0.38, 0.38, 7, 12, 1, true);
var matCore = new Vr({
  color: 16742938,
  emissive: 16734720,
  emissiveIntensity: 3.2,
  flatShading: true,
  roughness: 0.35
});
var matFlame = new Vr({
  color: 16771496,
  emissive: 16761446,
  emissiveIntensity: 3.6,
  flatShading: true,
  roughness: 0.3
});
var matTongue = new Vr({
  color: 16747050,
  emissive: 16738816,
  emissiveIntensity: 2.8,
  flatShading: true,
  roughness: 0.4
});
for (const g of [geoBrazierBowl, geoCore, geoFlame, geoTongue, geoRing, geoBeacon, geoBeaconWide]) {
  g.userData.shared = true;
}
for (const m of [matCore, matFlame, matTongue]) m.userData.shared = true;
var COLLECT_RADIUS2 = 0.9;
var Ember = class {
  group = new fi();
  core;
  flame;
  tongues = [];
  glow;
  beacon;
  beaconWide;
  time = Math.random() * 10;
  constructor(parent, x, z) {
    const bowl = new Se(geoBrazierBowl, matBrass);
    bowl.position.y = 0.58;
    this.group.add(bowl);
    const core = new Se(geoCore, matCore);
    core.position.y = 0.9;
    this.core = core;
    this.group.add(core);
    const flame = new Se(geoFlame, matFlame);
    flame.position.y = 0.9;
    this.flame = flame;
    this.group.add(flame);
    for (let i = 0; i < 3; i++) {
      const tongue = new Se(geoTongue, matTongue);
      const a = i / 3 * Math.PI * 2;
      tongue.position.set(Math.cos(a) * 0.32, 1, Math.sin(a) * 0.32);
      tongue.rotation.z = -Math.cos(a) * 0.45;
      tongue.rotation.x = Math.sin(a) * 0.45;
      this.tongues.push(tongue);
      this.group.add(tongue);
    }
    const ring = new Se(geoRing, matGold);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.07;
    this.group.add(ring);
    this.glow = makeGlowSprite(16747050, 3.4, 0.55);
    this.glow.position.y = 0.95;
    this.group.add(this.glow);
    const beaconMat = new Ln({
      color: 16752174,
      transparent: true,
      opacity: 0.16,
      blending: Au,
      depthWrite: false,
      side: Un
    });
    this.beacon = new Se(geoBeacon, beaconMat);
    this.beacon.position.y = 3.5;
    this.group.add(this.beacon);
    const beaconWideMat = new Ln({
      color: 16752174,
      transparent: true,
      opacity: 0.07,
      blending: Au,
      depthWrite: false,
      side: Un
    });
    this.beaconWide = new Se(geoBeaconWide, beaconWideMat);
    this.beaconWide.position.y = 3.5;
    this.group.add(this.beaconWide);
    this.group.position.set(x, 0, z);
    this.group.name = "ember";
    parent.add(this.group);
  }
  update(dt) {
    this.time += dt;
    this.core.rotation.y += dt * 1.6;
    this.flame.rotation.y -= dt * 2.4;
    this.flame.rotation.x += dt * 0.9;
    const bob = Math.sin(this.time * 2) * 0.07;
    this.core.position.y = 0.9 + bob;
    this.flame.position.y = 0.9 + bob;
    const flicker = 1 + 0.08 * Math.sin(this.time * 7.3) + 0.05 * Math.sin(this.time * 11.7);
    this.core.scale.setScalar(flicker);
    for (let i = 0; i < this.tongues.length; i++) {
      const t = this.tongues[i];
      t.scale.y = 0.85 + 0.3 * Math.sin(this.time * 6 + i * Math.PI * 2 / 3);
    }
    const glowMat = this.glow.material;
    glowMat.opacity = 0.45 + 0.2 * Math.sin(this.time * 2.6);
    const beaconMat = this.beacon.material;
    beaconMat.opacity = 0.13 + 0.05 * Math.sin(this.time * 1.8);
    const wideMat = this.beaconWide.material;
    wideMat.opacity = 0.05 + 0.03 * Math.sin(this.time * 1.8 + 1);
  }
  dispose() {
    ;
    this.glow.material.dispose();
    this.beacon.material.dispose();
    this.beaconWide.material.dispose();
  }
};
var vacMaskShape = new Ki();
vacMaskShape.moveTo(-0.58, 0.22);
vacMaskShape.quadraticCurveTo(-0.62, 0.48, -0.32, 0.45);
vacMaskShape.quadraticCurveTo(0, 0.52, 0.32, 0.45);
vacMaskShape.quadraticCurveTo(0.62, 0.48, 0.58, 0.22);
vacMaskShape.quadraticCurveTo(0.48, -0.08, 0.3, -0.26);
vacMaskShape.quadraticCurveTo(0.12, -0.44, 0, -0.46);
vacMaskShape.quadraticCurveTo(-0.12, -0.44, -0.3, -0.26);
vacMaskShape.quadraticCurveTo(-0.48, -0.08, -0.58, 0.22);
var geoVacMaskFace = new Go(vacMaskShape, {
  depth: 0.14,
  bevelEnabled: true,
  bevelThickness: 0.04,
  bevelSize: 0.035,
  bevelSegments: 2,
  curveSegments: 16
});
var geoMaskEye = new Br(0.1, 10, 8);
var geoMaskHalo = new Zo(0.88, 0.05, 8, 32);
var geoMaskCipherRing = new Zo(1.04, 0.025, 6, 12);
var matMaskCyan = new Vr({
  color: 2806980,
  emissive: 690842,
  emissiveIntensity: 2.6,
  roughness: 0.3,
  metalness: 0.45
});
var matMaskHalo = new Ln({
  color: 6285532,
  transparent: true,
  opacity: 0.75,
  side: Un
});
for (const g of [geoVacMaskFace, geoMaskEye, geoMaskHalo, geoMaskCipherRing]) g.userData.shared = true;
matMaskCyan.userData.shared = true;
matMaskHalo.userData.shared = true;
var VacuumMask = class {
  group = new fi();
  mask;
  cipherRing;
  glow;
  beacon;
  beaconWide;
  time = Math.random() * 10;
  constructor(parent, x, z) {
    const mask = new fi();
    const face = new Se(geoVacMaskFace, matMaskCyan);
    mask.add(face);
    for (const ex2 of [-0.23, 0.23]) {
      const eye = new Se(geoMaskEye, matEyeSocket);
      eye.scale.set(1.25, 0.7, 0.6);
      eye.position.set(ex2, 0.12, 0.17);
      mask.add(eye);
    }
    const halo = new Se(geoMaskHalo, matMaskHalo);
    halo.position.z = 0.02;
    mask.add(halo);
    const cipherRing = new Se(geoMaskCipherRing, matMaskHalo);
    cipherRing.position.z = -0.05;
    this.cipherRing = cipherRing;
    mask.add(cipherRing);
    mask.rotation.x = -0.52;
    mask.position.y = 1.05;
    this.mask = mask;
    this.group.add(mask);
    this.glow = makeGlowSprite(2806980, 3.3, 0.55);
    this.glow.position.y = 1.05;
    this.group.add(this.glow);
    const beaconMat = new Ln({
      color: 2806980,
      transparent: true,
      opacity: 0.16,
      blending: Au,
      depthWrite: false,
      side: Un
    });
    this.beacon = new Se(geoBeacon, beaconMat);
    this.beacon.position.y = 3.5;
    this.group.add(this.beacon);
    const beaconWideMat = new Ln({
      color: 2806980,
      transparent: true,
      opacity: 0.07,
      blending: Au,
      depthWrite: false,
      side: Un
    });
    this.beaconWide = new Se(geoBeaconWide, beaconWideMat);
    this.beaconWide.position.y = 3.5;
    this.group.add(this.beaconWide);
    this.group.position.set(x, 0, z);
    this.group.name = "vacuum-mask";
    parent.add(this.group);
  }
  update(dt) {
    this.time += dt;
    this.mask.position.y = 1.05 + Math.sin(this.time * 1.8) * 0.08;
    this.mask.rotation.y += dt * 0.75;
    this.cipherRing.rotation.z -= dt * 1.8;
    const glowMat = this.glow.material;
    glowMat.opacity = 0.45 + 0.2 * Math.sin(this.time * 2.6);
    const beaconMat = this.beacon.material;
    beaconMat.opacity = 0.13 + 0.05 * Math.sin(this.time * 1.8);
    const wideMat = this.beaconWide.material;
    wideMat.opacity = 0.05 + 0.03 * Math.sin(this.time * 1.8 + 1);
  }
  dispose() {
    ;
    this.glow.material.dispose();
    this.beacon.material.dispose();
    this.beaconWide.material.dispose();
  }
};
var heartShape = new Ki();
heartShape.moveTo(0, 0.35);
heartShape.bezierCurveTo(0, 0.55, -0.32, 0.55, -0.32, 0.3);
heartShape.bezierCurveTo(-0.32, 0.1, 0, -0.06, 0, -0.32);
heartShape.bezierCurveTo(0, -0.06, 0.32, 0.1, 0.32, 0.3);
heartShape.bezierCurveTo(0.32, 0.55, 0, 0.55, 0, 0.35);
var geoHeart = new Go(heartShape, {
  depth: 0.14,
  bevelEnabled: true,
  bevelThickness: 0.035,
  bevelSize: 0.035,
  bevelSegments: 2,
  curveSegments: 14
});
var geoHeartReliquary = new Zo(0.52, 0.04, 8, 24);
var matHeart = new Vr({
  color: 3124831,
  emissive: 686643,
  emissiveIntensity: 2.2,
  roughness: 0.25,
  metalness: 0.2
});
var matHeartRing = new Ln({
  color: 4644990,
  transparent: true,
  opacity: 0.72,
  side: Un
});
for (const g of [geoHeart, geoHeartReliquary]) g.userData.shared = true;
matHeart.userData.shared = true;
matHeartRing.userData.shared = true;
var LagoonHeart = class {
  group = new fi();
  heart;
  glow;
  time = Math.random() * 10;
  constructor(parent, x, z) {
    const heart = new fi();
    const face = new Se(geoHeart, matHeart);
    heart.add(face);
    const reliquary = new Se(geoHeartReliquary, matGold);
    reliquary.position.set(0, 0.12, 0.06);
    heart.add(reliquary);
    heart.rotation.x = -0.52;
    heart.position.y = 1.02;
    this.heart = heart;
    this.group.add(heart);
    const ring = new Se(geoRing, matHeartRing);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.07;
    this.group.add(ring);
    this.glow = makeGlowSprite(4644990, 3, 0.5);
    this.glow.position.y = 1.02;
    this.group.add(this.glow);
    this.group.position.set(x, 0, z);
    this.group.name = "lagoon-heart";
    parent.add(this.group);
  }
  update(dt) {
    this.time += dt;
    this.heart.position.y = 1.02 + Math.sin(this.time * 1.8) * 0.08;
    this.heart.rotation.y += dt * 0.7;
    const glowMat = this.glow.material;
    glowMat.opacity = 0.42 + 0.18 * Math.sin(this.time * 2.6);
  }
  dispose() {
    ;
    this.glow.material.dispose();
  }
};
var RareDropPool = class {
  embers = [];
  masks = [];
  hearts = [];
  parent;
  constructor(parent) {
    this.parent = parent;
  }
  get count() {
    return this.embers.length + this.masks.length + this.hearts.length;
  }
  get positions() {
    return {
      embers: this.embers.map((e) => ({ x: e.group.position.x, z: e.group.position.z })),
      masks: this.masks.map((m) => ({ x: m.group.position.x, z: m.group.position.z })),
      hearts: this.hearts.map((h) => ({ x: h.group.position.x, z: h.group.position.z }))
    };
  }
  spawn(x, z, kind) {
    const rolled = kind ?? (Math.random() < 0.5 ? "ember" : "mask");
    if (rolled === "ember") this.embers.push(new Ember(this.parent, x, z));
    else this.masks.push(new VacuumMask(this.parent, x, z));
    return rolled;
  }
  spawnHeart(x, z) {
    this.hearts.push(new LagoonHeart(this.parent, x, z));
  }
  update(dt, playerPos, hp2, maxHp) {
    const collected = { attack: 0, vacuum: 0, heal: 0 };
    for (let i = this.embers.length - 1; i >= 0; i--) {
      const ember = this.embers[i];
      ember.update(dt);
      const toPlayer = playerPos.clone().sub(ember.group.position);
      toPlayer.y = 0;
      if (toPlayer.length() < COLLECT_RADIUS2) {
        collected.attack += 1;
        ember.dispose();
        this.parent.remove(ember.group);
        this.embers.splice(i, 1);
      }
    }
    for (let i = this.masks.length - 1; i >= 0; i--) {
      const mask = this.masks[i];
      mask.update(dt);
      const toPlayer = playerPos.clone().sub(mask.group.position);
      toPlayer.y = 0;
      if (toPlayer.length() < COLLECT_RADIUS2) {
        collected.vacuum += 1;
        mask.dispose();
        this.parent.remove(mask.group);
        this.masks.splice(i, 1);
      }
    }
    for (let i = this.hearts.length - 1; i >= 0; i--) {
      const heart = this.hearts[i];
      heart.update(dt);
      const toPlayer = playerPos.clone().sub(heart.group.position);
      toPlayer.y = 0;
      if (toPlayer.length() < COLLECT_RADIUS2 && hp2 < maxHp) {
        collected.heal += 1;
        heart.dispose();
        this.parent.remove(heart.group);
        this.hearts.splice(i, 1);
      }
    }
    return collected;
  }
  clear() {
    for (const ember of this.embers) {
      ember.dispose();
      this.parent.remove(ember.group);
    }
    this.embers.length = 0;
    for (const mask of this.masks) {
      mask.dispose();
      this.parent.remove(mask.group);
    }
    this.masks.length = 0;
    for (const heart of this.hearts) {
      heart.dispose();
      this.parent.remove(heart.group);
    }
    this.hearts.length = 0;
  }
};

// objects/chest.ts
var geoEnvelopeBody = new Ji(0.92, 0.06, 0.62);
var geoGoldTrim = new Ji(0.96, 0.04, 0.66);
var flapShape = new Ki();
flapShape.moveTo(-0.44, 0);
flapShape.lineTo(0.44, 0);
flapShape.lineTo(0, -0.32);
flapShape.closePath();
var geoEnvelopeFlap = new Go(flapShape, {
  depth: 0.025,
  bevelEnabled: true,
  bevelThickness: 8e-3,
  bevelSize: 8e-3,
  bevelSegments: 1
});
geoEnvelopeFlap.rotateX(Math.PI / 2);
var geoRibbonBand = new Ji(0.11, 0.075, 0.64);
var geoWaxSeal = new wr(0.15, 0.16, 0.045, 16);
var geoSealCrest = new Or(0.075, 0);
var geoGroundHalo = new Xo(0.55, 0.82, 32);
var matHaloElite = new Ln({
  color: 16766826,
  transparent: true,
  opacity: 0.55,
  side: Un,
  depthWrite: false
});
var matHaloBoss = new Ln({
  color: 14202110,
  transparent: true,
  opacity: 0.65,
  side: Un,
  depthWrite: false
});
for (const g of [
  geoEnvelopeBody,
  geoGoldTrim,
  geoEnvelopeFlap,
  geoRibbonBand,
  geoWaxSeal,
  geoSealCrest,
  geoGroundHalo
]) {
  g.userData.shared = true;
}
matHaloElite.userData.shared = true;
matHaloBoss.userData.shared = true;
var COLLECT_RADIUS3 = 1.45;
var Chest = class {
  group = new fi();
  kind;
  letterPivot = new fi();
  halo;
  glow;
  phase = Math.random() * Math.PI * 2;
  constructor(parent, x, z, kind = "elite") {
    this.kind = kind;
    const isBoss = kind === "boss";
    this.halo = new Se(geoGroundHalo, isBoss ? matHaloBoss : matHaloElite);
    this.halo.rotation.x = -Math.PI / 2;
    this.halo.position.y = 0.05;
    if (isBoss) this.halo.scale.setScalar(1.25);
    this.group.add(this.halo);
    this.letterPivot.position.y = 0.72;
    this.letterPivot.rotation.x = 0.38;
    if (isBoss) this.letterPivot.scale.setScalar(1.22);
    this.group.add(this.letterPivot);
    const trim = new Se(geoGoldTrim, matGold);
    trim.position.y = -0.015;
    trim.castShadow = true;
    this.letterPivot.add(trim);
    const body = new Se(
      geoEnvelopeBody,
      isBoss ? matMaskPorcelain : matMaskPale
    );
    body.castShadow = true;
    this.letterPivot.add(body);
    const flap = new Se(
      geoEnvelopeFlap,
      isBoss ? matMaskPale : matMaskPorcelain
    );
    flap.position.set(0, 0.048, -0.29);
    this.letterPivot.add(flap);
    const ribbon = new Se(geoRibbonBand, matGold);
    ribbon.position.y = 5e-3;
    this.letterPivot.add(ribbon);
    const seal = new Se(
      geoWaxSeal,
      isBoss ? matCipherViolet : matWaxSealCrimson
    );
    seal.position.set(0, 0.058, 0.02);
    this.letterPivot.add(seal);
    const crest = new Se(geoSealCrest, matGold);
    crest.scale.set(1, 0.45, 1);
    crest.position.set(0, 0.085, 0.02);
    this.letterPivot.add(crest);
    this.glow = makeGlowSprite(isBoss ? 14202110 : 16766826, isBoss ? 2.4 : 1.9, 0.65);
    this.glow.position.y = 0.78;
    this.group.add(this.glow);
    this.group.position.set(x, 0, z);
    parent.add(this.group);
  }
  /**
   * Animates gentle hovering & rotation, and checks player walk-over pickup.
   * Compatible whether called as checkCollect(playerPos) or checkCollect(playerPos, dt).
   */
  checkCollect(playerPos, dt = 1 / 60) {
    this.phase += dt * 3.2;
    this.letterPivot.position.y = 0.72 + Math.sin(this.phase) * 0.1;
    this.letterPivot.rotation.y += dt * 1.4;
    this.halo.scale.setScalar((this.kind === "boss" ? 1.25 : 1) + Math.sin(this.phase * 1.5) * 0.08);
    const dx2 = this.group.position.x - playerPos.x;
    const dz = this.group.position.z - playerPos.z;
    return dx2 * dx2 + dz * dz <= COLLECT_RADIUS3 * COLLECT_RADIUS3;
  }
};

// objects/secret.ts
var faceShape = new Ki();
faceShape.moveTo(-0.56, 0.2);
faceShape.quadraticCurveTo(-0.58, 0.44, -0.3, 0.48);
faceShape.quadraticCurveTo(0, 0.56, 0.3, 0.48);
faceShape.quadraticCurveTo(0.58, 0.44, 0.56, 0.2);
faceShape.quadraticCurveTo(0.5, -0.06, 0.34, -0.26);
faceShape.quadraticCurveTo(0.16, -0.46, 0, -0.48);
faceShape.quadraticCurveTo(-0.16, -0.46, -0.34, -0.26);
faceShape.quadraticCurveTo(-0.5, -0.06, -0.56, 0.2);
var geoFace = new Go(faceShape, {
  depth: 0.14,
  bevelEnabled: true,
  bevelThickness: 0.05,
  bevelSize: 0.04,
  bevelSegments: 3,
  curveSegments: 18
});
var geoGoldFrame = new Go(faceShape, {
  depth: 0.11,
  bevelEnabled: true,
  bevelThickness: 0.045,
  bevelSize: 0.085,
  bevelSegments: 2,
  curveSegments: 18
});
function eyeShape(cx2, cy2, slant) {
  const s36 = new Ki();
  s36.moveTo(cx2 - 0.11, cy2 - slant);
  s36.quadraticCurveTo(cx2, cy2 + 0.055, cx2 + 0.11, cy2 + slant);
  s36.quadraticCurveTo(cx2, cy2 - 0.055, cx2 - 0.11, cy2 - slant);
  return s36;
}
var geoEyeL = new qo(eyeShape(-0.21, 0.11, -0.025), 14);
var geoEyeR = new qo(eyeShape(0.21, 0.11, 0.025), 14);
var geoEyeRimL = new Xo(0.085, 0.115, 16);
var geoEyeRimR = new Xo(0.085, 0.115, 16);
var geoNoseBridge = new Cr(0.075, 0.34, 4);
var geoBrowCrest = new Zo(0.24, 0.028, 8, 20, Math.PI);
var geoSecretRing = new Xo(0.68, 0.82, 32);
var geoSecretDashed = new Xo(0.88, 0.94, 16);
var matSecretSeal = new Ln({
  color: 16765545,
  transparent: true,
  opacity: 0.65,
  side: Un
});
for (const g of [
  geoFace,
  geoGoldFrame,
  geoEyeL,
  geoEyeR,
  geoEyeRimL,
  geoEyeRimR,
  geoNoseBridge,
  geoBrowCrest,
  geoSecretRing,
  geoSecretDashed
]) {
  g.userData.shared = true;
}
matSecretSeal.userData.shared = true;
var Secret = class {
  group = new fi();
  revealed = false;
  mask;
  sealGroup;
  glint;
  time = Math.random() * 10;
  constructor(parent, x, z) {
    const mask = new fi();
    const frame = new Se(geoGoldFrame, matGold);
    frame.position.z = -0.02;
    mask.add(frame);
    const face = new Se(geoFace, matMaskPorcelain);
    mask.add(face);
    const eyeL = new Se(geoEyeL, matEyeSocket);
    eyeL.position.z = 0.195;
    mask.add(eyeL);
    const eyeR = new Se(geoEyeR, matEyeSocket);
    eyeR.position.z = 0.195;
    mask.add(eyeR);
    const rimL = new Se(geoEyeRimL, matGold);
    rimL.scale.set(1.15, 0.62, 1);
    rimL.rotation.z = -0.15;
    rimL.position.set(-0.21, 0.11, 0.198);
    mask.add(rimL);
    const rimR = new Se(geoEyeRimR, matGold);
    rimR.scale.set(1.15, 0.62, 1);
    rimR.rotation.z = 0.15;
    rimR.position.set(0.21, 0.11, 0.198);
    mask.add(rimR);
    const nose = new Se(geoNoseBridge, matMaskPorcelain);
    nose.position.set(0, -0.04, 0.21);
    nose.rotation.x = 0.15;
    mask.add(nose);
    const crest = new Se(geoBrowCrest, matGold);
    crest.position.set(0, 0.34, 0.19);
    mask.add(crest);
    mask.rotation.x = -0.48;
    mask.position.y = 1.05;
    mask.visible = false;
    this.mask = mask;
    this.group.add(mask);
    const sealGroup = new fi();
    const ring1 = new Se(geoSecretRing, matSecretSeal);
    ring1.rotation.x = -Math.PI / 2;
    sealGroup.add(ring1);
    const ring2 = new Se(geoSecretDashed, matSecretSeal);
    ring2.rotation.x = -Math.PI / 2;
    sealGroup.add(ring2);
    sealGroup.position.y = 0.06;
    sealGroup.visible = false;
    this.sealGroup = sealGroup;
    this.group.add(sealGroup);
    this.glint = makeGlowSprite(16762982, 2, 0.22);
    this.glint.position.y = 1.05;
    this.group.add(this.glint);
    this.group.position.set(x, 0, z);
    this.group.name = "secret";
    parent.add(this.group);
  }
  update(dt, playerPos, lightRadius) {
    this.time += dt;
    const dx2 = playerPos.x - this.group.position.x;
    const dz = playerPos.z - this.group.position.z;
    const dist = Math.sqrt(dx2 * dx2 + dz * dz);
    if (dist < lightRadius) this.revealed = true;
    else if (dist > lightRadius + 0.5) this.revealed = false;
    this.mask.visible = this.revealed;
    this.sealGroup.visible = this.revealed;
    this.mask.position.y = 1.05 + Math.sin(this.time * 1.9) * 0.09;
    this.mask.rotation.y += dt * 0.75;
    this.sealGroup.rotation.y -= dt * 0.9;
    const mat = this.glint.material;
    mat.opacity = this.revealed ? 0.62 : 0.15 + 0.08 * Math.sin(this.time * 2.2);
    this.glint.scale.setScalar(this.revealed ? 2.5 : 1.9 + 0.25 * Math.sin(this.time * 2.2));
  }
  checkCollect(playerPos) {
    const dx2 = playerPos.x - this.group.position.x;
    const dz = playerPos.z - this.group.position.z;
    return dx2 * dx2 + dz * dz < 1 * 1;
  }
};

// systems/secret-spawn.ts
var WELL_POS = { x: -7, z: 5 };
var WELL_CLEAR = 1.8;
var EDGE_MARGIN = 1.5;
var MIN_FROM_PLAYER = 3;
function pickSecretPosition(playerX, playerZ, bounds) {
  let best = { x: 0, z: 0 };
  let bestScore = -1;
  for (let i = 0; i < 24; i++) {
    const x = bounds.minX + EDGE_MARGIN + Math.random() * (bounds.maxX - bounds.minX - EDGE_MARGIN * 2);
    const z = bounds.minZ + EDGE_MARGIN + Math.random() * (bounds.maxZ - bounds.minZ - EDGE_MARGIN * 2);
    const dPlayer = Math.hypot(x - playerX, z - playerZ);
    const dWell = Math.hypot(x - WELL_POS.x, z - WELL_POS.z);
    if (dPlayer >= MIN_FROM_PLAYER && dWell >= WELL_CLEAR) return { x, z };
    const score = Math.min(dPlayer, dWell);
    if (score > bestScore) {
      bestScore = score;
      best = { x, z };
    }
  }
  return best;
}

// objects/particles.ts
var COUNT = 120;
var BURST_POOL = 10;
var BURST_LIFE = 0.42;
var diamondTexture = null;
function getDiamondCipherTexture() {
  if (diamondTexture) return diamondTexture;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 64, 64);
  ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
  ctx.beginPath();
  ctx.moveTo(32, 6);
  ctx.lineTo(54, 32);
  ctx.lineTo(32, 58);
  ctx.lineTo(10, 32);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 235, 180, 0.6)";
  ctx.lineWidth = 3;
  ctx.strokeRect(23, 23, 18, 18);
  diamondTexture = new Th(canvas);
  diamondTexture.userData.shared = true;
  return diamondTexture;
}
function makeCloud(color, size, opacity, yMin, yMax, map) {
  const positions = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 44;
    positions[i * 3 + 1] = yMin + Math.random() * (yMax - yMin);
    positions[i * 3 + 2] = (Math.random() - 0.5) * 26;
  }
  const geo = new Yt();
  geo.setAttribute("position", new oe(positions, 3));
  geo.userData.shared = true;
  const mat = new Ar({
    color,
    size,
    map,
    transparent: true,
    opacity,
    blending: Au,
    depthWrite: false,
    sizeAttenuation: true
  });
  mat.userData.shared = true;
  return new Ro(geo, mat);
}
var warmCloud = makeCloud(16767392, 0.2, 0.55, 0.2, 3.2, getDiamondCipherTexture());
var coolCloud = makeCloud(7268279, 0.16, 0.25, 0.3, 4.5, getGlowTexture());
var EMBER_COUNT = 18;
var EMBER_Y_MIN = 0.3;
var EMBER_Y_MAX = 4;
var emberPositions = new Float32Array(EMBER_COUNT * 3);
var emberBaseX = new Float32Array(EMBER_COUNT);
var emberBaseZ = new Float32Array(EMBER_COUNT);
var emberY = new Float32Array(EMBER_COUNT);
var emberSpeed = new Float32Array(EMBER_COUNT);
var emberPhase = new Float32Array(EMBER_COUNT);
var emberSway = new Float32Array(EMBER_COUNT);
for (let i = 0; i < EMBER_COUNT; i++) {
  emberBaseX[i] = (Math.random() - 0.5) * 32;
  emberBaseZ[i] = (Math.random() - 0.5) * 20;
  emberY[i] = EMBER_Y_MIN + Math.random() * (EMBER_Y_MAX - EMBER_Y_MIN);
  emberSpeed[i] = 0.14 + Math.random() * 0.2;
  emberPhase[i] = Math.random() * Math.PI * 2;
  emberSway[i] = 0.3 + Math.random() * 0.5;
}
var emberGeo = new Yt();
emberGeo.setAttribute("position", new oe(emberPositions, 3));
emberGeo.userData.shared = true;
var emberMat = new Ar({
  color: 16764789,
  size: 0.44,
  map: getDiamondCipherTexture(),
  transparent: true,
  opacity: 0.8,
  blending: Au,
  depthWrite: false,
  sizeAttenuation: true
});
emberMat.userData.shared = true;
var emberCloud = new Ro(emberGeo, emberMat);
var geoBurstRing = new Xo(0.45, 0.58, 8);
geoBurstRing.userData.shared = true;
var Particles = class {
  group = new fi();
  time = 0;
  bursts = [];
  constructor(parent) {
    this.group.add(warmCloud);
    this.group.add(coolCloud);
    this.group.add(emberCloud);
    for (let i = 0; i < BURST_POOL; i++) {
      const sprite = makeGlowSprite(16767392, 1.8, 0.85);
      sprite.visible = false;
      const ringMat = new Ln({
        color: 16769674,
        transparent: true,
        opacity: 0.8,
        side: Un,
        blending: Au,
        depthWrite: false
      });
      const ring = new Se(geoBurstRing, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.visible = false;
      this.bursts.push({ sprite, ring, age: 0, active: false });
      this.group.add(sprite);
      this.group.add(ring);
    }
    parent.add(this.group);
  }
  /** Kill flash + Venetian octagonal cipher seal expansion. */
  burst(x, z, color = 16767392) {
    const slot = this.bursts.find((b) => !b.active);
    if (!slot) return;
    slot.sprite.material.color.setHex(color);
    slot.sprite.position.set(x, 0.7, z);
    slot.sprite.scale.setScalar(0.45);
    slot.sprite.visible = true;
    slot.ring.material.color.setHex(color);
    slot.ring.position.set(x, 0.12, z);
    slot.ring.scale.setScalar(0.5);
    slot.ring.rotation.z = Math.random() * Math.PI;
    slot.ring.visible = true;
    slot.age = 0;
    slot.active = true;
  }
  update(dt) {
    this.time += dt;
    warmCloud.rotation.y = this.time * 0.02;
    coolCloud.rotation.y = -this.time * 0.013;
    this.group.position.y = Math.sin(this.time * 0.5) * 0.12;
    for (let i = 0; i < EMBER_COUNT; i++) {
      emberY[i] += emberSpeed[i] * dt;
      if (emberY[i] > EMBER_Y_MAX) {
        emberY[i] = EMBER_Y_MIN;
        emberBaseX[i] = (Math.random() - 0.5) * 32;
        emberBaseZ[i] = (Math.random() - 0.5) * 20;
      }
      emberPositions[i * 3] = emberBaseX[i] + Math.sin(this.time * 0.5 + emberPhase[i]) * emberSway[i];
      emberPositions[i * 3 + 1] = emberY[i];
      emberPositions[i * 3 + 2] = emberBaseZ[i] + Math.cos(this.time * 0.4 + emberPhase[i]) * emberSway[i] * 0.6;
    }
    ;
    emberGeo.attributes.position.needsUpdate = true;
    for (const b of this.bursts) {
      if (!b.active) continue;
      b.age += dt;
      const t = b.age / BURST_LIFE;
      if (t >= 1) {
        b.active = false;
        b.sprite.visible = false;
        b.ring.visible = false;
        continue;
      }
      b.sprite.scale.setScalar(0.45 + t * 1.65);
      b.sprite.material.opacity = 0.85 * (1 - t);
      b.ring.scale.setScalar(0.5 + t * 2.1);
      b.ring.rotation.z += dt * 3;
      b.ring.material.opacity = 0.75 * (1 - t);
    }
  }
};

// ui/theme.ts
var SERIF = 'Palatino, "Palatino Linotype", "Book Antiqua", Georgia, "Liberation Serif", "DejaVu Serif", serif';
var GOLD = "#c9a227";
var GOLD_BRIGHT = "#e8cc70";
var GOLD_DIM = "rgba(201,162,39,0.55)";
var GOLD_FAINT = "rgba(201,162,39,0.24)";
var CRIMSON = "#a61e2a";
var CRIMSON_BRIGHT = "#e04848";
var INK = "#0d0a08";
var PANEL = "#160f09";
var PANEL_GLASS = "rgba(20, 14, 8, 0.78)";
var PARCHMENT = "#ece2cf";
var PARCHMENT_DIM = "#b8ab8d";
var TEXT_SHADOW = "0 1px 3px rgba(0,0,0,0.95), 0 0 12px rgba(0,0,0,0.75)";
var HAIRLINE = `height:0;border-top:1px solid ${GOLD_DIM};`;
var stylesInjected = false;
function injectThemeStyles() {
  if (stylesInjected || typeof document === "undefined") return;
  stylesInjected = true;
  const style = document.createElement("style");
  style.id = "foglight-theme-styles";
  style.textContent = `
    @keyframes fgLanternPulse {
      0%, 100% { box-shadow: inset 0 0 0 1px ${INK}, inset 0 0 0 2px ${GOLD_FAINT}, 0 0 14px rgba(201,162,39,0.22); }
      50% { box-shadow: inset 0 0 0 1px ${INK}, inset 0 0 0 2px ${GOLD_DIM}, 0 0 26px rgba(232,204,112,0.45); }
    }
    @keyframes fgFloatSlow {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    @keyframes fgCriticalPulse {
      0%, 100% { opacity: 0.28; }
      50% { opacity: 0.62; }
    }
    @keyframes fgCardEnter {
      from { opacity: 0; transform: translateY(10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .fg-cta-btn {
      animation: fgLanternPulse 3.2s ease-in-out infinite;
      transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease;
    }
    .fg-cta-btn:hover {
      transform: translateY(-2px);
      background: rgba(38, 26, 14, 0.92) !important;
      border-color: ${GOLD_BRIGHT} !important;
    }
    .fg-cta-btn:active {
      transform: translateY(0px) scale(0.99);
    }
    .fg-draft-card {
      animation: fgCardEnter 0.22s ease-out both;
    }
  `;
  document.head.appendChild(style);
}
function accentFor(id2) {
  switch (id2) {
    case "lantern":
      return "#d9a441";
    // amber
    case "blades":
      return "#9fb4c7";
    // steel
    case "boots":
      return "#8fae8b";
    // sage
    case "bell":
      return "#c97b5a";
    // copper
    case "plague":
      return "#9db84a";
    // toxic lime
    case "sun":
      return "#e3c565";
    // bright gold
    case "bellows":
      return "#8a7a9e";
    // slate violet
    case "echo":
      return "#7fb8a8";
    // pale teal
    case "solar":
      return "#ffe27a";
    // white-gold (evolved)
    case "tempest":
      return "#7fd4ff";
    // storm blue (evolved)
    case "dawn":
      return "#ffd9a0";
    // warm dawn gold (evolved)
    case "tide":
      return "#8b6be0";
    // deep violet (evolved)
    case "walk-on":
      return "#ffe27a";
    case "rest":
      return "#8a7a9e";
    case "iron-heart":
      return "#d35a5a";
    case "full-heal":
      return "#7fb87f";
    default:
      return GOLD;
  }
}
var MASK_SVG = '<svg width="64" height="26" viewBox="0 0 88 34" aria-hidden="true"><path d="M4 17 C16 4 34 3 44 11 C54 3 72 4 84 17 C72 29 56 31 44 23 C32 31 16 29 4 17 Z" fill="#c9a227" stroke="#e8cc70" stroke-width="0.8"/><path d="M44 6 L47 11 L44 15 L41 11 Z" fill="#e8cc70"/><ellipse cx="29" cy="16" rx="8.5" ry="5.2" fill="#120c07" stroke="#e8cc70" stroke-width="0.7"/><ellipse cx="59" cy="16" rx="8.5" ry="5.2" fill="#120c07" stroke="#e8cc70" stroke-width="0.7"/><circle cx="11" cy="17" r="1.8" fill="#e8cc70"/><circle cx="77" cy="17" r="1.8" fill="#e8cc70"/></svg>';
function ornamentRule(width = "220px") {
  const rule = document.createElement("div");
  rule.style.cssText = `display:flex;align-items:center;gap:10px;margin:10px auto;width:${width};`;
  const lineCss = `flex:1;height:0;border-top:1px solid ${GOLD_DIM};`;
  const lineL = document.createElement("div");
  lineL.style.cssText = lineCss;
  const diamond = document.createElement("div");
  diamond.textContent = "\u2756";
  diamond.style.cssText = `font-size:11px;color:${GOLD_BRIGHT};line-height:1;`;
  const lineR = document.createElement("div");
  lineR.style.cssText = lineCss;
  rule.append(lineL, diamond, lineR);
  return rule;
}
function iconFor(id2, accent, size = 40) {
  const open = `<svg width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true">`;
  const close = "</svg>";
  switch (id2) {
    case "lantern":
      return open + `<path d="M18 14 Q24 4 30 14" fill="none" stroke="${accent}" stroke-width="2"/><rect x="16" y="14" width="16" height="22" fill="none" stroke="${accent}" stroke-width="2"/><line x1="21" y1="16" x2="21" y2="34" stroke="${accent}" stroke-width="1"/><line x1="27" y1="16" x2="27" y2="34" stroke="${accent}" stroke-width="1"/><ellipse cx="24" cy="26" rx="3" ry="5" fill="#e3c565"/><line x1="13" y1="39" x2="35" y2="39" stroke="${accent}" stroke-width="2"/>` + close;
    case "blades":
      return open + `<line x1="12" y1="10" x2="36" y2="38" stroke="${accent}" stroke-width="2.5"/><line x1="36" y1="10" x2="12" y2="38" stroke="${accent}" stroke-width="2.5"/><line x1="9" y1="13" x2="15" y2="7" stroke="${accent}" stroke-width="2"/><line x1="39" y1="13" x2="33" y2="7" stroke="${accent}" stroke-width="2"/><line x1="9" y1="35" x2="15" y2="41" stroke="${accent}" stroke-width="2"/><line x1="39" y1="35" x2="33" y2="41" stroke="${accent}" stroke-width="2"/>` + close;
    case "boots":
      return open + `<path d="M27 6 L14 27 H22 L18 42 L34 21 H26 Z" fill="${accent}" stroke="${accent}" stroke-width="1" stroke-linejoin="round"/>` + close;
    case "bell":
      return open + `<circle cx="24" cy="7" r="2.5" fill="none" stroke="${accent}" stroke-width="2"/><path d="M24 10 C16 10 13 18 13 25 L13 31 L35 31 L35 25 C35 18 32 10 24 10 Z" fill="none" stroke="${accent}" stroke-width="2"/><line x1="11" y1="31" x2="37" y2="31" stroke="${accent}" stroke-width="2"/><circle cx="24" cy="36" r="2.5" fill="${accent}"/>` + close;
    case "plague":
      return open + `<path d="M24 7 C24 7 14 20 14 27 A10 10 0 0 0 34 27 C34 20 24 7 24 7 Z" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-width="2"/><circle cx="20" cy="27" r="1.8" fill="${accent}"/><circle cx="28" cy="27" r="1.8" fill="${accent}"/>` + close;
    case "sun":
    case "walk-on":
      return open + `<circle cx="24" cy="24" r="8" fill="none" stroke="${accent}" stroke-width="2"/><circle cx="24" cy="24" r="3" fill="${accent}"/><line x1="24" y1="8" x2="24" y2="13" stroke="${accent}" stroke-width="2"/><line x1="24" y1="35" x2="24" y2="40" stroke="${accent}" stroke-width="2"/><line x1="8" y1="24" x2="13" y2="24" stroke="${accent}" stroke-width="2"/><line x1="35" y1="24" x2="40" y2="24" stroke="${accent}" stroke-width="2"/><line x1="13" y1="13" x2="16.5" y2="16.5" stroke="${accent}" stroke-width="2"/><line x1="31.5" y1="31.5" x2="35" y2="35" stroke="${accent}" stroke-width="2"/><line x1="35" y1="13" x2="31.5" y2="16.5" stroke="${accent}" stroke-width="2"/><line x1="16.5" y1="31.5" x2="13" y2="35" stroke="${accent}" stroke-width="2"/>` + close;
    case "rest":
      return open + `<path d="M42 25.6 A18 18 0 1 1 22.4 6 A14.4 14.4 0 0 0 42 25.6 Z" fill="${accent}"/>` + close;
    case "iron-heart":
      return open + `<path d="M24 40 C12 32 8 24 12 17 C15 12 22 12 24 18 C26 12 33 12 36 17 C40 24 36 32 24 40 Z" fill="${accent}"/>` + close;
    case "full-heal":
      return open + `<path d="M24 40 C12 32 8 24 12 17 C15 12 22 12 24 18 C26 12 33 12 36 17 C40 24 36 32 24 40 Z" fill="none" stroke="${accent}" stroke-width="2"/><line x1="24" y1="19" x2="24" y2="29" stroke="${accent}" stroke-width="2.5"/><line x1="19" y1="24" x2="29" y2="24" stroke="${accent}" stroke-width="2.5"/>` + close;
    case "bellows":
      return open + `<path d="M13 13 L35 13 L31 19 L17 19 Z" fill="${accent}"/><ellipse cx="24" cy="24" rx="6" ry="4" fill="${accent}" fill-opacity="0.45"/><path d="M13 35 L35 35 L31 29 L17 29 Z" fill="${accent}"/>` + close;
    case "echo":
      return open + `<circle cx="24" cy="24" r="5" fill="${accent}"/><circle cx="24" cy="24" r="10" fill="none" stroke="${accent}" stroke-width="2"/><circle cx="24" cy="24" r="15" fill="none" stroke="${accent}" stroke-width="2" opacity="0.55"/><circle cx="24" cy="24" r="20" fill="none" stroke="${accent}" stroke-width="2" opacity="0.3"/>` + close;
    case "solar":
      return open + `<circle cx="24" cy="24" r="9" fill="none" stroke="${accent}" stroke-width="2"/><path d="M24 13 C27 18 27 22 24 26 C21 22 21 18 24 13 Z" fill="${accent}"/><circle cx="24" cy="29" r="2.5" fill="${accent}"/><line x1="24" y1="7" x2="24" y2="11" stroke="${accent}" stroke-width="2"/><line x1="24" y1="37" x2="24" y2="41" stroke="${accent}" stroke-width="2"/><line x1="7" y1="24" x2="11" y2="24" stroke="${accent}" stroke-width="2"/><line x1="37" y1="24" x2="41" y2="24" stroke="${accent}" stroke-width="2"/><line x1="12" y1="12" x2="15" y2="15" stroke="${accent}" stroke-width="2"/><line x1="33" y1="33" x2="36" y2="36" stroke="${accent}" stroke-width="2"/><line x1="36" y1="12" x2="33" y2="15" stroke="${accent}" stroke-width="2"/><line x1="15" y1="33" x2="12" y2="36" stroke="${accent}" stroke-width="2"/>` + close;
    case "tempest":
      return open + `<line x1="12" y1="10" x2="36" y2="38" stroke="${accent}" stroke-width="2.5"/><line x1="36" y1="10" x2="12" y2="38" stroke="${accent}" stroke-width="2.5"/><line x1="24" y1="6" x2="24" y2="42" stroke="${accent}" stroke-width="2.5"/><line x1="6" y1="24" x2="42" y2="24" stroke="${accent}" stroke-width="2.5"/>` + close;
    case "dawn":
      return open + `<circle cx="24" cy="7" r="2" fill="none" stroke="${accent}" stroke-width="1.5"/><path d="M24 10 C17 10 14 17 14 23 L14 28 L34 28 L34 23 C34 17 31 10 24 10 Z" fill="none" stroke="${accent}" stroke-width="2"/><circle cx="24" cy="24" r="12" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.6"/><circle cx="24" cy="24" r="17" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.35"/><circle cx="24" cy="33" r="2" fill="${accent}"/>` + close;
    case "tide":
      return open + `<path d="M24 6 C24 6 15 18 15 25 A9 9 0 0 0 33 25 C33 18 24 6 24 6 Z" fill="${accent}" fill-opacity="0.3" stroke="${accent}" stroke-width="2"/><path d="M8 36 Q14 32 20 36 Q26 40 32 36 Q36 33 40 36" fill="none" stroke="${accent}" stroke-width="2"/><path d="M10 41 Q16 38 22 41 Q28 44 34 41" fill="none" stroke="${accent}" stroke-width="2" opacity="0.6"/>` + close;
    default:
      return open + `<path d="M24 7 L37 24 L24 41 L11 24 Z" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="2"/><path d="M24 16 L30 24 L24 32 L18 24 Z" fill="${accent}"/>` + close;
  }
}

// ui/hud.ts
var MOON_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8 A9 9 0 1 1 11.2 3 A7.2 7.2 0 0 0 21 12.8 Z" fill="#e8cc70"/></svg>';
var GEM_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L20 9 L12 22 L4 9 Z" fill="none" stroke="#c9a227" stroke-width="2"/><path d="M12 2 L12 22 M4 9 L20 9" stroke="#c9a227" stroke-width="1"/></svg>';
var SHIELD_SVG = '<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L20 5 V11 C20 16 16.5 20.5 12 22 C7.5 20.5 4 16 4 11 V5 Z" fill="none" stroke="#e8cc70" stroke-width="2"/></svg>';
var PLAQUE = `background:${PANEL_GLASS};border:1px solid ${GOLD_DIM};box-shadow:inset 0 0 0 1px ${INK},inset 0 0 0 2px ${GOLD_FAINT};`;
var BOSS_SUBTITLES = {
  "THE FERRYMAN": "KEEPER OF THE BLACK CANAL",
  "THE MASKED DOGE": "SOVEREIGN OF GILDED DECREES",
  "SHADOW OF THE DOGE": "ECHO OF THE FORGOTTEN CIPHER"
};
var Hud = class {
  root;
  heartsEl;
  timerEl;
  endlessEl;
  shieldRow;
  shieldText;
  emberRow;
  emberText;
  scoreValueEl;
  secretsEl;
  toastEl;
  toastTimer = null;
  arsenalEl;
  xpFill;
  xpLabel;
  bossWrap;
  bossLabelEl;
  bossSubEl;
  bossTrail;
  bossFill;
  flashEl;
  lowHpEl;
  lastHearts = -1;
  lastMaxHp = -1;
  lastTimer = "";
  lastScore = -1;
  lastXp = -1;
  lastArsenal = "";
  lastEndless = null;
  lastSecrets = -1;
  lastShield = -1;
  lastEmber = -1;
  lastBossPct = -1;
  constructor() {
    injectThemeStyles();
    this.root = document.createElement("div");
    this.root.style.cssText = `position:fixed;inset:0;pointer-events:none;z-index:10;font-family:${SERIF};color:${PARCHMENT};`;
    this.lowHpEl = document.createElement("div");
    this.lowHpEl.style.cssText = "position:absolute;inset:0;display:none;pointer-events:none;background:radial-gradient(ellipse at center, transparent 58%, rgba(166,30,42,0.55) 100%);animation:fgCriticalPulse 1.4s ease-in-out infinite;";
    this.root.append(this.lowHpEl);
    const topLeft = document.createElement("div");
    topLeft.style.cssText = `position:absolute;top:14px;left:16px;padding:10px 14px 9px;min-width:168px;${PLAQUE}`;
    this.heartsEl = document.createElement("div");
    this.heartsEl.style.cssText = `font-size:20px;letter-spacing:3px;color:${CRIMSON_BRIGHT};text-shadow:${TEXT_SHADOW};line-height:1.1;`;
    const rule = document.createElement("div");
    rule.style.cssText = `height:0;border-top:1px solid ${GOLD_DIM};margin:7px 0;`;
    const timerRow = document.createElement("div");
    timerRow.style.cssText = "display:flex;align-items:center;gap:7px;";
    const moon = document.createElement("div");
    moon.innerHTML = MOON_SVG;
    moon.style.cssText = "display:flex;";
    this.timerEl = document.createElement("div");
    this.timerEl.style.cssText = `font-size:13px;font-weight:700;letter-spacing:2.5px;color:${PARCHMENT};text-shadow:${TEXT_SHADOW};`;
    timerRow.append(moon, this.timerEl);
    this.endlessEl = document.createElement("div");
    this.endlessEl.textContent = "\u2756 ENDLESS NIGHTS \u2756";
    this.endlessEl.style.cssText = `font-size:10px;letter-spacing:2.5px;color:${GOLD_BRIGHT};margin-top:5px;text-shadow:${TEXT_SHADOW};display:none;`;
    this.shieldRow = document.createElement("div");
    this.shieldRow.style.cssText = `display:none;align-items:center;gap:6px;margin-top:6px;padding-top:5px;border-top:1px dashed ${GOLD_FAINT};`;
    const shieldIcon = document.createElement("div");
    shieldIcon.innerHTML = SHIELD_SVG;
    shieldIcon.style.cssText = "display:flex;";
    this.shieldText = document.createElement("div");
    this.shieldText.style.cssText = `font-size:11px;letter-spacing:1.5px;color:${GOLD_BRIGHT};text-shadow:${TEXT_SHADOW};`;
    this.shieldRow.append(shieldIcon, this.shieldText);
    this.emberRow = document.createElement("div");
    this.emberRow.style.cssText = "display:none;align-items:center;gap:6px;margin-top:5px;";
    const emberIcon = document.createElement("div");
    emberIcon.textContent = "\u2694";
    emberIcon.style.cssText = "display:flex;font-size:12px;color:#ffb347;";
    this.emberText = document.createElement("div");
    this.emberText.style.cssText = `font-size:11px;letter-spacing:1.5px;color:#ffb347;text-shadow:${TEXT_SHADOW};`;
    this.emberRow.append(emberIcon, this.emberText);
    topLeft.append(this.heartsEl, rule, timerRow, this.endlessEl, this.shieldRow, this.emberRow);
    this.root.append(topLeft);
    const scoreWrap = document.createElement("div");
    scoreWrap.style.cssText = `position:absolute;top:14px;right:16px;text-align:right;padding:9px 14px 8px;min-width:132px;${PLAQUE}`;
    const scoreHead = document.createElement("div");
    scoreHead.style.cssText = "display:flex;align-items:center;justify-content:flex-end;gap:6px;";
    const gem = document.createElement("div");
    gem.innerHTML = GEM_SVG;
    gem.style.cssText = "display:flex;";
    const scoreLabel = document.createElement("div");
    scoreLabel.textContent = "SCORE";
    scoreLabel.style.cssText = `font-size:11px;letter-spacing:3.5px;color:${GOLD};text-shadow:${TEXT_SHADOW};`;
    scoreHead.append(gem, scoreLabel);
    this.scoreValueEl = document.createElement("div");
    this.scoreValueEl.style.cssText = `font-size:26px;font-weight:700;line-height:1.15;color:${GOLD_BRIGHT};text-shadow:${TEXT_SHADOW};transition:transform 0.14s ease;`;
    this.secretsEl = document.createElement("div");
    this.secretsEl.textContent = "\u25C6 SECRETS 0";
    this.secretsEl.style.cssText = `font-size:11px;letter-spacing:2px;color:${GOLD};margin-top:4px;padding-top:4px;border-top:1px solid ${GOLD_FAINT};text-shadow:${TEXT_SHADOW};`;
    scoreWrap.append(scoreHead, this.scoreValueEl, this.secretsEl);
    this.root.append(scoreWrap);
    this.bossWrap = document.createElement("div");
    this.bossWrap.style.cssText = "position:absolute;top:14px;left:50%;transform:translateX(-50%);width:min(440px,56vw);display:none;";
    this.bossLabelEl = document.createElement("div");
    this.bossLabelEl.textContent = "\u25C6 THE FERRYMAN \u25C6";
    this.bossLabelEl.style.cssText = `text-align:center;font-size:14px;font-weight:700;letter-spacing:4px;color:${GOLD_BRIGHT};text-shadow:${TEXT_SHADOW};`;
    this.bossSubEl = document.createElement("div");
    this.bossSubEl.textContent = BOSS_SUBTITLES["THE FERRYMAN"];
    this.bossSubEl.style.cssText = `text-align:center;font-size:10px;letter-spacing:2.5px;color:${PARCHMENT_DIM};margin-bottom:6px;text-shadow:${TEXT_SHADOW};`;
    const bossBar = document.createElement("div");
    bossBar.style.cssText = `position:relative;height:11px;background:${INK};border:1px solid ${GOLD};box-shadow:0 0 0 3px rgba(13,10,8,0.9),0 0 0 4px ${GOLD_FAINT};overflow:hidden;`;
    this.bossTrail = document.createElement("div");
    this.bossTrail.style.cssText = `position:absolute;inset:0;width:100%;background:${GOLD_BRIGHT};transition:width 0.35s ease-out;`;
    this.bossFill = document.createElement("div");
    this.bossFill.style.cssText = `position:relative;height:100%;width:100%;background:linear-gradient(90deg, #7d1420, ${CRIMSON_BRIGHT});`;
    bossBar.append(this.bossTrail, this.bossFill);
    this.bossWrap.append(this.bossLabelEl, this.bossSubEl, bossBar);
    this.root.append(this.bossWrap);
    const bottom = document.createElement("div");
    bottom.style.cssText = "position:absolute;bottom:14px;left:50%;transform:translateX(-50%);width:min(450px,74vw);";
    this.arsenalEl = document.createElement("div");
    this.arsenalEl.style.cssText = "display:flex;gap:8px;justify-content:center;margin-bottom:9px;min-height:42px;";
    const xpBar = document.createElement("div");
    xpBar.style.cssText = `position:relative;height:11px;background:rgba(13,10,8,0.88);border:1px solid ${GOLD};box-shadow:0 0 0 1px ${INK}, 0 2px 8px rgba(0,0,0,0.8);overflow:hidden;`;
    this.xpFill = document.createElement("div");
    this.xpFill.style.cssText = `height:100%;width:0%;background:linear-gradient(90deg, #9c7916, ${GOLD_BRIGHT});transition:width 0.16s ease-out;`;
    xpBar.append(this.xpFill);
    for (const pct of [25, 50, 75]) {
      const tick = document.createElement("div");
      tick.style.cssText = `position:absolute;top:0;bottom:0;left:${pct}%;width:1px;background:rgba(13,10,8,0.65);z-index:1;`;
      xpBar.append(tick);
    }
    this.xpLabel = document.createElement("div");
    this.xpLabel.style.cssText = `text-align:center;font-size:12px;letter-spacing:2.5px;margin-top:5px;color:${PARCHMENT};text-shadow:${TEXT_SHADOW};`;
    bottom.append(this.arsenalEl, xpBar, this.xpLabel);
    this.root.append(bottom);
    this.flashEl = document.createElement("div");
    this.flashEl.style.cssText = "position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 52%,rgba(190,30,42,0.58) 100%);opacity:0;transition:opacity 0.4s;";
    this.root.append(this.flashEl);
    this.toastEl = document.createElement("div");
    this.toastEl.id = "foglight-toast";
    this.toastEl.style.cssText = `position:absolute;bottom:108px;left:50%;transform:translateX(-50%);max-width:88vw;padding:8px 18px;text-align:center;font-size:14px;font-style:italic;letter-spacing:1px;color:${GOLD_BRIGHT};${PLAQUE}opacity:0;transition:opacity 0.8s;pointer-events:none;`;
    this.root.append(this.toastEl);
    document.body.append(this.root);
  }
  showToast(text) {
    this.toastEl.textContent = `\u2756 ${text} \u2756`;
    this.toastEl.style.opacity = "1";
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.style.opacity = "0";
    }, 5e3);
  }
  buildArsenal(slots) {
    this.arsenalEl.replaceChildren();
    for (const slot of slots) {
      const accent = accentFor(slot.id);
      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:4px;";
      const medallion = document.createElement("div");
      medallion.innerHTML = iconFor(slot.id, accent, 20);
      medallion.style.cssText = `width:32px;height:32px;border-radius:50%;border:1px solid ${accent};background:#1b120a;display:flex;align-items:center;justify-content:center;` + (slot.evolved ? `box-shadow:0 0 10px ${accent}, inset 0 0 6px rgba(255,255,255,0.2);` : `box-shadow:inset 0 0 0 1px ${INK};`);
      const dots = document.createElement("div");
      dots.style.cssText = "display:flex;gap:2px;align-items:center;height:6px;";
      if (slot.evolved) {
        const star = document.createElement("div");
        star.textContent = "\u2605";
        star.style.cssText = `font-size:9px;line-height:1;color:${accent};text-shadow:0 0 4px ${accent};`;
        dots.append(star);
      } else {
        for (let i = 0; i < 5; i++) {
          const dot = document.createElement("div");
          const filled = i < slot.level;
          dot.style.cssText = `width:3.5px;height:3.5px;border-radius:50%;background:${filled ? accent : GOLD_FAINT};`;
          dots.append(dot);
        }
      }
      wrap.append(medallion, dots);
      this.arsenalEl.append(wrap);
    }
  }
  reset() {
    this.lastHearts = -1;
    this.lastMaxHp = -1;
    this.lastTimer = "";
    this.lastScore = -1;
    this.lastXp = -1;
    this.lastArsenal = "";
    this.lastEndless = null;
    this.lastSecrets = -1;
    this.lastShield = -1;
    this.lastEmber = -1;
    this.lastBossPct = -1;
    this.lowHpEl.style.display = "none";
  }
  setBossName(name) {
    const upper = name.toUpperCase();
    this.bossLabelEl.textContent = `\u25C6 ${upper} \u25C6`;
    this.bossSubEl.textContent = BOSS_SUBTITLES[upper] ?? "NIGHT SOVEREIGN OF VENICE";
  }
  update(state2, bossHp2, bossMaxHp) {
    if (state2.hp !== this.lastHearts || state2.maxHp !== this.lastMaxHp) {
      this.lastHearts = state2.hp;
      this.lastMaxHp = state2.maxHp;
      this.heartsEl.textContent = "\u2665".repeat(Math.max(state2.hp, 0)) + "\u2661".repeat(Math.max(state2.maxHp - state2.hp, 0));
      this.lowHpEl.style.display = state2.hp === 1 ? "block" : "none";
    }
    const roman = toRoman(state2.night);
    let timerText;
    if (state2.intermission > 0) {
      const next = toRoman(state2.night);
      timerText = `DAWN \u2014 0:0${Math.max(1, Math.ceil(state2.intermission))} \u2192 NIGHT ${next}`;
    } else {
      const remaining = Math.max(0, Math.ceil(state2.nightLength - state2.time));
      timerText = state2.bossSpawned ? `NIGHT ${roman} \u2014 BOSS` : `NIGHT ${roman} \u2014 0:${remaining.toString().padStart(2, "0")}`;
    }
    if (timerText !== this.lastTimer) {
      this.lastTimer = timerText;
      this.timerEl.textContent = timerText;
      this.timerEl.style.color = state2.bossSpawned ? CRIMSON_BRIGHT : PARCHMENT;
    }
    if (state2.endless !== this.lastEndless) {
      this.lastEndless = state2.endless;
      this.endlessEl.style.display = state2.endless ? "block" : "none";
    }
    if (state2.score !== this.lastScore) {
      this.lastScore = state2.score;
      this.scoreValueEl.textContent = `${state2.score}`;
    }
    if (state2.secretsFound !== this.lastSecrets) {
      this.lastSecrets = state2.secretsFound;
      this.secretsEl.textContent = `\u25C6 SECRETS ${state2.secretsFound}`;
    }
    const shieldSecs = state2.secretInvuln > 0 ? Math.ceil(state2.secretInvuln) : 0;
    if (shieldSecs !== this.lastShield) {
      this.lastShield = shieldSecs;
      this.shieldRow.style.display = shieldSecs > 0 ? "flex" : "none";
      if (shieldSecs > 0) this.shieldText.textContent = `AEGIS ${shieldSecs}s`;
    }
    const emberSecs = state2.emberTimer > 0 ? Math.ceil(state2.emberTimer) : 0;
    if (emberSecs !== this.lastEmber) {
      this.lastEmber = emberSecs;
      this.emberRow.style.display = emberSecs > 0 ? "flex" : "none";
      if (emberSecs > 0) this.emberText.textContent = `EMBER +50% \xB7 ${emberSecs}s`;
    }
    const slots = [
      state2.lantern.evolved ? { id: "solar", level: 5, evolved: true } : { id: "lantern", level: state2.lantern.level }
    ];
    if (state2.blades.owned) {
      slots.push(
        state2.blades.evolved ? { id: "tempest", level: 5, evolved: true } : { id: "blades", level: state2.blades.level }
      );
    }
    if (state2.bell.owned) {
      slots.push(
        state2.bell.evolved ? { id: "dawn", level: 5, evolved: true } : { id: "bell", level: state2.bell.level }
      );
    }
    if (state2.plague.owned) {
      slots.push(
        state2.plague.evolved ? { id: "tide", level: 5, evolved: true } : { id: "plague", level: state2.plague.level }
      );
    }
    if (state2.sunLevel > 0) slots.push({ id: "sun", level: state2.sunLevel });
    if (state2.bellowsLevel > 0) slots.push({ id: "bellows", level: state2.bellowsLevel });
    if (state2.echoLevel > 0) slots.push({ id: "echo", level: state2.echoLevel });
    if (state2.bootsLevel > 0) slots.push({ id: "boots", level: state2.bootsLevel });
    const sig = slots.map((s36) => `${s36.id}${s36.level}${s36.evolved ? "E" : ""}`).join("|");
    if (sig !== this.lastArsenal) {
      this.lastArsenal = sig;
      this.buildArsenal(slots);
    }
    const xpPct = Math.round(state2.xp / state2.xpNeeded * 100);
    if (xpPct !== this.lastXp) {
      this.lastXp = xpPct;
      this.xpFill.style.width = `${xpPct}%`;
      this.xpLabel.textContent = `\u25C6 Lv ${state2.level} \u2014 ${state2.xp}/${state2.xpNeeded} XP \u25C6`;
    }
    if (bossHp2 === null) {
      this.bossWrap.style.display = "none";
      this.lastBossPct = -1;
    } else {
      this.bossWrap.style.display = "block";
      const pct = Math.max(0, bossHp2 / bossMaxHp * 100);
      if (pct !== this.lastBossPct) {
        this.lastBossPct = pct;
        this.bossFill.style.width = `${pct}%`;
        this.bossTrail.style.width = `${pct}%`;
      }
    }
  }
  flashDamage() {
    this.flashEl.style.transition = "none";
    this.flashEl.style.opacity = "1";
    requestAnimationFrame(() => {
      this.flashEl.style.transition = "opacity 0.4s";
      this.flashEl.style.opacity = "0";
    });
  }
  destroy() {
    this.root.remove();
  }
};

// ui/draft.ts
function flavorFor(id2) {
  switch (id2) {
    case "lantern":
      return "The fog keeps its distance.";
    case "blades":
      return "Steel that never sleeps.";
    case "boots":
      return "Outrun the dark.";
    case "bell":
      return "The night answers in bronze.";
    case "plague":
      return "Where you walk, the fog sickens.";
    case "sun":
      return "Dawn, carried in a pocket.";
    case "bellows":
      return "Breathe. The fire listens.";
    case "echo":
      return "One ring becomes two.";
    case "solar":
      return "Dawn, unbound.";
    case "tempest":
      return "The storm answers.";
    case "dawn":
      return "Every bell, at once.";
    case "tide":
      return "The tide takes all.";
    case "walk-on":
      return "Deeper into the dark.";
    case "rest":
      return "The dawn is yours to keep.";
    case "iron-heart":
      return "Iron will, worn close.";
    case "full-heal":
      return "Whole again, and breathing.";
    default:
      return "A piece of some other mask.";
  }
}
var EVOLVED_IDS = /* @__PURE__ */ new Set(["solar", "tempest", "dawn", "tide"]);
var Draft = class {
  overlay;
  cardsEl;
  titleEl;
  subtitleEl;
  keyHandler = null;
  constructor() {
    injectThemeStyles();
    this.overlay = document.createElement("div");
    this.overlay.style.cssText = `position:fixed;inset:0;z-index:20;display:none;justify-content:center;overflow-y:auto;background:radial-gradient(circle at 50% 45%, rgba(18,12,7,0.82) 0%, rgba(6,4,3,0.92) 100%);font-family:${SERIF};color:${PARCHMENT};`;
    const box = document.createElement("div");
    box.style.cssText = "text-align:center;max-width:700px;padding:16px;margin:auto;";
    const mask = document.createElement("div");
    mask.innerHTML = MASK_SVG;
    mask.style.cssText = "display:flex;justify-content:center;margin-bottom:4px;";
    const title2 = document.createElement("div");
    title2.textContent = "LEVEL UP";
    title2.style.cssText = `font-size:24px;font-weight:700;letter-spacing:8px;color:${GOLD_BRIGHT};text-shadow:${TEXT_SHADOW};`;
    this.titleEl = title2;
    const rule = ornamentRule("210px");
    const subtitle = document.createElement("div");
    subtitle.textContent = "\u2014 choose an invitation \u2014";
    subtitle.style.cssText = `font-size:14px;font-style:italic;letter-spacing:2px;color:${PARCHMENT_DIM};margin-bottom:14px;`;
    this.subtitleEl = subtitle;
    this.cardsEl = document.createElement("div");
    this.cardsEl.style.cssText = "display:flex;gap:14px;justify-content:center;flex-wrap:wrap;";
    box.append(mask, title2, rule, subtitle, this.cardsEl);
    this.overlay.append(box);
    document.body.append(this.overlay);
  }
  open(options, onChoose, heading) {
    this.detachKeyListener();
    this.titleEl.textContent = heading?.title ?? "LEVEL UP";
    this.subtitleEl.textContent = heading?.subtitle ?? "\u2014 choose an invitation \u2014";
    this.cardsEl.replaceChildren();
    options.forEach((option, index) => {
      const accent = accentFor(option.id);
      const isFiller = option.id === "shard";
      const isEvolved = EVOLVED_IDS.has(option.id);
      const baseBorder = isEvolved ? GOLD : isFiller ? GOLD_FAINT : GOLD_DIM;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "fg-draft-card";
      card.style.cssText = `pointer-events:auto;cursor:pointer;position:relative;width:206px;min-height:178px;padding:16px 14px 14px;text-align:center;background:${PANEL};border:1px solid ${baseBorder};border-top:3px solid ${accent};border-radius:0;color:${PARCHMENT};animation-delay:${index * 55}ms;box-shadow:inset 0 0 0 1px ${INK},inset 0 0 0 2px ${GOLD_FAINT}` + (isEvolved ? `,0 0 22px rgba(232,204,112,0.22);` : ";") + "transition:border-color 0.15s,transform 0.15s,box-shadow 0.15s;font-family:inherit;display:flex;flex-direction:column;";
      card.addEventListener("mouseenter", () => {
        card.style.borderColor = GOLD_BRIGHT;
        card.style.transform = "translateY(-4px)";
        card.style.boxShadow = `inset 0 0 0 1px ${INK},inset 0 0 0 2px ${GOLD_DIM},0 10px 28px rgba(201,162,39,0.24)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.borderColor = baseBorder;
        card.style.transform = "none";
        card.style.boxShadow = `inset 0 0 0 1px ${INK},inset 0 0 0 2px ${GOLD_FAINT}` + (isEvolved ? `,0 0 22px rgba(232,204,112,0.22)` : "");
      });
      const icon = document.createElement("div");
      icon.innerHTML = iconFor(option.id, accent);
      icon.style.cssText = `width:62px;height:62px;border-radius:50%;border:1px solid ${accent};background:#1e150c;display:flex;align-items:center;justify-content:center;margin:0 auto 10px;` + (isEvolved ? `box-shadow:0 0 14px ${accent};` : "");
      const name = document.createElement("div");
      name.textContent = option.title;
      name.style.cssText = `font-size:15px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${isFiller ? PARCHMENT_DIM : GOLD_BRIGHT};`;
      const flavor = document.createElement("div");
      flavor.textContent = flavorFor(option.id);
      flavor.style.cssText = `font-size:12px;font-style:italic;margin-top:4px;color:${PARCHMENT_DIM};`;
      const divider = document.createElement("div");
      divider.style.cssText = `width:32px;height:0;border-top:1px solid ${GOLD_DIM};margin:9px auto;`;
      const desc = document.createElement("div");
      desc.textContent = option.desc;
      desc.style.cssText = `font-size:13px;line-height:1.45;text-align:left;color:${PARCHMENT};flex:1;`;
      const footer = document.createElement("div");
      footer.style.cssText = `display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:6px;border-top:1px solid ${GOLD_FAINT};`;
      const lvl = document.createElement("div");
      lvl.textContent = option.levelText;
      lvl.style.cssText = `font-size:11px;font-weight:700;letter-spacing:1.5px;color:${isEvolved ? GOLD_BRIGHT : GOLD};text-transform:uppercase;`;
      const keyHint = document.createElement("div");
      keyHint.textContent = `[${index + 1}]`;
      keyHint.style.cssText = `font-size:11px;color:${PARCHMENT_DIM};opacity:0.75;`;
      footer.append(lvl, keyHint);
      card.append(icon, name, flavor, divider, desc, footer);
      if (isEvolved) {
        const seal = document.createElement("div");
        seal.textContent = "\u2605";
        seal.title = "Weapon Evolution";
        seal.style.cssText = `position:absolute;top:-11px;right:-11px;width:32px;height:32px;border-radius:50%;background:${GOLD_BRIGHT};border:2px solid ${INK};color:${INK};font-size:15px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(232,204,112,0.6);`;
        card.append(seal);
      } else if (option.levelText === "New weapon" || option.levelText === "New buff") {
        const seal = document.createElement("div");
        seal.textContent = "NEW";
        seal.style.cssText = `position:absolute;top:-10px;right:-10px;width:34px;height:34px;border-radius:50%;background:${CRIMSON};border:1px solid #7d1420;color:#f3e6d8;font-size:9px;font-weight:700;letter-spacing:1px;display:flex;align-items:center;justify-content:center;transform:rotate(-8deg);box-shadow:0 2px 8px rgba(0,0,0,0.65);`;
        card.append(seal);
      }
      card.addEventListener("click", () => {
        this.detachKeyListener();
        onChoose(option);
      });
      this.cardsEl.append(card);
    });
    this.keyHandler = (e) => {
      const idx = Number.parseInt(e.key, 10) - 1;
      if (idx >= 0 && idx < options.length) {
        e.preventDefault();
        this.detachKeyListener();
        onChoose(options[idx]);
      }
    };
    window.addEventListener("keydown", this.keyHandler);
    this.overlay.style.display = "flex";
  }
  detachKeyListener() {
    if (this.keyHandler) {
      window.removeEventListener("keydown", this.keyHandler);
      this.keyHandler = null;
    }
  }
  close() {
    this.detachKeyListener();
    this.overlay.style.display = "none";
  }
  destroy() {
    this.detachKeyListener();
    this.overlay.remove();
  }
};

// ui/title.ts
var Title = class {
  overlay;
  shown = false;
  dismissed = false;
  constructor() {
    injectThemeStyles();
    this.overlay = document.createElement("div");
    this.overlay.id = "foglight-title";
    this.overlay.style.cssText = `position:fixed;inset:0;z-index:15;display:none;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%, rgba(14,10,6,0.48) 0%, rgba(8,6,4,0.88) 85%);font-family:${SERIF};color:${PARCHMENT};text-align:center;transition:opacity 0.45s ease;user-select:none;`;
    const outerFrame = document.createElement("div");
    outerFrame.style.cssText = `position:absolute;inset:16px;pointer-events:none;border:1px solid ${GOLD_FAINT};`;
    const box = document.createElement("div");
    box.style.cssText = "position:relative;max-width:600px;width:92vw;padding:28px 24px;margin:auto;";
    const maskWrap = document.createElement("div");
    maskWrap.style.cssText = "display:inline-flex;align-items:center;justify-content:center;padding:8px 18px;margin-bottom:10px;animation:fgFloatSlow 4s ease-in-out infinite;";
    maskWrap.innerHTML = MASK_SVG;
    const kicker = document.createElement("div");
    kicker.textContent = "VENETIAN MASQUERADE SURVIVAL";
    kicker.style.cssText = `font-size:11px;letter-spacing:5px;color:${GOLD};margin-bottom:6px;text-shadow:${TEXT_SHADOW};`;
    const name = document.createElement("div");
    name.textContent = "FOGLIGHT";
    name.style.cssText = `font-size:clamp(38px, 7vw, 54px);font-weight:700;letter-spacing:14px;color:${GOLD_BRIGHT};text-shadow:0 3px 16px rgba(0,0,0,0.95), 0 0 28px rgba(201,162,39,0.28);margin-left:14px;line-height:1.1;`;
    const rule = ornamentRule("240px");
    const subtitle = document.createElement("div");
    subtitle.textContent = "\u201CVenice keeps its secrets behind masks and fog.\u201D";
    subtitle.style.cssText = `font-size:15px;font-style:italic;letter-spacing:1px;color:${PARCHMENT};text-shadow:${TEXT_SHADOW};margin-top:4px;`;
    const pillars = document.createElement("div");
    pillars.style.cssText = `display:grid;grid-template-columns:repeat(3, 1fr);gap:8px;margin:22px auto 0;padding:12px 10px;background:${PANEL_GLASS};border:1px solid ${GOLD_DIM};box-shadow:inset 0 0 0 1px ${INK},inset 0 0 0 2px ${GOLD_FAINT};`;
    const items = [
      { glyph: "\u{1F9ED}", label: "NAVIGATE", detail: "WASD / Arrows / Touch" },
      { glyph: "\u{1F56F}", label: "ENDURE", detail: "6 Nights to Dawn" },
      { glyph: "\u2756", label: "UNMASK", detail: "Seek Hidden Secrets" }
    ];
    for (const item of items) {
      const col = document.createElement("div");
      col.style.cssText = "padding:4px 6px;";
      const top = document.createElement("div");
      top.textContent = `${item.glyph} ${item.label}`;
      top.style.cssText = `font-size:11px;font-weight:700;letter-spacing:2px;color:${GOLD_BRIGHT};margin-bottom:3px;`;
      const desc = document.createElement("div");
      desc.textContent = item.detail;
      desc.style.cssText = `font-size:12px;color:${PARCHMENT_DIM};letter-spacing:0.5px;`;
      col.append(top, desc);
      pillars.append(col);
    }
    const begin = document.createElement("button");
    begin.type = "button";
    begin.className = "fg-cta-btn";
    begin.textContent = "ENTER THE FOG";
    begin.style.cssText = `cursor:pointer;display:inline-block;margin-top:24px;padding:13px 36px;font-family:inherit;font-size:14px;font-weight:700;letter-spacing:4px;color:${GOLD_BRIGHT};border:1px solid ${GOLD};background:rgba(23,16,9,0.85);`;
    const hint = document.createElement("div");
    hint.textContent = "Press any key, click, or tap to begin";
    hint.style.cssText = `font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${PARCHMENT_DIM};margin-top:10px;opacity:0.8;text-shadow:${TEXT_SHADOW};`;
    box.append(maskWrap, kicker, name, rule, subtitle, pillars, begin, hint);
    this.overlay.append(outerFrame, box);
    document.body.append(this.overlay);
  }
  /** Menampilkan title screen dan memicu `onDismiss` pada gestur pertama */
  show(onDismiss) {
    if (this.shown) return;
    this.shown = true;
    this.overlay.style.opacity = "1";
    this.overlay.style.display = "flex";
    const dismiss = () => {
      if (this.dismissed) return;
      this.dismissed = true;
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", dismiss);
      this.overlay.style.opacity = "0";
      window.setTimeout(() => {
        this.overlay.style.display = "none";
      }, 420);
      onDismiss();
    };
    window.addEventListener("pointerdown", dismiss);
    window.addEventListener("keydown", dismiss);
  }
  get visible() {
    return this.shown && !this.dismissed;
  }
  destroy() {
    this.overlay.remove();
  }
};

// ui/summary.ts
var RunSummary = class {
  overlay;
  card;
  sealEl;
  headingEl;
  subheadingEl;
  statsGrid;
  arsenalRow;
  actionBtn;
  onRestartCb = null;
  keyHandler = null;
  constructor() {
    injectThemeStyles();
    this.overlay = document.createElement("div");
    this.overlay.id = "foglight-summary";
    this.overlay.style.cssText = `position:fixed;inset:0;z-index:25;display:none;align-items:center;justify-content:center;overflow-y:auto;background:radial-gradient(circle at 50% 45%, rgba(16,10,7,0.84) 0%, rgba(5,3,2,0.95) 100%);font-family:${SERIF};color:${PARCHMENT};padding:16px;`;
    this.card = document.createElement("div");
    this.card.className = "fg-draft-card";
    this.card.style.cssText = `position:relative;max-width:480px;width:94vw;padding:28px 24px 24px;text-align:center;background:${PANEL};border:1px solid ${GOLD};box-shadow:inset 0 0 0 1px ${INK}, inset 0 0 0 3px ${GOLD_FAINT}, 0 18px 50px rgba(0,0,0,0.9);`;
    this.sealEl = document.createElement("div");
    this.sealEl.style.cssText = `width:46px;height:46px;border-radius:50%;margin:-50px auto 12px;display:flex;align-items:center;justify-content:center;border:2px solid ${INK};box-shadow:0 4px 14px rgba(0,0,0,0.8);`;
    this.sealEl.innerHTML = MASK_SVG.replace('width="64"', 'width="32"').replace('height="26"', 'height="14"');
    this.headingEl = document.createElement("div");
    this.headingEl.style.cssText = `font-size:24px;font-weight:700;letter-spacing:6px;text-shadow:${TEXT_SHADOW};`;
    this.subheadingEl = document.createElement("div");
    this.subheadingEl.style.cssText = `font-size:13px;font-style:italic;letter-spacing:1.2px;color:${PARCHMENT_DIM};margin-top:4px;`;
    const ruleTop = ornamentRule("200px");
    this.statsGrid = document.createElement("div");
    this.statsGrid.style.cssText = `display:grid;grid-template-columns:repeat(2, 1fr);gap:10px;margin:16px 0;`;
    const arsenalLabel = document.createElement("div");
    arsenalLabel.textContent = "ARSENAL CARRIED";
    arsenalLabel.style.cssText = `font-size:10px;letter-spacing:3px;color:${GOLD};margin-top:14px;margin-bottom:8px;`;
    this.arsenalRow = document.createElement("div");
    this.arsenalRow.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:36px;margin-bottom:18px;";
    this.actionBtn = document.createElement("button");
    this.actionBtn.type = "button";
    this.actionBtn.className = "fg-cta-btn";
    this.actionBtn.textContent = "STEP INTO THE FOG AGAIN";
    this.actionBtn.style.cssText = `cursor:pointer;width:100%;padding:13px 20px;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:3.5px;color:${GOLD_BRIGHT};border:1px solid ${GOLD};background:rgba(28,19,11,0.9);`;
    const keyHint = document.createElement("div");
    keyHint.textContent = "Press ENTER or SPACE to begin a new night";
    keyHint.style.cssText = `font-size:11px;letter-spacing:1.5px;color:${PARCHMENT_DIM};margin-top:9px;opacity:0.75;`;
    this.actionBtn.addEventListener("click", () => this.triggerRestart());
    this.card.append(
      this.sealEl,
      this.headingEl,
      this.subheadingEl,
      ruleTop,
      this.statsGrid,
      arsenalLabel,
      this.arsenalRow,
      this.actionBtn,
      keyHint
    );
    this.overlay.append(this.card);
    document.body.append(this.overlay);
  }
  open(state2, onRestart, stats = {}) {
    this.detachKeyListener();
    this.onRestartCb = onRestart;
    const isVictory = Boolean(stats.victory);
    const romanNight = toRoman(state2.night);
    if (isVictory) {
      this.sealEl.style.background = GOLD_BRIGHT;
      this.headingEl.textContent = "DAWN REACHED";
      this.headingEl.style.color = GOLD_BRIGHT;
      this.subheadingEl.textContent = stats.cause ?? `Venice greets the morning light after Night ${romanNight}.`;
    } else {
      this.sealEl.style.background = CRIMSON;
      this.headingEl.textContent = "CLAIMED BY THE FOG";
      this.headingEl.style.color = CRIMSON_BRIGHT;
      this.subheadingEl.textContent = stats.cause ?? `The lantern dimmed on Night ${romanNight}.`;
    }
    this.statsGrid.replaceChildren();
    const entries = [
      { label: "FINAL SCORE", value: state2.score.toLocaleString(), accent: GOLD_BRIGHT },
      { label: "NIGHT SURVIVED", value: `NIGHT ${romanNight}${state2.endless ? " (ENDLESS)" : ""}`, accent: PARCHMENT },
      { label: "LANTERN LEVEL", value: `LV ${state2.level}`, accent: PARCHMENT },
      { label: "SECRETS UNMASKED", value: `${state2.secretsFound}`, accent: GOLD }
    ];
    if (typeof stats.kills === "number") {
      entries.push({ label: "MASKS SHATTERED", value: `${stats.kills}`, accent: PARCHMENT });
    }
    for (const item of entries) {
      const cell = document.createElement("div");
      cell.style.cssText = `padding:10px 8px;background:rgba(13,10,8,0.65);border:1px solid ${GOLD_FAINT};`;
      const lbl = document.createElement("div");
      lbl.textContent = item.label;
      lbl.style.cssText = `font-size:10px;letter-spacing:2px;color:${PARCHMENT_DIM};margin-bottom:3px;`;
      const val = document.createElement("div");
      val.textContent = item.value;
      val.style.cssText = `font-size:16px;font-weight:700;letter-spacing:1.5px;color:${item.accent};`;
      cell.append(lbl, val);
      this.statsGrid.append(cell);
    }
    this.arsenalRow.replaceChildren();
    const items = this.collectArsenal(state2);
    for (const item of items) {
      const accent = accentFor(item.id);
      const badge = document.createElement("div");
      badge.title = `${item.label} (${item.evolved ? "Evolved" : `Lv ${item.level}`})`;
      badge.style.cssText = `position:relative;width:36px;height:36px;border-radius:50%;border:1px solid ${accent};background:#1c130a;display:flex;align-items:center;justify-content:center;` + (item.evolved ? `box-shadow:0 0 10px ${accent};` : "");
      badge.innerHTML = iconFor(item.id, accent, 20);
      const tag = document.createElement("div");
      tag.textContent = item.evolved ? "\u2605" : `${item.level}`;
      tag.style.cssText = `position:absolute;bottom:-4px;right:-4px;min-width:14px;height:14px;padding:0 3px;border-radius:7px;background:${INK};border:1px solid ${accent};color:${accent};font-size:9px;font-weight:700;line-height:12px;text-align:center;`;
      badge.append(tag);
      this.arsenalRow.append(badge);
    }
    this.keyHandler = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        this.triggerRestart();
      }
    };
    window.addEventListener("keydown", this.keyHandler);
    this.overlay.style.display = "flex";
  }
  collectArsenal(state2) {
    const list = [
      state2.lantern.evolved ? { id: "solar", label: "Solar Lantern", level: 5, evolved: true } : { id: "lantern", label: "Lantern Aura", level: state2.lantern.level }
    ];
    if (state2.blades.owned) {
      list.push(
        state2.blades.evolved ? { id: "tempest", label: "Tempest Blades", level: 5, evolved: true } : { id: "blades", label: "Orbiting Blades", level: state2.blades.level }
      );
    }
    if (state2.bell.owned) {
      list.push(
        state2.bell.evolved ? { id: "dawn", label: "Dawn Chorus", level: 5, evolved: true } : { id: "bell", label: "Bronze Bell", level: state2.bell.level }
      );
    }
    if (state2.plague.owned) {
      list.push(
        state2.plague.evolved ? { id: "tide", label: "Black Tide", level: 5, evolved: true } : { id: "plague", label: "Plague Trail", level: state2.plague.level }
      );
    }
    if (state2.sunLevel > 0) list.push({ id: "sun", label: "Pocket Sun", level: state2.sunLevel });
    if (state2.bellowsLevel > 0) list.push({ id: "bellows", label: "Forge Bellows", level: state2.bellowsLevel });
    if (state2.echoLevel > 0) list.push({ id: "echo", label: "Echo Ring", level: state2.echoLevel });
    if (state2.bootsLevel > 0) list.push({ id: "boots", label: "Swift Boots", level: state2.bootsLevel });
    return list;
  }
  triggerRestart() {
    this.close();
    this.onRestartCb?.();
  }
  detachKeyListener() {
    if (this.keyHandler) {
      window.removeEventListener("keydown", this.keyHandler);
      this.keyHandler = null;
    }
  }
  close() {
    this.detachKeyListener();
    this.overlay.style.display = "none";
  }
  destroy() {
    this.detachKeyListener();
    this.overlay.remove();
  }
};

// ui/floating.ts
var POOL_SIZE = 28;
var _proj = new C();
var FloatingText = class {
  layer;
  pool = [];
  constructor() {
    this.layer = document.createElement("div");
    this.layer.style.cssText = `position:fixed;inset:0;pointer-events:none;z-index:8;overflow:hidden;font-family:${SERIF};`;
    for (let i = 0; i < POOL_SIZE; i++) {
      const el = document.createElement("div");
      el.style.cssText = `position:absolute;left:0;top:0;transform:translate(-9999px,-9999px);font-weight:700;white-space:nowrap;text-shadow:${TEXT_SHADOW};will-change:transform,opacity;`;
      this.layer.append(el);
      this.pool.push({
        el,
        active: false,
        worldPos: new C(),
        age: 0,
        duration: 0.75,
        riseSpeed: 1.4,
        offsetX: 0
      });
    }
    document.body.append(this.layer);
  }
  /** Memunculkan angka damage, heal, atau label rahasia di posisi 3D */
  spawn(pos, text, kind = "damage") {
    let item = this.pool.find((p) => !p.active);
    if (!item) {
      item = this.pool.reduce((oldest, cur) => cur.age > oldest.age ? cur : oldest);
    }
    item.active = true;
    item.worldPos.copy(pos);
    item.worldPos.y += 1.1;
    item.age = 0;
    item.offsetX = (Math.random() - 0.5) * 18;
    const { el } = item;
    el.textContent = text;
    switch (kind) {
      case "crit":
        item.duration = 0.85;
        item.riseSpeed = 1.7;
        el.style.fontSize = "17px";
        el.style.letterSpacing = "1px";
        el.style.color = GOLD_BRIGHT;
        break;
      case "heal":
        item.duration = 1;
        item.riseSpeed = 1.3;
        el.style.fontSize = "15px";
        el.style.letterSpacing = "1.5px";
        el.style.color = "#8ce08c";
        break;
      case "secret":
        item.duration = 1.35;
        item.riseSpeed = 1.1;
        el.style.fontSize = "14px";
        el.style.letterSpacing = "2.5px";
        el.style.color = GOLD_BRIGHT;
        break;
      default:
        item.duration = 0.65;
        item.riseSpeed = 1.4;
        el.style.fontSize = "13px";
        el.style.letterSpacing = "0.5px";
        el.style.color = PARCHMENT;
        break;
    }
    el.style.opacity = "1";
  }
  /** Dipanggil setiap frame di dalam render loop `game-main.ts` */
  update(dt, camera2) {
    const halfW = window.innerWidth * 0.5;
    const halfH = window.innerHeight * 0.5;
    for (const item of this.pool) {
      if (!item.active) continue;
      item.age += dt;
      if (item.age >= item.duration) {
        item.active = false;
        item.el.style.transform = "translate(-9999px,-9999px)";
        continue;
      }
      item.worldPos.y += item.riseSpeed * dt;
      _proj.copy(item.worldPos).project(camera2);
      if (_proj.z > 1) {
        item.el.style.opacity = "0";
        continue;
      }
      const x = _proj.x * halfW + halfW + item.offsetX;
      const y = -_proj.y * halfH + halfH;
      const progress = item.age / item.duration;
      const alpha = progress < 0.65 ? 1 : 1 - (progress - 0.65) / 0.35;
      const scale = progress < 0.15 ? 0.85 + progress / 0.15 * 0.25 : 1;
      item.el.style.opacity = `${Math.max(0, alpha)}`;
      item.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(2)})`;
    }
  }
  clear() {
    for (const item of this.pool) {
      item.active = false;
      item.el.style.transform = "translate(-9999px,-9999px)";
    }
  }
  destroy() {
    this.layer.remove();
  }
};

// ui/boss-intro.ts
var BOSS_PROFILES = {
  ferryman: {
    key: "ferryman",
    name: "THE FERRYMAN",
    title: "KEEPER OF THE BLACK CANAL",
    caption: "\u201CNo coin crosses the fog unweighed\u2026 step aboard, little flame.\u201D",
    accent: "#4fd1c5",
    // teal-spectral
    portraitSvg: '<svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 54 C14 30 20 12 32 10 C44 12 50 30 50 54 Z" fill="#101c1e" stroke="#4fd1c5" stroke-width="1.5"/><path d="M22 26 C22 19 42 19 42 26 L40 40 C36 45 28 45 24 40 Z" fill="#e8ddc9"/><ellipse cx="27" cy="29" rx="3" ry="2" fill="#0d0a08"/><ellipse cx="37" cy="29" rx="3" ry="2" fill="#0d0a08"/><circle cx="27" cy="29" r="1.1" fill="#4fd1c5"/><circle cx="37" cy="29" r="1.1" fill="#4fd1c5"/><line x1="12" y1="52" x2="52" y2="12" stroke="#c9a227" stroke-width="2"/></svg>'
  },
  doge: {
    key: "doge",
    name: "THE MASKED DOGE",
    title: "SOVEREIGN OF GILDED DECREES",
    caption: "\u201CBy seal of gold and crimson decree, your light is forfeit!\u201D",
    accent: GOLD_BRIGHT,
    portraitSvg: '<svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true"><path d="M18 28 L22 14 C28 10 36 10 42 14 L46 28 Z" fill="#a61e2a" stroke="#e8cc70" stroke-width="1.5"/><path d="M16 28 H48 V32 H16 Z" fill="#c9a227"/><path d="M18 32 H46 L43 48 C38 54 26 54 21 48 Z" fill="#e8cc70" stroke="#0d0a08" stroke-width="1"/><path d="M23 37 L29 39 L23 41 Z" fill="#0d0a08"/><path d="M41 37 L35 39 L41 41 Z" fill="#0d0a08"/><path d="M27 46 Q32 43 37 46" fill="none" stroke="#a61e2a" stroke-width="1.8"/></svg>'
  },
  shadow: {
    key: "shadow",
    name: "SHADOW OF THE DOGE",
    title: "ECHO OF THE FORGOTTEN CIPHER",
    caption: "\u201CEven crowns dissolve into ink\u2026 kneel before the cipher.\u201D",
    accent: "#a78bfa",
    // arcane violet
    portraitSvg: '<svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true"><path d="M16 30 L21 13 L32 18 L43 13 L48 30 Z" fill="#1b112c" stroke="#a78bfa" stroke-width="1.5"/><path d="M19 30 H45 L41 49 L32 54 L23 49 Z" fill="#120b1f" stroke="#a78bfa" stroke-width="1.3"/><polygon points="22,38 29,36 27,41" fill="#e8cc70"/><polygon points="42,38 35,36 37,41" fill="#e8cc70"/><path d="M32 22 L30 33 L34 40 L31 50" fill="none" stroke="#a78bfa" stroke-width="1.2"/></svg>'
  }
};
var BossIntro = class {
  wrap;
  portraitBox;
  nameEl;
  titleEl;
  captionEl;
  hideTimer = null;
  constructor() {
    injectThemeStyles();
    this.wrap = document.createElement("div");
    this.wrap.id = "foglight-boss-intro";
    this.wrap.style.cssText = `position:fixed;top:76px;left:50%;transform:translateX(-50%) translateY(-8px);z-index:12;pointer-events:none;opacity:0;width:min(480px,88vw);display:flex;align-items:center;gap:14px;padding:10px 14px;background:${PANEL_GLASS};border:1px solid ${GOLD};box-shadow:inset 0 0 0 1px ${INK}, inset 0 0 0 2px ${GOLD_FAINT}, 0 10px 30px rgba(0,0,0,0.85);font-family:${SERIF};transition:opacity 0.35s ease, transform 0.35s ease;`;
    this.portraitBox = document.createElement("div");
    this.portraitBox.style.cssText = `flex-shrink:0;width:62px;height:62px;border-radius:50%;background:${INK};border:1.5px solid ${GOLD};display:flex;align-items:center;justify-content:center;`;
    const textCol = document.createElement("div");
    textCol.style.cssText = "text-align:left;min-width:0;flex:1;";
    const headerRow = document.createElement("div");
    headerRow.style.cssText = "display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;";
    this.nameEl = document.createElement("div");
    this.nameEl.style.cssText = `font-size:14px;font-weight:700;letter-spacing:2.5px;color:${GOLD_BRIGHT};text-shadow:${TEXT_SHADOW};`;
    this.titleEl = document.createElement("div");
    this.titleEl.style.cssText = `font-size:10px;letter-spacing:1.8px;color:${CRIMSON_BRIGHT};text-transform:uppercase;`;
    headerRow.append(this.nameEl, this.titleEl);
    const rule = document.createElement("div");
    rule.style.cssText = `height:0;border-top:1px solid ${GOLD_DIM};margin:5px 0;`;
    this.captionEl = document.createElement("div");
    this.captionEl.style.cssText = `font-size:13px;font-style:italic;line-height:1.35;color:${PARCHMENT};text-shadow:${TEXT_SHADOW};`;
    textCol.append(headerRow, rule, this.captionEl);
    this.wrap.append(this.portraitBox, textCol);
    document.body.append(this.wrap);
  }
  /** Memunculkan potret & closed caption berdasarkan kind/nama bos */
  show(bossKindOrName, durationMs = 4400) {
    const lower = bossKindOrName.toLowerCase();
    const profile = lower.includes("shadow") ? BOSS_PROFILES.shadow : lower.includes("doge") ? BOSS_PROFILES.doge : BOSS_PROFILES.ferryman;
    this.portraitBox.innerHTML = profile.portraitSvg;
    this.portraitBox.style.borderColor = profile.accent;
    this.portraitBox.style.boxShadow = `0 0 14px ${profile.accent}44`;
    this.nameEl.textContent = profile.name;
    this.titleEl.textContent = profile.title;
    this.captionEl.textContent = profile.caption;
    this.wrap.style.opacity = "1";
    this.wrap.style.transform = "translateX(-50%) translateY(0)";
    if (this.hideTimer !== null) window.clearTimeout(this.hideTimer);
    this.hideTimer = window.setTimeout(() => this.hide(), durationMs);
  }
  hide() {
    this.wrap.style.opacity = "0";
    this.wrap.style.transform = "translateX(-50%) translateY(-8px)";
  }
  destroy() {
    if (this.hideTimer !== null) window.clearTimeout(this.hideTimer);
    this.wrap.remove();
  }
};

// game-main.ts
var host = remix.ready();
var DESIGN_ASPECT = 1280 / 720;
var FOV = 55;
var LIGHT_RADIUS = 5.5;
var renderer = new $p({ antialias: true, powerPreference: "high-performance" });
renderer.outputColorSpace = Qe;
renderer.toneMapping = Pu;
renderer.toneMappingExposure = 1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = Kr;
renderer.domElement.style.cssText = "display:block;touch-action:none";
document.body.style.cssText = "margin:0;overflow:hidden";
document.body.append(renderer.domElement);
var vignette = document.createElement("div");
vignette.id = "foglight-vignette";
vignette.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:5;background:radial-gradient(ellipse at center,transparent 55%,rgba(5,3,2,0.5) 100%)";
document.body.append(vignette);
var scene = new xo();
scene.background = new St(857126);
scene.fog = new _o(857126, 30, 70);
var camera = new Re(FOV, 1, 0.1, 1e3);
camera.position.set(0, 10, 14);
camera.lookAt(0, 1.5, -1);
var run = new fi();
scene.add(run);
scene.add(new hl(10129320, 2761784, 0.3));
var sun = new fl(16767392, 1.4);
sun.position.set(6, 12, 4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -22;
sun.shadow.camera.right = 22;
sun.shadow.camera.top = 22;
sun.shadow.camera.bottom = -22;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 40;
sun.shadow.bias = -4e-4;
sun.shadow.normalBias = 0.02;
scene.add(sun);
scene.add(sun.target);
var pmrem = new gc(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.25;
pmrem.dispose();
globalThis.__foglight = {
  renderer,
  scene,
  audio,
  // Getter (not a plain property): `weapons` is a `let` declared at
  // line ~199, after this handle — a plain reference here is a TDZ
  // error (TS2448/TS2454). Same lazy pattern as state/playerPos below.
  get weapons() {
    return weapons;
  },
  get state() {
    return state;
  },
  get secret() {
    return secret ? { x: secret.group.position.x, z: secret.group.position.z, revealed: secret.revealed } : null;
  },
  get playerPos() {
    return player ? { x: player.pos.x, z: player.pos.z, hp: player.hp, yaw: player.group.rotation.y } : null;
  },
  get enemies() {
    return enemies.map((e) => ({
      x: e.group.position.x,
      z: e.group.position.z,
      flash: e.flashTimer,
      kind: e instanceof Stalker ? "stalker" : e instanceof Brute ? e.elite ? "elite" : "brute" : "shambler",
      hp: e.hp
    }));
  },
  get boss() {
    return boss ? { name: boss.name, kind: boss.kind, x: boss.group.position.x, z: boss.group.position.z, hp: boss.hp, maxHp: boss.maxHp } : null;
  },
  get bossThrow() {
    if (!boss) return null;
    const t = boss.throwAtk;
    return {
      phase: t.phase,
      target: t.phase === "idle" ? null : { x: +t.target.x.toFixed(2), z: +t.target.z.toFixed(2) },
      landed: t.landed,
      hit: t.hitPlayer
    };
  },
  get rareDrops() {
    return rareDropPool ? rareDropPool.positions : { embers: [], masks: [], hearts: [] };
  },
  spawnRare(kind, x, z) {
    if (!rareDropPool) return null;
    if (kind === "heart") {
      rareDropPool.spawnHeart(x, z);
      return "heart";
    }
    return rareDropPool.spawn(x, z, kind);
  },
  get gems() {
    return gemPool ? { count: gemPool.count, totalValue: gemPool.totalValue, positions: gemPool.positions } : { count: 0, totalValue: 0, positions: [] };
  },
  get chests() {
    return chests.map((c) => ({ x: c.group.position.x, z: c.group.position.z, kind: c.kind }));
  },
  get bossThrows() {
    return bossThrows;
  },
  get ended() {
    return ended;
  },
  get aura() {
    return player ? { opacity: player.auraOpacity, radius: player.auraRadius } : null;
  }
};
function resize() {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  const widen = Math.max(1, DESIGN_ASPECT / camera.aspect);
  const halfFov = bg.degToRad(FOV / 2);
  camera.fov = bg.radToDeg(2 * Math.atan(Math.tan(halfFov) * widen));
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();
var running = false;
var ended = false;
function recordScore(score) {
  try {
    const p = remix.sdk?.leaderboards?.writeRecord({ leaderboard: "foglight-score", score });
    if (p && typeof p.then === "function") {
      p.then((r) => console.log("[foglight] leaderboard write", JSON.stringify(r))).catch((e) => {
        console.warn("[foglight] leaderboard write gagal", e);
      });
    }
  } catch (e) {
    console.warn("[foglight] leaderboard write gagal", e);
  }
}
var level = 1;
var input = new Input();
var hud = new Hud();
var draft = new Draft();
var title = new Title();
var summary = new RunSummary();
var floating = new FloatingText();
var bossIntro = new BossIntro();
var titleShown = false;
var titleUp = false;
var state = createState();
var player = null;
var weapons = null;
var spawnDirector = null;
var gemPool = null;
var rareDropPool = null;
var particles = null;
var enemies = [];
var boss = null;
var chests = [];
var secret = null;
var pendingLevelUps = 0;
var bossThrows = 0;
var nightCompletePending = false;
var dawnPending = false;
var trauma = 0;
var hitStop = 0;
var camFocus = new C(0, 0, 0);
function startRun(levelIndex = level) {
  level = levelIndex;
  disposeTree(run);
  draft.close();
  summary.close();
  floating.clear();
  bossIntro.hide();
  titleUp = !titleShown;
  state = createState();
  enemies = [];
  boss = null;
  chests = [];
  secret = null;
  pendingLevelUps = 0;
  nightCompletePending = false;
  dawnPending = false;
  bossThrows = 0;
  trauma = 0;
  hitStop = 0;
  camFocus.set(0, 0, 0);
  ended = false;
  buildArena(run);
  player = new Player(run);
  player.setAuraRadius(state.lantern.radius);
  particles = new Particles(run);
  weapons = new Weapons(run);
  weapons.onPulse = () => player?.pulseAura();
  weapons.syncBlades(state);
  gemPool = new GemPool(run);
  rareDropPool = new RareDropPool(run);
  startNight(1);
  hud.reset();
  hud.update(state, null, BOSS_MAX_HP);
  if (titleUp) {
    titleShown = true;
    title.show(() => {
      titleUp = false;
      hud.showToast(secretToastText(1));
      running = true;
    });
  } else {
    running = true;
  }
  audio.startMusic();
}
function startNight(night) {
  state.night = night;
  audio.setNightIntensity(0.7 + (night - 1) * 0.1);
  state.time = 0;
  state.intermission = 0;
  state.bossSpawned = false;
  state.bossKilled = false;
  boss = null;
  for (const c of chests) run.remove(c.group);
  chests = [];
  spawnDirector = new SpawnDirector();
  spawnSecret();
  audio.playSfx("bell");
}
function secretToastText(night) {
  return night === 1 ? "A secret hides in the fog each night \u2014 find its golden glint." : "A secret stirs somewhere in the fog \u2014 find its golden glint.";
}
function spawnSecret() {
  if (secret) run.remove(secret.group);
  const pos = pickSecretPosition(player?.pos.x ?? 0, player?.pos.z ?? 0, BOUNDS);
  secret = new Secret(run, pos.x, pos.z);
  if (!titleUp) hud.showToast(secretToastText(state.night));
}
function collectSecret() {
  if (!secret || !player) return;
  const x = secret.group.position.x;
  const z = secret.group.position.z;
  const secretWorldPos = secret.group.position.clone();
  run.remove(secret.group);
  secret = null;
  state.score += 50;
  state.secretsFound += 1;
  state.secretInvuln = 10;
  player.setSecretShield(true);
  audio.playSfx("chest");
  particles?.burst(x, z, 16769658);
  floating.spawn(secretWorldPos, "\u2756 SECRET UNMASKED \u2756", "secret");
  trauma = Math.max(trauma, 0.3);
  const tiers = ["small", "small", "small", "medium", "medium"];
  for (const tier of tiers) {
    gemPool?.spawn(
      bg.clamp(x + (Math.random() - 0.5) * 4, BOUNDS.minX, BOUNDS.maxX),
      bg.clamp(z + (Math.random() - 0.5) * 4, BOUNDS.minZ, BOUNDS.maxZ),
      tier
    );
  }
}
function completeNight() {
  bossIntro.hide();
  state.score += 100;
  for (const enemy of enemies) {
    run.remove(enemy.group);
    enemy.dispose();
  }
  enemies = [];
  for (const c of chests) run.remove(c.group);
  chests = [];
  if (secret) {
    run.remove(secret.group);
    secret = null;
  }
  state.night += 1;
  state.time = 0;
  state.intermission = 5;
  state.bossSpawned = false;
  state.bossKilled = false;
  boss = null;
}
function endRun(score, victory = false, cause) {
  if (ended) return;
  ended = true;
  running = false;
  bossIntro.hide();
  state.phase = "over";
  audio.stopMusic();
  summary.open(
    state,
    () => {
      recordScore(score);
      startRun(level);
    },
    {
      victory,
      kills: state.kills,
      cause
    }
  );
}
function spawnBoss() {
  if (!player || state.bossSpawned) return;
  state.bossSpawned = true;
  const px2 = player.pos.x;
  const pz = player.pos.z;
  const candidates = [
    [BOUNDS.minX + 2, BOUNDS.minZ + 2],
    [BOUNDS.maxX - 2, BOUNDS.minZ + 2],
    [BOUNDS.minX + 2, BOUNDS.maxZ - 2],
    [BOUNDS.maxX - 2, BOUNDS.maxZ - 2]
  ];
  let best = candidates[0];
  let bestDist = -1;
  for (const c of candidates) {
    const d = (c[0] - px2) * (c[0] - px2) + (c[1] - pz) * (c[1] - pz);
    if (d > bestDist) {
      bestDist = d;
      best = c;
    }
  }
  const plan = bossForNight(state.night);
  if (plan?.kind === "doge") {
    boss = new MaskedDoge(run, best[0], best[1], plan.hp, plan.speed);
  } else if (plan?.kind === "shadow") {
    boss = new ShadowDoge(run, best[0], best[1], plan.hp, plan.speed);
  } else {
    boss = new Ferryman(run, best[0], best[1], plan?.hp ?? BOSS_MAX_HP, plan?.speed ?? 1.15);
  }
  hud.setBossName(boss.name);
  bossIntro.show(boss.kind);
  audio.playSfx("boss-spawn");
}
function openDraft() {
  if (pendingLevelUps <= 0) return;
  state.phase = "draft";
  running = false;
  audio.playSfx("bell");
  draft.open(buildDraftOptions(), (option) => {
    try {
      option.apply();
    } finally {
      pendingLevelUps -= 1;
      draft.close();
      if (pendingLevelUps > 0) {
        openDraft();
        return;
      }
      state.phase = "playing";
      running = true;
    }
  });
}
function eligibleEvolution() {
  if (state.lantern.level >= 5 && state.sunLevel >= 1 && !state.lantern.evolved) {
    return { id: "solar", title: "SOLAR FLARE", desc: "The lantern becomes a sun. Bigger, brighter, faster pulses." };
  }
  if (state.blades.owned && state.blades.level >= 5 && state.bellowsLevel >= 1 && !state.blades.evolved) {
    return { id: "tempest", title: "TEMPEST BLADES", desc: "Four storm blades, faster and twice as deadly." };
  }
  if (state.bell.owned && state.bell.level >= 5 && state.echoLevel >= 1 && !state.bell.evolved) {
    return { id: "dawn", title: "DAWN CHORUS", desc: "Three rings per peal, bright as sunrise." };
  }
  if (state.plague.owned && state.plague.level >= 5 && state.bootsLevel >= 1 && !state.plague.evolved) {
    return { id: "tide", title: "BLACK TIDE", desc: "The trail turns violet-black, wider and longer-lived." };
  }
  return null;
}
function applyEvolution(evo) {
  if (evo.id === "solar") {
    state.lantern.evolved = true;
    player?.setSolarFlare(true);
    player?.setAuraRadius(state.lantern.radius * areaMult(state) * 1.6);
  } else if (evo.id === "tempest") {
    state.blades.evolved = true;
    weapons?.syncBlades(state);
  } else if (evo.id === "dawn") {
    state.bell.evolved = true;
  } else if (evo.id === "tide") {
    state.plague.evolved = true;
  }
  state.score += 50;
  particles?.burst(player?.pos.x ?? 0, player?.pos.z ?? 0, 16769658);
  trauma = Math.max(trauma, 0.5);
}
function showEvolution(evo) {
  state.phase = "draft";
  running = false;
  audio.playSfx("evolve");
  draft.open(
    [{ id: evo.id, title: evo.title, desc: evo.desc, levelText: "EVOLVED", apply: () => {
    } }],
    () => {
      draft.close();
      if (nightCompletePending) {
        nightCompletePending = false;
        completeNight();
        state.phase = "playing";
        running = true;
      } else if (dawnPending) {
        dawnPending = false;
        showDawn();
      } else {
        state.phase = "playing";
        running = true;
      }
    }
  );
}
function showDawn() {
  state.phase = "draft";
  running = false;
  state.victory = true;
  audio.playSfx("victory");
  draft.open(
    dawnOptions(),
    (option) => {
      draft.close();
      const result = resolveDawnChoice(state, option.id === "walk-on" ? "walk-on" : "rest");
      if (result === "continue") {
        completeNight();
        state.phase = "playing";
        running = true;
      } else {
        const [hp2, maxHp] = bossHud();
        hud.update(state, hp2, maxHp);
        endRun(state.score, true, "You endured all six nights and greeted the Venetian dawn.");
      }
    },
    { title: "DAWN \u2014 NIGHT VI SURVIVED", subtitle: "The fog does not lift. Walk on, or rest." }
  );
}
function applyChestReward() {
  const evo = eligibleEvolution();
  if (evo) {
    applyEvolution(evo);
    showEvolution(evo);
    return true;
  }
  state.score += 25;
  const px2 = player?.pos.x ?? 0;
  const pz = player?.pos.z ?? 0;
  if (player) {
    floating.spawn(player.group.position, "+25 SCORE", "crit");
  }
  const drops = ["small", "small", "small", "medium", "medium", "large"];
  for (const tier of drops) {
    gemPool?.spawn(
      bg.clamp(px2 + (Math.random() - 0.5) * 5, BOUNDS.minX, BOUNDS.maxX),
      bg.clamp(pz + (Math.random() - 0.5) * 5, BOUNDS.minZ, BOUNDS.maxZ),
      tier
    );
  }
  return false;
}
var BELL_LEVELS = [
  { damage: 1, cooldown: 4, radius: 4 },
  { damage: 1, cooldown: 3.6, radius: 4.5 },
  { damage: 2, cooldown: 3.2, radius: 5 },
  { damage: 2, cooldown: 2.8, radius: 5.5 },
  { damage: 3, cooldown: 2.4, radius: 6 }
];
var PLAGUE_LEVELS = [
  { damage: 1, interval: 0.55, radius: 0.7, duration: 5 },
  { damage: 1, interval: 0.5, radius: 0.8, duration: 6 },
  { damage: 2, interval: 0.45, radius: 0.9, duration: 6 },
  { damage: 2, interval: 0.4, radius: 1, duration: 7 },
  { damage: 3, interval: 0.35, radius: 1.1, duration: 8 }
];
function buildDraftOptions() {
  const pool = [];
  const lantern = state.lantern;
  if (lantern.level < 5) {
    pool.push({
      id: "lantern",
      title: "Lantern Aura",
      desc: "+0.6 radius, +1 damage per pulse",
      levelText: `Lv ${lantern.level} \u2192 ${lantern.level + 1} (max 5)`,
      apply: () => {
        lantern.level += 1;
        lantern.radius += 0.6;
        lantern.damage += 1;
        player?.setAuraRadius(lantern.radius * areaMult(state) * (lantern.evolved ? 1.6 : 1));
      }
    });
  }
  const blades = state.blades;
  if (blades.level < 5) {
    pool.push({
      id: "blades",
      title: "Orbiting Blades",
      desc: blades.owned ? "+1 blade circling you" : "2 grey blades orbit you, damaging on contact",
      levelText: blades.owned ? `Lv ${blades.level} \u2192 ${blades.level + 1} (max 5)` : "New weapon",
      apply: () => {
        if (!blades.owned) {
          blades.owned = true;
          blades.level = 1;
        } else {
          blades.level += 1;
          blades.count += 1;
          if (blades.level >= 3) blades.damage = 2;
        }
        weapons?.syncBlades(state);
      }
    });
  }
  const bell = state.bell;
  if (bell.level < 5) {
    pool.push({
      id: "bell",
      title: "Venice Bell",
      desc: bell.owned ? "Faster ring, wider shockwave" : "A brass bell rings a shockwave every few seconds",
      levelText: bell.owned ? `Lv ${bell.level} \u2192 ${bell.level + 1} (max 5)` : "New weapon",
      apply: () => {
        if (!bell.owned) {
          bell.owned = true;
          bell.level = 1;
        } else {
          bell.level += 1;
        }
        const t = BELL_LEVELS[Math.min(bell.level, 5) - 1];
        bell.damage = t.damage;
        bell.cooldown = t.cooldown;
        bell.radius = t.radius;
        weapons?.syncBell(state);
      }
    });
  }
  const plague = state.plague;
  if (plague.level < 5) {
    pool.push({
      id: "plague",
      title: "Plague Trail",
      desc: plague.owned ? "Bigger, longer-lasting poison" : "Leave poison puddles behind you as you move",
      levelText: plague.owned ? `Lv ${plague.level} \u2192 ${plague.level + 1} (max 5)` : "New weapon",
      apply: () => {
        if (!plague.owned) {
          plague.owned = true;
          plague.level = 1;
        } else {
          plague.level += 1;
        }
        const t = PLAGUE_LEVELS[Math.min(plague.level, 5) - 1];
        plague.damage = t.damage;
        plague.interval = t.interval;
        plague.radius = t.radius;
        plague.duration = t.duration;
      }
    });
  }
  if (state.sunLevel < 5) {
    pool.push({
      id: "sun",
      title: "Sun",
      desc: "+8% area, +1 damage on all weapons",
      levelText: state.sunLevel === 0 ? "New buff" : `Lv ${state.sunLevel} \u2192 ${state.sunLevel + 1} (max 5)`,
      apply: () => {
        state.sunLevel += 1;
        player?.setSunLevel(state.sunLevel);
        player?.setAuraRadius(state.lantern.radius * areaMult(state) * (state.lantern.evolved ? 1.6 : 1));
      }
    });
  }
  if (state.bellowsLevel < 5) {
    pool.push({
      id: "bellows",
      title: "Bellows",
      desc: "Attack speed +8% \u2014 all weapons recharge faster",
      levelText: state.bellowsLevel === 0 ? "New buff" : `Lv ${state.bellowsLevel} \u2192 ${state.bellowsLevel + 1} (max 5)`,
      apply: () => {
        state.bellowsLevel += 1;
        player?.setBellowsLevel(state.bellowsLevel);
      }
    });
  }
  if (state.echoLevel < 5) {
    pool.push({
      id: "echo",
      title: "Echo",
      desc: "+1 orbiting blade, +1 bell ring",
      levelText: state.echoLevel === 0 ? "New buff" : `Lv ${state.echoLevel} \u2192 ${state.echoLevel + 1} (max 5)`,
      apply: () => {
        state.echoLevel += 1;
        weapons?.syncBlades(state);
      }
    });
  }
  if (state.bootsLevel < 5) {
    pool.push({
      id: "boots",
      title: "Swift Boots",
      desc: "+12% movement speed",
      levelText: state.bootsLevel === 0 ? "New buff" : `Lv ${state.bootsLevel} \u2192 ${state.bootsLevel + 1} (max 5)`,
      apply: () => {
        state.bootsLevel += 1;
        state.speedMult += 0.12;
        player?.setBootsLevel(state.bootsLevel);
      }
    });
  }
  if (state.ironHeartLevel < 2) {
    pool.push({
      id: "iron-heart",
      title: "Iron Heart",
      desc: "+1 Max Health, +1 HP now",
      levelText: `Taken ${state.ironHeartLevel}/2`,
      apply: () => {
        state.ironHeartLevel += 1;
        state.maxHp += 1;
        if (player) {
          player.maxHp += 1;
          player.hp = Math.min(player.maxHp, player.hp + 1);
          floating.spawn(player.group.position, "+1 MAX \u2665", "heal");
        }
      }
    });
  } else if (state.hp < state.maxHp) {
    pool.push({
      id: "full-heal",
      title: "Full Heal",
      desc: "Restore HP to full. Does not raise Max Health.",
      levelText: "Max Health reached",
      apply: () => {
        if (player) {
          const healed = player.maxHp - player.hp;
          player.hp = player.maxHp;
          if (healed > 0) floating.spawn(player.group.position, `+${healed} \u2665`, "heal");
        }
      }
    });
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  const options = pool.slice(0, 3);
  while (options.length < 3) {
    options.push({
      id: "shard",
      title: "Mask Shard Cache",
      desc: "+25 score, no build change",
      levelText: "Filler",
      apply: () => {
        state.score += 25;
      }
    });
  }
  return options;
}
function removeEnemy(enemy) {
  run.remove(enemy.group);
  enemy.dispose();
  const idx = enemies.indexOf(enemy);
  if (idx >= 0) enemies.splice(idx, 1);
}
function handleKill(target, x, z) {
  if (target instanceof Shambler || target instanceof Stalker || target instanceof Brute) {
    if (target instanceof Brute && target.elite) {
      state.score += 50;
      state.kills += 1;
      audio.playSfx("kill-hiss", { minIntervalMs: 80 });
      particles?.burst(x, z, 16766826);
      floating.spawn(target.group.position, "+50", "crit");
      hitStop = 0.08;
      trauma = Math.max(trauma, 0.4);
      if (Math.random() < 0.08) rareDropPool?.spawn(x, z);
      if (Math.random() < 0.1) rareDropPool?.spawnHeart(x, z);
      const ex2 = bg.clamp(x, BOUNDS.minX + 2, BOUNDS.maxX - 2);
      const ez = bg.clamp(z, BOUNDS.minZ + 2, BOUNDS.maxZ - 2);
      chests.push(new Chest(run, ex2, ez, "elite"));
      removeEnemy(target);
      return;
    }
    state.score += 10;
    state.kills += 1;
    audio.playSfx("kill-hiss", { minIntervalMs: 80 });
    if (Math.random() < 0.015) rareDropPool?.spawn(x, z);
    if (Math.random() < 0.02) rareDropPool?.spawnHeart(x, z);
    particles?.burst(x, z);
    hitStop = 0.05;
    trauma = Math.max(trauma, 0.22);
    gemPool?.spawn(x, z, "small");
    if (Math.random() < 0.2) gemPool?.spawn(x + 0.6, z + 0.4, "medium");
    removeEnemy(target);
  } else {
    state.score += 100;
    state.bossKilled = true;
    audio.playSfx("kill-hiss", { minIntervalMs: 80 });
    particles?.burst(x, z, 16734778);
    if (boss) floating.spawn(boss.group.position, "+100", "crit");
    hitStop = 0.12;
    trauma = Math.max(trauma, 0.7);
    const bx2 = bg.clamp(x, BOUNDS.minX + 2, BOUNDS.maxX - 2);
    const bz = bg.clamp(z, BOUNDS.minZ + 2, BOUNDS.maxZ - 2);
    chests.push(new Chest(run, bx2, bz, "boss"));
    if (boss) hud.showToast(`${boss.name} has fallen \u2014 claim the Royal Dossier to end the night.`);
    rareDropPool?.spawn(bx2, bz);
    rareDropPool?.spawnHeart(bx2, bz);
    const drops = [
      "small",
      "small",
      "small",
      "small",
      "medium",
      "medium",
      "medium",
      "large"
    ];
    for (const tier of drops) {
      gemPool?.spawn(
        bg.clamp(bx2 + (Math.random() - 0.5) * 4, BOUNDS.minX, BOUNDS.maxX),
        bg.clamp(bz + (Math.random() - 0.5) * 4, BOUNDS.minZ, BOUNDS.maxZ),
        tier
      );
    }
    if (boss) run.remove(boss.group);
    boss = null;
  }
}
function bossHud() {
  if (boss && !boss.dead) return [boss.hp, boss.maxHp];
  if (state.bossSpawned && !state.bossKilled) return [0, BOSS_MAX_HP];
  return [null, BOSS_MAX_HP];
}
function update(dt) {
  if (!player || !weapons || !spawnDirector || !gemPool) return;
  state.time += dt;
  state.runTime += dt;
  const playerPos = player.pos;
  if (state.intermission > 0) {
    state.intermission -= dt;
    if (state.intermission <= 0) {
      state.intermission = 0;
      startNight(state.night);
    }
  } else if (state.time >= state.nightLength && !state.bossSpawned) {
    if (state.night % 2 === 0) {
      spawnBoss();
    } else {
      completeNight();
    }
  }
  player.update(dt, input, BOUNDS, state.speedMult);
  {
    const wdx = player.pos.x - WELL_COLLIDER.x;
    const wdz = player.pos.z - WELL_COLLIDER.z;
    const wDist = Math.hypot(wdx, wdz);
    const wMin = WELL_COLLIDER.r + 0.45;
    if (wDist < wMin) {
      const nx2 = wDist > 1e-3 ? wdx / wDist : 1;
      const nz = wDist > 1e-3 ? wdz / wDist : 0;
      player.pos.x = WELL_COLLIDER.x + nx2 * wMin;
      player.pos.z = WELL_COLLIDER.z + nz * wMin;
    }
  }
  for (const lamp of LAMP_COLLIDERS) {
    const ldx = player.pos.x - lamp.x;
    const ldz = player.pos.z - lamp.z;
    const lDist = Math.hypot(ldx, ldz);
    const lMin = lamp.r + 0.45;
    if (lDist < lMin) {
      const nx2 = lDist > 1e-3 ? ldx / lDist : 1;
      const nz = lDist > 1e-3 ? ldz / lDist : 0;
      player.pos.x = lamp.x + nx2 * lMin;
      player.pos.z = lamp.z + nz * lMin;
    }
  }
  if (state.secretInvuln > 0) {
    state.secretInvuln = Math.max(0, state.secretInvuln - dt);
    if (state.secretInvuln <= 0) player.setSecretShield(false);
  }
  if (state.emberTimer > 0) {
    state.emberTimer = Math.max(0, state.emberTimer - dt);
  }
  secret?.update(dt, playerPos, LIGHT_RADIUS);
  if (secret && secret.checkCollect(playerPos)) collectSecret();
  particles?.update(dt);
  if (!state.bossSpawned && state.intermission <= 0) {
    spawnDirector.update(dt, state.time, state.nightLength, state.night, enemies.length, BOUNDS, (x, z, kind, hp2, speed) => {
      if (kind === "shambler") enemies.push(new Shambler(run, x, z, hp2, speed));
      else if (kind === "stalker") enemies.push(new Stalker(run, x, z, hp2, speed));
      else if (kind === "brute") enemies.push(new Brute(run, x, z, hp2, speed));
      else enemies.push(new Brute(run, x, z, hp2, speed, true));
    });
  }
  for (const enemy of [...enemies]) {
    if (enemy.dead) continue;
    enemy.update(dt, playerPos);
    const dx2 = enemy.group.position.x - playerPos.x;
    const dz = enemy.group.position.z - playerPos.z;
    enemy.applyFog(Math.sqrt(dx2 * dx2 + dz * dz), LIGHT_RADIUS);
    if (dx2 * dx2 + dz * dz < 1 * 1) {
      if (state.secretInvuln <= 0 && player.takeHit(enemy.group.position)) {
        hud.flashDamage();
        audio.playSfx("hit");
        trauma = Math.max(trauma, 0.55);
      }
      const push = enemy.group.position.clone().sub(playerPos);
      push.y = 0;
      if (push.lengthSq() > 1e-3) {
        push.normalize();
        enemy.group.position.addScaledVector(push, 0.6);
      }
    }
  }
  if (boss && !boss.dead) {
    boss.update(dt, playerPos);
    const dx2 = boss.group.position.x - playerPos.x;
    const dz = boss.group.position.z - playerPos.z;
    if (dx2 * dx2 + dz * dz < 1.7 * 1.7) {
      if (state.secretInvuln <= 0 && player.takeHit(boss.group.position)) {
        hud.flashDamage();
        audio.playSfx("hit");
        trauma = Math.max(trauma, 0.55);
      }
    }
    if (boss.throwAtk.landed) {
      audio.playSfx("sweep", { minIntervalMs: 200 });
      bossThrows += 1;
    }
    if (boss.throwAtk.landed && boss.throwAtk.hitPlayer) {
      if (state.secretInvuln <= 0 && player.takeHit(boss.group.position)) {
        hud.flashDamage();
        audio.playSfx("hit");
        trauma = Math.max(trauma, 0.7);
      }
    }
  }
  const prevHp = /* @__PURE__ */ new Map();
  for (const e of enemies) {
    if (!e.dead) prevHp.set(e, e.hp);
  }
  if (boss && !boss.dead) prevHp.set(boss, boss.hp);
  const killed = weapons.update(dt, state.runTime, state, playerPos, enemies, boss);
  const hasEvolved = state.lantern.evolved || state.blades.evolved || state.bell.evolved || state.plague.evolved;
  for (const [target, beforeHp] of prevHp) {
    const afterHp = target.dead ? 0 : target.hp;
    const dealt = beforeHp - afterHp;
    if (dealt > 0) {
      const isCrit = state.emberTimer > 0 || hasEvolved || dealt >= 3;
      floating.spawn(
        target.group.position,
        `${Math.round(dealt)}`,
        isCrit ? "crit" : "damage"
      );
    }
  }
  for (const target of killed) {
    handleKill(target, target.group.position.x, target.group.position.z);
  }
  player.setAuraRadius(state.lantern.radius * areaMult(state) * (state.lantern.evolved ? 1.6 : 1));
  const gained = gemPool.update(dt, playerPos);
  if (gained > 0) {
    audio.playSfx("gem", { rate: 0.95 + Math.random() * 0.13, minIntervalMs: 60 });
    state.xp += gained;
    while (state.xp >= state.xpNeeded) {
      state.xp -= state.xpNeeded;
      state.level += 1;
      state.xpNeeded = xpNeededFor(state.level);
      state.score += 25;
      pendingLevelUps += 1;
    }
  }
  const drops = rareDropPool ? rareDropPool.update(dt, playerPos, player.hp, player.maxHp) : { attack: 0, vacuum: 0, heal: 0 };
  if (drops.attack > 0) {
    state.emberTimer = 15;
    audio.playSfx("chest");
    particles?.burst(playerPos.x, playerPos.z, 16747050);
    floating.spawn(player.group.position, "EMBER +50%", "crit");
    trauma = Math.max(trauma, 0.3);
    hud.showToast("Dawn Ember! +50% damage for 15s.");
  }
  if (drops.vacuum > 0) {
    const vacuumed = gemPool.vacuum();
    audio.playSfx("chest");
    particles?.burst(playerPos.x, playerPos.z, 2806980);
    floating.spawn(player.group.position, `VACUUM (${vacuumed})`, "secret");
    trauma = Math.max(trauma, 0.3);
    hud.showToast(`Vacuum Mask! ${vacuumed} shards fly to you.`);
  }
  if (drops.heal > 0) {
    player.hp = Math.min(player.maxHp, player.hp + drops.heal);
    audio.playSfx("chest");
    particles?.burst(playerPos.x, playerPos.z, 4644990);
    floating.spawn(player.group.position, `+${drops.heal} \u2665`, "heal");
    trauma = Math.max(trauma, 0.3);
    hud.showToast("Lagoon Heart! +1 HP.");
  }
  for (let i = chests.length - 1; i >= 0; i--) {
    const c = chests[i];
    if (!c.checkCollect(playerPos)) continue;
    run.remove(c.group);
    chests.splice(i, 1);
    audio.playSfx("chest");
    if (c.kind === "boss") {
      state.score += 50;
      if (state.night === 6 && !state.endless) {
        const evolved = applyChestReward();
        if (evolved) {
          dawnPending = true;
        } else {
          showDawn();
        }
      } else {
        nightCompletePending = true;
        const evolved = applyChestReward();
        if (!evolved) {
          nightCompletePending = false;
          completeNight();
        }
      }
    } else {
      state.score += 25;
      applyChestReward();
    }
  }
  if (player.hp <= 0) {
    audio.playSfx("defeat");
    state.hp = player.hp;
    const [hp2, maxHp] = bossHud();
    hud.update(state, hp2, maxHp);
    endRun(state.score, false);
    return;
  }
  audio.updateWhisper(dt, enemies.length > 0);
  if (pendingLevelUps > 0 && state.phase === "playing") openDraft();
  trauma = Math.max(0, trauma - dt * 1.4);
  const leadX = bg.clamp(player.vel.x * 0.35, -1.2, 1.2);
  const leadZ = bg.clamp(player.vel.z * 0.35, -1.2, 1.2);
  const k = 1 - Math.exp(-8 * dt);
  camFocus.x += (playerPos.x + leadX - camFocus.x) * k;
  camFocus.z += (playerPos.z + leadZ - camFocus.z) * k;
  const shakeMag = trauma * trauma * 0.5;
  const sx2 = shakeMag > 0 ? (Math.random() - 0.5) * shakeMag : 0;
  const sz = shakeMag > 0 ? (Math.random() - 0.5) * shakeMag : 0;
  camera.position.set(camFocus.x + sx2, 10, camFocus.z + 14 + sz);
  camera.lookAt(camFocus.x + sx2, 1.5, camFocus.z - 1 + sz);
  state.hp = player.hp;
  const [bossHp2, bossMaxHp] = bossHud();
  hud.update(state, bossHp2, bossMaxHp);
}
var timer = new Sl();
timer.connect(document);
renderer.setAnimationLoop(() => {
  timer.update();
  const rawDt = Math.min(timer.getDelta(), 0.1);
  let dt = rawDt;
  if (hitStop > 0) {
    hitStop -= dt;
    dt = 0;
  }
  if (running) update(dt);
  floating.update(rawDt, camera);
  setCanalTime(timer.getElapsed());
  renderer.render(scene, camera);
});
var info2 = await host;
remix.onPlayAgain((data) => {
  startRun(data?.levelIndex ?? level);
});
startRun(info2.levelBased?.progress.currentLevelIndex ?? 1);
remix.keepPlace({
  save: () => ({ level }),
  restore: (saved) => startRun(saved.level)
});
function disposeTree(root) {
  root.traverse((object) => {
    if (!(object instanceof Se)) return;
    if (!object.geometry.userData.shared) object.geometry.dispose();
    for (const material of [object.material].flat()) {
      if (!material.userData.shared) material.dispose();
    }
  });
  root.clear();
}
