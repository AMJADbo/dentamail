"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./page.module.css";

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [emailCount, setEmailCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animate email counter
  useEffect(() => {
    const target = 12847;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setEmailCount(target);
        clearInterval(timer);
      } else {
        setEmailCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.landing}>
      {/* Navbar */}
      <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon}>🦷</span>
            <span className={styles.logoText}>DentaMail</span>
          </Link>
          <div className={`${styles.navLinks} ${mobileMenu ? styles.navLinksOpen : ""}`}>
            <a href="#features" onClick={() => setMobileMenu(false)}>Fonctionnalités</a>
            <a href="#how" onClick={() => setMobileMenu(false)}>Comment ça marche</a>
            <a href="#pricing" onClick={() => setMobileMenu(false)}>Tarifs</a>
          </div>
          <div className={styles.navActions}>
            <Link href="/login" className="btn btn-ghost">Se connecter</Link>
            <Link href="/signup" className="btn btn-primary">Commencer gratuitement</Link>
          </div>
          <button className={styles.burger} onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">
            <span className={`${styles.burgerLine} ${mobileMenu ? styles.burgerOpen : ""}`}></span>
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span className={styles.heroBadgeDot}></span>
            Nouveau — Conçu pour les dentistes au Maroc 🇲🇦
          </div>
          <h1 className={styles.heroTitle}>
            Communiquez avec vos
            <span className={styles.heroGradient}> patients </span>
            en toute simplicité
          </h1>
          <p className={styles.heroSubtitle}>
            DentaMail vous permet de gérer votre liste de patients et de leur envoyer
            des emails professionnels — rappels, suivis, promotions — en quelques clics.
          </p>
          <div className={styles.heroCta}>
            <Link href="/signup" className="btn btn-accent btn-lg">
              Créer mon compte gratuit
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
            <a href="#how" className="btn btn-outline btn-lg">Voir la démo</a>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNumber}>{emailCount.toLocaleString()}+</span>
              <span className={styles.heroStatLabel}>Emails envoyés</span>
            </div>
            <div className={styles.heroStatDivider}></div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNumber}>350+</span>
              <span className={styles.heroStatLabel}>Dentistes inscrits</span>
            </div>
            <div className={styles.heroStatDivider}></div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNumber}>98%</span>
              <span className={styles.heroStatLabel}>Satisfaction</span>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <div className={styles.heroCardHeader}>
              <div className={styles.heroCardDot} style={{background: '#EF4444'}}></div>
              <div className={styles.heroCardDot} style={{background: '#F59E0B'}}></div>
              <div className={styles.heroCardDot} style={{background: '#10B981'}}></div>
            </div>
            <div className={styles.heroCardBody}>
              <div className={styles.heroCardRow}>
                <div className={styles.heroCardAvatar}>FA</div>
                <div>
                  <div className={styles.heroCardName}>Fatima Ait Brahim</div>
                  <div className={styles.heroCardEmail}>fatima.aitbrahim@gmail.com</div>
                </div>
                <span className="badge badge-success">Envoyé ✓</span>
              </div>
              <div className={styles.heroCardRow}>
                <div className={styles.heroCardAvatar} style={{background: 'linear-gradient(135deg, #F59E0B, #EF4444)'}}>MK</div>
                <div>
                  <div className={styles.heroCardName}>Mohammed Khalil</div>
                  <div className={styles.heroCardEmail}>m.khalil@outlook.com</div>
                </div>
                <span className="badge badge-success">Envoyé ✓</span>
              </div>
              <div className={styles.heroCardRow}>
                <div className={styles.heroCardAvatar} style={{background: 'linear-gradient(135deg, #8B5CF6, #EC4899)'}}>SN</div>
                <div>
                  <div className={styles.heroCardName}>Sara Naciri</div>
                  <div className={styles.heroCardEmail}>s.naciri@yahoo.fr</div>
                </div>
                <span className="badge badge-info">En cours...</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className={styles.features}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Fonctionnalités</span>
          <h2 className={styles.sectionTitle}>Tout ce dont votre cabinet a besoin</h2>
          <p className={styles.sectionDesc}>
            Une plateforme complète pour gérer vos patients et automatiser vos communications.
          </p>
        </div>
        <div className={styles.featuresGrid}>
          {[
            { icon: "👥", title: "Gestion des Patients", desc: "Ajoutez, organisez et gérez votre base de patients avec nom, email, téléphone et notes personnalisées." },
            { icon: "✉️", title: "Emails Professionnels", desc: "Envoyez des emails individuels ou groupés avec des templates élégants, directement depuis votre dashboard." },
            { icon: "📋", title: "Templates Prêts à l'emploi", desc: "Rappels de rendez-vous, suivis post-soin, vœux d'anniversaire — des modèles prêts et personnalisables." },
            { icon: "📊", title: "Historique & Suivi", desc: "Gardez une trace de chaque email envoyé. Consultez l'historique complet de vos communications." },
            { icon: "🔒", title: "Sécurisé & Conforme", desc: "Vos données patients sont chiffrées et stockées en toute sécurité. Conforme aux standards de protection." },
            { icon: "🇲🇦", title: "Conçu pour le Maroc", desc: "Interface en français, adaptée aux besoins des cabinets dentaires marocains. Support local." },
          ].map((f, i) => (
            <div key={i} className={`${styles.featureCard} card`}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className={styles.howSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Comment ça marche</span>
          <h2 className={styles.sectionTitle}>3 étapes simples</h2>
          <p className={styles.sectionDesc}>Commencez à communiquer avec vos patients en moins de 5 minutes.</p>
        </div>
        <div className={styles.howSteps}>
          {[
            { step: "01", title: "Créez votre compte", desc: "Inscrivez-vous gratuitement et configurez les informations de votre cabinet dentaire." },
            { step: "02", title: "Ajoutez vos patients", desc: "Importez ou ajoutez manuellement vos patients avec leurs coordonnées et adresses email." },
            { step: "03", title: "Envoyez vos emails", desc: "Choisissez un template ou rédigez votre message, sélectionnez les destinataires et envoyez !" },
          ].map((s, i) => (
            <div key={i} className={styles.howStep}>
              <div className={styles.howStepNumber}>{s.step}</div>
              <h3 className={styles.howStepTitle}>{s.title}</h3>
              <p className={styles.howStepDesc}>{s.desc}</p>
              {i < 2 && <div className={styles.howStepConnector}></div>}
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={styles.pricing}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Tarifs</span>
          <h2 className={styles.sectionTitle}>Simple et transparent</h2>
          <p className={styles.sectionDesc}>Commencez gratuitement, évoluez selon vos besoins.</p>
        </div>
        <div className={styles.pricingGrid}>
          <div className={`${styles.pricingCard} card`}>
            <div className={styles.pricingHeader}>
              <h3>Gratuit</h3>
              <div className={styles.pricingPrice}>
                <span className={styles.pricingAmount}>0 DH</span>
                <span className={styles.pricingPeriod}>/mois</span>
              </div>
            </div>
            <ul className={styles.pricingFeatures}>
              <li>✓ Jusqu&apos;à 50 patients</li>
              <li>✓ 100 emails / mois</li>
              <li>✓ 3 templates d&apos;email</li>
              <li>✓ Historique 30 jours</li>
              <li className={styles.pricingDisabled}>✗ Envoi groupé</li>
              <li className={styles.pricingDisabled}>✗ Templates personnalisés</li>
            </ul>
            <Link href="/signup" className="btn btn-outline" style={{width: '100%'}}>Commencer</Link>
          </div>
          <div className={`${styles.pricingCard} ${styles.pricingPro} card`}>
            <div className={styles.pricingBadge}>Populaire</div>
            <div className={styles.pricingHeader}>
              <h3>Pro</h3>
              <div className={styles.pricingPrice}>
                <span className={styles.pricingAmount}>199 DH</span>
                <span className={styles.pricingPeriod}>/mois</span>
              </div>
            </div>
            <ul className={styles.pricingFeatures}>
              <li>✓ Patients illimités</li>
              <li>✓ 2000 emails / mois</li>
              <li>✓ Templates illimités</li>
              <li>✓ Historique complet</li>
              <li>✓ Envoi groupé</li>
              <li>✓ Support prioritaire</li>
            </ul>
            <Link href="/signup" className="btn btn-primary" style={{width: '100%'}}>Essai gratuit 14 jours</Link>
          </div>
          <div className={`${styles.pricingCard} card`}>
            <div className={styles.pricingHeader}>
              <h3>Cabinet+</h3>
              <div className={styles.pricingPrice}>
                <span className={styles.pricingAmount}>499 DH</span>
                <span className={styles.pricingPeriod}>/mois</span>
              </div>
            </div>
            <ul className={styles.pricingFeatures}>
              <li>✓ Tout du plan Pro</li>
              <li>✓ 10 000 emails / mois</li>
              <li>✓ Multi-praticiens</li>
              <li>✓ Rappels automatiques</li>
              <li>✓ API & intégrations</li>
              <li>✓ Support dédié</li>
            </ul>
            <Link href="/signup" className="btn btn-outline" style={{width: '100%'}}>Contacter</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Prêt à améliorer la communication avec vos patients ?</h2>
          <p className={styles.ctaDesc}>Rejoignez des centaines de dentistes marocains qui utilisent DentaMail au quotidien.</p>
          <Link href="/signup" className="btn btn-accent btn-lg">
            Créer mon compte gratuitement
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <span className={styles.logo}>
              <span className={styles.logoIcon}>🦷</span>
              <span className={styles.logoText}>DentaMail</span>
            </span>
            <p className={styles.footerDesc}>La plateforme de communication pour les dentistes au Maroc.</p>
          </div>
          <div className={styles.footerLinks}>
            <div>
              <h4>Produit</h4>
              <a href="#features">Fonctionnalités</a>
              <a href="#pricing">Tarifs</a>
              <a href="#how">Comment ça marche</a>
            </div>
            <div>
              <h4>Support</h4>
              <a href="#">Centre d&apos;aide</a>
              <a href="#">Contact</a>
              <a href="#">FAQ</a>
            </div>
            <div>
              <h4>Légal</h4>
              <a href="#">Conditions d&apos;utilisation</a>
              <a href="#">Politique de confidentialité</a>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2026 DentaMail. Tous droits réservés. Fait avec ❤️ au Maroc 🇲🇦</p>
        </div>
      </footer>

      {/* Mobile Menu Overlay */}
      {mobileMenu && (
        <div className={styles.mobileOverlay} onClick={() => setMobileMenu(false)}>
          <div className={styles.mobileMenu} onClick={e => e.stopPropagation()}>
            <a href="#features" onClick={() => setMobileMenu(false)}>Fonctionnalités</a>
            <a href="#how" onClick={() => setMobileMenu(false)}>Comment ça marche</a>
            <a href="#pricing" onClick={() => setMobileMenu(false)}>Tarifs</a>
            <hr />
            <Link href="/login" onClick={() => setMobileMenu(false)}>Se connecter</Link>
            <Link href="/signup" className="btn btn-primary" style={{width: '100%'}} onClick={() => setMobileMenu(false)}>Commencer gratuitement</Link>
          </div>
        </div>
      )}
    </div>
  );
}
