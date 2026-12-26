// ** External Imports
import { expect, test } from "vitest";

// ** Core Imports
import {
  SEMANTIC_ICON_NAMES,
  type SemanticIconName,
} from "@bridge-ui/core/Adapters";

// ** Local Imports
import { createPhosphorIconAdapter } from "@/react/icon-phosphor";

test("it should resolve every semantic icon name", () => {
  const adapter = createPhosphorIconAdapter();

  for (const name of [
    ...SEMANTIC_ICON_NAMES,
    "gripVertical",
    "moreHorizontal",
  ] as const) {
    expect(adapter.resolve(name as SemanticIconName)).toBeTruthy();
  }
});
