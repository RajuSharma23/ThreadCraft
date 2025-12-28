import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate } from 'react-router-dom';
import { Phone, Lock, ArrowRight, Shield, CheckCircle2, User, Mail, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface UserDetails {
  fullName: string;
  email: string;
  gender: string;
  dateOfBirth: string;
}

const Login = () => {
  const [step, setStep] = useState<'phone' | 'otp' | 'details'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [userDetails, setUserDetails] = useState<UserDetails>({
    fullName: '',
    email: '',
    gender: '',
    dateOfBirth: '',
  });
  const [isNewUser, setIsNewUser] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Simulated user database (in real app, this would be backend)
  const checkUserExists = (phone: string): boolean => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.some((user: any) => user.phone === phone);
  };

  const createUser = (phone: string, details: UserDetails) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const newUser = {
      id: Date.now().toString(),
      phone,
      ...details,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
  };

  const loginUser = (phone: string) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find((user: any) => user.phone === phone);
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (phoneNumber.length < 10) {
      toast({
        title: 'Invalid Phone Number',
        description: 'Please enter a valid 10-digit mobile number',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const userExists = checkUserExists(phoneNumber);
      
      if (userExists) {
        toast({
          title: 'OTP Sent',
          description: 'Welcome back! Please enter the OTP sent to your mobile.',
        });
      } else {
        toast({
          title: 'OTP Sent',
          description: 'New user detected! Please verify your number to create account.',
        });
      }
      
      setStep('otp');
      setLoading(false);
    }, 1000);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otp.length !== 6) {
      toast({
        title: 'Invalid OTP',
        description: 'Please enter the 6-digit OTP',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    // Simulate OTP verification
    setTimeout(() => {
      // In real app, verify OTP with backend
      if (otp === '123456' || otp.length === 6) {
        const userExists = checkUserExists(phoneNumber);
        
        if (userExists) {
          // Login existing user
          const user = loginUser(phoneNumber);
          localStorage.setItem('currentUser', JSON.stringify(user));
          
          toast({
            title: 'Login Successful',
            description: 'Welcome back!',
          });
          
          setLoading(false);
          navigate('/');
        } else {
          // New user - show details form
          setIsNewUser(true);
          setStep('details');
          setLoading(false);
        }
      } else {
        toast({
          title: 'Invalid OTP',
          description: 'Please enter the correct OTP',
          variant: 'destructive',
        });
        setLoading(false);
      }
    }, 1000);
  };

  const handleResendOtp = () => {
    toast({
      title: 'OTP Resent',
      description: 'A new OTP has been sent to your mobile number',
    });
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userDetails.fullName || !userDetails.email || !userDetails.gender) {
      toast({
        title: 'Required Fields Missing',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userDetails.email)) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Create new user with details
      const newUser = createUser(phoneNumber, userDetails);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      
      toast({
        title: 'Account Created',
        description: 'Welcome to ThreadCraft! Your account has been created successfully.',
      });
      
      setLoading(false);
      navigate('/');
    }, 1000);
  };

  const features = [
    {
      icon: Shield,
      title: 'Secure Login',
      description: 'Your data is protected with industry-standard encryption',
    },
    {
      icon: CheckCircle2,
      title: 'Quick Access',
      description: 'Login in seconds with OTP verification',
    },
    {
      icon: Phone,
      title: 'No Password',
      description: 'Simple and hassle-free mobile number login',
    },
  ];

  return (
    <Layout>
      <section className="min-h-screen pt-32 pb-16 bg-surface-sunken">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Info */}
            <Card className="border-border bg-card shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">
                  {step === 'phone' 
                    ? 'Login / Sign Up' 
                    : step === 'otp'
                    ? 'Verify OTP'
                    : 'Complete Your Profile'}
                </CardTitle>
                <CardDescription>
                  {step === 'phone'
                    ? 'Enter your mobile number to continue'
                    : step === 'otp'
                    ? `Enter the 6-digit OTP sent to ${phoneNumber}`
                    : 'Please provide your details to create your account'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {step === 'phone' ? (
                  <form onSubmit={handlePhoneSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Mobile Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter 10-digit mobile number"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          className="pl-10"
                          required
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        We'll send you an OTP to verify your number
                      </p>
                    </div>

                    <Button
                      type="submit"
                      variant="accent"
                      className="w-full"
                      disabled={loading || phoneNumber.length < 10}
                    >
                      {loading ? 'Sending OTP...' : 'Send OTP'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                ) : step === 'otp' ? (
                  <form onSubmit={handleOtpSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="otp">Enter OTP</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          id="otp"
                          type="text"
                          placeholder="Enter 6-digit OTP"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          className="pl-10 text-center text-xl tracking-widest"
                          required
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      variant="accent"
                      className="w-full"
                      disabled={loading || otp.length !== 6}
                    >
                      {loading ? 'Verifying...' : 'Verify & Continue'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                    <div className="flex items-center justify-between">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setStep('phone')}
                      >
                        Change Number
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleResendOtp}
                      >
                        Resend OTP
                      </Button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleDetailsSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          id="fullName"
                          type="text"
                          placeholder="Enter your full name"
                          value={userDetails.fullName}
                          onChange={(e) => setUserDetails({ ...userDetails, fullName: e.target.value })}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone-display">Mobile Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          id="phone-display"
                          type="tel"
                          value={phoneNumber}
                          className="pl-10 bg-muted"
                          disabled
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email ID <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={userDetails.email}
                          onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gender">
                        Gender <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={userDetails.gender}
                        onValueChange={(value) => setUserDetails({ ...userDetails, gender: value })}
                        required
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
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dob">
                        Date of Birth <span className="text-muted-foreground text-xs">(Optional)</span>
                      </Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          id="dob"
                          type="date"
                          value={userDetails.dateOfBirth}
                          onChange={(e) => setUserDetails({ ...userDetails, dateOfBirth: e.target.value })}
                          className="pl-10"
                          max={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      variant="accent"
                      className="w-full mt-6"
                      disabled={loading || !userDetails.fullName || !userDetails.email || !userDetails.gender}
                    >
                      {loading ? 'Creating Account...' : 'Create Account'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
                    {/* Right Side - Login Form */}
 
            <div className="space-y-8">
              <div>
                <Badge variant="secondary" className="mb-4">
                  Secure Login
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Welcome to ThreadCraft
                </h1>
                <p className="text-muted-foreground text-lg">
                  Login with your mobile number to access your account, track orders, 
                  and manage your custom apparel journey.
                </p>
              </div>

              <div className="space-y-4">
                {features.map((feature) => (
                  <div key={feature.title} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Note:</strong> For demo purposes, 
                  use OTP <strong className="text-accent">123456</strong> or any 6-digit number.
                </p>
              </div>
            </div>

            
            
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Login;
