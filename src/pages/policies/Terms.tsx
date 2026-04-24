import { Layout } from "@/components/layout/Layout";

const Terms = () => (
  <Layout>
    <div className="container py-12 max-w-3xl">
      <h1 className="font-display text-4xl mb-2">Terms & Conditions</h1>
      <p className="text-xs text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
      <div className="space-y-6 text-sm leading-relaxed text-foreground/90">
        <p>These Terms & Conditions govern your use of jewelsphere.com (the "Site") operated by JewelSphere. By accessing or placing an order, you agree to these Terms.</p>

        <section><h2 className="font-display text-2xl mb-2">1. Eligibility</h2>
          <p>You must be 18 years or older and capable of entering into a legally binding contract under the Indian Contract Act, 1872 to purchase from this Site.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">2. Product Information & Accuracy</h2>
          <p>We make every effort to display product colour, weight, purity (BIS hallmark), gemstone details and dimensions accurately. Slight variations may occur due to handcrafting, photographic lighting, and screen calibration. All gold and silver jewellery is hallmarked as required by the Bureau of Indian Standards.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">3. Pricing</h2>
          <p>All prices are in Indian Rupees (INR) and inclusive of GST as applicable. Prices may fluctuate due to changes in metal rates and are confirmed at the time of order placement. We reserve the right to correct pricing errors before shipping the order.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">4. Order Acceptance</h2>
          <p>Receipt of an order does not constitute acceptance. We reserve the right to decline or cancel any order, including for stock unavailability, suspected fraud, pricing error, or restricted shipping locations. In such cases the full amount is refunded.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">5. Payment</h2>
          <p>Payment is processed via Razorpay. Supported methods include credit/debit cards, UPI, netbanking and select wallets. We do not store full payment instrument details on our servers.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">6. Shipping & Returns</h2>
          <p>See our <a href="/shipping-policy" className="text-primary underline">Shipping Policy</a> and <a href="/refund-policy" className="text-primary underline">Refund & Cancellation Policy</a>.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">7. Intellectual Property</h2>
          <p>All content on the Site — including designs, photography, text, logos and graphics — is owned by or licensed to JewelSphere and is protected by Indian and international copyright and trademark laws. You may not reproduce or commercially use any content without written permission.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">8. User Conduct</h2>
          <p>You agree not to misuse the Site, attempt unauthorised access, upload harmful code, or use the Site for unlawful purposes.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">9. Limitation of Liability</h2>
          <p>To the maximum extent permitted by law, JewelSphere's total liability for any claim arising out of or relating to the Site or any product purchased shall not exceed the amount paid by you for that product. We are not liable for indirect, incidental, or consequential damages.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">10. Governing Law</h2>
          <p>These Terms are governed by the laws of India. Disputes are subject to the exclusive jurisdiction of the courts of Mumbai, Maharashtra.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">11. Changes</h2>
          <p>We may update these Terms at any time. Continued use of the Site after changes constitutes acceptance.</p>
        </section>
      </div>
    </div>
  </Layout>
);

export default Terms;
