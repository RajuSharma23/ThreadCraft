import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ArrowRight } from 'lucide-react';
import productRoundneck from '@/assets/product-roundneck.jpg';
import productPolo from '@/assets/product-polo.jpg';
import productOversized from '@/assets/product-oversized.jpg';

const products = [
  {
    name: 'Round Neck T-Shirts',
    description: 'Classic comfort for everyday wear',
    image: productRoundneck,
    colors: ['Black', 'White', 'Grey', 'Navy'],
  },
  {
    name: 'Polo Shirts',
    description: 'Professional look for corporate wear',
    image: productPolo,
    colors: ['Navy', 'Black', 'White', 'Maroon'],
  },
  {
    name: 'Oversized T-Shirts',
    description: 'Trendy streetwear style',
    image: productOversized,
    colors: ['White', 'Black', 'Beige', 'Olive'],
  },
];

export function ProductPreview() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Our Products"
          title="Premium Quality Apparel"
          description="Explore our range of high-quality garments perfect for custom printing."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.name}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border card-hover"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
                <p className="text-muted-foreground mb-4">{product.description}</p>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Colors:</span>
                  <div className="flex gap-1">
                    {product.colors.slice(0, 4).map((color) => (
                      <span
                        key={color}
                        className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/products">
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
