import type RealmRepresentation from "@keycloak/keycloak-admin-client/lib/defs/realmRepresentation";
import { ActionGroup, Button } from "@patternfly/react-core";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FormAccess } from "../../components/form/FormAccess";
import { BrowserSecurityHeaderField } from "./BrowserSecurityHeaderField";
import {
  BROWSER_SECURITY_HEADER_FIELDS,
  type BrowserSecurityHeadersFormState,
  formStateToStoredHeaders,
  storedHeadersToFormState,
} from "./browserSecurityHeaderModes";

import "./security-defences.css";

type HeadersFormProps = {
  realm: RealmRepresentation;
  save: (realm: RealmRepresentation) => void;
};

type HeadersFormValues = {
  browserSecurityHeaders: BrowserSecurityHeadersFormState;
};

export const HeadersForm = ({ realm, save }: HeadersFormProps) => {
  const { t } = useTranslation();
  const { getValues: getRealmValues } = useFormContext<RealmRepresentation>();
  const stored = realm.browserSecurityHeaders;
  const form = useForm<HeadersFormValues>({
    mode: "onChange",
    values: {
      browserSecurityHeaders: storedHeadersToFormState(stored),
    },
  });
  const {
    reset,
    formState: { isDirty },
    handleSubmit,
  } = form;

  return (
    <FormProvider {...form}>
      <FormAccess
        isHorizontal
        role="manage-realm"
        className="keycloak__security-defences__form"
        onSubmit={handleSubmit(({ browserSecurityHeaders }) => {
          save({
            ...getRealmValues(),
            browserSecurityHeaders: formStateToStoredHeaders(
              browserSecurityHeaders,
              stored,
            ),
          });
        })}
      >
        {BROWSER_SECURITY_HEADER_FIELDS.map(({ key, url }) => (
          <BrowserSecurityHeaderField key={key} headerKey={key} url={url} />
        ))}

        <ActionGroup>
          <Button
            variant="primary"
            type="submit"
            data-testid="headers-form-tab-save"
            isDisabled={!isDirty}
          >
            {t("save")}
          </Button>
          <Button variant="link" onClick={() => reset()}>
            {t("revert")}
          </Button>
        </ActionGroup>
      </FormAccess>
    </FormProvider>
  );
};
