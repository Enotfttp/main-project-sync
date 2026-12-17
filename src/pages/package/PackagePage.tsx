import { filters, validatePackageFilter } from "./lib/filters";
import { Filter, PackageDetails, Table } from "./ui";
import { FiltersView, useFilters } from "@features/dynamic-filters";
import { useModal } from "@features/modal";
import { Container, Page, PageBack } from "@shared/ui";
import { FC, useCallback, useState } from "react";

const PackagePage: FC = () => {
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
  } = useFilters(filters, validatePackageFilter);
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
            totalElements={totalElements}
            filtersValue={filtersValue}
            handleClose={handleRemoveField}
            fields={filters}
            handleOpenFilters={handleOpenFilters}
          />
          <Table
            tableKey={tableKey}
            filters={queryFilters}
            onRowClick={open}
            onTotalElementsChange={handleTotalElementsChange}
          />
        </Container>
      </Page>
      {id && <PackageDetails id={id} onClose={close} />}
    </>
  );
};

export default PackagePage;
