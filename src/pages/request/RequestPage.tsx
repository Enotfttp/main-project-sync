import { filterVariants, validateRequestFilter } from "./lib/filters";
import { Filter, RequestDetails, Table } from "./ui";
import {
  FiltersView,
  getVariantFields,
  useFilters,
} from "@features/dynamic-filters";
import { useModal } from "@features/modal";
import { Container, Page, PageBack } from "@shared/ui";
import { FC, useCallback, useState } from "react";

const RequestPage: FC = () => {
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
  } = useFilters({ variants: filterVariants }, validateRequestFilter);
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
            fields={getVariantFields(filterVariants, variant)}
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
      {id && <RequestDetails id={id} onClose={close} />}
    </>
  );
};

export default RequestPage;
