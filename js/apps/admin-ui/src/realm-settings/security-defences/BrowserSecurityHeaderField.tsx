import {
  HelpItem,
  SelectControl,
  TextControl,
} from "@keycloak/keycloak-ui-shared";
import { useFormContext, useWatch } from "react-hook-form";
import { Trans, useTranslation } from "react-i18next";
import { FormattedLink } from "../../components/external-link/FormattedLink";
import type {
  BrowserSecurityHeaderKey,
  BrowserSecurityHeadersFormState,
} from "./browserSecurityHeaderModes";

type BrowserSecurityHeaderFieldProps = {
  headerKey: BrowserSecurityHeaderKey;
  url: string;
};

export const BrowserSecurityHeaderField = ({
  headerKey,
  url,
}: BrowserSecurityHeaderFieldProps) => {
  const { t } = useTranslation();
  const { control } = useFormContext<{
    browserSecurityHeaders: BrowserSecurityHeadersFormState;
  }>();
  const mode = useWatch({
    control,
    name: `browserSecurityHeaders.${headerKey}.mode`,
  });

  return (
    <>
      <SelectControl
        name={`browserSecurityHeaders.${headerKey}.mode`}
        label={t(headerKey)}
        labelIcon={
          <HelpItem
            fieldLabelId={`browserSecurityHeaders.${headerKey}`}
            helpText={
              <Trans
                i18nKey={`${headerKey}Help`}
                components={{
                  formattedlink: (
                    <FormattedLink href={url} title={t("learnMore")} />
                  ),
                }}
              />
            }
          />
        }
        controller={{ defaultValue: "inherit" }}
        options={[
          {
            key: "inherit",
            value: t("browserSecurityHeaderInherit"),
          },
          {
            key: "enabled",
            value: t("browserSecurityHeaderEnabled"),
          },
          {
            key: "disabled",
            value: t("browserSecurityHeaderDisabled"),
          },
        ]}
      />
      {mode === "enabled" && (
        <TextControl
          name={`browserSecurityHeaders.${headerKey}.value`}
          label={t("browserSecurityHeaderValue")}
          data-testid={`browserSecurityHeaders.${headerKey}`}
          rules={{
            required: t("required"),
          }}
        />
      )}
    </>
  );
};
