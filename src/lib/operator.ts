/** Owner-confirmed identity; omit unknown official details rather than inventing them. */
export const legalConfig = {
  LEGAL_DISPLAY_NAME: "Kjell Mersland",
  LEGAL_ENTITY_LINE: "Kjell Mersland",
  LEGAL_FORM: "Sole trader (individual) – operating as Kjell Mersland until formal registration of jednoosobowa działalność gospodarcza (JDG) in Poland.",
  ORG_NUMBER: "",
  VAT_NUMBER: "",
  STREET_ADDRESS: "",
  POSTAL_CODE: "",
  CITY: "Gabin",
  COUNTRY: "Poland",
  SUPPORT_EMAIL: "support@dailypeers.com",
  SUPPORT_PHONE: "",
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
export const operatorLine = [operator.name, operator.streetAddress, operator.postalCode, `${operator.town}, ${operator.country}`].filter(Boolean).join(", ");
export const operatorAddressLines = [operator.name, operator.streetAddress, [operator.postalCode, operator.town].filter(Boolean).join(" "), operator.country].filter(Boolean);
export const supportPhoneHref = (phone: string): string | undefined => {
  const number = phone.replace(/[^+\d]/g, "");
  return phone.includes("[") || !/\d/.test(number) ? undefined : `tel:${number}`;
};
