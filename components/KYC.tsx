'use client';

import { useState } from 'react';
import { Upload, Check, AlertCircle, FileText, User, Building2, CreditCard } from 'lucide-react';

const kycSteps = [
  { id: 1, title: 'Personal Information', status: 'completed', icon: User },
  { id: 2, title: 'Business Details', status: 'completed', icon: Building2 },
  { id: 3, title: 'Document Verification', status: 'in-progress', icon: FileText },
  { id: 4, title: 'Final Review', status: 'pending', icon: CreditCard },
];

export default function KYC() {
  const [selectedDocType, setSelectedDocType] = useState('passport');

  return (
    <div className="h-full">
      <header className="h-16 border-b border-border flex items-center px-8">
        <h2 className="text-2xl font-semibold tracking-tight">KYC & Compliance</h2>
      </header>

      <div className="p-8">
        <div className="border border-border mb-8 bg-yellow-50">
          <div className="p-6 flex items-start gap-4">
            <AlertCircle className="text-yellow-600 mt-1" size={20} />
            <div>
              <div className="font-semibold text-yellow-900 mb-1">Verification In Progress</div>
              <div className="text-sm text-yellow-800">
                Your KYC verification is currently being reviewed. This typically takes 24-48 hours.
                You'll receive an email once the review is complete.
              </div>
            </div>
          </div>
        </div>

        <div className="border border-border mb-8">
          <div className="border-b border-border p-6">
            <h3 className="text-lg font-semibold">Verification Progress</h3>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-4 gap-0">
              {kycSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.id}
                    className={`border border-border p-6 text-center ${
                      index > 0 ? '-ml-px' : ''
                    } ${
                      step.status === 'completed'
                        ? 'bg-green-50 border-green-600'
                        : step.status === 'in-progress'
                        ? 'bg-blue-50 border-blue-600'
                        : 'bg-muted'
                    }`}
                  >
                    <div className={`w-12 h-12 mx-auto border flex items-center justify-center mb-3 ${
                      step.status === 'completed'
                        ? 'border-green-600 bg-green-600 text-white'
                        : step.status === 'in-progress'
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-border bg-white'
                    }`}>
                      {step.status === 'completed' ? (
                        <Check size={20} />
                      ) : (
                        <Icon size={20} />
                      )}
                    </div>
                    <div className="font-medium text-sm mb-1">{step.title}</div>
                    <div className={`text-xs ${
                      step.status === 'completed'
                        ? 'text-green-600'
                        : step.status === 'in-progress'
                        ? 'text-blue-600'
                        : 'text-muted-foreground'
                    }`}>
                      {step.status === 'completed' ? 'Completed' :
                       step.status === 'in-progress' ? 'In Progress' : 'Pending'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-0 mb-8">
          <div className="border border-border p-6">
            <h3 className="text-lg font-semibold mb-6">Personal Information</h3>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Full Name</div>
                <div className="font-medium">John Michael Smith</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Date of Birth</div>
                <div className="font-medium">January 15, 1985</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Nationality</div>
                <div className="font-medium">United States</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Address</div>
                <div className="font-medium">123 Market Street, San Francisco, CA 94103</div>
              </div>
            </div>
            <button className="w-full mt-6 border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors">
              Edit Information
            </button>
          </div>

          <div className="border border-border p-6 -ml-px">
            <h3 className="text-lg font-semibold mb-6">Business Details</h3>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Company Name</div>
                <div className="font-medium">Tech Innovations LLC</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Registration Number</div>
                <div className="font-medium font-mono">US-123456789</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Industry</div>
                <div className="font-medium">Financial Technology</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Business Address</div>
                <div className="font-medium">123 Market Street, San Francisco, CA 94103</div>
              </div>
            </div>
            <button className="w-full mt-6 border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors">
              Edit Information
            </button>
          </div>
        </div>

        <div className="border border-border">
          <div className="border-b border-border p-6">
            <h3 className="text-lg font-semibold">Document Verification</h3>
          </div>

          <div className="p-6">
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">Document Type</label>
              <div className="grid grid-cols-3 gap-0">
                <button
                  onClick={() => setSelectedDocType('passport')}
                  className={`border border-border px-4 py-3 text-sm font-medium transition-colors ${
                    selectedDocType === 'passport'
                      ? 'bg-foreground text-background'
                      : 'hover:bg-muted'
                  }`}
                >
                  Passport
                </button>
                <button
                  onClick={() => setSelectedDocType('drivers-license')}
                  className={`border border-border px-4 py-3 text-sm font-medium transition-colors -ml-px ${
                    selectedDocType === 'drivers-license'
                      ? 'bg-foreground text-background'
                      : 'hover:bg-muted'
                  }`}
                >
                  Driver's License
                </button>
                <button
                  onClick={() => setSelectedDocType('national-id')}
                  className={`border border-border px-4 py-3 text-sm font-medium transition-colors -ml-px ${
                    selectedDocType === 'national-id'
                      ? 'bg-foreground text-background'
                      : 'hover:bg-muted'
                  }`}
                >
                  National ID
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="border-2 border-dashed border-border p-8 text-center hover:bg-muted transition-colors cursor-pointer">
                <Upload size={32} className="mx-auto mb-3 text-muted-foreground" />
                <div className="font-medium mb-1">Upload Front Side</div>
                <div className="text-sm text-muted-foreground">
                  Click to upload or drag and drop
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  PNG, JPG or PDF (max. 10MB)
                </div>
              </div>

              <div className="border-2 border-dashed border-border p-8 text-center hover:bg-muted transition-colors cursor-pointer">
                <Upload size={32} className="mx-auto mb-3 text-muted-foreground" />
                <div className="font-medium mb-1">Upload Back Side</div>
                <div className="text-sm text-muted-foreground">
                  Click to upload or drag and drop
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  PNG, JPG or PDF (max. 10MB)
                </div>
              </div>
            </div>

            <div className="border border-border p-4 bg-muted mb-6">
              <div className="text-sm font-medium mb-2">Document Requirements:</div>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Document must be valid and not expired</li>
                <li>All four corners of the document must be visible</li>
                <li>Photo and text must be clear and readable</li>
                <li>No black and white copies or screenshots</li>
              </ul>
            </div>

            <button className="w-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:bg-opacity-90 transition-colors">
              Submit Documents
            </button>
          </div>
        </div>

        <div className="border border-border mt-8">
          <div className="border-b border-border p-6">
            <h3 className="text-lg font-semibold">Compliance Information</h3>
          </div>

          <div className="p-6">
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Check size={16} className="text-green-600 mt-0.5" />
                <div>
                  <div className="font-medium mb-1">Identity Verification</div>
                  <div className="text-muted-foreground">
                    We verify your identity to comply with anti-money laundering (AML) regulations.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check size={16} className="text-green-600 mt-0.5" />
                <div>
                  <div className="font-medium mb-1">Data Security</div>
                  <div className="text-muted-foreground">
                    Your documents are encrypted and stored securely. We never share your data with third parties.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check size={16} className="text-green-600 mt-0.5" />
                <div>
                  <div className="font-medium mb-1">Regulatory Compliance</div>
                  <div className="text-muted-foreground">
                    We follow strict KYC and AML regulations to ensure a safe and compliant platform.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
