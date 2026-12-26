// ** External Imports
import { faCoffee } from "@fortawesome/free-solid-svg-icons";
import { isFunction } from "es-toolkit/compat";
import { expect, test } from "vitest";

// ** Core Imports
import {
  SEMANTIC_ICON_NAMES,
  type SemanticIconName,
} from "@bridge-ui/core/Adapters";

// ** Local Imports
import {
  createFontAwesomeIconAdapter,
  wrapFaIcon,
} from "@/react/icon-fontawesome";

test("it should resolve every semantic icon name", () => {
  const adapter = createFontAwesomeIconAdapter();

  for (const name of [
    ...SEMANTIC_ICON_NAMES,
    "gripVertical",
    "moreHorizontal",
  ] as const) {
    expect(adapter.resolve(name as SemanticIconName)).toBeTruthy();
  }
});

test("it should wrap Font Awesome definitions via normalize", () => {
  const adapter = createFontAwesomeIconAdapter();
  const wrapped = adapter.normalize?.(faCoffee);

  expect(isFunction(wrapped)).toBe(true);
  expect(wrapped).toBe(wrapFaIcon(faCoffee));
});
