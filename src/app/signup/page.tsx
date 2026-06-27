"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "../login/auth.module.css";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    cabinetName: "",
    city: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      setLoading(false);
      return;
    }

    // TODO: Replace with Supabase auth
    await new Promise(r => setTimeout(r, 800));

    if (form.email && form.password) {
      router.push("/dashboard");
    } else {
      setError("Veuillez remplir tous les champs.");
      setLoading(false);
    }
  };

  const cities = [
    "Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir",
    "Meknès", "Oujda", "Kénitra", "Tétouan", "Salé", "Nador",
    "Mohammedia", "El Jadida", "Béni Mellal", "Khémisset",
    "Taza", "Settat", "Berrechid", "Autre"
  ];

  return (
    <div className={styles.authPage}>
      <div className={styles.authLeft}>
        <Link href="/" className={styles.backLink}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          Retour
        </Link>
        <div className={styles.authForm}>
          <div className={styles.authHeader}>
            <Link href="/" className={styles.authLogo}>
              <span>🦷</span>
              <span className={styles.authLogoText}>DentaMail</span>
            </Link>
            <h1>Créez votre compte</h1>
            <p>Rejoignez les dentistes qui communiquent mieux</p>
          </div>

          {error && <div className={styles.authError}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formRow}>
              <div className="form-group">
                <label htmlFor="fullName" className="form-label">Nom complet</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className="form-input"
                  placeholder="Dr. Prénom Nom"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="cabinetName" className="form-label">Nom du cabinet</label>
                <input
                  id="cabinetName"
                  name="cabinetName"
                  type="text"
                  className="form-input"
                  placeholder="Cabinet Dentaire..."
                  value={form.cabinetName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className="form-group">
                <label htmlFor="email" className="form-label">Adresse email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="dr.nom@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="city" className="form-label">Ville</label>
                <select
                  id="city"
                  name="city"
                  className="form-input"
                  value={form.city}
                  onChange={handleChange}
                  required
                >
                  <option value="">Sélectionner...</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className={styles.formRow}>
              <div className="form-group">
                <label htmlFor="password" className="form-label">Mot de passe</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className="form-input"
                  placeholder="Min. 8 caractères"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                />
              </div>
              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">Confirmer</label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  className="form-input"
                  placeholder="••••••••"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className={`btn btn-primary ${styles.authBtn}`} disabled={loading}>
              {loading ? (
                <span className={styles.spinner}></span>
              ) : (
                "Créer mon compte"
              )}
            </button>
          </form>

          <p className={styles.authSwitch}>
            Déjà un compte ? <Link href="/login">Se connecter</Link>
          </p>
        </div>
      </div>

      <div className={styles.authRight}>
        <div className={styles.authRightContent}>
          <div className={styles.authFeatures}>
            <h3>Pourquoi DentaMail ?</h3>
            <div className={styles.authFeature}>
              <span className={styles.authFeatureIcon}>✉️</span>
              <div>
                <strong>Communication simplifiée</strong>
                <p>Envoyez des emails à vos patients en quelques clics</p>
              </div>
            </div>
            <div className={styles.authFeature}>
              <span className={styles.authFeatureIcon}>📋</span>
              <div>
                <strong>Templates professionnels</strong>
                <p>Des modèles prêts pour chaque situation</p>
              </div>
            </div>
            <div className={styles.authFeature}>
              <span className={styles.authFeatureIcon}>🔒</span>
              <div>
                <strong>Données sécurisées</strong>
                <p>Vos informations patients sont protégées</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
