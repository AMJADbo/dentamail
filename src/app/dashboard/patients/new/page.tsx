"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../patients/patients.module.css";

export default function NewPatientPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", birthDate: "", notes: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Save to Supabase
    await new Promise(r => setTimeout(r, 500));
    router.push("/dashboard/patients");
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Ajouter un patient</h1>
          <p className={styles.pageDesc}>Remplissez les informations du nouveau patient</p>
        </div>
      </div>

      <div className="card" style={{padding: '28px', maxWidth: '600px'}}>
        <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px'}}>
            <div className="form-group">
              <label className="form-label">Prénom</label>
              <input className="form-input" name="firstName" required value={form.firstName} onChange={handleChange} placeholder="Prénom" />
            </div>
            <div className="form-group">
              <label className="form-label">Nom</label>
              <input className="form-input" name="lastName" required value={form.lastName} onChange={handleChange} placeholder="Nom" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="patient@email.com" />
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px'}}>
            <div className="form-group">
              <label className="form-label">Téléphone</label>
              <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="06 XX XX XX XX" />
            </div>
            <div className="form-group">
              <label className="form-label">Date de naissance</label>
              <input className="form-input" name="birthDate" type="date" value={form.birthDate} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-input" name="notes" value={form.notes} onChange={handleChange} placeholder="Notes optionnelles sur le patient..." rows={4} />
          </div>
          <div style={{display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px'}}>
            <button type="button" onClick={() => router.back()} className="btn btn-ghost">Annuler</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Enregistrement..." : "Ajouter le patient"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
