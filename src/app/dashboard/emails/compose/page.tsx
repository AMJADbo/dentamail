"use client";

import { useState } from "react";
import styles from "./compose.module.css";

const mockPatients = [
  { id: 1, name: "Fatima Ait Brahim", email: "fatima.aitbrahim@gmail.com" },
  { id: 2, name: "Mohammed Khalil", email: "m.khalil@outlook.com" },
  { id: 3, name: "Sara Naciri", email: "s.naciri@yahoo.fr" },
  { id: 4, name: "Ahmed Benali", email: "a.benali@gmail.com" },
  { id: 5, name: "Khadija El Amrani", email: "k.elamrani@hotmail.com" },
  { id: 6, name: "Youssef Tazi", email: "y.tazi@gmail.com" },
  { id: 7, name: "Amina Lahlou", email: "a.lahlou@gmail.com" },
];

const quickTemplates = [
  { name: "Rappel de rendez-vous", subject: "Rappel : Votre rendez-vous dentaire", body: "Bonjour {prénom},\n\nNous vous rappelons votre rendez-vous prévu le {date} à {heure} au cabinet.\n\nSi vous devez annuler ou reporter, merci de nous contacter au plus vite.\n\nCordialement,\nDr. Karim\nCabinet Dentaire" },
  { name: "Suivi post-consultation", subject: "Suivi après votre visite", body: "Bonjour {prénom},\n\nNous espérons que vous allez bien après votre dernière visite.\n\nN'hésitez pas à nous contacter si vous avez des questions ou des préoccupations.\n\nCordialement,\nDr. Karim\nCabinet Dentaire" },
  { name: "Contrôle annuel", subject: "Il est temps pour votre contrôle annuel !", body: "Bonjour {prénom},\n\nCela fait un moment que nous ne vous avons pas vu ! Nous vous recommandons de planifier votre contrôle dentaire annuel.\n\nPrenez rendez-vous dès maintenant pour maintenir une bonne santé bucco-dentaire.\n\nCordialement,\nDr. Karim\nCabinet Dentaire" },
];

export default function ComposePage() {
  const [selectedPatients, setSelectedPatients] = useState<number[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [search, setSearch] = useState("");

  const filteredPatients = mockPatients.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || p.email.toLowerCase().includes(search.toLowerCase())
  );

  const togglePatient = (id: number) => {
    setSelectedPatients(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedPatients([]);
    } else {
      setSelectedPatients(mockPatients.map(p => p.id));
    }
    setSelectAll(!selectAll);
  };

  const applyTemplate = (template: typeof quickTemplates[0]) => {
    setSubject(template.subject);
    setBody(template.body);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPatients.length === 0) return;
    setSending(true);
    // TODO: Send via Resend API
    await new Promise(r => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setSubject("");
    setBody("");
    setSelectedPatients([]);
    setSelectAll(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Composer un email</h1>
          <p className={styles.pageDesc}>Envoyez un email à un ou plusieurs patients</p>
        </div>
      </div>

      <div className={styles.composeGrid}>
        {/* Left: Recipients */}
        <div className={`${styles.recipients} card`}>
          <div className={styles.recipientsHeader}>
            <h3>Destinataires</h3>
            <button onClick={handleSelectAll} className="btn btn-ghost btn-sm">
              {selectAll ? "Tout désélectionner" : "Tout sélectionner"}
            </button>
          </div>
          <div className={styles.recipientSearch}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input
              type="text"
              placeholder="Rechercher..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className={styles.recipientList}>
            {filteredPatients.map(p => (
              <label key={p.id} className={`${styles.recipientItem} ${selectedPatients.includes(p.id) ? styles.recipientSelected : ""}`}>
                <input
                  type="checkbox"
                  checked={selectedPatients.includes(p.id)}
                  onChange={() => togglePatient(p.id)}
                  className={styles.checkbox}
                />
                <div className={styles.recipientAvatar}>
                  {p.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div className={styles.recipientInfo}>
                  <span className={styles.recipientName}>{p.name}</span>
                  <span className={styles.recipientEmail}>{p.email}</span>
                </div>
              </label>
            ))}
          </div>
          <div className={styles.recipientCount}>
            {selectedPatients.length} patient{selectedPatients.length !== 1 ? "s" : ""} sélectionné{selectedPatients.length !== 1 ? "s" : ""}
          </div>
        </div>

        {/* Right: Compose */}
        <div className={styles.composeArea}>
          {/* Quick Templates */}
          <div className={styles.templates}>
            <span className={styles.templatesLabel}>Templates rapides :</span>
            {quickTemplates.map((t, i) => (
              <button key={i} onClick={() => applyTemplate(t)} className={styles.templateBtn}>
                {t.name}
              </button>
            ))}
          </div>

          <form onSubmit={handleSend} className={`${styles.composeForm} card`}>
            <div className="form-group">
              <label className="form-label">Sujet</label>
              <input
                className="form-input"
                placeholder="Objet de l'email..."
                value={subject}
                onChange={e => setSubject(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                className="form-input"
                placeholder="Rédigez votre message ici...

Astuce : Utilisez {prénom} pour personnaliser le message pour chaque patient."
                value={body}
                onChange={e => setBody(e.target.value)}
                required
                style={{minHeight: '280px'}}
              />
            </div>
            <div className={styles.composeActions}>
              <div className={styles.composeHint}>
                💡 Utilisez <code>{'{prénom}'}</code> et <code>{'{nom}'}</code> pour personnaliser
              </div>
              <button
                type="submit"
                className={`btn btn-primary ${styles.sendBtn}`}
                disabled={sending || selectedPatients.length === 0}
              >
                {sending ? (
                  <>
                    <span className={styles.spinner}></span>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22 11 13 2 9z"/></svg>
                    Envoyer ({selectedPatients.length})
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Toast */}
      {sent && (
        <div className="toast toast-success">
          ✓ Email envoyé à {selectedPatients.length || "tous les"} patient(s) avec succès !
        </div>
      )}
    </div>
  );
}
