import {
  filters,
  toScheduleFilter,
  validateScheduleFilter,
} from "../../lib/filters";
import { useFetchSchedules } from "@entities/schedule/api/hook";
import { DynamicFilters, TFilterValue } from "@features/dynamic-filters";
import React from "react";

interface FilterSectionProps {
  onApplyFilters: (filters: TFilterValue, variant?: string) => void;
  onResetFilters: () => void;
  onClose: () => void;
  isShowFilters: boolean;
  filtersValue?: TFilterValue;
  variant?: string;
}

export const Filter: React.FC<FilterSectionProps> = ({
  onApplyFilters,
  onResetFilters,
  onClose,
  isShowFilters,
  filtersValue,
  variant,
}) => {
  const fetchRequests = useFetchSchedules();

  const handleApply = async (
    filterValues: TFilterValue,
    nextVariant?: string,
  ) => {
    await fetchRequests({
      filters: toScheduleFilter(filterValues),
    });

    onApplyFilters(filterValues, nextVariant);
    onClose();
  };

  return (
    <DynamicFilters
      isShowFilters={isShowFilters}
      fields={filters}
      filtersValue={filtersValue}
      variant={variant}
      onCancel={onClose}
      onReset={onResetFilters}
      onApply={handleApply}
      validateFilter={validateScheduleFilter}
    />
  );
};
