import {
  j as n,
  q as w,
  M as bt,
  r,
  X as we,
  L as Re,
  S as er,
  l as tr,
  B as at,
  D as rr,
  a as Pe,
  t as oe,
  m as nr,
  p as $t,
  A as Z,
  n as le,
  o as sr,
  v as yt,
  w as Nt,
  I as ar,
  x as ir,
  C as Be,
  y as lr,
  z as or,
  c as it,
  T as dr,
  E as jt,
  F as Mt,
  G as wt,
  H as lt,
  J as ur,
  K as cr,
  N as fr,
  O as hr,
} from "./index-DiAC0dxW.js";
const mr = w.div`
  padding: ${(e) => (e.$dimension === "s" ? "10px 12px" : "12px 16px")};

  ${(e) => e.$menuActionsPanelCssMixin}
`,
  xr = ({ dimension: e, menuActionsPanelCssMixin: t, ...i }) =>
    n.jsx(mr, { ...i, $dimension: e, $menuActionsPanelCssMixin: t });
w.span`
  color: var(--admiral-color-Primary_Primary60Main, ${(e) => e.theme.color["Primary/Primary 60 Main"]});
`;
w.div`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
w(bt)`
  color: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
  pointer-events: none;

  &&[data-disabled='true'] {
    background-color: var(--admiral-color-Special_ElevatedBG, ${(e) => e.theme.color["Special/Elevated BG"]});
    color: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
    && *[fill^='#'] {
      fill: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
    }
  }
`;
function pr(e, t) {
  let i = setTimeout(() => {});
  return function (...a) {
    (clearTimeout(i), (i = setTimeout(() => e.apply(a), t)));
  };
}
const gr = w.div`
  display: flex;
  & > button {
    margin-left: 8px;
  }
  [data-simple='true'] & {
    margin-left: 20px;
  }
`,
  ot = () => ({}),
  vr = r.memo(
    ({
      dimension: e,
      localeBackwardText: t,
      localeForwardText: i,
      leftButtonPropsConfig: a = ot,
      rightButtonPropsConfig: d = ot,
      onChange: h,
      page: m,
      pageSize: c,
      totalPages: y,
    }) => {
      const x = we() || Re,
        { backwardText: N, forwardText: j } =
          x.locales[x.currentLocale].paginationOne,
        b = t || N,
        R = i || j,
        g = m === 1,
        f = m === y,
        s = r.useCallback(() => {
          h({ page: m + 1, pageSize: c });
        }, [m, c, h]),
        p = r.useCallback(() => {
          h({ page: m - 1, pageSize: c });
        }, [m, c, h]),
        v = {
          appearance: "tertiary",
          dimension: e,
          iconStart: n.jsx(er, {}),
          displayAsSquare: !0,
          "aria-label": b,
          disabled: g,
          onClick: p,
        },
        o = {
          appearance: "tertiary",
          dimension: e,
          iconStart: n.jsx(tr, {}),
          displayAsSquare: !0,
          "aria-label": R,
          disabled: f,
          onClick: s,
        };
      return n.jsxs(gr, {
        children: [n.jsx(at, { ...v, ...a(v) }), n.jsx(at, { ...o, ...d(o) })],
      });
    },
  ),
  br = w.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: ${(e) => (e.$dimension === "s" ? 32 : 40)}px;
  padding: 10px 12px;
  border: 2px solid transparent;
  border-radius: var(--admiral-border-radius-Medium, ${(e) => nr(e.theme.shape)});
  appearance: none;
  -webkit-tap-highlight-color: transparent;
  background-color: transparent;
  ${oe["Body/Body 2 Long"]}
  color: var(--admiral-color-Neutral_Neutral90, ${(e) => e.theme.color["Neutral/Neutral 90"]});
  & *[fill^='#'] {
    fill: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
  }
  & > span {
    min-width: 20px;
  }

  &:hover {
    cursor: pointer;
    & *[fill^='#'] {
      fill: var(--admiral-color-Primary_Primary70, ${(e) => e.theme.color["Primary/Primary 70"]});
    }
  }

  &:active {
    & *[fill^='#'] {
      fill: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
    }
  }

  &:focus-visible {
    outline: none;
    border-color: var(--admiral-color-Primary_Primary60Main, ${(e) => e.theme.color["Primary/Primary 60 Main"]});
  }

  &:disabled {
    cursor: not-allowed;
    color: var(--admiral-color-Neutral_Neutral30, ${(e) => e.theme.color["Neutral/Neutral 30"]});
    & *[fill^='#'] {
      fill: var(--admiral-color-Neutral_Neutral30, ${(e) => e.theme.color["Neutral/Neutral 30"]});
    }
  }
`,
  $r = w.div`
  width: 20px;
  height: 20px;
`,
  Rt = r.forwardRef(
    (
      {
        children: e,
        disabled: t = !1,
        dimension: i = "m",
        options: a,
        selected: d,
        onSelectItem: h = () => {},
        active: m,
        onActivateItem: c = () => {},
        menuMaxHeight: y,
        dropContainerCssMixin: x,
        dropContainerClassName: N,
        dropContainerStyle: j,
        menuWidth: b,
        dropMenuDataAttributes: R,
        className: g = "",
        isVisible: f,
        onVisibilityChange: s,
        onClickOutside: p,
        onClick: v,
        renderTopPanel: o,
        renderBottomPanel: u,
        onForwardCycleApprove: M,
        onBackwardCycleApprove: E,
        ...C
      },
      q,
    ) => {
      const Q = {
          ...R,
          renderTopPanel: o,
          renderBottomPanel: u,
          isVisible: f,
          onVisibilityChange: s,
          onClickOutside: p,
          selected: d,
          onSelectItem: h,
          active: m,
          onActivateItem: c,
          menuMaxHeight: y,
          menuWidth: b,
          dropContainerCssMixin: x,
          dropContainerClassName: N,
          dropContainerStyle: j,
          onForwardCycleApprove: M,
          onBackwardCycleApprove: E,
        },
        A = r.useMemo(
          () =>
            a.map((S) => {
              const W = S.toString();
              return {
                id: W,
                render: (B) =>
                  r.createElement(bt, { dimension: "s", ...B, key: W }, S),
              };
            }),
          [a],
        );
      return n.jsx(rr, {
        ...Q,
        items: A,
        dimension: "s",
        virtualScroll: { itemHeight: "auto" },
        alignSelf: b ? "flex-end" : "stretch",
        disabled: t,
        renderContentProp: ({
          buttonRef: S,
          handleKeyDown: W,
          handleClick: B,
          statusIcon: _,
          menuState: K,
        }) =>
          n.jsxs(br, {
            ...C,
            $dimension: i,
            ref: Pe(q, S),
            disabled: t,
            $menuOpened: K,
            onKeyDown: W,
            onClick: v || B,
            "aria-expanded": K,
            type: "button",
            className: g,
            children: [
              n.jsx("span", { children: e }),
              n.jsx($r, { children: _ }),
            ],
          }),
      });
    },
  ),
  yr = r.memo(
    ({
      pageSize: e,
      pageSizes: t,
      pageSizeSelectDisabled: i,
      localeLabel: a,
      dimension: d,
      totalItems: h,
      onChange: m,
      dropMaxHeight: c,
      menuWidth: y,
      pageSizeDropContainerStyle: x,
      dropContainerCssMixin: N,
      ...j
    }) => {
      const b = we() || Re,
        { pageSizeSelectLabel: R } = b.locales[b.currentLocale].paginationOne,
        g = a || R,
        f = $t(j);
      return n.jsx(Rt, {
        dimension: d,
        options: t,
        selected: e.toString(),
        onSelectItem: (p) => {
          const v = Number.parseInt(p, 10);
          m({ page: 1, pageSize: v });
        },
        disabled: i,
        "aria-label": g(e, h),
        menuMaxHeight: (x == null ? void 0 : x.menuMaxHeight) || c,
        menuWidth: (x == null ? void 0 : x.menuWidth) || y,
        dropContainerCssMixin:
          (x == null ? void 0 : x.dropContainerCssMixin) ||
          ((s = N),
          Z`
  width: auto;
  min-width: 68px;

  ${s};
`),
        dropContainerClassName: x == null ? void 0 : x.dropContainerClassName,
        dropContainerStyle: x == null ? void 0 : x.dropContainerStyle,
        dropMenuDataAttributes: f,
        className: "records-per-page-with-dropdown",
        children: e,
      });
      var s;
    },
  ),
  Nr = r.memo(
    r.forwardRef(
      (
        {
          dimension: e,
          page: t,
          pageSize: i,
          totalPages: a,
          activePageNumber: d,
          setActivePageNumber: h,
          setMenuVisible: m,
          onChange: c,
        },
        y,
      ) => {
        const [x, N] = r.useState(t.toString()),
          j = r.useRef(null);
        (r.useEffect(() => {
          var f, s;
          ((f = j.current) == null || f.select(),
            (s = j.current) == null || s.focus());
        }, []),
          r.useEffect(() => {
            d && x !== d && N(d);
          }, [d]));
        const b = r.useCallback(
            (f) => {
              if (f === "") return t;
              const s = Number.parseInt(f, 10);
              return Number.isNaN(s) || s < 1 ? 1 : s > a ? a : s;
            },
            [t, a],
          ),
          R = r.useCallback(
            (f) => {
              let s = f.target.value;
              ((s = s.replace(/\D/g, "")), N(s), h(b(s).toString()));
            },
            [b],
          ),
          g = r.useCallback(
            (f) => {
              var p;
              const s = le.getCode(f);
              if (s === le.Enter) {
                m(!1);
                const v = b(x);
                (c({ page: v, pageSize: i }), h(v.toString()));
              } else
                s === le.ArrowDown || s === le.ArrowUp
                  ? (p = j.current) == null || p.blur()
                  : s === le.Escape && (m(!1), h(t.toString()));
            },
            [x, c, t, i],
          );
        return n.jsx(xr, {
          dimension: e,
          children: n.jsx(sr, {
            ref: Pe(y, j),
            dimension: "s",
            value: x,
            onChange: R,
            onKeyDown: g,
          }),
        });
      },
    ),
  ),
  jr = (e, t) => Z`
  width: auto;
  min-width: ${t ? 80 : 68}px;

  ${e};
`,
  Mr = r.memo(
    ({
      page: e,
      pageSize: t,
      pageSelectDisabled: i,
      totalPages: a,
      localeLabel: d,
      dimension: h,
      onChange: m,
      dropMaxHeight: c,
      menuWidth: y,
      pageNumberDropContainerStyle: x,
      dropContainerCssMixin: N,
      showPageNumberInput: j,
      ...b
    }) => {
      const R = we() || Re,
        { pageSelectLabel: g } = R.locales[R.currentLocale].paginationOne,
        f = d || g,
        [s, p] = r.useState(!1),
        [v, o] = r.useState(e.toString()),
        u = r.useRef(null),
        M = $t(b),
        E = r.useMemo(() => Array.from({ length: a }, (B, _) => _ + 1), [a]),
        C = r.useMemo(() => e.toString(), [e]);
      r.useEffect(() => {
        o(e.toString());
      }, [e]);
      const q = r.useCallback((B) => {
          B && o(B);
        }, []),
        Q = r.useCallback(
          (B) => {
            const _ = Number.parseInt(B, 10);
            (m({ page: _, pageSize: t }), p(!1));
          },
          [m, t],
        ),
        A = r.useCallback(() => {
          (o(C), p(!1));
        }, [C]),
        S = r.useCallback(() => {
          s ? (o(C), p(!1)) : p(!0);
        }, [s, C]),
        W = r.useCallback(() => {
          var B;
          return ((B = u.current) == null || B.focus(), !1);
        }, []);
      return n.jsx(Rt, {
        dimension: h,
        options: E,
        selected: C,
        onSelectItem: Q,
        active: v,
        onActivateItem: q,
        disabled: i,
        "aria-label": f(e, a),
        menuMaxHeight: (x == null ? void 0 : x.menuMaxHeight) || c,
        dropContainerCssMixin:
          (x == null ? void 0 : x.dropContainerCssMixin) || jr(N, j),
        dropContainerClassName: x == null ? void 0 : x.dropContainerClassName,
        dropContainerStyle: x == null ? void 0 : x.dropContainerStyle,
        menuWidth: (x == null ? void 0 : x.menuWidth) || y,
        dropMenuDataAttributes: M,
        className: "current-page-number-with-dropdown",
        isVisible: s,
        onVisibilityChange: p,
        onClickOutside: A,
        onClick: S,
        onForwardCycleApprove: W,
        onBackwardCycleApprove: W,
        renderTopPanel: j
          ? ({ dimension: B = "s" }) =>
              n.jsx(Nr, {
                ref: u,
                dimension: B,
                page: e,
                pageSize: t,
                totalPages: a,
                activePageNumber: v,
                setActivePageNumber: o,
                setMenuVisible: p,
                onChange: m,
              })
          : void 0,
        children: e,
      });
    },
  ),
  Pt = w.div`
  display: flex;
  align-items: center;
  ${oe["Body/Body 2 Long"]}
  white-space: nowrap;
  user-select: none;
  min-width: 696px;
  justify-content: space-between;
  color: var(--admiral-color-Neutral_Neutral90, ${(e) => e.theme.color["Neutral/Neutral 90"]});
`,
  wr = w(Pt)`
  min-width: auto;
`,
  dt = w.div`
  display: flex;
  align-items: center;
`,
  ut = w.div`
  width: 1px;
  height: 24px;
  background-color: var(--admiral-color-Neutral_Neutral20, ${(e) => e.theme.color["Neutral/Neutral 20"]});
`,
  Rr = w.span`
  margin: 0 4px;
  min-width: 112px;
`,
  ct = w.div`
  min-width: 172px;
  margin: 0 12px;
  [data-simple='true'] & {
    margin: 0;
  }
`,
  kt = ({
    dimension: e = "m",
    page: t,
    pageSize: i,
    pageSizes: a,
    totalItems: d,
    pageSelectDisabled: h = !1,
    pageSizeSelectDisabled: m = !1,
    onChange: c,
    simple: y = !1,
    menuWidth: x,
    dropMaxHeight: N = "",
    dropContainerCssMixin: j,
    pageSizeDropContainerStyle: b,
    pageNumberDropContainerStyle: R,
    locale: g,
    showPageNumberInput: f = !1,
    leftButtonPropsConfig: s,
    rightButtonPropsConfig: p,
    ...v
  }) => {
    const o = we() || Re,
      {
        itemsPerPageText: u,
        itemRangeText: M,
        pageRangeText: E,
      } = o.locales[o.currentLocale].paginationOne,
      C = (g == null ? void 0 : g.itemsPerPageText) || u,
      q = (g == null ? void 0 : g.itemRangeText) || M,
      Q = (g == null ? void 0 : g.pageRangeText) || E,
      A = i > 0 ? i : 1,
      S = r.useMemo(() => Math.max(Math.ceil(d / A), 1), [d, A]),
      [W, B] = r.useMemo(
        () => [Math.min(i * (t - 1) + 1, d), Math.min(t * i, d)],
        [t, i, d],
      ),
      _ = () =>
        n.jsx(vr, {
          dimension: e,
          localeBackwardText: g == null ? void 0 : g.backwardText,
          localeForwardText: g == null ? void 0 : g.forwardText,
          leftButtonPropsConfig: s,
          rightButtonPropsConfig: p,
          page: t,
          pageSize: i,
          totalPages: S,
          onChange: c,
        });
    return y
      ? n.jsxs(wr, {
          "data-simple": y,
          ...v,
          children: [n.jsx(ct, { children: q(W, B, d) }), _()],
        })
      : n.jsxs(Pt, {
          "data-simple": y,
          ...v,
          children: [
            n.jsxs(dt, {
              children: [
                C,
                n.jsx(yr, {
                  dimension: e,
                  pageSize: i,
                  pageSizes: a,
                  pageSizeSelectDisabled: m,
                  pageSizeDropContainerStyle: b,
                  dropContainerCssMixin: j,
                  totalItems: d,
                  dropMaxHeight: N,
                  menuWidth: x,
                  localeLabel: g == null ? void 0 : g.pageSizeSelectLabel,
                  onChange: c,
                  ...v,
                }),
                n.jsx(ut, {}),
                n.jsx(ct, { children: q(W, B, d) }),
              ],
            }),
            n.jsxs(dt, {
              children: [
                n.jsx(ut, {}),
                n.jsx(Mr, {
                  dimension: e,
                  page: t,
                  pageSize: i,
                  pageSelectDisabled: h,
                  totalPages: S,
                  pageNumberDropContainerStyle: R,
                  dropContainerCssMixin: j,
                  dropMaxHeight: N,
                  menuWidth: x,
                  showPageNumberInput: f,
                  localeLabel: g == null ? void 0 : g.pageSelectLabel,
                  onChange: c,
                  ...v,
                }),
                n.jsx(Rr, { children: Q(S) }),
                _(),
              ],
            }),
          ],
        });
  };
kt.displayName = "PaginationOne";
var ft;
function Fe() {
  return (
    (Fe = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var i = arguments[t];
            for (var a in i) ({}).hasOwnProperty.call(i, a) && (e[a] = i[a]);
          }
          return e;
        }),
    Fe.apply(null, arguments)
  );
}
var Pr = function (e) {
    return r.createElement(
      "svg",
      Fe(
        {
          xmlns: "http://www.w3.org/2000/svg",
          fill: "none",
          viewBox: "0 0 24 24",
        },
        e,
      ),
      ft ||
        (ft = r.createElement("path", {
          fill: "#74767B",
          fillRule: "evenodd",
          d: "M6.03 12.44a.65.65 0 0 1-.21-.48c0-.16.05-.31.17-.44l5.49-6.04c.28-.31.76-.31 1.04 0l5.49 6.04c.24.27.22.68-.04.92a.65.65 0 0 1-.92-.04l-4.4-4.835V18.46a.65.65 0 0 1-1.3 0V7.565L6.95 12.4c-.24.26-.65.28-.92.04",
        })),
    );
  },
  ht;
function Ge() {
  return (
    (Ge = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var i = arguments[t];
            for (var a in i) ({}).hasOwnProperty.call(i, a) && (e[a] = i[a]);
          }
          return e;
        }),
    Ge.apply(null, arguments)
  );
}
var kr = function (e) {
  return r.createElement(
    "svg",
    Ge(
      {
        xmlns: "http://www.w3.org/2000/svg",
        fill: "none",
        viewBox: "0 0 24 24",
      },
      e,
    ),
    ht ||
      (ht = r.createElement("path", {
        fill: "#74767B",
        fillRule: "evenodd",
        d: "M7.993 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4M16 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m-6.007 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M16 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4m-8.007 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
      })),
  );
};
const Et = Z`
  padding: ${({ $dimension: e }) => {
    switch (e) {
      case "s":
        return "6px 12px 5px 12px";
      case "l":
        return "12px 16px 11px 16px";
      case "xl":
        return "16px 16px 15px 16px";
      default:
        return "10px 12px 9px 12px";
    }
  }};
`,
  Tt = Z`
  color: var(--admiral-color-Neutral_Neutral90, ${(e) => e.theme.color["Neutral/Neutral 90"]});
  ${({ $dimension: e }) => (e === "l" || e === "xl" ? oe["Body/Body 1 Short"] : oe["Body/Body 2 Short"])}
`,
  Er = Z`
  color: var(--admiral-color-Neutral_Neutral90, ${(e) => e.theme.color["Neutral/Neutral 90"]});
  ${({ $dimension: e }) => (e === "l" || e === "xl" ? oe["Subtitle/Subtitle 2"] : oe["Subtitle/Subtitle 3"])}
`,
  _t = Z`
  color: var(--admiral-color-Neutral_Neutral90, ${(e) => e.theme.color["Neutral/Neutral 90"]});
  ${({ $dimension: e }) => (e === "l" || e === "xl" ? oe["Subtitle/Subtitle 2"] : oe["Subtitle/Subtitle 3"])}
`,
  Tr = Z`
  color: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
  ${({ $dimension: e }) => (e === "l" || e === "xl" ? oe["Body/Body 2 Long"] : oe["Caption/Caption 1"])}
`,
  Bt = Z`
  display: inline-block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,
  _r = Z`
  display: -webkit-inline-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${({ $lineClamp: e }) => e};
  overflow: hidden;
`,
  Br = Z`
  color: var(--admiral-color-Neutral_Neutral30, ${(e) => e.theme.color["Neutral/Neutral 30"]});
  cursor: not-allowed;
  & > * {
    pointer-events: none;
  }
`,
  Or = Z`
  border-bottom: 1px solid var(--admiral-color-Neutral_Neutral20, ${(e) => e.theme.color["Neutral/Neutral 20"]});
`,
  Ir = Z`
  ${({ theme: e, selected: t, disabled: i, $grey: a, $status: d, $rowStatusMap: h }) => (i ? `var(--admiral-color-Neutral_Neutral00, ${e.color["Neutral/Neutral 00"]})` : t ? `var(--admiral-color-Primary_Primary20, ${e.color["Primary/Primary 20"]})` : d && h != null && h[d] ? (typeof h[d] == "string" ? h[d] : h[d](e.color)) : a ? `var(--admiral-color-Neutral_Neutral05, ${e.color["Neutral/Neutral 05"]})` : `var(--admiral-color-Neutral_Neutral00, ${e.color["Neutral/Neutral 00"]})`)}
`,
  Ot = Z`
  border-right: 1px solid transparent;
  [data-borders='true'] & {
    border-color: ${(e) => (e.$resizer ? `var(--admiral-color-Neutral_Neutral20, ${e.theme.color["Neutral/Neutral 20"]})` : "transparent")};
  }
`,
  It = w.div`
  position: absolute;
  right: -9px;
  z-index: 1;
  top: 0;
  width: ${"17px"};
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  cursor: ${({ disabled: e }) => (e ? "default" : "col-resize")};

  padding: ${({ $dimension: e }) => {
    switch (e) {
      case "s":
        return "8px 0 7px 0";
      case "l":
        return "14px 0 13px 0";
      case "xl":
        return "18px 0 17px 0";
      default:
        return "12px 0 11px 0";
    }
  }};
`,
  Lr = w.div`
  box-sizing: border-box;
  width: 1px;
  height: 100%;
  background: var(--admiral-color-Neutral_Neutral20, ${(e) => e.theme.color["Neutral/Neutral 20"]});
`;
function Cr({
  name: e,
  disabled: t,
  dimension: i,
  columnMinWidth: a,
  onChange: d,
}) {
  const h = r.useRef(null),
    m = r.useRef(0),
    [c, y] = r.useState(!1),
    x = (g) => {
      var v, o;
      g.preventDefault();
      const f =
          ((o = (v = h.current) == null ? void 0 : v.parentElement) == null
            ? void 0
            : o.getBoundingClientRect().width) || 100,
        s = g.changedTouches ? g.changedTouches[0].clientX : g.clientX;
      let p = f - (m.current - s);
      ((p = p >= a ? p : a),
        f !== p && d({ name: e, width: p }),
        (m.current = s));
    },
    N = (g) => {
      (g.preventDefault(),
        g.stopPropagation(),
        y(!0),
        (m.current = g.changedTouches
          ? g.changedTouches[0].clientX
          : g.clientX));
    },
    j = (g) => {
      c && (x(g), y(!1));
    },
    [b, R] = yt((g) => {
      c && x(g);
    }, 100);
  return (
    r.useEffect(() => {
      if (!t)
        return (
          document.addEventListener("mousemove", b),
          document.addEventListener("mouseup", j),
          document.addEventListener("touchmove", b),
          document.addEventListener("touchend", j),
          () => {
            (R(),
              document.removeEventListener("mousemove", b),
              document.removeEventListener("mouseup", j),
              document.removeEventListener("touchmove", b),
              document.removeEventListener("touchend", j));
          }
        );
    }),
    r.useEffect(() => {
      const g = h.current;
      if (!t && g)
        return (
          g.addEventListener("mousedown", N),
          g.addEventListener("touchstart", N),
          () => {
            (g.removeEventListener("mousedown", N),
              g.removeEventListener("touchstart", N));
          }
        );
    }, [t]),
    n.jsx(It, { ref: h, disabled: t, $dimension: i, children: n.jsx(Lr, {}) })
  );
}
const Oe = (e) => {
    switch (e) {
      case "s":
        return 32;
      case "l":
        return 48;
      case "xl":
        return 56;
      default:
        return 40;
    }
  },
  Sr = w.div`
  position: sticky;
  right: 0;
  z-index: 5;

  .table[data-shadow-right='true'] & {
    box-shadow: -4px 0 12px rgba(0, 0, 0, 0.12);
  }

  ${({ $showRowsActions: e }) =>
    !e &&
    Z`
      width: 0;
      direction: rtl;
      visibility: hidden;
      &:hover {
        visibility: visible;
      }
    `}
`,
  Hr = w.div`
  display: flex;
  align-items: flex-start;
  justify-content: center;
  box-sizing: border-box;
  height: 100%;
  width: ${({ $dimension: e }) => Oe(e)}px;
  padding: ${({ $dimension: e }) => {
    switch (e) {
      case "s":
        return "0px";
      case "l":
        return "6px 0 5px";
      case "xl":
        return "10px 0 9px";
      default:
        return "4px 0 3px";
    }
  }};
  background-color: inherit;
`,
  Ar = ({
    row: e,
    dimension: t,
    showRowsActions: i,
    tableRef: a,
    headerHeight: d,
    ...h
  }) => {
    var c;
    const m = r.useRef(null);
    return (
      r.useEffect(() => {
        const y = new IntersectionObserver(
          function ([x]) {
            var N;
            if (!x.isIntersecting) {
              const j =
                (N = m.current) == null
                  ? void 0
                  : N.querySelector(
                      "button[aria-haspopup='true'][aria-expanded='true']",
                    );
              j == null || j.click();
            }
          },
          {
            root: a.current,
            rootMargin: `-${d || 0}px 0px 0px 0px`,
            threshold: [0, 1],
          },
        );
        return (
          a.current && m.current && y.observe(m.current),
          () => y.disconnect()
        );
      }, [d]),
      n.jsx(Sr, {
        ref: m,
        "data-overflowmenu": !0,
        "data-opened": i,
        $showRowsActions: i,
        ...h,
        children: n.jsx(Hr, {
          $dimension: t,
          children: e.actionRender
            ? e.actionRender(e)
            : (c = e.overflowMenuRender) == null
              ? void 0
              : c.call(e, e, (y) => {
                  i ||
                    (y
                      ? m.current && (m.current.dataset.opened = "true")
                      : m.current && (m.current.dataset.opened = "false"));
                }),
        }),
      })
    );
  },
  Lt = w.div`
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  background: var(--admiral-color-Neutral_Neutral00, ${(e) => e.theme.color["Neutral/Neutral 00"]});
  overflow: auto;

  &[data-dragging='true'] ${It} {
    pointer-events: none;
  }

  &[data-borders='true'] {
    border: 1px solid var(--admiral-color-Neutral_Neutral20, ${(e) => e.theme.color["Neutral/Neutral 20"]});
  }
`,
  Ie = w.div`
  display: flex;
  position: sticky;
  left: 0;
  z-index: 5;
  background: ${({ theme: e, $greyHeader: t }) => (t ? `var(--admiral-color-Neutral_Neutral05, ${e.color["Neutral/Neutral 05"]})` : `var(--admiral-color-Neutral_Neutral00, ${e.color["Neutral/Neutral 00"]})`)};
  transition: box-shadow 0.3s;
  ${Lt}[data-shadow-left='true'] & {
    box-shadow: 4px 0 12px rgba(0, 0, 0, 0.12);
  }
`,
  zr = w.div`
  display: flex;
  &:has(+ div[data-empty='true']) {
    overflow-x: hidden;
  }
`,
  Xe = w.div`
  display: flex;
  flex: 1 1 auto;
  width: unset;
`,
  Wr = w.div`
  box-sizing: border-box;
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 6;
`,
  Fr = w.div`
  box-sizing: border-box;
  display: flex;
  flex: 1 0 auto;
  min-width: fit-content;
  ${_t}
  background: ${(e) => (e.$greyHeader ? `var(--admiral-color-Neutral_Neutral05, ${e.theme.color["Neutral/Neutral 05"]})` : `var(--admiral-color-Neutral_Neutral00, ${e.theme.color["Neutral/Neutral 00"]})`)};
  border-bottom: 1px solid var(--admiral-color-Neutral_Neutral20, ${(e) => e.theme.color["Neutral/Neutral 20"]});
`,
  Ke = w.div`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
`,
  Ct = w(ir)`
  transition: transform 0.3s ease-in-out;
  transform: rotate(${(e) => (e.$isOpened ? 180 : 0)}deg);
`,
  St = w(ar)`
  margin: 0;
  flex-shrink: 0;
`,
  Gr = w.div`
  position: relative;
`,
  Ht = w(Pr)`
  display: flex;
  flex-shrink: 0;
  transition: transform 0.3s ease-in-out;
  transform: rotate(0deg);
  margin: 2px 0;

  & *[fill^='#'] {
    fill: ${({ theme: e, $sort: t }) => (t === "initial" ? "transparent" : `var(--admiral-color-Primary_Primary60Main, ${e.color["Primary/Primary 60 Main"]})`)};
  }
  ${({ $sort: e }) => (e === "desc" ? "transform: rotate(180deg);" : "")}
`,
  At = w.div`
  position: absolute;
  top: 1px;
  right: 0;
  font-family: var(--admiral-font-family, ${(e) => e.theme.fontFamily});
  font-style: normal;
  font-weight: 500;
  font-size: 8px;
  line-height: 9px;
  font-feature-settings:
    'tnum' on,
    'lnum' on;
  color: var(--admiral-color-Primary_Primary60Main, ${(e) => e.theme.color["Primary/Primary 60 Main"]});
`,
  qr = w(kr)`
  display: flex;
  flex-shrink: 0;
  cursor: ${(e) => (e.$disabled ? "not-allowed" : "pointer")};
  & *[fill^='#'] {
    fill: ${({ theme: e }) => `var(--admiral-color-Neutral_Neutral30, ${e.color["Neutral/Neutral 30"]})`};
  }
`,
  ye = w.div`
  display: flex;
  align-items: flex-start;
  flex: 0 0 auto;
  box-sizing: border-box;
  ${Et};
  overflow: hidden;
  ${Ot}
`,
  Xr = w.div`
  display: block;
  align-items: center;
  width: 100%;
  margin: 2px 0;
  ${({ $cellAlign: e }) => e === "right" && "text-align: right;"}
  overflow: hidden;
`,
  Kr = w.div`
  display: block;
  align-items: center;
  width: 100%;
  overflow: hidden;
`,
  Le = w(ye)`
  width: ${({ $dimension: e }) => (e === "s" || e === "m" ? 44 : 56)}px;
  padding: ${({ $dimension: e }) => {
    switch (e) {
      case "s":
        return "6px 12px 5px 12px";
      case "l":
        return "12px 16px 11px 16px";
      case "xl":
        return "16px 16px 15px 16px";
      default:
        return "10px 12px 9px 12px";
    }
  }};
  border: none;
`,
  Ce = w(ye)`
  width: ${({ $dimension: e }) => (e === "s" || e === "m" ? 44 : 56)}px;
  padding: ${({ $dimension: e }) => {
    switch (e) {
      case "s":
        return "6px 12px 5px 12px";
      case "l":
        return "12px 16px 11px 16px";
      case "xl":
        return "16px 16px 15px 16px";
      default:
        return "10px 12px 9px 12px";
    }
  }};
  border: none;
`,
  Se = w(ye)`
  width: ${({ $dimension: e }) => (e === "s" || e === "m" ? 36 : 48)}px;
  padding: ${({ $dimension: e }) => {
    switch (e) {
      case "s":
        return "6px 8px 5px 8px";
      case "l":
        return "12px 12px 11px 12px";
      case "xl":
        return "16px 12px 15px 12px";
      default:
        return "10px 8px 9px 8px";
    }
  }};
  border: none;
`,
  zt = w.div`
  position: relative;
  display: inline-flex;
  box-sizing: border-box;
  flex: 0 0 auto;
  ${Et}
  ${Ot}
  cursor: default;
  &[data-draggable='true'] {
    cursor: pointer;
  }
  align-items: flex-start;
`,
  Vr = w.div`
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  width: 100%;
  ${({ $cellAlign: e }) =>
    e === "right" &&
    Z`
      flex-direction: row-reverse;
      & > ${Wt} {
        text-align: right;
        flex-direction: row-reverse;
      }
    `}
`,
  Ur = w.div`
  display: flex;
  align-self: stretch;
  width: ${(e) => (e.width ? e.width : "12px")};
  flex-shrink: 0;
`,
  Wt = w.div`
  display: inline-flex;
  align-items: flex-start;
  width: 100%;
  overflow: hidden;
  ${({ $sortable: e }) => e && "cursor: pointer;"}
  &:hover {
    ${Ht} *[fill^='#'] {
      fill: ${({ theme: e, $sort: t }) => (t === "initial" ? `var(--admiral-color-Neutral_Neutral50, ${e.color["Neutral/Neutral 50"]})` : `var(--admiral-color-Primary_Primary70, ${e.color["Primary/Primary 70"]})`)};
    }

    ${At} {
      color: ${({ theme: e, $sort: t }) => (t === "initial" ? `var(--admiral-color-Neutral_Neutral50, ${e.color["Neutral/Neutral 50"]})` : `var(--admiral-color-Primary_Primary70, ${e.color["Primary/Primary 70"]})`)};
    }
  }
`,
  Yr = w.div`
  display: flex;
  flex-direction: column;

  // leave 20px/16px for SortIcon
  max-width: ${({ $sortable: e, $dimension: t }) => (e ? `calc(100% - ${t === "s" || t === "m" ? 16 : 20}px)` : "100%")};
`,
  Ft = w.div`
  position: relative;
  width: 100%;
  ${({ $lineClamp: e }) => (e === 1 ? Bt : _r)}
  ${({ $withTooltip: e }) => e && "cursor: pointer;"}
`,
  Qr = w(Ft)`
  margin: 2px 0;
  ${Tr}
`,
  Jr = Z`
  width: ${(e) => e.$rowWidth};
`,
  Zr = Z`
  cursor: pointer;
  & > .tr-simple > * {
    background: var(--admiral-color-Primary_Primary10, ${(e) => e.theme.color["Primary/Primary 10"]});
  }
`,
  Dr = Z`
  &[data-groupover='true'] > .tr-simple > * {
    background: var(--admiral-color-Opacity_Hover, ${(e) => e.theme.color["Opacity/Hover"]});
  }
`,
  Gt = w.div`
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: fit-content;
  background: var(--admiral-color-Neutral_Neutral00, ${(e) => e.theme.color["Neutral/Neutral 00"]});
  ${(e) => (e.$isGroup ? Er : Tt)}
  ${({ disabled: e }) => e && Br}
  ${({ $underline: e }) => e && Or}
  ${({ $rowWidth: e }) => e && Jr}
   &:hover:is(.hoverable) {
    ${({ $hover: e, disabled: t }) => e && !t && Zr}
  }

  &[data-dragover='true'] > * {
    opacity: 0.4;
  }
  transition: opacity 0.3s ease;

  ${Dr}
`,
  en = w.div`
  display: inline-flex;
  min-width: max-content;

  & > * {
    background: ${Ir};
  }

  ${({ $showRowsActions: e }) =>
    !e &&
    Z`
      &:hover {
        & div[data-overflowmenu] {
          visibility: visible;
        }
      }
      & div[data-overflowmenu][data-opened='true'] {
        visibility: visible;
      }
    `}
`,
  tn = w.div`
  display: inline-flex;
  overflow: hidden;
  transition: height 250ms cubic-bezier(0.4, 0, 0.2, 1);
`,
  rn = w.div`
  display: flex;
  flex: 1 0 auto;
  height: fit-content;
  box-sizing: border-box;
  padding: 0 12px 11px 12px;
`,
  nn = w(ye)`
  margin: 2px 0;
  color: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
  border: none;
`,
  sn = w.div`
  display: flex;
  flex: 0 0 auto;
  width: calc(100% - ${(e) => ((t) => (t.$selectionColumn ? (t.$dimension === "s" || t.$dimension === "m" ? 44 : 56) : 0) + (t.$expansionColumn ? (t.$dimension === "s" || t.$dimension === "m" ? 44 : 56) : 0) + (t.$dragColumn ? (t.$dimension === "s" || t.$dimension === "m" ? 36 : 48) : 0) + (t.$overflowMenuColumn ? Oe(t.$dimension) : 0))(e) + "px"});
`,
  an = w.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  visibility: hidden;
  display: flex;
  overflow: hidden;
  ${_t}
`,
  ln = w(zt)`
  position: fixed;
  z-index: 6;
  visibility: hidden;
  display: flex;
  box-sizing: border-box;
  max-width: 200px;
  box-shadow: var(--admiral-box-shadow-Shadow08, ${(e) => Nt(e.theme.shadow["Shadow 08"])});
  background: var(--admiral-color-Neutral_Neutral00, ${(e) => e.theme.color["Neutral/Neutral 00"]});
  color: var(--admiral-color-Neutral_Neutral90, ${(e) => e.theme.color["Neutral/Neutral 90"]});
  ${({ $dimension: e }) => (e === "s" || e === "m" ? oe["Subtitle/Subtitle 3"] : oe["Subtitle/Subtitle 2"])}
  padding-left: ${({ $dimension: e }) => (e === "s" || e === "m" ? 36 : 40)}px;
  border: none;

  &[data-cursor='normal'] {
    cursor: grabbing;
  }
  &[data-cursor='error'] {
    cursor: not-allowed;
  }
  & > [data-title] {
    ${Bt}
  }
  ${(e) => e.$cssMixin}
`,
  on = w.div`
  position: fixed;
  z-index: 6;
  visibility: hidden;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  max-width: 288px;
  box-shadow: var(--admiral-box-shadow-Shadow08, ${(e) => Nt(e.theme.shadow["Shadow 08"])});
  background: var(--admiral-color-Neutral_Neutral00, ${(e) => e.theme.color["Neutral/Neutral 00"]});
  padding-left: ${({ $dimension: e }) => (e === "s" || e === "m" ? 36 : 48)}px;
  ${Tt}

  &[data-cursor='normal'] {
    cursor: grabbing;
  }
  &[data-cursor='error'] {
    cursor: not-allowed;
  }
  & > .td {
    width: 100%;
  }
  ${(e) => e.$cssMixin}
`,
  He = w.div`
  display: flex;
  flex: 0 0 auto;
  will-change: min-height;
  transform: translate3d(0px, 0px, 0px);
`,
  mt = w.div`
  display: flex;
  width: 0;
  height: auto;
`,
  xt = w.div`
  display: flex;
  position: sticky;
  right: 0;
  z-index: 5;
  .table[data-shadow-right='true'] & {
    box-shadow: -4px 0 12px rgba(0, 0, 0, 0.12);
  }

  min-height: ${({ $dimension: e }) => Oe(e) - 1}px;
  width: ${({ $dimension: e }) => Oe(e)}px;
  background-color: inherit;
`,
  dn = ({
    row: e,
    dimension: t,
    displayRowSelectionColumn: i,
    rowsDraggable: a,
    checkboxDimension: d,
    renderCell: h,
    onRowExpansionChange: m,
    onRowSelectionChange: c,
    indeterminate: y,
    checked: x,
  }) => {
    var N, j;
    return n.jsxs(n.Fragment, {
      children: [
        n.jsxs(Ie, {
          children: [
            a && n.jsx(Se, { $dimension: t }),
            n.jsx(Ce, {
              $dimension: t,
              className: "td_expand",
              "data-column": "expand",
              "data-row": e.id,
              children: n.jsx(St, {
                dimension: t === "s" || t === "m" ? "mBig" : "lBig",
                disabled:
                  !(
                    !e.disabled &&
                    ((N = e.groupRows) == null ? void 0 : N.length) !== 0
                  ) || void 0,
                highlightFocus: !1,
                onClick: (b) => {
                  (b.stopPropagation(), m == null || m(e.id));
                },
                children: n.jsx(Ct, {
                  $isOpened: e.expanded,
                  "aria-hidden": !0,
                }),
              }),
            }),
            i &&
              n.jsx(Le, {
                $dimension: t,
                className: "td_checkbox",
                "data-column": "checkbox",
                "data-row": e.id,
                children: n.jsx(Be, {
                  disabled:
                    e.disabled ||
                    e.checkboxDisabled ||
                    ((j = e.groupRows) == null ? void 0 : j.length) === 0,
                  dimension: d,
                  checked: !!x,
                  indeterminate: y,
                  onChange: () => {
                    c == null || c(e.id);
                  },
                  onClick: (b) => {
                    b.stopPropagation();
                  },
                }),
              }),
          ],
        }),
        n.jsx(
          ye,
          {
            $dimension: t,
            className: "td",
            "data-column": "group",
            "data-row": e.id,
            children: e.renderGroupTitle
              ? e.renderGroupTitle(e)
              : h
                ? h(e, "group")
                : n.jsx(Kr, { children: e.groupTitle || "" }),
          },
          `${e.id}`,
        ),
        n.jsx(Xe, {}),
      ],
    });
  },
  un = ({
    row: e,
    dimension: t,
    checkboxDimension: i,
    columns: a,
    stickyColumns: d,
    displayRowSelectionColumn: h,
    displayRowExpansionColumn: m,
    rowsDraggable: c,
    onRowExpansionChange: y,
    onRowSelectionChange: x,
    renderBodyCell: N,
  }) => {
    const j = t === "s" || t === "m" ? 20 : 24;
    return n.jsxs(n.Fragment, {
      children: [
        (h || m || d.length > 0 || c) &&
          n.jsxs(Ie, {
            children: [
              c &&
                n.jsx(Se, {
                  $dimension: t,
                  children: n.jsx(qr, {
                    "data-dragicon": !0,
                    width: j,
                    height: j,
                    $disabled: e.disabled,
                  }),
                }),
              m &&
                n.jsx(Ce, {
                  $dimension: t,
                  className: "td_expand",
                  "data-column": "expand",
                  "data-row": e.id,
                  children:
                    e.expandedRowRender &&
                    n.jsx(St, {
                      style: { margin: 0, flexShrink: 0 },
                      dimension: t === "s" || t === "m" ? "mBig" : "lBig",
                      disabled: !!e.disabled || void 0,
                      highlightFocus: !1,
                      onClick: (b) => {
                        (b.stopPropagation(), y == null || y(e.id));
                      },
                      children: n.jsx(Ct, {
                        $isOpened: e.expanded,
                        "aria-hidden": !0,
                      }),
                    }),
                }),
              h &&
                n.jsx(Le, {
                  $dimension: t,
                  className: "td_checkbox",
                  "data-column": "checkbox",
                  "data-row": e.id,
                  children: n.jsx(Be, {
                    disabled: e.disabled || e.checkboxDisabled,
                    dimension: i,
                    checked: !!e.selected,
                    onChange: () => (x == null ? void 0 : x(e.id)),
                    onClick: (b) => {
                      b.stopPropagation();
                    },
                  }),
                }),
              d.length > 0 && d.map((b, R) => N(e, { ...b, index: R })),
            ],
          }),
        a.map((b, R) => (b.sticky ? null : N(e, { ...b, index: R }))),
        n.jsx(Xe, {}),
      ],
    });
  },
  cn = ({
    children: e,
    in: t = !1,
    timeout: i = 300,
    onEnter: a,
    onEntering: d,
    onEntered: h,
    onExit: m,
    onExiting: c,
    onExited: y,
    ...x
  }) => {
    const [N, j] = r.useState(t ? "entered" : "exited"),
      b = r.useRef(t ? "entered" : "exited"),
      R = r.useRef(0);
    (r.useEffect(
      () => () => {
        v();
      },
      [],
    ),
      r.useEffect(() => {
        let u = null;
        (t
          ? b.current !== "entering" &&
            b.current !== "entered" &&
            (u = "entering")
          : (b.current !== "entering" && b.current !== "entered") ||
            (u = "exiting"),
          f(u));
      }, [t]),
      r.useEffect(() => {
        if (b.current !== N) {
          b.current = N;
          const { enter: u, exit: M } = g();
          N == "entering"
            ? (d == null || d(),
              o(u, () => {
                j("entered");
              }))
            : N == "exiting"
              ? (c == null || c(),
                o(M, () => {
                  j("exited");
                }))
              : N == "entered"
                ? h == null || h()
                : N == "exited" && (y == null || y());
        }
      }, [N]));
    const g = () => {
        let u, M;
        return (
          typeof i == "number" ? (u = M = i) : ((u = i.exit), (M = i.enter)),
          { exit: u, enter: M }
        );
      },
      f = (u) => {
        u !== null && (v(), u === "entering" ? s() : p());
      },
      s = () => {
        (a == null || a(), j("entering"));
      },
      p = () => {
        (m == null || m(), j("exiting"));
      },
      v = () => {
        clearTimeout(R.current);
      },
      o = (u, M) => {
        R.current = setTimeout(M, u);
      };
    return n.jsx(n.Fragment, {
      children:
        typeof e == "function"
          ? e(N, x)
          : r.cloneElement(r.Children.only(e), x),
    });
  },
  fn = ({ row: e, rowRef: t }) => {
    var h;
    const i = r.useRef(null),
      a = r.useRef(null);
    r.useLayoutEffect(() => {
      d(e.expanded ? "auto" : "0px");
    }, []);
    const d = (m) => {
      var x;
      const c =
          (((x = a.current) == null ? void 0 : x.clientHeight) || 0) + "px",
        y = m ?? c;
      i.current && (i.current.style.height = y);
    };
    return n.jsx(cn, {
      in: !!e.expanded,
      timeout: 250,
      onEnter: () => {
        d("0px");
      },
      onEntered: () => {
        d("auto");
      },
      onEntering: () => {
        d();
      },
      onExit: () => {
        d();
      },
      onExiting: () => {
        d("0px");
      },
      children: n.jsx(tn, {
        ref: i,
        className: "tr-expanded",
        onMouseEnter: () => {
          var m;
          (m = t.current) == null || m.classList.remove("hoverable");
        },
        onMouseLeave: () => {
          var m;
          (m = t.current) == null || m.classList.add("hoverable");
        },
        children: n.jsx(rn, {
          ref: a,
          children: (h = e.expandedRowRender) == null ? void 0 : h.call(e, e),
        }),
      }),
    });
  },
  hn = ({
    row: e,
    dimension: t,
    underline: i,
    onRowClick: a,
    onRowDoubleClick: d,
    children: h,
    isGroup: m,
    groupId: c,
    rowWidth: y,
    grey: x,
    showRowsActions: N,
    rowStatusMap: j,
    tableRef: b,
    headerHeight: R,
    ...g
  }) => {
    var s;
    const f = r.useRef(null);
    return n.jsxs(Gt, {
      ...g,
      ref: f,
      onClick: e.disabled
        ? void 0
        : (p) => {
            a == null || a(e.id, p);
          },
      onDoubleClick: e.disabled
        ? void 0
        : (p) => {
            d == null || d(e.id, p);
          },
      $underline: i,
      disabled: !!e.disabled,
      $dimension: t,
      className: `tr ${e.className || ""} hoverable`,
      $isGroup: m,
      $rowWidth: y,
      $hover: !!e.hover,
      "data-row": e.id,
      "data-group": m,
      "data-ingroup": c,
      "data-first-row-in-group":
        ((s = e == null ? void 0 : e.groupRows) == null ? void 0 : s[0]) ??
        null,
      children: [
        n.jsxs(en, {
          className: "tr-simple",
          $showRowsActions: N,
          selected: !!e.selected,
          disabled: !!e.disabled,
          $status: e.status,
          $rowStatusMap: j,
          $grey: !!x,
          children: [
            h,
            (N || e.overflowMenuRender || e.actionRender) &&
              n.jsx(Ar, {
                dimension: t,
                row: e,
                onClick: (p) => {
                  p.stopPropagation();
                },
                showRowsActions: N,
                tableRef: b,
                headerHeight: R,
              }),
          ],
        }),
        e.expandedRowRender && n.jsx(fn, { row: e, rowRef: f }),
      ],
    });
  },
  mn = Z`
  & *[fill^='#'] {
    fill: var(--admiral-color-Primary_Primary60Main, ${(e) => e.theme.color["Primary/Primary 60 Main"]});
  }
`,
  xn = w.button`
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  position: relative;
  cursor: pointer;
  border: 0;
  outline: none;
  background: transparent;
  -webkit-tap-highlight-color: transparent;
  padding: 0;
  margin: 2px 0;
`,
  pn = w.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 100%;
  height: 100%;

  & svg {
    flex-shrink: 0;
    width: ${({ $iconSize: e }) => e};
    height: ${({ $iconSize: e }) => e};
  }

  & *[fill^='#'] {
    fill: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
  }

  &:hover {
    *[fill^='#'] {
      fill: var(--admiral-color-Primary_Primary70, ${(e) => e.theme.color["Primary/Primary 70"]});
    }
  }

  ${({ $isFilterActive: e }) => e && mn}
`,
  gn = r.forwardRef(
    ({ dimension: e, renderFilterIcon: t, isFilterActive: i, ...a }, d) => {
      const h = e === "s" || e === "m" ? "16px" : "20px",
        m = r.useRef(null);
      return (
        r.useEffect(() => {
          const c = m.current;
          function y(x) {
            x.stopPropagation();
          }
          if (c)
            return (
              c.addEventListener("mousemove", y),
              c.addEventListener("touchmove", y),
              () => {
                (c.removeEventListener("mousemove", y),
                  c.removeEventListener("touchmove", y));
              }
            );
        }, []),
        n.jsx(xn, {
          ref: Pe(d, m),
          type: "button",
          ...a,
          children: n.jsx(pn, {
            $isFilterActive: i,
            $iconSize: h,
            children: t ? t() : n.jsx(lr, { "aria-hidden": !0 }),
          }),
        })
      );
    },
  ),
  vn = w(or)`
  background-color: var(--admiral-color-Special_ElevatedBG, ${(e) => e.theme.color["Special/Elevated BG"]});
`,
  bn = r.forwardRef(({ column: e, targetElement: t, ...i }, a) => {
    const {
        renderFilter: d,
        renderFilterIcon: h,
        onFilterMenuClickOutside: m,
        onFilterMenuOpen: c,
        onFilterMenuClose: y,
        isFilterActive: x,
        filterMenuAlignSelf: N = "auto",
        filterMenuCssMixin: j,
        filterMenuClassName: b,
        filterMenuStyle: R,
      } = e,
      [g, f] = r.useState(!1),
      [s, p] = r.useState(!1),
      v = r.useRef(null),
      o = () => {
        var u;
        (f(!1), y == null || y(), (u = v.current) == null || u.focus());
      };
    return n.jsxs(n.Fragment, {
      children: [
        n.jsx(gn, {
          ref: Pe(a, v),
          onKeyDown: (u) => {
            const M = le.getCode(u);
            (M !== le.ArrowDown && M !== le.Enter && M !== le[" "]) ||
              (f(!0), c == null || c(), u.preventDefault());
          },
          onClick: () => {
            f((u) => (u ? y == null || y() : c == null || c(), !u));
          },
          "aria-expanded": g,
          "aria-haspopup": g,
          isFilterActive: x ?? s,
          renderFilterIcon: h,
          ...i,
        }),
        g &&
          n.jsx(vn, {
            role: "listbox",
            targetElement: t,
            alignSelf: N,
            onClickOutside: (u) => {
              var M;
              (u.target && (M = v.current) != null && M.contains(u.target)) ||
                m == null ||
                m({ closeMenu: o, setFilterActive: p }, u);
            },
            onKeyDown: (u) => {
              const M = le.getCode(u);
              (M !== le.Escape && M !== le.Tab) || o();
            },
            dropContainerCssMixin: j,
            className: b,
            style: R,
            children:
              d == null ? void 0 : d({ closeMenu: o, setFilterActive: p }, e),
          }),
      ],
    });
  }),
  pt = ({ lineClamp: e, dimension: t, extraText: i, title: a }) => {
    const d = r.useRef(null),
      [h, m] = r.useState(!1),
      [c, y] = r.useState(!1),
      x = h && c && (typeof a == "string" || typeof a == "number");
    return (
      r.useLayoutEffect(() => {
        const N = d.current;
        N && it(N) !== h && m(it(N));
      }, [c, m]),
      r.useLayoutEffect(() => {
        function N() {
          y(!0);
        }
        function j() {
          y(!1);
        }
        const b = d.current;
        if (b)
          return (
            b.addEventListener("mouseenter", N),
            b.addEventListener("mouseleave", j),
            () => {
              (b.removeEventListener("mouseenter", N),
                b.removeEventListener("mouseleave", j));
            }
          );
      }, [y]),
      n.jsxs(n.Fragment, {
        children: [
          i
            ? n.jsx(Qr, {
                ref: d,
                $dimension: t,
                $lineClamp: e,
                $withTooltip: x,
                children: a,
              })
            : n.jsx(Ft, {
                ref: d,
                $lineClamp: e,
                $withTooltip: x,
                "data-title": !0,
                children: a,
              }),
          x && n.jsx(dr, { targetElement: d.current, renderContent: () => a }),
        ],
      })
    );
  },
  $n = ({ sort: e, sortOrder: t, multipleSort: i, iconSize: a }) => {
    const d = r.useRef(null);
    return (
      r.useEffect(() => {
        const h = d.current;
        function m(c) {
          c.stopPropagation();
        }
        if (h)
          return (
            h.addEventListener("mousemove", m),
            h.addEventListener("touchmove", m),
            () => {
              (h.removeEventListener("mousemove", m),
                h.removeEventListener("touchmove", m));
            }
          );
      }, []),
      n.jsxs(Gr, {
        ref: d,
        children: [
          n.jsx(Ht, { $sort: e || "initial", width: a, height: a }),
          i && e && t && n.jsx(At, { children: t }),
        ],
      })
    );
  },
  yn = 100,
  Nn = () => {},
  jn = r.memo(
    ({
      column: e,
      columnsAmount: t,
      showDividerForLastColumn: i,
      disableColumnResize: a,
      headerLineClamp: d,
      headerExtraLineClamp: h,
      spacingBetweenItems: m,
      dimension: c,
      handleResizeChange: y,
      handleSort: x,
      multipleSort: N,
      columnMinWidth: j,
      hidden: b,
      index: R,
    }) => {
      const {
          name: g,
          title: f,
          extraText: s,
          width: p = yn,
          cellAlign: v = "left",
          sortable: o = !1,
          sort: u,
          sortOrder: M,
          disableResize: E = !1,
          draggable: C = !1,
          renderFilter: q,
          headerPropsConfig: Q = Nn,
        } = e,
        A = c === "s" || c === "m" ? 16 : 20,
        S = c === "l" || c === "xl" ? "16px" : "12px",
        W = m || S,
        B = b
          ? typeof p == "number"
            ? p + "px"
            : p
          : `var(--th-${R}-width, 100px)`,
        _ = R < t - 1 || (R === t - 1 && i),
        [K, se] = r.useState(null),
        ae = {
          $dimension: c,
          $resizer: _,
          style: { width: B, minWidth: B },
          className: "th",
          "data-draggable": C,
          "data-th-column": g,
          ...(b ? { "data-index": R } : {}),
        };
      return n.jsxs(zt, {
        ...ae,
        ...Q(ae),
        ref: (de) => se(de),
        children: [
          n.jsxs(Vr, {
            $cellAlign: v,
            children: [
              n.jsxs(Wt, {
                $sort: u || "initial",
                $sortable: o,
                onClick: o ? () => x(g, u || "initial") : void 0,
                children: [
                  n.jsxs(Yr, {
                    $dimension: c,
                    $sortable: o,
                    children: [
                      n.jsx(pt, { dimension: c, lineClamp: d, title: f }),
                      s &&
                        n.jsx(pt, {
                          extraText: !0,
                          dimension: c,
                          lineClamp: h,
                          title: s,
                        }),
                    ],
                  }),
                  o &&
                    n.jsx($n, {
                      sort: u,
                      sortOrder: M,
                      multipleSort: N,
                      iconSize: A,
                    }),
                ],
              }),
              n.jsx(Ur, { width: q ? W : parseInt(W) - parseInt(S) + "px" }),
              q && n.jsx(bn, { column: e, dimension: c, targetElement: K }),
            ],
          }),
          _ &&
            n.jsx(Cr, {
              name: g,
              onChange: y,
              disabled: E || a,
              dimension: c,
              columnMinWidth: j,
            }),
        ],
      });
    },
  );
function qt(e, t, i, a, d) {
  let h,
    m,
    c,
    y,
    x,
    N,
    j,
    b = "",
    R = null,
    g = null;
  const f = {
      ...t,
      direction: t.direction ?? "horizontal",
      updateDragItem: t.updateDragItem,
      accepts: t.accepts ?? Mn,
      invalid: t.invalid ?? wn,
      containers: [...e],
    },
    s = {
      containers: f.containers,
      unobserve: function () {
        (u(!0), S({}), v());
      },
      dragging: !1,
    },
    [p, v] = yt(_, 10);
  return (u(), s);
  function o(k) {
    return s.containers.indexOf(k) !== -1;
  }
  function u(k) {
    const O = k ? "remove" : "add";
    (Me(document.documentElement, O, "mousedown", q),
      Me(document.documentElement, O, "mouseup", S));
  }
  function M(k) {
    const O = k ? "remove" : "add";
    Me(document.documentElement, O, "mousemove", Q);
  }
  function E(k) {
    qe[k ? "remove" : "add"](document.documentElement, "click", C);
  }
  function C(k) {
    N && k.preventDefault();
  }
  function q(k) {
    const O = (function (T) {
      if ((s.dragging && h) || o(T)) return;
      const L = T;
      for (; ve(T) && o(ve(T)) === !1; )
        if (f.invalid(T, L) || !(T = ve(T))) return;
      const V = ve(T);
      if (V && !f.invalid(T, L)) return { item: T, source: V };
    })(k.target);
    O && ((N = O), M(), k.type === "mousedown" && k.preventDefault());
  }
  function Q(k) {
    var L, V, ne, U;
    if (!N || (k.movementX == 0 && k.movementY == 0)) return;
    const O = N;
    var T;
    (M(!0),
      E(),
      (function () {
        s.dragging && W();
      })(),
      (m = (T = O).source),
      (c = T.item),
      (b =
        f.direction == "vertical"
          ? (V = (L = T.item) == null ? void 0 : L.dataset) == null
            ? void 0
            : V.row
          : (U = (ne = T.item) == null ? void 0 : ne.dataset) == null
            ? void 0
            : U.thColumn),
      (g = T.item),
      (y = x = T.item.nextElementSibling),
      (s.dragging = !0),
      a == null || a(),
      c &&
        ((c.dataset.dragover = "true"),
        (function () {
          const te = f.mirrorRef.current;
          if (!(h && !te) && te) {
            (f.renderMirror(c),
              (te.style.visibility = "visible"),
              (h = te),
              Me(document.documentElement, "add", "mousemove", p));
            const J = te.parentElement;
            J && ((j = J.style.userSelect), (J.style.userSelect = "none"));
          }
        })(),
        _(k)));
  }
  function A() {
    ((N = !1), M(!0), E(!0));
  }
  function S(k) {
    if ((A(), !s.dragging)) return;
    const O = Te("clientX", k) || 0,
      T = Te("clientY", k) || 0,
      L = B(gt(h, O, T), O, T);
    L && L !== m
      ? W()
      : (function () {
          s.dragging && W();
        })();
  }
  function W() {
    var k, O;
    (A(),
      (function () {
        const T = f.mirrorRef.current;
        if (h && T) {
          const L = T.parentElement;
          (L && (L.style.userSelect = j),
            f.removeMirror(),
            (T.style.visibility = "hidden"),
            Me(document.documentElement, "remove", "mousemove", p),
            (h = null));
        }
      })(),
      (k = c == null ? void 0 : c.dataset) == null || delete k.dragover,
      (O = g == null ? void 0 : g.dataset) == null || delete O.groupover,
      (s.dragging = !1),
      d == null || d(c),
      (m = c = y = x = R = g = null),
      (b = ""));
  }
  function B(k, O, T) {
    let L = k;
    for (; L && !V(); ) L = ve(L);
    return L;
    function V() {
      if (o(L) === !1) return !1;
      const ne = de(L, k),
        U = ge(L, ne, O, T);
      return (
        !!(function (J, re) {
          let F;
          return ((F = re !== void 0 ? re : h ? x : se()), J === m && F === y);
        })(L, U) || f.accepts(c, L, m, U)
      );
    }
  }
  function _(k) {
    var F, me;
    if (!h) return;
    if ((k.preventDefault(), f.updateDragItem)) {
      const ue = (F = f.updateDragItem) == null ? void 0 : F.call(f, b);
      ue &&
        ((me = c == null ? void 0 : c.dataset) == null || delete me.dragover,
        (ue.dataset.dragover = "true"),
        (c = ue));
    }
    const O = Te("clientX", k) || 0,
      T = Te("clientY", k) || 0;
    let L, V;
    (f.direction === "vertical"
      ? ((L = O - (f.dimension === "s" || f.dimension === "m" ? 18 : 24)),
        (V = T - h.getBoundingClientRect().height / 2))
      : f.direction === "horizontal" &&
        ((L = O - (f.dimension === "s" || f.dimension === "m" ? 18 : 20)),
        (V = T - h.getBoundingClientRect().height / 2)),
      (h.style.left = L + "px"),
      (h.style.top = V + "px"));
    const ne = gt(h, O, T),
      U = B(ne, O, T),
      te = U !== null && U !== R;
    let J;
    ((te || U === null) && (R = U),
      (h.dataset.cursor = U == null ? "error" : "normal"));
    const re = de(U, ne);
    if ((g != null && g.isEqualNode(re)) || re == null) K(re);
    else if (
      (K(re),
      (J = ge(U, re, O, T)),
      c && ((J === null && te) || (J !== c && J !== se())))
    ) {
      if (((x = J), se() === null && J === null)) return;
      i == null || i(c, J, re);
    }
  }
  function K(k) {
    var O;
    (f.direction === "vertical" &&
      (g == null || delete g.dataset.groupover,
      ((O = k == null ? void 0 : k.dataset) == null ? void 0 : O.group) ==
        "true" && (k.dataset.groupover = "true")),
      (g = k));
  }
  function se() {
    var O;
    const k = ((O = f.updateDragItem) == null ? void 0 : O.call(f, b, !0)) || c;
    return k == null ? void 0 : k.nextElementSibling;
  }
  function ae() {
    var O;
    const k = ((O = f.updateDragItem) == null ? void 0 : O.call(f, b, !0)) || c;
    return k ? k.getBoundingClientRect() : {};
  }
  function de(k, O) {
    let T = O;
    for (; T !== k && ve(T) !== k; ) T = ve(T);
    return T === document.documentElement ? null : T;
  }
  function ge(k, O, T, L) {
    var J, re;
    const V = f.direction === "horizontal",
      ne = (J = ae()) == null ? void 0 : J.right,
      U = (re = ae()) == null ? void 0 : re.bottom;
    return O !== k
      ? (function () {
          const F = O.getBoundingClientRect();
          return V && typeof ne == "number"
            ? te(T >= F.left && T < F.right && ne <= T)
            : !V && typeof U == "number"
              ? te(L >= F.top && L < F.bottom && U <= L)
              : null;
        })()
      : (function () {
          const F = k.children.length;
          for (let me = 0; me < F; me++) {
            const ue = k.children[me],
              ie = ue.getBoundingClientRect();
            if (V && typeof ne == "number" && T >= ie.left && T < ie.right)
              return ne <= T ? ue.nextElementSibling : ue;
            if (!V && typeof U == "number" && L >= ie.top && L < ie.bottom)
              return U <= L ? ue.nextElementSibling : ue;
          }
          return null;
        })();
    function te(F) {
      return F ? O.nextElementSibling : O;
    }
  }
}
const qe = {
  add: function (e, t, i, a) {
    return e.addEventListener(t, i, a);
  },
  remove: function (e, t, i, a) {
    return e.removeEventListener(t, i, a);
  },
};
function Me(e, t, i, a) {
  (qe[t](
    e,
    { mouseup: "touchend", mousedown: "touchstart", mousemove: "touchmove" }[i],
    a,
  ),
    qe[t](e, i, a));
}
function gt(e, t, i) {
  const a = e.style.pointerEvents;
  e.style.pointerEvents = "none";
  const d = document.elementFromPoint(t, i);
  return ((e.style.pointerEvents = a), d);
}
function Mn() {
  return !0;
}
function wn() {
  return !1;
}
function ve(e) {
  return e.parentNode === document ? null : e.parentNode;
}
function Te(e, t) {
  return (function (a) {
    return a.targetTouches && a.targetTouches.length
      ? a.targetTouches[0]
      : a.changedTouches && a.changedTouches.length
        ? a.changedTouches[0]
        : a;
  })(t)[e];
}
const Rn = ({
    onColumnDrag: e,
    onColumnDragEnd: t,
    dimension: i,
    isAnyColumnDraggable: a,
    isAnyStickyColumnDraggable: d,
    tableRef: h,
    normalColumnsWrapperRef: m,
    stickyColumnsWrapperRef: c,
    draggedColumnCssMixin: y,
  }) => {
    const { rootRef: x } = r.useContext(jt),
      [N, j] = r.useState(!1),
      b = r.useRef(e),
      R = r.useRef(t),
      g = r.useRef(null);
    return (
      r.useEffect(() => {
        ((b.current = e), (R.current = t));
      }, [e, t]),
      r.useEffect(() => {
        h.current && (h.current.dataset.dragging = String(N));
      }, [N]),
      r.useEffect(() => {
        if (g.current && N && (a || d)) {
          const f = h.current,
            s = Mt(g.current, (p) => {
              var u;
              const v =
                  (f == null ? void 0 : f.getBoundingClientRect().right) || 0,
                o =
                  ((u = c.current) == null
                    ? void 0
                    : u.getBoundingClientRect().right) ||
                  (f == null ? void 0 : f.getBoundingClientRect().left) ||
                  0;
              if (f) {
                const M = f.scrollLeft,
                  E = f.scrollWidth,
                  C = f.offsetWidth;
                (p.right > v &&
                  E > C &&
                  M + C < E &&
                  f.scrollBy({ left: Math.abs(v - p.right) }),
                  p.left < o &&
                    M > 0 &&
                    f.scrollBy({ left: -Math.abs(o - p.left) }));
              }
            });
          return (s.observe(), () => s.unobserve());
        }
      }, [a, d, N]),
      r.useEffect(() => {
        const f = c.current,
          s = m.current,
          p = g.current;
        if (s && a) {
          const v = qt(
            [s],
            {
              mirrorRef: g,
              renderMirror: function (o) {
                const u = o == null ? void 0 : o.querySelector("[data-title]");
                p && u && p.appendChild(u.cloneNode(!0));
              },
              removeMirror: function () {
                p && p.lastChild && p.removeChild(p.lastChild);
              },
              dimension: i,
              direction: "horizontal",
              invalid: (o) => o.dataset.draggable == "false",
              accepts: (o, u, M, E) =>
                u === M &&
                (E == null ? void 0 : E.dataset.droppable) != "false",
            },
            function (o, u) {
              var E, C, q, Q, A, S;
              const M =
                (E = o == null ? void 0 : o.dataset) == null
                  ? void 0
                  : E.thColumn;
              M &&
                (f != null && f.contains(o) && u === null
                  ? (Q = b.current) == null ||
                    Q.call(
                      b,
                      M,
                      ((q =
                        (C = s == null ? void 0 : s.firstElementChild) == null
                          ? void 0
                          : C.dataset) == null
                        ? void 0
                        : q.thColumn) ?? null,
                    )
                  : (S = b.current) == null ||
                    S.call(
                      b,
                      M,
                      ((A = u == null ? void 0 : u.dataset) == null
                        ? void 0
                        : A.thColumn) ?? null,
                    ));
            },
            function () {
              j(!0);
            },
            function (o) {
              var M, E;
              j(!1);
              const u =
                (M = o == null ? void 0 : o.dataset) == null
                  ? void 0
                  : M.thColumn;
              u && ((E = R.current) == null || E.call(R, u));
            },
          );
          return (
            f && d && v.containers.push(f),
            () => {
              v.unobserve();
            }
          );
        }
      }, [a, d, i]),
      a || d
        ? wt.createPortal(
            n.jsx(ln, { $dimension: i, ref: g, $cssMixin: y }),
            (x == null ? void 0 : x.current) || document.body,
          )
        : null
    );
  },
  Pn = ({
    rowsDraggable: e,
    dimension: t,
    onRowDrag: i,
    onRowDragEnd: a,
    tableRef: d,
    bodyRef: h,
    rowToGroupMap: m,
    draggedRowCssMixin: c,
  }) => {
    const { rootRef: y } = r.useContext(jt),
      [x, N] = r.useState(!1),
      j = r.useRef(i),
      b = r.useRef(a),
      R = r.useRef(m),
      g = r.useRef(null);
    return (
      r.useEffect(() => {
        R.current = m;
      }, [m]),
      r.useEffect(() => {
        ((j.current = i), (b.current = a));
      }, [i, a]),
      r.useEffect(() => {
        if (g.current && x && e) {
          const f = d.current,
            s = f == null ? void 0 : f.querySelector(".thead"),
            p = Mt(g.current, (v) => {
              const o =
                  (s == null ? void 0 : s.getBoundingClientRect().bottom) || 0,
                u =
                  (f == null ? void 0 : f.getBoundingClientRect().bottom) || 0;
              if (f) {
                const M = f.scrollTop,
                  E = f.scrollHeight,
                  C = f.offsetHeight;
                (v.bottom > u &&
                  E > C &&
                  M + C < E &&
                  f.scrollBy({ top: Math.abs(u - v.bottom) }),
                  v.top < o &&
                    M > 0 &&
                    f.scrollBy({ top: -Math.abs(o - v.top) }));
              }
            });
          return (p.observe(), () => p.unobserve());
        }
      }, [e, x]),
      r.useEffect(() => {
        const f = h.current,
          s = g.current;
        if (f && e) {
          const p = qt(
            [f],
            {
              mirrorRef: g,
              renderMirror: function (v) {
                const o =
                  v == null ? void 0 : v.getElementsByClassName("td")[0];
                if (o && s) {
                  const u = o.cloneNode(!0);
                  (u.style.removeProperty("width"), s.appendChild(u));
                }
              },
              removeMirror: function () {
                s && s.lastChild && s.removeChild(s.lastChild);
              },
              updateDragItem: function (v, o) {
                var M, E;
                let u = null;
                if (
                  f &&
                  ((u = f.querySelector(`[data-row="${v}"]`)), !u && o)
                ) {
                  const C =
                    (E = (M = R.current) == null ? void 0 : M[v]) == null
                      ? void 0
                      : E.groupId;
                  u = f.querySelector(`[data-row="${C}"]`);
                }
                return u;
              },
              dimension: t,
              direction: "vertical",
              invalid: (v, o) => {
                var u;
                return !(
                  o.getAttribute("data-dragicon") ||
                  ((u = o.parentElement) != null &&
                    u.getAttribute("data-dragicon"))
                );
              },
            },
            function (v, o, u) {
              var E, C, q, Q, A, S, W, B, _, K;
              const M =
                (E = v == null ? void 0 : v.dataset) == null ? void 0 : E.row;
              if (M) {
                const se =
                    (q = (C = R.current) == null ? void 0 : C[M]) == null
                      ? void 0
                      : q.groupId,
                  ae =
                    ((Q = o == null ? void 0 : o.dataset) == null
                      ? void 0
                      : Q.row) ?? null,
                  de =
                    (A = u == null ? void 0 : u.dataset) == null
                      ? void 0
                      : A.row,
                  ge =
                    (S = u == null ? void 0 : u.dataset) == null
                      ? void 0
                      : S.group,
                  k =
                    (W = u == null ? void 0 : u.dataset) == null
                      ? void 0
                      : W.ingroup,
                  O =
                    (B = u == null ? void 0 : u.dataset) == null
                      ? void 0
                      : B.firstRowInGroup;
                if (de && ge == "true") {
                  if (se !== de || (se == de && O !== M)) {
                    const T = O ?? ae;
                    (_ = j.current) == null || _.call(j, M, T, de);
                  }
                } else (K = j.current) == null || K.call(j, M, ae, k ?? null);
              }
            },
            function () {
              N(!0);
            },
            function (v) {
              var u, M;
              N(!1);
              const o =
                (u = v == null ? void 0 : v.dataset) == null ? void 0 : u.row;
              o && ((M = b.current) == null || M.call(b, o));
            },
          );
          return () => {
            p.unobserve();
          };
        }
      }, [e]),
      e
        ? wt.createPortal(
            n.jsx(on, { $dimension: t, ref: g, $cssMixin: c }),
            (y == null ? void 0 : y.current) || document.body,
          )
        : null
    );
  },
  kn = r.forwardRef(
    (
      {
        childHeight: e,
        renderAhead: t = 20,
        rowList: i,
        renderRow: a,
        renderEmptyMessage: d,
        tableRef: h,
        tableHeight: m,
        headerHeight: c,
        ...y
      },
      x,
    ) => {
      const [N, j] = r.useState(0),
        [b, R] = r.useState(m - c);
      (r.useEffect(() => {
        R(m - c);
      }, [m, c]),
        r.useEffect(() => {
          function M(C) {
            requestAnimationFrame(() => {
              j(C.target.scrollTop);
            });
          }
          const E = h.current;
          return (
            j((E == null ? void 0 : E.scrollTop) || 0),
            E == null || E.addEventListener("scroll", M),
            () => (E == null ? void 0 : E.removeEventListener("scroll", M))
          );
        }, [h]));
      const g = r.useMemo(
          () => i.map((M, E) => a(M, E)).filter(Boolean),
          [i, a],
        ),
        f = g.length;
      let s = Math.floor(N / e);
      s = Math.max(0, s - t);
      let p = Math.ceil(b / e) + 2 * t;
      p = Math.min(f - s, p);
      const v = s * e + "px",
        o = (f - s - p) * e + "px",
        u = r.useMemo(() => [...g].slice(s, s + p), [g, s, p]);
      return n.jsx(Ke, {
        style: { height: b },
        ref: x,
        ...y,
        children: d
          ? d()
          : n.jsxs(n.Fragment, {
              children: [
                n.jsx(He, { style: { minHeight: v } }),
                u,
                n.jsx(He, { style: { minHeight: o } }),
              ],
            }),
      });
    },
  ),
  En = (e, t, i) => {
    let a = 0,
      d = i - 1;
    for (; a <= d; ) {
      const h = a + Math.floor((d - a) / 2),
        m = t[h].offsetTop;
      if (m === e) return h;
      m < e ? (a = h + 1) : m > e && (d = h - 1);
    }
    return a > 0 ? a - 1 : 0;
  };
function Tn(e, t, i, a) {
  let d = t;
  const h = e[t];
  let m = h.offsetTop + h.height;
  for (; d < a - 1 && m < i; ) (d++, (m += e[d].height));
  return d;
}
const _n = r.memo(({ children: e, cacheRef: t, id: i, setCache: a }) => {
    const [d, h] = r.useState(null),
      m = t.current;
    return (
      r.useLayoutEffect(() => {
        if (d) {
          const c = new ResizeObserver(() => {
            const y = d.getBoundingClientRect().height || 0;
            m[i] !== y && a((x) => ({ ...x, [i]: y }));
          });
          return (
            c.observe(d),
            () => {
              c.disconnect();
            }
          );
        }
      }, [d]),
      n.jsx("div", { ref: (c) => h(c), children: e })
    );
  }),
  Bn = r.forwardRef(
    (
      {
        rowList: e,
        tableHeight: t,
        headerHeight: i,
        renderAhead: a = 20,
        renderRow: d,
        renderEmptyMessage: h,
        estimatedRowHeight: m = () => 40,
        tableRef: c,
      },
      y,
    ) => {
      var A, S, W;
      const [x, N] = r.useState({}),
        [j, b] = r.useState(0),
        [R, g] = r.useState(t - i),
        f = r.useRef(x);
      (r.useEffect(() => {
        g(t - i);
      }, [t, i]),
        r.useLayoutEffect(() => {
          f.current = x;
        }));
      const s = r.useMemo(() => e.filter((B, _) => !!d(B, _)), [e, d]),
        p = r.useMemo(() => s.length, [s]),
        v = r.useCallback((B) => s[B].id, [s]);
      r.useEffect(() => {
        function B(K) {
          requestAnimationFrame(() => {
            b(K.target.scrollTop);
          });
        }
        const _ = c.current;
        return (
          b((_ == null ? void 0 : _.scrollTop) || 0),
          _ == null || _.addEventListener("scroll", B),
          () => (_ == null ? void 0 : _.removeEventListener("scroll", B))
        );
      }, [c]);
      const { allItems: o, totalHeight: u } = r.useMemo(() => {
          let B = 0;
          const _ = Array(p);
          for (let K = 0; K < p; K++) {
            const se = v(K),
              ae = { key: se, index: K, height: x[se] ?? m(K), offsetTop: B };
            ((B += ae.height), (_[K] = ae));
          }
          return { allItems: _, totalHeight: B };
        }, [v, m, x, p, s]),
        M = r.useMemo(() => {
          const B = p ? En(j, o, p) : 0;
          return Math.max(0, B - a);
        }, [j, o, p, a]),
        E = r.useMemo(() => {
          const B = p ? Tn(o, M, j + R, p) : 0;
          return Math.min(p - 1, B + a);
        }, [o, M, j, R, p, a]),
        C = (A = o[M]) == null ? void 0 : A.offsetTop,
        q =
          u -
          (((S = o[E]) == null ? void 0 : S.offsetTop) +
            ((W = o[E]) == null ? void 0 : W.height)),
        Q = r.useMemo(() => o.slice(M, E + 1), [o, M, E]);
      return n.jsx(Ke, {
        ref: y,
        style: { height: R },
        children: h
          ? h()
          : n.jsxs(n.Fragment, {
              children: [
                n.jsx(He, { style: { minHeight: C } }),
                Q.map((B) => {
                  const _ = s[B.index];
                  return n.jsx(
                    _n,
                    {
                      id: _.id,
                      cacheRef: f,
                      setCache: N,
                      children: d(_, B.index),
                    },
                    _.id,
                  );
                }),
                n.jsx(He, { style: { minHeight: q } }),
              ],
            }),
      });
    },
  ),
  On = {
    error: (e) => e["Error/Error 20"],
    success: (e) => e["Success/Success 20"],
  },
  Xt = r.forwardRef(
    (
      {
        columnList: e,
        rowList: t,
        displayRowSelectionColumn: i = !1,
        displayRowExpansionColumn: a = !1,
        headerCheckboxChecked: d = !1,
        headerCheckboxIndeterminate: h = !1,
        headerCheckboxDisabled: m = !1,
        onHeaderSelectionChange: c,
        onRowSelectionChange: y,
        onRowExpansionChange: x,
        onRowClick: N,
        onRowDoubleClick: j,
        onSortChange: b,
        onColumnResize: R,
        renderCell: g,
        renderRowWrapper: f,
        dimension: s = "m",
        greyHeader: p = !1,
        greyZebraRows: v = !1,
        spacingBetweenItems: o,
        headerLineClamp: u = 1,
        headerExtraLineClamp: M = 1,
        showDividerForLastColumn: E = !1,
        disableColumnResize: C = !1,
        showLastRowUnderline: q = !0,
        showRowsActions: Q = !1,
        virtualScroll: A,
        locale: S,
        onColumnDrag: W,
        onColumnDragEnd: B,
        rowsDraggable: _ = !1,
        onRowDrag: K,
        onRowDragEnd: se,
        draggedColumnCssMixin: ae,
        draggedRowCssMixin: de,
        rowBackgroundColorByStatusMap: ge,
        showBorders: k = !1,
        ...O
      },
      T,
    ) => {
      const L = we() || Re,
        V = s === "s" || s === "m" ? "s" : "m",
        ne = s === "s" || s === "m" ? 25 : 33,
        [U, te] = r.useState(0),
        [J, re] = r.useState(0),
        F = [...e].filter((l) => l.sticky),
        me = e.filter((l) => !l.sticky && l.draggable).length > 0,
        ue = e.filter((l) => l.sticky && l.draggable).length > 0,
        ie = r.useMemo(
          () => t.some((l) => l.actionRender || l.overflowMenuRender) && Q,
          [t, Q],
        ),
        Kt = r.useMemo(() => ({ ...On, ...ge }), [ge]),
        he = r.useRef(null),
        xe = r.useRef(null),
        Ne = r.useRef(null),
        pe = r.useRef(null),
        Ve = r.useRef(null),
        Ue = r.useRef(null),
        Ye = r.useRef(null),
        Qe = r.useRef(null),
        Je = r.useRef(null),
        fe = t.reduce(
          (l, $) => (
            $.groupRows !== void 0 &&
              (l[$.id] = { rows: [...$.groupRows], expanded: !!$.expanded }),
            l
          ),
          {},
        ),
        D = Object.entries(fe).reduce(
          (l, [$, P]) => (
            P.rows.forEach((I) => {
              const H = t.find((ee) => ee.id.toString() === I);
              H && !fe[I] && (l[I] = { groupId: $, checked: !!H.selected });
            }),
            l
          ),
          {},
        ),
        ce = r.useMemo(
          () =>
            (() => {
              const l = [];
              return (
                t.forEach(($) => {
                  const P = !!fe[$.id];
                  (D[$.id] || l.push($),
                    P &&
                      fe[$.id].rows.forEach((I) => {
                        const H = t.find((ee) => ee.id.toString() === I);
                        H && l.push(H);
                      }));
                }),
                l
              );
            })(),
          [t],
        ),
        Vt = v
          ? ce.reduce((l, $, P) => {
              var I, H, ee, G;
              if (D[$.id]) {
                const z =
                  (H = fe[(I = D[$.id]) == null ? void 0 : I.groupId]) == null
                    ? void 0
                    : H.rows.indexOf(String($.id));
                l[$.id] = "ingroup " + (z % 2 == 0 ? "odd" : "even");
              } else
                fe[$.id]
                  ? (l[$.id] = "group")
                  : P === 0 ||
                      l[(ee = ce[P - 1]) == null ? void 0 : ee.id].includes(
                        "group",
                      )
                    ? (l[$.id] = "odd")
                    : (l[$.id] =
                        l[(G = ce[P - 1]) == null ? void 0 : G.id] === "odd"
                          ? "even"
                          : "odd");
              return l;
            }, {})
          : {},
        Ze = () => {
          var $;
          const l =
            ($ = Ne.current) == null ? void 0 : $.querySelectorAll(".th");
          l &&
            (Array.from(l)
              .map((P) => ({
                index: P.dataset.index,
                width: P.getBoundingClientRect().width,
              }))
              .map(({ index: P, width: I }) => {
                var H, ee;
                P &&
                  ((H = xe.current) == null ||
                    H.style.setProperty(`--th-${P}-width`, I + "px"),
                  (ee = pe.current) == null ||
                    ee.style.setProperty(`--td-${P}-width`, I + "px"));
              }),
            pe.current &&
              xe.current &&
              pe.current.style.setProperty(
                "--header-scroll-width",
                xe.current.scrollWidth + "px",
              ));
        };
      (r.useLayoutEffect(() => {
        var l;
        if (Ne.current) {
          const $ =
              (l = Ne.current) == null ? void 0 : l.querySelectorAll(".th"),
            P = new ResizeObserver(pr(Ze, 100));
          return (
            $ == null || $.forEach((I) => P.observe(I)),
            () => {
              P.disconnect();
            }
          );
        }
      }, [Ne.current, xe.current, pe.current, e, t]),
        r.useLayoutEffect(() => {
          Ze();
        }),
        r.useLayoutEffect(() => {
          const l = he.current;
          if (l) {
            const $ = new ResizeObserver(() => {
              te(l.getBoundingClientRect().height);
            });
            return (
              $.observe(l),
              () => {
                $.disconnect();
              }
            );
          }
        }, [te]),
        r.useLayoutEffect(() => {
          const l = xe.current;
          if (l) {
            const $ = new ResizeObserver(() => {
              re(l.getBoundingClientRect().height);
            });
            return (
              $.observe(l),
              () => {
                $.disconnect();
              }
            );
          }
        }, [re]),
        r.useLayoutEffect(() => {
          const l = Ye.current;
          if (l) {
            const $ = new ResizeObserver(() => {
              l.dataset.empty = String(l.getBoundingClientRect().width == 0);
            });
            return (
              $.observe(l),
              () => {
                $.disconnect();
              }
            );
          }
        }, []),
        r.useLayoutEffect(() => {
          const l = he.current,
            $ = Qe.current,
            P = F.length > 0 || i || a || _;
          if (l && $ && P) {
            const I = new IntersectionObserver(
              function ([H]) {
                l &&
                  (H.isIntersecting && H.intersectionRatio > 0.99
                    ? l.setAttribute("data-shadow-left", "false")
                    : l.setAttribute("data-shadow-left", "true"));
              },
              { root: l, threshold: [0, 1] },
            );
            return (I.observe($), () => I.disconnect());
          }
        }, [F, a, i, _]),
        r.useLayoutEffect(() => {
          const l = he.current,
            $ = Je.current;
          if (l && $ && ie) {
            const P = new IntersectionObserver(
              function ([I]) {
                l &&
                  (I.isIntersecting && I.intersectionRatio > 0.99
                    ? l.setAttribute("data-shadow-right", "false")
                    : l.setAttribute("data-shadow-right", "true"));
              },
              { root: l, threshold: [0, 1] },
            );
            return (P.observe($), () => P.disconnect());
          }
        }, [ie]));
      function De(l) {
        const $ = fe[l],
          P = D[l],
          I =
            $ &&
            ((G) => {
              const z =
                G.rows.some((Y) => {
                  var X;
                  return (X = D[Y]) == null ? void 0 : X.checked;
                }) &&
                G.rows.some((Y) => {
                  var X;
                  return !((X = D[Y]) != null && X.checked);
                });
              return {
                checked: G.rows.every((Y) => {
                  var X;
                  return (X = D[Y]) == null ? void 0 : X.checked;
                }),
                indeterminate: z,
              };
            })($),
          H =
            P &&
            ((G) => {
              var je;
              const z = (je = D[G]) == null ? void 0 : je.groupId,
                Y = z ? fe[z] : void 0;
              if (!Y) return;
              const X =
                Y == null
                  ? void 0
                  : Y.rows.some((be) => {
                      var $e, Ee;
                      return be === G.toString()
                        ? !(($e = D[be]) != null && $e.checked)
                        : (Ee = D[be]) == null
                          ? void 0
                          : Ee.checked;
                    });
              return { groupId: z, value: X };
            })(l),
          ee = t.reduce((G, z) => {
            if ($) {
              const Y = $.rows.includes(z.id.toString());
              z.id === l || Y
                ? (G[z.id] = !(
                    (I != null && I.indeterminate) ||
                    (I != null && I.checked)
                  ))
                : (G[z.id] = z.id === l ? !z.selected : !!z.selected);
            } else
              ((G[z.id] = z.id === l ? !z.selected : !!z.selected),
                P &&
                  z.id === (H == null ? void 0 : H.groupId) &&
                  (G[z.id] = H == null ? void 0 : H.value));
            return G;
          }, {});
        y == null || y(ee, l);
      }
      function et(l) {
        const $ = t.reduce((P, I) => {
          const H = I.id === l ? !I.expanded : !!I.expanded;
          return ((P[I.id] = H), P);
        }, {});
        x == null || x($);
      }
      const tt = (l) => l.selected,
        rt = t.length > 0 && t.every(tt),
        Ae = t.some(tt),
        Ut = r.useCallback(
          ({ name: l, width: $ }) => {
            R == null || R({ name: l, width: $ + "px" });
          },
          [R],
        ),
        Yt = r.useCallback(
          (l, $) => {
            let P = "initial";
            ($ === "asc" && (P = "desc"),
              $ === "desc" && (P = "initial"),
              $ === "initial" && (P = "asc"),
              b == null || b({ name: l, sort: P }));
          },
          [b],
        ),
        Qt = r.useMemo(() => e.filter((l) => !!l.sort).length > 1, [e]),
        ke = (l, $, P) =>
          n.jsx(
            jn,
            {
              column: l,
              index: $,
              columnsAmount: e.length,
              showDividerForLastColumn: E,
              disableColumnResize: C,
              headerLineClamp: u,
              headerExtraLineClamp: M,
              handleResizeChange: Ut,
              handleSort: Yt,
              dimension: s,
              spacingBetweenItems: o,
              multipleSort: Qt,
              columnMinWidth: ne,
              hidden: P,
            },
            `head_${l.name}`,
          ),
        Jt = (l) => ($, P) => {
          const I = P.name !== e[e.length - 1].name || E;
          return n.jsx(
            ye,
            {
              $dimension: s,
              $resizer: I,
              style: { width: `var(--td-${P.index}-width, 100px)` },
              className: "td",
              "data-column": P.name,
              "data-row": $.id,
              children: P.renderCell
                ? P.renderCell($[P.name], $, l)
                : g
                  ? g($, P.name)
                  : n.jsx(Xr, { $cellAlign: P.cellAlign, children: $[P.name] }),
            },
            `${$.id}_${P.name}`,
          );
        },
        Zt = (l) => {
          var H, ee, G, z;
          const $ =
              ((H = l.groupRows) == null
                ? void 0
                : H.some((Y) => {
                    var X;
                    return (X = D[Y]) == null ? void 0 : X.checked;
                  })) &&
              ((ee = l.groupRows) == null
                ? void 0
                : ee.some((Y) => {
                    var X;
                    return !((X = D[Y]) != null && X.checked);
                  })),
            P = (G = l.groupRows) == null ? void 0 : G.length,
            I = P
              ? (z = l.groupRows) == null
                ? void 0
                : z.every((Y) => {
                    var X;
                    return (X = D[Y]) == null ? void 0 : X.checked;
                  })
              : l.selected;
          return n.jsx(dn, {
            row: l,
            dimension: s,
            checkboxDimension: V,
            displayRowExpansionColumn: a,
            displayRowSelectionColumn: i,
            rowsDraggable: _,
            onRowExpansionChange: et,
            onRowSelectionChange: De,
            renderCell: g,
            indeterminate: $,
            checked: I,
          });
        },
        Dt = (l, $) =>
          n.jsx(un, {
            row: l,
            dimension: s,
            checkboxDimension: V,
            columns: e,
            stickyColumns: F,
            displayRowExpansionColumn: a,
            displayRowSelectionColumn: i,
            rowsDraggable: _,
            renderBodyCell: Jt($),
            onRowExpansionChange: et,
            onRowSelectionChange: De,
          }),
        ze = (l, $) => {
          var z, Y, X, je, be;
          const P = !!fe[l.id],
            I =
              !D[l.id] ||
              ((Y = fe[(z = D[l.id]) == null ? void 0 : z.groupId]) == null
                ? void 0
                : Y.expanded),
            H = (({ row: $e, isGroupRow: Ee, index: nt, tableRows: st }) =>
              Ee
                ? !$e.expanded &&
                  $e.groupRows &&
                  nt >= st.length - ($e.groupRows.length + 1)
                : nt === st.length - 1)({
              row: l,
              isGroupRow: P,
              tableRows: ce,
              index: $,
            }),
            ee = P
              ? `var(--header-scroll-width, ${((X = xe.current) == null ? void 0 : X.scrollWidth) + "px"})`
              : void 0,
            G =
              (P || I) &&
              n.jsx(
                hn,
                {
                  dimension: s,
                  row: l,
                  underline: (H && q && !k) || !H,
                  isGroup: P,
                  groupId:
                    ((je = D[l.id]) == null ? void 0 : je.groupId) ?? null,
                  onRowClick: N,
                  onRowDoubleClick: j,
                  rowWidth: ee,
                  grey: (be = Vt[l.id]) == null ? void 0 : be.includes("even"),
                  showRowsActions: ie,
                  rowStatusMap: Kt,
                  tableRef: he,
                  headerHeight: J,
                  children: P ? Zt(l) : Dt(l, $),
                },
                `row_${l.id}`,
              );
          return G && ((f == null ? void 0 : f(l, $, G)) ?? G);
        },
        We = () => {
          var $;
          const l =
            (S == null ? void 0 : S.emptyMessage) ||
            L.locales[L.currentLocale].table.emptyMessage;
          return n.jsx(Gt, {
            $underline: q,
            $dimension: s,
            className: "tr",
            $rowWidth: `var(--header-scroll-width, ${(($ = xe.current) == null ? void 0 : $.scrollWidth) + "px"})`,
            children: n.jsx(nn, { $dimension: s, children: l }),
          });
        };
      return n.jsxs(Lt, {
        ref: Pe(T, he),
        "data-shadow-left": !1,
        "data-shadow-right": !1,
        "data-borders": k,
        "data-dragging": !1,
        ...O,
        className: `table ${O.className || ""}`,
        children: [
          n.jsxs(an, {
            ref: Ne,
            $dimension: s,
            children: [
              (i || a || _ || ie) &&
                n.jsxs(Ie, {
                  children: [
                    _ && n.jsx(Se, { $dimension: s }),
                    a && n.jsx(Ce, { $dimension: s }),
                    i &&
                      n.jsx(Le, {
                        $dimension: s,
                        children: n.jsx(Be, { dimension: V }),
                      }),
                    ie && n.jsx(xt, { $dimension: s }),
                  ],
                }),
              n.jsxs(sn, {
                $expansionColumn: a,
                $selectionColumn: i,
                $dragColumn: _,
                $overflowMenuColumn: ie,
                $dimension: s,
                children: [
                  F.length > 0 && F.map((l, $) => ke(l, $, !0)),
                  e.map((l, $) => (l.sticky ? null : ke(l, $, !0))),
                ],
              }),
            ],
          }),
          n.jsx(Wr, {
            className: "thead",
            children: n.jsxs(Fr, {
              $dimension: s,
              $greyHeader: p,
              ref: xe,
              className: "tr",
              children: [
                (i || a || F.length > 0 || _) &&
                  n.jsxs(n.Fragment, {
                    children: [
                      n.jsx(mt, { ref: Qe }),
                      n.jsxs(Ie, {
                        ref: Ve,
                        $greyHeader: p,
                        children: [
                          _ &&
                            n.jsx(Se, {
                              $dimension: s,
                              "data-draggable": !1,
                              "data-droppable": !1,
                            }),
                          a &&
                            n.jsx(Ce, {
                              $dimension: s,
                              "data-draggable": !1,
                              "data-droppable": !1,
                            }),
                          i &&
                            n.jsx(Le, {
                              $dimension: s,
                              className: "th_checkbox",
                              "data-th-column": "checkbox",
                              "data-draggable": !1,
                              "data-droppable": !1,
                              children: n.jsx(Be, {
                                dimension: V,
                                checked: rt || Ae || d,
                                indeterminate: (Ae && !rt) || h,
                                disabled: ce.length === 0 || m,
                                onChange: function (l) {
                                  const $ = t.reduce(
                                    (P, I) => (
                                      (P[I.id] = I.checkboxDisabled
                                        ? !!I.selected
                                        : !Ae),
                                      P
                                    ),
                                    {},
                                  );
                                  (y == null || y($),
                                    c == null || c(l.target.checked));
                                },
                              }),
                            }),
                          F.length > 0 && F.map((l, $) => ke(l, $)),
                        ],
                      }),
                    ],
                  }),
                n.jsx(zr, {
                  ref: Ue,
                  children: e.map((l, $) => (l.sticky ? null : ke(l, $))),
                }),
                n.jsx(Xe, { ref: Ye }),
                ie &&
                  n.jsxs(n.Fragment, {
                    children: [
                      n.jsx(xt, { $dimension: s }),
                      n.jsx(mt, { ref: Je }),
                    ],
                  }),
              ],
            }),
          }),
          A && (A.fixedRowHeight || A.estimatedRowHeight)
            ? A.fixedRowHeight
              ? n.jsx(kn, {
                  rowList: ce,
                  childHeight: A.fixedRowHeight,
                  renderRow: ze,
                  renderEmptyMessage: ce.length ? void 0 : We,
                  ref: pe,
                  className: "tbody",
                  tableRef: he,
                  tableHeight: U,
                  headerHeight: J,
                })
              : n.jsx(Bn, {
                  tableRef: he,
                  tableHeight: U,
                  headerHeight: J,
                  rowList: ce,
                  renderRow: ze,
                  renderEmptyMessage: ce.length ? void 0 : We,
                  estimatedRowHeight: A.estimatedRowHeight,
                  ref: pe,
                  className: "tbody",
                })
            : n.jsx(Ke, {
                ref: pe,
                className: "tbody",
                children: ce.length ? ce.map((l, $) => ze(l, $)) : We(),
              }),
          n.jsx(Rn, {
            onColumnDrag: W,
            onColumnDragEnd: B,
            dimension: s,
            isAnyColumnDraggable: me,
            isAnyStickyColumnDraggable: ue,
            tableRef: he,
            normalColumnsWrapperRef: Ue,
            stickyColumnsWrapperRef: Ve,
            draggedColumnCssMixin: ae,
          }),
          n.jsx(Pn, {
            onRowDrag: K,
            onRowDragEnd: se,
            dimension: s,
            rowsDraggable: _,
            tableRef: he,
            bodyRef: pe,
            rowToGroupMap: D,
            draggedRowCssMixin: de,
          }),
        ],
      });
    },
  );
Xt.displayName = "Table";
const In = ({ handlePaginationChange: e, handleResetSortCols: t, ...i }) => {
  const [a, d] = r.useState(i.pageSize || 1),
    [h, m] = r.useState(i.page || 1),
    c = i.pageSizes || [8, 20, 50, 100, 200],
    y = i.totalItems || 100,
    x = { "data-testid": lt() },
    N = { "data-testid": lt() };
  return n.jsx(kt, {
    ...i,
    onChange: ({ page: j, pageSize: b }) => {
      (e && e({ page: j, pageSize: b }), m(j), d(b), t());
    },
    style: { flexGrow: 1 },
    page: h,
    pageSize: a,
    totalItems: y,
    pageSizes: c,
    "data-dropdown-container-id": "pagination-with-dropdown",
    "data-dropdown-container-test-id": "pagination-test-id-with-dropdown",
    className: "pagination-class-name",
    pageSizeDropContainerStyle: {
      dropContainerClassName: "pageSizeDropContainerClass",
    },
    pageNumberDropContainerStyle: {
      dropContainerClassName: "pageNumberDropContainerClass",
    },
    leftButtonPropsConfig: () => x,
    rightButtonPropsConfig: () => N,
  });
};
function Ln(e, t) {
  const i = ur(),
    a = i.getQueryCache();
  return r.useSyncExternalStore(
    r.useCallback((d) => a.subscribe(cr.batchCalls(d)), [a]),
    () => i.isFetching(e),
    () => i.isFetching(e),
  );
}
const _e = (e) => {
    const t = e.split(".").reverse().join("-");
    return new Date(t).getTime();
  },
  vt = 2,
  Sn = ({ queryKey: e, ...t }) => {
    const i = Ln({ queryKey: [e] }),
      [a, d] = r.useState([...t.rowList]),
      [h, m] = r.useState([...t.columnList]),
      [c, y] = r.useState(0),
      x = (s) => {
        const p = a.map((v) => ({ ...v, expanded: s[v.id] }));
        d(p);
      },
      N = (s) => {
        const p = [...s],
          v = [...p]
            .filter((o) => !!o.sort)
            .sort((o, u) => (o.sortOrder || 0) - (u.sortOrder || 0));
        return (
          v.forEach((o, u) => {
            u < vt
              ? (o.sortOrder = u + 1)
              : ((o.sortOrder = void 0), (o.sort = void 0));
          }),
          y(v.length),
          p
        );
      },
      j = (s) =>
        s
          .filter((v) => !!v.sort)
          .sort((v, o) => (v.sortOrder || 0) - (o.sortOrder || 0))
          .reduce(
            (v, { name: o, sort: u, type: M }) => (
              u && (v[o] = { sort: u, type: M }),
              v
            ),
            {},
          ),
      b = ({ name: s, sort: p }) => {
        if (p === "initial") {
          const v = [...h].map((o) =>
            o.name === s ? { ...o, sort: void 0, sortOrder: void 0 } : { ...o },
          );
          m(N(v));
        } else if (p === "asc") {
          if (c === vt) {
            const o = h.find((u) => u.sortOrder === 1);
            o &&
              (o.sort && (o.sort = void 0),
              o.sortOrder && (o.sortOrder = void 0));
          }
          const v = [...h].map((o) => {
            const u = { ...o };
            return (
              o.name === s && ((u.sort = "asc"), (u.sortOrder = c + 1)),
              u
            );
          });
          m(N(v));
        } else
          m(
            [...h].map((v) =>
              v.name === s ? { ...v, sort: "desc" } : { ...v },
            ),
          );
      },
      R = (s, p, v, o, u) => {
        if (o === "asc")
          switch (u) {
            case "date":
              return _e(s[v]) - _e(p[v]);
            case "number":
            default:
              return (
                Number(s[v].replace(/\D/g, "")) -
                Number(p[v].replace(/\D/g, ""))
              );
          }
        else
          switch (u) {
            case "date":
              return _e(p[v]) - _e(s[v]);
            case "number":
            default:
              return (
                Number(p[v].replace(/\D/g, "")) -
                Number(s[v].replace(/\D/g, ""))
              );
          }
      };
    r.useEffect(() => {
      const s = j(h);
      if (Object.keys(s).length === 0) d([...t.rowList]);
      else {
        const p = Object.keys(s),
          v = [...a].sort((o, u) => {
            const M = R(o, u, p[0], s[p[0]].sort, s[p[0]].type);
            return !M && p.length > 1
              ? R(o, u, p[1], s[p[1]].sort, s[p[1]].type)
              : M;
          });
        d(v);
      }
    }, [t.rowList, h]);
    const g = ({ name: s, width: p }) => {
        const v = h.map((o) => (o.name === s ? { ...o, width: p } : o));
        m(v);
      },
      f = () => {
        m([...t.columnList]);
      };
    return i && a.length === 0
      ? n.jsx(fr, {})
      : n.jsxs(hr, {
          children: [
            n.jsx(Xt, {
              ...t,
              columnList: h,
              onRowExpansionChange: x,
              rowList: a,
              dimension: "m",
              onSortChange: b,
              onColumnResize: g,
            }),
            (t == null ? void 0 : t.isPagination) &&
              (t == null ? void 0 : t.pagination) &&
              n.jsx(In, {
                ...(t == null ? void 0 : t.paginationProp),
                handlePaginationChange:
                  t == null ? void 0 : t.handlePaginationChange,
                handleResetSortCols: f,
                ...(t == null ? void 0 : t.pagination),
              }),
          ],
        });
  };
export { Sn as T };
//# sourceMappingURL=TableSort-CaIL-HyR.js.map
