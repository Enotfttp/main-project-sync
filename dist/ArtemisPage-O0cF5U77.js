import {
  s as N,
  q as c,
  t as L,
  A as g,
  r as o,
  c as E,
  j as a,
  a as k,
  T as C,
  I as O,
  u as T,
  b as _,
  g as q,
  d as B,
  e as A,
  f as H,
  h as D,
  B as R,
} from "./index-DiAC0dxW.js";
import { T as I } from "./TableSort-CaIL-HyR.js";
const G = g`
  background: ${({ $background: e, theme: r }) => {
    switch (e) {
      case "success":
      case "green":
        return `var(--admiral-color-Success_Success50Main, ${r.color["Success/Success 50 Main"]})`;
      case "primary":
      case "blue":
        return `var(--admiral-color-Primary_Primary60Main, ${r.color["Primary/Primary 60 Main"]})`;
      case "danger":
      case "red":
        return `var(--admiral-color-Error_Error60Main, ${r.color["Error/Error 60 Main"]})`;
      case "warning":
      case "orange":
        return `var(--admiral-color-Warning_Warning50Main, ${r.color["Warning/Warning 50 Main"]})`;
      default:
        return e;
    }
  }};
`,
  F = g`
  background: ${({ $background: e, theme: r }) => {
    switch (e) {
      case "success":
      case "green":
        return `var(--admiral-color-Success_Success10, ${r.color["Success/Success 10"]})`;
      case "primary":
      case "blue":
        return `var(--admiral-color-Primary_Primary10, ${r.color["Primary/Primary 10"]})`;
      case "danger":
      case "red":
        return `var(--admiral-color-Error_Error10, ${r.color["Error/Error 10"]})`;
      case "warning":
      case "orange":
        return `var(--admiral-color-Warning_Warning10, ${r.color["Warning/Warning 10"]})`;
      case "neutral":
        return `var(--admiral-color-Opacity_Neutral8, ${r.color["Opacity/Neutral 8"]})`;
      default:
        return (
          e ||
          `var(--admiral-color-Opacity_Neutral8, ${r.color["Opacity/Neutral 8"]})`
        );
    }
  }};
`,
  K = g`
  border: 1px solid
    ${({ $border: e, theme: r }) => {
      switch (e) {
        case "success":
        case "green":
          return `var(--admiral-color-Success_Success40, ${r.color["Success/Success 40"]})`;
        case "primary":
        case "blue":
          return `var(--admiral-color-Primary_Primary50, ${r.color["Primary/Primary 50"]})`;
        case "danger":
        case "red":
          return `var(--admiral-color-Error_Error50, ${r.color["Error/Error 50"]})`;
        case "warning":
        case "orange":
          return `var(--admiral-color-Warning_Warning40, ${r.color["Warning/Warning 40"]})`;
        case "neutral":
          return `var(--admiral-color-Neutral_Neutral40, ${r.color["Neutral/Neutral 40"]})`;
        default:
          return (
            e ||
            `var(--admiral-color-Neutral_Neutral40, ${r.color["Neutral/Neutral 40"]})`
          );
      }
    }};
`,
  Q = g`
  background: ${({ $backgroundHover: e, theme: r }) => {
    switch (e) {
      case "success":
      case "green":
        return `var(--admiral-color-Success_Success20, ${r.color["Success/Success 20"]})`;
      case "primary":
      case "blue":
        return `var(--admiral-color-Primary_Primary20, ${r.color["Primary/Primary 20"]})`;
      case "danger":
      case "red":
        return `var(--admiral-color-Error_Error20, ${r.color["Error/Error 20"]})`;
      case "warning":
      case "orange":
        return `var(--admiral-color-Warning_Warning20, ${r.color["Warning/Warning 20"]})`;
      case "neutral":
        return `var(--admiral-color-Opacity_Neutral12, ${r.color["Opacity/Neutral 12"]})`;
      default:
        return (
          e ||
          `var(--admiral-color-Opacity_Neutral12, ${r.color["Opacity/Neutral 12"]})`
        );
    }
  }};
`,
  U = c.button`
  position: relative;
  box-sizing: border-box;
  max-width: 100%;

  ${({ $dimension: e }) => `
    height: ${e === "s" ? 20 : 24}px;
    padding: ${e === "s" ? 1 : 3}px ${e === "s" ? 5 : 7}px;
  `}

  ${({ $width: e }) => e && `width: ${typeof e == "number" ? `${e}px` : e};`}
  border-radius: var(--admiral-border-radius-Small, ${(e) => N(e.theme.shape)});
  ${({ $statusViaBackground: e, theme: r }) => (e ? F : `background: var(--admiral-color-Opacity_Neutral8, ${r.color["Opacity/Neutral 8"]});`)}
  ${({ $statusViaBackground: e }) => (e ? K : "border: 1px solid transparent;")}

  display: inline-flex;
  align-items: center;
  cursor: ${({ $clickable: e }) => (e ? "pointer" : "default")};

  &:hover,
  &:active {
    ${({ $statusViaBackground: e, $clickable: r }) => (r && !e ? "border: 1px solid transparent;" : "")}
    ${({ $statusViaBackground: e, theme: r, $clickable: t }) => (t ? (e ? Q : `background: var(--admiral-color-Opacity_Neutral12, ${r.color["Opacity/Neutral 12"]});`) : "")}
  }

  &:focus-visible {
    outline: none;

    &:before {
      content: '';
      position: absolute;
      top: -4px;
      bottom: -4px;
      left: -4px;
      right: -4px;
      border-radius: var(--admiral-border-radius-Small, ${(e) => N(e.theme.shape)});
      border: 2px solid var(--admiral-color-Primary_Primary60Main, ${(e) => e.theme.color["Primary/Primary 60 Main"]});
    }
  }
`,
  V = c.span`
  color: var(--admiral-color-Neutral_Neutral90, ${(e) => e.theme.color["Neutral/Neutral 90"]});
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  ${L["Caption/Caption 1"]}
`,
  z = c.div`
  display: flex;
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 6px;
  ${G}
`,
  J = c.div`
  display: flex;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-right: 4px;

  & *[fill^='#'] {
    fill: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
  }
`,
  X = c.div`
  display: flex;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-left: 4px;

  & *[fill^='#'] {
    fill: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
  }

  &:hover {
    & *[fill^='#'] {
      fill: var(--admiral-color-Neutral_Neutral50, ${(e) => e.theme.color["Neutral/Neutral 50"]});
    }
  }
`,
  S = o.forwardRef(
    (
      {
        children: e,
        kind: r = "neutral",
        dimension: t = "m",
        width: i,
        statusViaBackground: u = !1,
        isBorderHidden: d = !1,
        icon: p,
        statusIcon: l,
        onClick: y,
        ...j
      },
      P,
    ) => {
      const f = o.useRef(null),
        b = o.useRef(null),
        [h, $] = o.useState(!1),
        [w, v] = o.useState(!1),
        x =
          typeof r == "object" ? (r.background ? r.background : "neutral") : r,
        M = d
          ? "transparent"
          : typeof r == "object"
            ? r.background && r.border
              ? r.border
              : "neutral"
            : r,
        W =
          typeof r == "object"
            ? r.backgroundHover
              ? r.backgroundHover
              : r.background
                ? r.background
                : "neutral"
            : r;
      return (
        o.useLayoutEffect(() => {
          const n = b.current;
          n && E(n) !== h && $(E(n));
        }, [w, $]),
        o.useLayoutEffect(() => {
          function n() {
            v(!0);
          }
          function m() {
            v(!1);
          }
          const s = f.current;
          if (s)
            return (
              s.addEventListener("mouseenter", n),
              s.addEventListener("mouseleave", m),
              s.addEventListener("focus", n),
              s.addEventListener("blur", m),
              () => {
                (s.removeEventListener("mouseenter", n),
                  s.removeEventListener("mouseleave", m),
                  s.removeEventListener("focus", n),
                  s.removeEventListener("blur", m));
              }
            );
        }, [v]),
        a.jsxs(a.Fragment, {
          children: [
            a.jsxs(U, {
              ref: k(P, f),
              $width: i,
              onClick: y,
              $clickable: !!y,
              $statusViaBackground: u,
              $border: M,
              $background: x,
              $backgroundHover: W,
              $dimension: t,
              type: "button",
              ...j,
              children: [
                x !== "neutral" && !u && a.jsx(z, { $background: x }),
                u && p && a.jsx(J, { children: p }),
                e && a.jsx(V, { ref: b, children: e }),
                l && a.jsx(X, { children: l }),
              ],
            }),
            w &&
              h &&
              a.jsx(C, { targetElement: f.current, renderContent: () => e }),
          ],
        })
      );
    },
  );
S.displayName = "Tag";
const Y = o.forwardRef(({ dimension: e = "m", ...r }, t) =>
    a.jsx(O, {
      ref: t,
      dimension: e === "s" || e === "m" ? "mBig" : "lBig",
      highlightFocus: !1,
      ...r,
      children: r.children,
    }),
  ),
  Z = c.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`,
  rr = c.div`
  display: flex;
  justify-content: flex-end;
  gap: 20px !important;
`,
  er = {
    DELIVERED: { kind: "warning", text: "В процессе" },
    ERROR: { kind: "danger", text: "Ошибка" },
  },
  ar = [
    { name: "id", title: "Uuid сообщения", width: "25%" },
    {
      name: "status",
      title: "Статус",
      width: "25%",
      renderCell: (e) => {
        const r = er[e];
        return a.jsx(S, { kind: r.kind, children: r.text });
      },
    },
    { name: "statusCode", title: "Статус код", width: "25%" },
    { name: "statusDescription", title: "Описание статуса", width: "25%" },
  ],
  or = c.div`
  display: flex;
  width: 100%;
`,
  tr = A(Y),
  lr = H()[0],
  sr = ({ openRequestModal: e }) => {
    const { data: r } = T({ query: { refetchInterval: 5e3 } }),
      { openModal: t } = _(),
      i = o.useCallback(
        (l) => {
          e(l);
        },
        [e],
      ),
      u = o.useCallback(
        (l) => {
          t("modalRequestDelete", { params: { id: l } });
        },
        [t],
      ),
      d = o.useMemo(
        () =>
          Array.isArray(r)
            ? r == null
              ? void 0
              : r.map((l) => ({
                  id: l.messageId,
                  ...l,
                  actionRender: () =>
                    a.jsx(or, {
                      children: a.jsx(tr, {
                        renderContent: () => "Удалить текущий запрос",
                        onClick: () => u(l.messageId),
                        children: a.jsx(q, {}),
                      }),
                    }),
                }))
            : [],
        [r, u],
      ),
      p = o.useMemo(() => B(d) || [], [d]);
    return a.jsx(I, {
      greyHeader: !0,
      showDividerForLastColumn: !0,
      showBorders: !0,
      showLastRowUnderline: !0,
      queryKey: lr,
      rowList: p,
      onRowClick: i,
      columnList: ar,
      showRowsActions: !0,
    });
  },
  ir = () => {
    const { openModal: e } = _(),
      r = (i) => {
        e("modalRequestType", { params: { id: i ? String(i) : "new" } });
      },
      t = () => {
        e("modalRequestDelete", {});
      };
    return a.jsxs(Z, {
      children: [
        a.jsx(D, { font: "Header/H1", children: "Артемис" }),
        a.jsxs(rr, {
          dimension: "m",
          children: [
            a.jsx(R, {
              dimension: "m",
              onClick: () => r(),
              children: "Создать новый запрос",
            }),
            a.jsx(R, {
              dimension: "m",
              appearance: "danger",
              onClick: t,
              children: "Удалить все запросы",
            }),
          ],
        }),
        a.jsx(sr, { openRequestModal: r }),
      ],
    });
  };
export { ir as default };
//# sourceMappingURL=ArtemisPage-O0cF5U77.js.map
