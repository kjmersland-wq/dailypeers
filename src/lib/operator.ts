/** Missing official details remain visible; never infer them from the brand. */
export const legalConfig = {
  LEGAL_DISPLAY_NAME: "Kjell Mersland",
  LEGAL_ENTITY_LINE: "[LEGAL ENTITY NAME — registered company name if applicable, otherwise sole trader: Kjell Mersland]",
  LEGAL_FORM: "[sole trader / limited company / other — insert official form]",
  ORG_NUMBER: "[ORGANISATION / COMPANY REGISTRATION NUMBER, if applicable]",
  VAT_NUMBER: "[VAT NUMBER, if registered; otherwise omit this line]",
  STREET_ADDRESS: "[STREET ADDRESS]",
  POSTAL_CODE: "[POSTAL CODE]",
  CITY: "Gabin",
  COUNTRY: "Poland",
  SUPPORT_EMAIL: "support@dailypeers.com",
  SUPPORT_PHONE: "[SUPPORT PHONE NUMBER including country code]",
  PRIVACY_EMAIL: "support@dailypeers.com",
  PADDLE_BUYER_SUPPORT: "https://www.paddle.net",
} as const;
// Compatibility for existing device-local tools and operator tests.
export const operator = {
  name: legalConfig.LEGAL_DISPLAY_NAME, streetAddress: legalConfig.STREET_ADDRESS,
  postalCode: legalConfig.POSTAL_CODE, town: legalConfig.CITY, country: legalConfig.COUNTRY,
  supportEmail: legalConfig.SUPPORT_EMAIL, supportPhone: legalConfig.SUPPORT_PHONE,
  registrationNumber: legalConfig.ORG_NUMBER, vatNumber: legalConfig.VAT_NUMBER,
};
export const operatorLine = [operator.name, operator.streetAddress, operator.postalCode, `${operator.town}, ${operator.country}`].join(", ");
export const operatorAddressLines = [operator.name, operator.streetAddress, `${operator.postalCode} ${operator.town}`, operator.country];
export const supportPhoneHref = (phone: string) => phone.includes("[") ? undefined : `tel:${phone.replace(/[^+\d]/g, "")}`;
