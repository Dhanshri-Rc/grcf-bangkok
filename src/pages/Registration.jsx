import { useRef, useState } from "react";
import {
  UserRound,
  MapPin,
  GraduationCap,
  CalendarDays,
  ClipboardList,
  FileText,
  UploadCloud,
  CheckCircle2,
  X,
  Send,
  Loader2,
  Mail,
  Phone,
  Building2,
  Users,
  Shirt,
  Info,
  CreditCard,
  Wallet,
  ShieldCheck,
} from "lucide-react";

import { PageHero, Heading, Reveal } from "../components/Shared";
import EnquiryForm from "../components/EnquiryForm";
import { event } from "../data/conference";

/* ================= FORM STYLES ================= */

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-navy outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-teal focus:ring-2 focus:ring-teal/10";

const labelClass = "mb-2 block text-sm font-semibold text-navy";

/* ================= REUSABLE COMPONENTS ================= */

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  ...props
}) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>

      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className={inputClass}
        {...props}
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  required = false,
  ...props
}) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>

      <select
        name={name}
        required={required}
        className={inputClass}
        {...(props.value === undefined ? { defaultValue: "" } : {})}
        {...props}
      >
        <option value="" disabled>
          Please select
        </option>

        {options.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function FormSection({ icon: Icon, title, children }) {
  return (
    <section className="border-b border-slate-200 px-5 py-7 last:border-b-0 sm:px-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
          <Icon size={21} />
        </div>

        <h2 className="font-display text-xl font-bold text-navy">
          {title}
        </h2>
      </div>

      {children}
    </section>
  );
}

function RadioGroup({ label, name, options, required = false }) {
  return (
    <fieldset>
      <legend className={labelClass}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </legend>

      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm transition hover:border-teal hover:bg-teal/5"
          >
            <input
              type="radio"
              name={name}
              value={option}
              required={required}
              className="h-4 w-4 accent-teal"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/* ================= REGISTRATION FORM ================= */

function RegistrationForm() {
  const [registrationType, setRegistrationType] = useState("Personal");
  const [participation, setParticipation] = useState("");
  const [files, setFiles] = useState([]);
  const [fileError, setFileError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [registrationId, setRegistrationId] = useState("");

  const fileInputRef = useRef(null);

  const isPresenter =
    participation === "Oral Presenter" ||
    participation === "Poster Presenter";

  /* ================= FILE UPLOAD ================= */

  function handleFiles(incomingFiles) {
    const allowedExtensions = [
      "pdf",
      "doc",
      "docx",
      "jpg",
      "jpeg",
      "png",
    ];

    const selected = Array.from(incomingFiles);
    const updatedFiles = [...files];

    setFileError("");

    for (const file of selected) {
      const extension = file.name.split(".").pop().toLowerCase();

      if (!allowedExtensions.includes(extension)) {
        setFileError("Only PDF, DOC, DOCX, JPG and PNG files are allowed.");
        continue;
      }

      if (file.size > 10 * 1024 * 1024) {
        setFileError("Each file must be smaller than or equal to 10 MB.");
        continue;
      }

      if (
        updatedFiles.some(
          (item) => item.name === file.name && item.size === file.size
        )
      ) {
        continue;
      }

      if (updatedFiles.length >= 3) {
        setFileError("You can upload a maximum of 3 files.");
        break;
      }

      updatedFiles.push(file);
    }

    setFiles(updatedFiles);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function removeFile(index) {
    setFiles((previous) => previous.filter((_, i) => i !== index));
    setFileError("");
  }

  /* ================= FORM SUBMISSION ================= */

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    setError("");
    setRegistrationId("");

    const apiUrl = import.meta.env.VITE_REGISTRATION_API_URL;

    if (!apiUrl) {
      setError(
        "Registration service is currently unavailable. Please contact the conference secretariat."
      );
      return;
    }

    formData.set(
      "fullName",
      `${formData.get("firstName")} ${formData.get("lastName")}`
    );

    files.forEach((file) => {
      formData.append("relatedFiles", file);
    });

    setLoading(true);

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.registrationId) {
        throw new Error(
          result.message || "Unable to submit your registration."
        );
      }

      setRegistrationId(result.registrationId);

      form.reset();
      setFiles([]);
      setParticipation("");
      setRegistrationType("Personal");
      setFileError("");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">

      {/* ================= FORM HEADER ================= */}

      <div className="border-b border-slate-100 bg-navy px-5 py-7 text-white sm:px-8">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">
          Conference Registration
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-white/75">
          Complete the information below to register for the
          international conference in Bangkok.
        </p>

        <p className="mt-3 text-xs text-gold">
          Fields marked with * are required.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <fieldset disabled={loading} className="min-w-0">

          {/* ================= PERSONAL DETAILS ================= */}

          <FormSection icon={UserRound} title="Personal information">
            <div className="grid gap-5 sm:grid-cols-2">
              <SelectField
                label="Title"
                name="title"
                options={[
                  "Mr.",
                  "Ms.",
                  "Mrs.",
                  "Dr.",
                  "Prof.",
                  "Assoc. Prof.",
                  "Asst. Prof.",
                  "Other",
                ]}
                required
              />

              <div className="hidden sm:block" />

              <Field
                label="First name"
                name="firstName"
                placeholder="Enter first name"
                autoComplete="given-name"
                required
              />

              <Field
                label="Last name"
                name="lastName"
                placeholder="Enter last name"
                autoComplete="family-name"
                required
              />

              <Field
                label="Email address"
                name="email"
                type="email"
                placeholder="example@email.com"
                autoComplete="email"
                required
              />

              <Field
                label="Phone / WhatsApp number"
                name="phone"
                type="tel"
                placeholder="+91 98765 43210"
                autoComplete="tel"
                required
              />
            </div>
          </FormSection>

          {/* ================= ADDRESS ================= */}

          <FormSection icon={MapPin} title="Address details">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field
                  label="Street address"
                  name="streetAddress"
                  placeholder="Enter street address"
                  autoComplete="address-line1"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <Field
                  label="Street address line 2"
                  name="addressLine2"
                  placeholder="Apartment, building or landmark (optional)"
                  autoComplete="address-line2"
                />
              </div>

              <Field
                label="City"
                name="city"
                placeholder="Enter city"
                required
              />

              <Field
                label="State / Province"
                name="state"
                placeholder="Enter state or province"
                required
              />

              <Field
                label="Postal / ZIP code"
                name="postalCode"
                placeholder="Enter postal code"
                autoComplete="postal-code"
                required
              />

              <Field
                label="Country"
                name="country"
                placeholder="Enter or select country"
                list="countries-list"
                autoComplete="country-name"
                required
              />

              <datalist id="countries-list">
                {[
                  "India",
                  "Thailand",
                  "Malaysia",
                  "Philippines",
                  "Indonesia",
                  "Singapore",
                  "Vietnam",
                  "Nepal",
                  "Bangladesh",
                  "Sri Lanka",
                  "Japan",
                  "China",
                  "South Korea",
                  "Australia",
                  "United Kingdom",
                  "United States",
                  "Canada",
                  "United Arab Emirates",
                  "Saudi Arabia",
                  "Germany",
                  "France",
                  "South Africa",
                ].map((country) => (
                  <option key={country} value={country} />
                ))}
              </datalist>
            </div>
          </FormSection>

          {/* ================= ACADEMIC DETAILS ================= */}

          <FormSection
            icon={GraduationCap}
            title="Academic & professional information"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field
                  label="University / Institution / Organization"
                  name="organization"
                  placeholder="Enter institution or organization name"
                  required
                />
              </div>

              <Field
                label="Department"
                name="department"
                placeholder="Enter department name"
              />

              <Field
                label="Designation"
                name="designation"
                placeholder="Enter your designation"
                required
              />

              <SelectField
                label="Participant category"
                name="category"
                options={[
                  "Undergraduate Student",
                  "Postgraduate Student",
                  "Research Scholar / Ph.D.",
                  "Faculty Member",
                  "Academician",
                  "Industry Professional",
                  "Independent Researcher",
                  "Other",
                ]}
                required
              />

              <SelectField
                label="Research area"
                name="researchArea"
                options={[
                  "Management & Global Business",
                  "Humanities & Social Sciences",
                  "Law & Governance",
                  "Science & Innovation",
                  "Engineering & Technology",
                  "Artificial Intelligence & Data Science",
                  "Education & Interdisciplinary Studies",
                  "Other",
                ]}
                required
              />
            </div>
          </FormSection>

      

          {/* ================= REGISTRATION FEE & PAYMENT ================= */}

          <FormSection icon={CreditCard} title="Registration fee & payment">
            <p className="mb-5 text-sm leading-relaxed text-slate-600">
              Select your registration category. Applicable fees and payment
              instructions will be communicated by the conference secretariat.
            </p>

            <div className="space-y-4">
              {[
                {
                  value: "Personal",
                  title: "Conference Registration Fee (Personal)",
                  description: "For individual researchers, academicians and delegates.",
                  icon: UserRound,
                },
                {
                  value: "Corporate",
                  title: "Conference Registration Fee (Corporate)",
                  description: "For organizations, institutions and group participants.",
                  icon: Building2,
                },
              ].map(({ value, title, description, icon: Icon }) => (
                <label
                  key={value}
                  className={`block cursor-pointer rounded-xl border p-4 transition-all duration-300 hover:border-teal sm:p-5 ${
                    registrationType === value
                      ? "border-teal bg-teal/5 ring-1 ring-teal"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3 sm:items-center sm:gap-4">
                    <input
                      type="radio"
                      name="registrationType"
                      value={value}
                      checked={registrationType === value}
                      onChange={(e) => setRegistrationType(e.target.value)}
                      className="mt-1 h-4 w-4 shrink-0 accent-teal sm:mt-0"
                      required
                    />

                    <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal sm:flex">
                      <Icon size={23} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-navy">{title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {description}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-teal">
                        Fee to be announced
                      </p>
                    </div>
                  </div>
                </label>
              ))}
            </div>

            {registrationType === "Corporate" ? (
              <div className="mt-5 rounded-lg border border-slate-200 bg-cream p-4">
                <SelectField
                  label="Number of participants"
                  name="participantCount"
                  options={Array.from({ length: 20 }, (_, index) => String(index + 1))}
                  defaultValue="1"
                  required
                />
                <p className="mt-2 text-xs text-slate-500">
                  Select the total number of participants from your organization.
                </p>
              </div>
            ) : (
              <input type="hidden" name="participantCount" value="1" />
            )}

            {/* Preferred Payment Method */}

            <div className="mt-6">
              <div className="mb-4 flex items-center gap-2">
                <Wallet size={19} className="text-teal" />
                <h3 className="text-sm font-bold text-navy">
                  Preferred payment method
                </h3>
              </div>

              <SelectField
                label="Payment method"
                name="paymentMethod"
                options={[
                  "Online Payment (if available)",
                  "Bank Transfer (if available)",
                  "International Payment (if available)",
                  "Decide Later",
                ]}
                required
              />
              <p className="mt-2 text-xs text-slate-500">
                Available payment methods will be confirmed by the organizers.
              </p>
            </div>

            {/* Payment Summary */}

            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
              <div className="bg-navy px-5 py-4">
                <h3 className="flex items-center gap-2 font-semibold text-white">
                  <ClipboardList size={19} className="text-gold" />
                  Payment Summary
                </h3>
              </div>

              <div className="space-y-4 bg-cream p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-slate-600">Registration category</span>
                  <span className="font-semibold text-navy">{registrationType}</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-slate-600">Registration fee</span>
                  <span className="font-semibold text-navy">To be announced</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-slate-600">Payment status</span>
                  <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-navy">
                    Awaiting Payment Instructions
                  </span>
                </div>

                <div className="border-t border-slate-300" />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-navy">
                    Total payable
                  </span>
                  <span className="text-sm font-bold text-teal sm:text-base">
                    To be announced
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-lg border-l-4 border-gold bg-cream p-4">
              <ShieldCheck size={23} className="mt-0.5 shrink-0 text-teal" />
              <div>
                <h4 className="text-sm font-bold text-navy">
                  Important payment information
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  No payment is collected through this form. Official fees and
                  payment instructions will be shared by the conference
                  secretariat. Please use only authorized payment channels.
                </p>
              </div>
            </div>
          </FormSection>

          {/* ================= PAPER DETAILS ================= */}

          {isPresenter && (
            <FormSection icon={FileText} title="Research paper details">
              <div className="space-y-5">
                <Field
                  label="Paper title"
                  name="paperTitle"
                  placeholder="Enter your research paper title"
                  required
                />

                <Field
                  label="Co-author names"
                  name="coAuthors"
                  placeholder="Enter co-author names, if applicable"
                />

                <Field
                  label="Keywords"
                  name="keywords"
                  placeholder="Enter comma-separated keywords"
                />

                <label className="block">
                  <span className={labelClass}>
                    Abstract
                    <span className="ml-1 text-red-500">*</span>
                  </span>

                  <textarea
                    name="abstract"
                    rows={5}
                    required
                    placeholder="Enter a brief abstract of your research paper"
                    className={`${inputClass} resize-y`}
                  />
                </label>
              </div>
            </FormSection>
          )}

       

          {/* ================= ADDITIONAL REQUIREMENTS ================= */}

          <FormSection
            icon={Building2}
            title="Additional requirements"
          >
            <div className="space-y-6">
              <RadioGroup
                label="Do you require accommodation assistance?"
                name="accommodation"
                options={["Yes", "No"]}
                required
              />

              <RadioGroup
                label="Do you require an invitation letter?"
                name="invitationLetter"
                options={["Yes", "No"]}
                required
              />

              <label className="block">
                <span className={labelClass}>
                  Additional information / special requirements
                </span>

                <textarea
                  name="message"
                  rows={4}
                  className={`${inputClass} resize-y`}
                  placeholder="Enter any additional information or special requirements..."
                />
              </label>
            </div>
          </FormSection>

          {/* ================= RELATED FILES ================= */}

          <FormSection icon={UploadCloud} title="Related files">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                if (!loading) setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);

                if (!loading) {
                  handleFiles(e.dataTransfer.files);
                }
              }}
              className={`rounded-xl border-2 border-dashed p-8 text-center transition-all duration-300 ${
                dragging
                  ? "border-teal bg-teal/10"
                  : "border-slate-300 bg-slate-50 hover:border-teal hover:bg-teal/5"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal/10 text-teal">
                <UploadCloud size={27} />
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="font-bold text-teal transition hover:text-navy hover:underline"
              >
                Browse Files
              </button>

              <p className="mt-2 text-sm text-slate-500">
                or drag and drop files here
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                PDF, DOC, DOCX, JPG, PNG
                <br />
                Maximum 3 files, up to 10 MB each
              </p>
            </div>

            {fileError && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {fileError}
              </p>
            )}

            {files.length > 0 && (
              <div className="mt-4 space-y-3">
                {files.map((file, index) => (
                  <div
                    key={`${file.name}-${file.size}-${index}`}
                    className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
                  >
                    <FileText
                      size={22}
                      className="shrink-0 text-teal"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-navy">
                        {file.name}
                      </p>

                      <p className="text-xs text-slate-500">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>

                    <button
                      type="button"
                      aria-label={`Remove ${file.name}`}
                      onClick={() => removeFile(index)}
                      className="rounded-full p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <X size={17} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </FormSection>

          {/* ================= DECLARATION ================= */}

          <FormSection icon={CheckCircle2} title="Declaration & consent">
            <div className="space-y-4">
              <details className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <summary className="cursor-pointer text-sm font-semibold text-teal">
                  Registration terms
                </summary>

                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
                  <li>
                    All information provided must be accurate.
                  </li>
                  <li>
                    Registration and participation are subject to
                    confirmation by the conference organizers.
                  </li>
                  <li>
                    Submission of this form does not confirm a
                    reservation or payment.
                  </li>
                  <li>
                    Uploaded documents must be relevant to the conference.
                  </li>
                </ul>
              </details>

              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-600">
                <input
                  type="checkbox"
                  name="termsAccepted"
                  value="yes"
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-teal"
                />

                <span>
                  I have read and agree to the registration terms.
                  <span className="ml-1 text-red-500">*</span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-600">
                <input
                  type="checkbox"
                  name="consentAccepted"
                  value="yes"
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-teal"
                />

                <span>
                  I consent to the organizers using my submitted
                  information to process my registration and
                  communicate conference-related updates.
                  <span className="ml-1 text-red-500">*</span>
                </span>
              </label>
            </div>
          </FormSection>

          {/* ================= SUBMIT ================= */}

          <div className="bg-cream px-5 py-7 sm:px-8">
            {error && (
              <div
                role="alert"
                className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {registrationId && (
              <div
                role="status"
                className="mb-5 flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800"
              >
                <CheckCircle2 size={24} className="shrink-0" />

                <div>
                  <p className="font-bold">
                    Registration submitted successfully!
                  </p>

                  <p className="mt-1 text-sm">
                    Registration reference: {registrationId}
                  </p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-lg bg-teal px-7 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Registration
                  <Send size={18} />
                </>
              )}
            </button>

            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Your registration is subject to confirmation by the
              conference secretariat.
            </p>
          </div>
        </fieldset>
      </form>
    </div>
  );
}

/* ================= MAIN REGISTRATION PAGE ================= */

export default function Registration({ paper = false }) {
  return (
    <>
      <PageHero
        title={paper ? "Paper submission enquiry" : "Conference Registration"}
        subtitle={
          paper
            ? "Get in touch with the secretariat regarding your research contribution."
            : "Join an international community of researchers, academicians and industry professionals in Bangkok."
        }
        backgroundImage={`${import.meta.env.BASE_URL}assets/images/registration.webp`}
      />

      <section className="section bg-cream">
        <div className="shell grid items-start gap-8 lg:grid-cols-[0.8fr_1.6fr] xl:gap-12">

          {/* ================= LEFT SIDEBAR ================= */}

          <aside className="space-y-6 lg:sticky lg:top-28">
            <Reveal>
              <Heading
                label={paper ? "For authors" : "For delegates"}
                title={
                  paper
                    ? "Discuss your manuscript"
                    : "Join us in Bangkok"
                }
              >
                {paper
                  ? "Connect with the conference secretariat regarding your research contribution."
                  : "Be part of an international platform for academic excellence, interdisciplinary research and professional collaboration."}
              </Heading>
            </Reveal>

            {/* Conference Information */}

            <Reveal className="overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-8">
              <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-gold">
                Conference Information
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <CalendarDays
                    size={24}
                    className="shrink-0 text-gold"
                  />

                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/60">
                      Conference dates
                    </p>

                    <p className="mt-1 font-semibold">
                      {event.dates}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="flex items-start gap-4">
                  <MapPin
                    size={24}
                    className="shrink-0 text-gold"
                  />

                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/60">
                      Conference venue
                    </p>

                    <p className="mt-1 font-semibold">
                      {event.venue}
                    </p>

                    <p className="mt-1 text-sm text-white/70">
                      {event.city}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Why Participate */}

            <Reveal className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="mb-5 font-display text-xl font-bold text-navy">
                Why participate?
              </h3>

              <div className="space-y-4">
                {[
                  "Connect with international researchers and academicians.",
                  "Present your research and exchange innovative ideas.",
                  "Explore interdisciplinary research opportunities.",
                  "Build professional and academic collaborations.",
                  "Engage in discussions on emerging global challenges.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-600"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-teal"
                    />

                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Contact Information */}

            <Reveal className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-xl font-bold text-navy">
                Need assistance?
              </h3>

              <p className="mb-5 mt-2 text-sm text-slate-600">
                Contact our conference secretariat for registration
                and participation enquiries.
              </p>

              <div className="space-y-4">
                <a
                  href={`mailto:${event.email}`}
                  className="flex items-start gap-3 text-sm text-slate-600 transition hover:text-teal"
                >
                  <Mail
                    size={19}
                    className="shrink-0 text-teal"
                  />

                  <span className="min-w-0 break-all">
                    {event.email}
                  </span>
                </a>

                <a
                  href={`tel:${String(event.phone || "").replace(
                    /[^\d+]/g,
                    ""
                  )}`}
                  className="flex items-center gap-3 text-sm text-slate-600 transition hover:text-teal"
                >
                  <Phone
                    size={19}
                    className="shrink-0 text-teal"
                  />

                  {event.phone}
                </a>
              </div>
            </Reveal>

            {/* Important Information */}

            <div className="flex items-start gap-3 rounded-lg border-l-4 border-gold bg-white p-4 text-sm leading-relaxed text-slate-600">
              <Info size={20} className="shrink-0 text-teal" />

              <p>
                {paper
                  ? "Official manuscript submission guidelines and deadlines are subject to confirmation."
                  : "Participation arrangements and registration confirmation will be communicated by the conference organizers."}
              </p>
            </div>
          </aside>

          {/* ================= RIGHT SIDE FORM ================= */}

          <Reveal className="min-w-0" delay={0.1}>
            {paper ? (
              <EnquiryForm type="paper" />
            ) : (
              <RegistrationForm />
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}