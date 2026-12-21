import { Github, Linkedin, Mail } from "lucide-react";

const links = [
  { label: "GitHub", href: "https://github.com/Marioxpcs", Icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mario-ezeh-024939268/", Icon: Linkedin },
];

const Contact = () => {
  return (
    <section className="py-24 px-6" id="contact">
      <div className="max-w-3xl mx-auto text-center section-fade">
        <h2 className="text-2xl font-mono font-semibold mb-6">
          <span className="text-primary">/</span> contact
        </h2>
        <p className="text-secondary-foreground mb-8 max-w-md mx-auto">
          I’m seeking a Summer 2027 software engineering or machine learning internship (co-op). Feel free to reach out.
        </p>
        <a
          href="mailto:marioezeh4@gmail.com"
          className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary font-mono text-sm rounded-md hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          <Mail size={18} />
          Say Hello
        </a>
        <div className="mt-6 flex justify-center gap-6 text-muted-foreground">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-mono hover:text-primary transition-colors duration-300"
            >
              <Icon size={18} />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
