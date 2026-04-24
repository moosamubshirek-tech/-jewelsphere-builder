import { Layout } from "@/components/layout/Layout";

const ShippingPolicy = () => (
  <Layout>
    <div className="container py-12 max-w-3xl">
      <h1 className="font-display text-4xl mb-2">Shipping Policy</h1>
      <p className="text-xs text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
      <div className="space-y-6 text-sm leading-relaxed text-foreground/90">
        <section><h2 className="font-display text-2xl mb-2">1. Where We Ship</h2>
          <p>We currently ship across India to all serviceable PIN codes. International shipping is not available at this time.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">2. Dispatch Time</h2>
          <p>In-stock orders are dispatched within <b>3–5 business days</b> of payment confirmation. Made-to-order, customised, or engraved pieces may take an additional 7–14 days; the timeline will be confirmed on the product page or in your order confirmation.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">3. Carriers</h2>
          <p>We ship via reputed insured logistics partners including <b>Bluedart, DTDC, Delhivery, and India Post Speed Post</b>. All shipments are <b>fully insured</b> until delivery and require an OTP or signature at handover.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">4. Delivery Timelines</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Metro cities: 3–5 business days after dispatch</li>
            <li>Tier-2 / Tier-3 cities: 5–7 business days</li>
            <li>Remote / North-East / J&K: 7–10 business days</li>
          </ul>
          <p>Total time from order to delivery typically ranges from <b>5 to 10 business days</b>. Delays may occur due to weather, public holidays, or carrier issues outside our control.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">5. Shipping Charges</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><b>Free shipping</b> on all orders above ₹999</li>
            <li>Orders below ₹999: flat ₹99</li>
          </ul>
        </section>

        <section><h2 className="font-display text-2xl mb-2">6. Tracking</h2>
          <p>Once dispatched, you will receive an email and SMS with the tracking number and carrier link. You can also view tracking details in your account under "My Orders".</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">7. Failed / Undelivered Shipments</h2>
          <p>If delivery fails after 3 attempts (e.g. recipient unreachable, address incorrect, refused acceptance), the package is returned to us. We will contact you to either re-dispatch (re-shipping charges apply) or process a refund minus the original shipping and handling fees.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">8. Damaged or Missing Shipment</h2>
          <p>If your package arrives tampered or damaged, do <b>not</b> accept the parcel. If you discover damage after opening, email us within 24 hours with unboxing photos/video so we can raise an insurance claim and arrange a replacement.</p>
        </section>
      </div>
    </div>
  </Layout>
);

export default ShippingPolicy;
