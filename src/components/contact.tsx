import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site";

export function Contact() {
  const email = siteConfig.author.email;
  const contactInfo = [
    { label: "Email", value: email, href: `mailto:${email}` },
    { label: "Phone", value: "+880 1983 510532", href: "tel:+8801983510532" },
  ];

  const socials = [
    { label: "GitHub", href: siteConfig.social.github },
    { label: "LinkedIn", href: siteConfig.social.linkedin },
    { label: "Upwork", href: siteConfig.social.upwork },
    { label: "LeetCode", href: siteConfig.social.leetcode },
  ];

  return (
    <section id="contact" className="wrap content selected">
      <h2 className="mb-8">Get in touch</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Contact info sidebar */}
        <div>
          <p className="text-muted-foreground text-sm font-sans italic mb-6">
            I’m open to contract work and collaborations. Tell me what you’re
            building and where you’re stuck.
          </p>

          <div className="space-y-4 mb-8">
            {contactInfo.map(({ label, value, href }) => (
              <div
                key={label}
                className="border-b border-border pb-3 last:border-0 last:pb-0"
              >
                <p className="dateline mb-0.5">{label}</p>
                <a
                  href={href}
                  className="text-foreground text-sm font-semibold font-sans hover:underline underline-offset-2 transition-colors"
                  style={{ textDecorationColor: "var(--blue)" }}
                >
                  {value}
                </a>
              </div>
            ))}
          </div>

          <p className="section-tag mb-3">Also Find Me At</p>
          <div className="flex flex-col gap-2">
            {socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors font-sans border-b border-border/50 pb-2 last:border-0"
              >
                {label} →
              </a>
            ))}
          </div>
        </div>

        {/* Contact form */}
        <div className="md:col-span-2 md:pl-8 md:border-l">
          <p className="section-tag mb-5">Send a Message</p>

          <form className="space-y-4" action={`mailto:${email}`} method="GET">
            <div>
              <label htmlFor="contact-name" className="dateline block mb-1.5">
                Your Name
              </label>
              <Input
                id="contact-name"
                placeholder="Full name"
                name="name"
                required
                className="rounded-none border-border bg-background focus:border-foreground/40 focus-visible:ring-0 text-foreground placeholder:text-muted-foreground/40 font-sans"
              />
            </div>
            <div>
              <label
                htmlFor="contact-subject"
                className="dateline block mb-1.5"
              >
                Subject
              </label>
              <Input
                id="contact-subject"
                placeholder="What is this about?"
                name="subject"
                required
                className="rounded-none border-border bg-background focus:border-foreground/40 focus-visible:ring-0 text-foreground placeholder:text-muted-foreground/40 font-sans"
              />
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="dateline block mb-1.5"
              >
                Message
              </label>
              <Textarea
                id="contact-message"
                placeholder="Your message..."
                name="body"
                required
                rows={6}
                className="rounded-none border-border bg-background focus:border-foreground/40 focus-visible:ring-0 text-foreground placeholder:text-muted-foreground/40 resize-none font-sans"
              />
            </div>
            <Button
              type="submit"
              className="rounded-none font-sans text-sm font-semibold px-8 py-3 border-0 transition-colors"
              style={{ backgroundColor: "var(--blue)", color: "var(--bg)" }}
            >
              Send message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
