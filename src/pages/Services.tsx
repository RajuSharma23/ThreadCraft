import { Layout } from '@/components/layout/Layout';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Printer, Palette, Layers, FileText, Truck, Package } from 'lucide-react';
import printingProcess from '@/assets/printing-process.jpg';

const printingMethods = [
  {
    icon: Printer,
    name: 'DTF Printing',
    description: 'Direct-to-Film printing offers vibrant, full-color designs with excellent durability.',
    features: [
      'Works on all fabric colors',
      'Photo-quality detail',
      'Soft hand feel',
      'No minimum order',
      'Excellent wash durability',
    ],
    bestFor: 'Complex multicolor designs, photographs, gradients',
  },
  {
    icon: Palette,
    name: 'Screen Printing',
    description: 'Traditional screen printing delivers crisp, bold colors ideal for bulk orders.',
    features: [
      'Best for large quantities',
      'Vibrant solid colors',
      'Cost-effective at scale',
      'Long-lasting prints',
      'Pantone color matching',
    ],
    bestFor: 'Simple designs, logos, text, bulk orders',
  },
  {
    icon: Layers,
    name: 'Sublimation',
    description: 'Dye sublimation creates permanent, all-over prints on polyester fabrics.',
    features: [
      'Full garment printing',
      'Permanent coloring',
      'Zero texture feel',
      'Unlimited colors',
      'Photographic quality',
    ],
    bestFor: 'Sportswear, all-over prints, performance wear',
  },
];

const fabricTypes = [
  { name: '100% Cotton', description: 'Soft, breathable, classic comfort' },
  { name: 'Cotton-Poly Blend', description: 'Durable with reduced shrinkage' },
  { name: 'Tri-Blend', description: 'Ultra-soft with vintage feel' },
  { name: 'Performance Poly', description: 'Moisture-wicking for sportswear' },
  { name: 'Organic Cotton', description: 'Eco-friendly sustainable option' },
  { name: 'Ring-Spun Cotton', description: 'Premium softness and durability' },
];

const orderProcess = [
  {
    icon: FileText,
    step: '01',
    title: 'Submit Your Request',
    description: 'Fill out our quote form with your requirements, quantity, and design files.',
  },
  {
    icon: Palette,
    step: '02',
    title: 'Design Review',
    description: 'Our team reviews your artwork and suggests optimizations for best results.',
  },
  {
    icon: Package,
    step: '03',
    title: 'Sample Approval',
    description: 'We create a sample for your approval before starting bulk production.',
  },
  {
    icon: Printer,
    step: '04',
    title: 'Production',
    description: 'Your order goes into production with rigorous quality checks at every stage.',
  },
  {
    icon: Truck,
    step: '05',
    title: 'Delivery',
    description: 'Carefully packaged and delivered right to your doorstep.',
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-surface-sunken">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Professional Printing Solutions
            </h1>
            <p className="text-muted-foreground text-lg">
              From design to delivery, we offer end-to-end custom apparel manufacturing 
              services tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Printing Methods */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            label="Printing Methods"
            title="Choose Your Perfect Print"
            description="We offer multiple printing techniques to match your design requirements and budget."
          />

          <div className="grid lg:grid-cols-3 gap-8">
            {printingMethods.map((method) => (
              <div
                key={method.name}
                className="bg-card rounded-2xl p-8 border border-border card-hover"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <method.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{method.name}</h3>
                <p className="text-muted-foreground mb-6">{method.description}</p>
                <ul className="space-y-2 mb-6">
                  {method.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="w-4 h-4 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm">
                    <span className="text-muted-foreground">Best for: </span>
                    <span className="text-foreground font-medium">{method.bestFor}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fabric Types */}
      <section className="section-padding bg-surface-sunken">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Fabric Options"
                title="Premium Quality Fabrics"
                align="left"
                className="mb-8"
              />
              <p className="text-muted-foreground mb-8">
                Choose from our selection of high-quality fabrics, each carefully 
                sourced for comfort, durability, and print compatibility.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {fabricTypes.map((fabric) => (
                  <div key={fabric.name} className="bg-card rounded-xl p-4 border border-border">
                    <h4 className="font-semibold text-foreground mb-1">{fabric.name}</h4>
                    <p className="text-sm text-muted-foreground">{fabric.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img
                src={printingProcess}
                alt="Fabric quality"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bulk Order Process */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            label="How It Works"
            title="Simple Ordering Process"
            description="From concept to delivery, we make bulk ordering seamless and stress-free."
          />

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {orderProcess.map((step, index) => (
                <div key={step.title} className="relative text-center">
                  <div className="relative z-10 w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <span className="text-accent font-bold text-sm">{step.step}</span>
                  <h4 className="font-bold text-foreground mt-2 mb-2">{step.title}</h4>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <Button variant="accent" size="lg" asChild>
              <Link to="/quote">
                Start Your Order
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
