import { Layout } from "@/components/layout/Layout";

const PrivacyPolicy = () => (
  <Layout>
    <div className="container py-12 max-w-3xl prose-neutral">
      <h1 className="font-display text-4xl mb-2">Privacy Policy</h1>
      <p className="text-xs text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
      <div className="space-y-6 text-sm leading-relaxed text-foreground/90">
        <p>JewelSphere ("we", "our", "us") respects your privacy. This Privacy Policy explains how we collect, use, share, and protect personal information when you use jewelsphere.com (the "Site") and related services.</p>

        <section><h2 className="font-display text-2xl mb-2">1. Information We Collect</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><b>Identity & contact:</b> name, email, phone number, billing & shipping address.</li>
            <li><b>Order data:</b> items purchased, order value, delivery details, invoices.</li>
            <li><b>Payment data:</b> payment is processed by Razorpay; we do not store your card / UPI / netbanking credentials. We retain the payment reference ID for reconciliation.</li>
            <li><b>Account data:</b> email and encrypted password if you create an account, saved addresses, wishlist, and order history.</li>
            <li><b>Technical data:</b> IP address, browser type, device, pages viewed, cookies and similar technologies.</li>
          </ul>
        </section>

        <section><h2 className="font-display text-2xl mb-2">2. How We Use Your Information</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>To process orders, payments, shipping and returns.</li>
            <li>To provide customer support and respond to enquiries.</li>
            <li>To send order confirmations, dispatch updates, and (with consent) marketing communications.</li>
            <li>To detect, prevent and address fraud, abuse, and security incidents.</li>
            <li>To comply with applicable laws including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.</li>
          </ul>
        </section>

        <section><h2 className="font-display text-2xl mb-2">3. Sharing Your Information</h2>
          <p>We share personal data only with parties who help us operate the Site:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><b>Razorpay</b> — to process payments securely (PCI-DSS compliant).</li>
            <li><b>Logistics partners</b> (e.g. Bluedart, Delhivery, India Post) — to deliver your order.</li>
            <li><b>Cloud & analytics providers</b> — for hosting, fraud detection, and aggregate analytics.</li>
            <li><b>Authorities</b> — when required by law, court order, or regulatory request.</li>
          </ul>
          <p>We do not sell your personal information.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">4. Cookies</h2>
          <p>We use cookies for authentication, cart persistence, and analytics. You can disable cookies in your browser, but parts of the Site may not work correctly.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">5. Your Rights</h2>
          <p>Subject to applicable law, you may request access, correction, deletion or portability of your personal data, withdraw consent for marketing, or lodge a complaint with the Data Protection Board of India.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">6. Data Retention & Security</h2>
          <p>We retain order and tax records for the period required under Indian law (typically 7 years). We use encryption in transit (HTTPS), access controls, and audit logging. No method of transmission is 100% secure; we cannot guarantee absolute security.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">7. Children</h2>
          <p>The Site is intended for users 18 and above. We do not knowingly collect data from minors.</p>
        </section>

        <section><h2 className="font-display text-2xl mb-2">8. Contact</h2>
          <p>Questions about this Policy? For any privacy-related concerns, contact us at <a href="mailto:jewelspheree@gmail.com" className="text-primary underline">jewelspheree@gmail.com</a> or WhatsApp <a href="https://wa.me/918089381212" className="text-primary underline">+91 80893 81212</a>.</p>
        </section>
      </div>
    </div>
  </Layout>
);

export default PrivacyPolicy;
