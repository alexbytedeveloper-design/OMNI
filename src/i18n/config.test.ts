import { describe, expect, it, afterEach } from "vitest";
import { detectLang, isLang, LANGS, LANG_LABELS, LANG_NAMES, HTML_LANG } from "./config";

describe("i18n config", () => {
  const originalNavigator = globalThis.navigator;

  afterEach(() => {
    // restore
    Object.defineProperty(globalThis, "navigator", {
      value: originalNavigator,
      configurable: true,
      writable: true,
    });
  });

  it("exposes the 4 supported languages consistently", () => {
    expect(LANGS).toEqual(["es", "en", "ptang", "ptbr"]);
    for (const l of LANGS) {
      expect(typeof LANG_LABELS[l]).toBe("string");
      expect(typeof LANG_NAMES[l]).toBe("string");
      expect(typeof HTML_LANG[l]).toBe("string");
    }
  });

  it("isLang validates supported languages", () => {
    expect(isLang("es")).toBe(true);
    expect(isLang("en")).toBe(true);
    expect(isLang("ptang")).toBe(true);
    expect(isLang("ptbr")).toBe(true);
    expect(isLang("fr")).toBe(false);
    expect(isLang(null)).toBe(false);
    expect(isLang("")).toBe(false);
  });

  it("detectLang falls back to es when navigator is unavailable", () => {
    Object.defineProperty(globalThis, "navigator", { value: undefined, configurable: true, writable: true });
    expect(detectLang()).toBe("es");
  });

  it("detectLang detects pt-BR", () => {
    Object.defineProperty(globalThis, "navigator", {
      value: { languages: ["pt-BR", "pt"], language: "pt-BR" },
      configurable: true,
    });
    expect(detectLang()).toBe("ptbr");
  });

  it("detectLang detects generic portuguese as ptang", () => {
    Object.defineProperty(globalThis, "navigator", {
      value: { languages: ["pt-PT"], language: "pt-PT" },
      configurable: true,
    });
    expect(detectLang()).toBe("ptang");
  });

  it("detectLang detects english and spanish", () => {
    Object.defineProperty(globalThis, "navigator", {
      value: { languages: ["en-US"], language: "en-US" },
      configurable: true,
    });
    expect(detectLang()).toBe("en");

    Object.defineProperty(globalThis, "navigator", {
      value: { languages: ["es-MX"], language: "es-MX" },
      configurable: true,
    });
    expect(detectLang()).toBe("es");
  });

  it("detectLang falls back to es for unsupported languages", () => {
    Object.defineProperty(globalThis, "navigator", {
      value: { languages: ["fr-FR", "de"], language: "fr-FR" },
      configurable: true,
    });
    expect(detectLang()).toBe("es");
  });
});
