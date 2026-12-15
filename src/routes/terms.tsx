import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { LegalPage, type LegalSection } from "@/components/site/page";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      title: "Terms of Service — Swutch Tab",
      description:
        "The terms that govern projects, quotes, payments and support provided by Swutch Tab.",
      path: "/terms",
    }),
  component: Terms,
});

const SECTIONS: LegalSection[] = [
  {
    id: "agreement",
    heading: "Agreement",
    paragraphs: [
      `These terms govern the services provided by ${SITE.name} ("we", "us") to you, the client. By accepting a proposal or paying a deposit, you agree to these terms.`,
      "This page is a working template. Where a signed proposal or statement of work says something different, that document takes precedence for that project.",
    ],
  },
  {
    id: "services",
    heading: "Services",
    paragraphs: [
      "We design, build and support websites, mobile apps, business systems, and related training and operations services. The exact deliverables for your project are set out in the proposal we agree together.",
      "Anything not listed in the proposal is out of scope until we confirm it in writing.",
    ],
  },
  {
    id: "quotes-and-scope",
    heading: "Quotes and scope",
    paragraphs: [
      "Quotes are valid for 30 days unless stated otherwise. They assume the scope, content and access described in the proposal.",
      "If requirements change after we begin, we will estimate the effect on timeline and cost before doing additional work, so there are no surprises.",
    ],
  },
  {
    id: "payment",
    heading: "Payment terms",
    paragraphs: [
      "Unless agreed otherwise, projects are split into milestones: a deposit to begin, further payments at agreed stages, and a final payment before launch or hand-over. We accept EcoCash, Paynow, bank transfer, USD and ZWG.",
      "Work may pause if an invoice is overdue. Any bank or transaction charges are in addition to the quoted price.",
    ],
  },
  {
    id: "client-responsibilities",
    heading: "Client responsibilities",
    paragraphs: [
      "You agree to provide the content, feedback, access and approvals we need to do the work, and to respond to questions within a reasonable time. Delays on your side may shift the timeline.",
      "You confirm that any content you give us is yours to use and does not infringe anyone else's rights.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "Intellectual property",
    paragraphs: [
      "On full payment, you own the final deliverables we create specifically for you. We retain ownership of our own pre-existing tools, libraries and general know-how, and may reuse non-confidential techniques on other projects.",
      "Third-party components remain subject to their own licences.",
    ],
  },
  {
    id: "support",
    heading: "Support and care plans",
    paragraphs: [
      "Every project includes a support window after launch, as set out in the proposal. After that window, ongoing hosting, edits and support are available through a monthly care plan.",
      "Outside a care plan, additional work is quoted separately.",
    ],
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    paragraphs: [
      "We deliver our work with reasonable skill and care, but we do not guarantee uninterrupted or error-free operation of third-party networks, payment providers or platforms.",
      "To the extent permitted by law, our total liability for any claim is limited to the fees paid for the affected project.",
    ],
  },
  {
    id: "termination",
    heading: "Termination",
    paragraphs: [
      "Either party may end a project in writing. If you terminate, you remain responsible for work completed up to that point, and we will hand over completed deliverables on payment.",
      "Care plans may be cancelled with one month's notice.",
    ],
  },
  {
    id: "governing-law",
    heading: "Governing law and contact",
    paragraphs: [
      "These terms are governed by the laws of Zimbabwe. We will always try to resolve any concern directly and in good faith first.",
      `Questions about these terms? Email ${SITE.email} or write to us in ${SITE.city}.`,
    ],
  },
];

function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      lede="The ground rules for working together: scope, payment, ownership and support. This is a template pending final legal review."
      updated="1 February 2026"
      crumbs={[{ label: "Home", to: "/" }, { label: "Terms" }]}
      sections={SECTIONS}
    />
  );
}

