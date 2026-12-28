import { useState } from "react";
import { Copy, Mail } from "lucide-react";
import { profile } from "../data/portfolio";
import { Socials } from "../components/Shared";
export default function Contact() {
  const [message, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      set("Copied!");
    } catch {
      set("Select the email address to copy it manually.");
    }
  }
  return (
    <>
      <p>{profile.contact}</p>
      {profile.email && (
        <div className="actions">
          <a href={"mailto:" + profile.email}>
            <Mail />
            {profile.email}
          </a>
          <button className="square" aria-label="Copy email" onClick={copy}>
            <Copy />
          </button>
          <span role="status">{message}</span>
        </div>
      )}
      <Socials />
    </>
  );
}
