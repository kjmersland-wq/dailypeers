/**
 * Public operator details shown on the legal, terms, privacy and contact pages.
 * Bracketed values are visible placeholders until the owner supplies official details.
 */
export const operator = {
  name: "Kjell Mersland",
  streetAddress: "[STREET ADDRESS]",
  postalCode: "[POSTAL CODE]",
  town: "Gabin",
  country: "Poland",
  supportEmail: "support@dailypeers.com",
  supportPhone: "[SUPPORT PHONE NUMBER including country code]",
  registrationNumber: "[ORGANISATION / COMPANY REGISTRATION NUMBER, if applicable]",
  vatNumber: "[VAT NUMBER, if registered]",
};

/** "Kjell Mersland, [STREET ADDRESS], [POSTAL CODE], Gabin, Poland" */
export const operatorLine = [
  operator.name,
  operator.streetAddress,
  operator.postalCode,
  `${operator.town}, ${operator.country}`,
].join(", ");

/** Multi-line postal address for the Impressum block. */
export const operatorAddressLines = [
  operator.name,
  operator.streetAddress,
  `${operator.postalCode} ${operator.town}`,
  operator.country,
];
