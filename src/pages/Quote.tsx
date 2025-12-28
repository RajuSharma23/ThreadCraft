import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload, Check, ArrowRight } from 'lucide-react';

const fabricOptions = [
  '100% Cotton',
  'Cotton-Poly Blend',
  'Tri-Blend',
  'Performance Poly',
  'Organic Cotton',
  'Ring-Spun Cotton',
];

const printingOptions = [
  'DTF Printing',
  'Screen Printing',
  'Sublimation',
  'Not Sure - Need Guidance',
];

const productTypes = [
  'Round Neck T-Shirts',
  'Polo Shirts',
  'Oversized T-Shirts',
  'Hoodies',
  'Sweatshirts',
  'Other',
];

const Quote = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: 'Quote Request Submitted!',
      description: 'We will get back to you within 24 hours.',
    });
  };

  if (isSubmitted) {
    return (
      <Layout>
        <section className="pt-32 pb-16 min-h-screen flex items-center">
          <div className="container-custom">
            <div className="max-w-xl mx-auto text-center">
              <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-accent" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Thank You for Your Request!
              </h1>
              <p className="text-muted-foreground text-lg mb-8">
                We've received your quote request and our team will review it shortly. 
                Expect a response within 24 hours.
              </p>
              <Button variant="accent" onClick={() => setIsSubmitted(false)}>
                Submit Another Request
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-surface-sunken">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              Get a Quote
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Request Your Custom Quote
            </h1>
            <p className="text-muted-foreground text-lg">
              Fill out the form below and our team will get back to you with a 
              detailed quote within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Information */}
              <div className="bg-card rounded-2xl border border-border p-8">
                <h3 className="text-xl font-bold text-foreground mb-6">Contact Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      required
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@company.com"
                      required
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      required
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company/Organization</Label>
                    <Input
                      id="company"
                      name="company"
                      placeholder="Company Name"
                      className="h-12"
                    />
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="bg-card rounded-2xl border border-border p-8">
                <h3 className="text-xl font-bold text-foreground mb-6">Order Details</h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="product">Product Type *</Label>
                    <select
                      id="product"
                      name="product"
                      required
                      className="w-full h-12 rounded-md border border-input bg-background px-3 text-foreground"
                    >
                      <option value="">Select a product</option>
                      {productTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity *</Label>
                      <Input
                        id="quantity"
                        name="quantity"
                        type="number"
                        min="50"
                        placeholder="Minimum 50"
                        required
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fabric">Fabric Type</Label>
                      <select
                        id="fabric"
                        name="fabric"
                        className="w-full h-12 rounded-md border border-input bg-background px-3 text-foreground"
                      >
                        <option value="">Select fabric</option>
                        {fabricOptions.map((fabric) => (
                          <option key={fabric} value={fabric}>
                            {fabric}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="printing">Printing Method</Label>
                    <select
                      id="printing"
                      name="printing"
                      className="w-full h-12 rounded-md border border-input bg-background px-3 text-foreground"
                    >
                      <option value="">Select printing method</option>
                      {printingOptions.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* File Upload */}
                  <div className="space-y-2">
                    <Label>Upload Design (Optional)</Label>
                    <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-accent transition-colors">
                      <input
                        type="file"
                        id="design"
                        name="design"
                        accept=".png,.jpg,.jpeg,.pdf,.ai,.psd"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <label htmlFor="design" className="cursor-pointer">
                        <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                        {fileName ? (
                          <p className="text-foreground font-medium">{fileName}</p>
                        ) : (
                          <>
                            <p className="text-foreground font-medium mb-1">
                              Click to upload your design
                            </p>
                            <p className="text-sm text-muted-foreground">
                              PNG, JPG, PDF, AI, PSD up to 10MB
                            </p>
                          </>
                        )}
                      </label>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Details</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us more about your project, specific requirements, delivery timeline, etc."
                      rows={4}
                    />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                variant="accent"
                size="xl"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Quote Request
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Quote;
