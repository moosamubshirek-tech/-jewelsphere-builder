import { Layout } from "@/components/layout/Layout";

const ringSizes = [
  { in: "1", us: "3", dia: "14.0", circ: "44.0" },
  { in: "3", us: "4", dia: "14.9", circ: "46.8" },
  { in: "5", us: "5", dia: "15.7", circ: "49.3" },
  { in: "7", us: "5.5", dia: "16.1", circ: "50.6" },
  { in: "9", us: "6", dia: "16.5", circ: "51.9" },
  { in: "11", us: "6.5", dia: "16.9", circ: "53.1" },
  { in: "13", us: "7", dia: "17.3", circ: "54.4" },
  { in: "14", us: "7.5", dia: "17.7", circ: "55.7" },
  { in: "15", us: "8", dia: "18.1", circ: "57.0" },
  { in: "16", us: "8.5", dia: "18.5", circ: "58.3" },
  { in: "17", us: "9", dia: "19.0", circ: "59.5" },
  { in: "19", us: "9.5", dia: "19.4", circ: "60.8" },
  { in: "20", us: "10", dia: "19.8", circ: "62.1" },
  { in: "22", us: "10.5", dia: "20.2", circ: "63.4" },
  { in: "24", us: "11", dia: "20.6", circ: "64.6" },
];

const bangleSizes = [
  { size: "2-4", dia: "60", circ: "188" },
  { size: "2-6", dia: "63", circ: "198" },
  { size: "2-8", dia: "65", circ: "204" },
  { size: "2-10", dia: "67", circ: "210" },
  { size: "2-12", dia: "70", circ: "220" },
  { size: "2-14", dia: "73", circ: "229" },
];

const SizeGuide = () => (
  <Layout>
    <div className="container py-12 max-w-3xl">
      <h1 className="font-display text-4xl mb-2">Size Guide</h1>
      <p className="text-muted-foreground mb-10">Find your perfect fit. All measurements are approximate; for high-precision pieces (eternity bands, tight bangles), we recommend visiting a local jeweller for a sizer.</p>

      <section className="mb-12">
        <h2 className="font-display text-2xl mb-4">How to Measure Your Ring Size</h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm leading-relaxed">
          <li><b>Measure an existing ring (best):</b> Lay a ring you wear on the same finger flat. Measure the inner diameter in millimetres with a ruler. Match it to the table below.</li>
          <li><b>Measure your finger:</b> Wrap a strip of paper or thread snugly around the base of the finger. Mark where it overlaps. Measure the length in millimetres — that is your circumference.</li>
          <li>Measure at the end of the day when fingers are slightly larger, and avoid measuring when cold.</li>
          <li>If between sizes, choose the larger size.</li>
        </ol>
      </section>

      <section className="mb-12 overflow-x-auto">
        <h2 className="font-display text-2xl mb-4">Ring Size Chart</h2>
        <table className="w-full text-sm border border-border">
          <thead className="bg-secondary">
            <tr><th className="px-3 py-2 text-left">Indian Size</th><th className="px-3 py-2 text-left">US Size</th><th className="px-3 py-2 text-left">Inner Diameter (mm)</th><th className="px-3 py-2 text-left">Circumference (mm)</th></tr>
          </thead>
          <tbody>
            {ringSizes.map(r => (
              <tr key={r.in} className="border-t border-border"><td className="px-3 py-2">{r.in}</td><td className="px-3 py-2">{r.us}</td><td className="px-3 py-2">{r.dia}</td><td className="px-3 py-2">{r.circ}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl mb-4">How to Measure Your Bangle Size</h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm leading-relaxed">
          <li>Bring your thumb and little finger together (as if slipping the bangle on).</li>
          <li>Wrap a strip of paper around the widest part of your hand and mark where it overlaps.</li>
          <li>Measure the length in millimetres — that is your circumference. Divide by π (3.14) to get the inner diameter.</li>
        </ol>
      </section>

      <section className="overflow-x-auto">
        <h2 className="font-display text-2xl mb-4">Bangle Size Chart</h2>
        <table className="w-full text-sm border border-border">
          <thead className="bg-secondary">
            <tr><th className="px-3 py-2 text-left">Size</th><th className="px-3 py-2 text-left">Inner Diameter (mm)</th><th className="px-3 py-2 text-left">Circumference (mm)</th></tr>
          </thead>
          <tbody>
            {bangleSizes.map(b => (
              <tr key={b.size} className="border-t border-border"><td className="px-3 py-2">{b.size}</td><td className="px-3 py-2">{b.dia}</td><td className="px-3 py-2">{b.circ}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  </Layout>
);

export default SizeGuide;
