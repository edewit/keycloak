export const BROWSER_SECURITY_HEADER_KEYS = [
  "xFrameOptions",
  "contentSecurityPolicy",
  "contentSecurityPolicyReportOnly",
  "xContentTypeOptions",
  "xRobotsTag",
  "strictTransportSecurity",
  "referrerPolicy",
] as const;

export type BrowserSecurityHeaderKey =
  (typeof BROWSER_SECURITY_HEADER_KEYS)[number];

export type BrowserSecurityHeaderMode = "inherit" | "enabled" | "disabled";

export type BrowserSecurityHeaderFieldState = {
  mode: BrowserSecurityHeaderMode;
  value: string;
};

export type BrowserSecurityHeadersFormState = Record<
  BrowserSecurityHeaderKey,
  BrowserSecurityHeaderFieldState
>;

export const BROWSER_SECURITY_HEADER_FIELDS: {
  key: BrowserSecurityHeaderKey;
  url: string;
}[] = [
  {
    key: "xFrameOptions",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options",
  },
  {
    key: "contentSecurityPolicy",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy",
  },
  {
    key: "contentSecurityPolicyReportOnly",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy-Report-Only",
  },
  {
    key: "xContentTypeOptions",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options",
  },
  {
    key: "xRobotsTag",
    url: "https://developers.google.com/search/docs/advanced/robots/robots_meta_tag",
  },
  {
    key: "strictTransportSecurity",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security",
  },
  {
    key: "referrerPolicy",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy",
  },
];

const knownKeys = new Set<string>(BROWSER_SECURITY_HEADER_KEYS);

export function storedHeaderToFieldState(
  stored: Readonly<Record<string, string>> | undefined,
  key: BrowserSecurityHeaderKey,
): BrowserSecurityHeaderFieldState {
  if (!stored || !Object.hasOwn(stored, key)) {
    return { mode: "inherit", value: "" };
  }

  const value = stored[key] ?? "";
  if (value === "") {
    return { mode: "disabled", value: "" };
  }

  return { mode: "enabled", value };
}

export function storedHeadersToFormState(
  stored: Readonly<Record<string, string>> | undefined,
): BrowserSecurityHeadersFormState {
  return Object.fromEntries(
    BROWSER_SECURITY_HEADER_KEYS.map((key) => [
      key,
      storedHeaderToFieldState(stored, key),
    ]),
  ) as BrowserSecurityHeadersFormState;
}

export function formStateToStoredHeaders(
  formState: Readonly<BrowserSecurityHeadersFormState>,
  stored: Readonly<Record<string, string>> | undefined,
): Record<string, string> | undefined {
  const result: Record<string, string> = {};

  if (stored) {
    for (const [key, value] of Object.entries(stored)) {
      if (!knownKeys.has(key)) {
        result[key] = value;
      }
    }
  }

  for (const key of BROWSER_SECURITY_HEADER_KEYS) {
    const field = formState[key];
    if (field.mode === "inherit") {
      continue;
    }
    if (field.mode === "disabled") {
      result[key] = "";
      continue;
    }
    result[key] = field.value;
  }

  if (Object.keys(result).length === 0) {
    return stored === undefined ? undefined : {};
  }

  return result;
}
