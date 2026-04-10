import { ComcRequestContentDtoEventType } from "@entities/artemis-tipp-incoming-messages";
import {
  PaymentScheduleData,
  PaymentSchedulesData,
} from "@widgets/Modals/ModalAddRequest/components";
import { EMPTY_COMC_MESSAGE } from "@widgets/Modals/ModalAddRequest/utils";
import { screen } from "@testing-library/react";
import arrayMutators from "final-form-arrays";
import { Form } from "react-final-form";
import { describe, expect, it } from "vitest";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";

const baseSchedule = EMPTY_COMC_MESSAGE.comcMessages.paymentSchedule[0];
const baseSchedules = EMPTY_COMC_MESSAGE.comcMessages.paymentSchedules[0];

describe("PaymentScheduleData / PaymentSchedulesData", () => {
  it("рендерит блоки Payment Schedule и кнопки", () => {
    renderWithAdmiralTheme(
      <Form
        onSubmit={() => {}}
        mutators={{ ...arrayMutators }}
        initialValues={{
          comcMessages: [
            {
              ...EMPTY_COMC_MESSAGE.comcMessages,
              eventType: ComcRequestContentDtoEventType.PACKAGE_ACTIVATION,
              paymentSchedule: [
                { ...baseSchedule, id: "p1" },
                { ...baseSchedule, id: "p2" },
              ],
              paymentSchedules: [{ ...baseSchedules, id: "s1" }],
            },
          ],
        }}
        render={() => (
          <>
            <PaymentScheduleData name="comcMessages[0]" />
            <PaymentSchedulesData name="comcMessages[0]" />
          </>
        )}
      />,
    );

    expect(screen.getByText(/Payment Schedule \(2\)/)).toBeInTheDocument();
    expect(screen.getByText(/Payment Schedules \(1\)/)).toBeInTheDocument();
  });
});
