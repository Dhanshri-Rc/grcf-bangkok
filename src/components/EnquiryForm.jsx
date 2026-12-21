import { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";
import { event, tracks } from "../data/conference";
export default function EnquiryForm({ type = "registration" }) {
  const isPaper = type === "paper";
  const isContact = type === "contact";
  const [data, setData] = useState({
    name: "",
    email: "",
    institution: "",
    country: "",
    category: "",
    title: "",
    track: "",
    message: "",
  });
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  function update(e) {
    setData({ ...data, [e.target.name]: e.target.value });
    setDraft(null);
    setCopied(false);
    setCopyError(false);
  }
  function submit(e) {
    e.preventDefault();
    const subject =
      (isPaper
        ? "Paper submission enquiry"
        : isContact
          ? "Conference enquiry"
          : "Registration enquiry") + " – SIARE Bangkok 2027";
    const body = [
      "Dear Conference Secretariat,",
      "",
      subject,
      "Name: " + data.name,
      "Email: " + data.email,
      "Institution: " + data.institution,
      "Country: " + data.country,
      ...(!isContact ? ["Participation category: " + data.category] : []),
      ...(isPaper
        ? ["Paper title: " + data.title, "Track: " + data.track]
        : []),
      "Message: " + data.message,
      "",
      "Kind regards,",
      data.name,
    ].join("\n");
    setDraft({ subject, body });
    setCopied(false);
    setCopyError(false);
  }
  const field = (name, label, required = true, type = "text") => (
    <label>
      <span className="formlabel">
        {label}
        {required ? " *" : ""}
      </span>
      <input
        className="field"
        name={name}
        value={data[name]}
        onChange={update}
        type={type}
        required={required}
      />
    </label>
  );
  return (
    <form
      onSubmit={submit}
      className="rounded-xl border bg-white p-5 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {field("name", "Full name")}
        {field("email", "Email address", true, "email")}
        {field("institution", "Institution / organisation", !isContact)}
        {field("country", "Country", !isContact)}
        {!isContact && (
          <label className="md:col-span-2">
            <span className="formlabel">Participation category *</span>
            <select
              name="category"
              className="field"
              required
              value={data.category}
              onChange={update}
            >
              <option value="">Select a category</option>
              {[
                "Research scholar / student",
                "Academic / faculty",
                "Industry professional",
                "Policy / legal professional",
                "Other delegate",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        )}
        {isPaper && (
          <>
            <div className="md:col-span-2">{field("title", "Paper title")}</div>
            <label className="md:col-span-2">
              <span className="formlabel">Preferred research track *</span>
              <select
                className="field"
                required
                name="track"
                value={data.track}
                onChange={update}
              >
                <option value="">Select track</option>
                {tracks.map((x) => (
                  <option key={x.title}>{x.title}</option>
                ))}
              </select>
            </label>
          </>
        )}
        <label className="md:col-span-2">
          <span className="formlabel">
            {isPaper
              ? "Abstract or submission enquiry"
              : isContact
                ? "Message *"
                : "Additional information"}
          </span>
          <textarea
            className="field"
            rows={5}
            name="message"
            value={data.message}
            onChange={update}
            required={isContact}
          />
        </label>
      </div>
      <p className="my-4 text-xs text-slate-500">
        This form prepares an email draft. It does not submit, store or transmit
        your information automatically.
      </p>
      <button type="submit" className="btn-dark">
        <Mail size={17} /> Prepare email enquiry
      </button>
      {draft && (
        <div
          role="status"
          className="mt-6 rounded-lg border border-teal/25 bg-cream p-4"
        >
          <h3 className="font-bold">Your email draft is ready.</h3>
          <p className="mt-1 text-sm">
            Open it in your email application, review the information and send
            it to the conference secretariat.{" "}
            {isPaper ? "Attach your manuscript manually if instructed." : ""}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              className="btn-dark"
              href={
                "mailto:" +
                event.email +
                "?subject=" +
                encodeURIComponent(draft.subject) +
                "&body=" +
                encodeURIComponent(draft.body)
              }
            >
              Open email app
            </a>
            <button
              type="button"
              className="btn-light"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    draft.subject + "\n\n" + draft.body,
                  );
                  setCopied(true);
                  setCopyError(false);
                } catch {
                  setCopyError(true);
                }
              }}
            >
              {copied ? <Check size={17} /> : <Copy size={17} />}{" "}
              {copied ? "Copied" : "Copy draft"}
            </button>
          </div>
          {copyError && (
            <p className="mt-2 text-sm">
              Clipboard unavailable. Select and copy the draft below.
            </p>
          )}
          <pre className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded bg-white p-3 text-xs">
            {draft.subject + "\n\n" + draft.body}
          </pre>
        </div>
      )}
    </form>
  );
}
