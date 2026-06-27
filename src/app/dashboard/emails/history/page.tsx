"use client";

import { useState } from "react";
import styles from "./history.module.css";

const mockHistory = [
  { id: 1, patient: "Fatima Ait Brahim", email: "fatima.aitbrahim@gmail.com", subject: "Rappel : Votre rendez-vous dentaire", date: "27 Juin 2026, 10:30", status: "sent", template: "Rappel de rendez-vous" },
  { id: 2, patient: "Mohammed Khalil", email: "m.khalil@outlook.com", subject: "Suivi après votre consultation", date: "26 Juin 2026, 14:15", status: "sent", template: "Suivi post-consultation" },
  { id: 3, patient: "Sara Naciri", email: "s.naciri@yahoo.fr", subject: "Offre spéciale blanchiment", date: "26 Juin 2026, 09:00", status: "sent", template: "Promotion blanchiment" },
  { id: 4, patient: "Ahmed Benali", email: "a.benali@gmail.com", subject: "Rappel contrôle annuel", date: "25 Juin 2026, 16:45", status: "failed", template: "Contrôle annuel" },
  { id: 5, patient: "Khadija El Amrani", email: "k.elamrani@hotmail.com", subject: "Confirmation de rendez-vous", date: "25 Juin 2026, 11:20", status: "sent", template: null },
  { id: 6, patient: "Youssef Tazi", email: "y.tazi@gmail.com", subject: "Bienvenue au cabinet !", date: "24 Juin 2026, 15:00", status: "sent", template: "Bienvenue nouveau patient" },
  { id: 7, patient: "Amina Lahlou", email: "a.lahlou@gmail.com", subject: "Rappel : Votre rendez-vous dentaire", date: "24 Juin 2026, 10:00", status: "sent", template: "Rappel de rendez-vous" },
  { id: 8, patient: "Hassan Ouafi", email: "h.ouafi@outlook.com", subject: "Il est temps pour votre contrôle !", date: "23 Juin 2026, 09:30", status: "sent", template: "Contrôle annuel" },
  { id: 9, patient: "Fatima Ait Brahim", email: "fatima.aitbrahim@gmail.com", subject: "Suivi blanchiment dentaire", date: "22 Juin 2026, 14:00", status: "sent", template: "Suivi post-consultation" },
  { id: 10, patient: "Mohammed Khalil", email: "m.khalil@outlook.com", subject: "Rappel détartrage", date: "20 Juin 2026, 11:00", status: "failed", template: null },
];

export default function HistoryPage() {
  const [filter, setFilter] = useState<"all" | "sent" | "failed">("all");
  const [search, setSearch] = useState("");

  const filtered = mockHistory.filter(e => {
    const matchStatus = filter === "all" || e.status === filter;
    const q = search.toLowerCase();
    const matchSearch = e.patient.toLowerCase().includes(q) || e.email.toLowerCase().includes(q) || e.subject.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const sentCount = mockHistory.filter(e => e.status === "sent").length;
  const failedCount = mockHistory.filter(e => e.status === "failed").length;

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Historique des emails</h1>
          <p className={styles.pageDesc}>{mockHistory.length} emails au total</p>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.miniStats}>
        <div className={`${styles.miniStat} card`}>
          <span className={styles.miniStatValue}>{mockHistory.length}</span>
          <span className={styles.miniStatLabel}>Total</span>
        </div>
        <div className={`${styles.miniStat} card`}>
          <span className={styles.miniStatValue} style={{color: 'var(--success)'}}>{sentCount}</span>
          <span className={styles.miniStatLabel}>Envoyés</span>
        </div>
        <div className={`${styles.miniStat} card`}>
          <span className={styles.miniStatValue} style={{color: 'var(--danger)'}}>{failedCount}</span>
          <span className={styles.miniStatLabel}>Échoués</span>
        </div>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.filterTabs}>
          {([["all", "Tous"], ["sent", "Envoyés"], ["failed", "Échoués"]] as const).map(([key, label]) => (
            <button
              key={key}
              className={`${styles.filterTab} ${filter === key ? styles.filterTabActive : ""}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className={styles.searchBar}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="text" placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{overflow: 'hidden'}}>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Sujet</th>
                <th>Template</th>
                <th>Date</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id}>
                  <td>
                    <div className={styles.patientCell}>
                      <div className={styles.avatar}>
                        {e.patient.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <div className={styles.name}>{e.patient}</div>
                        <div className={styles.email}>{e.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{fontSize: '0.88rem', maxWidth: '250px'}}>{e.subject}</td>
                  <td>
                    {e.template ? (
                      <span className="badge badge-primary">{e.template}</span>
                    ) : (
                      <span style={{fontSize: '0.82rem', color: 'var(--text-muted)'}}>Personnalisé</span>
                    )}
                  </td>
                  <td style={{fontSize: '0.82rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap'}}>{e.date}</td>
                  <td>
                    <span className={`badge ${e.status === "sent" ? "badge-success" : "badge-danger"}`}>
                      {e.status === "sent" ? "✓ Envoyé" : "✗ Échoué"}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5}>
                    <div className="empty-state">
                      <div className="empty-state-icon">📭</div>
                      <h3>Aucun email trouvé</h3>
                      <p>Aucun email ne correspond à vos filtres.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
