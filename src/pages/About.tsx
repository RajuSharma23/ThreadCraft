import { Layout } from '@/components/layout/Layout';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Target, Eye, Award, Users, Heart, Lightbulb } from 'lucide-react';
import factoryImg from '@/assets/factory.jpg';
import printingProcess from '@/assets/printing-process.jpg';

const values = [
  {
    icon: Award,
    title: 'Quality First',
    description: 'We never compromise on quality. Every piece we produce meets rigorous standards.',
  },
  {
    icon: Users,
    title: 'Customer Focus',
    description: 'Your success is our priority. We go above and beyond to exceed expectations.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'We love what we do, and it shows in every print we create.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Constantly evolving our techniques to deliver cutting-edge solutions.',
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-surface-sunken">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Crafting Quality Since 2014
            </h1>
            <p className="text-muted-foreground text-lg">
              We're more than just a printing company. We're your partner in building 
              memorable brand experiences through premium custom apparel.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src={printingProcess}
                  alt="ThreadCraft printing process"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent rounded-2xl flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-2xl">10+</span>
              </div>
            </div>
            <div>
              <SectionHeading
                label="Our Story"
                title="From Small Workshop to Industry Leader"
                align="left"
                className="mb-6"
              />
              <div className="space-y-4 text-muted-foreground">
                <p>
                  ThreadCraft was founded in 2014 with a simple mission: to make premium 
                  custom apparel accessible to businesses of all sizes. What started as a 
                  small workshop with a single screen printing press has grown into a 
                  full-scale manufacturing facility.
                </p>
                <p>
                  Today, we serve over 500 clients nationwide, from startups launching 
                  their first merchandise line to Fortune 500 companies outfitting their 
                  entire workforce. Our commitment to quality, innovation, and customer 
                  service has remained unchanged.
                </p>
                <p>
                  Every shirt we produce represents our dedication to craftsmanship and 
                  our belief that great apparel builds great brands.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-surface-sunken">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-2xl p-8 lg:p-12 border border-border">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower businesses and organizations with high-quality custom apparel 
                that helps them build strong brand identities and create lasting impressions. 
                We strive to make professional-grade printing accessible, affordable, and 
                hassle-free for everyone.
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 lg:p-12 border border-border">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the most trusted name in custom apparel manufacturing, known for 
                uncompromising quality, innovation, and exceptional customer experiences. 
                We envision a future where every brand, big or small, can access world-class 
                custom printing services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            label="Our Values"
            title="What Drives Us Every Day"
            description="These core principles guide everything we do, from production to customer service."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="text-center p-6"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-accent" />
                </div>
                <h4 className="font-bold text-foreground mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
                Quality Assurance
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
                Every Piece Inspected, Every Order Perfect
              </h2>
              <p className="text-primary-foreground/70 mb-6">
                Our rigorous quality control process ensures that every single item 
                meets our exacting standards before it leaves our facility.
              </p>
              <ul className="space-y-4">
                {[
                  'Pre-production fabric inspection',
                  'Print color matching verification',
                  'Wash durability testing',
                  'Final quality audit before shipping',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-primary-foreground/80">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src={factoryImg}
                alt="Quality control facility"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
