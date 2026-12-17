import { getVariantFields } from "../lib/getVariantFields";
import { hasFilledFilter } from "../lib/hasFilledFilter";
import { validate } from "../lib/validate";
import {
  FilterValidator,
  FilterVariant,
  TFilterValue,
} from "../model/DynamicFilters.types";
import { useFiltersStore } from "../model/filtersStore";
import { IRenderField } from "../model/RenderFields.types";
import { resolvePageNavigation } from "@shared/lib";
import { useCallback, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const filterSectionId = (pathname: string) =>
  pathname.split("/")[1] || null;

const hasFilterErrors = (
  values: TFilterValue | undefined,
  fields?: IRenderField[],
  validateFilter?: FilterValidator,
) => {
  const filled = values ?? {};
  const fieldErrors = fields?.length ? validate(filled, fields) : {};

  return Object.keys(fieldErrors).length > 0 || !!validateFilter?.(filled);
};

const resolveFields = (
  config: IRenderField[] | { variants: readonly FilterVariant[] } | undefined,
  variant?: string,
): IRenderField[] | undefined => {
  if (!config) return undefined;
  if (Array.isArray(config)) return config;
  return getVariantFields(config.variants, variant);
};

const toQueryFilters = (
  values: TFilterValue | undefined,
  fields?: IRenderField[],
  validateFilter?: FilterValidator,
) =>
  hasFilledFilter(values) && !hasFilterErrors(values, fields, validateFilter)
    ? values
    : undefined;

export const useFilters = (
  config?: IRenderField[] | { variants: readonly FilterVariant[] },
  validateFilter?: FilterValidator,
) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const pageId = filterSectionId(pathname);
  const page = useFiltersStore((state) =>
    pageId ? state.pages[pageId] : undefined,
  );
  const [tableKey, setTableKey] = useState(0);
  const fields = resolveFields(config, page?.variant);
  // Последний успешно применённый набор. Таблица читает его только при закрытой панели.
  const [appliedFilters, setAppliedFilters] = useState<
    TFilterValue | undefined
  >(() => toQueryFilters(page?.filters, fields, validateFilter));

  const bumpTable = useCallback(() => {
    setTableKey((prev) => prev + 1);
  }, []);

  const handleApplyFilters = useCallback(
    (newFilters: TFilterValue, variant?: string) => {
      if (!pageId) return;
      useFiltersStore.getState().applyFilters(pageId, newFilters, variant);
      setAppliedFilters(
        toQueryFilters(
          newFilters,
          resolveFields(config, variant),
          validateFilter,
        ),
      );
      bumpTable();
    },
    [bumpTable, config, pageId, validateFilter],
  );

  const handleCloseFilters = useCallback(() => {
    if (!pageId) return;

    const page = useFiltersStore.getState().pages[pageId];
    const filters = page?.filters;
    // applyFilters уже записал новый вариант, а рендер с его полями ещё не прошёл.
    // Иначе закрытие сверяет значения с прошлым вариантом и отменяет первый клик.
    const currentFields = resolveFields(config, page?.variant);
    const canShowTable =
      hasFilledFilter(filters) &&
      !hasFilterErrors(filters, currentFields, validateFilter);

    // Пустой набор — уходим со страницы. Невалидный (например, удалили дату) —
    // панель остаётся открытой, без отката удалённых полей.
    if (!canShowTable) {
      if (!hasFilledFilter(filters)) {
        const back = resolvePageNavigation(pathname);
        if (back) navigate(back.to);
      }
      return;
    }

    useFiltersStore.getState().setShowFilters(pageId, false);
  }, [config, navigate, pageId, pathname, validateFilter]);

  const handleOpenFilters = useCallback(() => {
    if (!pageId) return;
    useFiltersStore.getState().setShowFilters(pageId, true);
  }, [pageId]);

  const handleResetFilters = useCallback(() => {
    if (!pageId) return;
    useFiltersStore.getState().resetFilters(pageId);
    setAppliedFilters(undefined);
    bumpTable();
  }, [bumpTable, pageId]);

  const handleRemoveField = useCallback(
    (id: string) => {
      if (!pageId) return;

      useFiltersStore.getState().removeField(pageId, id);
      setAppliedFilters(undefined);

      const page = useFiltersStore.getState().pages[pageId];
      const nextFilters = page?.filters;
      const currentFields = resolveFields(config, page?.variant);
      if (
        hasFilledFilter(nextFilters) &&
        hasFilterErrors(nextFilters, currentFields, validateFilter)
      ) {
        useFiltersStore.getState().setShowFilters(pageId, true);
      }

      bumpTable();
    },
    [bumpTable, config, pageId, validateFilter],
  );

  const isShowFilters = page?.isShowFilters ?? true;

  return {
    filters: page?.filters,
    // Пока открыта форма, таблицу не кормим — иначе снова уйдём в запрос.
    queryFilters: isShowFilters ? undefined : appliedFilters,
    tableKey,
    isShowFilters,
    variant: page?.variant,
    handleApplyFilters,
    handleResetFilters,
    handleRemoveField,
    handleCloseFilters,
    handleOpenFilters,
  };
};
