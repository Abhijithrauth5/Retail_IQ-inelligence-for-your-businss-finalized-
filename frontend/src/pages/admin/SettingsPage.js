import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { toast } from 'sonner';
import {
  User,
  Store,
  Bell,
  Shield,
  CreditCard,
  Globe,
  Save,
  Loader2,
  Mail,
  Phone,
  Lock,
  MapPin,
  Building2,
  IndianRupee,
  Package,
  TrendingDown,
  MessageSquare,
  Smartphone,
  Eye,
  EyeOff,
  CheckCircle
} from 'lucide-react';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const SettingsPage = () => {
  const { user, token, setUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Profile Settings
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: ''
  });

  // Store Settings
  const [store, setStore] = useState({
    store_name: 'My RetailIQ Store',
    business_category: 'Grocery & Supermarket',
    address: '',
    city: '',
    state: '',
    pincode: '',
    gstin: ''
  });

  // Notification Settings
  const [notifications, setNotifications] = useState({
    email_orders: true,
    email_low_stock: true,
    email_promotions: false,
    sms_orders: true,
    sms_low_stock: true,
    push_enabled: true
  });

  // Security Settings
  const [security, setSecurity] = useState({
    current_password: '',
    new_password: '',
    confirm_password: ''
  });

  // Display Settings
  const [display, setDisplay] = useState({
    currency: 'INR',
    language: 'en',
    timezone: 'Asia/Kolkata',
    low_stock_threshold: 10
  });

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || ''
      });
    }
    loadSettings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, token]);

  const loadSettings = async () => {
    try {
      const res = await fetch(`${API_URL}/api/settings`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.store) setStore(prev => ({ ...prev, ...data.store }));
        if (data.notifications) setNotifications(prev => ({ ...prev, ...data.notifications }));
        if (data.display) setDisplay(prev => ({ ...prev, ...data.display }));
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const saveProfile = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/settings/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(profile)
      });
      
      if (res.ok) {
        const data = await res.json();
        setUser(prev => ({ ...prev, ...data }));
        toast.success('Profile updated successfully');
      } else {
        const error = await res.json();
        toast.error(error.detail || 'Failed to update profile');
      }
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const saveStore = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/settings/store`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(store)
      });
      
      if (res.ok) {
        toast.success('Store settings updated');
      } else {
        toast.error('Failed to update store settings');
      }
    } catch (error) {
      toast.error('Failed to update store settings');
    } finally {
      setLoading(false);
    }
  };

  const saveNotifications = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/settings/notifications`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(notifications)
      });
      
      if (res.ok) {
        toast.success('Notification preferences saved');
      } else {
        toast.error('Failed to save notification preferences');
      }
    } catch (error) {
      toast.error('Failed to save notification preferences');
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async () => {
    if (security.new_password !== security.confirm_password) {
      toast.error('New passwords do not match');
      return;
    }
    if (security.new_password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/settings/password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          current_password: security.current_password,
          new_password: security.new_password
        })
      });
      
      if (res.ok) {
        toast.success('Password changed successfully');
        setSecurity({ current_password: '', new_password: '', confirm_password: '' });
      } else {
        const error = await res.json();
        toast.error(error.detail || 'Failed to change password');
      }
    } catch (error) {
      toast.error('Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const saveDisplay = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/settings/display`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(display)
      });
      
      if (res.ok) {
        toast.success('Display settings saved');
      } else {
        toast.error('Failed to save display settings');
      }
    } catch (error) {
      toast.error('Failed to save display settings');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'store', label: 'Store', icon: Store },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'display', label: 'Display', icon: Globe }
  ];

  const businessCategories = [
    'Grocery & Supermarket',
    'Electronics & Appliances',
    'Fashion & Apparel',
    'Health & Pharmacy',
    'Restaurant & Food',
    'Home & Garden',
    'Sports & Fitness',
    'Books & Stationery',
    'Jewelry & Accessories',
    'Other'
  ];

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu & Kashmir', 'Ladakh'
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold font-['Outfit']">Settings</h1>
          <p className="text-zinc-400 mt-1">Manage your account and store preferences</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Tabs */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="glass-card p-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                    activeTab === tab.id
                      ? 'bg-violet-500/20 text-violet-400'
                      : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-white'
                  }`}
                  data-testid={`settings-tab-${tab.id}`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              {/* Profile Settings */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-zinc-800">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                      <User className="w-6 h-6 text-violet-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">Profile Settings</h2>
                      <p className="text-sm text-zinc-500">Update your personal information</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="name">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <Input
                          id="name"
                          value={profile.name}
                          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                          className="pl-10 bg-zinc-950/50 border-zinc-800"
                          placeholder="Your full name"
                          data-testid="settings-name-input"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <Input
                          id="email"
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                          className="pl-10 bg-zinc-950/50 border-zinc-800"
                          placeholder="you@example.com"
                          data-testid="settings-email-input"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <Input
                          id="phone"
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          className="pl-10 bg-zinc-950/50 border-zinc-800"
                          placeholder="+91 98765 43210"
                          data-testid="settings-phone-input"
                        />
                      </div>
                    </div>
                  </div>

                  <Button onClick={saveProfile} disabled={loading} className="btn-primary" data-testid="save-profile-btn">
                    {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                    Save Changes
                  </Button>
                </div>
              )}

              {/* Store Settings */}
              {activeTab === 'store' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-zinc-800">
                    <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center">
                      <Store className="w-6 h-6 text-teal-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">Store Settings</h2>
                      <p className="text-sm text-zinc-500">Configure your store details</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="store_name">Store Name</Label>
                      <div className="relative">
                        <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <Input
                          id="store_name"
                          value={store.store_name}
                          onChange={(e) => setStore({ ...store, store_name: e.target.value })}
                          className="pl-10 bg-zinc-950/50 border-zinc-800"
                          placeholder="Your Store Name"
                          data-testid="settings-store-name-input"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="business_category">Business Category</Label>
                      <select
                        id="business_category"
                        value={store.business_category}
                        onChange={(e) => setStore({ ...store, business_category: e.target.value })}
                        className="w-full px-3 py-2 bg-zinc-950/50 border border-zinc-800 rounded-md text-white"
                        data-testid="settings-category-select"
                      >
                        {businessCategories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="address">Store Address</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                        <textarea
                          id="address"
                          value={store.address}
                          onChange={(e) => setStore({ ...store, address: e.target.value })}
                          className="w-full pl-10 pr-3 py-2 bg-zinc-950/50 border border-zinc-800 rounded-md text-white min-h-[80px]"
                          placeholder="Full store address"
                          data-testid="settings-address-input"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={store.city}
                        onChange={(e) => setStore({ ...store, city: e.target.value })}
                        className="bg-zinc-950/50 border-zinc-800"
                        placeholder="City"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <select
                        id="state"
                        value={store.state}
                        onChange={(e) => setStore({ ...store, state: e.target.value })}
                        className="w-full px-3 py-2 bg-zinc-950/50 border border-zinc-800 rounded-md text-white"
                      >
                        <option value="">Select State</option>
                        {indianStates.map(state => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pincode">Pincode</Label>
                      <Input
                        id="pincode"
                        value={store.pincode}
                        onChange={(e) => setStore({ ...store, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                        className="bg-zinc-950/50 border-zinc-800"
                        placeholder="400001"
                        maxLength={6}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gstin">GSTIN (Optional)</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <Input
                          id="gstin"
                          value={store.gstin}
                          onChange={(e) => setStore({ ...store, gstin: e.target.value.toUpperCase() })}
                          className="pl-10 bg-zinc-950/50 border-zinc-800"
                          placeholder="22AAAAA0000A1Z5"
                        />
                      </div>
                    </div>
                  </div>

                  <Button onClick={saveStore} disabled={loading} className="btn-primary" data-testid="save-store-btn">
                    {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                    Save Store Settings
                  </Button>
                </div>
              )}

              {/* Notification Settings */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-zinc-800">
                    <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                      <Bell className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">Notification Settings</h2>
                      <p className="text-sm text-zinc-500">Manage how you receive updates</p>
                    </div>
                  </div>

                  {/* Email Notifications */}
                  <div className="space-y-4">
                    <h3 className="font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4 text-violet-400" />
                      Email Notifications
                    </h3>
                    
                    <div className="space-y-3 pl-6">
                      <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg">
                        <div>
                          <p className="font-medium">Order Updates</p>
                          <p className="text-sm text-zinc-500">Receive emails for new orders and status changes</p>
                        </div>
                        <Switch
                          checked={notifications.email_orders}
                          onCheckedChange={(checked) => setNotifications({ ...notifications, email_orders: checked })}
                          data-testid="switch-email-orders"
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg">
                        <div>
                          <p className="font-medium">Low Stock Alerts</p>
                          <p className="text-sm text-zinc-500">Get notified when products are running low</p>
                        </div>
                        <Switch
                          checked={notifications.email_low_stock}
                          onCheckedChange={(checked) => setNotifications({ ...notifications, email_low_stock: checked })}
                          data-testid="switch-email-low-stock"
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg">
                        <div>
                          <p className="font-medium">Promotional Emails</p>
                          <p className="text-sm text-zinc-500">Tips, new features, and special offers</p>
                        </div>
                        <Switch
                          checked={notifications.email_promotions}
                          onCheckedChange={(checked) => setNotifications({ ...notifications, email_promotions: checked })}
                          data-testid="switch-email-promotions"
                        />
                      </div>
                    </div>
                  </div>

                  {/* SMS Notifications */}
                  <div className="space-y-4">
                    <h3 className="font-medium flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-teal-400" />
                      SMS Notifications
                    </h3>
                    
                    <div className="space-y-3 pl-6">
                      <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg">
                        <div>
                          <p className="font-medium">Order SMS</p>
                          <p className="text-sm text-zinc-500">SMS alerts for new orders</p>
                        </div>
                        <Switch
                          checked={notifications.sms_orders}
                          onCheckedChange={(checked) => setNotifications({ ...notifications, sms_orders: checked })}
                          data-testid="switch-sms-orders"
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 bg-zinc-900/50 rounded-lg">
                        <div>
                          <p className="font-medium">Low Stock SMS</p>
                          <p className="text-sm text-zinc-500">Critical stock alerts via SMS</p>
                        </div>
                        <Switch
                          checked={notifications.sms_low_stock}
                          onCheckedChange={(checked) => setNotifications({ ...notifications, sms_low_stock: checked })}
                          data-testid="switch-sms-low-stock"
                        />
                      </div>
                    </div>
                  </div>

                  <Button onClick={saveNotifications} disabled={loading} className="btn-primary" data-testid="save-notifications-btn">
                    {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                    Save Preferences
                  </Button>
                </div>
              )}

              {/* Security Settings */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-zinc-800">
                    <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">Security Settings</h2>
                      <p className="text-sm text-zinc-500">Manage your account security</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-medium flex items-center gap-2">
                      <Lock className="w-4 h-4 text-violet-400" />
                      Change Password
                    </h3>

                    <div className="space-y-4 max-w-md">
                      <div className="space-y-2">
                        <Label htmlFor="current_password">Current Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                          <Input
                            id="current_password"
                            type={showPassword ? 'text' : 'password'}
                            value={security.current_password}
                            onChange={(e) => setSecurity({ ...security, current_password: e.target.value })}
                            className="pl-10 pr-10 bg-zinc-950/50 border-zinc-800"
                            placeholder="••••••••"
                            data-testid="current-password-input"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="new_password">New Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                          <Input
                            id="new_password"
                            type={showNewPassword ? 'text' : 'password'}
                            value={security.new_password}
                            onChange={(e) => setSecurity({ ...security, new_password: e.target.value })}
                            className="pl-10 pr-10 bg-zinc-950/50 border-zinc-800"
                            placeholder="••••••••"
                            data-testid="new-password-input"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                          >
                            {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="confirm_password">Confirm New Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                          <Input
                            id="confirm_password"
                            type="password"
                            value={security.confirm_password}
                            onChange={(e) => setSecurity({ ...security, confirm_password: e.target.value })}
                            className="pl-10 bg-zinc-950/50 border-zinc-800"
                            placeholder="••••••••"
                            data-testid="confirm-password-input"
                          />
                          {security.new_password && security.confirm_password && security.new_password === security.confirm_password && (
                            <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
                          )}
                        </div>
                      </div>

                      <Button 
                        onClick={changePassword} 
                        disabled={loading || !security.current_password || !security.new_password}
                        className="btn-primary"
                        data-testid="change-password-btn"
                      >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Lock className="w-4 h-4 mr-2" />}
                        Change Password
                      </Button>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-zinc-800">
                    <h3 className="font-medium mb-4">Active Sessions</h3>
                    <div className="p-4 bg-zinc-900/50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
                            <Globe className="w-5 h-5 text-teal-400" />
                          </div>
                          <div>
                            <p className="font-medium">Current Session</p>
                            <p className="text-sm text-zinc-500">This device • Active now</p>
                          </div>
                        </div>
                        <span className="px-2 py-1 bg-teal-500/20 text-teal-400 text-xs rounded-full">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Display Settings */}
              {activeTab === 'display' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-zinc-800">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                      <Globe className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">Display Settings</h2>
                      <p className="text-sm text-zinc-500">Customize your experience</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <div className="relative">
                        <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <select
                          id="currency"
                          value={display.currency}
                          onChange={(e) => setDisplay({ ...display, currency: e.target.value })}
                          className="w-full pl-10 pr-3 py-2 bg-zinc-950/50 border border-zinc-800 rounded-md text-white"
                          data-testid="currency-select"
                        >
                          <option value="INR">Indian Rupee (₹)</option>
                          <option value="USD">US Dollar ($)</option>
                          <option value="EUR">Euro (€)</option>
                          <option value="GBP">British Pound (£)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <select
                        id="language"
                        value={display.language}
                        onChange={(e) => setDisplay({ ...display, language: e.target.value })}
                        className="w-full px-3 py-2 bg-zinc-950/50 border border-zinc-800 rounded-md text-white"
                        data-testid="language-select"
                      >
                        <option value="en">English</option>
                        <option value="hi">Hindi (Coming Soon)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <select
                        id="timezone"
                        value={display.timezone}
                        onChange={(e) => setDisplay({ ...display, timezone: e.target.value })}
                        className="w-full px-3 py-2 bg-zinc-950/50 border border-zinc-800 rounded-md text-white"
                        data-testid="timezone-select"
                      >
                        <option value="Asia/Kolkata">India Standard Time (IST)</option>
                        <option value="UTC">UTC</option>
                        <option value="America/New_York">Eastern Time (ET)</option>
                        <option value="Europe/London">British Time (GMT/BST)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="low_stock_threshold">Low Stock Alert Threshold</Label>
                      <div className="relative">
                        <TrendingDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <Input
                          id="low_stock_threshold"
                          type="number"
                          value={display.low_stock_threshold}
                          onChange={(e) => setDisplay({ ...display, low_stock_threshold: parseInt(e.target.value) || 10 })}
                          className="pl-10 bg-zinc-950/50 border-zinc-800"
                          min={1}
                          max={100}
                          data-testid="low-stock-threshold-input"
                        />
                      </div>
                      <p className="text-xs text-zinc-500">Products with stock below this will trigger alerts</p>
                    </div>
                  </div>

                  <Button onClick={saveDisplay} disabled={loading} className="btn-primary" data-testid="save-display-btn">
                    {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                    Save Display Settings
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
