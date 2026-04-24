import { Layout } from "@/components/layout/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Is your jewellery hallmarked?", a: "Yes. All our gold and silver jewellery is BIS hallmarked as required by Indian law. The hallmark certifies metal purity (e.g. 22K = 916, 18K = 750, Silver = 925). Each piece carries the BIS mark, purity grade, jeweller's identification mark, and the assaying centre identification." },
  { q: "How do I know my ring or bracelet size?", a: "See our Size Guide for detailed measurement instructions. You can measure an existing ring's inner diameter, or the circumference of your finger using a strip of paper. We also offer free size exchanges within 15 days of delivery, subject to availability." },
  { q: "How should I care for my jewellery?", a: "Store each piece separately in a soft pouch to prevent scratches. Avoid contact with perfume, lotions, chlorine and salt water. Clean gold with mild soapy water and a soft brush; clean silver with a dedicated silver polishing cloth. Have heavily worn pieces professionally polished annually." },
  { q: "Are payments on your site secure?", a: "Yes. All payments are processed by Razorpay, a PCI-DSS Level 1 certified payment gateway. Your card, UPI, or netbanking credentials are never stored on our servers. The site uses HTTPS encryption end-to-end." },
  { q: "What payment methods do you accept?", a: "Credit and debit cards (Visa, Mastercard, RuPay, Amex), UPI (GPay, PhonePe, Paytm, BHIM), netbanking from all major Indian banks, and select wallets — all via the Razorpay gateway." },
  { q: "How long does delivery take?", a: "Orders are dispatched within 3–5 business days. Delivery typically takes 5–10 business days pan-India depending on location. See the Shipping Policy for details." },
  { q: "Can I return or exchange a piece?", a: "Yes — within 15 days of delivery, provided the item is unused, in original packaging with the invoice and BIS certificate. Custom and engraved pieces are non-returnable. See the Refund Policy for the full process." },
  { q: "Do you offer custom or made-to-order jewellery?", a: "Yes. For bespoke designs, contact us via the Contact page or WhatsApp with your concept, budget and timeline. Custom pieces typically take 3–6 weeks and require a 50% advance." },
  { q: "Is the jewellery insured during shipping?", a: "Yes. Every shipment is fully insured until handover at your address. All deliveries require an OTP or signature." },
  { q: "Do you provide a certificate of authenticity?", a: "Every order ships with the original tax invoice and the BIS hallmark certificate. Diamond and gemstone pieces also include a gemological lab certificate (IGI / GIA / SGL) where applicable." },
];

const FAQ = () => (
  <Layout>
    <div className="container py-12 max-w-3xl">
      <h1 className="font-display text-4xl mb-2">Frequently Asked Questions</h1>
      <p className="text-muted-foreground mb-10">Everything you need to know before, during and after your order.</p>
      <Accordion type="single" collapsible className="space-y-2">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`q${i}`} className="border border-border bg-card px-5">
            <AccordionTrigger className="text-left font-display text-lg hover:no-underline">{f.q}</AccordionTrigger>
            <AccordionContent className="text-sm text-foreground/85 leading-relaxed">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </Layout>
);

export default FAQ;
