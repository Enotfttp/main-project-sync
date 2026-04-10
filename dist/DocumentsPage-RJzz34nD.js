import {
  b as l,
  i as m,
  r as u,
  d as h,
  j as s,
  k as p,
  q as w,
  h as y,
} from "./index-DiAC0dxW.js";
import { T as f } from "./TableSort-CaIL-HyR.js";
const x = [
    { name: "docmentSourceGuid", title: "docmentSourceGuid", width: "10%" },
    { name: "id", title: "Документ id", width: "10%" },
    {
      name: "payerAccountCode",
      title: "Код счёта плательщика (payerAccountCode)",
      width: "10%",
    },
    { name: "priority", title: "Приоритет (priority)", width: "10%" },
    { name: "eventType", title: "Тип события (eventType)", width: "10%" },
    { name: "status", title: "Статус (status)", width: "10%" },
    { name: "orderStatus", title: "Статус заказа (orderStatus)", width: "10%" },
    { name: "docType", title: "Тип документа (docType)", width: "10%" },
    { name: "vkus", title: "ВКУС (vkus)", width: "10%" },
    { name: "vkusPattern", title: "Шаблон ВКУС (vkusPattern)", width: "10%" },
  ],
  S = (t) => (t == null ? void 0 : t.items),
  v = p()[0],
  g = () => {
    const { openModal: t } = l(),
      { data: n } = m({ query: { refetchInterval: 5e3, select: S } }),
      a = u.useCallback(
        (r) => {
          t("modalDocument", { params: { id: r ? String(r) : "new" } });
        },
        [t],
      ),
      i = u.useMemo(() => {
        if (!n) return [];
        const r = [...n],
          o = {};
        return (
          r.forEach((e) => {
            e != null &&
              e.documentSourceGuid &&
              (o[e.documentSourceGuid] || (o[e.documentSourceGuid] = []),
              o[e.documentSourceGuid].push(e.id));
          }),
          Object.entries(o).forEach(([e, d]) => {
            r.push({
              id: e,
              expanded: !0,
              groupTitle: e,
              groupRows: d,
              hover: !1,
            });
          }),
          r
        );
      }, [n]),
      c = u.useMemo(() => (i ? h(i) : []), [i]);
    return s.jsx(f, {
      greyHeader: !0,
      showDividerForLastColumn: !0,
      showBorders: !0,
      showLastRowUnderline: !0,
      queryKey: v,
      rowList: c,
      onRowClick: a,
      columnList: x,
      showRowsActions: !0,
    });
  },
  T = w.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`,
  j = () =>
    s.jsxs(T, {
      children: [
        s.jsx(y, { font: "Header/H1", children: "Документы" }),
        s.jsx(g, {}),
      ],
    });
export { j as default };
//# sourceMappingURL=DocumentsPage-RJzz34nD.js.map
