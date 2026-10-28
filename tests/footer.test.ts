import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { STUDIOS_CHANNEL } from "../lib/studios.ts";

const footer = readFileSync("components/sections/Footer.tsx", "utf8");
const homepage = readFileSync("app/page.tsx", "utf8");
const navigation = readFileSync("lib/navigation.ts", "utf8");
const styles = readFileSync("app/styles/marketing.css", "utf8");

test("footer presents the contact lead and app action", () => {
  assert.match(footer, /Helping students learn thoughtfully in a world shaped by AI\./);
  assert.match(footer, /href="mailto:info@useflowst\.com"/);
  assert.match(footer, />\s*info@useflowst\.com\s*</);
  assert.match(footer, /<h2>Keep learning\.<\/h2>/);
  assert.match(footer, /Explore your curiosity with Flowst\./);
  assert.match(footer, /source="useflowst\.com\/footer"/);
  assert.match(footer, /<GetStartedButton source="useflowst\.com\/footer" \/>/);
});

test("footer links to the homepage sections and Flowst Studios", () => {
  const links = [
    ["Intelligence", "intelligence"],
    ["About Us", "about-flowst"],
    ["Support", "support"],
  ];

  for (const [label, id] of links) {
    assert.match(footer, new RegExp('label: "' + label + '", href: "\\/#' + id + '"'));
    assert.match(homepage, new RegExp('id="' + id + '"'));
  }

  assert.match(footer, /label: "Flowst Studios", href: "\/#flowst-studios"/);
  assert.match(footer, /label: "Features", href: "\/sitemap#sitemap-features"/);

  assert.match(footer, /aria-label="Footer navigation"/);
  assert.doesNotMatch(footer, /<details|<summary|site-footer__nav-items/);
});

test("footer exposes five labeled social links and the SILT legal finish", () => {
  for (const link of [
    "https://www.instagram.com/use_flowst/",
    "https://www.linkedin.com/company/useflowst/",
    "https://x.com/useflowst",
    "https://wa.me/message/REEVGMHHR6XOJ1",
  ]) {
    assert.match(footer, new RegExp(link.replaceAll("/", "\\/")));
  }

  assert.equal(STUDIOS_CHANNEL.url, "https://www.youtube.com/@useflowst");
  assert.match(footer, /label: "YouTube", href: STUDIOS_CHANNEL\.url, Icon: YoutubeLogo/);

  assert.match(footer, /target="_blank"/);
  assert.match(footer, /rel="noreferrer"/);
  assert.match(footer, /aria-label="Flowst by SILT INSTITUTE\s*"/);
  assert.match(footer, /Flowst by SILT INSTITUTE\s*\. All rights reserved\./);
  assert.match(footer, /<span>FLOWST<\/span>/);
  assert.match(footer, /<small>Built by <a href="https:\/\/silt-institute\.com" target="_blank" rel="noreferrer">SILT INSTITUTE<\/a><\/small>/);
  assert.match(navigation, /href: "\/privacy"/);
  assert.match(navigation, /href: "\/terms"/);
});

test("footer keeps its chosen dark composition responsive", () => {
  assert.match(styles, /\.site-footer \{[\s\S]*background: #0e131b/);
  assert.match(styles, /\.site-footer::before \{[\s\S]*radial-gradient/);
  assert.match(styles, /\.site-footer__top \{[\s\S]*grid-template-columns: minmax\(0, 1\.4fr\) minmax\(220px, \.6fr\)/);
  assert.match(styles, /\.site-footer__directory \{[\s\S]*grid-template-columns: repeat\(5/);
  assert.match(styles, /\.site-footer__wordmark \{[\s\S]*grid-template-columns: minmax\(0, 1fr\) auto/);
  assert.match(styles, /\.site-footer__contact-stack \{[\s\S]*width: fit-content/);
  assert.match(styles, /\.site-footer__socials \{[\s\S]*grid-template-columns: repeat\(5/);
  assert.match(footer, /InstagramLogo/);
  assert.match(footer, /WhatsappLogo/);
  assert.match(styles, /@media \(max-width: 980px\)[\s\S]*\.site-footer__directory/);
  assert.match(styles, /@media \(max-width: 760px\)[\s\S]*\.site-footer__top \{[\s\S]*grid-template-columns: 1fr/);
  assert.match(styles, /@media \(max-width: 620px\)[\s\S]*\.site-footer__directory \{[\s\S]*grid-template-columns: repeat\(2/);
  assert.match(styles, /@media \(max-width: 620px\)[\s\S]*\.site-footer__directory a:last-child \{[\s\S]*grid-column: 1 \/ -1/);
  assert.match(styles, /@media \(max-width: 620px\)[\s\S]*\.site-footer__wordmark \{[\s\S]*grid-template-columns: 1fr/);
  assert.match(styles, /@media \(max-width: 400px\)[\s\S]*\.site-footer__cta \{[\s\S]*grid-template-columns: 1fr/);
  assert.match(styles, /@media \(max-width: 400px\)[\s\S]*\.site-footer__socials \{[\s\S]*grid-template-columns: repeat\(2/);
  assert.match(styles, /@media \(max-width: 400px\)[\s\S]*\.site-footer__socials a:last-child \{[\s\S]*grid-column: 1 \/ -1/);
  assert.doesNotMatch(styles, /@media \(max-width: 400px\)[\s\S]*\.site-footer__socials span \{[\s\S]*clip: rect/);
  assert.match(styles, /overflow-wrap: anywhere/);
  assert.doesNotMatch(styles, /\.site-footer__directory \{[^}]*border-(?:top|bottom)/s);
  assert.doesNotMatch(styles, /\.site-footer__socials \{[^}]*border-(?:top|bottom)/s);
});
