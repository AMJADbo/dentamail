"use client";

import { useState } from "react";
import styles from "./settings.module.css";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    fullName: "Dr. Karim",
    cabinetName: "Cabinet Dentaire Dr. Karim",
    email: "dr.karim@email.com",
    phone: "05 22 33 44 55",
    city: "Casablanca",
    address: "123 Boulevard Mohammed V, Casablanca",
    signature: "Dr. Karim\nCabinet Dentaire Dr. Karim\nCasablanca, Maroc\nTél: 05 22 33 44 55",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Save to Supabase
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Paramètres</h1>
          <p className={styles.pageDesc}>Gérez les informations de votre cabinet</p>
        </div>
      </div>

      <form onSubmit={handleSave} className={styles.settingsForm}>
        {/* Cabinet Info */}
        <div className={`${styles.section} card`}>
          <h2 className={styles.sectionTitle}>
            <span>🏥</span> Informations du cabinet
          </h2>
          <div className={styles.formGrid}>
            <div className="form-group">
              <label className="form-label">Nom complet</label>
              <input className="form-input" name="fullName" value={form.fullName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Nom du cabinet</label>
              <input className="form-input" name="cabinetName" value={form.cabinetName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Téléphone</label>
              <input className="form-input" name="phone" value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Ville</label>
              <input className="form-input" name="city" value={form.city} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Adresse</label>
              <input className="form-input" name="address" value={form.address} onChange={handleChange} />
            </div>
          </div>
        </div>

        {/* Email Signature */}
        <div className={`${styles.section} card`}>
          <h2 className={styles.sectionTitle}>
            <span>✍️</span> Signature email
          </h2>
          <p className={styles.sectionDesc}>
            Cette signature sera ajoutée automatiquement à la fin de vos emails lorsque vous utilisez la variable <code>{'{signature}'}</code>.
          </p>
          <div className="form-group">
            <textarea
              className="form-input"
              name="signature"
              value={form.signature}
              onChange={handleChange}
              rows={5}
              style={{fontFamily: 'monospace'}}
            />
          </div>
          <div className={styles.signaturePreview}>
            <span className={styles.previewLabel}>Aperçu :</span>
            <div className={styles.previewContent}>
              {form.signature.split("\n").map((line, i) => (
                <div key={i}>{line || <br />}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Account */}
        <div className={`${styles.section} card`}>
          <h2 className={styles.sectionTitle}>
            <span>🔐</span> Sécurité
          </h2>
          <div className={styles.formGrid}>
            <div className="form-group">
              <label className="form-label">Mot de passe actuel</label>
              <input className="form-input" type="password" placeholder="••••••••" />
            </div>
            <div className="form-group">
              <label className="form-label">Nouveau mot de passe</label>
              <input className="form-input" type="password" placeholder="Min. 8 caractères" />
            </div>
          </div>
        </div>

        {/* Plan info */}
        <div className={`${styles.section} card`}>
          <h2 className={styles.sectionTitle}>
            <span>💎</span> Mon abonnement
          </h2>
          <div className={styles.planInfo}>
            <div className={styles.planBadge}>
              <span className="badge badge-primary" style={{fontSize: '0.85rem', padding: '5px 14px'}}>Plan Gratuit</span>
            </div>
            <div className={styles.planDetails}>
              <div className={styles.planDetail}>
                <span className={styles.planDetailLabel}>Patients</span>
                <span className={styles.planDetailValue}>8 / 50</span>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{width: '16%'}}></div>
                </div>
              </div>
              <div className={styles.planDetail}>
                <span className={styles.planDetailLabel}>Emails ce mois</span>
                <span className={styles.planDetailValue}>63 / 100</span>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{width: '63%', background: 'var(--warning)'}}></div>
                </div>
              </div>
            </div>
            <button type="button" className="btn btn-accent" style={{marginTop: '16px'}}>
              Passer au plan Pro — 199 DH/mois
            </button>
          </div>
        </div>

        {/* Save button */}
        <div className={styles.saveBar}>
          <button type="submit" className="btn btn-primary btn-lg">
            Sauvegarder les modifications
          </button>
        </div>
      </form>

      {saved && (
        <div className="toast toast-success">
          ✓ Paramètres sauvegardés avec succès !
        </div>
      )}
    </div>
  );
}
