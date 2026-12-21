import { useState } from "react";
import {
  UserRound,
  GraduationCap,
  CalendarDays,
  FileText,
  CheckCircle2,
  Send,
  Loader2,
  ClipboardList,
} from "lucide-react";
import { tracks } from "../data/conference";

function FormSection({ icon: Icon, title, description, children }) {
  return (
    <section className="border-b border-slate-200 pb-8 last:border-b-0">
      <div className="mb-6 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
          <Icon size={22} />
        </div>

        <div>
          <h3 className="text-lg font-bold text-navy">
            {title}
          </h3>

          {description && (
            <p className="mt-1 text-sm text-slate-500">
              {description}
            </p>
          )}
        </div>
      </div>

      {children}
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}) {
  return (
    <label className="block min-w-0">
      <span className="formlabel">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        maxLength={200}
        className="field"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  required = false,
  onChange,
}) {
  return (
    <label className="block">
      <span className="formlabel">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>

      <select
        name={name}
        className="field"
        required={required}
        defaultValue=""
        onChange={onChange}
      >
        <option value="" disabled>
          Select {label.toLowerCase()}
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

export default function RegistrationForm() {
  const [participation, setParticipation] = useState("");
  const [loading, setLoading] = useState(false);
  const [registrationId, setRegistrationId] = useState("");
  const [error, setError] = useState("");

  const apiUrl = import.meta.env.VITE_REGISTRATION_API_URL;

  const isAuthor =
    participation === "Oral Presenter" ||
    participation === "Poster Presenter";

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    setError("");
    setRegistrationId("");

    if (!apiUrl) {
      setError("The registration service is not yet configured.");
      return;
    }

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    setLoading(true);

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.registrationId) {
        throw new Error(
          result.message || "Registration could not be submitted."
        );
      }

      setRegistrationId(result.registrationId);
      form.reset();
      setParticipation("");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">

      {/* Form Header */}
      <div className="border-b border-slate-200 bg-navy px-6 py-7 sm:px-8">
        <div className="mb-3 h-1 w-12 rounded-full bg-gold" />

        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Conference Registration
        </h2>

        <p className="mt-2 text-sm text-white/75">
          Complete the details below to register your interest
          in SIARE Bangkok 2027.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-8 p-5 sm:p-8"
      >

        {/* 01. Personal Information */}
        <FormSection
          icon={UserRound}
          title="Personal Information"
          description="Please enter your contact and personal details."
        >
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
                "Other",
              ]}
              required
            />

            <Field
              label="Full Name"
              name="fullName"
              placeholder="Enter your full name"
              required
            />

            <Field
              label="Email Address"
              name="email"
              type="email"
              placeholder="name@example.com"
              required
            />

            <Field
              label="Phone / WhatsApp Number"
              name="phone"
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              required
            />

            <Field
              label="Country"
              name="country"
              placeholder="Enter your country"
              required
            />

            <Field
              label="City"
              name="city"
              placeholder="Enter your city"
              required
            />

          </div>
        </FormSection>

        {/* 02. Academic Information */}
        <FormSection
          icon={GraduationCap}
          title="Academic & Professional Information"
          description="Provide your institutional and professional details."
        >
          <div className="grid gap-5 sm:grid-cols-2">

            <Field
              label="University / Organisation"
              name="organisation"
              placeholder="Institution name"
              required
            />

            <Field
              label="Department"
              name="department"
              placeholder="Department name"
              required
            />

            <Field
              label="Designation"
              name="designation"
              placeholder="Professor, researcher, student..."
              required
            />

            <SelectField
              label="Participant Category"
              name="category"
              options={[
                "Student",
                "Research Scholar",
                "Faculty Member",
                "Academician",
                "Industry Professional",
                "Independent Researcher",
                "Other",
              ]}
              required
            />

          </div>
        </FormSection>

        {/* 03. Participation Details */}
        <FormSection
          icon={CalendarDays}
          title="Conference Participation"
          description="Select your preferred participation category."
        >
          <div className="grid gap-5 sm:grid-cols-2">

            <SelectField
              label="Participation Type"
              name="participationType"
              options={[
                "Oral Presenter",
                "Poster Presenter",
                "Listener / Delegate",
              ]}
              onChange={(e) => setParticipation(e.target.value)}
              required
            />

            <SelectField
              label="Preferred Attendance"
              name="attendance"
              options={[
                "Physical Attendance",
                "Virtual Attendance - if available",
              ]}
              required
            />

            <div className="sm:col-span-2">
              <SelectField
                label="Research Area"
                name="researchArea"
                options={[
                  ...tracks.map((track) => track.title),
                  "Other",
                ]}
                required
              />
            </div>

          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Participation formats are subject to confirmation
            by the conference organisers.
          </p>
        </FormSection>

        {/* 04. Research Paper Details */}
        {isAuthor && (
          <FormSection
            icon={FileText}
            title="Research Paper Details"
            description="Provide information about your proposed research presentation."
          >
            <div className="space-y-5">

              <Field
                label="Research Paper Title"
                name="paperTitle"
                placeholder="Enter your research paper title"
                required
              />

              <Field
                label="Co-author Name(s)"
                name="coAuthors"
                placeholder="Enter co-author names, if applicable"
              />

              <Field
                label="Keywords"
                name="keywords"
                placeholder="Enter keywords separated by commas"
              />

              <label className="block">
                <span className="formlabel">
                  Abstract / Research Summary
                  <span className="ml-1 text-red-500">*</span>
                </span>

                <textarea
                  name="abstract"
                  rows={5}
                  maxLength={5000}
                  className="field resize-y"
                  placeholder="Provide a brief summary of your research..."
                  required
                />
              </label>

            </div>
          </FormSection>
        )}

        {/* 05. Additional Requirements */}
        <FormSection
          icon={ClipboardList}
          title="Additional Requirements"
          description="Let us know if you require further conference assistance."
        >
          <div className="grid gap-5 sm:grid-cols-2">

            <SelectField
              label="Accommodation Assistance"
              name="accommodation"
              options={["Yes", "No"]}
              required
            />

            <SelectField
              label="Invitation Letter Required"
              name="invitationLetter"
              options={["Yes", "No"]}
              required
            />

            <div className="sm:col-span-2">
              <label className="block">
                <span className="formlabel">
                  Additional Message
                </span>

                <textarea
                  name="message"
                  rows={4}
                  maxLength={2000}
                  className="field resize-y"
                  placeholder="Any additional information or enquiries..."
                />
              </label>
            </div>

          </div>
        </FormSection>

        {/* Registration Declaration */}
        <div className="rounded-xl border border-teal/15 bg-cream p-5">
          <h3 className="mb-4 font-semibold text-navy">
            Registration Declaration
          </h3>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="declaration"
              value="accepted"
              required
              className="mt-1 h-4 w-4 shrink-0 accent-teal"
            />

            <span className="text-sm leading-relaxed text-slate-600">
              I confirm that the information provided is accurate.
              I understand that participation is subject to organiser
              confirmation and that submitting this form does not
              constitute payment or a confirmed booking.
            </span>
          </label>

          <label className="mt-4 flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="consent"
              value="accepted"
              required
              className="mt-1 h-4 w-4 shrink-0 accent-teal"
            />

            <span className="text-sm leading-relaxed text-slate-600">
              I consent to the conference organisers using my
              submitted information to process my registration
              and communicate conference-related updates.
            </span>
          </label>
        </div>

        {/* Error Feedback */}
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Success Feedback */}
        {registrationId && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-5"
          >
            <CheckCircle2
              className="shrink-0 text-green-600"
              size={24}
            />

            <div>
              <h3 className="font-bold text-green-800">
                Registration Request Received
              </h3>

              <p className="mt-1 text-sm text-green-700">
                Your details have been submitted for organiser review.
              </p>

              <p className="mt-2 text-sm font-semibold text-green-800">
                Reference: {registrationId}
              </p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="flex min-h-[48px] w-full items-center justify-center gap-3 rounded-lg bg-navy px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Submitting Registration...
            </>
          ) : (
            <>
              Submit Registration
              <Send size={17} />
            </>
          )}
        </button>

        <p className="text-center text-xs text-slate-500">
          Fields marked with an asterisk (*) are mandatory.
        </p>

      </form>
    </div>
  );
}