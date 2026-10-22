import { Mail, MoveUpRight } from "lucide-react";
import { SOCIALS } from "@constants";
import AppScreen from "./AppScreen";

export default function Contact() {
  return (
    <AppScreen>
      <AppScreen.Root>
        <AppScreen.Header title="Get in Touch" />
        <AppScreen.Content className="contact-content">
          <div className="contact-inner">
            <img className="contact-avatar" src="/images/collins.jpeg" alt="Collins" />
            <p className="touch-eyebrow">Available for thoughtful projects</p>
            <h2>Let’s Connect</h2>
            <p>Have an idea, a challenge to solve, a bug to fix, or just want to talk tech? I’m all ears.</p>
            <a className="email-card" href="mailto:mattycollins803@gmail.com"><Mail /><span><small>Email</small>mattycollins803@gmail.com</span></a>
            <div className="social-list">
              {SOCIALS.filter((social) => social.link !== "#").map((social) => (
                <a key={social.id} href={social.link} target="_blank" rel="noopener noreferrer">
                  <span className="social-icon" style={{ backgroundColor: social.bg }}><img src={social.icon} alt="" /></span>
                  <span>{social.text}</span><MoveUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </AppScreen.Content>
      </AppScreen.Root>
    </AppScreen>
  );
}
