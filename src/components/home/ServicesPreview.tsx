import { Printer, Shirt, Palette, Layers, Truck, Shield } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';

const services = [
  {
    icon: Printer,
    title: 'DTF Printing',
    description: 'High-quality Direct-to-Film printing for vibrant, durable designs on any fabric color.',
  },
  {
    icon: Palette,
    title: 'Screen Printing',
    description: 'Traditional screen printing for bulk orders with consistent quality and vivid colors.',
  },
  {
    icon: Layers,
    title: 'Sublimation',
    description: 'Full-color sublimation printing for polyester fabrics with photographic detail.',
  },
  {
    icon: Shirt,
    title: 'Custom Apparel',
    description: 'Wide range of styles from round neck to polo, oversized to fitted.',
  },
  {
    icon: Truck,
    title: 'Bulk Orders',
    description: 'Competitive pricing for large orders with fast turnaround times.',
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Rigorous quality checks at every step to ensure perfect results.',
  },
];

export function ServicesPreview() {
  return (
    <section className="section-padding bg-surface-sunken">
      <div className="container-custom">
        <SectionHeading
          label="What We Offer"
          title="Professional Printing Services"
          description="From custom one-offs to bulk manufacturing, we deliver quality prints that make your brand stand out."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-8 card-hover border border-border"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
