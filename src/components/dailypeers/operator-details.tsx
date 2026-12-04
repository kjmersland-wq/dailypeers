import { legalConfig as c, operatorAddressLines, supportPhoneHref } from "@/lib/operator";
import { useLanguage } from "./language";
export function OperatorDetails() {
  const { t, locale } = useLanguage();
  const tel = supportPhoneHref(c.SUPPORT_PHONE);
  const legalForm = locale === "pl"
    ? "Osoba fizyczna (działająca jako Kjell Mersland do czasu formalnej rejestracji jednoosobowej działalności gospodarczej w Polsce; JDG nie jest jeszcze zarejestrowana)"
    : t(c.LEGAL_FORM, "Selvstendig næringsdrivende / privatperson (driver som Kjell Mersland frem til formell registrering av jednoosobowa działalność gospodarcza i Polen; JDG er ennå ikke registrert)");
  return <div className="operator-details">
    <h2>{locale === "pl" ? "Operator i dane kontaktowe" : t("Operator and contact details", "Ansvarlig og kontaktinformasjon")}</h2>
    <p><strong>{locale === "pl" ? "Operator / osoba fizyczna" : t("Operator / Sole trader", "Ansvarlig / selvstendig næringsdrivende")}: {c.LEGAL_DISPLAY_NAME}</strong></p>
    <p>{locale === "pl" ? "Forma prawna" : t("Legal form", "Juridisk form")}: {legalForm}</p>
    <address>{operatorAddressLines.slice(1).map(line => <span key={line}>{line}<br /></span>)}</address>
    {c.ORG_NUMBER && <p>{t("Registration number", "Registreringsnummer")}: {c.ORG_NUMBER}</p>}
    {c.VAT_NUMBER && <p>{t("VAT number", "Mva-nummer")}: {c.VAT_NUMBER}</p>}
    <p>{t("Email", "E-post")}: <a href={`mailto:${c.SUPPORT_EMAIL}`}>{c.SUPPORT_EMAIL}</a>{tel && <><br />{t("Support phone", "Telefon til kundestøtte")}: <a href={tel}>{c.SUPPORT_PHONE}</a></>}</p>
  </div>;
}
