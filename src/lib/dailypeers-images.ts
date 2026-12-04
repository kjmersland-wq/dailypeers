import hero from "@/assets/dailypeers-phone-hero.jpg";
import setup from "@/assets/dailypeers-step-setup.jpg";
import circle from "@/assets/dailypeers-step-circle.jpg";
import answer from "@/assets/dailypeers-step-answer.jpg";
import family from "@/assets/dailypeers-family-help.jpg";
import existingPhone from "@/assets/phone.asset.json";

/** Original project-generated photography; alt messages live in the locale dictionaries. */
export const images = { hero, setup, circle, answer, family, phone: existingPhone.url };
export const stepImages = [setup, circle, answer] as const;