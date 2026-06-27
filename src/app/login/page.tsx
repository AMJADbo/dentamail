"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./auth.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // TODO: Replace with Supabase auth
    // For now, simulate login
    await new Promise(r => setTimeout(r, 800));

    if (email && password) {
      router.push("/dashboard");
    } else {
      setError("Veuillez remplir tous les champs.");
      setLoading(false);
    }
  };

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
            <h1>Bon retour !</h1>
            <p>Connectez-vous à votre espace dentiste</p>
          </div>

          {error && <div className={styles.authError}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Adresse email</label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="dr.nom@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">Mot de passe</label>
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className={`btn btn-primary ${styles.authBtn}`} disabled={loading}>
              {loading ? (
                <span className={styles.spinner}></span>
              ) : (
                "Se connecter"
              )}
            </button>
          </form>

          <p className={styles.authSwitch}>
            Pas encore de compte ? <Link href="/signup">Créer un compte</Link>
          </p>
        </div>
      </div>

      <div className={styles.authRight}>
        <div className={styles.authRightContent}>
          <div className={styles.authQuote}>
            <p>&ldquo;DentaMail a révolutionné la façon dont je communique avec mes patients. Simple et efficace !&rdquo;</p>
            <div className={styles.authQuoteAuthor}>
              <div className={styles.authQuoteAvatar}>DK</div>
              <div>
                <strong>Dr. Karim</strong>
                <span>Dentiste à Casablanca</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
