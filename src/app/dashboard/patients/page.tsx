"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./patients.module.css";

interface Patient {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  notes: string;
  status: "active" | "archived";
  createdAt: string;
}

const mockPatients: Patient[] = [
  { id: 1, firstName: "Fatima", lastName: "Ait Brahim", email: "fatima.aitbrahim@gmail.com", phone: "06 12 34 56 78", birthDate: "1990-03-15", notes: "Blanchiment dentaire en cours", status: "active", createdAt: "2026-01-10" },
  { id: 2, firstName: "Mohammed", lastName: "Khalil", email: "m.khalil@outlook.com", phone: "06 98 76 54 32", birthDate: "1985-07-22", notes: "Contrôle annuel", status: "active", createdAt: "2026-02-14" },
  { id: 3, firstName: "Sara", lastName: "Naciri", email: "s.naciri@yahoo.fr", phone: "07 11 22 33 44", birthDate: "1995-11-08", notes: "", status: "active", createdAt: "2026-03-05" },
  { id: 4, firstName: "Ahmed", lastName: "Benali", email: "a.benali@gmail.com", phone: "06 55 66 77 88", birthDate: "1978-01-30", notes: "Prothèse dentaire", status: "active", createdAt: "2026-04-18" },
  { id: 5, firstName: "Khadija", lastName: "El Amrani", email: "k.elamrani@hotmail.com", phone: "06 44 55 66 77", birthDate: "1992-09-12", notes: "Appareil orthodontique", status: "active", createdAt: "2026-05-22" },
  { id: 6, firstName: "Youssef", lastName: "Tazi", email: "y.tazi@gmail.com", phone: "07 22 33 44 55", birthDate: "1988-06-25", notes: "", status: "active", createdAt: "2026-06-26" },
  { id: 7, firstName: "Amina", lastName: "Lahlou", email: "a.lahlou@gmail.com", phone: "06 33 44 55 66", birthDate: "2000-12-01", notes: "Détartrage", status: "active", createdAt: "2026-06-25" },
  { id: 8, firstName: "Hassan", lastName: "Ouafi", email: "h.ouafi@outlook.com", phone: "06 77 88 99 00", birthDate: "1975-04-14", notes: "Implant dentaire prévu", status: "archived", createdAt: "2025-11-10" },
];

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [newPatient, setNewPatient] = useState({
    firstName: "", lastName: "", email: "", phone: "", birthDate: "", notes: ""
  });

  const filtered = patients.filter(p => {
    const q = search.toLowerCase();
    return p.firstName.toLowerCase().includes(q) || 
           p.lastName.toLowerCase().includes(q) || 
           p.email.toLowerCase().includes(q) ||
           p.phone.includes(q);
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const patient: Patient = {
      id: Date.now(),
      ...newPatient,
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setPatients([patient, ...patients]);
    setNewPatient({ firstName: "", lastName: "", email: "", phone: "", birthDate: "", notes: "" });
    setShowModal(false);
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPatient) return;
    setPatients(patients.map(p => p.id === editingPatient.id ? editingPatient : p));
    setEditingPatient(null);
  };

  const handleDelete = (id: number) => {
    if (confirm("Supprimer ce patient ?")) {
      setPatients(patients.filter(p => p.id !== id));
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Patients</h1>
          <p className={styles.pageDesc}>{patients.filter(p => p.status === "active").length} patients actifs</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
          Ajouter un patient
        </button>
      </div>

      {/* Search */}
      <div className={styles.searchBar}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input
          type="text"
          placeholder="Rechercher un patient par nom, email ou téléphone..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* Table */}
      <div className="card" style={{overflow: 'hidden'}}>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Téléphone</th>
                <th>Date de naissance</th>
                <th>Notes</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div className={styles.patientCell}>
                      <div className={styles.avatar}>
                        {p.firstName[0]}{p.lastName[0]}
                      </div>
                      <div>
                        <div className={styles.name}>{p.firstName} {p.lastName}</div>
                        <div className={styles.email}>{p.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{fontSize: '0.88rem'}}>{p.phone}</td>
                  <td style={{fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
                    {new Date(p.birthDate).toLocaleDateString("fr-FR")}
                  </td>
                  <td style={{fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '200px'}}>
                    {p.notes || <span style={{color: 'var(--text-muted)'}}>—</span>}
                  </td>
                  <td>
                    <span className={`badge ${p.status === "active" ? "badge-success" : "badge-warning"}`}>
                      {p.status === "active" ? "Actif" : "Archivé"}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <Link href={`/dashboard/emails/compose?patient=${p.id}`} className={styles.actionBtn} title="Envoyer un email">
                        ✉️
                      </Link>
                      <button onClick={() => setEditingPatient({...p})} className={styles.actionBtn} title="Modifier">
                        ✏️
                      </button>
                      <button onClick={() => handleDelete(p.id)} className={`${styles.actionBtn} ${styles.actionBtnDanger}`} title="Supprimer">
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state">
                      <div className="empty-state-icon">🔍</div>
                      <h3>Aucun patient trouvé</h3>
                      <p>Essayez un autre terme de recherche ou ajoutez un nouveau patient.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{maxWidth: '560px'}}>
            <h2 style={{fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px'}}>Ajouter un patient</h2>
            <form onSubmit={handleAdd} style={{display: 'flex', flexDirection: 'column', gap: '14px'}}>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                <div className="form-group">
                  <label className="form-label">Prénom</label>
                  <input className="form-input" required value={newPatient.firstName} onChange={e => setNewPatient({...newPatient, firstName: e.target.value})} placeholder="Prénom" />
                </div>
                <div className="form-group">
                  <label className="form-label">Nom</label>
                  <input className="form-input" required value={newPatient.lastName} onChange={e => setNewPatient({...newPatient, lastName: e.target.value})} placeholder="Nom" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" required value={newPatient.email} onChange={e => setNewPatient({...newPatient, email: e.target.value})} placeholder="patient@email.com" />
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                <div className="form-group">
                  <label className="form-label">Téléphone</label>
                  <input className="form-input" value={newPatient.phone} onChange={e => setNewPatient({...newPatient, phone: e.target.value})} placeholder="06 XX XX XX XX" />
                </div>
                <div className="form-group">
                  <label className="form-label">Date de naissance</label>
                  <input className="form-input" type="date" value={newPatient.birthDate} onChange={e => setNewPatient({...newPatient, birthDate: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Notes</label>
                <textarea className="form-input" value={newPatient.notes} onChange={e => setNewPatient({...newPatient, notes: e.target.value})} placeholder="Notes optionnelles..." rows={3} />
              </div>
              <div style={{display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px'}}>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-ghost">Annuler</button>
                <button type="submit" className="btn btn-primary">Ajouter</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingPatient && (
        <div className="modal-overlay" onClick={() => setEditingPatient(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{maxWidth: '560px'}}>
            <h2 style={{fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px'}}>Modifier le patient</h2>
            <form onSubmit={handleEdit} style={{display: 'flex', flexDirection: 'column', gap: '14px'}}>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                <div className="form-group">
                  <label className="form-label">Prénom</label>
                  <input className="form-input" required value={editingPatient.firstName} onChange={e => setEditingPatient({...editingPatient, firstName: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Nom</label>
                  <input className="form-input" required value={editingPatient.lastName} onChange={e => setEditingPatient({...editingPatient, lastName: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" required value={editingPatient.email} onChange={e => setEditingPatient({...editingPatient, email: e.target.value})} />
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                <div className="form-group">
                  <label className="form-label">Téléphone</label>
                  <input className="form-input" value={editingPatient.phone} onChange={e => setEditingPatient({...editingPatient, phone: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Date de naissance</label>
                  <input className="form-input" type="date" value={editingPatient.birthDate} onChange={e => setEditingPatient({...editingPatient, birthDate: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Notes</label>
                <textarea className="form-input" value={editingPatient.notes} onChange={e => setEditingPatient({...editingPatient, notes: e.target.value})} rows={3} />
              </div>
              <div style={{display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px'}}>
                <button type="button" onClick={() => setEditingPatient(null)} className="btn btn-ghost">Annuler</button>
                <button type="submit" className="btn btn-primary">Sauvegarder</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
