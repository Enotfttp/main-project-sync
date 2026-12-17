import {
  StyledAdditionalBlock,
  StyledBgBlock,
  StyledFilter,
  StyledFilterActions,
  StyledFilterActionsGroup,
  StyledFilterBody,
  StyledFilterError,
  StyledFilterField,
  StyledFilterHeader,
  StyledFilterTitle,
} from "./DynamicFilters.styled";
import { renderField } from "./RenderFields";
import { hasFilledFilter } from "../lib/hasFilledFilter";
import { validate } from "../lib/validate";
import { FilterConfig, TFilterValue } from "../model/DynamicFilters.types";
import { IRenderField } from "../model/RenderFields.types";
import { ServiceCloseOutline } from "@admiral-ds/icons";
import {
  Button,
  ContentSwitcher,
  ContentSwitcherItem,
  IconButton,
  T,
} from "@admiral-ds/react-ui";
import { getErrorMessage } from "@shared/api";
import { FORM_ERROR } from "final-form";
import { FC, useCallback, useEffect, useMemo, useState } from "react";
import { Form } from "react-final-form";

const getInitialValues = (
  fields: IRenderField[],
  filtersValue?: TFilterValue,
): TFilterValue =>
  fields.reduce<TFilterValue>((acc, field) => {
    acc[field.name] =
      filtersValue?.[field.name]?.toString() ?? field.defaultValue ?? null;
    return acc;
  }, {});

const EMPTY_FILTER_ERROR = "Укажите фильтры для поиска";

const DismissEmptyError: FC<{
  values: TFilterValue;
  error: string | null;
  onClear: () => void;
}> = ({ values, error, onClear }) => {
  useEffect(() => {
    if (error === EMPTY_FILTER_ERROR && hasFilledFilter(values)) onClear();
  }, [error, onClear, values]);

  return null;
};

const getVariantIndex = (
  variants: readonly { label: string }[] | undefined,
  variant?: string,
) => {
  if (!variants?.length || !variant) return 0;

  const index = variants.findIndex((item) => item.label === variant);
  return index >= 0 ? index : 0;
};

export const DynamicFilters: FC<FilterConfig> = ({
  onVariantChange,
  onApply,
  onReset,
  onCancel,
  isShowFilters = true,
  filtersValue,
  variant,
  validateFilter,
  ...props
}) => {
  const variants = "variants" in props ? props.variants : undefined;
  const appliedIndex = getVariantIndex(variants, variant);
  const [selectedIndex, setSelectedIndex] = useState(appliedIndex);
  const [applyError, setApplyError] = useState<string | null>(null);
  const clearApplyError = useCallback(() => setApplyError(null), []);
  // Пересоздаём форму при сбросе: иначе RFF вернёт applied-значения,
  // а DateField оставит незавершённую маску при value === null
  const [formKey, setFormKey] = useState(0);
  const [cleared, setCleared] = useState(false);
  const activeVariant = variants?.[selectedIndex];
  const fields = activeVariant?.fields ?? props.fields ?? [];

  if (filtersValue && cleared) {
    setCleared(false);
  }

  const initialValues = useMemo(
    () => getInitialValues(fields, cleared ? undefined : filtersValue),
    [cleared, fields, filtersValue],
  );

  // Пока панель закрыта, черновик не должен расходиться с уже применённым вариантом
  if (!isShowFilters && selectedIndex !== appliedIndex) {
    setSelectedIndex(appliedIndex);
  }

  const handleVariantChange = (index: number) => {
    const nextVariant = variants?.[index];
    if (!nextVariant || index === selectedIndex) return;

    setSelectedIndex(index);
    setApplyError(null);
    onVariantChange?.(nextVariant.label);
  };

  const handleReset = () => {
    setCleared(true);
    setApplyError(null);
    onReset?.();
    setFormKey((key) => key + 1);
  };

  const onSubmit = async (values: TFilterValue) => {
    if (!hasFilledFilter(values)) {
      setApplyError(validateFilter?.(values) || EMPTY_FILTER_ERROR);
      return;
    }

    setApplyError(null);
    try {
      await onApply?.(values, activeVariant?.label);
    } catch (error) {
      setApplyError(getErrorMessage(error));
    }
  };

  if (!isShowFilters) return null;

  return (
    <StyledBgBlock>
      <StyledAdditionalBlock>
        <Form<TFilterValue>
          key={`${activeVariant?.label ?? "fields"}-${formKey}`}
          initialValues={initialValues}
          onSubmit={onSubmit}
          // Пустая форма не проверяет поля: иначе обязательная дата
          // перехватывает сабмит, и общее сообщение не появляется.
          validate={(values) => {
            if (!hasFilledFilter(values)) return {};

            const errors: Record<string, string> = {
              ...validate(values, fields),
            };
            const filterError = validateFilter?.(values);
            if (filterError) errors[FORM_ERROR] = filterError;

            return errors;
          }}
        >
          {({ handleSubmit, submitting, values, error, submitFailed }) => {
            const message = !hasFilledFilter(values)
              ? applyError || (submitFailed ? EMPTY_FILTER_ERROR : null)
              : applyError || error;

            return (
              <form onSubmit={handleSubmit}>
                <DismissEmptyError
                  values={values}
                  error={applyError}
                  onClear={clearApplyError}
                />
                <StyledFilter>
                  <StyledFilterHeader>
                    <StyledFilterTitle>
                      <T font="Header/H6">Фильтры</T>
                      {variants && variants.length > 1 && (
                        <ContentSwitcher dimension="s" appearance="primary">
                          {variants.map((item, index) => (
                            <ContentSwitcherItem
                              key={item.label}
                              type="button"
                              active={index === selectedIndex}
                              onClick={() => handleVariantChange(index)}
                            >
                              {item.label}
                            </ContentSwitcherItem>
                          ))}
                        </ContentSwitcher>
                      )}
                    </StyledFilterTitle>

                    <IconButton
                      dimension="s"
                      type="button"
                      onClick={() => onCancel?.()}
                    >
                      <ServiceCloseOutline />
                    </IconButton>
                  </StyledFilterHeader>
                  <StyledFilterBody>
                    {fields.map((field) => (
                      <StyledFilterField key={field.id}>
                        {renderField(field)}
                      </StyledFilterField>
                    ))}
                  </StyledFilterBody>

                  {message && (
                    <StyledFilterError>
                      <T font="Body/Body 2 Short" color="Error/Error 60 Main">
                        {message}
                      </T>
                    </StyledFilterError>
                  )}

                  <StyledFilterActions>
                    <Button
                      dimension="s"
                      onClick={handleReset}
                      appearance="secondary"
                      type="button"
                    >
                      Сбросить фильтр
                    </Button>
                    <StyledFilterActionsGroup>
                      <Button
                        dimension="s"
                        appearance="secondary"
                        type="button"
                        onClick={() => onCancel?.()}
                      >
                        Отмена
                      </Button>
                      <Button
                        loading={submitting}
                        dimension="s"
                        type="submit"
                        appearance="primary"
                      >
                        Применить
                      </Button>
                    </StyledFilterActionsGroup>
                  </StyledFilterActions>
                </StyledFilter>
              </form>
            );
          }}
        </Form>
      </StyledAdditionalBlock>
    </StyledBgBlock>
  );
};
