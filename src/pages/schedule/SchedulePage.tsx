import { filters, validateScheduleFilter } from "./lib/filters";
import { Filter, ScheduleDetails, Table } from "./ui";
import { FiltersView, useFilters } from "@features/dynamic-filters";
import { useModal } from "@features/modal";
import { Container, Page, PageBack } from "@shared/ui";
import { FC, useCallback, useState } from "react";

const SchedulePage: FC = () => {
  const [totalElements, setTotalElements] = useState<number>();
  const {
    filters: filtersValue,
    tableKey,
    variant,
    isShowFilters,
    queryFilters,
    handleResetFilters,
    handleApplyFilters,
    handleRemoveField,
    handleCloseFilters,
    handleOpenFilters,
  } = useFilters(filters, validateScheduleFilter);
  const { id, open, close } = useModal();

  const handleTotalElementsChange = useCallback(
    (total?: number) => setTotalElements(total),
    [],
  );

  return (
    <>
      <Filter
        onApplyFilters={handleApplyFilters}
        onResetFilters={handleResetFilters}
        isShowFilters={isShowFilters}
        filtersValue={filtersValue}
        variant={variant}
        onClose={handleCloseFilters}
      />
      <Page>
        <PageBack />
        <Container>
          <FiltersView
            filtersValue={filtersValue}
            handleClose={handleRemoveField}
            fields={filters}
            handleOpenFilters={handleOpenFilters}
            totalElements={totalElements}
          />
          <Table
            tableKey={tableKey}
            filters={queryFilters}
            onRowClick={open}
            onTotalElementsChange={handleTotalElementsChange}
          />
        </Container>
      </Page>
      {id && <ScheduleDetails id={id} onClose={close} />}
    </>
  );
};

export default SchedulePage;
