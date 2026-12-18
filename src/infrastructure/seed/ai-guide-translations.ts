import type { AiGuide, AiGuideStep } from "../../domain/ai-guide.js";

export type SupportedLang = "bg" | "en" | "es" | "it" | "fr";

interface StepTranslation {
  title: string;
  instruction: string;
  sayOrType: string | null;
  tip: string | null;
  buttonHint: string | null;
  whereToTap: string | null;
  whenToTap: string | null;
}

interface GuideTranslation {
  title: string;
  subtitle: string;
  personalNote: string;
  whatAiCanDo: string;
  steps: StepTranslation[];
}

const TRANSLATIONS: Record<Exclude<SupportedLang, "bg">, Record<string, GuideTranslation>> = {
  en: {
    "guide-voice-basics": {
      title: "First steps with ChatGPT: what it can do for you",
      subtitle: "Talk to your phone naturally, as you would to someone close to you — no typing, no pressure.",
      personalNote: "You cannot break anything here — just tap the blue button and read at your own pace.",
      whatAiCanDo:
        "ChatGPT is a calm, patient helper on your phone. Ask it anything in plain English — recipes, medicine leaflets, bills, polite letters, or how to get something done on a website.",
      steps: [
        {
          title: "Open ChatGPT on your phone",
          instruction: "Tap the ChatGPT icon once. A clean screen opens, ready to hear your question.",
          sayOrType: null,
          tip: "No complicated menus — everything you need sits along the bottom row.",
          buttonHint: "ChatGPT icon",
          whereToTap: "The ChatGPT icon on your home screen",
          whenToTap: "Whenever you want to ask something",
        },
        {
          title: "Tap the microphone and speak your question",
          instruction: "Touch the small microphone at the bottom-right and speak calmly, as if talking to a neighbor.",
          sayOrType: "Hello! Tell me in simple words 3 ways you can help me every day.",
          tip: "If the phone asks for microphone permission, tap Allow.",
          buttonHint: "Microphone",
          whereToTap: "The microphone at the bottom-right",
          whenToTap: "Right after opening ChatGPT",
        },
        {
          title: "Send and read the answer calmly",
          instruction: "Tap the send arrow and wait two seconds. If anything feels unclear, ask it to explain more simply.",
          sayOrType: "Please explain that more briefly and in simpler words.",
          tip: "You can ask as many times as you like — there are no wrong questions.",
          buttonHint: "Send",
          whereToTap: "The send arrow at the bottom-right",
          whenToTap: "Once you finish speaking your question",
        },
      ],
    },
    "guide-photo-medicine-bill": {
      title: "Snap a medicine leaflet or bill to understand it",
      subtitle: "Take a photo of fine print and get a clear, calm explanation in seconds.",
      personalNote: "Place the leaflet or bill near a bright window so every word is sharp and easy to read.",
      whatAiCanDo:
        "AI can read a photo of a medicine leaflet, utility bill, or letter and pull out the key facts in plain, everyday words.",
      steps: [
        {
          title: "Take a clear photo of the page",
          instruction: "Tap the camera icon at the bottom-left, point your phone at the leaflet or bill, and snap a close shot.",
          sayOrType: null,
          tip: "Hold the phone steady for one second so the text stays crisp.",
          buttonHint: "Camera",
          whereToTap: "The camera icon at the bottom-left",
          whenToTap: "Once the page is in good light",
        },
        {
          title: "Ask what the photo says",
          instruction: "Tap the message box at the bottom and say or type what you want to understand.",
          sayOrType: "Explain in simple English what this photo says and what matters most.",
          tip: "For a utility bill, try asking: “How much do I owe and by what date?”",
          buttonHint: "Message box",
          whereToTap: "The message box at the bottom-center",
          whenToTap: "As soon as the photo appears",
        },
        {
          title: "Send and double-check what matters",
          instruction: "Tap the send arrow and read slowly. For exact medicine dosage, always confirm with your doctor or pharmacist.",
          sayOrType: "Is there anything important I should watch out for here?",
          tip: "Keep the medicine box nearby when speaking with your pharmacist.",
          buttonHint: "Send",
          whereToTap: "The send arrow at the bottom-right",
          whenToTap: "Once both the photo and question are ready",
        },
      ],
    },
    "guide-write-message": {
      title: "Upload a photo or document to any website with AI",
      subtitle: "When a website asks for a file, photo, or form — AI shows you the exact buttons to tap.",
      personalNote: "If you ever get stuck on a website, take a screenshot and ask ChatGPT which button to press next.",
      whatAiCanDo:
        "When you need to upload a photo, attach a document, or fill out an online form, AI walks you through each button in order and drafts the text for you.",
      steps: [
        {
          title: "Attach a screenshot or document",
          instruction: "Tap the “+” button at the bottom-left and pick a photo from your gallery or the file you are working with.",
          sayOrType: null,
          tip: "A screenshot of the website lets AI see the exact buttons in front of you.",
          buttonHint: "+ button",
          whereToTap: "The “+” (Attach) button at the bottom-left",
          whenToTap: "When you want AI to see your screen or file",
        },
        {
          title: "Say what you want to upload or write",
          instruction: "Type or dictate which website you are on and what you want to do — upload a photo, post a listing, or send a request.",
          sayOrType: "I want to upload a photo and a short description on this website. Show me step by step where to tap.",
          tip: "Use your own words — you never need technical terms.",
          buttonHint: "Message box",
          whereToTap: "The message box at the bottom-center",
          whenToTap: "Right after the file attaches",
        },
        {
          title: "Send and follow one step at a time",
          instruction: "Tap the send arrow. AI gives you the exact buttons in order plus ready-made text you can copy straight in.",
          sayOrType: "Also write a short, polite text I can copy straight into the website.",
          tip: "Never upload photos of an ID card or bank card to unfamiliar websites.",
          buttonHint: "Send",
          whereToTap: "The send arrow at the bottom-right",
          whenToTap: "When your question is ready",
        },
      ],
    },
    "guide-scam-check": {
      title: "Check if an SMS or phone call is a scam",
      subtitle: "Pause for 10 seconds and check with AI before tapping any link or sharing a code.",
      personalNote: "Rule #1: never rush when someone asks for money, a PIN, or an SMS verification code.",
      whatAiCanDo:
        "AI spots common scams about “blocked cards”, “waiting parcels”, or “urgent transfers” right away and tells you calmly if a message is unsafe.",
      steps: [
        {
          title: "Paste or dictate the message",
          instruction: "Do NOT tap the link in the SMS. Open ChatGPT and paste the text or describe what the caller said.",
          sayOrType: "I received this message. Is it a scam and what should I do? Here is the text: ",
          tip: "You can also screenshot the SMS and attach it with the “+” button.",
          buttonHint: "Message box",
          whereToTap: "The message box at the bottom-center",
          whenToTap: "Before tapping any link",
        },
        {
          title: "Send for a quick safety check",
          instruction: "Tap the send arrow. In seconds, AI highlights every warning sign.",
          sayOrType: null,
          tip: "A real bank never asks for your PIN, password, or one-time SMS code.",
          buttonHint: "Send",
          whereToTap: "The send arrow at the bottom-right",
          whenToTap: "As soon as you add the message text",
        },
        {
          title: "Delete it and verify calmly with family",
          instruction: "If AI warns it looks suspicious, simply delete it. If unsure about your bank, call the number on the back of your card.",
          sayOrType: "How do I block this phone number on my phone?",
          tip: "Checking one extra time is always better than rushing.",
          buttonHint: null,
          whereToTap: "The official number on the back of your bank card or a family member",
          whenToTap: "If AI says the message looks suspicious",
        },
      ],
    },
  },
  es: {
    "guide-voice-basics": {
      title: "Primeros pasos con ChatGPT: qué puede hacer por ti",
      subtitle: "Habla con tu teléfono con naturalidad, como con alguien cercano — sin escribir y sin miedo.",
      personalNote: "Aquí no puedes estropear nada: solo toca el botón azul y lee con calma.",
      whatAiCanDo:
        "ChatGPT es un ayudante paciente en tu teléfono. Puedes preguntarle cualquier cosa en español: recetas, prospectos, facturas, cartas o cómo hacer un trámite en una web.",
      steps: [
        {
          title: "Abre ChatGPT en tu teléfono",
          instruction: "Toca una vez el icono de ChatGPT. Se abrirá una pantalla limpia, lista para escucharte.",
          sayOrType: null,
          tip: "Sin menús complicados: todo lo que necesitas está en la fila inferior.",
          buttonHint: "Icono ChatGPT",
          whereToTap: "El icono de ChatGPT en la pantalla principal",
          whenToTap: "Cuando quieras preguntar algo",
        },
        {
          title: "Toca el micrófono y di tu pregunta",
          instruction: "Pulsa el pequeño micrófono abajo a la derecha y habla despacio, como con un vecino.",
          sayOrType: "¡Hola! Dime con palabras sencillas 3 cosas en las que puedes ayudarme cada día.",
          tip: "Si el teléfono pide permiso para el micrófono, toca «Permitir».",
          buttonHint: "Micrófono",
          whereToTap: "El micrófono abajo a la derecha",
          whenToTap: "Nada más abrir ChatGPT",
        },
        {
          title: "Envía y lee la respuesta con calma",
          instruction: "Toca la flecha de enviar y espera dos segundos. Si algo no queda claro, pídele que lo explique más sencillo.",
          sayOrType: "Por favor, explícamelo más breve y con palabras más sencillas.",
          tip: "Puedes preguntar todas las veces que quieras: no existen preguntas malas.",
          buttonHint: "Enviar",
          whereToTap: "La flecha de enviar abajo a la derecha",
          whenToTap: "Cuando termines de hacer tu pregunta",
        },
      ],
    },
    "guide-photo-medicine-bill": {
      title: "Fotografía un medicamento o factura para entenderlo",
      subtitle: "Haz una foto a la letra pequeña y recibe una explicación clara en segundos.",
      personalNote: "Coloca el papel cerca de una ventana con luz para que las letras se vean nítidas.",
      whatAiCanDo:
        "La IA puede leer la foto de un prospecto, recibo de luz o carta y resumir lo importante con palabras claras.",
      steps: [
        {
          title: "Haz una foto clara del texto",
          instruction: "Toca el icono de la cámara abajo a la izquierda, apunta al papel y haz una foto de cerca.",
          sayOrType: null,
          tip: "Mantén el teléfono quieto un segundo para que no salga borrosa.",
          buttonHint: "Cámara",
          whereToTap: "El icono de cámara abajo a la izquierda",
          whenToTap: "Cuando el papel esté bien iluminado",
        },
        {
          title: "Pregunta qué dice la foto",
          instruction: "Toca el cuadro de mensaje abajo y di o escribe qué quieres saber.",
          sayOrType: "Explícame con palabras sencillas en español qué dice esta foto y qué es lo más importante.",
          tip: "Para una factura puedes preguntar: «¿Cuánto debo pagar y hasta qué fecha?»",
          buttonHint: "Cuadro de mensaje",
          whereToTap: "El cuadro de texto abajo en el centro",
          whenToTap: "En cuanto aparezca la foto",
        },
        {
          title: "Envía y revisa lo importante",
          instruction: "Toca la flecha y lee despacio. Para la dosis exacta de un medicamento, consulta siempre a tu médico o farmacéutico.",
          sayOrType: "¿Hay algo importante a lo que deba prestar atención aquí?",
          tip: "Ten la caja del medicamento a mano cuando hables con el farmacéutico.",
          buttonHint: "Enviar",
          whereToTap: "La flecha de enviar abajo a la derecha",
          whenToTap: "Cuando la foto y la pregunta estén listas",
        },
      ],
    },
    "guide-write-message": {
      title: "Cómo subir una foto o documento a una web con IA",
      subtitle: "Cuando una web pide un archivo, foto o formulario, la IA te indica exactamente dónde pulsar.",
      personalNote: "Si te bloqueas en una página, haz una captura de pantalla y pregúntale a ChatGPT qué botón tocar.",
      whatAiCanDo:
        "Cuando necesitas subir una foto, adjuntar un documento o rellenar un formulario, la IA te muestra cada botón en orden y redacta el texto por ti.",
      steps: [
        {
          title: "Adjunta una captura o documento",
          instruction: "Toca el botón «+» abajo a la izquierda y elige una foto de tu galería o el archivo con el que trabajas.",
          sayOrType: null,
          tip: "Una captura de la propia web ayuda a la IA a ver los botones exactos frente a ti.",
          buttonHint: "Botón +",
          whereToTap: "El botón «+» (Adjuntar) abajo a la izquierda",
          whenToTap: "Cuando quieras que la IA vea tu pantalla o archivo",
        },
        {
          title: "Di qué quieres subir o escribir",
          instruction: "Escribe o dicta en qué web estás y qué deseas hacer: subir una foto, publicar un anuncio o enviar una solicitud.",
          sayOrType: "Quiero subir una foto y una breve descripción en esta web. Dime paso a paso dónde tocar.",
          tip: "Usa tus propias palabras: no hace falta saber términos técnicos.",
          buttonHint: "Cuadro de mensaje",
          whereToTap: "El cuadro de mensaje abajo en el centro",
          whenToTap: "En cuanto se adjunte el archivo",
        },
        {
          title: "Envía y sigue un paso a la vez",
          instruction: "Toca la flecha. La IA te dará los botones exactos en orden y un texto listo para copiar.",
          sayOrType: "Escríbeme también un texto breve y amable para copiarlo directamente en la web.",
          tip: "Nunca subas fotos de tu DNI ni de tu tarjeta bancaria a páginas desconocidas.",
          buttonHint: "Enviar",
          whereToTap: "La flecha de enviar abajo a la derecha",
          whenToTap: "Cuando tu pregunta esté lista",
        },
      ],
    },
    "guide-scam-check": {
      title: "Comprueba si un SMS o llamada es una estafa",
      subtitle: "Detente 10 segundos y comprueba con la IA antes de tocar un enlace o dar un código.",
      personalNote: "Regla n.º 1: nunca tengas prisa cuando alguien te pida dinero, un PIN o un código por SMS.",
      whatAiCanDo:
        "La IA detecta al instante estafas de «tarjeta bloqueada», «paquete retenido» o «transferencia urgente» y te avisa con calma si el mensaje es peligroso.",
      steps: [
        {
          title: "Pega o dicta el mensaje",
          instruction: "NO pulses el enlace del SMS. Abre ChatGPT y pega el texto o cuenta lo que te dijeron por teléfono.",
          sayOrType: "He recibido este mensaje. ¿Es una estafa y qué debo hacer? Aquí tienes el texto: ",
          tip: "También puedes hacer una captura del SMS y adjuntarla con el botón «+».",
          buttonHint: "Cuadro de mensaje",
          whereToTap: "El cuadro de mensaje abajo en el centro",
          whenToTap: "Antes de pulsar cualquier enlace",
        },
        {
          title: "Envía para una comprobación rápida",
          instruction: "Toca la flecha. En segundos la IA te señalará todas las señales de alerta.",
          sayOrType: null,
          tip: "Un banco real nunca pide tu PIN, contraseña ni código de un SMS.",
          buttonHint: "Enviar",
          whereToTap: "La flecha de enviar abajo a la derecha",
          whenToTap: "En cuanto pegues el texto del mensaje",
        },
        {
          title: "Bórralo y confirma con un familiar",
          instruction: "Si la IA avisa que es sospechoso, bórralo. Si dudas sobre tu banco, llama al número detrás de tu tarjeta.",
          sayOrType: "¿Cómo bloqueo este número en mi teléfono?",
          tip: "Siempre vale más comprobar una vez de más que apresurarse.",
          buttonHint: null,
          whereToTap: "El número oficial detrás de tu tarjeta bancaria o un familiar",
          whenToTap: "Si la IA indica que el mensaje es sospechoso",
        },
      ],
    },
  },
  it: {
    "guide-voice-basics": {
      title: "Primi passi con ChatGPT: cosa può fare per te",
      subtitle: "Parla al telefono in italiano in modo naturale, come con una persona cara — senza scrivere e senza timore.",
      personalNote: "Qui non puoi rompere nulla: tocca semplicemente il pulsante blu e leggi con calma.",
      whatAiCanDo:
        "ChatGPT è un assistente paziente sul tuo telefono. Chiedigli qualsiasi cosa in parole semplici: ricette, foglietti di farmaci, bollette, lettere o come fare un’operazione su un sito.",
      steps: [
        {
          title: "Apri ChatGPT sul telefono",
          instruction: "Tocca una volta l’icona di ChatGPT. Si aprirà una schermata pulita, pronta ad ascoltarti.",
          sayOrType: null,
          tip: "Nessun menu complicato: tutto ciò che ti serve è nella riga in basso.",
          buttonHint: "Icona ChatGPT",
          whereToTap: "L’icona di ChatGPT nella schermata iniziale",
          whenToTap: "Quando vuoi fare una domanda",
        },
        {
          title: "Tocca il microfono e fai la tua domanda",
          instruction: "Tocca il piccolo microfono in basso a destra e parla con calma, come a un vicino.",
          sayOrType: "Ciao! Dimmi con parole semplici 3 cose in cui puoi aiutarmi ogni giorno.",
          tip: "Se il telefono chiede il permesso per il microfono, tocca «Consenti».",
          buttonHint: "Microfono",
          whereToTap: "Il microfono in basso a destra",
          whenToTap: "Subito dopo aver aperto ChatGPT",
        },
        {
          title: "Invia e leggi la risposta con calma",
          instruction: "Tocca la freccia di invio e attendi due secondi. Se qualcosa non è chiaro, chiedi di spiegarlo in modo più semplice.",
          sayOrType: "Per favore, spiegamelo in modo più breve e con parole più semplici.",
          tip: "Puoi chiedere tutte le volte che vuoi: non esistono domande sbagliate.",
          buttonHint: "Invia",
          whereToTap: "La freccia di invio in basso a destra",
          whenToTap: "Appena finisci la domanda",
        },
      ],
    },
    "guide-photo-medicine-bill": {
      title: "Fotografa un farmaco o una bolletta per capirli",
      subtitle: "Scatta una foto ai caratteri piccoli e ottieni una spiegazione chiara in pochi secondi.",
      personalNote: "Metti il foglio vicino a una finestra ben illuminata così le lettere risultano nitide.",
      whatAiCanDo:
        "L’IA può leggere la foto di un foglietto illustrativo, di una bolletta o di una lettera e riassumere l’essenziale in parole semplici.",
      steps: [
        {
          title: "Scatta una foto nitida del testo",
          instruction: "Tocca l’icona della fotocamera in basso a sinistra, inquadra il foglio e scatta da vicino.",
          sayOrType: null,
          tip: "Tieni fermo il telefono per un secondo così la foto non viene mossa.",
          buttonHint: "Fotocamera",
          whereToTap: "L’icona fotocamera in basso a sinistra",
          whenToTap: "Quando il foglio è ben illuminato",
        },
        {
          title: "Chiedi cosa c’è scritto nella foto",
          instruction: "Tocca il campo messaggio in basso e di’ o scrivi cosa vuoi capire.",
          sayOrType: "Spiegami con parole semplici in italiano cosa c’è scritto in questa foto e qual è la parte più importante.",
          tip: "Per una bolletta puoi chiedere: «Quanto devo pagare e entro quale data?»",
          buttonHint: "Campo messaggio",
          whereToTap: "Il campo di testo in basso al centro",
          whenToTap: "Appena compare la foto",
        },
        {
          title: "Invia e verifica i dettagli importanti",
          instruction: "Tocca la freccia e leggi lentamente. Per la dose esatta di un farmaco chiedi sempre al medico o al farmacista.",
          sayOrType: "C’è qualcosa di importante a cui devo fare attenzione qui?",
          tip: "Tieni la scatola del medicinale vicino quando parli con il farmacista.",
          buttonHint: "Invia",
          whereToTap: "La freccia di invio in basso a destra",
          whenToTap: "Quando foto e domanda sono pronte",
        },
      ],
    },
    "guide-write-message": {
      title: "Come caricare una foto o un documento su un sito con l’IA",
      subtitle: "Quando un sito chiede un file, una foto o un modulo, l’IA ti mostra esattamente dove toccare.",
      personalNote: "Se ti blocchi su un sito, fai uno screenshot e chiedi a ChatGPT quale pulsante premere.",
      whatAiCanDo:
        "Quando devi caricare una foto, allegare un documento o compilare un modulo online, l’IA ti indica ogni pulsante in ordine e prepara il testo per te.",
      steps: [
        {
          title: "Allega uno screenshot o un documento",
          instruction: "Tocca il pulsante «+» in basso a sinistra e scegli una foto dalla galleria o il file su cui stai lavorando.",
          sayOrType: null,
          tip: "Uno screenshot del sito permette all’IA di vedere i pulsanti esatti davanti a te.",
          buttonHint: "Pulsante +",
          whereToTap: "Il pulsante «+» (Allega) in basso a sinistra",
          whenToTap: "Quando vuoi mostrare all’IA lo schermo o il file",
        },
        {
          title: "Spiega cosa vuoi caricare o scrivere",
          instruction: "Scrivi o detta su quale sito ti trovi e cosa vuoi fare: caricare una foto, pubblicare un annuncio o inviare una richiesta.",
          sayOrType: "Voglio caricare una foto e una breve descrizione su questo sito. Dimmi passo dopo passo dove toccare.",
          tip: "Usa parole tue: non serve conoscere termini tecnici.",
          buttonHint: "Campo messaggio",
          whereToTap: "Il campo messaggio in basso al centro",
          whenToTap: "Appena il file è allegato",
        },
        {
          title: "Invia e segui un passo alla volta",
          instruction: "Tocca la freccia. L’IA ti darà i pulsanti giusti in ordine e un testo pronto da copiare.",
          sayOrType: "Scrivimi anche un testo breve e gentile da copiare direttamente nel sito.",
          tip: "Non caricare mai foto della carta d’identità o della carta bancaria su siti sconosciuti.",
          buttonHint: "Invia",
          whereToTap: "La freccia di invio in basso a destra",
          whenToTap: "Quando la domanda è pronta",
        },
      ],
    },
    "guide-scam-check": {
      title: "Controlla se un SMS o una chiamata è una truffa",
      subtitle: "Fermati 10 secondi e verifica con l’IA prima di aprire un link o dare un codice.",
      personalNote: "Regola n. 1: non avere mai fretta quando qualcuno chiede soldi, un PIN o un codice SMS.",
      whatAiCanDo:
        "L’IA riconosce subito le truffe su «carta bloccata», «pacco in attesa» o «bonifico urgente» e ti dice con calma se il messaggio è rischioso.",
      steps: [
        {
          title: "Incolla o detta il messaggio",
          instruction: "NON toccare il link nell’SMS. Apri ChatGPT e incolla il testo o racconta cosa ti hanno detto al telefono.",
          sayOrType: "Ho ricevuto questo messaggio. È una truffa e cosa devo fare? Ecco il testo: ",
          tip: "Puoi anche fare uno screenshot dell’SMS e allegarlo con il pulsante «+».",
          buttonHint: "Campo messaggio",
          whereToTap: "Il campo messaggio in basso al centro",
          whenToTap: "Prima di toccare qualsiasi link",
        },
        {
          title: "Invia per un controllo rapido",
          instruction: "Tocca la freccia. In pochi secondi l’IA evidenzierà tutti i segnali di pericolo.",
          sayOrType: null,
          tip: "Una vera banca non chiede mai PIN, password o codici SMS.",
          buttonHint: "Invia",
          whereToTap: "La freccia di invio in basso a destra",
          whenToTap: "Appena aggiungi il testo del messaggio",
        },
        {
          title: "Cancella e verifica con un familiare",
          instruction: "Se l’IA avvisa che è sospetto, cancellalo. Se hai dubbi sulla banca, chiama il numero sul retro della carta.",
          sayOrType: "Come blocco questo numero sul mio telefono?",
          tip: "Meglio controllare una volta in più che agire di fretta.",
          buttonHint: null,
          whereToTap: "Il numero ufficiale sul retro della carta bancaria o un familiare",
          whenToTap: "Se l’IA dice che il messaggio è sospetto",
        },
      ],
    },
  },
  fr: {
    "guide-voice-basics": {
      title: "Premiers pas avec ChatGPT : comment il peut vous aider",
      subtitle: "Parlez à votre téléphone naturellement, comme à un proche — sans écrire et sans crainte.",
      personalNote: "Vous ne pouvez rien casser ici : appuyez simplement sur le bouton bleu et lisez tranquillement.",
      whatAiCanDo:
        "ChatGPT est un assistant patient sur votre téléphone. Posez-lui toutes vos questions en français : recettes, notices, factures, courriers ou démarches sur un site web.",
      steps: [
        {
          title: "Ouvrez ChatGPT sur votre téléphone",
          instruction: "Appuyez une fois sur l’icône ChatGPT. Un écran clair s’ouvre, prêt à vous écouter.",
          sayOrType: null,
          tip: "Aucun menu compliqué : tout ce dont vous avez besoin est sur la ligne du bas.",
          buttonHint: "Icône ChatGPT",
          whereToTap: "L’icône ChatGPT sur l’écran d’accueil",
          whenToTap: "Quand vous voulez poser une question",
        },
        {
          title: "Appuyez sur le micro et parlez",
          instruction: "Touchez le petit micro en bas à droite et parlez calmement, comme à un voisin.",
          sayOrType: "Bonjour ! Dis-moi avec des mots simples 3 façons dont tu peux m’aider chaque jour.",
          tip: "Si le téléphone demande l’accès au micro, appuyez sur « Autoriser ».",
          buttonHint: "Micro",
          whereToTap: "Le micro en bas à droite",
          whenToTap: "Juste après avoir ouvert ChatGPT",
        },
        {
          title: "Envoyez et lisez la réponse calmement",
          instruction: "Appuyez sur la flèche d’envoi et attendez deux secondes. Si un point n’est pas clair, demandez plus simple.",
          sayOrType: "Explique-moi cela plus brièvement et avec des mots plus simples.",
          tip: "Vous pouvez poser autant de questions que vous voulez : il n’y a aucune mauvaise question.",
          buttonHint: "Envoyer",
          whereToTap: "La flèche d’envoi en bas à droite",
          whenToTap: "Dès que votre question est prête",
        },
      ],
    },
    "guide-photo-medicine-bill": {
      title: "Photographiez une notice ou une facture pour la comprendre",
      subtitle: "Prenez les petits caractères en photo et obtenez une explication claire en quelques secondes.",
      personalNote: "Posez la feuille près d’une fenêtre bien éclairée pour que le texte soit parfaitement net.",
      whatAiCanDo:
        "L’IA peut lire la photo d’une notice de médicament, d’une facture ou d’un courrier et vous résumer l’essentiel en mots simples.",
      steps: [
        {
          title: "Prenez une photo nette du texte",
          instruction: "Appuyez sur l’icône appareil photo en bas à gauche, visez le document et prenez une photo de près.",
          sayOrType: null,
          tip: "Gardez le téléphone immobile une seconde pour éviter le flou.",
          buttonHint: "Appareil photo",
          whereToTap: "L’icône appareil photo en bas à gauche",
          whenToTap: "Quand la feuille est bien éclairée",
        },
        {
          title: "Demandez ce qui est écrit sur la photo",
          instruction: "Touchez le champ de message en bas et dites ou écrivez ce que vous voulez comprendre.",
          sayOrType: "Explique-moi avec des mots simples en français ce qui est écrit sur cette photo et l’essentiel à retenir.",
          tip: "Pour une facture, demandez : « Combien dois-je payer et avant quelle date ? »",
          buttonHint: "Champ de message",
          whereToTap: "Le champ de texte en bas au centre",
          whenToTap: "Dès que la photo apparaît",
        },
        {
          title: "Envoyez et vérifiez l’essentiel",
          instruction: "Appuyez sur la flèche et lisez tranquillement. Pour la dose exacte d’un médicament, demandez toujours à votre médecin ou pharmacien.",
          sayOrType: "Y a-t-il quelque chose d’important auquel je dois faire attention ici ?",
          tip: "Gardez la boîte du médicament près de vous en parlant au pharmacien.",
          buttonHint: "Envoyer",
          whereToTap: "La flèche d’envoi en bas à droite",
          whenToTap: "Quand la photo et la question sont prêtes",
        },
      ],
    },
    "guide-write-message": {
      title: "Comment envoyer une photo ou un document sur un site avec l’IA",
      subtitle: "Quand un site demande un fichier, une photo ou un formulaire, l’IA vous montre exactement où appuyer.",
      personalNote: "Si vous bloquez sur un site, faites une capture d’écran et demandez à ChatGPT sur quel bouton cliquer.",
      whatAiCanDo:
        "Lorsque vous devez téléverser une photo, joindre un document ou remplir un formulaire, l’IA indique chaque bouton dans l’ordre et rédige le texte.",
      steps: [
        {
          title: "Joignez une capture d’écran ou un fichier",
          instruction: "Appuyez sur le bouton « + » en bas à gauche et choisissez une photo de votre galerie ou le fichier concerné.",
          sayOrType: null,
          tip: "Une capture du site aide l’IA à voir les boutons exacts devant vous.",
          buttonHint: "Bouton +",
          whereToTap: "Le bouton « + » (Joindre) en bas à gauche",
          whenToTap: "Quand vous voulez montrer votre écran ou fichier à l’IA",
        },
        {
          title: "Dites ce que vous voulez envoyer ou écrire",
          instruction: "Écrivez ou dictez sur quel site vous êtes et ce que vous voulez faire : envoyer une photo, publier une annonce ou rédiger une demande.",
          sayOrType: "Je veux envoyer une photo et une courte description sur ce site. Montre-moi étape par étape où appuyer.",
          tip: "Parlez avec vos propres mots : aucun terme technique n’est nécessaire.",
          buttonHint: "Champ de message",
          whereToTap: "Le champ de message en bas au centre",
          whenToTap: "Dès que le fichier est joint",
        },
        {
          title: "Envoyez et suivez une étape à la fois",
          instruction: "Appuyez sur la flèche. L’IA vous donne les bons boutons dans l’ordre et un texte prêt à copier.",
          sayOrType: "Écris-moi aussi un texte court et poli à copier directement sur le site.",
          tip: "Ne téléversez jamais une photo de carte d’identité ou de carte bancaire sur un site inconnu.",
          buttonHint: "Envoyer",
          whereToTap: "La flèche d’envoi en bas à droite",
          whenToTap: "Quand votre question est prête",
        },
      ],
    },
    "guide-scam-check": {
      title: "Vérifiez si un SMS ou un appel est une arnaque",
      subtitle: "Prenez 10 secondes pour vérifier avec l’IA avant de cliquer sur un lien ou de donner un code.",
      personalNote: "Règle n° 1 : ne vous pressez jamais quand on vous demande de l’argent, un code PIN ou un code reçu par SMS.",
      whatAiCanDo:
        "L’IA repère aussitôt les arnaques de « carte bloquée », « colis en attente » ou « virement urgent » et vous indique calmement si le message est dangereux.",
      steps: [
        {
          title: "Collez ou dictez le message",
          instruction: "NE cliquez PAS sur le lien du SMS. Ouvrez ChatGPT et collez le texte ou racontez ce qu’on vous a dit au téléphone.",
          sayOrType: "J’ai reçu ce message. Est-ce une arnaque et que dois-je faire ? Voici le texte : ",
          tip: "Vous pouvez aussi faire une capture du SMS et la joindre avec le bouton « + ».",
          buttonHint: "Champ de message",
          whereToTap: "Le champ de message en bas au centre",
          whenToTap: "Avant de cliquer sur le moindre lien",
        },
        {
          title: "Envoyez pour une vérification rapide",
          instruction: "Appuyez sur la flèche. En quelques secondes, l’IA signale tous les indices d’arnaque.",
          sayOrType: null,
          tip: "Une vraie banque ne demande jamais votre code PIN, mot de passe ou code SMS.",
          buttonHint: "Envoyer",
          whereToTap: "La flèche d’envoi en bas à droite",
          whenToTap: "Dès que le texte du message est ajouté",
        },
        {
          title: "Supprimez et vérifiez auprès d’un proche",
          instruction: "Si l’IA indique que c’est suspect, supprimez le message. En cas de doute sur votre banque, appelez le numéro au dos de votre carte.",
          sayOrType: "Comment bloquer ce numéro sur mon téléphone ?",
          tip: "Mieux vaut toujours vérifier une fois de plus que se précipiter.",
          buttonHint: null,
          whereToTap: "Le numéro officiel au dos de votre carte bancaire ou un proche",
          whenToTap: "Si l’IA confirme que le message est suspect",
        },
      ],
    },
  },
};

export function localizeBuiltInGuide(guide: AiGuide, lang?: string): AiGuide {
  if (!guide.isBuiltIn || !lang) return guide;
  const code = lang.trim().toLowerCase().slice(0, 2);
  if (code === "bg") return guide;
  if (code !== "en" && code !== "es" && code !== "it" && code !== "fr") return guide;
  const tr = TRANSLATIONS[code][guide.id];
  if (!tr) return guide;
  const steps: AiGuideStep[] = guide.steps.map((step, idx) => {
    const st = tr.steps[idx];
    if (!st) return step;
    return {
      ...step,
      title: st.title,
      instruction: st.instruction,
      sayOrType: st.sayOrType,
      tip: st.tip,
      buttonHint: st.buttonHint,
      whereToTap: st.whereToTap,
      whenToTap: st.whenToTap,
    };
  });
  return {
    ...guide,
    language: code,
    title: tr.title,
    subtitle: tr.subtitle,
    personalNote: tr.personalNote,
    whatAiCanDo: tr.whatAiCanDo,
    steps,
  };
}
