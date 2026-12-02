"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Check, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { site, whatsappHref } from "@/lib/site";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  company: z.string().trim().max(100, "Please keep this under 100 characters."),
  phone: z.string().trim().refine(
    (value) => {
      if (!/^[+\d\s()-]+$/.test(value)) return false;
      const digits = value.replace(/\D/g, "");
      return digits.length >= 8 && digits.length <= 15;
    },
    "Enter a valid phone number.",
  ),
  interest: z.string().min(1, "Please choose what you are enquiring about."),
  message: z.string().trim().min(10, "Please add a little more detail.").max(1000),
});

type EnquiryValues = z.infer<typeof enquirySchema>;
type EnquiryFormProps = {
  initialInterest?: string;
  compact?: boolean;
};

export function EnquiryForm({
  initialInterest = "",
  compact = false,
}: EnquiryFormProps) {
  const [whatsappMessage, setWhatsappMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      interest: initialInterest,
      message: "",
    },
  });

  function prepareEnquiry(values: EnquiryValues) {
    const message = [
      "Hello TINKAAZ, I would like to make a business enquiry.",
      "",
      `Name: ${values.name}`,
      values.company ? `Company: ${values.company}` : "",
      `Phone: ${values.phone}`,
      `Interest: ${values.interest}`,
      `Message: ${values.message}`,
      `Location: ${site.location}`,
    ]
      .filter(Boolean)
      .join("\n");

    setWhatsappMessage(message);
  }

  return (
    <form
      className={`enquiry-form${compact ? " enquiry-form-compact" : ""}`}
      onSubmit={handleSubmit(prepareEnquiry)}
      onChange={() => setWhatsappMessage("")}
      noValidate
    >
      <div className="form-grid">
        <label className="form-field">
          <span>Name <span aria-hidden="true">*</span></span>
          <input autoComplete="name" {...register("name")} aria-invalid={Boolean(errors.name)} />
          {errors.name ? <small role="alert">{errors.name.message}</small> : null}
        </label>
        <label className="form-field">
          <span>Company <span className="optional">(optional)</span></span>
          <input autoComplete="organization" {...register("company")} aria-invalid={Boolean(errors.company)} />
          {errors.company ? <small role="alert">{errors.company.message}</small> : null}
        </label>
        <label className="form-field">
          <span>Phone number <span aria-hidden="true">*</span></span>
          <input
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            {...register("phone")}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <small role="alert">{errors.phone.message}</small> : null}
        </label>
        <label className="form-field">
          <span>What are you looking for? <span aria-hidden="true">*</span></span>
          <select {...register("interest")} aria-invalid={Boolean(errors.interest)}>
            <option value="">Select an enquiry type</option>
            <option value="Stainless steel scrubbers">Stainless steel scrubbers</option>
            <option value="Customized packaging">Customized packaging</option>
            <option value="Wholesale / bulk supply">Wholesale / bulk supply</option>
            <option value="Distributor enquiry">Distributor enquiry</option>
            <option value="Other business enquiry">Other business enquiry</option>
          </select>
          {errors.interest ? <small role="alert">{errors.interest.message}</small> : null}
        </label>
        <label className="form-field form-field-wide">
          <span>Tell us a little more <span aria-hidden="true">*</span></span>
          <textarea
            rows={compact ? 3 : 4}
            placeholder="Share the product, packaging or supply details you would like to discuss."
            {...register("message")}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message ? <small role="alert">{errors.message.message}</small> : null}
        </label>
      </div>
      <div className="form-submit-row">
        <button className="button button-dark" type="submit" disabled={isSubmitting}>
          <Send size={15} aria-hidden="true" />
          Prepare WhatsApp enquiry
        </button>
        <span className="form-privacy">Your details are used only to prepare this enquiry.</span>
      </div>
      {whatsappMessage ? (
        <div className="form-ready" role="status" aria-live="polite">
          <span className="form-ready-icon"><Check size={16} aria-hidden="true" /></span>
          <div>
            <strong>Your message is ready.</strong>
            <p>It has not been sent. Continue to WhatsApp to review and send it.</p>
            <a href={whatsappHref(whatsappMessage)} target="_blank" rel="noreferrer">
              Continue to WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}
    </form>
  );
}
