"use client";

import { useState } from "react";
import styles from "./templates.module.css";

interface Template {
  id: number;
  name: string;
  subject: string;
  body: string;
  category: string;
}

const defaultTemplates: Template[] = [
  { id: 1, name: "Rappel de rendez-vous", subject: "Rappel : Votre rendez-vous dentaire", body: "Bonjour {prénom},\n\nNous vous rappelons votre rendez-vous prévu le {date} à {heure} au cabinet.\n\nSi vous devez annuler ou reporter, merci de nous contacter.\n\nCordialement,\n{signature}", category: "Rappel" },
  { id: 2, name: "Suivi post-consultation", subject: "Comment allez-vous après votre visite ?", body: "Bonjour {prénom},\n\nNous espérons que tout va bien suite à votre dernière visite.\n\nN'hésitez pas à nous contacter si vous avez la moindre question.\n\nCordialement,\n{signature}", category: "Suivi" },
  { id: 3, name: "Contrôle annuel", subject: "Il est temps pour votre contrôle annuel !", body: "Bonjour {prénom},\n\nCela fait un moment ! Nous vous recommandons de planifier votre contrôle dentaire annuel.\n\nPrenez rendez-vous pour maintenir votre santé bucco-dentaire.\n\nCordialement,\n{signature}", category: "Rappel" },
  { id: 4, name: "Bienvenue nouveau patient", subject: "Bienvenue au cabinet !", body: "Bonjour {prénom},\n\nNous sommes ravis de vous compter parmi nos patients.\n\nN'hésitez pas à nous poser vos questions, nous sommes à votre disposition.\n\nCordialement,\n{signature}", category: "Accueil" },
  { id: 5, name: "Promotion blanchiment", subject: "Offre spéciale blanchiment dentaire 🦷", body: "Bonjour {prénom},\n\nProfitez de notre offre spéciale blanchiment dentaire ce mois-ci !\n\nContactez-nous pour en savoir plus et réserver votre séance.\n\nCordialement,\n{signature}", category: "Promo" },
];

const categoryColors: Record<string, string> = {
  "Rappel": "badge-warning",
  "Suivi": "badge-info",
  "Accueil": "badge-success",
  "Promo": "badge-primary",
  "Personnalisé": "badge-danger",
};

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>(defaultTemplates);
  const [editing, setEditing] = useState<Template | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [newTemplate, setNewTemplate] = useState({ name: "", subject: "", body: "", category: "Personnalisé" });
  const [preview, setPreview] = useState<Template | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setTemplates([...templates, { ...newTemplate, id: Date.now() }]);
    setNewTemplate({ name: "", subject: "", body: "", category: "Personnalisé" });
    setShowNew(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setTemplates(templates.map(t => t.id === editing.id ? editing : t));
    setEditing(null);
  };

  const handleDelete = (id: number) => {
    if (confirm("Supprimer ce template ?")) {
      setTemplates(templates.filter(t => t.id !== id));
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Templates d&apos;emails</h1>
          <p className={styles.pageDesc}>{templates.length} modèles disponibles</p>
        </div>
        <button onClick={() => setShowNew(true)} className="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
          Nouveau template
        </button>
      </div>

      <div className={styles.grid}>
        {templates.map(t => (
          <div key={t.id} className={`${styles.templateCard} card`}>
            <div className={styles.templateHeader}>
              <span className={`badge ${categoryColors[t.category] || "badge-info"}`}>{t.category}</span>
              <div className={styles.templateActions}>
                <button onClick={() => setPreview(t)} className={styles.actionBtn} title="Prévisualiser">👁️</button>
                <button onClick={() => setEditing({...t})} className={styles.actionBtn} title="Modifier">✏️</button>
                <button onClick={() => handleDelete(t.id)} className={`${styles.actionBtn} ${styles.actionDanger}`} title="Supprimer">🗑️</button>
              </div>
            </div>
            <h3 className={styles.templateName}>{t.name}</h3>
            <p className={styles.templateSubject}>Sujet : {t.subject}</p>
            <p className={styles.templatePreview}>{t.body.slice(0, 120)}...</p>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {preview && (
        <div className="modal-overlay" onClick={() => setPreview(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{maxWidth: '600px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
              <h2 style={{fontSize: '1.1rem', fontWeight: 700}}>{preview.name}</h2>
              <button onClick={() => setPreview(null)} className="btn btn-ghost btn-sm">✕</button>
            </div>
            <div className={styles.previewEmail}>
              <div className={styles.previewSubject}><strong>Sujet :</strong> {preview.subject}</div>
              <div className={styles.previewBody}>{preview.body}</div>
            </div>
          </div>
        </div>
      )}

      {/* New Template Modal */}
      {showNew && (
        <div className="modal-overlay" onClick={() => setShowNew(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{maxWidth: '560px'}}>
            <h2 style={{fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px'}}>Nouveau template</h2>
            <form onSubmit={handleAdd} style={{display: 'flex', flexDirection: 'column', gap: '14px'}}>
              <div className="form-group">
                <label className="form-label">Nom du template</label>
                <input className="form-input" required value={newTemplate.name} onChange={e => setNewTemplate({...newTemplate, name: e.target.value})} placeholder="Ex: Rappel de rendez-vous" />
              </div>
              <div className="form-group">
                <label className="form-label">Sujet de l&apos;email</label>
                <input className="form-input" required value={newTemplate.subject} onChange={e => setNewTemplate({...newTemplate, subject: e.target.value})} placeholder="Ex: Rappel : Votre prochain rendez-vous" />
              </div>
              <div className="form-group">
                <label className="form-label">Corps du message</label>
                <textarea className="form-input" required value={newTemplate.body} onChange={e => setNewTemplate({...newTemplate, body: e.target.value})} placeholder="Rédigez votre template ici..." rows={8} />
              </div>
              <div style={{display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px'}}>
                <button type="button" onClick={() => setShowNew(false)} className="btn btn-ghost">Annuler</button>
                <button type="submit" className="btn btn-primary">Créer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editing && (
        <div className="modal-overlay" onClick={() => setEditing(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{maxWidth: '560px'}}>
            <h2 style={{fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px'}}>Modifier le template</h2>
            <form onSubmit={handleSaveEdit} style={{display: 'flex', flexDirection: 'column', gap: '14px'}}>
              <div className="form-group">
                <label className="form-label">Nom</label>
                <input className="form-input" required value={editing.name} onChange={e => setEditing({...editing, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Sujet</label>
                <input className="form-input" required value={editing.subject} onChange={e => setEditing({...editing, subject: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Corps</label>
                <textarea className="form-input" required value={editing.body} onChange={e => setEditing({...editing, body: e.target.value})} rows={8} />
              </div>
              <div style={{display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px'}}>
                <button type="button" onClick={() => setEditing(null)} className="btn btn-ghost">Annuler</button>
                <button type="submit" className="btn btn-primary">Sauvegarder</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
