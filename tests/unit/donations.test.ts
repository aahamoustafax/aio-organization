import { describe, expect, it } from "vitest";

import { site } from "@/content/site";
import { donationFormUrl } from "@/lib/donations";

describe("donationFormUrl", () => {
  it("accepts a Zeffy form over https", () => {
    const url = "https://www.zeffy.com/embed/donation-form/give-to-aio";
    expect(donationFormUrl(url)).toBe(url);
  });

  it("is undefined when no form is set", () => {
    expect(donationFormUrl(undefined)).toBeUndefined();
    expect(donationFormUrl("")).toBeUndefined();
  });

  it("refuses other hosts, plain http and malformed values", () => {
    expect(donationFormUrl("https://example.com/donation-form/x")).toBeUndefined();
    expect(donationFormUrl("https://www.zeffy.com.example.com/x")).toBeUndefined();
    expect(donationFormUrl("http://www.zeffy.com/embed/donation-form/x")).toBeUndefined();
    expect(donationFormUrl("javascript:alert(1)")).toBeUndefined();
    expect(donationFormUrl("not a url")).toBeUndefined();
  });
});

describe("site donation form", () => {
  it("is a valid form URL when set, so Donate buttons never fall back by accident", () => {
    if (site.donationForm) expect(donationFormUrl(site.donationForm)).toBe(site.donationForm);
  });
});
