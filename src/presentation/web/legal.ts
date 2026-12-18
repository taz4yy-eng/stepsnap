import type { UiLang } from "./i18n.js";
import { renderShell } from "./landing.js";
import { escapeHtml } from "./theme.js";

const LEGAL_CSS = [
  ".legal{max-width:740px;margin:0 auto;padding:38px 18px 64px}",
  ".legal h1{font-size:clamp(28px,4.5vw,38px);line-height:1.12;letter-spacing:-.03em;margin:0 0 8px;font-weight:800}",
  ".legal .updated{color:var(--muted);font-size:14px;margin:0 0 28px}",
  ".legal-card{background:var(--surface);border:1px solid var(--hairline);border-radius:var(--radius);padding:24px;box-shadow:var(--shadow)}",
  ".legal h2{font-size:18px;font-weight:800;margin:22px 0 8px;color:var(--ink)}",
  ".legal h2:first-child{margin-top:0}",
  ".legal p{margin:0 0 12px;color:var(--muted);font-size:15.5px;line-height:1.65}",
  ".legal p:last-child{margin-bottom:0}",
].join("");

interface LegalDoc {
  title: string;
  description: string;
  updated: string;
  sections: Array<[string, string]>;
}

function privacy(lang: UiLang, email: string): LegalDoc {
  const mail = '<a href="mailto:' + escapeHtml(email) + '">' + escapeHtml(email) + "</a>";
  const docs: Record<UiLang, LegalDoc> = {
    bg: {
      title: "Политика за поверителност · StepSnap",
      description: "Как StepSnap обработва данните при създаване и споделяне на уроци и процеси.",
      updated: "Последна актуализация: декември 2026 г.",
      sections: [
        ["Какво съхраняваме", "<p>StepSnap пази само уроците, снимките и стъпките, които изрично създадеш, за да можеш да ги отваряш и споделяш чрез линк.</p>"],
        ["Без излишно проследяване", "<p>Не продаваме лични данни и не използваме рекламни тракери. Избраният език, тема и статус на въведението се пазят локално в браузъра ти.</p>"],
        ["AI тренировка", "<p>Въпросите в полето „Пробвай сам с AI“ се използват единствено за генериране на отговор. Не въвеждай ПИН, пароли или номера на банкови карти.</p>"],
        ["Контакт", "<p>За въпроси или изтриване на данни пиши на " + mail + ".</p>"],
      ],
    },
    en: {
      title: "Privacy Policy · StepSnap",
      description: "How StepSnap handles data when creating and sharing AI guides and processes.",
      updated: "Last updated: December 2026",
      sections: [
        ["What we store", "<p>StepSnap stores only the guides, photos, and steps you explicitly create so you can open and share them via a link.</p>"],
        ["No ad tracking", "<p>We do not sell personal data or run advertising trackers. Your theme, language, and tutorial dismissal stay locally in your browser.</p>"],
        ["AI practice", "<p>Messages typed in “Practice with AI” are used solely to generate a reply. Never enter PINs, passwords, or bank card numbers.</p>"],
        ["Contact", "<p>For privacy questions or deletion requests, email " + mail + ".</p>"],
      ],
    },
    es: {
      title: "Política de privacidad · StepSnap",
      description: "Cómo trata StepSnap los datos al crear y compartir guías de IA y procesos.",
      updated: "Última actualización: diciembre de 2026",
      sections: [
        ["Qué guardamos", "<p>StepSnap guarda únicamente las guías, fotos y pasos que creas expresamente para poder abrirlos y compartirlos con un enlace.</p>"],
        ["Sin rastreo publicitario", "<p>No vendemos datos personales ni usamos rastreadores publicitarios. Tu idioma, tema y estado del tutorial se guardan en tu navegador.</p>"],
        ["Práctica con IA", "<p>Los mensajes en «Practicar con IA» se usan solo para generar la respuesta. Nunca escribas tu PIN, contraseñas ni números de tarjeta.</p>"],
        ["Contacto", "<p>Para dudas o solicitudes de borrado, escribe a " + mail + ".</p>"],
      ],
    },
    it: {
      title: "Informativa sulla privacy · StepSnap",
      description: "Come StepSnap gestisce i dati quando crei e condividi guide IA e processi.",
      updated: "Ultimo aggiornamento: dicembre 2026",
      sections: [
        ["Cosa conserviamo", "<p>StepSnap conserva solo le guide, le foto e i passi che crei esplicitamente per poterli aprire e condividere tramite link.</p>"],
        ["Nessun tracciamento pubblicitario", "<p>Non vendiamo dati personali né usiamo tracker pubblicitari. Lingua, tema e stato del tutorial restano nel tuo browser.</p>"],
        ["Pratica con l’IA", "<p>I messaggi in «Prova con l’IA» servono solo a generare la risposta. Non inserire mai PIN, password o numeri di carta.</p>"],
        ["Contatti", "<p>Per domande o richieste di cancellazione, scrivi a " + mail + ".</p>"],
      ],
    },
    fr: {
      title: "Politique de confidentialité · StepSnap",
      description: "Comment StepSnap traite vos données lors de la création et du partage de guides IA.",
      updated: "Dernière mise à jour : décembre 2026",
      sections: [
        ["Ce que nous stockons", "<p>StepSnap conserve uniquement les guides, photos et étapes que vous créez afin de pouvoir les ouvrir et les partager par lien.</p>"],
        ["Aucun suivi publicitaire", "<p>Nous ne vendons aucune donnée personnelle et n’utilisons pas de traceurs publicitaires. Votre langue, thème et statut du tutoriel restent dans votre navigateur.</p>"],
        ["Entraînement IA", "<p>Les messages saisis dans « Essayer avec l’IA » servent uniquement à générer une réponse. N’entrez jamais de code PIN, mot de passe ou numéro de carte bancaire.</p>"],
        ["Contact", "<p>Pour toute question ou demande de suppression, écrivez à " + mail + ".</p>"],
      ],
    },
  };
  return docs[lang];
}

function terms(lang: UiLang, email: string): LegalDoc {
  const mail = '<a href="mailto:' + escapeHtml(email) + '">' + escapeHtml(email) + "</a>";
  const docs: Record<UiLang, LegalDoc> = {
    bg: {
      title: "Условия за ползване · StepSnap",
      description: "Условия за ползване на StepSnap.",
      updated: "Последна актуализация: декември 2026 г.",
      sections: [
        ["Услугата", "<p>StepSnap предоставя визуални уроци за работа с AI и споделяеми инструкции стъпка по стъпка.</p>"],
        ["Безопасност", "<p>Уроците са с образователна цел. При въпроси за здраве, лекарства или финанси винаги проверявай с лекар, аптекар, банка или близък.</p>"],
        ["Отговорно ползване", "<p>Не използвай услугата за незаконно съдържание или злоупотреба. Можем да ограничим достъпа при сериозни нарушения.</p>"],
        ["Контакт", "<p>Свържи се с нас на " + mail + ".</p>"],
      ],
    },
    en: {
      title: "Terms of Use · StepSnap",
      description: "Terms of use for StepSnap.",
      updated: "Last updated: December 2026",
      sections: [
        ["The service", "<p>StepSnap provides visual AI lessons and shareable step-by-step process guides.</p>"],
        ["Safety", "<p>Guides are for educational use. For medical, medication, or financial decisions, always confirm with a doctor, pharmacist, bank, or family member.</p>"],
        ["Acceptable use", "<p>Do not use StepSnap for unlawful content or abuse. We may restrict access in case of serious breaches.</p>"],
        ["Contact", "<p>Reach us at " + mail + ".</p>"],
      ],
    },
    es: {
      title: "Términos de uso · StepSnap",
      description: "Condiciones de uso de StepSnap.",
      updated: "Última actualización: diciembre de 2026",
      sections: [
        ["El servicio", "<p>StepSnap ofrece lecciones visuales de IA y guías paso a paso fáciles de compartir.</p>"],
        ["Seguridad", "<p>Las guías tienen fines educativos. Para decisiones médicas o financieras, consulta siempre con un profesional, tu banco o un familiar.</p>"],
        ["Uso adecuado", "<p>No utilices StepSnap para contenido ilícito ni abusos. Podemos restringir el acceso ante incumplimientos graves.</p>"],
        ["Contacto", "<p>Escríbenos a " + mail + ".</p>"],
      ],
    },
    it: {
      title: "Termini di utilizzo · StepSnap",
      description: "Termini di utilizzo di StepSnap.",
      updated: "Ultimo aggiornamento: dicembre 2026",
      sections: [
        ["Il servizio", "<p>StepSnap offre lezioni visive sull’IA e guide passo dopo passo condivisibili.</p>"],
        ["Sicurezza", "<p>Le guide hanno scopo educativo. Per decisioni mediche o finanziarie chiedi sempre conferma a un medico, farmacista, banca o familiare.</p>"],
        ["Uso corretto", "<p>Non utilizzare StepSnap per contenuti illeciti o abusi. Possiamo limitare l’accesso in caso di violazioni gravi.</p>"],
        ["Contatti", "<p>Scrivici a " + mail + ".</p>"],
      ],
    },
    fr: {
      title: "Conditions d’utilisation · StepSnap",
      description: "Conditions d’utilisation de StepSnap.",
      updated: "Dernière mise à jour : décembre 2026",
      sections: [
        ["Le service", "<p>StepSnap propose des leçons visuelles sur l’IA et des procédures étape par étape partageables.</p>"],
        ["Sécurité", "<p>Les guides sont à but éducatif. Pour toute décision médicale ou financière, vérifiez toujours avec un médecin, pharmacien, banque ou proche.</p>"],
        ["Utilisation responsable", "<p>N’utilisez pas StepSnap pour du contenu illicite ou des abus. Nous pouvons limiter l’accès en cas de manquement grave.</p>"],
        ["Contact", "<p>Écrivez-nous à " + mail + ".</p>"],
      ],
    },
  };
  return docs[lang];
}

function renderLegal(doc: LegalDoc, lang: UiLang, path: string, supportEmail: string): string {
  const body =
    '<div class="legal"><h1>' +
    escapeHtml(doc.title.split(" · ")[0]!) +
    '</h1><p class="updated">' +
    escapeHtml(doc.updated) +
    '</p><div class="legal-card">' +
    doc.sections.map((s) => "<h2>" + escapeHtml(s[0]) + "</h2>" + s[1]).join("") +
    "</div></div>";
  return renderShell({
    lang,
    title: doc.title,
    description: doc.description,
    path,
    body,
    css: LEGAL_CSS,
    supportEmail,
    showHowItWorks: false,
  });
}

export function renderPrivacy(lang: UiLang, supportEmail: string): string {
  return renderLegal(privacy(lang, supportEmail), lang, "/privacy", supportEmail);
}

export function renderTerms(lang: UiLang, supportEmail: string): string {
  return renderLegal(terms(lang, supportEmail), lang, "/terms", supportEmail);
}
