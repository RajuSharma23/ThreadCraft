import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Package, Truck, MapPin, CreditCard, Phone, Mail, ArrowRight, Home } from 'lucide-react';

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    if (!orderId) {
      navigate('/products');
      return;
    }

    // Get order from localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const foundOrder = orders.find((o: any) => o.id === orderId);
    
    if (foundOrder) {
      setOrder(foundOrder);
    } else {
      navigate('/products');
    }
  }, [orderId, navigate]);

  if (!order) {
    return null;
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-gradient-to-b from-accent/5 to-surface-sunken min-h-screen">
        <div className="container-custom max-w-4xl">
          {/* Success Animation */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-4 animate-bounce">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Order Confirmed!</h1>
            <p className="text-lg text-muted-foreground">
              Thank you for your order. We'll start working on it right away.
            </p>
          </div>

          {/* Order Details Card */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Order Number</p>
                  <p className="text-2xl font-bold text-foreground">{order.id}</p>
                </div>
                <Badge className="bg-accent text-white px-4 py-2 text-sm">
                  {order.status === 'pending' ? 'Order Placed' : order.status}
                </Badge>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6 pb-6 border-b border-border">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Order Date</p>
                  <p className="font-medium text-foreground">{formatDate(order.orderDate)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
                  <p className="text-2xl font-bold text-accent">₹{order.totalAmount.toLocaleString()}</p>
                </div>
              </div>

              {/* Product Details */}
              <div className="mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-2 mb-4">
                  <Package className="w-5 h-5 text-accent" />
                  <h3 className="text-lg font-semibold text-foreground">Product Details</h3>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-3">{order.product}</p>
                  <div className="space-y-2">
                    {order.items.map((item: any, index: number) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.color} • {item.size}
                        </span>
                        <span className="font-medium text-foreground">{item.quantity} pieces</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Total Quantity:</span>
                      <span className="font-semibold text-foreground">{order.totalQuantity} pieces</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Printing Method:</span>
                      <span className="font-medium text-foreground capitalize">{order.printingMethod.replace('-', ' ')}</span>
                    </div>
                  </div>
                  {order.customNotes && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <p className="text-sm text-muted-foreground mb-1">Custom Notes:</p>
                      <p className="text-sm text-foreground">{order.customNotes}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Delivery Address */}
              <div className="mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-accent" />
                  <h3 className="text-lg font-semibold text-foreground">Delivery Address</h3>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <p className="font-semibold text-foreground mb-2">{order.deliveryAddress.name}</p>
                  <p className="text-sm text-muted-foreground mb-1">
                    {order.deliveryAddress.addressLine1}
                    {order.deliveryAddress.addressLine2 && `, ${order.deliveryAddress.addressLine2}`}
                  </p>
                  <p className="text-sm text-muted-foreground mb-2">
                    {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {order.deliveryAddress.phone}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <CreditCard className="w-5 h-5 text-accent" />
                  <h3 className="text-lg font-semibold text-foreground">Payment Method</h3>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <p className="font-medium text-foreground capitalize">
                    {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 
                     order.paymentMethod === 'online' ? 'Online Payment' : 
                     'Bank Transfer / NEFT'}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {order.paymentMethod === 'cod' ? 'Pay when you receive your order' :
                     order.paymentMethod === 'online' ? 'Payment will be processed shortly' :
                     'Transfer details will be shared via email'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What's Next */}
          <Card className="mb-6 border-accent/20 bg-accent/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Truck className="w-5 h-5 text-accent" />
                <h3 className="text-lg font-semibold text-foreground">What's Next?</h3>
              </div>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0 font-bold">
                    1
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Order Confirmation</p>
                    <p className="text-sm text-muted-foreground">You'll receive an email confirmation with your order details</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0 font-bold">
                    2
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Processing</p>
                    <p className="text-sm text-muted-foreground">Our team will start working on your custom order</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0 font-bold">
                    3
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Quality Check & Dispatch</p>
                    <p className="text-sm text-muted-foreground">After quality inspection, your order will be dispatched</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0 font-bold">
                    4
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Delivery</p>
                    <p className="text-sm text-muted-foreground">Your order will be delivered to your address</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Need Help?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                If you have any questions about your order, feel free to contact us:
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="tel:+919876543210" className="flex items-center gap-2 text-accent hover:underline">
                  <Phone className="w-4 h-4" />
                  +91 98765 43210
                </a>
                <a href="mailto:support@threadcraft.com" className="flex items-center gap-2 text-accent hover:underline">
                  <Mail className="w-4 h-4" />
                  support@threadcraft.com
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => navigate('/')}
            >
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            <Button
              variant="accent"
              className="flex-1"
              onClick={() => navigate('/profile')}
            >
              View My Orders
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OrderConfirmation;
