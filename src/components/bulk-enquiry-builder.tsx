"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, ClipboardList, RotateCcw } from "lucide-react";
import { whatsappHref } from "@/lib/site";

const initial = { buyer: "", business: "", product: "Stainless steel scrubbers", quantity: "", packaging: "Standard packaging", custom: "", destination: "", notes: "" };

export function BulkEnquiryBuilder() {
  const [values, setValues] = useState(initial);
  const [copied, setCopied] = useState(false);
  const update = (key: keyof typeof initial, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const message = useMemo(() => [
    "Hello TINKAAZ, I would like to discuss a bulk business enquiry.",
    `Contact person: ${values.buyer || "Not provided"}`,
    `Business / company: ${values.business || "Not provided"}`,
    `Requirement: ${values.product}`,
    `Estimated quantity: ${values.quantity || "To be discussed"}`,
    `Packaging: ${values.packaging}`,
    values.custom ? `Custom packaging details: ${values.custom}` : "",
    values.destination ? `Delivery destination: ${values.destination}` : "",
    values.notes ? `Additional details: ${values.notes}` : "",
    "Please contact me to discuss specifications, availability, MOQ and quotation.",
  ].filter(Boolean).join("\n"), [values]);
  const href = whatsappHref(message);
  return (
    <div className="bulk-builder">
      <div className="builder-form-panel">
        <div className="builder-heading"><span className="builder-icon"><ClipboardList size={20}/></span><div><span className="eyebrow">Your buying brief</span><h2>Build your enquiry</h2></div></div>
        <div className="builder-fields">
          <label className="form-field"><span>Your name</span><input value={values.buyer} onChange={(e) => update("buyer", e.target.value)} placeholder="Name" autoComplete="name"/></label>
          <label className="form-field"><span>Business / company</span><input value={values.business} onChange={(e) => update("business", e.target.value)} placeholder="Company name" autoComplete="organization"/></label>
          <label className="form-field"><span>What are you looking for?</span><select value={values.product} onChange={(e) => update("product", e.target.value)}><option>Stainless steel scrubbers</option><option>Customized packaging solutions</option><option>Private-label / branded packaging</option><option>Product supply + packaging</option><option>Other business enquiry</option></select></label>
          <label className="form-field"><span>Estimated order quantity</span><input value={values.quantity} onChange={(e) => update("quantity", e.target.value)} placeholder="e.g. 5,000 pieces / To be discussed"/></label>
          <label className="form-field"><span>Packaging preference</span><select value={values.packaging} onChange={(e) => update("packaging", e.target.value)}><option>Standard packaging</option><option>Custom printed packaging</option><option>Private label / own brand</option><option>Bulk packaging</option><option>Need guidance</option></select></label>
          <label className="form-field"><span>Delivery destination <small>optional</small></span><input value={values.destination} onChange={(e) => update("destination", e.target.value)} placeholder="City, state"/></label>
          <label className="form-field form-field-wide"><span>Customisation details <small>optional</small></span><input value={values.custom} onChange={(e) => update("custom", e.target.value)} placeholder="Branding, pack size, design or other requirements"/></label>
          <label className="form-field form-field-wide"><span>Additional notes <small>optional</small></span><textarea rows={4} value={values.notes} onChange={(e) => update("notes", e.target.value)} placeholder="Share specifications, timelines or questions"/></label>
        </div>
        <button className="calculator-reset" type="button" onClick={() => setValues(initial)}><RotateCcw size={14}/> Clear enquiry</button>
      </div>
      <aside className="builder-summary">
        <span className="eyebrow eyebrow-light">Enquiry summary</span>
        <h3>One clear brief.<br/><em>A better conversation.</em></h3>
        <p>Your details will be formatted into a WhatsApp message for the TINKAAZ team. Nothing is submitted or stored by this website.</p>
        <div className="builder-summary-lines"><div><span>Requirement</span><strong>{values.product}</strong></div><div><span>Quantity</span><strong>{values.quantity || "To be discussed"}</strong></div><div><span>Packaging</span><strong>{values.packaging}</strong></div><div><span>Destination</span><strong>{values.destination || "Not specified"}</strong></div></div>
        <a className="button button-light builder-submit" href={href} target="_blank" rel="noreferrer">Continue on WhatsApp <ArrowUpRight size={16}/></a>
        <small className="builder-privacy">Please review the message in WhatsApp and send it to complete your enquiry.</small>
      </aside>
    </div>
  );
}
