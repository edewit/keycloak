import { expect, test } from "vitest";
import {
  formStateToStoredHeaders,
  storedHeadersToFormState,
  storedHeaderToFieldState,
} from "./browserSecurityHeaderModes";

test("absent keys map to inherit", () => {
  expect(storedHeaderToFieldState(undefined, "xFrameOptions")).toEqual({
    mode: "inherit",
    value: "",
  });
  expect(storedHeaderToFieldState({}, "xFrameOptions")).toEqual({
    mode: "inherit",
    value: "",
  });
});

test("empty string maps to disabled", () => {
  expect(
    storedHeaderToFieldState({ xFrameOptions: "" }, "xFrameOptions"),
  ).toEqual({ mode: "disabled", value: "" });
});

test("nonempty value maps to enabled", () => {
  expect(
    storedHeaderToFieldState({ xFrameOptions: "DENY" }, "xFrameOptions"),
  ).toEqual({ mode: "enabled", value: "DENY" });
});

test("saving only enabled and disabled keys preserves inherit", () => {
  const formState = storedHeadersToFormState(undefined);
  formState.xFrameOptions = { mode: "enabled", value: "DENY" };
  formState.contentSecurityPolicy = { mode: "disabled", value: "" };

  expect(formStateToStoredHeaders(formState, undefined)).toEqual({
    xFrameOptions: "DENY",
    contentSecurityPolicy: "",
  });
});

test("saving all inherit on an absent map keeps the map absent", () => {
  expect(
    formStateToStoredHeaders(storedHeadersToFormState(undefined), undefined),
  ).toBeUndefined();
});

test("saving all inherit on an empty map keeps an empty map", () => {
  expect(formStateToStoredHeaders(storedHeadersToFormState({}), {})).toEqual(
    {},
  );
});

test("preserves unknown stored keys", () => {
  const stored = {
    xFrameOptions: "SAMEORIGIN",
    exampleHeader: "custom",
  };
  const formState = storedHeadersToFormState(stored);
  formState.xFrameOptions = { mode: "enabled", value: "DENY" };

  expect(formStateToStoredHeaders(formState, stored)).toEqual({
    exampleHeader: "custom",
    xFrameOptions: "DENY",
  });
});

test("switching a stored value to inherit removes that key", () => {
  const stored = {
    xFrameOptions: "SAMEORIGIN",
    referrerPolicy: "no-referrer",
  };
  const formState = storedHeadersToFormState(stored);
  formState.xFrameOptions = { mode: "inherit", value: "" };

  expect(formStateToStoredHeaders(formState, stored)).toEqual({
    referrerPolicy: "no-referrer",
  });
});
