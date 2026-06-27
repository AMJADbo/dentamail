"use client";

import Link from "next/link";
import styles from "./dashboardPage.module.css";

// Mock data — will be replaced with Supabase queries
const stats = [
  { label: "Patients", value: "124", icon: "👥", color: "#1B4965", bg: "#BEE3F8" },
  { label: "Emails envoyés", value: "847", icon: "✉️", color: "#2DA06E", bg: "#D1FAE5" },
  { label: "Ce mois-ci", value: "63", icon: "📈", color: "#F59E0B", bg: "#FEF3C7" },
  { label: "Taux d'envoi", value: "98%", icon: "✅", color: "#10B981", bg: "#D1FAE5" },
];

const recentEmails = [
  { patient: "Fatima Ait Brahim", email: "fatima.aitbrahim@gmail.com", subject: "Rappel de votre rendez-vous", date: "27 Juin 2026", status: "sent" },
  { patient: "Mohammed Khalil", email: "m.khalil@outlook.com", subject: "Suivi après votre consultation", date: "26 Juin 2026", status: "sent" },
  { patient: "Sara Naciri", email: "s.naciri@yahoo.fr", subject: "Offre spéciale blanchiment", date: "26 Juin 2026", status: "sent" },
  { patient: "Ahmed Benali", email: "a.benali@gmail.com", subject: "Rappel contrôle annuel", date: "25 Juin 2026", status: "failed" },
  { patient: "Khadija El Amrani", email: "k.elamrani@hotmail.com", subject: "Confirmation de rendez-vous", date: "25 Juin 2026", status: "sent" },
];

const recentPatients = [
  { name: "Youssef Tazi", email: "y.tazi@gmail.com", addedAt: "Aujourd'hui" },
  { name: "Amina Lahlou", email: "a.lahlou@gmail.com", addedAt: "Hier" },
  { name: "Hassan Ouafi", email: "h.ouafi@outlook.com", addedAt: "25 Juin" },
];

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Tableau de bord</h1>
          <p className={styles.pageDesc}>Vue d&apos;ensemble de votre activité</p>
        </div>
        <Link href="/dashboard/emails/compose" className="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
          Nouvel email
        </Link>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {stats.map((stat, i) => (
          <div key={i} className={`${styles.statCard} card`}>
            <div className={styles.statIcon} style={{ background: stat.bg, color: stat.color }}>
              {stat.icon}
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className={styles.contentGrid}>
        {/* Recent Emails */}
        <div className={`${styles.section} card`}>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Emails récents</h2>
            <Link href="/dashboard/emails/history" className={styles.sectionLink}>Voir tout →</Link>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Sujet</th>
                  <th>Date</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {recentEmails.map((em, i) => (
                  <tr key={i}>
                    <td>
                      <div className={styles.patientCell}>
                        <div className={styles.patientAvatar}>
                          {em.patient.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <div className={styles.patientName}>{em.patient}</div>
                          <div className={styles.patientEmail}>{em.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{em.subject}</td>
                    <td style={{color: 'var(--text-secondary)', fontSize: '0.85rem'}}>{em.date}</td>
                    <td>
                      <span className={`badge ${em.status === "sent" ? "badge-success" : "badge-danger"}`}>
                        {em.status === "sent" ? "Envoyé" : "Échoué"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Patients */}
        <div className={`${styles.section} ${styles.sectionSmall} card`}>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Nouveaux patients</h2>
            <Link href="/dashboard/patients" className={styles.sectionLink}>Voir tout →</Link>
          </div>
          <div className={styles.recentPatients}>
            {recentPatients.map((p, i) => (
              <div key={i} className={styles.recentPatient}>
                <div className={styles.patientAvatar}>
                  {p.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div className={styles.recentPatientInfo}>
                  <span className={styles.patientName}>{p.name}</span>
                  <span className={styles.patientEmail}>{p.email}</span>
                </div>
                <span className={styles.recentPatientDate}>{p.addedAt}</span>
              </div>
            ))}
          </div>
          <Link href="/dashboard/patients/new" className={`btn btn-outline ${styles.addPatientBtn}`}>
            + Ajouter un patient
          </Link>

          {/* Quick Actions */}
          <div className={styles.quickActions}>
            <h3 className={styles.sectionTitle} style={{marginTop: '24px', marginBottom: '12px'}}>Actions rapides</h3>
            <Link href="/dashboard/emails/compose" className={styles.quickAction}>
              <span>✉️</span> Envoyer un email
            </Link>
            <Link href="/dashboard/patients/new" className={styles.quickAction}>
              <span>👤</span> Ajouter un patient
            </Link>
            <Link href="/dashboard/emails/templates" className={styles.quickAction}>
              <span>📋</span> Gérer les templates
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
