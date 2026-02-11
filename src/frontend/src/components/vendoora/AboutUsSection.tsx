import SectionShell from './SectionShell';

export default function AboutUsSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-primary/5">
      <SectionShell>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-6 text-primary">
            Professional Events, Pocket-Friendly Prices.
          </h2>
          
          <div className="prose prose-lg max-w-none text-foreground/80 space-y-6 leading-relaxed">
            <p className="text-lg md:text-xl">
              At <span className="font-semibold text-primary">VENDOORA</span>, we believe that every celebration—whether it's a 50th birthday, a local community feast, or a dream wedding—deserves professional quality without the 'Event Manager' tax.
            </p>
            
            <p className="text-lg md:text-xl">
              The Indian event industry is huge, but it's scattered. Most families spend weeks running after vendors, bargaining for prices, and worrying about quality. We changed that. We've built India's first Hyper-local Event Marketplace that brings the 'Tent House' and the 'Five-Star Caterer' to your fingertips.
            </p>
            
            <p className="text-lg md:text-xl">
              By connecting you directly with verified local vendors, we remove the middleman and the hidden commissions. With VENDOORA, you aren't just booking a service; you are building a memory,{' '}
              <span className="font-script text-2xl text-primary">
                one verified vendor at a time
              </span>
              .
            </p>
          </div>
        </div>
      </SectionShell>
    </section>
  );
}
