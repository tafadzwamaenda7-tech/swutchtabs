import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { LegalPage, type LegalSection } from "@/components/site/page";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title: "Privacy Policy — Swutch Tab",
      description:
        "How Swutch Tab collects, uses and protects personal information across our website and client work.",
      path: "/privacy",
    }),
  component: Privacy,
});

const SECTIONS: LegalSection[] = [
  {
    id: "overview",
    heading: "Overview",
    paragraphs: [
      `This policy explains how ${SITE.name} ("we", "us") handles personal information when you use our website, contact us, or engage us for a project. It is written in plain language so you can understand what actually happens to your data.`,
      "This page is a working template. We review it before any major change to how we handle data and will always publish the current version here.",
    ],
  },
  {
    id: "information-we-collect",
    heading: "Information we collect",
    paragraphs: [
      "We collect the information you give us directly: your name, email address, phone number, organisation and the details of your enquiry or project. When you send an enquiry through our contact form or WhatsApp, we keep that message and our reply.",
      "We also collect limited technical information automatically, such as the pages you visit and the device and browser you use, to keep the site working and to understand which pages are useful.",
    ],
  },
  {
    id: "how-we-use-information",
    heading: "How we use information",
    paragraphs: [
      "We use your information to respond to enquiries, prepare quotes, deliver and support projects, and keep records of our working relationship. We do not sell your personal information to anyone.",
      "Where we rely on your consent — for example to send occasional updates — you can withdraw it at any time by replying to us or using the contact details below.",
    ],
  },
  {
    id: "payments",
    heading: "Payments",
    paragraphs: [
      "Project payments are processed through providers such as EcoCash, Paynow or bank transfer. We receive confirmation that a payment has been made, but we do not store your mobile wallet PIN or full card details on our own systems.",
      "Each payment is referenced to a specific invoice so that your records and ours always agree, whether you pay in USD or ZWG.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies and analytics",
    paragraphs: [
      "Our website uses a small number of cookies and similar technologies for essential functions and basic analytics. These help us see which pages load slowly or get ignored, so we can improve them.",
      "You can control cookies through your browser settings. Turning off analytics cookies will not stop you from using the site.",
    ],
  },
  {
    id: "storage-and-security",
    heading: "Storage and security",
    paragraphs: [
      "We store information on managed services with access limited to the people who need it. We use strong authentication, encrypted connections and regular backups.",
      "No system is perfectly secure, but we take reasonable steps to protect your information and we will tell you promptly if we become aware of a breach that affects you.",
    ],
  },
  {
    id: "sharing",
    heading: "When we share information",
    paragraphs: [
      "We share information only with service providers who help us operate — for example hosting, email or payment providers — and only to the extent needed to deliver our services. These providers are expected to protect your information.",
      "We may also disclose information where the law requires it.",
    ],
  },
  {
    id: "your-rights",
    heading: "Your rights",
    paragraphs: [
      "You can ask us what personal information we hold about you, request a correction, or ask us to delete information that we no longer need. We will respond within a reasonable time.",
      "To make a request, contact us using the details at the end of this page.",
    ],
  },
  {
    id: "changes",
    heading: "Changes and contact",
    paragraphs: [
      "We may update this policy from time to time. When we do, we will change the date at the top of the page.",
      `If you have questions about this policy, email us at ${SITE.email} or write to us in ${SITE.city}.`,
    ],
  },
];

function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      lede="What we collect, why we collect it, and the choices you have. This is a template pending final legal review."
      updated="1 February 2026"
      crumbs={[{ label: "Home", to: "/" }, { label: "Privacy" }]}
      sections={SECTIONS}
    />
  );
}

