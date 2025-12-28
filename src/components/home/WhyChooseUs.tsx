import { Check, Award, Clock, Headphones } from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import factoryImg from '@/assets/factory.jpg';

const features = [
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'We use only the finest fabrics and printing techniques for lasting results.',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    description: 'Quick production times without compromising on quality.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Personal account managers for seamless order processing.',
  },
];

const benefits = [
  'MOQ as low as 50 pieces',
  'Free design consultation',
  'Sample before bulk order',
  'Competitive bulk pricing',
  'Custom packaging options',
  'Nationwide delivery',
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-surface-sunken">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img
                src={factoryImg}
                alt="ThreadCraft manufacturing facility"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-card rounded-xl p-6 shadow-xl border border-border max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Award className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-foreground">10+ Years</p>
                  <p className="text-sm text-muted-foreground">Industry Experience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <SectionHeading
              label="Why Choose Us"
              title="Your Trusted Partner in Custom Apparel"
              align="left"
              className="mb-8"
            />

            <div className="space-y-6 mb-8">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
