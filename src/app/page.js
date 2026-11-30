"use client";

import { useState } from "react";

/* Page de contact rapide, ouverte par le QR code.
   Même matière que le portfolio : crème, encre, brun, un seul geste de crayon.
   Tout tient sur un écran de téléphone, sans défilement si possible. */

const BTC = "bc1qhdj09ms9gehzkrt5vs7cv66k4pakh4l4qdnup0";
const ETH = "0x6957a72016c295081Ae1f5f831889CCa0bF16263";

const PROFESSIONNEL = [
  {
    titre: "Mon site",
    sous: "Ce que je fais, et pour qui",
    href: "https://killian-lecrut.com",
    externe: true,
    icone: "globe",
    principal: true,
  },
  {
    titre: "LinkedIn",
    sous: "Mon parcours",
    href: "https://www.linkedin.com/in/killian-lecrut-a80336176/",
    externe: true,
    icone: "linkedin",
  },
  {
    titre: "GitHub",
    sous: "Mes projets",
    href: "https://github.com/blernix",
    externe: true,
    icone: "github",
  },
];

const CONTACT = [
  {
    titre: "Quelque chose à régler ?",
    sous: "killian.lecrut@gmail.com",
    href: "mailto:killian.lecrut@gmail.com",
    externe: true,
    icone: "mail",
  },
  {
    titre: "WhatsApp",
    sous: "06 41 97 03 83 — messages",
    href: "https://wa.me/33641970383",
    externe: true,
    icone: "whatsapp",
  },
  {
    titre: "Instagram",
    sous: "@lct_kiki",
    href: "https://www.instagram.com/lct_kiki/",
    externe: true,
    icone: "instagram",
  },
];

function Icone({ nom }) {
  const commun = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };
  switch (nom) {
    case "globe":
      return (
        <svg {...commun}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...commun}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 10.5V17M8 7.6v.1M12 17v-3.6a2.1 2.1 0 0 1 4.2 0V17" />
        </svg>
      );
    case "github":
      return (
        <svg {...commun}>
          <path d="M9 19c-4 1.2-4-2.2-5.5-2.8M15 21v-3.2c0-.9.1-1.4-.4-2 2.3-.3 4-1.2 4-4.6a3.6 3.6 0 0 0-1-2.5 3.3 3.3 0 0 0-.1-2.5s-.9-.3-2.9 1.1a9.6 9.6 0 0 0-5 0C7.6 3.9 6.7 4.2 6.7 4.2a3.3 3.3 0 0 0-.1 2.5 3.6 3.6 0 0 0-1 2.5c0 3.4 1.7 4.3 4 4.6-.5.6-.5 1.1-.4 2V21" />
        </svg>
      );
    case "mail":
      return (
        <svg {...commun}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...commun}>
          <path d="M20.5 11.6a8.4 8.4 0 0 1-12.6 7.3L3.5 20.5l1.6-4.3A8.4 8.4 0 1 1 20.5 11.6Z" />
          <path d="M8.8 8.6c.3-.4.6-.4.9-.4h.5c.2 0 .4 0 .5.4l.6 1.5c.1.2 0 .4-.1.6l-.4.5c-.1.2-.2.3 0 .6a6.4 6.4 0 0 0 2.6 2.3c.3.1.4.1.6-.1l.6-.7c.2-.2.3-.2.5-.1l1.5.7c.2.1.3.2.3.4 0 .6-.2 1.4-.7 1.8-.5.4-1.3.6-2 .4a9.4 9.4 0 0 1-3.3-1.7 10 10 0 0 1-2.1-2.7c-.4-.8-.4-1.6-.1-2.1Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...commun}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.2 6.9v.1" />
        </svg>
      );
    case "paypal":
      return (
        <svg {...commun}>
          <path d="M7.5 20.5 10 4h5.2c2.6 0 4.1 1.3 3.7 3.7-.5 2.9-2.4 4.3-5 4.3h-2.3" />
          <path d="M12.5 20.5 15 12" />
        </svg>
      );
    case "carte":
      return (
        <svg {...commun}>
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
          <path d="M2.5 9.5h19" />
        </svg>
      );
    case "bitcoin":
      return (
        <svg {...commun}>
          <path d="M9 5h4.2a3 3 0 0 1 0 6H9m0 0h4.8a3 3 0 0 1 0 6H9M9 5v12M9 8H7m2 3.5H7M14.5 5V3.5M14.5 17v1.5" />
        </svg>
      );
    case "ethe":
      return (
        <svg {...commun}>
          <path d="m12 3 6 9-6 3.6L6 12l6-9Z" />
          <path d="m6 13.6 6 7.4 6-7.4-6 3.4-6-3.4Z" />
        </svg>
      );
    case "contact":
      return (
        <svg {...commun}>
          <path d="M12 4v16M4 12h16" />
        </svg>
      );
    default:
      return null;
  }
}

function Lien({ item }) {
  return (
    <a
      className={`lien${item.principal ? " lien--plein" : ""}`}
      href={item.href}
      {...(item.externe ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="lien-icone">
        <Icone nom={item.icone} />
      </span>
      <span className="lien-txt">
        <span className="lien-titre">{item.titre}</span>
        <span className="lien-sous">{item.sous}</span>
      </span>
      <span className="lien-fleche" aria-hidden="true">
        →
      </span>
    </a>
  );
}

function Adresse({ nom, valeur, icone }) {
  const [copie, setCopie] = useState(false);

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(valeur);
    } catch {
      // Navigateur sans presse-papiers (ou permission refusée) : on sélectionne
      // l'adresse à la main, et on le dit quand même — sinon le bouton semble mort.
      const champ = document.getElementById(`adresse-${nom}`);
      if (champ) {
        const plage = document.createRange();
        plage.selectNodeContents(champ);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(plage);
      }
      setCopie(true);
      setTimeout(() => setCopie(false), 2200);
      return;
    }
    setCopie(true);
    setTimeout(() => setCopie(false), 1800);
  };

  return (
    <div className="adresse">
      <span className="lien-icone">
        <Icone nom={icone} />
      </span>
      <span className="adresse-txt">
        <span className="lien-titre">{nom}</span>
        <code id={`adresse-${nom}`}>{valeur}</code>
      </span>
      <button type="button" className="copier" onClick={copier}>
        {copie ? "Copié" : "Copier"}
      </button>
    </div>
  );
}

export default function Page() {
  return (
    <main className="carte">
      <div className="grain" aria-hidden="true" />

      <header className="entete">
        <div className="portrait">
          <img
            src="/avatar-killian.webp"
            srcSet="/avatar-killian.webp 420w, /avatar-killian-647.webp 647w"
            sizes="132px"
            alt="Killian Lecrut"
            width="647"
            height="479"
            decoding="async"
          />
        </div>
        <h1>Killian Lecrut</h1>
        <p className="role">Développeur web indépendant · Guadeloupe</p>
        <p className="baseline">
          Je crée des sites pour les artisans, les commerçants et les
          indépendants&nbsp;: vitrine, boutique en ligne, prise de rendez-vous.
        </p>

        <a className="btn-vcf" href="/killian-lecrut.vcf" download>
          <Icone nom="contact" />
          Ajouter à mes contacts
        </a>
      </header>

      <section>
        <p className="label">Professionnel</p>
        {PROFESSIONNEL.map((item) => (
          <Lien key={item.titre} item={item} />
        ))}
      </section>

      <section>
        <p className="label">Contact</p>
        {CONTACT.map((item) => (
          <Lien key={item.titre} item={item} />
        ))}
      </section>

      <section>
        <p className="label">Soutenir le travail</p>
        <Lien
          item={{
            titre: "PayPal",
            sous: "Un coup de pouce, sans contrepartie",
            href: "https://www.paypal.com/paypalme/webcreater",
            externe: true,
            icone: "paypal",
          }}
        />
        <Lien
          item={{
            titre: "Stripe",
            sous: "Carte bancaire",
            href: "https://buy.stripe.com/3cI9ATcwL8pEeskbUE2sM02",
            externe: true,
            icone: "carte",
          }}
        />
        <Adresse nom="Bitcoin" valeur={BTC} icone="bitcoin" />
        <Adresse nom="Ethereum" valeur={ETH} icone="ethe" />
      </section>

      <footer className="pied">
        <span>© {new Date().getFullYear()} Killian Lecrut</span>
        <a href="https://killian-lecrut.com">killian-lecrut.com</a>
      </footer>
    </main>
  );
}
