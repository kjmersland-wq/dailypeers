import { describe, expect, it } from "vitest";
import { legalConfig, operator, operatorAddressLines, operatorLine } from "@/lib/operator";

describe("owner-confirmed operator details", () => {
  it("uses Kjell Mersland as the legal operator", () => expect(legalConfig.LEGAL_ENTITY_LINE).toBe("Kjell Mersland"));
  it("retains the confirmed location", () => {
    expect(operator.town).toBe("Gabin");
    expect(operator.country).toBe("Poland");
    expect(operatorLine).toBe("Kjell Mersland, Gabin, Poland");
    expect(operatorAddressLines).toEqual(["Kjell Mersland", "Gabin", "Poland"]);
  });
  it("uses the confirmed individual status without claiming JDG registration", () => {
    expect(legalConfig.LEGAL_FORM).toBe("Sole trader (individual) – operating as Kjell Mersland until formal registration of jednoosobowa działalność gospodarcza (JDG) in Poland.");
  });
  it("omits unknown street and postal code", () => {
    expect(operator.streetAddress).toBe("");
    expect(operator.postalCode).toBe("");
  });
  it("omits unknown phone, organisation number and VAT", () => {
    expect(operator.supportPhone).toBe("");
    expect(operator.registrationNumber).toBe("");
    expect(operator.vatNumber).toBe("");
  });
  it("uses the confirmed support email", () => expect(operator.supportEmail).toBe("support@dailypeers.com"));
});
