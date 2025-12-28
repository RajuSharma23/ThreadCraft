import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useNavigate } from 'react-router-dom';
import { 
  User, Mail, Phone, Calendar, Edit2, Save, X, UserCircle, LogOut,
  ShoppingBag, MapPin, Heart, CreditCard, Bell, HelpCircle, Star,
  Gift, Settings, Package, Trash2, Plus, Home, ChevronRight, Camera,
  Lock, CheckCircle, XCircle, Download, RotateCcw, Truck, AlertCircle,
  ShoppingCart, TrendingDown, Wallet, FileText, Building, MessageSquare,
  FileQuestion, Shield, Database, Monitor, Key, Eye, EyeOff
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface UserData {
  id: string;
  phone: string;
  fullName?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  gender?: string;
  dateOfBirth?: string;
  createdAt: string;
}

type MenuSection = 
  | 'profile' 
  | 'orders' 
  | 'addresses' 
  | 'wishlist' 
  | 'cart'
  | 'payments' 
  | 'notifications' 
  | 'gst'
  | 'help' 
  | 'reviews' 
  | 'offers' 
  | 'settings'
  | 'privacy';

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

const Profile = () => {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [activeSection, setActiveSection] = useState<MenuSection>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [cancelOrderId, setCancelOrderId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [newAddress, setNewAddress] = useState<Partial<Address>>({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    type: 'home',
    isDefault: false,
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      const userData = JSON.parse(user);
      setCurrentUser(userData);
      setEditedUser(userData);
      
      // Load user addresses
      const savedAddresses = localStorage.getItem(`addresses_${userData.id}`);
      if (savedAddresses) {
        setAddresses(JSON.parse(savedAddresses));
      }
    } else {
      toast({
        title: 'Not Logged In',
        description: 'Please login to view your profile',
        variant: 'destructive',
      });
      navigate('/login');
    }
  }, [navigate, toast]);

  const handleSaveChanges = () => {
    if (!editedUser) return;

    // Validate required fields
    if (!editedUser.firstName || !editedUser.lastName || !editedUser.email) {
      toast({
        title: 'Required Fields Missing',
        description: 'First Name, Last Name and Email are required',
        variant: 'destructive',
      });
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editedUser.email)) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Update user in localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: UserData) => u.id === editedUser.id);
      
      if (userIndex !== -1) {
        users[userIndex] = editedUser;
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(editedUser));
        setCurrentUser(editedUser);
        
        toast({
          title: 'Profile Updated',
          description: 'Your profile has been updated successfully',
        });
        
        setIsEditing(false);
      }
      
      setLoading(false);
    }, 500);
  };

  const handleCancelEdit = () => {
    setEditedUser(currentUser);
    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    toast({
      title: 'Logged Out',
      description: 'You have been logged out successfully',
    });
    navigate('/login');
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not provided';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getAccountAge = (createdAt: string) => {
    const created = new Date(createdAt);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - created.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 30) return `${diffDays} days ago`;
    if (diffDays < 365) {
      const months = Math.floor(diffDays / 30);
      return `${months} ${months === 1 ? 'month' : 'months'} ago`;
    }
    const years = Math.floor(diffDays / 365);
    return `${years} ${years === 1 ? 'year' : 'years'} ago`;
  };

  const handleAddAddress = () => {
    if (!currentUser) return;

    if (!newAddress.name || !newAddress.phone || !newAddress.addressLine1 || !newAddress.city || !newAddress.state || !newAddress.pincode) {
      toast({
        title: 'Required Fields Missing',
        description: 'Please fill all required fields',
        variant: 'destructive',
      });
      return;
    }

    const address: Address = {
      id: `ADDR-${Date.now()}`,
      name: newAddress.name!,
      phone: newAddress.phone!,
      addressLine1: newAddress.addressLine1!,
      addressLine2: newAddress.addressLine2 || '',
      city: newAddress.city!,
      state: newAddress.state!,
      pincode: newAddress.pincode!,
      type: newAddress.type || 'home',
      isDefault: addresses.length === 0 ? true : (newAddress.isDefault || false),
    };

    const updatedAddresses = [...addresses, address];
    setAddresses(updatedAddresses);
    localStorage.setItem(`addresses_${currentUser.id}`, JSON.stringify(updatedAddresses));

    toast({
      title: 'Address Added',
      description: 'Your address has been saved successfully',
    });

    setShowAddressForm(false);
    setNewAddress({
      name: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      type: 'home',
      isDefault: false,
    });
  };

  const handleUpdateAddress = () => {
    if (!currentUser || !editingAddress) return;

    if (!newAddress.name || !newAddress.phone || !newAddress.addressLine1 || !newAddress.city || !newAddress.state || !newAddress.pincode) {
      toast({
        title: 'Required Fields Missing',
        description: 'Please fill all required fields',
        variant: 'destructive',
      });
      return;
    }

    const updatedAddress: Address = {
      id: editingAddress.id,
      name: newAddress.name!,
      phone: newAddress.phone!,
      addressLine1: newAddress.addressLine1!,
      addressLine2: newAddress.addressLine2 || '',
      city: newAddress.city!,
      state: newAddress.state!,
      pincode: newAddress.pincode!,
      type: newAddress.type || 'home',
      isDefault: newAddress.isDefault || false,
    };

    const updatedAddresses = addresses.map(addr => 
      addr.id === editingAddress.id ? updatedAddress : addr
    );
    
    setAddresses(updatedAddresses);
    localStorage.setItem(`addresses_${currentUser.id}`, JSON.stringify(updatedAddresses));

    toast({
      title: 'Address Updated',
      description: 'Your address has been updated successfully',
    });

    setShowAddressForm(false);
    setEditingAddress(null);
    setNewAddress({
      name: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      type: 'home',
      isDefault: false,
    });
  };

  const handleDeleteAddress = (addressId: string) => {
    if (!currentUser) return;

    const updatedAddresses = addresses.filter(addr => addr.id !== addressId);
    setAddresses(updatedAddresses);
    localStorage.setItem(`addresses_${currentUser.id}`, JSON.stringify(updatedAddresses));

    toast({
      title: 'Address Deleted',
      description: 'Address has been removed from your account',
    });
  };

  const handleSetDefaultAddress = (addressId: string) => {
    if (!currentUser) return;

    const updatedAddresses = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === addressId,
    }));
    
    setAddresses(updatedAddresses);
    localStorage.setItem(`addresses_${currentUser.id}`, JSON.stringify(updatedAddresses));

    toast({
      title: 'Default Address Updated',
      description: 'This address is now your default delivery address',
    });
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setNewAddress({
      name: address.name,
      phone: address.phone,
      addressLine1: address.addressLine1,
      addressLine2: address.addressLine2,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      type: address.type,
      isDefault: address.isDefault,
    });
    setShowAddressForm(true);
  };

  const handleCancelOrder = (orderId: string) => {
    setCancelOrderId(orderId);
    setShowCancelDialog(true);
  };

  const confirmCancelOrder = () => {
    if (!cancelReason.trim()) {
      toast({
        title: 'Reason Required',
        description: 'Please provide a reason for cancellation',
        variant: 'destructive',
      });
      return;
    }

    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const updatedOrders = orders.map((order: any) => 
      order.id === cancelOrderId ? { ...order, status: 'cancelled', cancelReason: cancelReason } : order
    );
    localStorage.setItem('orders', JSON.stringify(updatedOrders));

    toast({
      title: 'Order Cancelled',
      description: 'Your order has been cancelled successfully',
    });

    setShowCancelDialog(false);
    setCancelOrderId(null);
    setCancelReason('');
    
    // Force component re-render by updating currentUser timestamp
    if (currentUser) {
      setCurrentUser({ ...currentUser });
    }
  };

  const handleDownloadInvoice = (order: any) => {
    // Create HTML content for PDF
    const invoiceHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Invoice ${order.id}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 40px;
            color: #333;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #2ec4b6;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .header h1 {
            color: #2ec4b6;
            margin: 0;
            font-size: 32px;
          }
          .section {
            margin-bottom: 25px;
          }
          .section-title {
            background: #2ec4b6;
            color: white;
            padding: 8px 15px;
            font-weight: bold;
            margin-bottom: 10px;
          }
          .info-row {
            padding: 5px 0;
            display: flex;
            justify-content: space-between;
          }
          .info-label {
            font-weight: bold;
            width: 150px;
          }
          .items-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
          }
          .items-table th {
            background: #f0f0f0;
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
          }
          .items-table td {
            padding: 8px;
            border: 1px solid #ddd;
          }
          .total {
            text-align: right;
            font-size: 24px;
            font-weight: bold;
            color: #2ec4b6;
            margin-top: 20px;
          }
          .footer {
            text-align: center;
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px solid #2ec4b6;
            color: #666;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>THREADCRAFT</h1>
          <p style="margin: 5px 0;">Custom T-Shirt Manufacturing</p>
        </div>

        <div style="text-align: right; margin-bottom: 20px;">
          <strong>Invoice #${order.id}</strong><br>
          <span>Date: ${new Date(order.orderDate).toLocaleDateString('en-IN')}</span>
        </div>

        <div class="section">
          <div class="section-title">CUSTOMER DETAILS</div>
          <div class="info-row">
            <span class="info-label">Name:</span>
            <span>${order.userName}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Email:</span>
            <span>${order.userEmail}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Phone:</span>
            <span>${order.userPhone}</span>
          </div>
        </div>

        ${order.deliveryAddress ? `
        <div class="section">
          <div class="section-title">DELIVERY ADDRESS</div>
          <div style="padding: 10px;">
            <strong>${order.deliveryAddress.name}</strong><br>
            ${order.deliveryAddress.addressLine1}<br>
            ${order.deliveryAddress.addressLine2 ? order.deliveryAddress.addressLine2 + '<br>' : ''}
            ${order.deliveryAddress.city}, ${order.deliveryAddress.state} - ${order.deliveryAddress.pincode}<br>
            Phone: ${order.deliveryAddress.phone}
          </div>
        </div>
        ` : ''}

        <div class="section">
          <div class="section-title">ORDER DETAILS</div>
          <div class="info-row">
            <span class="info-label">Product:</span>
            <span>${order.product}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Printing Method:</span>
            <span>${order.printingMethod}</span>
          </div>
          ${order.customNotes ? `
          <div class="info-row">
            <span class="info-label">Notes:</span>
            <span>${order.customNotes}</span>
          </div>
          ` : ''}
          
          ${order.items ? `
          <table class="items-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Color</th>
                <th>Size</th>
                <th>Quantity</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              ${order.items.map((item: any, idx: number) => `
                <tr>
                  <td>${idx + 1}</td>
                  <td>${item.color}</td>
                  <td>${item.size}</td>
                  <td>${item.quantity} pieces</td>
                  <td>₹${(item.quantity * (order.product.includes('Polo') ? 250 : order.product.includes('Oversized') ? 220 : 180)).toLocaleString()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          ` : `
          <div style="padding: 10px; background: #f9f9f9; margin-top: 10px;">
            Color: ${order.color} | Size: ${order.size} | Quantity: ${order.quantity} pieces
          </div>
          `}
        </div>

        <div class="section">
          <div class="section-title">PAYMENT DETAILS</div>
          <div class="info-row">
            <span class="info-label">Payment Method:</span>
            <span>${order.paymentMethod ? order.paymentMethod.toUpperCase().replace('-', ' ') : 'Not Specified'}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Status:</span>
            <span style="color: ${order.status === 'delivered' ? '#10b981' : order.status === 'cancelled' ? '#ef4444' : '#f59e0b'}; font-weight: bold;">
              ${order.status.toUpperCase()}
            </span>
          </div>
        </div>

        <div class="total">
          Total Amount: ₹${order.totalAmount.toLocaleString()}
        </div>

        <div class="footer">
          <p>Thank you for your order!</p>
          <p style="font-size: 12px;">For any queries, contact us at support@threadcraft.com</p>
        </div>
      </body>
      </html>
    `;

    // Create a hidden iframe and print to PDF
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.top = '-9999px';
    document.body.appendChild(iframe);

    const iframeDoc = iframe.contentWindow?.document;
    if (iframeDoc) {
      iframeDoc.open();
      iframeDoc.write(invoiceHTML);
      iframeDoc.close();

      // Wait for content to load, then print
      iframe.onload = () => {
        setTimeout(() => {
          iframe.contentWindow?.print();
          setTimeout(() => {
            document.body.removeChild(iframe);
          }, 100);
        }, 250);
      };
    }

    toast({
      title: 'Invoice Ready',
      description: 'Print dialog opened. Save as PDF from print options.',
    });
  };

  const getProductImage = (productName: string) => {
    if (!productName) {
      return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2NjY2NjYyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+UHJvZHVjdDwvdGV4dD48L3N2Zz4=';
    }
    
    const name = productName.toLowerCase();
    
    if (name.includes('polo')) {
      return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzM0OThkYiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+UG9sbyBTaGlydDwvdGV4dD48L3N2Zz4=';
    } else if (name.includes('oversized') || name.includes('over sized')) {
      return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzllOWU5ZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+T3ZlcnNpemVkPC90ZXh0Pjwvc3ZnPg==';
    } else if (name.includes('round') || name.includes('neck') || name.includes('t-shirt') || name.includes('tshirt')) {
      return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzJlYzRiNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Um91bmQgTmVjazwvdGV4dD48L3N2Zz4=';
    } else {
      // Dynamic fallback with product name
      const displayName = productName.length > 20 ? productName.substring(0, 17) + '...' : productName;
      const encodedName = encodeURIComponent(displayName);
      return `data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='200' height='200' fill='%23f59e0b'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='14' fill='white' text-anchor='middle' dy='.3em'%3E${encodedName}%3C/text%3E%3C/svg%3E`;
    }
  };

  if (!currentUser || !editedUser) {
    return null;
  }

  const menuItems = [
    { id: 'profile' as MenuSection, label: 'My Profile', icon: User },
    { id: 'orders' as MenuSection, label: 'My Orders', icon: ShoppingBag },
    { id: 'addresses' as MenuSection, label: 'Addresses', icon: MapPin },
    { id: 'wishlist' as MenuSection, label: 'Wishlist', icon: Heart },
    { id: 'cart' as MenuSection, label: 'Saved for Later', icon: ShoppingCart },
    { id: 'payments' as MenuSection, label: 'Payments & Refunds', icon: CreditCard },
    { id: 'notifications' as MenuSection, label: 'Notifications', icon: Bell },
    { id: 'gst' as MenuSection, label: 'GST & Invoices', icon: FileText },
    { id: 'help' as MenuSection, label: 'Help & Support', icon: HelpCircle },
    { id: 'reviews' as MenuSection, label: 'Reviews', icon: Star },
    { id: 'offers' as MenuSection, label: 'Offers & Rewards', icon: Gift },
    { id: 'settings' as MenuSection, label: 'Account Settings', icon: Settings },
    { id: 'privacy' as MenuSection, label: 'Privacy & Security', icon: Shield },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'profile':
        return renderProfileSection();
      case 'orders':
        return renderOrdersSection();
      case 'addresses':
        return renderAddressesSection();
      case 'wishlist':
        return renderWishlistSection();
      case 'cart':
        return renderCartSection();
      case 'payments':
        return renderPaymentsSection();
      case 'notifications':
        return renderNotificationsSection();
      case 'gst':
        return renderGSTSection();
      case 'help':
        return renderHelpSection();
      case 'reviews':
        return renderReviewsSection();
      case 'offers':
        return renderOffersSection();
      case 'settings':
        return renderSettingsSection();
      case 'privacy':
        return renderPrivacySection();
      default:
        return null;
    }
  };

  const renderProfileSection = () => (
    <div className="space-y-6">
      {/* Profile Photo Section */}
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="text-xl">Profile Photo</CardTitle>
          <CardDescription>Upload your profile picture</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center">
                <UserCircle className="w-20 h-20 text-accent" />
              </div>
              <button className="absolute bottom-0 right-0 bg-accent text-white rounded-full p-2 hover:bg-accent/90 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-2">
                JPG, PNG or GIF. Max size 2MB
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Upload Photo
                </Button>
                <Button variant="ghost" size="sm" className="text-destructive">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Basic Info */}
      <Card className="border-border bg-card shadow-xl">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="text-2xl">Personal Information</CardTitle>
            <CardDescription>
              {isEditing ? 'Edit your profile details' : 'View your account details'}
            </CardDescription>
          </div>
          {!isEditing && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(true)}
            >
              <Edit2 className="w-4 h-4 mr-2" />
              Edit
            </Button>
          )}
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">
                  First Name {isEditing && <span className="text-destructive">*</span>}
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="firstName"
                    type="text"
                    value={editedUser.firstName || ''}
                    onChange={(e) => setEditedUser({ ...editedUser, firstName: e.target.value })}
                    className="pl-10"
                    disabled={!isEditing}
                    placeholder="Enter first name"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="lastName">
                  Last Name {isEditing && <span className="text-destructive">*</span>}
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="lastName"
                    type="text"
                    value={editedUser.lastName || ''}
                    onChange={(e) => setEditedUser({ ...editedUser, lastName: e.target.value })}
                    className="pl-10"
                    disabled={!isEditing}
                    placeholder="Enter last name"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Mobile Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  value={editedUser.phone}
                  className="pl-10 bg-muted"
                  disabled
                />
                <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-500" />
              </div>
              <p className="text-xs text-emerald-600 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                Verified
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                Email ID {isEditing && <span className="text-destructive">*</span>}
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={editedUser.email || ''}
                  onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                  className="pl-10"
                  disabled={!isEditing}
                  placeholder="your.email@example.com"
                />
                {editedUser.email ? (
                  <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-500" />
                ) : (
                  <XCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-destructive" />
                )}
              </div>
              {editedUser.email ? (
                <p className="text-xs text-emerald-600 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Verified
                </p>
              ) : (
                <Button variant="link" className="text-xs p-0 h-auto text-accent">
                  Verify Email
                </Button>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              {isEditing ? (
                <Select
                  value={editedUser.gender || ''}
                  onValueChange={(value) => setEditedUser({ ...editedUser, gender: value })}
                >
                  <SelectTrigger id="gender">
                    <SelectValue placeholder="Select your gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  value={editedUser.gender ? editedUser.gender.charAt(0).toUpperCase() + editedUser.gender.slice(1).replace(/-/g, ' ') : 'Not provided'}
                  className="bg-muted"
                  disabled
                />
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="dob">
                Date of Birth <span className="text-muted-foreground text-xs">(Optional)</span>
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                {isEditing ? (
                  <Input
                    id="dob"
                    type="date"
                    value={editedUser.dateOfBirth || ''}
                    onChange={(e) => setEditedUser({ ...editedUser, dateOfBirth: e.target.value })}
                    className="pl-10"
                    max={new Date().toISOString().split('T')[0]}
                  />
                ) : (
                  <Input
                    value={formatDate(editedUser.dateOfBirth || '')}
                    className="pl-10 bg-muted"
                    disabled
                  />
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex gap-3 pt-4 border-t border-border">
                <Button
                  type="button"
                  variant="accent"
                  className="flex-1"
                  onClick={handleSaveChanges}
                  disabled={loading}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancelEdit}
                  disabled={loading}
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            )}
          </form>

          {!isEditing && (
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Account created on {formatDate(currentUser.createdAt)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Change Password */}
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="text-xl">Change Password</CardTitle>
          <CardDescription>Update your password to keep your account secure</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="currentPassword"
                  type={showPassword ? 'text' : 'password'}
                  className="pl-10 pr-10"
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="newPassword"
                  type={showPassword ? 'text' : 'password'}
                  className="pl-10"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Must be at least 8 characters with letters and numbers
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  className="pl-10"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            <Button type="button" variant="accent" className="w-full">
              Update Password
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );

  const renderOrdersSection = () => {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]').filter(
      (order: any) => order.userId === currentUser.id
    );

    const getStatusColor = (status: string) => {
      switch (status.toLowerCase()) {
        case 'delivered':
          return 'bg-emerald-100 text-emerald-700';
        case 'processing':
          return 'bg-blue-100 text-blue-700';
        case 'cancelled':
          return 'bg-red-100 text-red-700';
        case 'pending':
          return 'bg-yellow-100 text-yellow-700';
        default:
          return 'bg-gray-100 text-gray-700';
      }
    };

    return (
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">My Orders</CardTitle>
          <CardDescription>View and manage your order history</CardDescription>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No Orders Yet</h3>
              <p className="text-muted-foreground mb-4">You haven't placed any orders yet</p>
              <Button variant="accent" onClick={() => navigate('/products')}>
                Browse Products
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order: any) => {
                const isExpanded = expandedOrderId === order.id;
                
                return (
                  <Card 
                    key={order.id} 
                    className="border border-border hover:border-accent transition-colors cursor-pointer"
                    onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                  >
                    <CardContent className="pt-6">
                      {/* Order Header with Product Image - Always Visible */}
                      <div className="flex flex-wrap justify-between items-start gap-4">
                        <div className="flex gap-4 flex-1 min-w-[200px]">
                          <img 
                            src={getProductImage(order.product)} 
                            alt={order.product}
                            className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <h4 className="font-semibold text-foreground text-lg">{order.product}</h4>
                              <Badge className={getStatusColor(order.status)}>
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">Order ID: {order.id}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Placed on {new Date(order.orderDate).toLocaleDateString('en-IN', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              })}
                            </p>
                            <p className="text-xs text-accent font-medium mt-2">
                              {isExpanded ? 'Click to collapse' : 'Click to view details'}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-accent">₹{order.totalAmount.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {order.totalQuantity || order.quantity} pieces
                          </p>
                        </div>
                      </div>

                      {/* Expanded Details - Conditionally Visible */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-border">
                          {/* Order Items */}
                          <div className="mb-4">
                      <h5 className="text-sm font-semibold text-foreground mb-2">Order Details:</h5>
                      {order.items ? (
                        <div className="space-y-2">
                          {order.items.map((item: any, idx: number) => (
                            <div key={idx} className="bg-muted/50 rounded-lg p-3 flex justify-between items-center">
                              <div>
                                <p className="text-sm font-medium text-foreground">
                                  {item.color} - {item.size}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {item.quantity} pieces × ₹{order.product.includes('Polo') ? '250' : order.product.includes('Oversized') ? '220' : '180'}
                                </p>
                              </div>
                              <p className="font-semibold text-foreground">
                                ₹{(item.quantity * (order.product.includes('Polo') ? 250 : order.product.includes('Oversized') ? 220 : 180)).toLocaleString()}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="bg-muted/50 rounded-lg p-3">
                          <p className="text-sm text-muted-foreground">Color: {order.color}</p>
                          <p className="text-sm text-muted-foreground">Size: {order.size}</p>
                          <p className="text-sm text-muted-foreground">Quantity: {order.quantity} pieces</p>
                          <p className="text-sm text-muted-foreground">Printing: {order.printingMethod}</p>
                        </div>
                      )}
                    </div>

                    {/* Payment Method */}
                    {order.paymentMethod && (
                      <div className="mb-4 p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-accent" />
                          <h5 className="text-sm font-semibold text-foreground">Payment Method:</h5>
                          <span className="text-sm text-muted-foreground">
                            {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 
                             order.paymentMethod === 'online' ? 'Online Payment' : 
                             order.paymentMethod === 'bank-transfer' ? 'Bank Transfer' : 
                             order.paymentMethod.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Delivery Address */}
                    {order.deliveryAddress && (
                      <div className="mb-4 p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-accent mt-0.5" />
                          <div className="flex-1">
                            <h5 className="text-sm font-semibold text-foreground mb-1">Delivery Address:</h5>
                            <p className="text-sm text-foreground font-medium">{order.deliveryAddress.name}</p>
                            <p className="text-xs text-muted-foreground">{order.deliveryAddress.phone}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {order.deliveryAddress.addressLine1}
                              {order.deliveryAddress.addressLine2 && `, ${order.deliveryAddress.addressLine2}`}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Order Tracking */}
                    {order.status !== 'cancelled' && (
                      <div className="mb-4 p-4 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-3">
                          <Truck className="w-5 h-5 text-accent" />
                          <h5 className="text-sm font-semibold text-foreground">Track Order</h5>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-foreground">Order Placed</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(order.orderDate).toLocaleString('en-IN')}
                              </p>
                            </div>
                          </div>
                          {order.status === 'processing' && (
                            <div className="flex items-center gap-3 ml-1.5">
                              <div className="w-0.5 h-6 bg-muted"></div>
                            </div>
                          )}
                          {order.status === 'processing' && (
                            <div className="flex items-center gap-3">
                              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-foreground">Processing</p>
                                <p className="text-xs text-muted-foreground">Your order is being prepared</p>
                              </div>
                            </div>
                          )}
                          {order.status === 'delivered' && (
                            <>
                              <div className="flex items-center gap-3 ml-1.5">
                                <div className="w-0.5 h-6 bg-muted"></div>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-foreground">Delivered</p>
                                  <p className="text-xs text-muted-foreground">Order completed successfully</p>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 min-w-[140px]"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadInvoice(order);
                        }}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download Invoice
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 min-w-[140px]"
                        onClick={(e) => {
                          e.stopPropagation();
                          toast({
                            title: 'Feature Required',
                            description: 'Re-order functionality will be available soon',
                          });
                        }}
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Re-order
                      </Button>
                      {order.status === 'pending' && (
                        <Button 
                          variant="destructive" 
                          size="sm" 
                          className="flex-1 min-w-[140px]"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCancelOrder(order.id);
                          }}
                        >
                          <X className="w-4 h-4 mr-2" />
                          Cancel Order
                        </Button>
                      )}
                      {order.status === 'delivered' && (
                        <>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 min-w-[140px]"
                            onClick={(e) => {
                              e.stopPropagation();
                              toast({
                                title: 'Feature Required',
                                description: 'Return functionality will be available soon',
                              });
                            }}
                          >
                            <AlertCircle className="w-4 h-4 mr-2" />
                            Return
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 min-w-[140px]"
                            onClick={(e) => {
                              e.stopPropagation();
                              toast({
                                title: 'Feature Required',
                                description: 'Rate product functionality will be available soon',
                              });
                            }}
                          >
                            <Star className="w-4 h-4 mr-2" />
                            Rate Product
                          </Button>
                        </>
                      )}
                    </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  const renderAddressesSection = () => (
    <div className="space-y-6">
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl">Saved Addresses</CardTitle>
              <CardDescription>Manage your delivery addresses for faster checkout</CardDescription>
            </div>
            <Button 
              variant="accent" 
              size="sm"
              onClick={() => {
                setShowAddressForm(true);
                setEditingAddress(null);
                setNewAddress({
                  name: `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim() || currentUser.fullName || '',
                  phone: currentUser.phone || '',
                  addressLine1: '',
                  addressLine2: '',
                  city: '',
                  state: '',
                  pincode: '',
                  type: 'home',
                  isDefault: addresses.length === 0,
                });
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Address
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {addresses.length === 0 && !showAddressForm ? (
            <div className="text-center py-12">
              <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No Addresses Saved</h3>
              <p className="text-muted-foreground mb-3">Add your delivery addresses for faster checkout</p>
              <div className="max-w-md mx-auto space-y-2 text-left bg-muted/30 rounded-lg p-4 mt-4">
                <p className="text-sm font-medium text-foreground">You can add:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li className="flex items-center gap-2"><Home className="w-4 h-4" /> Home Address</li>
                  <li className="flex items-center gap-2"><Building className="w-4 h-4" /> Office Address</li>
                  <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Other Locations</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Address List */}
              {addresses.map((address) => (
                <Card key={address.id} className={`border ${address.isDefault ? 'border-accent' : 'border-border'}`}>
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        {address.type === 'home' && <Home className="w-5 h-5 text-accent" />}
                        {address.type === 'office' && <Building className="w-5 h-5 text-accent" />}
                        {address.type === 'other' && <MapPin className="w-5 h-5 text-accent" />}
                        <h4 className="font-semibold text-foreground capitalize">{address.type}</h4>
                        {address.isDefault && (
                          <Badge variant="secondary" className="bg-accent/10 text-accent">
                            Default
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditAddress(address)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteAddress(address.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p className="font-semibold text-foreground">{address.name}</p>
                      <p>{address.addressLine1}</p>
                      {address.addressLine2 && <p>{address.addressLine2}</p>}
                      <p>{address.city}, {address.state} - {address.pincode}</p>
                      <p className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {address.phone}
                      </p>
                    </div>
                    {!address.isDefault && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-4 w-full"
                        onClick={() => handleSetDefaultAddress(address.id)}
                      >
                        Set as Default
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Address Form */}
      {showAddressForm && (
        <Card className="border-border bg-card shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl">
              {editingAddress ? 'Edit Address' : 'Add New Address'}
            </CardTitle>
            <CardDescription>
              {editingAddress ? 'Update your address details' : 'Enter your delivery address details'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name <span className="text-destructive">*</span></Label>
                  <Input
                    id="name"
                    placeholder="Enter full name"
                    value={newAddress.name}
                    onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number <span className="text-destructive">*</span></Label>
                  <Input
                    id="phone"
                    placeholder="Enter phone number"
                    value={newAddress.phone}
                    onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="addressLine1">Address Line 1 <span className="text-destructive">*</span></Label>
                <Input
                  id="addressLine1"
                  placeholder="House No., Building Name"
                  value={newAddress.addressLine1}
                  onChange={(e) => setNewAddress({ ...newAddress, addressLine1: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="addressLine2">Address Line 2</Label>
                <Input
                  id="addressLine2"
                  placeholder="Road name, Area, Colony"
                  value={newAddress.addressLine2}
                  onChange={(e) => setNewAddress({ ...newAddress, addressLine2: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City <span className="text-destructive">*</span></Label>
                  <Input
                    id="city"
                    placeholder="Enter city"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincode">PIN Code <span className="text-destructive">*</span></Label>
                  <Input
                    id="pincode"
                    placeholder="Enter PIN code"
                    value={newAddress.pincode}
                    onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State <span className="text-destructive">*</span></Label>
                <Select
                  value={newAddress.state}
                  onValueChange={(value) => setNewAddress({ ...newAddress, state: value })}
                >
                  <SelectTrigger id="state">
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Andhra Pradesh">Andhra Pradesh</SelectItem>
                    <SelectItem value="Delhi">Delhi</SelectItem>
                    <SelectItem value="Gujarat">Gujarat</SelectItem>
                    <SelectItem value="Karnataka">Karnataka</SelectItem>
                    <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                    <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                    <SelectItem value="Telangana">Telangana</SelectItem>
                    <SelectItem value="Uttar Pradesh">Uttar Pradesh</SelectItem>
                    <SelectItem value="West Bengal">West Bengal</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Address Type <span className="text-destructive">*</span></Label>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant={newAddress.type === 'home' ? 'accent' : 'outline'}
                    className="flex-1"
                    onClick={() => setNewAddress({ ...newAddress, type: 'home' })}
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Home
                  </Button>
                  <Button
                    type="button"
                    variant={newAddress.type === 'office' ? 'accent' : 'outline'}
                    className="flex-1"
                    onClick={() => setNewAddress({ ...newAddress, type: 'office' })}
                  >
                    <Building className="w-4 h-4 mr-2" />
                    Office
                  </Button>
                  <Button
                    type="button"
                    variant={newAddress.type === 'other' ? 'accent' : 'outline'}
                    className="flex-1"
                    onClick={() => setNewAddress({ ...newAddress, type: 'other' })}
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Other
                  </Button>
                </div>
              </div>

              {addresses.length > 0 && (
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isDefault"
                    checked={newAddress.isDefault}
                    onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })}
                    className="h-4 w-4"
                  />
                  <Label htmlFor="isDefault" className="cursor-pointer">
                    Set as default address
                  </Label>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="accent"
                  className="flex-1"
                  onClick={editingAddress ? handleUpdateAddress : handleAddAddress}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingAddress ? 'Update Address' : 'Save Address'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowAddressForm(false);
                    setEditingAddress(null);
                    setNewAddress({
                      name: '',
                      phone: '',
                      addressLine1: '',
                      addressLine2: '',
                      city: '',
                      state: '',
                      pincode: '',
                      type: 'home',
                      isDefault: false,
                    });
                  }}
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderWishlistSection = () => (
    <Card className="border-border bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">My Wishlist</CardTitle>
        <CardDescription>Save your favorite products and get notified when back in stock</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Your Wishlist is Empty</h3>
          <p className="text-muted-foreground mb-4">Start adding products you love and get instant alerts</p>
          <div className="max-w-md mx-auto mb-4">
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-accent" />
                <span>Out of Stock Alerts</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-accent" />
                <span>Price Drop Alerts</span>
              </div>
            </div>
          </div>
          <Button variant="accent" onClick={() => navigate('/products')}>
            Explore Products
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderCartSection = () => (
    <Card className="border-border bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Saved for Later</CardTitle>
        <CardDescription>Items you've saved to purchase later</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12">
          <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No Items Saved</h3>
          <p className="text-muted-foreground mb-4">Save items for later and get notified of price drops</p>
          <div className="max-w-md mx-auto mb-4 bg-muted/30 rounded-lg p-4">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <TrendingDown className="w-5 h-5 text-accent" />
              <div className="text-left">
                <p className="font-medium text-foreground">Price Drop Notification</p>
                <p className="text-xs">Get instant alerts when prices decrease</p>
              </div>
            </div>
          </div>
          <Button variant="accent" onClick={() => navigate('/products')}>
            Browse Products
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderPaymentsSection = () => (
    <div className="space-y-6">
      {/* Saved Payment Methods */}
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl">Saved Payment Methods</CardTitle>
              <CardDescription>Manage your saved cards and UPI IDs</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add New
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No saved payment methods</p>
            <p className="text-xs text-muted-foreground mt-1">Add cards or UPI for faster checkout</p>
          </div>
        </CardContent>
      </Card>

      {/* Refund Status */}
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="text-xl">Refunds & Returns</CardTitle>
          <CardDescription>Track your refund status and bank details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Wallet className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No refunds pending</p>
            <p className="text-xs text-muted-foreground mt-1">Your refund history will appear here</p>
          </div>
        </CardContent>
      </Card>

      {/* Bank Details for Refunds */}
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="text-xl">Bank Details</CardTitle>
          <CardDescription>Add your bank account for refund processing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Account Holder Name</Label>
            <Input placeholder="Enter account holder name" />
          </div>
          <div className="space-y-2">
            <Label>Account Number</Label>
            <Input placeholder="Enter account number" type="number" />
          </div>
          <div className="space-y-2">
            <Label>IFSC Code</Label>
            <Input placeholder="Enter IFSC code" />
          </div>
          <div className="space-y-2">
            <Label>UPI ID (Optional)</Label>
            <Input placeholder="yourname@upi" />
          </div>
          <Button variant="accent" className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save Bank Details
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderNotificationsSection = () => (
    <Card className="border-border bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Notifications</CardTitle>
        <CardDescription>Manage your notification preferences</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between py-3 border-b border-border">
          <div>
            <p className="font-medium text-foreground">Order Updates</p>
            <p className="text-sm text-muted-foreground">Get notified about your order status</p>
          </div>
          <input type="checkbox" className="h-5 w-5" defaultChecked />
        </div>
        <div className="flex items-center justify-between py-3 border-b border-border">
          <div>
            <p className="font-medium text-foreground">Promotional Emails</p>
            <p className="text-sm text-muted-foreground">Receive updates about new offers</p>
          </div>
          <input type="checkbox" className="h-5 w-5" defaultChecked />
        </div>
        <div className="flex items-center justify-between py-3 border-b border-border">
          <div>
            <p className="font-medium text-foreground">SMS Notifications</p>
            <p className="text-sm text-muted-foreground">Get SMS updates on your phone</p>
          </div>
          <input type="checkbox" className="h-5 w-5" />
        </div>
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="font-medium text-foreground">WhatsApp Updates</p>
            <p className="text-sm text-muted-foreground">Receive order updates on WhatsApp</p>
          </div>
          <input type="checkbox" className="h-5 w-5" defaultChecked />
        </div>
      </CardContent>
    </Card>
  );

  const renderHelpSection = () => (
    <Card className="border-border bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Help & Support</CardTitle>
        <CardDescription>Get assistance with your orders and account</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Card className="border border-border hover:border-accent transition-colors cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="bg-accent/10 p-3 rounded-lg">
                <Phone className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-1">Contact Us</h4>
                <p className="text-sm text-muted-foreground mb-2">Call us at +91 9876543210</p>
                <p className="text-xs text-muted-foreground">Mon-Sat, 9 AM - 6 PM</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border hover:border-accent transition-colors cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="bg-accent/10 p-3 rounded-lg">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-1">Email Support</h4>
                <p className="text-sm text-muted-foreground">support@threadcraft.com</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border hover:border-accent transition-colors cursor-pointer">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="bg-accent/10 p-3 rounded-lg">
                <HelpCircle className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-1">FAQs</h4>
                <p className="text-sm text-muted-foreground">Find answers to common questions</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );

  const renderReviewsSection = () => (
    <Card className="border-border bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">My Reviews</CardTitle>
        <CardDescription>View and manage your product reviews</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12">
          <Star className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No Reviews Yet</h3>
          <p className="text-muted-foreground">Share your experience with products you've ordered</p>
        </div>
      </CardContent>
    </Card>
  );

  const renderOffersSection = () => (
    <Card className="border-border bg-card shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">Offers & Rewards</CardTitle>
        <CardDescription>Your exclusive deals and reward points</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <Card className="bg-gradient-to-r from-accent to-accent/70 border-0 text-white">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm opacity-90 mb-1">Reward Points</p>
                  <p className="text-3xl font-bold">0</p>
                </div>
                <Gift className="w-12 h-12 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="text-center py-8">
          <h3 className="text-lg font-semibold text-foreground mb-2">No Active Offers</h3>
          <p className="text-muted-foreground">Check back later for exciting deals</p>
        </div>
      </CardContent>
    </Card>
  );

  const renderGSTSection = () => (
    <div className="space-y-6">
      {/* GST Details */}
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">GST & Business Details</CardTitle>
          <CardDescription>Add GST information for business orders and invoices</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>GST Number</Label>
            <Input placeholder="Enter GST Number (e.g., 22AAAAA0000A1Z5)" />
            <p className="text-xs text-muted-foreground">15-character alphanumeric GST identification number</p>
          </div>
          <div className="space-y-2">
            <Label>Company / Business Name</Label>
            <Input placeholder="Enter your company name" />
          </div>
          <div className="space-y-2">
            <Label>Billing Address</Label>
            <Textarea placeholder="Enter complete billing address" rows={3} />
          </div>
          <div className="space-y-2">
            <Label>State</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="maharashtra">Maharashtra</SelectItem>
                <SelectItem value="delhi">Delhi</SelectItem>
                <SelectItem value="karnataka">Karnataka</SelectItem>
                <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                <SelectItem value="gujarat">Gujarat</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>PIN Code</Label>
            <Input placeholder="Enter PIN code" type="number" />
          </div>
          <Button variant="accent" className="w-full">
            <Save className="w-4 h-4 mr-2" />
            Save GST Details
          </Button>
        </CardContent>
      </Card>

      {/* Download Invoices */}
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="text-xl">Download GST Invoices</CardTitle>
          <CardDescription>Download invoices for your past orders</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No GST invoices available</p>
            <p className="text-xs text-muted-foreground mt-1">Invoices will be generated after adding GST details</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPrivacySection = () => (
    <div className="space-y-6">
      {/* Privacy Settings */}
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Privacy & Security</CardTitle>
          <CardDescription>Control your privacy and data security settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="font-semibold text-foreground mb-4">Privacy Controls</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium text-foreground">Profile Visibility</p>
                  <p className="text-sm text-muted-foreground">Control who can see your profile</p>
                </div>
                <Select defaultValue="private">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium text-foreground">Order History</p>
                  <p className="text-sm text-muted-foreground">Show/hide purchase history</p>
                </div>
                <input type="checkbox" className="h-5 w-5" defaultChecked />
              </div>

              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium text-foreground">Activity Status</p>
                  <p className="text-sm text-muted-foreground">Show when you're active</p>
                </div>
                <input type="checkbox" className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Security</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="font-medium text-foreground">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">Add extra security to your account</p>
                </div>
                <Button variant="outline" size="sm">
                  Enable
                </Button>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <Monitor className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium text-foreground">Login Devices</p>
                    <p className="text-sm text-muted-foreground">Manage devices logged into your account</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>

              <div className="py-3">
                <Button variant="outline" className="w-full" size="sm">
                  <Key className="w-4 h-4 mr-2" />
                  Logout from All Devices
                </Button>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Data Management</h4>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Database className="w-4 h-4 mr-2" />
                Download My Data
                <span className="ml-auto text-xs text-muted-foreground">Get a copy of your data</span>
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <AlertCircle className="w-4 h-4 mr-2" />
                Deactivate Account
                <span className="ml-auto text-xs text-muted-foreground">Temporarily disable</span>
              </Button>
              <Button variant="destructive" className="w-full justify-start">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account Permanently
                <span className="ml-auto text-xs text-muted-foreground">Cannot be undone</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderSettingsSection = () => (
    <div className="space-y-6">
      <Card className="border-border bg-card shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Account Settings</CardTitle>
          <CardDescription>Manage your account preferences and security</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <Card className="border border-border hover:border-accent transition-colors cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <h4 className="font-semibold text-foreground">Change Password</h4>
                      <p className="text-sm text-muted-foreground">Update your account password</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border hover:border-accent transition-colors cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Monitor className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <h4 className="font-semibold text-foreground">Login Devices</h4>
                      <p className="text-sm text-muted-foreground">View and manage your logged-in devices</p>
                      <p className="text-xs text-muted-foreground mt-1">Currently active on 1 device</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border hover:border-accent transition-colors cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <h4 className="font-semibold text-foreground">Language & Region</h4>
                      <p className="text-sm text-muted-foreground">English (India)</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <div className="pt-4">
              <Button variant="outline" className="w-full mb-3">
                <Key className="w-4 h-4 mr-2" />
                Logout from All Devices
              </Button>
              <Button variant="destructive" className="w-full">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account Permanently
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <Layout>
      <section className="min-h-screen pt-32 pb-16 bg-surface-sunken">
        <div className="container-custom">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              My Account
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Welcome, {currentUser.fullName || 'User'}
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage your account and preferences
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Menu */}
            <div className="lg:col-span-1">
              <Card className="border-border bg-card shadow-xl sticky top-32">
                <CardContent className="p-4">
                  <nav className="space-y-1">
                    {menuItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveSection(item.id);
                          setIsEditing(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                          activeSection === item.id
                            ? 'bg-accent text-white'
                            : 'text-foreground hover:bg-muted'
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </button>
                    ))}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="text-sm font-medium">Logout</span>
                    </button>
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              {renderContent()}
            </div>
          </div>
        </div>
      </section>

      {/* Cancel Order Dialog */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Cancel Order</DialogTitle>
            <DialogDescription>
              Please tell us why you want to cancel this order. This helps us improve our service.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="cancelReason">Cancellation Reason *</Label>
              <Select value={cancelReason} onValueChange={setCancelReason}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ordered-by-mistake">Ordered by mistake</SelectItem>
                  <SelectItem value="found-better-price">Found better price elsewhere</SelectItem>
                  <SelectItem value="changed-mind">Changed my mind</SelectItem>
                  <SelectItem value="delivery-too-long">Delivery taking too long</SelectItem>
                  <SelectItem value="wrong-size-color">Wrong size/color selected</SelectItem>
                  <SelectItem value="duplicate-order">Duplicate order</SelectItem>
                  <SelectItem value="other">Other reason</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowCancelDialog(false);
                setCancelOrderId(null);
                setCancelReason('');
              }}
            >
              Keep Order
            </Button>
            <Button 
              variant="destructive" 
              onClick={confirmCancelOrder}
            >
              Cancel Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Profile;
