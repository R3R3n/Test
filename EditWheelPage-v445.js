const __vite__mapDeps = (i,m=__vite__mapDeps,d=(m.f || (m.f = ["assets/dist-v4453.js", "assets/runtime-core.esm-bundler-v445.js", "assets/DesktopAd-v445.js", "assets/QBtn-v445.js", "assets/use-router-link-v445.js", "assets/index-v445.js", "assets/stores-v445.js", "assets/wrappers-v445.js", "assets/is-v445.js", "assets/nodes-v445.js", "assets/defineProperty-v445.js", "assets/QToggle-v445.js", "assets/index-GEyC-tIw.css", "assets/_plugin-vue_export-helper-v445.js", "assets/DesktopAd-AZxVoyhu.css"])))=>i.map(i=>d[i]);
import {B as e, D as t, Ft as n, I as r, L as i, Mt as a, N as o, P as s, Pt as c, R as l, S as u, W as d, X as f, Z as p, _ as m, c as h, d as g, f as _, ft as v, g as y, h as b, i as x, l as S, lt as C, q as w, r as T, u as E, v as D, vt as O, w as k} from "./runtime-core.esm-bundler-v445.js";
import {$t as A, At as j, B as ee, H as te, Ht as M, Jt as ne, K as re, O as N, Qt as ie, St as P, Tt as F, Vt as ae, Zt as I, at as L, g as R, m as oe, nt as se, pt as z, rt as ce, tt as B, u as V} from "./use-router-link-v445.js";
import {n as le, t as ue} from "./QHeader-v445.js";
import {i as de, t as H} from "./QBtn-v445.js";
import {t as fe} from "./QPageContainer-v445.js";
import {t as pe} from "./QLayout-v445.js";
import {$ as me, Q as he, T as ge, c as _e, dt as U, ft as ve, o as ye, pt as be, s as W, w as xe, x as Se} from "./index-v445.js";
import {o as Ce, r as G, s as we} from "./dist-v445.js";
import {N as Te, a as Ee, b as De, c as Oe, d as ke, f as Ae, gt as je, h as Me, i as Ne, it as Pe, l as Fe, lt as Ie, m as Le, n as Re, o as ze, p as Be, s as Ve, x as He} from "./stores-v445.js";
import {t as K} from "./AboutCard-v445.js";
import {t as q} from "./_plugin-vue_export-helper-v445.js";
import {t as Ue} from "./QBadge-v445.js";
import {_ as We, a as Ge, c as Ke, d as qe, f as Je, g as Ye, h as Xe, i as Ze, l as Qe, n as $e, o as et, p as tt, r as nt, s as rt, t as it, u as at, v as ot} from "./SheetPicker-v445.js";
import {t as st} from "./AppFooter-v445.js";
import {t as ct} from "./QToolbarTitle-v445.js";
import {t as J} from "./QTooltip-v445.js";
import {t as lt} from "./QSpace-v445.js";
import {a as Y, i as X, t as Z} from "./QMenu-v445.js";
import {n as Q} from "./QSelect-v445.js";
import {r as $, t as ut} from "./QList-v445.js";
import {t as dt} from "./LoginDialog-v445.js";
import {t as ft} from "./QChip-v445.js";
import {a as pt, i as mt, o as ht, r as gt, s as _t} from "./QTabPanels-v445.js";
import {d as vt, f as yt} from "./QToggle-v445.js";
import {t as bt} from "./useMessenger-v445.js";
import {t as xt} from "./StaticWheel-v445.js";
import {c as St, d as Ct, i as wt, l as Tt, n as Et, r as Dt, s as Ot, t as kt, u as At} from "./ConfettiLauncher-v445.js";
import {n as jt, t as Mt} from "./WinnerDialog-v445.js";
import {n as Nt} from "./WheelInfoCard-v445.js";
import {n as Pt, r as Ft, t as It} from "./WheelConfigUtil-v445.js";
function Lt(e) {
    return [e.title, e.description, ...e.wheelConfigs.map(e=>e.title), ...e.wheelConfigs.map(e=>e.description), ...e.wheelConfigs.map(e=>e.centerText), ...e.wheelConfigs.map(e=>e.winnerMessage), ...e.wheelConfigs.flatMap(e=>e.entries.map(e=>e.text ?? ``))].filter(e=>e)
}
function Rt(e) {
    return [...e.wheelConfigs.map(e=>Ae(e) ?? ``), ...e.wheelConfigs.map(e=>Oe(e) ?? ``), ...e.wheelConfigs.flatMap(e=>e.entries.map(e=>e.image ?? ``))].filter(e=>e)
}
var zt = {
    key: 1,
    class: `text-h3 stat-number`
}
  , Bt = q(D({
    __name: `YearlyStatsCounter`,
    props: {
        title: {},
        increment: {},
        fps: {}
    },
    setup(e) {
        let i = m(()=>ce(()=>import(`./dist-v4453.js`), __vite__mapDeps([0, 1])))
          , a = typeof CSS < `u` && CSS.supports(`line-height`, `mod(1,1)`)
          , o = e
          , s = d(`root`)
          , c = C(0)
          , l = C(!1);
        function u() {
            let e = new Date
              , t = new Date(e.getFullYear(),0,1);
            return (e.getTime() - t.getTime()) / 1e3 * o.increment
        }
        function f() {
            c.value = Math.round(u())
        }
        let {pause: p, resume: h} = Ce(f, 1e3 / o.fps, {
            immediate: !1
        });
        return G(s, ([{isIntersecting: e}])=>{
            e ? (l.value ? f() : (c.value = Math.round(Math.max(0, u() - o.increment * 3)),
            l.value = !0,
            t(()=>requestAnimationFrame(f))),
            h()) : p()
        }
        ),
        (t,o)=>(r(),
        _(`div`, {
            ref_key: `root`,
            ref: s
        }, [S(`div`, null, n(e.title), 1), l.value && O(a) ? (r(),
        E(O(i), {
            key: 0,
            value: c.value,
            format: {
                useGrouping: !0
            },
            class: `text-h3 stat-number`
        }, null, 8, [`value`])) : (r(),
        _(`div`, zt, n(c.value.toLocaleString()), 1))], 512))
    }
}), [[`__scopeId`, `data-v-ca220cd5`]])
  , Vt = D({
    __name: `AboutCardActivity`,
    setup(e) {
        let {t} = U()
          , i = Ie();
        return (e,a)=>(r(),
        E(K, {
            "is-heading": !1
        }, {
            header: f(()=>[b(n(O(t)(`aboutCards.Activity in year`, {
                year: new Date().getFullYear()
            })), 1)]),
            main: f(()=>[y(Bt, {
                title: O(t)(`aboutCards.Wheel spins`),
                increment: O(i).spinsPerSecond,
                fps: .333333,
                class: `q-mb-lg`
            }, null, 8, [`title`, `increment`]), y(Bt, {
                title: O(t)(`aboutCards.Hours of spinning`),
                increment: O(i).hoursSpunPerSecond,
                fps: O(i).hoursSpunPerSecond
            }, null, 8, [`title`, `increment`, `fps`])]),
            _: 1
        }))
    }
})
  , Ht = {
    class: `text-subtitle1 text-bold q-mt-sm q-mb-xs`
}
  , Ut = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , Wt = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , Gt = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , Kt = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , qt = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , Jt = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , Yt = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , Xt = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , Zt = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , Qt = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , $t = {
    href: `/streaming`
}
  , en = D({
    __name: `AboutCardCustomizable`,
    setup(t) {
        let {t: i} = U();
        return (t,a)=>{
            let o = e(`i18n-t`);
            return r(),
            E(K, null, {
                header: f(()=>[b(n(O(i)(`aboutCards.Wheel Spinner Features`)), 1)]),
                main: f(()=>[S(`p`, null, n(O(i)(`aboutCards.We aim to provide`)), 1), S(`h3`, Ht, n(O(i)(`aboutCards.Rich Audio Library`)), 1), S(`p`, null, n(O(i)(`aboutCards.Choose from music tracks`)), 1), S(`h3`, Ut, n(O(i)(`aboutCards.Multi-Wheel Management`)), 1), S(`p`, null, n(O(i)(`aboutCards.Handle multiple wheels`)), 1), S(`h3`, Wt, n(O(i)(`aboutCards.Weighted Wheels`)), 1), S(`p`, null, n(O(i)(`aboutCards.Use weights for entries`)), 1), S(`h3`, Gt, n(O(i)(`aboutCards.Instant Sharing`)), 1), S(`p`, null, n(O(i)(`aboutCards.Once youve built your wheel`)), 1), S(`h3`, Kt, n(O(i)(`aboutCards.Your Own Visuals`)), 1), S(`p`, null, n(O(i)(`aboutCards.Make the wheel your own`)), 1), S(`h3`, qt, n(O(i)(`aboutCards.Millions of Images`)), 1), S(`p`, null, n(O(i)(`aboutCards.Upload your own photos`)), 1), S(`h3`, Jt, n(O(i)(`aboutCards.Privacy-First Storage`)), 1), S(`p`, null, n(O(i)(`aboutCards.Save wheels to the cloud`)), 1), S(`h3`, Yt, n(O(i)(`aboutCards.Authentic Physics`)), 1), S(`p`, null, n(O(i)(`aboutCards.We dont use simple random`)), 1), S(`h3`, Xt, n(O(i)(`aboutCards.Built for Large Groups`)), 1), S(`p`, null, n(O(i)(`aboutCards.Need to spin for thousands`)), 1), S(`h3`, Zt, n(O(i)(`aboutCards.Global Localization`)), 1), S(`p`, null, n(O(i)(`aboutCards.Access the tool in your native language`)), 1), S(`h3`, Qt, n(O(i)(`aboutCards.Spin the Wheel on Stream`)), 1), y(o, {
                    keypath: `aboutCards.Yes you can add the wheel`,
                    tag: `p`,
                    class: `q-mb-none`
                }, {
                    link: f(()=>[S(`a`, $t, n(O(i)(`aboutCards.streaming control panel`)), 1)]),
                    _: 1
                })]),
                _: 1
            })
        }
    }
})
  , tn = {
    class: `text-subtitle1 text-bold q-mt-none q-mb-xs`
}
  , nn = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , rn = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , an = {
    href: `/faq#ads`
}
  , on = {
    class: `q-mt-md q-mb-none`
}
  , sn = {
    href: `/faq`
}
  , cn = D({
    __name: `AboutCardFaq`,
    setup(t) {
        let {t: i} = U();
        return (t,a)=>{
            let o = e(`router-link`);
            return r(),
            E(K, null, {
                header: f(()=>[b(n(O(i)(`aboutCards.Frequently Asked Questions`)), 1)]),
                main: f(()=>[S(`h3`, tn, n(O(i)(`aboutCards.Is Wheel of Names free`)), 1), S(`p`, null, n(O(i)(`aboutCards.Yes All Wheel of Names features`)), 1), S(`h3`, nn, n(O(i)(`aboutCards.Is my data private`)), 1), S(`p`, null, n(O(i)(`aboutCards.We are committed to protecting`)), 1), S(`p`, null, [y(o, {
                    to: `/privacy-policy`
                }, {
                    default: f(()=>[b(n(O(i)(`aboutCards.How we safeguard your privacy`)), 1)]),
                    _: 1
                })]), S(`h3`, rn, n(O(i)(`aboutCards.Can I close the ads`)), 1), S(`p`, null, n(O(i)(`aboutCards.We rely on ads to keep`)), 1), S(`p`, null, [S(`a`, an, n(O(i)(`aboutCards.Ads policy`)), 1)]), S(`p`, on, [S(`a`, sn, n(O(i)(`aboutCards.See all frequently asked questions`)), 1)])]),
                _: 1
            })
        }
    }
})
  , ln = {
    class: `text-subtitle1 text-bold q-mt-sm q-mb-xs`
}
  , un = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , dn = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , fn = {
    class: `q-mb-none`
}
  , pn = D({
    __name: `AboutCardHowToUse`,
    setup(t) {
        let {t: i} = U();
        return (t,a)=>{
            let o = e(`i18n-t`)
              , s = e(`router-link`);
            return r(),
            E(K, null, {
                header: f(()=>[b(n(O(i)(`aboutCards.How to Use the Wheel Spinner`)), 1)]),
                main: f(()=>[S(`p`, null, n(O(i)(`aboutCards.Wheel of Names is the leading`)), 1), S(`h3`, ln, n(O(i)(`aboutCards.Add Names or Entries`)), 1), S(`p`, null, n(O(i)(`aboutCards.Type or paste your entries`)), 1), S(`h3`, un, n(O(i)(`aboutCards.Spin the Wheel and Pick a Winner`)), 1), y(o, {
                    keypath: `aboutCards.Click the wheel`,
                    tag: `p`
                }, {
                    ctrlEnter: f(()=>[...a[0] ||= [S(`code`, null, `Ctrl+Enter`, -1)]]),
                    customizeButton: f(()=>[y(Ue, {
                        color: `primary`
                    }, {
                        default: f(()=>[a[1] ||= S(`i`, {
                            class: `fas fa-palette`
                        }, null, -1), b(`\xA0` + n(O(i)(`common.Customize`)), 1)]),
                        _: 1
                    })]),
                    _: 1
                }), S(`h3`, dn, n(O(i)(`aboutCards.Save and Share Your Wheel`)), 1), S(`p`, null, n(O(i)(`aboutCards.Save your wheel to the cloud`)), 1), S(`p`, fn, [y(s, {
                    to: `/user-reviews-and-tutorials`
                }, {
                    default: f(()=>[b(n(O(i)(`aboutCards.Video reviews and tutorials`)), 1)]),
                    _: 1
                })])]),
                _: 1
            })
        }
    }
})
  , mn = {
    class: `text-subtitle1 text-bold q-mt-sm q-mb-xs`
}
  , hn = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , gn = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , _n = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , vn = {
    class: `q-mb-none`
}
  , yn = D({
    __name: `AboutCardPurpose`,
    setup(t) {
        let {t: i} = U();
        return (t,a)=>{
            let o = e(`router-link`)
              , s = e(`i18n-t`);
            return r(),
            E(K, null, {
                header: f(()=>[b(n(O(i)(`aboutCards.Ways to Use a Spinning Wheel`)), 1)]),
                main: f(()=>[S(`p`, null, n(O(i)(`aboutCards.Every day we hear`)), 1), S(`h3`, mn, n(O(i)(`aboutCards.Random Name Picker for Classrooms`)), 1), y(s, {
                    keypath: `aboutCards.Pick which student will answer`,
                    tag: `p`
                }, {
                    link: f(()=>[y(o, {
                        to: `/how-to-use-in-the-classroom`
                    }, {
                        default: f(()=>[b(n(O(i)(`aboutCards.How to use it in the classroom`)), 1)]),
                        _: 1
                    })]),
                    _: 1
                }), S(`h3`, hn, n(O(i)(`aboutCards.Raffles, Giveaways and Prize Draws`)), 1), S(`p`, null, n(O(i)(`aboutCards.Pick a lucky winner`)), 1), S(`h3`, gn, n(O(i)(`aboutCards.Yes or No Wheel and Decision Maker`)), 1), S(`p`, null, n(O(i)(`aboutCards.Put choices on the wheel`)), 1), S(`h3`, _n, n(O(i)(`aboutCards.Gaming and Streaming`)), 1), S(`p`, vn, n(O(i)(`aboutCards.Use the wheel for in-game challenges`)), 1)]),
                _: 1
            })
        }
    }
})
  , bn = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , xn = {
    class: `text-subtitle1 text-bold q-mt-md q-mb-xs`
}
  , Sn = D({
    __name: `AboutCardRandomness`,
    setup(t) {
        let {t: i} = U();
        return (t,a)=>{
            let o = e(`i18n-t`);
            return r(),
            E(K, null, {
                header: f(()=>[b(n(O(i)(`aboutCards.Is the Wheel Truly Random`)), 1)]),
                main: f(()=>[S(`p`, null, n(O(i)(`aboutCards.Yes but dont just take`)), 1), S(`p`, null, [y(H, {
                    color: `primary`,
                    "no-caps": ``,
                    label: O(i)(`aboutCards.Run 10000 Spins`),
                    to: {
                        name: `randomness-audit`
                    }
                }, null, 8, [`label`])]), S(`h3`, bn, n(O(i)(`aboutCards.How We Guarantee Randomness`)), 1), y(o, {
                    keypath: `aboutCards.To ensure genuinely unpredictable`,
                    tag: `p`
                }, {
                    mathRandom: f(()=>[...a[0] ||= [S(`code`, null, `Math.random()`, -1)]]),
                    cryptoGetRandomValues: f(()=>[...a[1] ||= [S(`code`, null, `crypto.getRandomValues()`, -1)]]),
                    _: 1
                }), S(`p`, null, n(O(i)(`aboutCards.This secure random number`)), 1), S(`h3`, xn, n(O(i)(`aboutCards.How Come I Got the Same Result`)), 1), y(o, {
                    keypath: `aboutCards.This is a great question`,
                    tag: `p`
                }, {
                    zeroInfluence: f(()=>[S(`b`, null, n(O(i)(`aboutCards.zero influence`)), 1)]),
                    _: 1
                }), y(o, {
                    keypath: `aboutCards.If you want to make sure`,
                    tag: `p`
                }, {
                    removeButton: f(()=>[S(`b`, null, n(O(i)(`winnerdialog.Remove`)), 1)]),
                    _: 1
                })]),
                _: 1
            })
        }
    }
})
  , Cn = {
    class: `q-pa-md about-card-row`
}
  , wn = {
    class: `about-card-column`
}
  , Tn = {
    class: `about-card-column`
}
  , En = {
    class: `about-card-column`
}
  , Dn = q(D({
    __name: `AboutCards`,
    setup(e) {
        return (e,t)=>(r(),
        _(`div`, Cn, [S(`div`, wn, [y(pn), y(yn), y(Vt)]), S(`div`, Tn, [y(en)]), S(`div`, En, [y(Sn), y(cn)])]))
    }
}), [[`__scopeId`, `data-v-5d02b80a`]])
  , On = {
    key: 0,
    class: `fas fa-star`,
    "aria-label": `Premium is active on your account`
}
  , kn = {
    class: `toolbar`
}
  , An = q(D({
    __name: `AppToolbar`,
    emits: [`reset-wheel`, `open-wheel`, `save-wheel`, `share-wheel`, `customize-wheel`, `link-sheet`, `open-account-dialog`, `open-languages`, `open-preferences-dialog`],
    setup(e, {emit: t}) {
        let {t: i} = U()
          , a = N()
          , o = je()
          , s = Ie()
          , c = Te()
          , l = Re()
          , u = t;
        window.location.host;
        let d = h(()=>a.fullscreen.isActive)
          , m = h(()=>l.wheelIsBusy)
          , v = h(()=>l.sheetLinked)
          , x = h(()=>!d.value && !v.value)
          , C = h(()=>!v.value)
          , w = h(()=>!d.value)
          , T = h(()=>!d.value)
          , D = h(()=>!d.value)
          , k = h(()=>!d.value && !l.multiWheel)
          , A = h(()=>!d.value && v.value)
          , j = h(()=>!a.platform.is.iphone)
          , te = h(()=>!d.value)
          , M = h(()=>!d.value)
          , ne = ee(o.version);
        function re() {
            a.fullscreen.isActive ? B(`ExitFullscreen`) : B(`EnterFullscreen`),
            a.fullscreen.toggle()
        }
        function ie() {
            u(`save-wheel`)
        }
        function P() {
            u(`reset-wheel`)
        }
        return (e,t)=>(r(),
        E(le, {
            class: `header q-px-none`
        }, {
            default: f(()=>[y(H, {
                stretch: ``,
                flat: ``,
                "no-caps": ``,
                to: {
                    name: `home`
                }
            }, {
                default: f(()=>[y(ct, {
                    class: `flex no-wrap items-center gap-sm`
                }, {
                    default: f(()=>[...t[16] ||= [S(`img`, {
                        src: `/images/logo-blue.png`,
                        alt: `logo`,
                        width: `38`,
                        height: `38`,
                        loading: `lazy`
                    }, null, -1), S(`span`, {
                        style: {
                            "font-size": `1.1em`,
                            "line-height": `normal`,
                            margin: `0`,
                            "font-weight": `500`
                        }
                    }, ` Wheel of Names `, -1)]]),
                    _: 1
                })]),
                _: 1
            }), O(c).premium === `yes` ? (r(),
            _(`i`, On, [y(J, null, {
                default: f(()=>[...t[17] ||= [b(`Premium is active on your account`, -1)]]),
                _: 1
            })])) : g(``, !0), y(lt), S(`div`, kn, [p(y(H, {
                stretch: ``,
                flat: ``,
                "no-caps": ``,
                disable: m.value,
                icon: `fas fa-palette`,
                label: O(i)(`common.Customize`),
                "aria-label": `Customize`,
                onClick: t[0] ||= e=>u(`customize-wheel`)
            }, null, 8, [`disable`, `label`]), [[I, k.value]]), p(y(H, {
                stretch: ``,
                flat: ``,
                "no-caps": ``,
                disable: m.value,
                icon: `fas fa-file`,
                label: O(i)(`toolbar.New`),
                "aria-label": `New`,
                onClick: P
            }, null, 8, [`disable`, `label`]), [[I, x.value]]), p(y(H, {
                stretch: ``,
                flat: ``,
                "no-caps": ``,
                disable: m.value,
                icon: `fa fa-folder-open`,
                label: d.value ? `` : O(i)(`common.Open`),
                "aria-label": `Open`,
                onClick: t[1] ||= e=>u(`open-wheel`, e)
            }, {
                default: f(()=>[d.value ? (r(),
                E(J, {
                    key: 0
                }, {
                    default: f(()=>[b(n(O(i)(`common.Open`)), 1)]),
                    _: 1
                })) : g(``, !0)]),
                _: 1
            }, 8, [`disable`, `label`]), [[I, C.value]]), p(y(H, {
                stretch: ``,
                flat: ``,
                "no-caps": ``,
                disable: m.value || O(s).readOnlyMode,
                icon: `fa fa-save`,
                label: O(i)(`common.Save`),
                "aria-label": `Save`,
                onClick: ie
            }, null, 8, [`disable`, `label`]), [[I, w.value]]), p(y(H, {
                stretch: ``,
                flat: ``,
                "no-caps": ``,
                disable: m.value || O(s).readOnlyMode,
                icon: `fa fa-share-alt`,
                label: O(i)(`toolbar.Share`),
                "aria-label": `Share`,
                onClick: t[2] ||= e=>u(`share-wheel`)
            }, null, 8, [`disable`, `label`]), [[I, T.value]]), p(y(H, {
                stretch: ``,
                flat: ``,
                "no-caps": ``,
                disable: m.value,
                icon: `fa fa-search`,
                label: O(i)(`toolbar.Gallery`),
                "aria-label": `Gallery`,
                to: {
                    name: `gallery`
                }
            }, null, 8, [`disable`, `label`]), [[I, D.value]]), j.value ? (r(),
            E(H, {
                key: 0,
                stretch: ``,
                flat: ``,
                "no-caps": ``,
                disable: m.value,
                "aria-label": `Fullscreen`,
                onClick: re,
                icon: d.value ? `fa fa-compress` : `fa fa-expand`
            }, {
                default: f(()=>[d.value ? (r(),
                E(J, {
                    key: 0
                }, {
                    default: f(()=>[b(n(O(i)(`toolbar.Exit fullscreen`)), 1)]),
                    _: 1
                })) : g(``, !0), d.value ? g(``, !0) : (r(),
                E(J, {
                    key: 1
                }, {
                    default: f(()=>[b(n(O(i)(`toolbar.Fullscreen`)), 1)]),
                    _: 1
                }))]),
                _: 1
            }, 8, [`disable`, `icon`])) : g(``, !0), p(y(H, {
                stretch: ``,
                flat: ``,
                "no-caps": ``,
                disable: m.value,
                icon: `fa fa-unlink`,
                label: O(i)(`toolbar.Unlink Google Spreadsheet`),
                "aria-label": `Unlink Google Spreadsheet`,
                onClick: O(l).unlinkSheet
            }, null, 8, [`disable`, `label`, `onClick`]), [[I, A.value]]), p(y(We, {
                stretch: ``,
                flat: ``,
                "no-caps": ``,
                disable: m.value,
                "aria-label": `More`,
                label: O(i)(`toolbar.More`)
            }, {
                default: f(()=>[y(ut, null, {
                    default: f(()=>[y(X, {
                        href: O(ne),
                        style: {
                            color: `unset`
                        }
                    }, {
                        default: f(()=>[y(Y, {
                            side: ``
                        }, {
                            default: f(()=>[y(V, {
                                name: `fa fa-comment`
                            })]),
                            _: 1
                        }), y(Y, null, {
                            default: f(()=>[y(Q, null, {
                                default: f(()=>[b(n(O(i)(`toolbar.Feedback`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        })]),
                        _: 1
                    }, 8, [`href`]), y(X, {
                        href: `/faq`,
                        style: {
                            color: `unset`
                        }
                    }, {
                        default: f(()=>[y(Y, {
                            side: ``
                        }, {
                            default: f(()=>[y(V, {
                                name: `fa fa-question-circle`
                            })]),
                            _: 1
                        }), y(Y, null, {
                            default: f(()=>[y(Q, null, {
                                default: f(()=>[b(n(O(i)(`toolbar.FAQ`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        })]),
                        _: 1
                    }), y(Se), O(l).multiWheel ? g(``, !0) : p((r(),
                    E(X, {
                        key: 0,
                        clickable: ``,
                        onClick: t[3] ||= e=>u(`link-sheet`)
                    }, {
                        default: f(()=>[y(Y, {
                            side: ``
                        }, {
                            default: f(()=>[y(V, {
                                name: `fa-solid fa-file-arrow-up`
                            })]),
                            _: 1
                        }), y(Y, null, {
                            default: f(()=>[y(Q, null, {
                                default: f(()=>[b(n(O(i)(`common.Import Google Spreadsheet`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        })]),
                        _: 1
                    })), [[$]]), p((r(),
                    E(X, {
                        clickable: ``,
                        onClick: t[4] ||= e=>u(`open-account-dialog`)
                    }, {
                        default: f(()=>[y(Y, {
                            side: ``
                        }, {
                            default: f(()=>[y(V, {
                                name: `fas fa-user-alt`
                            })]),
                            _: 1
                        }), y(Y, null, {
                            default: f(()=>[y(Q, null, {
                                default: f(()=>[b(n(O(i)(`common.My account`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        })]),
                        _: 1
                    })), [[$]]), p((r(),
                    E(X, {
                        clickable: ``,
                        onClick: t[5] ||= e=>u(`open-preferences-dialog`)
                    }, {
                        default: f(()=>[y(Y, {
                            side: ``
                        }, {
                            default: f(()=>[y(V, {
                                name: `fas fa-cog`
                            })]),
                            _: 1
                        }), y(Y, null, {
                            default: f(()=>[b(n(O(i)(`preferences.Preferences`)), 1)]),
                            _: 1
                        })]),
                        _: 1
                    })), [[$]])]),
                    _: 1
                })]),
                _: 1
            }, 8, [`disable`, `label`]), [[I, te.value]]), p(y(Ye, {
                disable: m.value,
                onOpenLanguages: t[6] ||= e=>u(`open-languages`)
            }, null, 8, [`disable`]), [[I, M.value]])]), y(H, {
                class: `hamburger`,
                round: ``,
                unelevated: ``,
                icon: `fas fa-bars`
            }, {
                default: f(()=>[y(Z, null, {
                    default: f(()=>[y(ut, null, {
                        default: f(()=>[p((r(),
                        E(X, {
                            clickable: ``,
                            onClick: t[7] ||= e=>u(`customize-wheel`)
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fas fa-palette`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[b(n(O(i)(`common.Customize`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        })), [[$]]), p((r(),
                        E(X, {
                            clickable: ``,
                            onClick: t[8] ||= e=>u(`reset-wheel`)
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fas fa-file`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[b(n(O(i)(`toolbar.New`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        })), [[$]]), p((r(),
                        E(X, {
                            clickable: ``,
                            onClick: t[9] ||= e=>u(`open-wheel`, e)
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fa fa-folder-open`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[b(n(O(i)(`common.Open`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        })), [[$]]), p((r(),
                        E(X, {
                            clickable: ``,
                            disable: O(s).readOnlyMode,
                            onClick: t[10] ||= e=>u(`save-wheel`)
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fa fa-save`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[b(n(O(i)(`common.Save`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        }, 8, [`disable`])), [[$]]), T.value ? p((r(),
                        E(X, {
                            key: 0,
                            clickable: ``,
                            disable: O(s).readOnlyMode,
                            onClick: t[11] ||= e=>u(`share-wheel`)
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fa fa-share-alt`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[b(n(O(i)(`toolbar.Share`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        }, 8, [`disable`])), [[$]]) : g(``, !0), y(X, {
                            to: {
                                name: `gallery`
                            },
                            style: {
                                color: `unset`
                            }
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fa fa-search`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[b(n(O(i)(`toolbar.Gallery`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        }), j.value ? p((r(),
                        E(X, {
                            key: 1,
                            clickable: ``,
                            onClick: re
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: d.value ? `fa fa-compress` : `fa fa-expand`
                                }, null, 8, [`name`])]),
                                _: 1
                            }), d.value ? g(``, !0) : (r(),
                            E(Y, {
                                key: 0
                            }, {
                                default: f(()=>[b(n(O(i)(`toolbar.Fullscreen`)), 1)]),
                                _: 1
                            })), d.value ? (r(),
                            E(Y, {
                                key: 1
                            }, {
                                default: f(()=>[b(n(O(i)(`toolbar.Exit fullscreen`)), 1)]),
                                _: 1
                            })) : g(``, !0)]),
                            _: 1
                        })), [[$]]) : g(``, !0), p((r(),
                        E(X, {
                            clickable: ``,
                            onClick: t[12] ||= e=>u(`open-preferences-dialog`)
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fas fa-cog`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[b(n(O(i)(`preferences.Preferences`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        })), [[$]]), y(X, {
                            clickable: ``,
                            onClick: t[13] ||= e=>u(`open-languages`)
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fas fa-globe`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[b(n(O(i)(`toolbar.Language`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        }), y(X, {
                            href: O(ne),
                            style: {
                                color: `unset`
                            }
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fa fa-comment`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[b(n(O(i)(`toolbar.Feedback`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        }, 8, [`href`]), y(X, {
                            href: `/faq`,
                            style: {
                                color: `unset`
                            }
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fa fa-question-circle`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[b(n(O(i)(`toolbar.FAQ`)), 1)]),
                                _: 1
                            })]),
                            _: 1
                        }), O(l).multiWheel ? g(``, !0) : p((r(),
                        E(X, {
                            key: 2,
                            clickable: ``,
                            onClick: t[14] ||= e=>u(`link-sheet`)
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fa-solid fa-file-arrow-up`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[y(Q, null, {
                                    default: f(()=>[b(n(O(i)(`common.Import Google Spreadsheet`)), 1)]),
                                    _: 1
                                })]),
                                _: 1
                            })]),
                            _: 1
                        })), [[$]]), p((r(),
                        E(X, {
                            clickable: ``,
                            onClick: t[15] ||= e=>u(`open-account-dialog`)
                        }, {
                            default: f(()=>[y(Y, {
                                side: ``
                            }, {
                                default: f(()=>[y(V, {
                                    name: `fas fa-user-alt`
                                })]),
                                _: 1
                            }), y(Y, null, {
                                default: f(()=>[y(Q, null, {
                                    default: f(()=>[b(n(O(i)(`common.My account`)), 1)]),
                                    _: 1
                                })]),
                                _: 1
                            })]),
                            _: 1
                        })), [[$]])]),
                        _: 1
                    })]),
                    _: 1
                })]),
                _: 1
            })]),
            _: 1
        }))
    }
}), [[`__scopeId`, `data-v-fec8d530`]])
  , jn = {
    key: 0,
    style: {
        "text-align": `center`
    }
}
  , Mn = {
    class: `banner-text`
}
  , Nn = q(D({
    __name: `MaintenanceBanner`,
    setup(e) {
        let t = Ie()
          , i = C(!0)
          , a = ()=>{
            i.value = !1
        }
        ;
        return (e,o)=>i.value && O(t).maintenanceMessage ? (r(),
        _(`div`, jn, [o[0] ||= S(`span`, {
            class: `banner-left`
        }, ` \xA0\xA0 `, -1), S(`span`, Mn, n(O(t).maintenanceMessage), 1), o[1] ||= S(`span`, {
            class: `banner-right`
        }, ` \xA0\xA0 `, -1), S(`span`, null, [S(`i`, {
            class: `fas fa-times close-icon`,
            onClick: a
        })])])) : g(``, !0)
    }
}), [[`__scopeId`, `data-v-a4ea11cf`]])
  , Pn = {
    class: `q-gutter-y-sm`
}
  , Fn = {
    key: 0
}
  , In = {
    key: 0
}
  , Ln = {
    key: 1
}
  , Rn = D({
    __name: `SaveStateChips`,
    setup(t) {
        let i = Re()
          , {t: a} = U();
        return (t,o)=>{
            let s = e(`router-link`);
            return r(),
            _(`div`, Pn, [O(i).path ? (r(),
            _(`div`, Fn, [y(ft, null, {
                default: f(()=>[O(i).shareMode === `private` ? (r(),
                _(`span`, In, [o[1] ||= S(`i`, {
                    class: `fas fa-lock`
                }, null, -1), b(` ` + n(O(a)(`wheelinfocard.Private`)), 1)])) : (r(),
                _(`span`, Ln, [o[2] ||= S(`i`, {
                    class: `fas fa-share-alt`
                }, null, -1), b(` ` + n(O(a)(`wheelinfocard.Shared`)) + `: `, 1), y(s, {
                    to: {
                        name: `shared-wheel`,
                        params: {
                            wheelPath: O(i).path
                        }
                    },
                    onClick: o[0] ||= A(()=>{}
                    , [`stop`])
                }, {
                    default: f(()=>[b(n(O(i).path), 1)]),
                    _: 1
                }, 8, [`to`])]))]),
                _: 1
            }), O(i).unsavedChanges ? (r(),
            E(ft, {
                key: 0
            }, {
                default: f(()=>[b(n(O(a)(`app.Unsaved changes`)), 1)]),
                _: 1
            })) : g(``, !0)])) : g(``, !0), o[3] ||= S(`div`, {
                class: `q-pb-sm desktop-only`
            }, null, -1)])
        }
    }
})
  , zn = M({
    name: `QStepperNavigation`,
    setup(e, {slots: t}) {
        return ()=>u(`div`, {
            class: `q-stepper__nav`
        }, R(t.default))
    }
});
function Bn(e) {
    e.keyCode === 32 && ae(e)
}
var Vn = M({
    name: `StepHeader`,
    props: {
        stepper: {},
        step: {},
        goToPanel: Function
    },
    setup(e, {attrs: t}) {
        let n = N()
          , r = v(null)
          , i = h(()=>e.stepper.modelValue === e.step.name)
          , a = h(()=>{
            let t = e.step.disable;
            return t === !0 || t === ``
        }
        )
          , o = h(()=>{
            let t = e.step.error;
            return t === !0 || t === ``
        }
        )
          , s = h(()=>{
            let t = e.step.done;
            return !a.value && (t === !0 || t === ``)
        }
        )
          , c = h(()=>{
            let t = e.step.headerNav;
            return e.stepper.headerNav === !0 && (t === !0 || t === `` || t === void 0)
        }
        )
          , l = h(()=>!a.value && c.value)
          , d = h(()=>{
            if (i.value)
                return e.step.activeIcon || e.stepper.activeIcon || n.iconSet.stepper.active;
            if (o.value)
                return e.step.errorIcon || e.stepper.errorIcon || n.iconSet.stepper.error;
            if (s.value)
                return e.step.doneIcon || e.stepper.doneIcon || n.iconSet.stepper.done
        }
        )
          , f = h(()=>!!e.step.prefix && (d.value === void 0 || d.value === `none`))
          , m = h(()=>d.value !== void 0 && d.value !== `none` ? d.value : e.step.icon || e.stepper.inactiveIcon)
          , g = h(()=>{
            let t = o.value ? e.step.errorColor || e.stepper.errorColor : void 0;
            if (i.value) {
                let n = e.step.activeColor || e.stepper.activeColor || e.step.color;
                return n === void 0 ? t : n
            }
            return t === void 0 ? !a.value && s.value ? e.step.doneColor || e.stepper.doneColor || e.step.color || e.stepper.inactiveColor : e.step.color || e.stepper.inactiveColor : t
        }
        )
          , _ = h(()=>`q-stepper__tab col-grow flex items-center no-wrap relative-position q-stepper__tab--${e.stepper.vertical ? `vertical` : `horizontal`}` + (g.value === void 0 ? `` : ` text-${g.value}`) + (o.value ? ` q-stepper__tab--error q-stepper__tab--error-with-` + (f.value ? `prefix` : `icon`) : ``) + (i.value ? ` q-stepper__tab--active` : ``) + (s.value ? ` q-stepper__tab--done` : ``) + (l.value ? ` q-stepper__tab--navigation q-focusable q-hoverable` : ``) + (a.value ? ` q-stepper__tab--disabled` : ``))
          , y = h(()=>e.stepper.headerNav && l.value);
        function b() {
            r.value?.focus({
                preventScroll: !0
            }),
            i.value || e.goToPanel(e.step.name)
        }
        function x(t) {
            [13, 32].includes(t.keyCode) && (i.value || e.goToPanel(e.step.name),
            ae(t))
        }
        return ()=>{
            let n = {
                class: _.value,
                "aria-current": i.value ? `step` : void 0
            };
            c.value && (n.role = `button`,
            a.value ? (n.tabindex = -1,
            n[`aria-disabled`] = `true`) : (n.onClick = b,
            n.onKeydown = Bn,
            n.onKeyup = x,
            n.tabindex = t.tabindex || 0));
            let o = [u(`div`, {
                class: `q-focus-helper`,
                tabindex: -1,
                ref: r
            }), u(`div`, {
                class: `q-stepper__dot row flex-center q-stepper__line relative-position`
            }, [u(`span`, {
                class: `row flex-center`
            }, [f.value ? e.step.prefix : u(V, {
                name: m.value
            })])])];
            if (e.step.title !== void 0 && e.step.title !== null) {
                let t = [u(`div`, {
                    class: `q-stepper__title`
                }, e.step.title)];
                e.step.caption !== void 0 && e.step.caption !== null && t.push(u(`div`, {
                    class: `q-stepper__caption`
                }, e.step.caption)),
                o.push(u(`div`, {
                    class: `q-stepper__label q-stepper__line relative-position`
                }, t))
            }
            return p(u(`div`, n, o), [[de, y.value]])
        }
    }
});
function Hn(e, t, n) {
    return u(`div`, {
        class: `q-stepper__step-content` + (t ? `` : ` q-panel scroll`),
        style: n
    }, [u(`div`, {
        class: `q-stepper__step-inner q-stepper__step-inner--${t ? `vertical` : `horizontal`}`
    }, R(e.default))])
}
var Un = {
    props: {
        vertical: Boolean
    },
    setup(e, {slots: t}) {
        return ()=>Hn(t, e.vertical)
    }
}
  , Wn = M({
    name: `QStep`,
    props: {
        ...mt,
        icon: String,
        color: String,
        title: {
            type: String,
            required: !0
        },
        caption: String,
        prefix: [String, Number],
        doneIcon: String,
        doneColor: String,
        activeIcon: String,
        activeColor: String,
        errorIcon: String,
        errorColor: String,
        headerNav: {
            type: Boolean,
            default: !0
        },
        done: Boolean,
        error: Boolean,
        onScroll: [Function, Array]
    },
    setup(e, {slots: n, emit: r}) {
        let i = N()
          , a = k(j, F);
        if (a === F)
            return console.error(`QStep needs to be a child of QStepper`),
            F;
        let {getCache: o} = _t()
          , {onEnter: s, onLeave: c} = Xe(()=>Number(a.value.transitionDuration))
          , l = v(null)
          , d = h(()=>a.value.modelValue === e.name)
          , f = h(()=>!i.platform.is.ios && i.platform.is.chrome || !d.value || !a.value.vertical ? {} : {
            onScroll(t) {
                let {target: n} = t;
                n.scrollTop > 0 && (n.scrollTop = 0),
                e.onScroll !== void 0 && r(`scroll`, t)
            }
        })
          , p = h(()=>typeof e.name == `string` || typeof e.name == `number` ? e.name : String(e.name))
          , m = h(()=>{
            if (a.value.vertical)
                return {
                    css: !1,
                    onEnter: s,
                    onLeave: c
                };
            let e = a.value.panelTransition.value;
            return e === null ? {} : {
                name: e,
                leaveActiveClass: `${e}-leave-active q-stepper__step-content--leaving`
            }
        }
        )
          , g = v(!1);
        w(d, e=>{
            e || a.value.vertical || !a.value.animated ? g.value = !1 : (g.value = !0,
            t(()=>{
                g.value = !1
            }
            ))
        }
        );
        function _() {
            if (!d.value && !g.value)
                return;
            let {vertical: e} = a.value
              , t = e ? void 0 : `--q-transition-duration: ${a.value.transitionDuration}ms`;
            return a.value.keepAlive ? u(a.value.needsUniqueKeepAliveWrapper.value ? o(p.value, ()=>({
                ...Un,
                name: String(p.value)
            })) : Un, {
                key: p.value,
                vertical: e,
                style: t
            }, n.default) : Hn(n, e, t)
        }
        function y() {
            let e = _();
            return a.value.keepAlive ? u(x, a.value.keepAliveProps.value, e === void 0 ? void 0 : [e]) : e
        }
        let b = h(()=>`q-stepper__step q-stepper__step--${a.value.vertical ? `vertical` : `horizontal`}`);
        return ()=>{
            let {vertical: t, animated: n} = a.value
              , r = t || d.value
              , i = [n ? u(ne, {
                key: `content`,
                ...m.value
            }, y) : y()];
            return t && i.unshift(u(Vn, {
                key: `header`,
                stepper: a.value,
                step: e,
                goToPanel: a.value.goToPanel
            })),
            u(`div`, {
                ref: l,
                class: b.value,
                role: r ? `group` : void 0,
                "aria-label": r ? e.title : void 0,
                ...f.value
            }, i)
        }
    }
})
  , Gn = /(-\w)/g;
function Kn(e, t) {
    return Array.isArray(e) ? e.some(e=>Kn(e, t)) : typeof e == `string` ? e.split(`,`).includes(t) : e instanceof RegExp && (e.lastIndex = 0,
    e.test(t))
}
function qn(e) {
    let t = {};
    for (let n in e) {
        let r = n.replaceAll(Gn, e=>e[1].toUpperCase());
        t[r] = e[n]
    }
    return t
}
var Jn = M({
    name: `QStepper`,
    props: {
        ...yt,
        ...ht,
        flat: Boolean,
        bordered: Boolean,
        alternativeLabels: Boolean,
        headerNav: Boolean,
        contracted: Boolean,
        headerClass: String,
        inactiveColor: String,
        inactiveIcon: String,
        doneIcon: String,
        doneColor: String,
        activeIcon: String,
        activeColor: String,
        errorIcon: String,
        errorColor: String
    },
    emits: pt,
    setup(e, {slots: t}) {
        let n = N()
          , r = vt(e, n)
          , {updatePanelsList: a, isValidPanelName: o, updatePanelIndex: s, getPanels: c, panelTransition: l, panelDirectives: d, goToPanel: f, keepAliveProps: m, needsUniqueKeepAliveWrapper: g} = gt()
          , _ = v([]);
        w(()=>e.modelValue, t=>{
            if (e.keepAliveMax === void 0 || !o(t))
                return;
            let n = String(t)
              , r = _.value.filter(e=>e !== n);
            r.push(n),
            r.length > e.keepAliveMax && r.splice(0, r.length - e.keepAliveMax),
            _.value = r
        }
        , {
            immediate: !0
        });
        let y = h(()=>e.keepAliveMax === void 0 ? m.value : {
            include: e.keepAliveInclude === void 0 ? _.value : _.value.filter(t=>Kn(e.keepAliveInclude, t)),
            exclude: e.keepAliveExclude
        })
          , b = h(()=>e.keepAliveMax !== void 0 || g.value);
        i(j, h(()=>({
            goToPanel: f,
            keepAliveProps: y,
            needsUniqueKeepAliveWrapper: b,
            panelTransition: l,
            ...e
        })));
        let x = h(()=>`q-stepper q-stepper--${e.vertical ? `vertical` : `horizontal`}` + (e.flat ? ` q-stepper--flat` : ``) + (e.bordered ? ` q-stepper--bordered` : ``) + (r() ? ` q-stepper--dark q-dark` : ``))
          , S = h(()=>`q-stepper__header row items-stretch justify-between q-stepper__header--${e.alternativeLabels ? `alternative` : `standard`}-labels` + (e.bordered || !e.flat ? ` q-stepper__header--border` : ``) + (e.contracted ? ` q-stepper__header--contracted` : ``) + (e.headerClass === void 0 ? `` : ` ${e.headerClass}`))
          , C = h(()=>`q-stepper__content` + (e.vertical ? `` : ` q-panel-parent`))
          , T = h(()=>{
            if (!e.vertical)
                return d.value;
            let[t,,n,r] = d.value[0];
            return [[t, void 0, n, r]]
        }
        );
        function E() {
            let n = R(t.message, []);
            o(e.modelValue) && s();
            let r = p(u(`div`, {
                key: `content`,
                class: C.value
            }, R(t.default)), T.value);
            return e.vertical ? n === void 0 ? [r] : n.concat(r) : [u(`div`, {
                key: `header`,
                class: S.value
            }, c().map(t=>{
                let n = qn(t.props);
                return u(Vn, {
                    key: n.name,
                    stepper: e,
                    step: n,
                    goToPanel: f
                })
            }
            )), n, r]
        }
        return ()=>(a(t),
        u(`div`, {
            class: x.value
        }, oe(t.navigation, E())))
    }
})
  , Yn = {
    1: [6, 5, 4, 3, 2],
    2: [6, 5, 4, 3, 2],
    3: [3, 6, 5, 4],
    4: [4, 6, 5, 2],
    5: [5, 6],
    6: [6, 3, 2],
    7: [6, 5, 4, 3],
    8: [4, 2],
    9: [3, 5],
    10: [5, 2],
    11: [6, 5, 4, 3],
    12: [6, 4, 3],
    13: [6, 5, 4, 3],
    14: [6, 5, 4, 3],
    15: [5, 3],
    16: [4],
    17: [6, 5, 4, 3],
    18: [6, 3],
    19: [6, 5, 4, 3],
    20: [5, 4],
    21: [6, 5, 4, 3]
};
function Xn(e, t, n, r) {
    let i = Yn[e] || Yn[21]
      , a = [];
    for (let e of i) {
        let i = t.filter(t=>t.length === e && Zn(t, r))
          , o = P(i);
        for (let e of o) {
            if (a.length >= n)
                break;
            a.push(e)
        }
    }
    return a
}
function Zn(e, t) {
    return !t.some(t=>L(e, t))
}
var Qn = {
    class: `row q-col-gutter-md`
}
  , $n = [`onClick`]
  , er = {
    class: `text-caption q-mt-sm`
}
  , tr = {
    class: `row justify-center q-mt-md`
}
  , nr = q(D({
    __name: `ThemePickerStep`,
    props: {
        currentConfig: {},
        randomThemes: {},
        initialIndex: {}
    },
    emits: [`theme-selected`, `refresh-themes`],
    setup(e, {expose: t, emit: i}) {
        let s = e
          , c = i
          , {t: u} = U()
          , d = C(s.initialIndex)
          , p = C([]);
        o(()=>{
            m()
        }
        ),
        w(()=>s.randomThemes, ()=>{
            m(),
            h(0)
        }
        );
        function m() {
            let e = s.randomThemes.map(e=>{
                let t = Ne(s.currentConfig);
                return t = Me(t, e),
                t
            }
            );
            p.value = [s.currentConfig, ...e]
        }
        function h(e) {
            d.value = e,
            c(`theme-selected`, p.value[e])
        }
        function g() {
            return p.value[d.value]
        }
        function v() {
            return d.value
        }
        return t({
            getSelectedConfig: g,
            getSelectedIndex: v
        }),
        (e,t)=>(r(),
        _(T, null, [S(`div`, Qn, [(r(!0),
        _(T, null, l(p.value, (e,t)=>(r(),
        _(`div`, {
            key: t,
            class: `col-6 cursor-pointer`,
            onClick: e=>h(t)
        }, [y(xe, {
            class: a([`column items-center q-pa-sm`, {
                "selected-theme": d.value === t
            }])
        }, {
            default: f(()=>[y(xt, {
                wheelConfig: e,
                size: 200,
                style: {
                    width: `50%`
                }
            }, null, 8, [`wheelConfig`]), S(`div`, er, n(t === 0 ? O(u)(`sharedialog.Current color theme`) : O(u)(`sharedialog.Color theme n`, {
                n: t
            })), 1)]),
            _: 2
        }, 1032, [`class`])], 8, $n))), 128))]), S(`div`, tr, [y(H, {
            unelevated: ``,
            "no-caps": ``,
            color: `secondary`,
            icon: `fas fa-sync`,
            label: O(u)(`sharedialog.Refresh color themes`),
            onClick: t[0] ||= e=>c(`refresh-themes`)
        }, null, 8, [`label`])])], 64))
    }
}), [[`__scopeId`, `data-v-6b9a02d0`]])
  , rr = {
    class: `flex f-col gap`
}
  , ir = {
    class: `row justify-end q-gutter-sm`
}
  , ar = {
    class: `text-h6 q-mb-md`
}
  , or = {
    class: `row justify-end q-gutter-sm`
}
  , sr = {
    class: `flex f-col gap`
}
  , cr = {
    key: 0,
    class: `flex f-col gap-sm`
}
  , lr = {
    class: `flex f-col gap-sm`
}
  , ur = {
    class: `flex f-col gap-sm`
}
  , dr = {
    key: 1,
    class: `q-gutter-y-sm`
}
  , fr = {
    for: `wheelDescriptionField`
}
  , pr = {
    class: `row justify-end q-gutter-sm`
}
  , mr = {
    class: `q-gutter-y-md`
}
  , hr = {
    class: `row q-gutter-sm`
}
  , gr = {
    class: `col-grow`
}
  , _r = {
    class: `col-shrink`
}
  , vr = {
    class: `row justify-end q-gutter-sm`
}
  , yr = q(D({
    __name: `ShareWizardDialog`,
    setup(t, {expose: i}) {
        let {t: a, locale: o} = U()
          , s = bt()
          , c = Re()
          , l = Te()
          , u = C(!1)
          , d = C(1)
          , p = C(!1)
          , m = C(null)
          , v = C(``)
          , x = C(!1)
          , w = C([])
          , T = C(0)
          , D = C({
            title: ``,
            description: ``,
            wheelConfigs: [],
            shareMode: `copyable`
        })
          , k = C(null)
          , A = C(!1)
          , j = h(()=>`${window.location.origin}/${c.path}`);
        function ee() {
            d.value = 1,
            u.value = !0,
            D.value.title = c.title,
            D.value.wheelConfigs = c.wheelConfigs.map(Ne),
            p.value = c.wheelCount === 1 && ze(c.wheelConfigs[0]),
            te(),
            T.value = 0,
            A.value = c.wheelIsShared,
            c.wheelIsShared ? D.value.shareMode = c.shareMode || `copyable` : D.value.shareMode = `copyable`,
            v.value = ``,
            x.value = !1
        }
        function te() {
            let e = oe()
              , t = c.wheelConfigs[0].entries.length
              , n = [Ve(c.wheelConfigs[0]), ...w.value];
            w.value = Xn(t, e, 3, n)
        }
        function M() {
            p.value ? d.value = 2 : d.value = 3
        }
        function ne() {
            D.value.wheelConfigs = [m.value.getSelectedConfig()],
            T.value = m.value.getSelectedIndex(),
            d.value = 3
        }
        async function re() {
            k.value.validate(),
            k.value.hasError || (D.value.shareMode !== `gallery` || await s.confirm(a(`sharedialog.You are about to publish your wheel to the public gallery`))) && (d.value = 4,
            N())
        }
        async function N() {
            x.value = !0;
            try {
                await l.userIsLoggedIn() || await l.logInAnonymously();
                let e = await P(c.path, A.value, D.value);
                F(e, D.value),
                ae(e),
                B(`CreateSharableLink`)
            } catch (e) {
                if (z(e).includes(`family`)) {
                    let e = a(`sharedialog.The wheel includes text that`);
                    s.showBasicError(e)
                } else
                    s.showError(e);
                d.value = 3,
                se(`CreateSharableLinkError`, e)
            } finally {
                x.value = !1
            }
        }
        async function P(e, t, n) {
            let r = e;
            return t ? await l.updateWheelGroup(e, n) : r = await l.shareWheelGroup(n),
            r
        }
        function F(e, t) {
            c.setWheelGroup({
                ...t,
                path: e
            }),
            c.unsavedChanges = !1
        }
        function ae(e) {
            let t = Pe(location.host, o.value, e);
            v.value = `${location.protocol}//${t}`
        }
        async function I() {
            await navigator.clipboard.writeText(v.value),
            B(`CopySharableLink`);
            let e = a(`sharedialog.Link copied to the clipboard`);
            s.showNotification(e)
        }
        function L() {
            p.value ? d.value = 2 : d.value = 1
        }
        function R() {
            u.value = !1
        }
        function oe() {
            return Object.values(tt).flatMap(e=>Object.values(e))
        }
        return i({
            start: ee
        }),
        (t,i)=>{
            let o = e(`router-link`);
            return r(),
            E(ge, {
                modelValue: u.value,
                "onUpdate:modelValue": i[11] ||= e=>u.value = e
            }, {
                default: f(()=>[y(xe, {
                    style: {
                        width: `700px`,
                        "max-width": `90vw`
                    }
                }, {
                    default: f(()=>[y(Jn, {
                        modelValue: d.value,
                        "onUpdate:modelValue": i[10] ||= e=>d.value = e,
                        ref: `stepper`,
                        animated: ``,
                        flat: ``,
                        contracted: !1
                    }, {
                        default: f(()=>[y(Wn, {
                            name: 1,
                            title: O(a)(`toolbar.Share`),
                            icon: `fas fa-info`,
                            done: d.value > 1
                        }, {
                            default: f(()=>[S(`div`, rr, [S(`div`, null, n(O(a)(`sharedialog.If you continue`)), 1), S(`div`, null, n(O(a)(`sharedialog.This link will work for anyone`)), 1), S(`div`, null, n(O(a)(`sharedialog.We want this website to be safe place for everyone`)), 1), S(`div`, null, [y(o, {
                                to: `/terms`
                            }, {
                                default: f(()=>[b(n(O(a)(`appInfo.Terms of service`)), 1)]),
                                _: 1
                            })])]), y(zn, null, {
                                default: f(()=>[S(`div`, ir, [y(H, {
                                    "no-caps": ``,
                                    unelevated: ``,
                                    label: O(a)(`common.Cancel`),
                                    onClick: R
                                }, null, 8, [`label`]), y(H, {
                                    "no-caps": ``,
                                    unelevated: ``,
                                    color: `primary`,
                                    label: O(a)(`common.Continue`),
                                    onClick: M
                                }, null, 8, [`label`])])]),
                                _: 1
                            })]),
                            _: 1
                        }, 8, [`title`, `done`]), p.value ? (r(),
                        E(Wn, {
                            key: 0,
                            name: 2,
                            title: `Theme`,
                            icon: `fas fa-palette`,
                            done: d.value > 2
                        }, {
                            default: f(()=>[S(`div`, ar, n(O(a)(`optionsdialog.Apply a theme`)), 1), y(nr, {
                                ref_key: `themePicker`,
                                ref: m,
                                currentConfig: O(c).wheelConfigs[0],
                                randomThemes: w.value,
                                initialIndex: T.value,
                                onRefreshThemes: te
                            }, null, 8, [`currentConfig`, `randomThemes`, `initialIndex`]), y(zn, null, {
                                default: f(()=>[S(`div`, or, [y(H, {
                                    unelevated: ``,
                                    icon: `fas fa-arrow-left`,
                                    onClick: i[0] ||= e=>d.value = 1
                                }), y(H, {
                                    "no-caps": ``,
                                    unelevated: ``,
                                    color: `primary`,
                                    label: O(a)(`common.Continue`),
                                    onClick: ne
                                }, null, 8, [`label`])])]),
                                _: 1
                            })]),
                            _: 1
                        }, 8, [`done`])) : g(``, !0), y(Wn, {
                            name: 3,
                            title: O(a)(`sharedialog.Visibility`),
                            icon: `fas fa-cog`,
                            done: d.value > 3
                        }, {
                            default: f(()=>[S(`div`, sr, [O(c).path && O(c).shareMode !== `private` ? (r(),
                            _(`div`, cr, [S(`div`, null, n(O(a)(`sharedialog.Update your existing shared wheel`)), 1), y(W, {
                                modelValue: A.value,
                                "onUpdate:modelValue": i[1] ||= e=>A.value = e,
                                dense: ``,
                                val: !0,
                                label: O(a)(`sharedialog.Update my existing shared wheel at`, {
                                    url: j.value
                                })
                            }, null, 8, [`modelValue`, `label`]), y(W, {
                                modelValue: A.value,
                                "onUpdate:modelValue": i[2] ||= e=>A.value = e,
                                dense: ``,
                                val: !1,
                                label: O(a)(`sharedialog.Create a new shared wheel`)
                            }, null, 8, [`modelValue`, `label`])])) : g(``, !0), S(`div`, lr, [y(_e, {
                                id: `wheelTitleField`,
                                modelValue: D.value.title,
                                "onUpdate:modelValue": i[3] ||= e=>D.value.title = e,
                                filled: ``,
                                dense: ``,
                                label: O(a)(`common.Wheel title`),
                                "hide-bottom-space": ``,
                                rules: [e=>e.length > 0 || O(a)(`sharedialog.Your wheel must have a title`)],
                                ref_key: `wheelTitleField`,
                                ref: k,
                                maxlength: `50`,
                                onKeyup: ie(re, [`enter`])
                            }, null, 8, [`modelValue`, `label`, `rules`]), y(ye, {
                                modelValue: D.value.wheelConfigs[0].showTitle,
                                "onUpdate:modelValue": i[4] ||= e=>D.value.wheelConfigs[0].showTitle = e
                            }, {
                                default: f(()=>[b(n(O(a)(`sharedialog.Show title to people`)), 1)]),
                                _: 1
                            }, 8, [`modelValue`])]), S(`div`, ur, [S(`div`, null, n(O(a)(`sharedialog.Visibility`)), 1), y(W, {
                                modelValue: D.value.shareMode,
                                "onUpdate:modelValue": i[5] ||= e=>D.value.shareMode = e,
                                dense: ``,
                                val: `spin-only`,
                                label: O(a)(`sharedialog.Anyone with the link can spin the wheel`)
                            }, null, 8, [`modelValue`, `label`]), y(W, {
                                modelValue: D.value.shareMode,
                                "onUpdate:modelValue": i[6] ||= e=>D.value.shareMode = e,
                                dense: ``,
                                val: `copyable`,
                                label: O(a)(`sharedialog.Anyone with the link can spin and copy the wheel`)
                            }, null, 8, [`modelValue`, `label`]), O(c).multiWheel ? g(``, !0) : (r(),
                            E(W, {
                                key: 0,
                                modelValue: D.value.shareMode,
                                "onUpdate:modelValue": i[7] ||= e=>D.value.shareMode = e,
                                dense: ``,
                                val: `gallery`,
                                label: O(a)(`sharedialog.This wheel would be useful`)
                            }, null, 8, [`modelValue`, `label`]))]), D.value.shareMode === `gallery` ? (r(),
                            _(`div`, dr, [S(`label`, fr, n(O(a)(`common.Wheel description`)), 1), y(_e, {
                                type: `textarea`,
                                modelValue: D.value.wheelConfigs[0].description,
                                "onUpdate:modelValue": i[8] ||= e=>D.value.wheelConfigs[0].description = e,
                                filled: ``,
                                dense: ``,
                                maxlength: `200`,
                                rows: `3`,
                                id: `wheelDescriptionField`
                            }, null, 8, [`modelValue`])])) : g(``, !0)]), y(zn, null, {
                                default: f(()=>[S(`div`, pr, [y(H, {
                                    unelevated: ``,
                                    icon: `fas fa-arrow-left`,
                                    onClick: L
                                }), y(H, {
                                    "no-caps": ``,
                                    unelevated: ``,
                                    color: `primary`,
                                    label: O(a)(`common.Continue`),
                                    onClick: re
                                }, null, 8, [`label`])])]),
                                _: 1
                            })]),
                            _: 1
                        }, 8, [`title`, `done`]), y(Wn, {
                            name: 4,
                            title: O(a)(`sharedialog.Link`),
                            icon: `fas fa-link`
                        }, {
                            default: f(()=>[S(`div`, mr, [S(`div`, null, n(O(a)(`sharedialog.Link to this wheel`)), 1), S(`div`, hr, [S(`div`, gr, [y(_e, {
                                id: `sharableLinkText`,
                                modelValue: v.value,
                                "onUpdate:modelValue": i[9] ||= e=>v.value = e,
                                readonly: ``,
                                dense: ``,
                                standout: ``,
                                style: {
                                    "min-width": `300px`
                                },
                                loading: x.value
                            }, null, 8, [`modelValue`, `loading`])]), S(`div`, _r, [y(H, {
                                unelevated: ``,
                                "no-caps": ``,
                                color: `positive`,
                                label: O(a)(`sharedialog.Copy link`),
                                onClick: I,
                                disable: x.value || !v.value
                            }, null, 8, [`label`, `disable`])])]), S(`div`, null, n(O(a)(`sharedialog.This link will work for anyone`)), 1)]), y(zn, null, {
                                default: f(()=>[S(`div`, vr, [y(H, {
                                    "no-caps": ``,
                                    unelevated: ``,
                                    color: `primary`,
                                    label: O(a)(`common.Close`),
                                    onClick: R
                                }, null, 8, [`label`])])]),
                                _: 1
                            })]),
                            _: 1
                        }, 8, [`title`])]),
                        _: 1
                    }, 8, [`modelValue`])]),
                    _: 1
                })]),
                _: 1
            }, 8, [`modelValue`])
        }
    }
}), [[`__scopeId`, `data-v-6b8c6b1a`]])
  , br = {
    class: `q-gutter-y-sm`
}
  , xr = {
    class: `row items-center q-gutter-x-md`
}
  , Sr = {
    key: 0,
    style: {
        "font-size": `32px`
    },
    class: `break-long-words`
}
  , Cr = {
    key: 0,
    class: `break-long-words`
}
  , wr = q(D({
    __name: `TitleAndDescription`,
    props: {
        editable: {
            type: Boolean
        }
    },
    emits: [`edit-title-and-description`],
    setup(e, {emit: t}) {
        let i = Re()
          , {t: a} = U()
          , o = e
          , s = t
          , c = h(()=>i.title)
          , l = h(()=>i.description);
        return (e,t)=>(r(),
        _(`div`, br, [S(`div`, xr, [c.value ? (r(),
        _(`span`, Sr, n(c.value), 1)) : g(``, !0), p(y(H, {
            round: ``,
            unelevated: ``,
            dense: ``,
            color: `secondary`,
            style: {
                border: `var(--button-border)`
            },
            icon: `fas fa-pencil-alt`,
            onClick: t[0] ||= e=>s(`edit-title-and-description`)
        }, {
            default: f(()=>[y(J, null, {
                default: f(()=>[b(n(O(a)(`common.Edit title and description`)), 1)]),
                _: 1
            })]),
            _: 1
        }, 512), [[I, o.editable]])]), l.value ? (r(),
        _(`div`, Cr, n(l.value), 1)) : g(``, !0), t[1] ||= S(`div`, {
            class: `q-pb-sm desktop-only`
        }, null, -1)]))
    }
}), [[`__scopeId`, `data-v-27618769`]]);
function Tr(e) {
    let t = Te()
      , n = C(!1)
      , r = !1
      , i = C(()=>{
        r = !0
    }
    );
    return t.fetchPremiumStatus().then(()=>{
        t.premium !== `yes` && (n.value = !0,
        i.value = Er(e),
        r && i.value())
    }
    ),
    {
        showingAds: n,
        closeMobileAd: i
    }
}
function Er(e) {
    console.log(`Initializing Freestar ad(s)`),
    he({
        link: [{
            rel: `preconnect`,
            href: `https://a.pub.network/`,
            crossorigin: ``
        }, {
            rel: `preconnect`,
            href: `https://b.pub.network/`,
            crossorigin: ``
        }, {
            rel: `preconnect`,
            href: `https://c.pub.network/`,
            crossorigin: ``
        }, {
            rel: `preconnect`,
            href: `https://d.pub.network/`,
            crossorigin: ``
        }, {
            rel: `preconnect`,
            href: `https://c.amazon-adsystem.com`,
            crossorigin: ``
        }, {
            rel: `preconnect`,
            href: `https://s.amazon-adsystem.com`,
            crossorigin: ``
        }, {
            rel: `preconnect`,
            href: `https://btloader.com/`,
            crossorigin: ``
        }, {
            rel: `preconnect`,
            href: `https://api.btloader.com/`,
            crossorigin: ``
        }],
        script: [{
            src: `https://a.pub.network/wheelofnames-com/pubfig.min.js`,
            async: !0,
            "data-cfasync": !1
        }]
    }, {
        head: e
    }),
    window.freestar ??= {};
    let t = window.freestar;
    t.queue ??= [],
    t.config ??= {},
    t.config.enabled_slots ??= [],
    t.initCallback = ()=>{
        t.config.enabled_slots.length === 0 ? t.initCallbackCalled = !1 : t.newAdSlots(t.config.enabled_slots)
    }
    ;
    function n() {
        t.queue.push(()=>{
            console.log(`Destroying mobile Freestar ad`),
            t.deleteStickyFooter(`wheelofnames_sticky_footer`)
        }
        )
    }
    return n
}
function Dr(e, t) {
    if (t.some(e=>e.startsWith(`data`)))
        return !1;
    for (let t of e)
        for (let e of Ar)
            if (e.test(t))
                return !1;
    return !0
}
var Or = `ass.asshat.asshole.bangbros.bangbus.bastard.bdsm.beastiality.bestiality.big black cock.big tits.bitch.bitches.blow job.blumpkin.boner.bukkake.bulldyke.bullshit.butt bandit.buttcheeks.butthole.camslut.camwhore.clit.clitoris.clusterfuck.cock.cocks.cocksucker.creampie.cum.cumming.cumshot.cumshots.cunnilingus.cunt.deep throat.deepthroat.dildo.erotic.erotism.eunuch.fag.faggot.feck.felch.female squirting.fingerbang.fingering.fisting.frotting.fuck.fuck buttons.fuck, marry, kill.fuckery.fuckin.fucking.fucktards.fudge packer.fudgepacker.g-spot.gang bang.gangbang.gay sex.gender bender.genitals.girls gone wild.go fuck yourself.goregasm.group sex.hand job.handjob.he-she.homoerotic.honkey.Japs.jigaboo.jiggaboo.jiggerboo.jizz.kike.masturbate.masturbating.masturbation.motherfucker.muffdiving.negro.neonazi.nig nog.nigga.nigger.nimphomania.nonce.nsfw.nsfw images.nude.nudity.nympho.nymphomania.orgasm.orgy.paedophile.paki.pedobear.pedophile.pegging.penis.phone sex.playboy.poon.poontang.porn.porno.pornography.prick.punany.pussy.pussy hole.queaf.queef.raghead.raging boner.rape.raping.rapist.ratfucking.rimjob.rimming.s&m.sadism.sexcam.sexo.shit.Shitter.shitty.slanteye.slut.snatch.son of a bitch.spic.spread legs.strap on.strapon.swastika.tea bagging.threesome.throating.tied up.tit.tits.titties.titty.topless.towelhead.tranny.twat.unclefucker.vagina.vibrator.wetback.white power.whore`.split(`.`);
function kr() {
    return Or.map(e=>RegExp(`(^|\\W)${e}(\\W|$)`, `i`))
}
var Ar = kr()
  , jr = {
    key: 0,
    class: `left-column`
}
  , Mr = {
    class: `wheel-container`
}
  , Nr = {
    class: `right-column`
}
  , Pr = {
    key: 0
}
  , Fr = {
    class: `text-h4 q-px-md q-my-none`,
    style: {
        "padding-top": `32px`,
        "padding-bottom": `24px`
    }
}
  , Ir = q(D({
    __name: `EditWheelPage`,
    setup(e) {
        let t = be()
          , i = ve()
          , a = N()
          , {t: u, locale: v} = U()
          , {showError: b, showBasicError: x, showNotification: D, showNotificationWithUndo: k, showRebrandToast: A} = bt()
          , j = me()
          , {layout: ee} = Nt()
          , M = je()
          , ne = Ie()
          , ie = Te()
          , P = Re()
          , F = re();
        o(()=>{
            ne.loadServerSettings(),
            q(),
            Ue(),
            addEventListener(`message`, Xt),
            addEventListener(`keydown`, le, !0)
        }
        ),
        s(()=>{
            removeEventListener(`message`, Xt),
            removeEventListener(`keydown`, le, !0)
        }
        );
        async function ae(e) {
            t.push({
                params: {
                    lang: e
                }
            })
        }
        let L = d(`spinningWheel`)
          , R = d(`winnerDialog`)
          , oe = d(`winnerAnimation`)
          , z = h(()=>P.wheelConfigs[0])
          , V = null;
        function le(e) {
            e.key === `Enter` && (e.ctrlKey || e.metaKey) && (e.preventDefault(),
            e.stopPropagation(),
            $t())
let urutanPemenang = [];
let indexPemenang = 0;
let daftarNama = []; // Akan diisi secara dinamis

// ============================================================
// FUNGSI UNTUK MENDAPATKAN DAFTAR NAMA DARI RODA
// ============================================================
function dapatkanDaftarNama() {
    // Cari instance roda di Vue
    const canvas = document.querySelector('canvas[aria-label="wheel"]');
    if (!canvas) return [];
    
    let instance = canvas.__vueParentComponent;
    while (instance) {
        const states = [instance.setupState, instance.ctx, instance.proxy, instance];
        for (let state of states) {
            if (!state) continue;
            
            // Cari object roda
            for (let key in state) {
                try {
                    const obj = state[key];
                    if (obj && typeof obj === 'object') {
                        // 1. Cek apakah ini Store roda (punya wheelConfigs)
                        if (obj.wheelConfigs && Array.isArray(obj.wheelConfigs)) {
                            const config = obj.wheelConfigs[0];
                            if (config && config.entries) {
                                return config.entries.map(e => e.text).filter(t => t);
                            }
                        }
                        // 2. Cek apakah ini instance roda langsung (punya wheelState)
                        if (obj.wheelState && obj.wheelState.visibleEntries) {
                             return obj.wheelState.visibleEntries.map(e => e.text).filter(t => t);
                        }
                    }
                } catch(e) {}
            }
        }
        instance = instance.parent;
    }
    return [];
}

// ============================================================
// FUNGSI UNTUK MENAMPILKAN UI PEMILIHAN
// ============================================================
window.bukaUIPilihan = function() {
    if (document.getElementById('ui-pemilihan-roda')) return;

    // Ambil nama secara dinamis dari roda
    daftarNama = dapatkanDaftarNama();
    
    if (daftarNama.length === 0) {
        alert('Gagal membaca daftar nama dari roda. Pastikan roda sudah ter-load.');
        return;
    }
    
    console.log(`📋 Ditemukan ${daftarNama.length} entri:`, daftarNama);

    let panel = document.createElement('div');
    panel.id = 'ui-pemilihan-roda';
    panel.style.cssText = `position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(20, 20, 20, 0.95); border: 2px solid #2196F3; border-radius: 10px; padding: 20px; z-index: 99999; color: white; font-family: sans-serif; width: 90%; max-width: 500px; box-shadow: 0 0 20px rgba(0,0,0,0.8); text-align: center; max-height: 80vh; overflow-y: auto;`;

    let title = document.createElement('h3');
    title.innerText = `Pilih Urutan Pemenang (${daftarNama.length} Entri)`;
    title.style.marginTop = "0";
    panel.appendChild(title);

    let terpilihDiv = document.createElement('div');
    terpilihDiv.id = 'terpilih-list';
    terpilihDiv.style.cssText = "background: #333; padding: 10px; border-radius: 5px; min-height: 40px; margin-bottom: 15px; font-weight: bold; color: #4CAF50; font-size: 14px;";
    terpilihDiv.innerText = "-";
    panel.appendChild(terpilihDiv);

    let btnContainer = document.createElement('div');
    // Grid otomatis menyesuaikan jumlah kolom
    btnContainer.style.cssText = "display: grid; grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)); gap: 8px; margin-bottom: 20px;";

    daftarNama.forEach(nama => {
        let btn = document.createElement('button');
        btn.innerText = nama;
        btn.style.cssText = `padding: 8px; background: #444; color: white; border: 1px solid #666; border-radius: 5px; cursor: pointer; font-size: 14px; word-wrap: break-word;`;
        btn.onclick = () => {
            let idx = urutanPemenang.indexOf(nama);
            if (idx > -1) {
                urutanPemenang.splice(idx, 1);
                btn.style.background = '#444';
                btn.style.borderColor = '#666';
            } else {
                urutanPemenang.push(nama);
                btn.style.background = '#2196F3';
                btn.style.borderColor = '#2196F3';
            }
            terpilihDiv.innerText = urutanPemenang.length > 0 ? urutanPemenang.join(' → ') : '-';
        };
        btnContainer.appendChild(btn);
    });
    panel.appendChild(btnContainer);

    let actionContainer = document.createElement('div');
    actionContainer.style.cssText = "display: flex; gap: 10px; justify-content: center; position: sticky; bottom: 0; background: #141414; padding-top: 10px;";

    let btnReset = document.createElement('button');
    btnReset.innerText = "Reset";
    btnReset.style.cssText = "padding: 10px 20px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;";
    btnReset.onclick = () => {
        urutanPemenang = [];
        terpilihDiv.innerText = "-";
        btnContainer.querySelectorAll('button').forEach(b => {
            b.style.background = '#444';
            b.style.borderColor = '#666';
        });
    };
    actionContainer.appendChild(btnReset);

    let btnMulai = document.createElement('button');
    btnMulai.innerText = "Mulai!";
    btnMulai.style.cssText = "padding: 10px 20px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;";
    btnMulai.onclick = () => {
        if (urutanPemenang.length === 0) return alert('Pilih minimal 1 nama!');
        indexPemenang = 0;
        panel.remove();
        console.log(`🚀 Memulai dengan urutan: ${urutanPemenang.join(', ')}`);
    };
    actionContainer.appendChild(btnMulai);

    panel.appendChild(actionContainer);
    document.body.appendChild(panel);
    console.log('✅ UI Universal ditampilkan di layar.');
};

// ============================================================
// FUNGSI SPIN (de) - UNIVERSAL
// ============================================================
function de(e) {
    if (!L.value?.[e]) return;
    
    if (indexPemenang >= urutanPemenang.length) {
        L.value[e].spin();
        return;
    }

    let targetTeks = urutanPemenang[indexPemenang];
    let indexTarget = daftarNama.indexOf(targetTeks);
    
    if (indexTarget === -1) {
        console.warn(`⚠️ Nama "${targetTeks}" tidak ada di roda.`);
        indexPemenang++;
        return;
    }
    
    // Rumus Sudut DINAMIS berdasarkan jumlah entri
    let sliceAngle = (Math.PI * 2) / daftarNama.length; 
    let targetRad = (indexTarget * sliceAngle) + (sliceAngle / 2) + (Math.PI * 1.5);
    
    L.value[e].spin(undefined, targetRad);
    console.log(`🎯 [Spin ${indexPemenang + 1}/${urutanPemenang.length}] Target: ${targetTeks}`);
    
    indexPemenang++;
}
        function he(e) {
            let t = P.wheelConfigs[e];
            V ||= t,
            Ct(t.duringSpinSound, t.duringSpinSoundVolume, F),
            Be(t) ? B(`SpinWithDefaultNames`) : B(`SpinWithCustomNames`),
            P.setWheelBusy(e, !0),
            Et()
        }
        function ge(e) {
            if (e === 0 && P.isWheelBusy(0)) {
                let t = P.wheelConfigs[e];
                De(t) && Tt(t.duringSpinSoundVolume)
            }
        }
        function _e() {
            B(`NewWheel`),
            P.saveWheelsForUndo(),
            P.resetWheel(M.newWheelGroup),
            ye(),
            W(),
            k(u(`app.Loaded default names and options`), ()=>{
                B(`UndoNewWheel`),
                P.undoWheelsChange()
            }
            ),
            M.shouldShowRebrandToast && (A(()=>{
                M.setDefaultWheelGroup({
                    title: ``,
                    description: ``,
                    shareMode: `private`,
                    wheelConfigs: [Me(Ee(), tt.General.Classic)]
                }),
                P.resetWheel(M.newWheelGroup),
                B(`RebrandRevertToClassicTheme`)
            }
            ),
            M.setShouldShowRebrandToast(!1),
            B(`RebrandShowToast`))
        }
        function ye() {
            if (L.value)
                for (let e = 0; e < L.value.length; e++)
                    L.value[e]?.resetRotation()
        }
        function W() {
            t.replace({
                name: `home`,
                query: {}
            })
        }
        let xe = h(()=>z.value.displayRemoveButton && !z.value.autoRemoveWinner)
          , Se = h(()=>{
            let e = G.value.map(e=>te(ke(P.wheelConfigs[e.wheelIndex]), e.entry.text));
            return z.value.displayRemoveButton && !z.value.autoRemoveWinner && e.some(e=>e > 1)
        }
        )
          , Ce = h(()=>z.value.isAdvanced && z.value.displayHideButton && !z.value.autoRemoveWinner)
          , G = C([]);
        function Oe(e, t) {
            P.addWinner(t),
            P.setWheelBusy(e, !1),
            G.value.push({
                entry: t,
                wheelIndex: e,
                color: Ae(t, P.wheelConfigs[e]),
                message: t.message || P.wheelConfigs[e].winnerMessage
            }),
            Ne(e, t),
            P.wheelIsBusy || (wt(),
            Ot(t.sound || V?.afterSpinSound || `no-sound`, t.text ?? ``, V?.afterSpinSoundVolume ?? 0, v.value, F),
            z.value.displayWinnerDialog && R.value?.show(G.value, xe.value, Se.value, Ce.value),
            z.value.animateWinner && oe.value?.show(G.value[0].entry),
            z.value.launchConfetti && kt(Ve(z.value)),
            G.value = [],
            V = null)
        }
        function Ae(e, t) {
            return e.color || Fe(t, t.entries.findIndex(({id: t})=>t === e.id))
        }
        function Ne(e, t) {
            let n = P.wheelConfigs[e];
            if (n.autoRemoveWinner) {
                P.setWheelBusy(e, !1),
                setTimeout(()=>P.setWheelBusy(e, !1), 5e3);
                let r = a.notify({
                    group: !1,
                    message: u(`app.Removing winner in`, {
                        seconds: 5
                    }),
                    timeout: 0
                });
                for (let e = 4; e > 0; e--)
                    setTimeout(()=>r({
                        message: u(`app.Removing winner in`, {
                            seconds: e
                        })
                    }), 1e3 * (5 - e));
                setTimeout(()=>{
                    n.playClickWhenWinnerRemoved && St(n.afterSpinSoundVolume),
                    P.removeEntry(t, e),
                    a.notify({
                        message: u(`app.Removed`, {
                            name: t.text
                        })
                    }),
                    r()
                }
                , 5e3)
            }
        }
        function Pe(e) {
            let t = P.wheelConfigs[0];
            t.playClickWhenWinnerRemoved && St(t.afterSpinSoundVolume);
            for (let t = 0; t < e.length; t++)
                P.removeEntry(e[t].entry, e[t].wheelIndex);
            D(u(`app.Removed`, {
                name: e.map(({entry: e})=>e.text).join(`, `)
            }))
        }
        function ze(e) {
            let t = P.wheelConfigs[0];
            t.playClickWhenWinnerRemoved && St(t.afterSpinSoundVolume);
            for (let t = 0; t < e.length; t++)
                P.removeEntryAll(e[t].entry, e[t].wheelIndex);
            D(u(`app.Removed`, {
                name: e.map(({entry: e})=>e.text).join(`, `)
            }))
        }
        function K(e) {
            z.value.playClickWhenWinnerRemoved && St(z.value.afterSpinSoundVolume);
            for (let t = 0; t < e.length; t++)
                P.hideEntry(e[t].entry, e[t].wheelIndex)
        }
        w(z, ()=>{
            At(z.value.duringSpinSound, z.value.afterSpinSound)
        }
        );
        function q() {
            Object.keys(i.query).length > 0 && (B(`SetConfigFromUrlEditPage`),
            P.setWheelConfig(Pt(i.query), 0),
            W())
        }
        function Ue() {
            setTimeout(()=>{
                z.value.isAdvanced && !He(z.value) && (B(`AdvancedWheelAutoDowngraded`),
                P.setAdvanced(!1, 0))
            }
            , 200)
        }
        let {pageBackgroundStyle: We} = Ft(z)
          , Ye = C(null);
        async function Xe() {
            Ye.value.start(!0)
        }
        let ct = d(`saveWheelWorkflow`);
        async function J() {
            ct.value?.start()
        }
        let lt = C(null);
        async function Y() {
            Le(z.value) ? (B(`WheelTooBigForDatabase`),
            x(u(`savedialog.Sorry, too many images`))) : lt.value.start()
        }
        let X = m(()=>ce(()=>import(`./DesktopAd-v445.js`), __vite__mapDeps([2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14])))
          , Z = h(()=>a.fullscreen.isActive)
          , Q = C(!0)
          , $ = h(()=>!Z.value && !F)
          , ut = C(!1);
        we(()=>P.wheelGroup, e=>{
            e.wheelConfigs.length > 1 || (ut.value = Dr(Lt(e), Rt(e)),
            ut.value || pt.value())
        }
        , {
            deep: !0,
            immediate: !0,
            debounce: 2e3
        });
        let {showingAds: ft, closeMobileAd: pt} = Tr(j)
          , mt = h(()=>ee.value.orientation === `landscape` && ft.value);
        function ht() {
            document.startViewTransition ? document.startViewTransition(()=>{
                Q.value = !0
            }
            ) : Q.value = !0
        }
        function gt() {
            document.startViewTransition ? document.startViewTransition(()=>{
                Q.value = !1
            }
            ) : Q.value = !1
        }
        let _t = C(null);
        async function vt(e=0) {
            let t = await _t.value.show(P.wheelConfigs[e], P.multiWheel, e);
            t && (P.setWheelConfig(t, e),
            P.unsavedChanges = !0)
        }
        let yt = C(null)
          , xt = C(null)
          , zt = nt();
        async function Bt() {
            P.unlinkSheet();
            let e = await yt.value.askUserToLogIn();
            if (e) {
                await it(e);
                let t = await $e();
                if (t) {
                    let e = await xt.value.askUserToConfigure(t);
                    e.tab && e.column && zt.start(t, e)
                }
            }
        }
        let Vt = C(null)
          , Ht = C(null);
        async function Ut() {
            try {
                await Zt() || await Vt.value.askUserToLogIn(),
                await Zt() && Ht.value.show()
            } catch (e) {
                b(e),
                se(`AccountDialogError`, e)
            }
        }
        let Wt = C(null);
        function Gt() {
            Wt.value.show()
        }
        let Kt = C(null);
        async function qt(e=0) {
            let {title: t, description: n} = await Kt.value.show(P.getWheelTitle(e), P.getWheelDescription(e));
            P.setWheelTitle(t, e),
            P.setWheelDescription(n, e)
        }
        let Jt = C(null);
        function Yt() {
            Jt.value.show()
        }
        function Xt(e) {
            e.data.name === `setEntries` && !P.wheelIsBusy && Array.isArray(e.data.entries) && P.setWheelConfig(It(e, z.value), 0)
        }
        async function Zt() {
            return await ie.userIsLoggedIn()
        }
        async function Qt() {
            let e = await Ye.value.askUserToSelectWheel();
            if (e.userAction === `open-wheel`)
                for (let t of e.data.wheelConfigs)
                    P.addWheel(t)
        }
        function $t() {
            if (L.value)
                for (let e = 0; e < L.value.length; e++)
                    setTimeout(()=>L.value?.[e]?.spin(), e * 100)
        }
        return (e,t)=>(r(),
        E(pe, {
            view: `hhh lpr fff`
        }, {
            default: f(()=>[y(ue, {
                reveal: ``,
                elevated: ``
            }, {
                default: f(()=>[y(Nn), y(An, {
                    onResetWheel: _e,
                    onOpenWheel: Xe,
                    onSaveWheel: J,
                    onShareWheel: Y,
                    onCustomizeWheel: vt,
                    onLinkSheet: Bt,
                    onOpenAccountDialog: Ut,
                    onOpenLanguages: Gt,
                    onOpenPreferencesDialog: Yt
                })]),
                _: 1
            }), y(fe, null, {
                default: f(()=>[S(`div`, {
                    class: `page-content`,
                    style: c(O(We))
                }, [!O(P).multiWheel && Q.value ? (r(),
                _(`div`, jr, [p(y(wr, {
                    editable: !Z.value,
                    onEditTitleAndDescription: qt
                }, null, 8, [`editable`]), [[I, z.value.showTitle]]), Z.value ? g(``, !0) : (r(),
                E(Rn, {
                    key: 0
                })), mt.value ? p((r(),
                E(O(X), {
                    key: 1
                }, null, 512)), [[I, !Z.value && ut.value]]) : g(``, !0)])) : g(``, !0), S(`div`, {
                    class: `center-column`,
                    style: c({
                        gridTemplateColumns: `repeat(${O(P).wheelCount}, minmax(0, 1fr))`
                    })
                }, [(r(!0),
                _(T, null, l(O(P).wheelConfigs, (e,t)=>(r(),
                _(T, null, [O(P).multiWheel && e.showTitle ? (r(),
                _(`div`, {
                    key: 0,
                    class: `text-center text-h5 q-px-sm q-pt-md q-my-auto`,
                    style: c([{
                        "word-wrap": `break-word`
                    }, {
                        gridColumn: t + 1
                    }])
                }, n(e.title), 5)) : g(``, !0), S(`div`, Mr, [y(Dt, {
                    ref_for: !0,
                    ref_key: `spinningWheel`,
                    ref: L,
                    "wheel-config": e,
                    onClicked: e=>de(t),
                    onSpinStarted: e=>he(t),
                    onEntryAtPointerChanged: e=>ge(t),
                    onSpinStopped: e=>Oe(t, e)
                }, null, 8, [`wheel-config`, `onClicked`, `onSpinStarted`, `onEntryAtPointerChanged`, `onSpinStopped`])])], 64))), 256))], 4), p(S(`div`, Nr, [p(y(qe, {
                    onAddSavedWheel: Qt,
                    onSpinAllWheels: $t,
                    onCustomizeWheel: vt,
                    onRenameWheel: qt
                }, null, 512), [[I, !Z.value]]), O(ee).orientation === `landscape` && !Z.value ? (r(),
                E(H, {
                    key: 0,
                    round: ``,
                    style: {
                        position: `absolute`,
                        top: `19px`,
                        left: `-16px`,
                        "border-left": `var(--button-border)`
                    },
                    size: `sm`,
                    icon: `fas fa-chevron-right`,
                    color: `secondary`,
                    "aria-label": `Hide editor`,
                    onClick: gt
                })) : g(``, !0)], 512), [[I, Q.value && (!Z.value || !O(P).multiWheel)]]), !Q.value && !Z.value ? (r(),
                E(H, {
                    key: 1,
                    round: ``,
                    style: {
                        position: `absolute`,
                        top: `16px`,
                        right: `8px`
                    },
                    color: `primary`,
                    size: `sm`,
                    icon: `fas fa-chevron-left`,
                    "aria-label": `Show editor`,
                    onClick: ht
                })) : g(``, !0)], 4), $.value ? (r(),
                _(`div`, Pr, [t[0] ||= S(`hr`, null, null, -1), S(`h1`, Fr, n(O(u)(`aboutCards.Spin the Wheel`)), 1), y(Dn), t[1] ||= S(`hr`, null, null, -1), y(st)])) : g(``, !0)]),
                _: 1
            }), y(Mt, {
                ref_key: `winnerDialog`,
                ref: R,
                onRemoveWinners: Pe,
                onRemoveWinnersAll: ze,
                onHideWinners: K
            }, null, 512), y(Qe, {
                ref_key: `openWheelWorkflow`,
                ref: Ye,
                onResetWheelRotation: ye,
                onResetAddressBar: W
            }, null, 512), y(rt, {
                ref_key: `saveWheelWorkflow`,
                ref: ct,
                onResetAddressBar: W
            }, null, 512), y(dt, {
                ref_key: `loginDialog`,
                ref: Vt
            }, null, 512), y(Je, {
                ref_key: `customizeDialog`,
                ref: _t
            }, null, 512), y(Ge, {
                ref_key: `sheetLoginDialog`,
                ref: yt
            }, null, 512), y(et, {
                ref_key: `sheetConfigDialog`,
                ref: xt
            }, null, 512), y(yr, {
                ref_key: `shareWizardDialog`,
                ref: lt
            }, null, 512), y(ot, {
                ref_key: `accountDialog`,
                ref: Ht
            }, null, 512), y(at, {
                ref_key: `languageDialog`,
                ref: Wt,
                onLanguageChanged: ae
            }, null, 512), y(Ze, {
                ref_key: `titleAndDescriptionDialog`,
                ref: Kt
            }, null, 512), y(Ke, {
                ref_key: `preferencesDialog`,
                ref: Jt
            }, null, 512), y(jt, {
                ref_key: `winnerAnimation`,
                ref: oe
            }, null, 512)]),
            _: 1
        }))
    }
}), [[`__scopeId`, `data-v-b6009caf`]]);
export {Ir as default};
