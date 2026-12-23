"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { WhatsappButton } from "@/components/ui/WhatsappButton";
import { trackSeoEvent } from "@/components/analytics/GoogleAnalytics";

interface EnquiryFormProps {
  whatsappNumber: string;
  propertyId?: string | null;
  propertyCode?: string | null;
  propertyTitle?: string | null;
  defaultType?: "property" | "site_visit" | "general";
  sourcePage: string;
  compact?: boolean;
}

export function EnquiryForm({
  whatsappNumber,
  propertyId = null,
  propertyCode = null,
  propertyTitle = null,
  defaultType = "general",
  sourcePage,
  compact = false,
}: EnquiryFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState<"property" | "site_visit" | "general">(
    defaultType
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState(
    propertyCode
      ? `Interested in Property ID ${propertyCode}. Please share available details and site visit slots.`
      : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          property_id: propertyId,
          property_code: propertyCode,
          property_title: propertyTitle,
          customer_name: customerName,
          phone_number: phoneNumber,
          email: email || null,
          enquiry_type: enquiryType,
          preferred_date: preferredDate || null,
          message,
          source_page: sourcePage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit enquiry. Please check your details.");
        return;
      }
      setReferenceCode(data.reference_code);
      trackSeoEvent("enquiry_submit", {
        enquiry_type: enquiryType,
        property_code: propertyCode || "general",
        source_page: sourcePage,
      });
      setCustomerName("");
      setPhoneNumber("");
      setEmail("");
      setPreferredDate("");
    } catch {
      setError("Network error while sending your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceCode) {
    return (
      <div className="border border-success/40 bg-success/5 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-success uppercase">
              Enquiry Recorded
            </p>
            <h3 className="mt-1 font-display text-xl text-forest">
              Thank you — Reference {referenceCode}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
              Your enquiry has been securely saved for our consultancy team. For an
              immediate conversation, you may continue directly on WhatsApp.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <WhatsappButton
                whatsappNumber={whatsappNumber}
                propertyCode={propertyCode}
                propertyTitle={propertyTitle}
                variant="primary"
                label="Continue on WhatsApp"
              />
              <button
                type="button"
                onClick={() => setReferenceCode(null)}
                className="border border-rule px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-forest uppercase hover:bg-parchment"
              >
                Send Another
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label
          htmlFor={`enq-name-${sourcePage}`}
          className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase"
        >
          Full Name *
        </label>
        <input
          id={`enq-name-${sourcePage}`}
          type="text"
          required
          minLength={2}
          autoComplete="name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Your full name"
          className="ag-input mt-1.5 w-full border border-rule bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
        />
        <span className="ag-error-msg">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Please enter at least 2 characters.
        </span>
      </div>

      <div>
        <label
          htmlFor={`enq-phone-${sourcePage}`}
          className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase"
        >
          Mobile / WhatsApp Number *
        </label>
        <input
          id={`enq-phone-${sourcePage}`}
          type="tel"
          required
          pattern="[+0-9\s-]{7,20}"
          autoComplete="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="+91 98XXXXXXXX"
          className="ag-input mt-1.5 w-full border border-rule bg-ivory px-3.5 py-2.5 text-sm text-charcoal tabular-nums focus:border-forest focus:outline-none"
        />
        <span className="ag-error-msg">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Enter a valid phone number.
        </span>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`enq-email-${sourcePage}`}
              className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase"
            >
              Email (Optional)
            </label>
            <input
              id={`enq-email-${sourcePage}`}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="ag-input mt-1.5 w-full border border-rule bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor={`enq-type-${sourcePage}`}
              className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase"
            >
              Enquiry Type
            </label>
            <select
              id={`enq-type-${sourcePage}`}
              value={enquiryType}
              onChange={(e) =>
                setEnquiryType(e.target.value as "property" | "site_visit" | "general")
              }
              className="mt-1.5 w-full border border-rule bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
            >
              <option value="site_visit">Site Visit Request</option>
              <option value="property">Property Details</option>
              <option value="general">General Consultation</option>
            </select>
          </div>
        </div>
      )}

      {(enquiryType === "site_visit" || compact) && (
        <div>
          <label
            htmlFor={`enq-date-${sourcePage}`}
            className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase"
          >
            Preferred Site Visit Date (Optional)
          </label>
          <input
            id={`enq-date-${sourcePage}`}
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1.5 w-full border border-rule bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
          />
        </div>
      )}

      <div>
        <label
          htmlFor={`enq-msg-${sourcePage}`}
          className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase"
        >
          Message
        </label>
        <textarea
          id={`enq-msg-${sourcePage}`}
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your requirements, preferred Konkan villages, or questions..."
          className="mt-1.5 w-full border border-rule bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 border border-danger/30 bg-danger/5 px-3.5 py-2.5 text-xs text-danger"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-col gap-2.5 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-forest px-5 py-3 text-[11px] font-medium tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-forest-soft disabled:opacity-60"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{submitting ? "Sending Enquiry..." : "Request Details & Site Visit"}</span>
        </button>

        <WhatsappButton
          whatsappNumber={whatsappNumber}
          propertyCode={propertyCode}
          propertyTitle={propertyTitle}
          label="Enquire on WhatsApp"
          className="w-full"
        />
      </div>

      <p className="text-[11px] leading-relaxed text-muted">
        Your contact information is kept strictly private inside our consultancy
        desk and never displayed publicly.
      </p>
    </form>
  );
}
