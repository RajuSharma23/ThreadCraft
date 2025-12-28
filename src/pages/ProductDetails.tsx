import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, ArrowRight, Check, ShoppingCart, Truck, Shield, Phone, Plus, Trash2, MapPin, CreditCard, Home, Building, Heart, Share2, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { products } from './Products';

interface OrderItem {
  color: string;
  size: string;
  quantity: number;
}

interface Address {
  id: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  type: 'home' | 'office' | 'other';
  isDefault: boolean;
}

const ProductDetails = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [product, setProduct] = useState<any>(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(50);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [printingMethod, setPrintingMethod] = useState('');
  const [customNotes, setCustomNotes] = useState('');
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'address' | 'payment'>('address');
  const [showAddressForm, setShowAddressForm] = useState(false);
  
  // Address form fields
  const [newAddress, setNewAddress] = useState({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    type: 'home' as 'home' | 'office' | 'other',
  });

  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      const userData = JSON.parse(user);
      setCurrentUser(userData);
      
      // Load user addresses
      const savedAddresses = localStorage.getItem(`addresses_${userData.id}`);
      if (savedAddresses) {
        const addressList = JSON.parse(savedAddresses);
        setAddresses(addressList);
        
        // Auto-select default address
        const defaultAddr = addressList.find((addr: Address) => addr.isDefault);
        if (defaultAddr) {
          setSelectedAddress(defaultAddr.id);
        }
      }
    }
  }, []);

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === productId);
    if (foundProduct) {
      setProduct(foundProduct);
      setSelectedColor(foundProduct.colors[0]);
      setSelectedSize(foundProduct.sizes[0]);
    } else {
      toast({
        title: 'Product Not Found',
        description: 'The product you are looking for does not exist',
        variant: 'destructive',
      });
      navigate('/products');
    }
  }, [productId, navigate, toast]);

  const addToOrderList = () => {
    if (quantity <= 0) {
      toast({
        title: 'Invalid Quantity',
        description: 'Please enter a valid quantity',
        variant: 'destructive',
      });
      return;
    }

    const newItem: OrderItem = {
      color: selectedColor,
      size: selectedSize,
      quantity: quantity,
    };

    setOrderItems([...orderItems, newItem]);
    
    toast({
      title: 'Item Added',
      description: `Added ${quantity} pieces of ${selectedColor} ${selectedSize}`,
    });

    // Reset quantity for next item
    setQuantity(50);
  };

  const removeOrderItem = (index: number) => {
    const updatedItems = orderItems.filter((_, i) => i !== index);
    setOrderItems(updatedItems);
    
    toast({
      title: 'Item Removed',
      description: 'Item has been removed from your order',
    });
  };

  const getTotalQuantity = () => {
    return orderItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const calculateTotal = () => {
    const totalQty = getTotalQuantity();
    return product.price * totalQty;
  };

  const handleOrder = () => {
    if (!currentUser) {
      toast({
        title: 'Login Required',
        description: 'Please login to place an order',
        variant: 'destructive',
      });
      navigate('/login');
      return;
    }

    if (orderItems.length === 0) {
      toast({
        title: 'No Items Added',
        description: 'Please add at least one item to your order',
        variant: 'destructive',
      });
      return;
    }

    const totalQty = getTotalQuantity();
    if (totalQty < product.minOrder) {
      toast({
        title: 'Minimum Order Not Met',
        description: `Total quantity must be at least ${product.minOrder} pieces. Current: ${totalQty}`,
        variant: 'destructive',
      });
      return;
    }

    if (!printingMethod) {
      toast({
        title: 'Select Printing Method',
        description: 'Please select a printing method to continue',
        variant: 'destructive',
      });
      return;
    }

    // Show checkout modal - start at address step if no addresses, payment step if addresses exist
    setCheckoutStep(addresses.length === 0 ? 'address' : 'payment');
    setShowAddressForm(addresses.length === 0);
    setShowCheckout(true);
  };

  const saveNewAddress = () => {
    // Validate address form
    if (!newAddress.name || !newAddress.phone || !newAddress.addressLine1 || !newAddress.city || !newAddress.state || !newAddress.pincode) {
      toast({
        title: 'Incomplete Address',
        description: 'Please fill all required fields',
        variant: 'destructive',
      });
      return;
    }

    // Validate phone number
    if (newAddress.phone.length !== 10 || !/^[0-9]+$/.test(newAddress.phone)) {
      toast({
        title: 'Invalid Phone Number',
        description: 'Please enter a valid 10-digit phone number',
        variant: 'destructive',
      });
      return;
    }

    // Validate pincode
    if (newAddress.pincode.length !== 6 || !/^[0-9]+$/.test(newAddress.pincode)) {
      toast({
        title: 'Invalid Pincode',
        description: 'Please enter a valid 6-digit pincode',
        variant: 'destructive',
      });
      return;
    }

    const addressToSave: Address = {
      id: `addr-${Date.now()}`,
      ...newAddress,
      isDefault: addresses.length === 0, // First address is default
    };

    const updatedAddresses = [...addresses, addressToSave];
    setAddresses(updatedAddresses);
    setSelectedAddress(addressToSave.id);

    // Save to localStorage
    localStorage.setItem(`addresses_${currentUser.id}`, JSON.stringify(updatedAddresses));

    toast({
      title: 'Address Added',
      description: 'Your delivery address has been saved',
    });

    // Reset form
    setNewAddress({
      name: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      type: 'home',
    });

    // Hide form and move to payment step
    setShowAddressForm(false);
    setCheckoutStep('payment');
  };

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      toast({
        title: 'Select Delivery Address',
        description: 'Please select a delivery address',
        variant: 'destructive',
      });
      return;
    }

    if (!paymentMethod) {
      toast({
        title: 'Select Payment Method',
        description: 'Please select a payment method',
        variant: 'destructive',
      });
      return;
    }

    const selectedAddr = addresses.find(addr => addr.id === selectedAddress);
    const totalQty = getTotalQuantity();

    // Create order object
    const order = {
      id: `ORD-${Date.now()}`,
      product: product.name,
      productId: product.id,
      items: orderItems,
      totalQuantity: totalQty,
      printingMethod,
      customNotes,
      totalAmount: calculateTotal(),
      status: 'pending',
      orderDate: new Date().toISOString(),
      userId: currentUser.id,
      userName: currentUser.fullName || currentUser.phone,
      userEmail: currentUser.email,
      userPhone: currentUser.phone,
      deliveryAddress: selectedAddr,
      paymentMethod: paymentMethod,
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Navigate to order confirmation page
    navigate(`/order-confirmation?orderId=${order.id}`);
  };

  if (!product) {
    return null;
  }

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-surface-sunken">
        <div className="container-custom">
          <Button variant="ghost" asChild className="mb-6">
            <Link to="/products">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Products
            </Link>
          </Button>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-muted relative group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.discount && (
                  <div className="absolute top-4 left-4 bg-accent text-white px-4 py-2 rounded-full font-bold text-sm">
                    {product.discount}
                  </div>
                )}
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors shadow-lg">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors shadow-lg">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-card rounded-xl p-4 border border-border text-center hover:border-accent transition-colors">
                  <Truck className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-xs font-medium text-foreground">Fast Delivery</p>
                </div>
                <div className="bg-card rounded-xl p-4 border border-border text-center hover:border-accent transition-colors">
                  <Shield className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-xs font-medium text-foreground">Quality Assured</p>
                </div>
                <div className="bg-card rounded-xl p-4 border border-border text-center hover:border-accent transition-colors">
                  <Phone className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-xs font-medium text-foreground">24/7 Support</p>
                </div>
              </div>
            </div>

            {/* Product Info & Order Form */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary" className="text-xs uppercase">
                    {product.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <Star className="w-4 h-4 fill-muted text-muted" />
                    <span className="text-xs text-muted-foreground ml-1">(4.0)</span>
                  </div>
                </div>
                <h1 className="text-4xl font-bold text-foreground mb-3">{product.name}</h1>
                <p className="text-lg text-muted-foreground mb-4">{product.description}</p>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-4xl font-bold text-accent">₹{product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-2xl text-muted-foreground line-through">₹{product.originalPrice}</span>
                      <Badge className="bg-accent text-white">{product.discount}</Badge>
                    </>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3">
                {product.features.map((feature: string, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-sm text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Order Form */}
              <Card className="border-2 border-accent/20">
                <CardHeader className="bg-accent/5">
                  <CardTitle className="text-xl">Place Your Order</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Available in {product.colors.length} colors • {product.sizes.length} sizes
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  {/* Color Selection */}
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Select Color</Label>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((color: string) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`px-4 py-2 rounded-lg border-2 transition-all ${
                            selectedColor === color
                              ? 'border-accent bg-accent text-white'
                              : 'border-border hover:border-accent'
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Size Selection */}
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Select Size</Label>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size: string) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-14 h-14 rounded-lg border-2 font-semibold transition-all ${
                            selectedSize === size
                              ? 'border-accent bg-accent text-white'
                              : 'border-border hover:border-accent'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="space-y-2">
                    <Label className="text-base font-semibold">Quantity (pieces)</Label>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        min={1}
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                        className="flex-1"
                      />
                      <Button 
                        variant="outline" 
                        onClick={addToOrderList}
                        className="gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Add
                      </Button>
                    </div>
                  </div>

                  {/* Order Items List */}
                  {orderItems.length > 0 && (
                    <div className="space-y-2">
                      <Label>Order Items ({getTotalQuantity()} pieces total)</Label>
                      <div className="border border-border rounded-lg p-3 space-y-2 max-h-48 overflow-y-auto">
                        {orderItems.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between bg-muted/50 rounded-lg p-3"
                          >
                            <div className="flex-1">
                              <p className="text-sm font-medium text-foreground">
                                {item.color} - {item.size}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {item.quantity} pieces × ₹{product.price} = ₹{(item.quantity * product.price).toLocaleString()}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeOrderItem(index)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Printing Method */}
                  <div className="space-y-2">
                    <Label>Printing Method</Label>
                    <Select value={printingMethod} onValueChange={setPrintingMethod}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select printing method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dtf">DTF Printing</SelectItem>
                        <SelectItem value="screen">Screen Printing</SelectItem>
                        <SelectItem value="sublimation">Sublimation</SelectItem>
                        <SelectItem value="embroidery">Embroidery</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Custom Notes */}
                  <div className="space-y-2">
                    <Label>Custom Notes (Optional)</Label>
                    <Textarea
                      placeholder="Any special requirements or design details..."
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      rows={3}
                    />
                  </div>

                  {/* Total */}
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold text-foreground">Estimated Total</span>
                      <span className="text-2xl font-bold text-accent">₹{calculateTotal().toLocaleString()}</span>
                    </div>
                    <Button
                      variant="accent"
                      className="w-full"
                      size="lg"
                      onClick={handleOrder}
                      disabled={orderItems.length === 0}
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Place Order ({getTotalQuantity()} pieces)
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                    {!currentUser && (
                      <p className="text-xs text-muted-foreground text-center mt-2">
                        You need to login to place an order
                      </p>
                    )}
                    {orderItems.length === 0 && (
                      <p className="text-xs text-muted-foreground text-center mt-2">
                        Add items to your order using the "Add" button
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col">
            <CardHeader className="border-b border-border flex-shrink-0">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">Checkout</CardTitle>
                  <CardDescription>
                    {checkoutStep === 'address' ? 'Add delivery address' : 'Select payment method'}
                  </CardDescription>
                </div>
                {addresses.length > 0 && (
                  <div className="flex gap-2">
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                      checkoutStep === 'address' ? 'bg-accent text-white' : 'bg-muted text-muted-foreground'
                    }`}>
                      <span className="w-5 h-5 rounded-full flex items-center justify-center bg-white/20 text-xs font-bold">
                        1
                      </span>
                      Address
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                      checkoutStep === 'payment' ? 'bg-accent text-white' : 'bg-muted text-muted-foreground'
                    }`}>
                      <span className="w-5 h-5 rounded-full flex items-center justify-center bg-white/20 text-xs font-bold">
                        2
                      </span>
                      Payment
                    </div>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6 overflow-y-auto flex-1">
              {/* Address Step */}
              {checkoutStep === 'address' && (
                <div className="space-y-4">
                  {addresses.length === 0 || showAddressForm ? (
                    // Address Form
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label className="text-lg font-semibold">Add Delivery Address</Label>
                        {addresses.length > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowAddressForm(false)}
                          >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Addresses
                          </Button>
                        )}
                      </div>
                      
                      <div className="grid gap-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            placeholder="Enter your full name"
                            value={newAddress.name}
                            onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                          />
                        </div>

                        <div>
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            placeholder="10-digit mobile number"
                            value={newAddress.phone}
                            onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                            maxLength={10}
                          />
                        </div>

                        <div>
                          <Label htmlFor="addressLine1">Address Line 1 *</Label>
                          <Input
                            id="addressLine1"
                            placeholder="House no., Building name"
                            value={newAddress.addressLine1}
                            onChange={(e) => setNewAddress({ ...newAddress, addressLine1: e.target.value })}
                          />
                        </div>

                        <div>
                          <Label htmlFor="addressLine2">Address Line 2</Label>
                          <Input
                            id="addressLine2"
                            placeholder="Road name, Area, Colony"
                            value={newAddress.addressLine2}
                            onChange={(e) => setNewAddress({ ...newAddress, addressLine2: e.target.value })}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="city">City *</Label>
                            <Input
                              id="city"
                              placeholder="City"
                              value={newAddress.city}
                              onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                            />
                          </div>

                          <div>
                            <Label htmlFor="state">State *</Label>
                            <Input
                              id="state"
                              placeholder="State"
                              value={newAddress.state}
                              onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="pincode">Pincode *</Label>
                          <Input
                            id="pincode"
                            placeholder="6-digit pincode"
                            value={newAddress.pincode}
                            onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                            maxLength={6}
                          />
                        </div>

                        <div>
                          <Label>Address Type *</Label>
                          <div className="flex gap-3 mt-2">
                            <Button
                              type="button"
                              variant={newAddress.type === 'home' ? 'default' : 'outline'}
                              className={newAddress.type === 'home' ? 'bg-accent' : ''}
                              onClick={() => setNewAddress({ ...newAddress, type: 'home' })}
                            >
                              <Home className="w-4 h-4 mr-2" />
                              Home
                            </Button>
                            <Button
                              type="button"
                              variant={newAddress.type === 'office' ? 'default' : 'outline'}
                              className={newAddress.type === 'office' ? 'bg-accent' : ''}
                              onClick={() => setNewAddress({ ...newAddress, type: 'office' })}
                            >
                              <Building className="w-4 h-4 mr-2" />
                              Office
                            </Button>
                            <Button
                              type="button"
                              variant={newAddress.type === 'other' ? 'default' : 'outline'}
                              className={newAddress.type === 'other' ? 'bg-accent' : ''}
                              onClick={() => setNewAddress({ ...newAddress, type: 'other' })}
                            >
                              <MapPin className="w-4 h-4 mr-2" />
                              Other
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Address Selection
                    <div className="space-y-3">
                      <div className="flex items-center justify-between mb-3">
                        <Label className="text-lg font-semibold">Select Delivery Address</Label>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowAddressForm(true)}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add New Address
                        </Button>
                      </div>
                      <div className="space-y-3">
                        {addresses.map((address) => (
                          <Card
                            key={address.id}
                            className={`cursor-pointer transition-all ${
                              selectedAddress === address.id
                                ? 'border-accent bg-accent/5'
                                : 'border-border hover:border-accent/50'
                            }`}
                            onClick={() => setSelectedAddress(address.id)}
                          >
                            <CardContent className="pt-4">
                              <div className="flex items-start gap-3">
                                <input
                                  type="radio"
                                  checked={selectedAddress === address.id}
                                  onChange={() => setSelectedAddress(address.id)}
                                  className="mt-1"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    {address.type === 'home' && <Home className="w-4 h-4 text-accent" />}
                                    {address.type === 'office' && <Building className="w-4 h-4 text-accent" />}
                                    {address.type === 'other' && <MapPin className="w-4 h-4 text-accent" />}
                                    <span className="font-semibold text-foreground capitalize">{address.type}</span>
                                    {address.isDefault && (
                                      <Badge variant="secondary" className="text-xs">Default</Badge>
                                    )}
                                  </div>
                                  <p className="font-medium text-sm text-foreground">{address.name}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {address.addressLine1}, {address.addressLine2 && `${address.addressLine2}, `}
                                    {address.city}, {address.state} - {address.pincode}
                                  </p>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    Phone: {address.phone}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Payment Step */}
              {checkoutStep === 'payment' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCheckoutStep('address')}
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                    <div className="h-px bg-border flex-1"></div>
                  </div>
                  {/* Payment Method Selection */}
                  <div className="space-y-3">
                <Label className="text-lg font-semibold">Payment Method</Label>
                <div className="space-y-3">
                  <Card
                    className={`cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/50'
                    }`}
                    onClick={() => setPaymentMethod('cod')}
                  >
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">Cash on Delivery</p>
                          <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
                        </div>
                        <Truck className="w-6 h-6 text-accent" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card
                    className={`cursor-pointer transition-all ${
                      paymentMethod === 'online'
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/50'
                    }`}
                    onClick={() => setPaymentMethod('online')}
                  >
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          checked={paymentMethod === 'online'}
                          onChange={() => setPaymentMethod('online')}
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">Online Payment</p>
                          <p className="text-sm text-muted-foreground">UPI, Cards, Net Banking</p>
                        </div>
                        <CreditCard className="w-6 h-6 text-accent" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card
                    className={`cursor-pointer transition-all ${
                      paymentMethod === 'bank-transfer'
                        ? 'border-accent bg-accent/5'
                        : 'border-border hover:border-accent/50'
                    }`}
                    onClick={() => setPaymentMethod('bank-transfer')}
                  >
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          checked={paymentMethod === 'bank-transfer'}
                          onChange={() => setPaymentMethod('bank-transfer')}
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">Bank Transfer / NEFT</p>
                          <p className="text-sm text-muted-foreground">Direct bank transfer</p>
                        </div>
                        <CreditCard className="w-6 h-6 text-accent" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
                </div>
              )}

              {/* Order Summary */}
              <div className="pt-4 border-t border-border">
                <h4 className="font-semibold text-foreground mb-3">Order Summary</h4>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Product</span>
                    <span className="font-medium">{product.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Quantity</span>
                    <span className="font-medium">{getTotalQuantity()} pieces</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Printing Method</span>
                    <span className="font-medium capitalize">{printingMethod.replace('-', ' ')}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-border">
                  <span className="text-lg font-semibold text-foreground">Total Amount</span>
                  <span className="text-2xl font-bold text-accent">₹{calculateTotal().toLocaleString()}</span>
                </div>
              </div>
            </CardContent>

            {/* Fixed Action Buttons at Bottom */}
            <div className="border-t border-border bg-card p-6 flex-shrink-0">
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowCheckout(false)}
                >
                  Cancel
                </Button>
                {checkoutStep === 'address' ? (
                  showAddressForm ? (
                    <Button
                      variant="accent"
                      className="flex-1"
                      onClick={saveNewAddress}
                    >
                      Save & Continue to Payment
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      variant="accent"
                      className="flex-1"
                      onClick={() => {
                        if (!selectedAddress) {
                          toast({
                            title: 'Select Address',
                            description: 'Please select a delivery address',
                            variant: 'destructive',
                          });
                          return;
                        }
                        setCheckoutStep('payment');
                      }}
                    >
                      Continue to Payment
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )
                ) : (
                  <Button
                    variant="accent"
                    className="flex-1"
                    onClick={handlePlaceOrder}
                    disabled={!paymentMethod}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Confirm Order
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </div>
      )}
    </Layout>
  );
};

export default ProductDetails;
