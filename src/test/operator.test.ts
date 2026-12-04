import { describe, expect, it } from "vitest";
import { operator, operatorAddressLines, operatorLine } from "@/lib/operator";

describe("public operator details", () => {
  it("keeps the published name, town and country", () => {
    expect(operator.name).toBe("Kjell Mersland");
    expect(operator.town).toBe("Gabin");
    expect(operator.country).toBe("Poland");
  });

  it("shows the missing street and postal code as visible placeholders", () => {
    expect(operator.streetAddress).toBe("[STREET ADDRESS]");
    expect(operator.postalCode).toBe("[POSTAL CODE]");
    expect(operatorLine).toBe(
      "Kjell Mersland, [STREET ADDRESS], [POSTAL CODE], Gabin, Poland",
    );
  });

  it("shows missing phone, registration and VAT details as placeholders", () => {
    expect(operator.supportPhone).toBe("[SUPPORT PHONE NUMBER including country code]");
    expect(operator.registrationNumber).toBe(
      "[ORGANISATION / COMPANY REGISTRATION NUMBER, if applicable]",
    );
    expect(operator.vatNumber).toBe("[VAT NUMBER, if registered; otherwise omit this line]");
  });

  it("prints the address on four lines, name first and country last", () => {
    expect(operatorAddressLines[0]).toBe("Kjell Mersland");
    expect(operatorAddressLines[1]).toBe("[STREET ADDRESS]");
    expect(operatorAddressLines[3]).toBe("Poland");
  });
});
