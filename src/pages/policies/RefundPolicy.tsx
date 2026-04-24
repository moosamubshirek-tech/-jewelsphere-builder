import { Layout } from "@/components/layout/Layout";

const RefundPolicy = () => (
  <Layout>
    <div className="container py-12 max-w-3xl">
      <h1 className="font-display text-4xl mb-2">Refund & Cancellation Policy</h1>
      <p className="text-xs text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
      <div className="space-y-6 text-sm leading-relaxed text-foreground/90">
        <section><h2 className="font-display text-2xl mb-2">1. Cancellation</h2>
          <p>Orders can be cancelled free of charge any time <b>before dispatch</b>. Once an order is dispatched, it cannot be cancelled but may be returned per the return policy below. To cancel, WhatsApp us at <a href="https://wa.me/918089381212" className="text-primary underline">+91 80893 81212</a> or email <a href="mailto:jewelspheree@gmail.com" className="text-primary underline">jewelspheree@gmail.com</a> with your order number.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">2. Returns Window</h2>
          <p>We accept returns within <b>15 days</b> of delivery. After 15 days, returns cannot be processed.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">3. Return Conditions</h2>
          <p>To be eligible for a return, the item must be:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Unused, unworn and in original condition</li>
            <li>In original packaging with all tags, certificates and the BIS hallmark intact</li>
            <li>Accompanied by the original tax invoice</li>
          </ul>
        </section>

        <section><h2 className="font-display text-2xl mb-2">4. Non-Returnable Items</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Custom-made, made-to-order or engraved pieces</li>
            <li>Pierced earrings (for hygiene reasons), unless defective</li>
            <li>Items damaged due to misuse or normal wear and tear</li>
            <li>Sale or clearance items marked "final sale"</li>
          </ul>
        </section>

        <section><h2 className="font-display text-2xl mb-2">5. How to Initiate a Return</h2>
          <ol className="list-decimal pl-5 space-y-1">
            <li>To initiate a return, WhatsApp us at <a href="https://wa.me/918089381212" className="text-primary underline">+91 80893 81212</a> or email <a href="mailto:jewelspheree@gmail.com" className="text-primary underline">jewelspheree@gmail.com</a> with your order number and photos of the item.</li>
            <li>Our team will respond within 2 business days with a return authorisation and pickup details.</li>
            <li>Pack the item securely with the invoice and certificate.</li>
            <li>We arrange an insured reverse pickup at no cost to you (within serviceable PIN codes).</li>
          </ol>
        </section>

        <section><h2 className="font-display text-2xl mb-2">6. Refund Processing</h2>
          <p>Once we receive and inspect the returned item (typically within 2–3 business days of receipt), we will notify you of approval or rejection. Approved refunds are processed to the <b>original payment method</b> within <b>5–7 business days</b>. Bank settlement may take an additional 2–4 days depending on your card issuer or bank.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">7. Exchanges</h2>
          <p>We offer free size exchanges for rings and bangles within the 15-day window, subject to availability of the desired size. For other exchanges (different design), please return the original item and place a new order.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">8. Damaged or Incorrect Items</h2>
          <p>If you received a damaged, defective or incorrect item, contact us within 48 hours of delivery with photos. We will arrange a free replacement or full refund including shipping.</p>
        </section>
      </div>
    </div>
  </Layout>
);

export default RefundPolicy;
