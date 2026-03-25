"use client";
import { useIntl, IntlProvider } from "react-intl";

function Messages() {
  const intl = useIntl();
  return (
    <ul>
      <li>{intl.formatMessage({ id: "a", defaultMessage: "Message A" })}</li>
      <li>{intl.formatMessage({ id: "b", defaultMessage: "Message B" })}</li>
      <li>{intl.formatMessage({ id: "c", defaultMessage: "Message C" })}</li>
      <li>{intl.formatMessage({ id: "d", defaultMessage: "Message D" })}</li>
      <li>{intl.formatMessage({ id: "e", defaultMessage: "Message E" })}</li>
    </ul>
  );
}

export default function Page() {
  return (
    <IntlProvider locale="en" messages={{}}>
      <Messages />
    </IntlProvider>
  );
}