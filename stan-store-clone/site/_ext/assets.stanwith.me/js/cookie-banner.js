"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// Cookie Banner and Modal Implementation
var CookieBanner = /*#__PURE__*/function () {
  function CookieBanner() {
    var _window$stanCookieBan, _window$stanCookieBan2, _window$stanCookieBan3, _window$stanCookieBan4, _window$stanCookieBan5, _window$stanCookieBan6, _window$stanCookieBan7, _window$stanCookieBan8, _window$stanCookieBan9, _window$stanCookieBan0, _window$stanCookieBan1;
    _classCallCheck(this, CookieBanner);
    _defineProperty(this, "UNKNOWN", 'unknown');
    _defineProperty(this, "EU_GDPR_COUNTRY_CODES", ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO']);
    _defineProperty(this, "UK_GDPR_COUNTRY_CODES", ['GB']);
    this.config = {
      colors: {
        'button-border': ((_window$stanCookieBan = window.stanCookieBannerConfig) === null || _window$stanCookieBan === void 0 ? void 0 : _window$stanCookieBan.colors['button-border']) || '#000000',
        'banner-background': ((_window$stanCookieBan2 = window.stanCookieBannerConfig) === null || _window$stanCookieBan2 === void 0 ? void 0 : _window$stanCookieBan2.colors['banner-background']) || '#ffffff',
        'button-background': ((_window$stanCookieBan3 = window.stanCookieBannerConfig) === null || _window$stanCookieBan3 === void 0 ? void 0 : _window$stanCookieBan3.colors['button-background']) || '#f9f9f9',
        'text-primary': ((_window$stanCookieBan4 = window.stanCookieBannerConfig) === null || _window$stanCookieBan4 === void 0 ? void 0 : _window$stanCookieBan4.colors['text-primary']) || '#131f60',
        'button-text': ((_window$stanCookieBan5 = window.stanCookieBannerConfig) === null || _window$stanCookieBan5 === void 0 ? void 0 : _window$stanCookieBan5.colors['button-text']) || '#f9f9f9',
        'modal-background': ((_window$stanCookieBan6 = window.stanCookieBannerConfig) === null || _window$stanCookieBan6 === void 0 ? void 0 : _window$stanCookieBan6.colors['modal-background']) || '#ffffff',
        'modal-overlay': ((_window$stanCookieBan7 = window.stanCookieBannerConfig) === null || _window$stanCookieBan7 === void 0 ? void 0 : _window$stanCookieBan7.colors['modal-overlay']) || 'rgba(0, 0, 0, 0.67)',
        'border-color': ((_window$stanCookieBan8 = window.stanCookieBannerConfig) === null || _window$stanCookieBan8 === void 0 ? void 0 : _window$stanCookieBan8.colors['border-color']) || '#3f3f3f',
        'toggle-background': ((_window$stanCookieBan9 = window.stanCookieBannerConfig) === null || _window$stanCookieBan9 === void 0 ? void 0 : _window$stanCookieBan9.colors['toggle-background']) || '#b5c2d5',
        'toggle-active': ((_window$stanCookieBan0 = window.stanCookieBannerConfig) === null || _window$stanCookieBan0 === void 0 ? void 0 : _window$stanCookieBan0.colors['toggle-active']) || '#6355ff',
        'toggle-disabled': ((_window$stanCookieBan1 = window.stanCookieBannerConfig) === null || _window$stanCookieBan1 === void 0 ? void 0 : _window$stanCookieBan1.colors['toggle-disabled']) || '#b5bcff'
      },
      'cookie-policy-url': 'https://assets.stanwith.me/legal/privacy-policy.pdf',
      'cookie-terms-url': 'https://assets.stanwith.me/legal/terms-of-service.pdf'
    };
    this.cookieNames = {
      FUNCTIONAL: 'functional_cookies',
      PERFORMANCE: 'performance_cookies',
      TARGET: 'targeting_cookies'
    };
    this.sections = Object.assign({}, _defineProperty(_defineProperty(_defineProperty(_defineProperty({}, this.cookieNames.FUNCTIONAL, {
      title: 'Functionality Cookies',
      description: 'These help with enhanced functionality and personalization.'
    }), this.cookieNames.PERFORMANCE, {
      title: 'Performance Cookies',
      description: 'These help us understand usage and improve the site.'
    }), this.cookieNames.TARGET, {
      title: 'Targeting Cookies',
      description: 'These show you relevant Stan ads around the web.'
    }), "essential", {
      title: 'Essential Cookies',
      description: 'Always on and required for basic functionality.',
      toggle: false
    }));
    this.init();
  }
  return _createClass(CookieBanner, [{
    key: "init",
    value: function () {
      var _init = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var checkCountries;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              // Prep Data
              this.instanceUUID = this.uuidGenerator();
              this.getShowModalFromQueryParam();
              _context.n = 1;
              return this.getGeoInfo();
            case 1:
              // Create components
              this.createStyles();
              this.createBanner();
              this.createModal();

              // IMPORTANT: Must be falsy to avoid any fall positives only move ahead when this is true!
              checkCountries = [this.UNKNOWN].concat(_toConsumableArray(this.EU_GDPR_COUNTRY_CODES), _toConsumableArray(this.UK_GDPR_COUNTRY_CODES));
              if (this.queryShowCookiesModal) {
                this.nonTrackingAnalytics("cookie-modal-shown-query");
                this.showModal();
                window.noCookieConfirmationNeeded = false;
              } else if (checkCountries.includes(this.country)) {
                this.showBannerIfNeeded();
                window.noCookieConfirmationNeeded = false;
              } else {
                window.noCookieConfirmationNeeded = true;
              }
              window.cookieBannerInitialized = true;
              this.nonTrackingAnalytics("cookie-banner-initalized");
            case 2:
              return _context.a(2);
          }
        }, _callee, this);
      }));
      function init() {
        return _init.apply(this, arguments);
      }
      return init;
    }()
  }, {
    key: "getGeoInfo",
    value: function () {
      var _getGeoInfo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var res, _t;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              _context2.p = 0;
              _context2.n = 1;
              return fetch("https://geo.assets.stanwith.me/js/cookie-banner.js?1", {
                method: "GET"
              });
            case 1:
              res = _context2.v;
              // We set the clienip while we are here
              window.clientIp = res.headers.get("X-Forwarded-For") || this.UNKNOWN;
              this.country = res.headers.get("X-Viewer-Country") || this.UNKNOWN;
              _context2.n = 3;
              break;
            case 2:
              _context2.p = 2;
              _t = _context2.v;
              console.error("Error fetching viewer country:", _t);
              window.clientIp = this.UNKNOWN;
              this.country = this.UNKNOWN;
            case 3:
              return _context2.a(2);
          }
        }, _callee2, this, [[0, 2]]);
      }));
      function getGeoInfo() {
        return _getGeoInfo.apply(this, arguments);
      }
      return getGeoInfo;
    }()
  }, {
    key: "nonTrackingAnalytics",
    value: function () {
      var _nonTrackingAnalytics = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(eventName, value) {
        var payload, _this$getCookie, _this$getCookie2, _window, url;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              payload = {};
              payload.n = eventName;
              payload.u = window.location.href;
              payload.r = window.document.referrer || null;
              // We need to stay anonymous, until performance cookies are accepted
              if (this.getCookie(this.cookieNames.PERFORMANCE) === "true") {
                payload.m = {
                  cookieUUID: (_this$getCookie = this.getCookie("cookie_uuid")) !== null && _this$getCookie !== void 0 ? _this$getCookie : this.instanceUUID,
                  sessionUUID: (_this$getCookie2 = this.getCookie("session_uuid")) !== null && _this$getCookie2 !== void 0 ? _this$getCookie2 : this.instanceUUID,
                  ip: (_window = window) === null || _window === void 0 ? void 0 : _window.clientIp
                };
              } else {
                payload.m = {
                  cookieUUID: this.instanceUUID,
                  sessionUUID: this.instanceUUID
                };
              }
              if (value) {
                payload.p = {
                  value: value
                };
              }
              url = window.stanAnalyticsApiUrl;
              _context3.n = 1;
              return fetch(url, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify(payload),
                keepalive: true
              });
            case 1:
              return _context3.a(2);
          }
        }, _callee3, this);
      }));
      function nonTrackingAnalytics(_x, _x2) {
        return _nonTrackingAnalytics.apply(this, arguments);
      }
      return nonTrackingAnalytics;
    }()
  }, {
    key: "uuidGenerator",
    value: function uuidGenerator() {
      var lut = [];
      for (var i = 0; i < 256; i++) {
        lut[i] = (i < 16 ? '0' : '') + i.toString(16);
      }
      var d0 = Math.random() * 0xffffffff | 0;
      var d1 = Math.random() * 0xffffffff | 0;
      var d2 = Math.random() * 0xffffffff | 0;
      var d3 = Math.random() * 0xffffffff | 0;
      return lut[d0 & 0xff] + lut[d0 >> 8 & 0xff] + lut[d0 >> 16 & 0xff] + lut[d0 >> 24 & 0xff] + '-' + lut[d1 & 0xff] + lut[d1 >> 8 & 0xff] + '-' + lut[d1 >> 16 & 0x0f | 0x40] + lut[d1 >> 24 & 0xff] + '-' + lut[d2 & 0x3f | 0x80] + lut[d2 >> 8 & 0xff] + '-' + lut[d2 >> 16 & 0xff] + lut[d2 >> 24 & 0xff] + lut[d3 & 0xff] + lut[d3 >> 8 & 0xff] + lut[d3 >> 16 & 0xff] + lut[d3 >> 24 & 0xff];
    }
  }, {
    key: "createStyles",
    value: function createStyles() {
      var style = document.createElement('style');
      style.textContent = "\n          .cookie-banner {\n              transition: all 0.3s ease-in-out;\n              left: 0;\n              bottom: 0;\n              right:0;\n              position: fixed;\n              z-index: 50;\n              background-color: ".concat(this.config.colors['banner-background'], ";\n              padding: 1rem;\n              display: flex;\n              flex-direction: column;\n              gap: 1rem;\n              min-height: 5rem;\n          }\n\n          @media (min-width: 768px) {\n              .cookie-banner {\n                  flex-direction: row;\n                  align-items: center;\n                  justify-content: flex-end;\n              }\n          }\n\n          .cookie-banner-text {\n              width: 100%;\n              color: ").concat(this.config.colors['text-primary'], ";\n          }\n\n          @media (min-width: 768px) {\n              .cookie-banner-text {\n                  width: 50%;\n              }\n          }\n\n          .cookie-banner-buttons {\n              display: flex;\n              flex-direction: row;\n              align-items: flex-start;\n              justify-content: flex-end;\n              gap: 0.5rem;\n          }\n\n          @media (min-width: 768px) {\n              .cookie-banner-buttons {\n                  align-items: center;\n              }\n          }\n\n          .cookie-button {\n              border: 1px solid ").concat(this.config.colors['button-border'], ";\n              padding: 0.5rem 1rem;\n              border-radius: 9999px;\n              cursor: pointer;\n          }\n\n          .cookie-button-primary {\n              background-color: ").concat(this.config.colors['button-border'], ";\n              color: ").concat(this.config.colors['button-text'], ";\n          }\n\n          .cookie-button-secondary {\n              background-color: ").concat(this.config.colors['button-background'], ";\n              color: ").concat(this.config.colors['text-primary'], ";\n          }\n\n          .cookie-modal {\n              display: none;\n              position: fixed;\n              top: 0;\n              left: 0;\n              width: 100%;\n              height: 100%;\n              background-color: ").concat(this.config.colors['modal-overlay'], ";\n              z-index: 100;\n          }\n\n          .cookie-modal-content {\n              position: absolute;\n              top: 50%;\n              left: 50%;\n              transform: translate(-50%, -50%);\n              background-color: ").concat(this.config.colors['modal-background'], ";\n              padding: 2rem;\n              border-radius: 0.5rem;\n              max-width: 600px;\n              width: 90%;\n              color: ").concat(this.config.colors['text-primary'], ";\n          }\n\n          .cookie-modal-content h2 {\n              font-size: 24px;\n              margin-bottom: 1rem;\n          }\n\n          .cookie-section h3 {\n              font-size: 18px;\n              margin-bottom: 0.5rem;\n          }\n\n          .cookie-section {\n              border-bottom: 1px solid ").concat(this.config.colors['border-color'], ";\n              margin-top: 1.25rem;\n              padding-bottom: 0.5rem;\n          }\n\n          .cookie-toggle {\n              display: flex;\n              align-items: center;\n              gap: 1rem;\n              justify-content: space-between;\n          }\n\n          .toggle-switch {\n              position: relative;\n              display: inline-block;\n              width: 30px;\n              height: 17px;\n              margin: 0;\n          }\n\n          .toggle-switch input {\n              opacity: 0;\n              width: 0;\n              height: 0;\n          }\n\n          .toggle-switch input:focus {\n              outline: none;\n              box-shadow: none;\n          }\n\n          .toggle-slider {\n              position: absolute;\n              cursor: pointer;\n              top: 0;\n              left: 0;\n              right: 0;\n              bottom: 0;\n              background-color: ").concat(this.config.colors['toggle-background'], ";\n              transition: 0.4s;\n              border-radius: 40px;\n          }\n\n          .toggle-slider:before {\n              position: absolute;\n              content: \"\";\n              height: 13px;\n              width: 13px;\n              left: 2px;\n              top: 2px;\n              background-color: white;\n              transition: 0.4s;\n              border-radius: 50%;\n          }\n\n          input:checked + .toggle-slider {\n              background-color: ").concat(this.config.colors['toggle-active'], ";\n          }\n\n          input:checked + .toggle-slider:before {\n              transform: translateX(13px);\n          }\n\n          .cookie-modal-content a,\n          .cookie-banner a {\n              color: ").concat(this.config.colors['text-primary'], ";\n              text-decoration: underline;\n          }\n\n          .cookie-modal-actions {\n              display: flex;\n              flex-direction: row;\n              align-items: flex-start;\n              justify-content: flex-end;\n              gap: 0.5rem;\n              margin-top: 1rem;\n          }\n\n          @media (min-width: 768px) {\n              .cookie-modal-actions {\n                  align-items: center;\n              }\n          }\n\n          .cookie-button {\n              border: 1px solid ").concat(this.config.colors['button-border'], ";\n              padding: 0.5rem 1rem;\n              border-radius: 9999px;\n              cursor: pointer;\n              font-size: 0.875rem;\n              line-height: 1.25rem;\n          }\n\n          .cookie-button-primary {\n              background-color: ").concat(this.config.colors['button-border'], ";\n              color: ").concat(this.config.colors['button-text'], ";\n          }\n\n          .cookie-button-secondary {\n              background-color: ").concat(this.config.colors['button-background'], ";\n              color: ").concat(this.config.colors['text-primary'], ";\n          }\n      ");
      document.head.appendChild(style);
    }
  }, {
    key: "createBanner",
    value: function createBanner() {
      var _this = this;
      var banner = document.createElement('div');
      banner.style.display = 'none';
      banner.className = 'cookie-banner';
      banner.innerHTML = "\n          <div class=\"cookie-banner-text\">\n              Cookies help us improve performance and make your experience more personal. Use of this site means you agree to our\n              <a target=\"_blank\" href=\"".concat(this.config['cookie-terms-url'] || '#', "\">Terms</a> and <a target=\"_blank\" href=\"").concat(this.config['cookie-policy-url'] || '#', "\">Privacy Policy</a>.\n          </div>\n          <div class=\"cookie-banner-buttons\">\n              <div class=\"cookie-button cookie-button-secondary\" id=\"manage-cookies\">Manage</div>\n              <div class=\"cookie-button cookie-button-secondary\" id=\"reject-cookies\">Reject</div>\n              <div class=\"cookie-button cookie-button-primary\" id=\"accept-cookies\">Accept</div>\n          </div>\n      ");
      document.body.appendChild(banner);

      // Add event listeners
      document.getElementById('manage-cookies').addEventListener('click', function () {
        return _this.showModal();
      });
      document.getElementById('reject-cookies').addEventListener('click', function () {
        return _this.handleReject();
      });
      document.getElementById('accept-cookies').addEventListener('click', function () {
        return _this.handleAccept();
      });
    }
  }, {
    key: "createModal",
    value: function createModal() {
      var _this2 = this;
      var modal = document.createElement('div');
      modal.className = 'cookie-modal';
      var policyLink = this.config['cookie-policy-url'] ? "<a target=\"_blank\" href=\"".concat(this.config['cookie-policy-url'], "\">Read our full Cookie Policy.</a>") : '';
      modal.innerHTML = "\n          <div class=\"cookie-modal-content\">\n              <h2>Manage Cookies</h2>\n              <div class=\"para-3 py-2\">\n                  Cookies and similar technologies collect info about your usage.\n                  ".concat(policyLink, "\n              </div>\n              ").concat(Object.entries(this.sections).map(function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          key = _ref2[0],
          section = _ref2[1];
        return "\n                  <div class=\"cookie-section\" data-cookie-type=\"".concat(key, "\">\n                      <h3>").concat(section.title, "</h3>\n                      ").concat(section.toggle !== false ? "\n                          <div class=\"cookie-toggle\">\n                              <div class=\"para-3 py-2 w-[90%]\">".concat(section.description, "</div>\n                              <label class=\"toggle-switch\">\n                                  <input type=\"checkbox\" ").concat(_this2.getCookie(key) === 'true' ? 'checked' : '', ">\n                                  <span class=\"toggle-slider\"></span>\n                              </label>\n                          </div>\n                      ") : "\n                          <div class=\"para-3 py-2\">".concat(section.description, "</div>\n                      "), "\n                  </div>\n              ");
      }).join(''), "\n              <div class=\"cookie-modal-actions\">\n                  <div class=\"cookie-button cookie-button-secondary\" id=\"reject-all-cookies\">Reject All</div>\n                  <div class=\"cookie-button cookie-button-primary\" id=\"accept-selected-cookies\">Accept Selected</div>\n              </div>\n          </div>\n      ");
      document.body.appendChild(modal);

      // Add event listeners
      document.getElementById("reject-all-cookies").addEventListener("click", function () {
        return _this2.handleReject();
      });
      document.getElementById("accept-selected-cookies").addEventListener("click", function () {
        return _this2.handleAcceptSelected();
      });
    }
  }, {
    key: "getShowModalFromQueryParam",
    value: function getShowModalFromQueryParam() {
      var params = new URLSearchParams(window.location.search);
      this.queryShowCookiesModal = params.get("cookies");
      var url = new URL(window.location.href);
      url.searchParams["delete"]("cookies");
      window.history.replaceState({}, "", url);
    }
  }, {
    key: "showBannerIfNeeded",
    value: function showBannerIfNeeded() {
      var banner = document.querySelector(".cookie-banner");
      if (!this.getCookie("accepted_cookies")) {
        banner.style.display = "flex";
        this.nonTrackingAnalytics("cookie-banner-shown");
      } else {
        banner.style.display = "none";
        this.nonTrackingAnalytics("cookie-banner-not-shown");
      }
    }
  }, {
    key: "showModal",
    value: function showModal() {
      var modal = document.querySelector(".cookie-modal");
      modal.style.display = "block";
      document.querySelector(".cookie-banner").style.display = "none";
      document.dispatchEvent(new CustomEvent("cookie-modal-shown"));
      this.nonTrackingAnalytics("cookie-modal-shown");
    }
  }, {
    key: "hideModal",
    value: function hideModal() {
      var modal = document.querySelector(".cookie-modal");
      modal.style.display = "none";
      document.dispatchEvent(new CustomEvent("cookie-modal-hidden"));
      this.nonTrackingAnalytics("cookie-modal-hidden");
    }
  }, {
    key: "getCookie",
    value: function getCookie(name) {
      var cookies = document.cookie.split(';');
      var _iterator = _createForOfIteratorHelper(cookies),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var cookie = _step.value;
          var _cookie$trim$split = cookie.trim().split('='),
            _cookie$trim$split2 = _slicedToArray(_cookie$trim$split, 2),
            cookieName = _cookie$trim$split2[0],
            cookieValue = _cookie$trim$split2[1];
          if (cookieName === name) {
            return cookieValue;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return null;
    }
  }, {
    key: "setCookie",
    value: function setCookie(name, value) {
      var days = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 365;
      var date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      document.cookie = "".concat(name, "=").concat(value, ";expires=").concat(date.toUTCString(), ";path=/; SameSite=Lax");
      document.cookie = "".concat(name, "=").concat(value, ";expires=").concat(date.toUTCString(), ";path=/;domain=stan.store; SameSite=Lax");
      document.cookie = "".concat(name, "=").concat(value, ";expires=").concat(date.toUTCString(), ";path=/;domain=stanwith.me; SameSite=Lax");
      this.nonTrackingAnalytics("cookie-banner-cookies-set-".concat(name), value);
    }
  }, {
    key: "handleAccept",
    value: function () {
      var _handleAccept = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        var _this3 = this;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              Object.keys(this.cookieNames).forEach(function (key) {
                _this3.setCookie(_this3.cookieNames[key], 'true');
              });
              this.setCookie('accepted_cookies', 'accept_all');
              document.querySelector('.cookie-banner').style.display = 'none';
              this.setCookie('cookie_uuid', this.instanceUUID, 365);
              this.setCookie('session_uuid', this.instanceUUID, 365);
              _context4.n = 1;
              return this.nonTrackingAnalytics("cookie-banner-cookies-all-accepted");
            case 1:
              // Dispatch event with accepted cookies
              document.dispatchEvent(new CustomEvent('cookie-preference-set', {
                detail: {
                  action: 'accept',
                  preferences: Object.fromEntries(Object.keys(this.cookieNames).map(function (key) {
                    return [key, true];
                  }))
                }
              }));
            case 2:
              return _context4.a(2);
          }
        }, _callee4, this);
      }));
      function handleAccept() {
        return _handleAccept.apply(this, arguments);
      }
      return handleAccept;
    }()
  }, {
    key: "handleReject",
    value: function () {
      var _handleReject = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
        var _this4 = this;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.n) {
            case 0:
              Object.keys(this.cookieNames).forEach(function (key) {
                _this4.setCookie(_this4.cookieNames[key], 'false');
              });
              this.setCookie('accepted_cookies', 'reject_all');
              document.querySelector('.cookie-banner').style.display = 'none';
              this.hideModal();
              this.nonTrackingAnalytics("cookie-banner-cookies-all-rejected");

              // Dispatch event with rejected cookies
              document.dispatchEvent(new CustomEvent('cookie-preference-set', {
                detail: {
                  action: 'reject',
                  preferences: Object.fromEntries(Object.keys(this.cookieNames).map(function (key) {
                    return [key, false];
                  }))
                }
              }));
              _context5.n = 1;
              return this.nonTrackingAnalytics("cookie-banner-cookies-page-reload");
            case 1:
              window.location.reload();
            case 2:
              return _context5.a(2);
          }
        }, _callee5, this);
      }));
      function handleReject() {
        return _handleReject.apply(this, arguments);
      }
      return handleReject;
    }()
  }, {
    key: "handleAcceptSelected",
    value: function () {
      var _handleAcceptSelected = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
        var _this5 = this;
        var selectedCookies;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.n) {
            case 0:
              selectedCookies = Array.from(document.querySelectorAll('.cookie-section input[type="checkbox"]')).filter(function (checkbox) {
                return checkbox.checked;
              }).map(function (checkbox) {
                return checkbox.closest('.cookie-section').dataset.cookieType;
              });
              Object.keys(this.cookieNames).forEach(function (key) {
                var cookieName = _this5.cookieNames[key];
                _this5.setCookie(cookieName, selectedCookies.includes(cookieName) ? "true" : "false");
              });
              this.setCookie('accepted_cookies', 'accept_selected');
              this.hideModal();
              if (this.getCookie(this.cookieNames.PERFORMANCE) === "true") {
                this.setCookie("cookie_uuid", this.instanceUUID, 365);
                this.setCookie("session_uuid", this.instanceUUID, 365);
              }
              this.nonTrackingAnalytics("cookie-banner-cookies-some-accepted");

              // Dispatch event with selected cookie preferences
              document.dispatchEvent(new CustomEvent('cookie-preference-set', {
                detail: {
                  action: 'select',
                  preferences: Object.fromEntries(Object.keys(this.cookieNames).map(function (key) {
                    return [key, selectedCookies.includes(key)];
                  }))
                }
              }));
              _context6.n = 1;
              return this.nonTrackingAnalytics("cookie-banner-cookies-page-reload");
            case 1:
              window.location.reload();
            case 2:
              return _context6.a(2);
          }
        }, _callee6, this);
      }));
      function handleAcceptSelected() {
        return _handleAcceptSelected.apply(this, arguments);
      }
      return handleAcceptSelected;
    }()
  }]);
}(); // Expose CookieBanner to window object if window is available
if (typeof window !== 'undefined') {
  window.CookieBanner = CookieBanner;
}

// Keep the export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CookieBanner;
}
