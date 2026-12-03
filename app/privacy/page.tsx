import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Stoop",
  description: "How Stoop handles neighborhood signups, messages, and introductions.",
};

export default function PrivacyPolicy() {
  return (
    <div style={{
      maxWidth: 640, margin: "0 auto", padding: "48px 24px 80px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
      color: "#1A1A1A",
    }}>
      <a href="/" style={{ display: "inline-block", marginBottom: 32 }}>
        <img src="/stoop.svg" alt="Stoop" style={{ height: 20 }} />
      </a>

      <h1 style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 36, fontWeight: 700, lineHeight: 1.15, marginBottom: 8 }}>
        Privacy Policy
      </h1>
      <p style={{ fontSize: 14, color: "#666", marginBottom: 40 }}>Last updated: December 3, 2026</p>

      <Section title="Signing up for your neighborhood">
        <p>When you join the notification list, we collect your mobile number and the address you provide. We use your address to identify your neighborhood and your number to text you when Stoop is available there, with details on how to join.</p>
        <p>Signing up puts you on the notification list. It does not make your details visible to neighbors or start a neighborhood conversation.</p>
      </Section>

      <Section title="When you use Stoop">
        <p>If you join a neighborhood pilot, Stoop receives the messages you send and the information you choose to share, such as your name, home and family details, recommendations, interests, requests, and things you are willing to lend or help with.</p>
        <p>We use that information to respond to you, remember what you have shared, and find neighbors who may be able to help. The pilot is currently run personally by Marc, who reads messages and makes connections.</p>
      </Section>

      <Section title="Who can see your information">
        <p>The people operating Stoop can access information needed to run the service. Notification-list phone numbers and addresses are not published or shared with other people on the list.</p>
        <p>When you ask Stoop for help, we may pass the relevant details of your request to neighbors who might be able to help. Your messages are not automatically broadcast to the whole neighborhood. Stoop asks both people before making an introduction or sharing contact details.</p>
        <p>We do not sell your personal information or use it for advertising.</p>
      </Section>

      <Section title="Your choices">
        <p>You choose what to share about your household and whether to accept an introduction. You can ask us to correct your information, remove you from the notification list, stop contacting you, or delete your information by emailing <a href="mailto:support@stooptime.com" style={{ color: "#E8521A" }}>support@stooptime.com</a>.</p>
        <p>We keep notification-list details so we can contact you as Stoop expands, unless you ask us to remove them. If you join a pilot, we keep the information you share to support your requests and future connections. You can request deletion at any time.</p>
      </Section>

      <Section title="Other Stoop features">
        <p>If you use Stoop’s event-hosting or RSVP features, we also collect the information you provide there, including your name, email, attendance details, and optional household details or photos. We use it to run the event, send confirmations, notify hosts, and deliver messages between guests.</p>
        <p>Your name, household details, and photos shared for an event are visible to attendees of that event. Your email address is not shown publicly. You can ask us to remove a photo. We retain event and RSVP data for 12 months after the event date, then delete it.</p>
      </Section>

      <Section title="Third-party services">
        <p>We use hosting and storage providers to operate the website, including Supabase to store notification-list signups. Text messages are also handled by the messaging services and carriers used to send and receive them.</p>
        <p>Other Stoop features use Supabase for accounts and storage, Resend for email delivery, and Mixpanel to understand basic usage, such as pages visited and actions taken. These providers process information needed to deliver their services under their own privacy policies.</p>
      </Section>

      <Section title="Contact">
        <p>Questions? Email us at <a href="mailto:support@stooptime.com" style={{ color: "#E8521A" }}>support@stooptime.com</a>.</p>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, color: "#1A1A1A" }}>{title}</h2>
      <div style={{ fontSize: 16, color: "#444", lineHeight: 1.75 }}>{children}</div>
    </div>
  );
}
