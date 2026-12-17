import Link from "next/link";
import { notFound } from "next/navigation";
import "./fundraising-article.css";
import "./lola-gallery.css";
import LolaPhotoGallery from "./LolaPhotoGallery";

const profile = "https://omogiwa.com/lola-profile.jpg";
const invoice = "https://omogiwa.com/lola-invoice.pdf";
const university = "https://gregoryuniversityuturu.edu.ng";
const donationUrl = "https://paystack.shop/pay/help-lola";
const sessionFees = 3613500;
const firstPaymentTarget = 2168100;
const amountRaised = 1200000;
const amountRemaining = firstPaymentTarget - amountRaised;
const secondPaymentTarget = sessionFees - firstPaymentTarget;
const progressPercent = Math.min(100, Math.max(0, (amountRaised / firstPaymentTarget) * 100));
const formatNaira = (amount) => `₦${amount.toLocaleString("en-NG")}`;
const meetingUrl = "mailto:hello@omogiwa.com?subject=Arrange%20a%20conversation%20about%20Lola";

export const metadata = {
  title: "Help Lola Continue Her Journey to Becoming a Doctor",
  description: "Help Omolola (Lola), a third-year medical student at Gregory University Uturu, raise the remaining ₦968,100 towards her first tuition payment of ₦2,168,100, due January 6, 2027. Read her story, review the available documents, donate or share the appeal.",
  alternates: { canonical: "https://omogiwa.com/blogs/help-my-sister-become-a-doctor" },
  openGraph: {
    title: "Help Lola Continue Her Journey to Becoming a Doctor",
    description: "A brother's appeal to help his sister, Lola, continue medical school. ₦1,200,000 has been raised; ₦968,100 remains towards the first tuition payment due January 6, 2027.",
    url: "https://omogiwa.com/blogs/help-my-sister-become-a-doctor",
    siteName: "OmoGiwa.",
    type: "article",
    images: [
      {
        url: "https://omogiwa.com/blogs/help-my-sister-become-a-doctor/opengraph-image",
        width: 1200,
        height: 630,
        alt: "A photo collage of Lola, the medical student this fundraiser supports",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Help Lola Continue Her Journey to Becoming a Doctor",
    description: "Help raise the remaining ₦968,100 towards Lola's first medical-school tuition payment of ₦2,168,100, due January 6, 2027. Read her story and see how to help.",
    images: [
      "https://omogiwa.com/blogs/help-my-sister-become-a-doctor/opengraph-image",
    ],
  },
};

export default function HelpMySisterArticle() {
  notFound();
  return <main className="fundraising-page"><article className="fundraising-article">
    <Link className="fundraising-back" href="/blogs">← Back to articles</Link>
    <header className="fundraising-hero">
      <p className="fundraising-eyebrow">A family appeal · Education &amp; hope</p>
      <h1>Help Lola Continue Her Journey to Becoming a Doctor</h1>
      <p className="fundraising-deck">Help us meet the first tuition payment and keep her medical education on track.</p>
      <p className="fundraising-byline">Written by Omogbolahan Giwa</p>
      <section className="fundraising-progress" aria-label="Progress towards the first tuition payment">
        <div className="fundraising-progress-heading"><span>FIRST PAYMENT PROGRESS</span><strong>{progressPercent.toFixed(1)}% funded</strong></div>
        <div className="fundraising-progress-track" role="progressbar" aria-label="Amount raised toward the first tuition payment" aria-valuemin={0} aria-valuemax={firstPaymentTarget} aria-valuenow={amountRaised} aria-valuetext={`${formatNaira(amountRaised)} raised of ${formatNaira(firstPaymentTarget)}`}><span style={{ width: `${progressPercent}%` }} /></div>
        <p>{formatNaira(amountRaised)} raised <span>·</span> {formatNaira(amountRemaining)} still needed</p>
      </section>
      <div className="fundraising-target">
        <div><span>FULL SESSION FEES</span><strong>{formatNaira(sessionFees)}</strong><small>100% of the academic session's fees</small></div>
        <div><span>FIRST PAYMENT · 60%</span><strong>{formatNaira(firstPaymentTarget)}</strong><small>Due by January 6, 2027</small></div>
        <div><span>STILL NEEDED NOW</span><strong>{formatNaira(amountRemaining)}</strong><small>To complete the first 60%</small></div>
      </div>
      <div className="fundraising-actions">
        <a className="fundraising-button fundraising-button-primary" href={donationUrl}>Make a donation</a>
        <a className="fundraising-button fundraising-button-secondary" href="mailto:hello@omogiwa.com?subject=Professional%20services%20to%20support%20Lola">Hire me and support Lola</a>
      </div>
      <p className="fundraising-small-note">Every contribution matters. Whether you can give $1, $5, or more, your support brings us closer to the first payment. Sharing this appeal also helps.</p>
      <p className="fundraising-exchange-note">The immediate fundraising target is the first 60% payment only. The remaining 40% is scheduled for April 2027, when the university resumes for the second semester.</p>
    </header>
    <figure className="fundraising-profile"><img src={profile} alt="Lola, the medical student this appeal is supporting"/><figcaption>Omolola is a third-year medical student at Gregory University Uturu, working towards her dream of becoming a doctor.</figcaption></figure>
    <LolaPhotoGallery />
    <div className="fundraising-body">
      <p className="fundraising-opening">Dear kind stranger, friend, or anyone who may be able to help,</p>
      <p>My name is Omogbolahan Giwa. I am a multidisciplinary designer and software engineer. Today, I am writing as a brother who wants to see his sister become the doctor she has worked so hard to become.</p>
      <p>My sister, Omolola, whom we fondly call Lola, is a third-year medical student at Gregory University Uturu. Becoming a doctor has been her dream for years. She has worked hard to get this far, and I do not want her education to be interrupted because our family cannot meet the required payment on time.</p>
      <p>We lost our mother a few years ago. Since then, our father has carried much of the responsibility for supporting our family and keeping our futures within reach. He has sacrificed a great deal to help us move forward. We are doing everything we can to keep Lola in medical school, but we need help to meet the next payment deadline.</p>

      <h2>What we need to pay now</h2>
      <p>Lola's school fees for the full academic session are <strong>{formatNaira(sessionFees)}</strong>. The university requires 60% of the session fees, <strong>{formatNaira(firstPaymentTarget)}</strong>, to be paid by <strong>January 6, 2027</strong>.</p>
      <p>So far, we have raised <strong>{formatNaira(amountRaised)}</strong>. That leaves us with <strong>{formatNaira(amountRemaining)}</strong> to complete the first 60% payment before the deadline. This is our immediate goal. We are not asking donors to cover the entire session at once.</p>
      <p>The remaining 40%, amounting to <strong>{formatNaira(secondPaymentTarget)}</strong>, is due in April 2027 when the university resumes for the second semester. We will address that second payment when it becomes due. For now, our priority is to raise the outstanding amount for January 6.</p>
      <p>We welcome support of any amount. A contribution of $1, $5, $20, or whatever you can genuinely afford can help us move closer to the target. If you cannot donate, sharing this appeal with someone who may be able to help is also valuable.</p>

      <h2>Why your help matters to our family</h2>
      <p>My younger sister, Ododo-Ola, has lived with sickle cell disease all her life. She has also been diagnosed with avascular necrosis and needs a hip replacement. Supporting her medical needs has placed additional pressure on our family finances while we are trying to keep Lola's education on track.</p>
      <p>Our father is doing his best to support both daughters. I am asking for help with this specific tuition payment so that Lola can continue her medical education while our family works through these other challenges.</p>
      <blockquote>I am not asking anyone to feel sorry for us. I am asking for a chance to keep my sister's dream within reach.</blockquote>

      <h2>I am offering my professional services, too</h2>
      <p>I do not want to ask for support without offering value. As a designer and software engineer, I am available to discuss fair service arrangements for:</p>
      <ul className="fundraising-service-list">
        <li><strong>Website design and development</strong> — building or improving a business website or landing page.</li>
        <li><strong>Brand identity and graphic design</strong> — logos, visual identities, marketing graphics, and presentations.</li>
        <li><strong>Digital design and user experience</strong> — making websites and digital products clearer and easier to use.</li>
      </ul>
      <p>We can agree on the scope, deliverables, timeline, and fair price before any work begins. If you need any of these services, hiring me would support our effort while giving you a defined professional service in return.</p>
      <div className="fundraising-actions">
        <Link className="fundraising-button fundraising-button-primary" href="/portfolio">See my work</Link>
        <a className="fundraising-button fundraising-button-secondary" href="mailto:hello@omogiwa.com?subject=Discuss%20a%20service%20arrangement%20to%20support%20Lola">Discuss a service arrangement</a>
      </div>

      <h2>Verify the details</h2>
      <p>I understand that trust matters, especially when asking people to contribute financially. Please review the supporting documents and contact me if you need further information.</p>
      <div className="fundraising-evidence" id="evidence">
        <a href={profile} target="_blank" rel="noreferrer"><span>STUDENT PROFILE</span><strong>View Omolola's profile</strong><small>Open her student profile.</small></a>
        <a href={invoice} target="_blank" rel="noreferrer"><span>SCHOOL FEE DOCUMENT</span><strong>View school fee invoice (PDF)</strong><small>Review the available fee document.</small></a>
        <a href={university} target="_blank" rel="noreferrer"><span>INSTITUTION</span><strong>Gregory University Uturu</strong><small>Visit the university's official website.</small></a>
      </div>
      <p>If you prefer, we can discuss payment directly to Gregory University Uturu rather than sending money to me. We can confirm the current outstanding amount, student details, and official payment instructions with the university before any transfer.</p>
      <p>I am also open to a person-to-person conversation. I can explain our circumstances, show the available documents, answer questions, and discuss sponsorship or a service arrangement. If you would like to speak with Lola as well, we can discuss arranging that while respecting her privacy.</p>
      <div className="fundraising-actions">
        <a className="fundraising-button fundraising-button-primary" href="#evidence">Review the evidence</a>
        <a className="fundraising-button fundraising-button-secondary" href={meetingUrl}>Talk to me or Lola</a>
      </div>

      <h2 id="donation">Ways you can help</h2>
      <p>You can make a donation, discuss paying an agreed amount directly to the university, hire me for a project, or share this appeal with someone who may be able to sponsor Lola's education. Every contribution towards the first payment helps us close the {formatNaira(amountRemaining)} gap before January 6, 2027.</p>
      <div className="fundraising-actions fundraising-actions-final">
        <a className="fundraising-button fundraising-button-primary" href={donationUrl}>Make a donation</a>
        <a className="fundraising-button fundraising-button-secondary" href="mailto:hello@omogiwa.com?subject=Discuss%20direct%20school%20payment">Discuss direct school payment</a>
        <a className="fundraising-button fundraising-button-secondary" href={meetingUrl}>Arrange a conversation</a>
      </div>

      <h2>What this opportunity would mean to us</h2>
      <p>Helping Lola meet this payment would give her the opportunity to continue the medical education she has worked so hard to pursue. She does not take that opportunity for granted, and neither do we.</p>
      <p>I will continue building my skills and career, and I will honour any professional commitments we agree upon. I cannot promise that life will suddenly become easy, but I can promise that we will treat your trust and generosity with seriousness and gratitude.</p>
      <blockquote>Our circumstances today do not have to determine our future tomorrow.</blockquote>
      <p>Please help my sister take this next step towards becoming the doctor she has always dreamed of being. Thank you for reading our story. Whatever you can give—even $1—or any share or useful connection will mean a great deal to us.</p>
      <p className="fundraising-signature"><strong>Omogbolahan Giwa</strong><span>Multidisciplinary Designer &amp; Software Engineer</span><a href="mailto:hello@omogiwa.com">hello@omogiwa.com</a></p>
      <div className="fundraising-actions fundraising-actions-final">
        <a className="fundraising-button fundraising-button-primary" href={donationUrl}>Make a donation</a>
        <a className="fundraising-button fundraising-button-secondary" href="mailto:hello@omogiwa.com?subject=Professional%20services%20to%20support%20Lola">Hire me and support Lola</a>
        <Link className="fundraising-button fundraising-button-secondary" href="/portfolio">See my work</Link>
        <a className="fundraising-button fundraising-button-secondary" href="#evidence">Verify the details</a>
        <a className="fundraising-button fundraising-button-secondary" href={meetingUrl}>Talk to me or Lola</a>
      </div>
    </div>
  </article></main>;
}
