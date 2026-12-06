import type { Locale } from '../i18n'
import { contactEmail } from '../affiliate'
import type { AffiliateSettings } from '../affiliate'
import { escapeHtml } from '../utils/html'
import { wrapHTML } from './layout'

export function renderContact(locale: Locale, settings: AffiliateSettings): string {
  const email = contactEmail(settings)
  return wrapHTML('Contact & Corrections', `<section class="py-16 px-4"><div class="max-w-4xl mx-auto prose prose-lg dark:prose-invert">
    <h1>Contact & Corrections</h1>
    <p>GearLabGaming publishes independent editorial assessments of gaming peripherals. If you find a model, specification or link error, include the page URL, the issue and a supporting source.</p>
    ${email ? `<p>For editorial corrections, privacy requests and questions, email <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>. Do not send passwords, payment card details or identity documents.</p>` : `<p>For public editorial corrections, use a product page's comment form and include the URL of the page needing correction. Comments are moderated; do not include private information in your public comment. The optional email field is not published.</p>`}
    <p>We do not sell or ship the products linked from this site. Contact the retailer for orders, payments, delivery, warranty and returns.</p>
    <p>See our <a href="/${locale}/privacy-policy">Privacy Policy</a>, <a href="/${locale}/about">editorial method</a> and <a href="/${locale}/affiliate-disclosure">Affiliate Disclosure</a>.</p>
    </div></section>`, locale, `/${locale}/contact`, { description: 'Contact GearLabGaming to report model, specification, or affiliate link corrections, or learn where to direct retailer order and warranty questions.' })
}

export function renderPrivacy(locale: Locale, settings: AffiliateSettings): string {
  const email = contactEmail(settings)
  return wrapHTML('Privacy Policy', `<section class="py-16 px-4"><div class="max-w-4xl mx-auto prose prose-lg dark:prose-invert">
    <h1>Privacy Policy</h1><p>Effective November 3, 2026. This notice describes data handling on GearLabGaming. It does not cover the separate websites of retailers linked from our pages.</p>
    <h2>Comments</h2><p>When you submit a comment, we receive the name you enter, your comment, an optional email address, a rating where supplied and the page you commented on. Choose a display name rather than a legal name if you prefer. Submitted comments are stored in our Cloudflare-hosted database and moderated before publication. Published comments may show your display name, comment, rating and date; the optional email is not included in the public comments response.</p>
    <p>We use submitted information to operate moderation and respond to relevant corrections, not to enroll you in a mailing list. Do not submit sensitive personal information in comment text. Approved comments remain until removed; moderation records remain until deleted by the operator. We do not currently enforce an automatic deletion period.</p>
    <h2>Requests and abuse prevention</h2><p>Our hosting provider Cloudflare processes web requests and may process IP addresses, request metadata and security information to deliver and protect the site. The comment endpoint uses the request IP address in a temporary in-memory rate-limit counter. We do not publish that counter. Hosting security and operational logs are governed by the provider settings and applicable service terms.</p>
    <h2>Browser storage and external resources</h2><p>The site uses localStorage to remember theme and wishlist choices. You can remove these values in your browser site-data settings. Removing them resets those preferences. Pages may request fonts from Google Fonts and images from external hosts; those providers receive the network information needed to serve the request. Provider cookies, where used, are subject to their policies and your browser settings.</p>
    <h2>Retail and affiliate links</h2><p>Following a retailer link takes you to another website. Retailers and affiliate partners, including Amazon when its affiliate links are enabled, may use link identifiers, cookies or similar technologies to attribute referrals and process purchases. Their collection and use of data is governed by their own notices. You can manage cookies in your browser and use the applicable provider controls; blocking tracking may prevent referral attribution. We do not receive your retailer account password or payment card information.</p>
    <p>See <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=468496">Amazon's Privacy Notice</a> and <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare's Privacy Policy</a>. This notice does not assert that optional analytics or advertising services are installed.</p>
    <h2>Choices and requests</h2><p>You may choose not to comment or supply an email, clear browser storage, and control cookies through your browser. Rights of access, correction, deletion or objection depend on applicable law. A removal request may require enough information to locate and verify the submission, but should not include passwords or identity documents.</p>
    ${email ? `<p>Send privacy requests to <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>.</p>` : '<p>A dedicated private privacy-request email channel has not yet been configured. Do not post sensitive information in a public comment. The operator must configure this channel before submitting the site for affiliate review.</p>'}
    <h2>Children and changes</h2><p>This site is not directed to children under 13 and does not seek their personal information. We may revise this notice when data practices change and will update the effective date. See <a href="/${locale}/contact">Contact & Corrections</a> for editorial contact information.</p>
    </div></section>`, locale, `/${locale}/privacy-policy`, { description: 'How GearLabGaming handles comments, optional email addresses, browser preferences, hosting requests and retailer referral links.' })
}
