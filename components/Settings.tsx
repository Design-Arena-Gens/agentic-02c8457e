'use client';

import { Bell, Lock, Globe, CreditCard, Shield, User } from 'lucide-react';

export default function Settings() {
  return (
    <div className="h-full">
      <header className="h-16 border-b border-border flex items-center px-8">
        <h2 className="text-2xl font-semibold tracking-tight">Settings</h2>
      </header>

      <div className="p-8">
        <div className="max-w-4xl">
          <div className="border border-border mb-8">
            <div className="border-b border-border p-6 flex items-center gap-3">
              <User size={20} />
              <h3 className="text-lg font-semibold">Account Information</h3>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-3">Email Address</label>
                  <input
                    type="email"
                    value="john.smith@example.com"
                    className="w-full border border-border px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
                    readOnly
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3">Phone Number</label>
                  <input
                    type="tel"
                    value="+1 (555) 123-4567"
                    className="w-full border border-border px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
                  />
                </div>
              </div>

              <button className="border border-border px-6 py-2 text-sm font-medium hover:bg-muted transition-colors">
                Update Account Information
              </button>
            </div>
          </div>

          <div className="border border-border mb-8">
            <div className="border-b border-border p-6 flex items-center gap-3">
              <Lock size={20} />
              <h3 className="text-lg font-semibold">Security</h3>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="font-medium mb-1">Two-Factor Authentication</div>
                    <div className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </div>
                  </div>
                  <div className="px-3 py-1 text-xs font-medium border border-green-600 text-green-600 bg-green-50">
                    Enabled
                  </div>
                </div>
                <button className="border border-border px-6 py-2 text-sm font-medium hover:bg-muted transition-colors">
                  Manage 2FA
                </button>
              </div>

              <div className="border-t border-border pt-6">
                <div className="font-medium mb-3">Change Password</div>
                <div className="space-y-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-3">Current Password</label>
                    <input
                      type="password"
                      className="w-full border border-border px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-3">New Password</label>
                      <input
                        type="password"
                        className="w-full border border-border px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-3">Confirm New Password</label>
                      <input
                        type="password"
                        className="w-full border border-border px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground"
                      />
                    </div>
                  </div>
                </div>
                <button className="bg-foreground text-background px-6 py-2 text-sm font-medium hover:bg-opacity-90 transition-colors">
                  Update Password
                </button>
              </div>
            </div>
          </div>

          <div className="border border-border mb-8">
            <div className="border-b border-border p-6 flex items-center gap-3">
              <Bell size={20} />
              <h3 className="text-lg font-semibold">Notifications</h3>
            </div>

            <div className="p-6 space-y-4">
              {[
                { id: 1, title: 'Transaction Alerts', description: 'Get notified about all transactions', enabled: true },
                { id: 2, title: 'Security Alerts', description: 'Important security notifications', enabled: true },
                { id: 3, title: 'Marketing Emails', description: 'Updates and promotional offers', enabled: false },
                { id: 4, title: 'Weekly Reports', description: 'Summary of your account activity', enabled: true },
              ].map((notification) => (
                <div key={notification.id} className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
                  <div>
                    <div className="font-medium mb-1">{notification.title}</div>
                    <div className="text-sm text-muted-foreground">{notification.description}</div>
                  </div>
                  <button
                    className={`w-12 h-6 border transition-colors ${
                      notification.enabled
                        ? 'bg-foreground border-foreground'
                        : 'bg-muted border-border'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white border border-border transition-transform ${
                        notification.enabled ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-border mb-8">
            <div className="border-b border-border p-6 flex items-center gap-3">
              <Globe size={20} />
              <h3 className="text-lg font-semibold">Preferences</h3>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-3">Language</label>
                  <select className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground">
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>Español</option>
                    <option>Français</option>
                    <option>Deutsch</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3">Time Zone</label>
                  <select className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground">
                    <option>UTC-8 (Pacific Time)</option>
                    <option>UTC-5 (Eastern Time)</option>
                    <option>UTC+0 (London)</option>
                    <option>UTC+1 (Paris)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3">Currency Display</label>
                  <select className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground">
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-3">Date Format</label>
                  <select className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-foreground">
                    <option>MM/DD/YYYY</option>
                    <option>DD/MM/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
              </div>

              <button className="mt-6 border border-border px-6 py-2 text-sm font-medium hover:bg-muted transition-colors">
                Save Preferences
              </button>
            </div>
          </div>

          <div className="border border-border mb-8">
            <div className="border-b border-border p-6 flex items-center gap-3">
              <CreditCard size={20} />
              <h3 className="text-lg font-semibold">API Keys</h3>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <div className="text-sm text-muted-foreground mb-4">
                  API keys allow you to integrate PSP Platform with your applications
                </div>

                <div className="border border-border divide-y divide-border">
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <div className="font-medium font-mono text-sm mb-1">pk_live_************1234</div>
                      <div className="text-xs text-muted-foreground">Created on Jan 10, 2024</div>
                    </div>
                    <button className="border border-red-600 text-red-600 px-4 py-1.5 text-xs font-medium hover:bg-red-50 transition-colors">
                      Revoke
                    </button>
                  </div>
                </div>
              </div>

              <button className="bg-foreground text-background px-6 py-2 text-sm font-medium hover:bg-opacity-90 transition-colors">
                Generate New API Key
              </button>
            </div>
          </div>

          <div className="border border-red-600 bg-red-50">
            <div className="border-b border-red-600 p-6 flex items-center gap-3">
              <Shield size={20} className="text-red-600" />
              <h3 className="text-lg font-semibold text-red-900">Danger Zone</h3>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <div className="font-medium text-red-900 mb-1">Close Account</div>
                <div className="text-sm text-red-800">
                  Permanently delete your account and all associated data. This action cannot be undone.
                </div>
              </div>
              <button className="border border-red-600 bg-red-600 text-white px-6 py-2 text-sm font-medium hover:bg-red-700 transition-colors">
                Close Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
