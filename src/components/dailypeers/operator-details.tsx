import { legalConfig as c, operatorAddressLines, supportPhoneHref } from "@/lib/operator";
import { useLanguage } from "./language";
export function OperatorDetails() {
  const { t } = useLanguage();
  const tel = supportPhoneHref(c.SUPPORT_PHONE);
  return <div className="operator-details">
    <h2>{t("Operator and contact details", "Ansvarlig og kontaktinformasjon")}</h2>
    <p><strong>{c.LEGAL_DISPLAY_NAME}</strong><br />{c.LEGAL_ENTITY_LINE}</p>
    <p>{t("Legal form", "Juridisk form")}: {c.LEGAL_FORM}</p>
    <address>{operatorAddressLines.slice(1).map(line => <span key={line}>{line}<br /></span>)}</address>
    <p>{t("Registration number", "Registreringsnummer")}: {c.ORG_NUMBER}<br />{t("VAT number", "Mva-nummer")}: {c.VAT_NUMBER}</p>
    <p>{t("Email", "E-post")}: <a href={`mailto:${c.SUPPORT_EMAIL}`}>{c.SUPPORT_EMAIL}</a><br />{t("Support phone", "Telefon til kundestøtte")}: {tel ? <a href={tel}>{c.SUPPORT_PHONE}</a> : <span>{c.SUPPORT_PHONE}</span>}</p>
    <p>{t("Square-bracket fields are awaiting the owner’s verified official details. They are not confirmed company information.", "Feltene i hakeparentes venter på bekreftede, offisielle opplysninger fra eieren. De er ikke bekreftede selskapsopplysninger.")}</p>
  </div>;
}
