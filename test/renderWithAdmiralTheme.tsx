import { LIGHT_THEME } from "@admiral-ds/react-ui";
import { render, type RenderOptions } from "@testing-library/react";
import type { ReactElement } from "react";
import { ThemeProvider } from "styled-components";

/** Admiral-компоненты ожидают theme из styled-components (как в приложении). */
export function renderWithAdmiralTheme(
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">,
) {
  return render(ui, {
    ...options,
    wrapper: ({ children }) => (
      <ThemeProvider theme={LIGHT_THEME}>{children}</ThemeProvider>
    ),
  });
}
