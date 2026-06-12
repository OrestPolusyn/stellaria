// ============================================================
// Build — injects all copy from assets/copy.js into the banner
// and email templates, writing the final index.html files.
// Zero dependencies. Run:  npm run build   (or node build.mjs)
// ============================================================
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

// copy.js assigns to window.STELLARIA_COPY — evaluate it with a stub window.
const copySource = readFileSync(join(root, "assets", "copy.js"), "utf8");
const windowStub = {};
new Function("window", copySource)(windowStub);
const COPY = windowStub.STELLARIA_COPY;

const PI_URL = "https://stellaria-hcp.dsp/";
const PI_DOMAIN = "stellaria-hcp.dsp";

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    /* non-ASCII → numeric entities (™ stays readable, ≥/≤/– survive
       any email-client charset handling) */
    .replace(/[\u0080-\uffff]/g, (ch) => `&#${ch.codePointAt(0)};`);

// Resolve "a.b.c" paths inside the copy deck.
const resolve = (path) =>
  path.split(".").reduce((node, key) => (node ? node[key] : undefined), COPY);

const render = (template, blocks) => {
  let html = template;
  for (const [token, value] of Object.entries(blocks)) {
    html = html.replace(`{{${token}}}`, value);
  }
  return html.replace(/\{\{([\w.]+)\}\}/g, (match, path) => {
    const value = resolve(path);
    if (value === undefined) {
      throw new Error(`Copy key not found in copy.js: ${path}`);
    }
    return escapeHtml(value);
  });
};

/* ============================================================
   BANNER
   ============================================================ */
const bannerIsiSections = COPY.isi.sections
  .map((section) => {
    if (section.isFooter) {
      const [before, after] = section.heading.split(PI_DOMAIN);
      return (
        `            <p class="isi__text isi__text--link">\n` +
        `              ${escapeHtml(before)}<a class="isi__link" href="${PI_URL}" target="_blank" rel="noopener">${PI_DOMAIN}</a>${escapeHtml(after || "")}\n` +
        `            </p>`
      );
    }
    return (
      `            <h3 class="isi__heading">${escapeHtml(section.heading)}</h3>\n` +
      `            <p class="isi__text">${escapeHtml(section.body)}</p>`
    );
  })
  .join("\n");

writeFileSync(
  join(root, "banner", "index.html"),
  render(readFileSync(join(root, "banner", "index.template.html"), "utf8"), {
    isiSections: bannerIsiSections,
  })
);
console.log("✓ banner/index.html");

/* ============================================================
   EMAIL
   ============================================================ */
const BENEFIT_ICONS = [
  "icon-homeostasis.png",
  "icon-wake-clarity.png",
  "icon-fleet-tested.png",
];

const emailBenefits = COPY.email.benefits
  .map((benefit, i) => {
    const isLast = i === COPY.email.benefits.length - 1;
    return (
      `        <!-- Benefit ${String(i + 1).padStart(2, "0")} -->\n` +
      `        <tr>\n` +
      `          <td style="border-top:1px solid #233359; padding:22px 0${isLast ? " 0" : ""};">\n` +
      `            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">\n` +
      `              <tr>\n` +
      `                <td width="76" valign="top">\n` +
      `                  <img src="assets/${BENEFIT_ICONS[i]}" width="56" height="56" alt="" style="display:block; width:56px; height:56px;" />\n` +
      `                </td>\n` +
      `                <td valign="top">\n` +
      `                  <p style="margin:0; font-family:Menlo, Consolas, 'Courier New', monospace; font-size:10px; letter-spacing:1.4px; color:#6FE4F3; padding-bottom:6px;">${escapeHtml(benefit.label)}</p>\n` +
      `                  <h2 style="margin:0; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:20px; line-height:23px; font-weight:700; letter-spacing:-0.2px; color:#F5F7FB; padding-bottom:8px;">${escapeHtml(benefit.title)}</h2>\n` +
      `                  <p style="margin:0; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:14px; line-height:22px; color:#D6DCEB;">${escapeHtml(benefit.body)}</p>\n` +
      `                </td>\n` +
      `              </tr>\n` +
      `            </table>\n` +
      `          </td>\n` +
      `        </tr>`
    );
  })
  .join("\n\n");

const emailReferences = COPY.email.references
  .map((reference, i) => {
    const isLast = i === COPY.email.references.length - 1;
    return `      <p style="margin:0; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:11px; line-height:17px; color:#D6DCEB;${isLast ? "" : " padding-bottom:8px;"}">${escapeHtml(reference)}</p>`;
  })
  .join("\n");

const emailIsiSections = COPY.isi.sections
  .map((section) => {
    if (section.isFooter) {
      const [before, after] = section.heading.split(PI_DOMAIN);
      return `      <p style="margin:0; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:12px; font-weight:500; color:#6FE4F3;">${escapeHtml(before)}<a href="${PI_URL}" target="_blank" style="color:#6FE4F3; text-decoration:underline;">${PI_DOMAIN}</a>${escapeHtml(after || "")}</p>`;
    }
    return (
      `      <div style="border-bottom:1px solid #233359; padding-bottom:14px; margin-bottom:14px;">\n` +
      `        <h3 style="margin:0; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:14px; font-weight:500; color:#F5F7FB; padding-bottom:6px;">${escapeHtml(section.heading)}</h3>\n` +
      `        <p style="margin:0; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:12px; line-height:19px; color:#D6DCEB;">${escapeHtml(section.body)}</p>\n` +
      `      </div>`
    );
  })
  .join("\n");

// footerUnsub copy contains the literal words "Unsubscribe" and
// "update preferences" — both become real links.
const emailFooterUnsub = (() => {
  const text = COPY.email.footerUnsub;
  const linked = escapeHtml(text)
    .replace(
      "Unsubscribe",
      `<a href="${PI_URL}unsubscribe" target="_blank" style="color:#6FE4F3; text-decoration:underline;">Unsubscribe</a>`
    )
    .replace(
      "update preferences",
      `<a href="${PI_URL}preferences" target="_blank" style="color:#6FE4F3; text-decoration:underline;">update preferences</a>`
    );
  return `      <p style="margin:0; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; font-size:11px; line-height:17px; color:#98A3BA; padding-bottom:14px;">${linked}</p>`;
})();

writeFileSync(
  join(root, "email", "index.html"),
  render(readFileSync(join(root, "email", "index.template.html"), "utf8"), {
    emailBenefits,
    emailReferences,
    emailIsiSections,
    emailFooterUnsub,
  })
);
console.log("✓ email/index.html");
