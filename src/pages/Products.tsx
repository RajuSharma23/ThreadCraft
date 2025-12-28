import { Layout } from '@/components/layout/Layout';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';

const products = [
  {
    id: 'graphic-tshirt-black',
    name: 'Graphic Print T-Shirt',
    description: 'Trendy graphic design with premium print quality',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
    price: 299,
    originalPrice: 499,
    colors: ['Black', 'White', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    features: ['100% Cotton', 'High-quality Print', 'Comfortable Fit'],
    category: 'T-Shirt',
    discount: '40% OFF',
  },
  {
    id: 'white-hoodie',
    name: 'Classic White Hoodie',
    description: 'Comfortable hoodie perfect for casual wear',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop',
    price: 599,
    originalPrice: 899,
    colors: ['White', 'Grey', 'Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    features: ['Cotton Blend', 'Drawstring Hood', 'Kangaroo Pocket'],
    category: 'Hoodie',
    discount: '33% OFF',
  },
  {
    id: 'beige-hoodie',
    name: 'Premium Beige Hoodie',
    description: 'Minimalist design with logo print',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop',
    price: 649,
    originalPrice: 999,
    colors: ['Beige', 'Cream', 'Sand', 'Khaki'],
    sizes: ['M', 'L', 'XL', '2XL'],
    features: ['Premium Fabric', 'Oversized Fit', 'Soft Touch'],
    category: 'Hoodie',
    discount: '35% OFF',
  },
  {
    id: 'green-oversized',
    name: 'Oversized Green T-Shirt',
    description: 'Trendy oversized fit with artistic print',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=500&fit=crop',
    price: 349,
    originalPrice: 599,
    colors: ['Forest Green', 'Teal', 'Olive'],
    sizes: ['S', 'M', 'L', 'XL'],
    features: ['Oversized Fit', 'Drop Shoulder', 'Unique Design'],
    category: 'T-Shirt',
    discount: '42% OFF',
  },
  {
    id: 'beige-bucket-hat',
    name: 'Beige Bucket Hat',
    description: 'Stylish bucket hat for any occasion',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=500&fit=crop',
    price: 249,
    originalPrice: 399,
    colors: ['Beige', 'Black', 'White', 'Khaki'],
    sizes: ['One Size'],
    features: ['Cotton Twill', 'Wide Brim', 'Adjustable'],
    category: 'Accessories',
    discount: '38% OFF',
  },
  {
    id: 'tiger-tshirt',
    name: 'Tiger Print T-Shirt',
    description: 'Bold tiger graphic with vibrant colors',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop',
    price: 329,
    originalPrice: 549,
    colors: ['Black', 'White', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    features: ['Vibrant Print', '100% Cotton', 'Durable Fabric'],
    category: 'T-Shirt',
    discount: '40% OFF',
  },
  {
    id: 'round-neck-classic',
    name: 'Classic Round Neck',
    description: 'Essential wardrobe staple for everyday wear',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop',
    price: 199,
    originalPrice: 349,
    colors: ['Black', 'White', 'Grey', 'Navy', 'Maroon'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    features: ['100% Cotton', 'Pre-shrunk', 'Regular Fit'],
    category: 'T-Shirt',
    discount: '43% OFF',
  },
  {
    id: 'polo-shirt',
    name: 'Premium Polo Shirt',
    description: 'Professional polo perfect for corporate wear',
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=500&fit=crop',
    price: 449,
    originalPrice: 699,
    colors: ['Navy', 'Black', 'White', 'Maroon'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    features: ['Cotton-Poly Blend', 'Collar Stays', 'Side Vents'],
    category: 'Polo',
    discount: '36% OFF',
  },


  
];

const sizeChart = {
  headers: ['Size', 'Chest (in)', 'Length (in)', 'Shoulder (in)'],
  rows: [
    ['XS', '34-36', '26', '16'],
    ['S', '36-38', '27', '17'],
    ['M', '38-40', '28', '18'],
    ['L', '40-42', '29', '19'],
    ['XL', '42-44', '30', '20'],
    ['2XL', '44-46', '31', '21'],
  ],
};

export { products };

const Products = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-surface-sunken">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              Our Products
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Premium Apparel Collection
            </h1>
            <p className="text-muted-foreground text-lg">
              High-quality garments ready for your custom designs. Choose from our 
              curated selection of styles, colors, and sizes.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link 
                key={product.id} 
                to={`/products/${product.id}`}
                className="group"
              >
                <Card className="border-border hover:border-accent transition-all duration-300 hover:shadow-xl overflow-hidden">
                  <CardContent className="p-0">
                    {/* Product Image */}
                    <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {product.discount && (
                        <div className="absolute top-3 left-3 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold">
                          {product.discount}
                        </div>
                      )}
                      <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-accent hover:text-white">
                        <Heart className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      <div className="mb-2">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">
                          {product.category}
                        </span>
                        <h3 className="text-base font-semibold text-foreground mt-1 line-clamp-1 group-hover:text-accent transition-colors">
                          {product.name}
                        </h3>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {product.description}
                      </p>

                      {/* Colors */}
                      <div className="flex gap-1.5 mb-3">
                        {product.colors.slice(0, 4).map((color) => (
                          <div
                            key={color}
                            className="w-5 h-5 rounded-full border-2 border-border"
                            style={{
                              backgroundColor: 
                                color === 'Black' ? '#000' :
                                color === 'White' ? '#fff' :
                                color === 'Grey' ? '#9ca3af' :
                                color === 'Navy' ? '#1e3a8a' :
                                color === 'Maroon' ? '#7f1d1d' :
                                color === 'Forest Green' ? '#14532d' :
                                color === 'Teal' ? '#0f766e' :
                                color === 'Olive' ? '#65a30d' :
                                color === 'Beige' ? '#d4a574' :
                                color === 'Cream' ? '#fffbeb' :
                                color === 'Sand' ? '#e4d5b7' :
                                color === 'Khaki' ? '#c9b88d' :
                                '#94a3b8'
                            }}
                            title={color}
                          />
                        ))}
                        {product.colors.length > 4 && (
                          <span className="text-xs text-muted-foreground self-center">
                            +{product.colors.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Price */}
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-accent">₹{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Size Chart */}
      <section className="section-padding bg-surface-sunken">
        <div className="container-custom">
          <SectionHeading
            label="Size Guide"
            title="Find Your Perfect Fit"
            description="Use our comprehensive size chart to ensure the best fit for your orders."
          />

          <div className="max-w-3xl mx-auto">
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-muted">
                    {sizeChart.headers.map((header) => (
                      <th
                        key={header}
                        className="px-6 py-4 text-left text-sm font-semibold text-foreground"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.rows.map((row, index) => (
                    <tr
                      key={row[0]}
                      className={index % 2 === 0 ? 'bg-card' : 'bg-muted/50'}
                    >
                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className={`px-6 py-4 text-sm ${
                            cellIndex === 0
                              ? 'font-semibold text-foreground'
                              : 'text-muted-foreground'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-center text-sm text-muted-foreground mt-4">
              All measurements are approximate. For bulk orders, we recommend ordering a sample first.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Place Your Order?
          </h2>
          <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
            Get a custom quote for your project. We'll help you choose the perfect 
            products and printing methods for your needs.
          </p>
          <Button variant="hero" size="xl" asChild>
            <Link to="/quote">
              Get Your Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
