"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Loader2,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import { useGSTFlow } from "@/context/GSTFlowContext";
import {
  BUSINESS_CATEGORIES,
  BUSINESS_TYPES,
  INDIAN_STATES,
  REQUIRED_DOCUMENTS,
} from "@/lib/constants";
import { DocumentKey, OrderDocument } from "@/types/gst";
import { formatCurrency } from "@/components/StatusBadge";
import { formatFileSize, validateDocumentFile } from "@/lib/validation";

const STEP_LABELS = [
  "Business Info",
  "Applicant Info",
  "Documents",
  "Order Review",
  "Confirmation",
];

export default function ApplyPage() {
  const router = useRouter();
  const { config, createOrder } = useGSTFlow();

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

  // Step 1: Business Info
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [panNumber, setPanNumber] = useState("");
  const [stateName, setStateName] = useState(INDIAN_STATES[0]);
  const [businessAddress, setBusinessAddress] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [businessPhone, setBusinessPhone] = useState("");

  // Step 2: Applicant Info
  const [fullName, setFullName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [businessCategory, setBusinessCategory] = useState(
    BUSINESS_CATEGORIES[0]
  );

  // Step 3: Documents
  const [documents, setDocuments] = useState<OrderDocument[]>(() =>
    REQUIRED_DOCUMENTS.map((d) => ({
      key: d.key,
      label: d.label,
      description: d.description,
      status: "missing",
    }))
  );
  const [uploadingKey, setUploadingKey] = useState<DocumentKey | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  // Step 4: Terms
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const fillDemoData = () => {
    setBusinessName("NovaCraft Digital Commerce");
    setBusinessType("Sole Proprietorship");
    setPanNumber("ABCDE9876K");
    setStateName("Karnataka");
    setBusinessAddress("108, 4th Cross, Koramangala, Bengaluru 560034");
    setBusinessEmail("demo.founder@novacraft.example");
    setBusinessPhone("+91 98450 55667");
    setFullName("Arjun Sharma");
    setApplicantEmail("demo.founder@novacraft.example");
    setApplicantPhone("+91 98450 55667");
    setBusinessCategory("E-Commerce & Online Retail");
    setErrors({});
  };

  const fillDemoDocuments = () => {
    const now = new Date().toISOString();
    setDocuments(
      REQUIRED_DOCUMENTS.map((d, idx) => ({
        key: d.key,
        label: d.label,
        description: d.description,
        status: idx < 4 ? "uploaded" : "missing",
        fileName: idx < 4 ? `demo_${d.key}.pdf` : undefined,
        fileSize: idx < 4 ? "425 KB" : undefined,
        uploadedAt: idx < 4 ? now : undefined,
      }))
    );
  };

  const validateStep1 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!businessName.trim()) nextErrors.businessName = "Business name is required.";
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber.trim().toUpperCase())) {
      nextErrors.panNumber = "Enter a valid 10-character PAN (e.g., ABCDE1234F).";
    }
    if (!businessAddress.trim()) {
      nextErrors.businessAddress = "Business address is required.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail.trim())) {
      nextErrors.businessEmail = "Enter a valid email address.";
    }
    if (businessPhone.replace(/\D/g, "").length < 10) {
      nextErrors.businessPhone = "Enter a valid 10-digit phone number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = "Applicant full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())) {
      nextErrors.applicantEmail = "Enter a valid email address.";
    }
    if (applicantPhone.replace(/\D/g, "").length < 10) {
      nextErrors.applicantPhone = "Enter a valid 10-digit phone number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!validateStep1()) return;
      if (!applicantEmail) setApplicantEmail(businessEmail);
      if (!applicantPhone) setApplicantPhone(businessPhone);
      setStep(2);
    } else if (step === 2) {
      if (!validateStep2()) return;
      setStep(3);
    } else if (step === 3) {
      setErrors({});
      setStep(4);
    }
  };

  const handleFileChange = (
    docKey: DocumentKey,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateDocumentFile(file);
    if (validationError) {
      setErrors((prev) => ({
        ...prev,
        [docKey]: validationError,
      }));
      return;
    }

    setErrors((prev) => {
      const copy = { ...prev };
      delete copy[docKey];
      return copy;
    });

    setUploadingKey(docKey);
    setUploadProgress(25);

    setTimeout(() => setUploadProgress(70), 180);
    setTimeout(() => {
      const sizeLabel = formatFileSize(file.size);
      setDocuments((prev) =>
        prev.map((d) =>
          d.key === docKey
            ? {
                ...d,
                status: "uploaded",
                fileName: file.name,
                fileSize: sizeLabel,
                uploadedAt: new Date().toISOString(),
              }
            : d
        )
      );
      setUploadProgress(100);
      setUploadingKey(null);
    }, 420);
  };

  const handleConfirmOrder = () => {
    if (!acceptedTerms) {
      setErrors({ terms: "Please accept the terms and demo notice to proceed." });
      return;
    }
    const order = createOrder({
      businessInfo: {
        businessName: businessName.trim(),
        businessType,
        panNumber: panNumber.trim().toUpperCase(),
        state: stateName,
        businessAddress: businessAddress.trim(),
        email: businessEmail.trim(),
        phone: businessPhone.trim(),
      },
      applicantInfo: {
        fullName: fullName.trim(),
        email: applicantEmail.trim(),
        phone: applicantPhone.trim(),
        businessCategory,
      },
      documents,
    });
    setCreatedOrderId(order.orderId);
    setStep(5);
  };

  const uploadedCount = documents.filter((d) => d.status !== "missing").length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            GST Registration Application
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Complete the steps below. Your file will be reviewed by an assigned
            qualified professional.
          </p>
        </div>
        {step < 5 && (
          <button
            type="button"
            onClick={fillDemoData}
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Auto-fill Demo Data
          </button>
        )}
      </div>

      {/* Stepper */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="grid grid-cols-5 gap-2">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1;
            const isCompleted = step > stepNum;
            const isCurrent = step === stepNum;
            return (
              <div key={label} className="flex flex-col items-center text-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    isCompleted
                      ? "bg-emerald-600 text-white"
                      : isCurrent
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {isCompleted ? "✓" : stepNum}
                </div>
                <span
                  className={`mt-1.5 hidden text-[11px] font-medium sm:block ${
                    isCurrent ? "text-slate-900" : "text-slate-500"
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {step === 1 && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Step 1: Business Information
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Provide your legal business details as per your PAN card.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Business / Trade Name *
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g., NovaCraft Digital Commerce"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                {errors.businessName && (
                  <p className="mt-1 text-xs text-rose-600">{errors.businessName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Business Type *
                </label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  {BUSINESS_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  PAN Number *
                </label>
                <input
                  type="text"
                  maxLength={10}
                  value={panNumber}
                  onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                  placeholder="ABCDE1234F"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-sm uppercase text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                {errors.panNumber && (
                  <p className="mt-1 text-xs text-rose-600">{errors.panNumber}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  State of Registration *
                </label>
                <select
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Business Email *
                </label>
                <input
                  type="email"
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  placeholder="founder@company.example"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                {errors.businessEmail && (
                  <p className="mt-1 text-xs text-rose-600">{errors.businessEmail}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Business Phone *
                </label>
                <input
                  type="tel"
                  value={businessPhone}
                  onChange={(e) => setBusinessPhone(e.target.value)}
                  placeholder="+91 98450 11223"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                {errors.businessPhone && (
                  <p className="mt-1 text-xs text-rose-600">{errors.businessPhone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Principal Place of Business Address *
                </label>
                <textarea
                  rows={2}
                  value={businessAddress}
                  onChange={(e) => setBusinessAddress(e.target.value)}
                  placeholder="Building, street, locality, city, PIN code"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                {errors.businessAddress && (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.businessAddress}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Step 2: Applicant Information
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Details of the primary authorized signatory for this GST
              application.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Full Name (as per PAN / Aadhaar) *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Arjun Sharma"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Applicant Email *
                </label>
                <input
                  type="email"
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                {errors.applicantEmail && (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.applicantEmail}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Applicant Phone *
                </label>
                <input
                  type="tel"
                  value={applicantPhone}
                  onChange={(e) => setApplicantPhone(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                {errors.applicantPhone && (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.applicantPhone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Business Category *
                </label>
                <select
                  value={businessCategory}
                  onChange={(e) => setBusinessCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  {BUSINESS_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Step 3: Document Upload ({uploadedCount}/5 uploaded)
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Prototype safety notice: Files are validated locally in your
                  browser and are never transmitted to external servers.
                </p>
              </div>
              <button
                type="button"
                onClick={fillDemoDocuments}
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Attach 4/5 Demo Docs
              </button>
            </div>

            <div className="mt-6 space-y-3.5">
              {documents.map((doc) => {
                const isUploading = uploadingKey === doc.key;
                const isUploaded = doc.status === "uploaded";
                return (
                  <div
                    key={doc.key}
                    className={`rounded-xl border p-4 transition-colors ${
                      isUploaded
                        ? "border-emerald-200 bg-emerald-50/40"
                        : "border-slate-200 bg-slate-50/60"
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900">
                            {doc.label}
                          </span>
                          {isUploaded && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                              <CheckCircle2 className="h-3 w-3" />
                              Selected
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {doc.description}
                        </p>
                        {doc.fileName && (
                          <p className="mt-1.5 font-mono text-xs text-slate-700">
                            File: {doc.fileName} ({doc.fileSize})
                          </p>
                        )}
                        {errors[doc.key] && (
                          <p className="mt-1 text-xs text-rose-600">
                            {errors[doc.key]}
                          </p>
                        )}
                      </div>

                      <label className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 sm:self-center">
                        <Upload className="h-3.5 w-3.5" />
                        {isUploaded ? "Replace File" : "Select File"}
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={(e) => handleFileChange(doc.key, e)}
                        />
                      </label>
                    </div>

                    {isUploading && (
                      <div className="mt-3">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full bg-blue-600 transition-all duration-200"
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {uploadedCount < 5 && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  You can place your order now with {uploadedCount} of 5
                  documents and upload the remaining ones later on your tracking
                  page.
                </span>
              </div>
            )}
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Step 4: Order Review & Confirmation
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Verify your business details, uploaded documents, and pricing
              before placing your order.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Business Details
                </h3>
                <dl className="mt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Business Name</dt>
                    <dd className="font-semibold text-slate-900">
                      {businessName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Type</dt>
                    <dd className="font-medium text-slate-900">{businessType}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">PAN</dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {panNumber}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">State</dt>
                    <dd className="font-medium text-slate-900">{stateName}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Applicant & Documents
                </h3>
                <dl className="mt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Applicant</dt>
                    <dd className="font-semibold text-slate-900">{fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Category</dt>
                    <dd className="font-medium text-slate-900">
                      {businessCategory}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Documents Attached</dt>
                    <dd className="font-semibold text-blue-700">
                      {uploadedCount} / 5
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">
                  Assisted GST Registration (CA / GSTP Review)
                </span>
                <span className="font-semibold text-slate-900">
                  {formatCurrency(config.servicePrice)}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-sm font-bold text-slate-900">
                <span>Total Illustrative Fee</span>
                <span>{formatCurrency(config.servicePrice)}</span>
              </div>
            </div>

            <label className="mt-5 flex items-start gap-2.5 text-xs text-slate-600">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              <span>
                I confirm that this is an interactive prototype demo stored in
                LocalStorage, and I understand that GST registration timelines
                are illustrative and subject to document completeness and
                government portal processing.
              </span>
            </label>
            {errors.terms && (
              <p className="mt-1.5 text-xs text-rose-600">{errors.terms}</p>
            )}
          </div>
        )}

        {step === 5 && createdOrderId && (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              Order Confirmed!
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Your demo GST registration order has been saved to LocalStorage.
            </p>
            <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 font-mono text-sm font-bold text-slate-900">
              <FileCheck2 className="h-4 w-4 text-blue-600" />
              {createdOrderId}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => router.push(`/track/${createdOrderId}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Go to Live Order Tracking
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                View Customer Dashboard
              </button>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        {step < 5 && (
          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={uploadingKey !== null}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {uploadingKey ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmOrder}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-6 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-800"
              >
                Confirm & Place Demo Order
                <CheckCircle2 className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
