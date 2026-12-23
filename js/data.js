/* ============================================
   PARLE COMME UN AMÉRICAIN — Banque de contenu
   Anglais américain familier + traduction FR
   ============================================ */

const CATEGORIES = [
  {
    id: "amis",
    icon: "💬",
    titre: "Entre amis",
    sousTitre: "Le slang du quotidien",
    couleur: "#ffd700",
    phrases: [
      { en: "What's up?", fr: "Quoi de neuf ? / Ça va ?", note: "Salutation informelle très courante aux USA" },
      { en: "Not much. Just chilling.", fr: "Pas grand-chose. Je me détends.", note: "chilling = se relaxer, ne rien faire de spécial" },
      { en: "Hey, what's up?", fr: "Salut, quoi de neuf ?", note: "version complète de what's up" },
      { en: "Long time no see!", fr: "Ça fait longtemps !", note: "Pour retrouver quelqu'un après longtemps" },
      { en: "How's it going?", fr: "Comment ça va ?", note: "Autre façon de dire what's up" },
      { en: "Same here.", fr: "Pareil / Moi aussi.", note: "Pour être d'accord avec ce qu'on vient de dire" },
      { en: "You bet!", fr: "Bien sûr ! / Carrément !", note: "Réponse enthousiaste et positive" },
      { en: "No way!", fr: "Pas possible ! / Jamais !", note: "Exprime la surprise ou le refus" },
      { en: "That's awesome!", fr: "C'est génial !", note: "awesome = impressionnant, super" },
      { en: "I'm down!", fr: "Je suis partant ! / Carrément !", note: "down = d'accord pour faire quelque chose" },
      { en: "Give me a sec.", fr: "Donne-moi une seconde.", note: "sec = seconde, version raccourcie de second" },
      { en: "It's on me.", fr: "C'est pour moi, je paie.", note: "Quand on invite quelqu'un, c'est nous qui payons" },
      { en: "Let's grab some lunch.", fr: "Allons manger un bout.", note: "grab = prendre, attraper (informel)" },
      { en: "Wanna grab lunch?", fr: "Ça te dit d'aller manger ?", note: "wanna = want to (je veux)" },
      { en: "I'm starving.", fr: "Je meurs de faim.", note: "starving = affamé, très faim" },
      { en: "No worries.", fr: "Pas de souci / T'inquiète pas.", note: "Réponse rassurante très courante" },
      { en: "Take your time.", fr: "Prends ton temps.", note: "Pour mettre quelqu'un à l'aise" },
      { en: "Okay, I'm ready. Let's roll.", fr: "OK, je suis prêt. On y va.", note: "roll = se lancer, y aller" },
      { en: "My bad!", fr: "Mon erreur ! / Désolé !", note: "bad = mauvaise, my bad = c'est ma faute" },
      { en: "You're the best!", fr: "Tu es le meilleur !", note: "Compliment amical simple" }
    ]
  },
  {
    id: "restaurant",
    icon: "🍔",
    titre: "Au restaurant",
    sousTitre: "Commander comme un local",
    couleur: "#ff8f5e",
    phrases: [
      { en: "Can I get a...", fr: "Je peux avoir un... / Je prendrai un...", note: "Formulation très courante pour commander" },
      { en: "I'll have the burger.", fr: "Je vais prendre le burger.", note: "I'll have = je vais prendre" },
      { en: "Can I see the menu?", fr: "Je peux voir le menu ?", note: "Poly et direct" },
      { en: "What do you recommend?", fr: "Qu'est-ce que vous recommandez ?", note: "Demander un conseil au serveur" },
      { en: "It's delicious!", fr: "C'est délicieux !", note: "Compliment sur la nourriture" },
      { en: "Could I get the check?", fr: "L'addition s'il vous plaît ?", note: "check = addition au restaurant (US)" },
      { en: "Is service included?", fr: "Le service est-il inclus ?", note: "Important pour le pourboire aux USA" },
      { en: "Can I get that to go?", fr: "Je peux l'emporter ?", note: "to go = à emporter" },
      { en: "This is bussin'!", fr: "C'est délicieux ! (argot)", note: "bussin = très bon, argot des jeunes" },
      { en: "I'm starving!", fr: "Je meurs de faim !", note: "À dire en entrant au resto" },
      { en: "What's good here?", fr: "Qu'est-ce qui est bon ici ?", note: "Demander la spécialité de la maison" },
      { en: "Can I get some water?", fr: "Je peux avoir de l'eau ?", note: "some = un peu de, formulation familière" },
      { en: "Does this come with fries?", fr: "Est-ce que ça vient avec des frites ?", note: "come with = accompagner de" },
      { en: "I'll take a doggy bag.", fr: "Je vais prendre un sac pour emporter.", note: "doggy bag = sac à emporter (argot US)" },
      { en: "That hits the spot!", fr: "Ça me fait exactement plaisir !", note: "hits the spot = exactement ce qu'il me fallait" }
    ]
  },
  {
    id: "travail",
    icon: "💼",
    titre: "Au travail",
    sousTitre: "Réunions et bureau",
    couleur: "#4fd1ff",
    phrases: [
      { en: "Let's touch base.", fr: "Faisons un point.", note: "touch base = faire le point, se-sync" },
      { en: "Can we circle back?", fr: "Pouvons-nous revenir là-dessus ?", note: "circle back = revenir sur un sujet" },
      { en: "I'll take care of it.", fr: "Je m'en occupe.", note: "take care of = s'occuper de" },
      { en: "Let me get back to you.", fr: "Je te recontacte.", note: "get back to = recontacter" },
      { en: "What's the status?", fr: "Quel est l'avancement ?", note: "status = état, avancement" },
      { en: "Let's sync up tomorrow.", fr: "Faisons le point demain.", note: "sync up = se synchroniser, se rencontrer" },
      { en: "I'm on it!", fr: "Je m'en occupe ! / C'est fait !", note: "on it = dessus, en cours de traitement" },
      { en: "That's a good point.", fr: "C'est un bon point.", note: "Pour valider une idée en réunion" },
      { en: "Let's grab coffee.", fr: "Allons prendre un café.", note: "Invitation informelle entre collègues" },
      { en: "Can you shoot me an email?", fr: "Peux-tu m'envoyer un email ?", note: "shoot = envoyer (argot de bureau)" },
      { en: "I'll follow up.", fr: "Je vais faire le suivi.", note: "follow up = faire le suivi" },
      { en: "Let's schedule a meeting.", fr: "Planifions une réunion.", note: "schedule = planifier" },
      { en: "What are your thoughts?", fr: "Qu'en pensez-vous ?", note: "thoughts = idées, opinions" },
      { en: "I'll keep you posted.", fr: "Je vous tiendrai au courant.", note: "keep you posted = vous tenir informé" },
      { en: "That works for me.", fr: "Ça me convient.", note: "works for = convient à" }
    ]
  },
  {
    id: "telephone",
    icon: "📱",
    titre: "Au téléphone",
    sousTitre: "Appels et messages",
    couleur: "#b18cff",
    phrases: [
      { en: "Hello, this is...", fr: "Allô, c'est...", note: "Présenter qui vous êtes au téléphone" },
      { en: "Can I speak to...?", fr: "Je peux parler à... ?", note: "Demander à parler à quelqu'un" },
      { en: "Could you hold on a sec?", fr: "Pouvez-vous patienter une seconde ?", note: "hold on = patienter en ligne" },
      { en: "I'll call you back.", fr: "Je vais vous rappeler.", note: "call back = rappeler" },
      { en: "You're breaking up.", fr: "Vous vous coupez / Je n'entends plus bien.", note: "breaking up = mauvaise connexion" },
      { en: "Can you hear me now?", fr: "Est-ce que vous m'entendez ?", note: "Test de connexion téléphone" },
      { en: "Let me check my phone.", fr: "Je vais vérifier mon téléphone.", note: "Pour consulter un message" },
      { en: "I forgot my phone.", fr: "J'ai oublié mon téléphone.", note: "Excuse courante" },
      { en: "Give me a sec.", fr: "Donne-moi une seconde.", note: "Pour faire patienter au téléphone" },
      { en: "What's your number?", fr: "Quel est votre numéro ?", note: "Demander un numéro de téléphone" },
      { en: "I'll text you.", fr: "Je vais t'envoyer un SMS.", note: "text = envoyer un message texte" },
      { en: "Did you get my text?", fr: "As-tu reçu mon message ?", note: "Vérifier la réception d'un SMS" },
      { en: "I'll ring you later.", fr: "Je t'appellerai plus tard.", note: "ring = appeler (familier)" },
      { en: "It's urgent.", fr: "C'est urgent.", note: "Pour signaler l'urgence" },
      { en: "Can we talk later?", fr: "On peut parler plus tard ?", note: "Demander à rappeller plus tard" }
    ]
  },
  {
    id: "rendezvous",
    icon: "💘",
    titre: "Rendez-vous",
    sousTitre: "Sortir et séduire",
    couleur: "#ff5d73",
    phrases: [
      { en: "Want to grab a drink?", fr: "Tu veux aller prendre un verre ?", note: "Invitation informelle pour sortir" },
      { en: "I'd love to!", fr: "J'adorerais ! / Avec plaisir !", note: "Accepter une invitation avec enthousiasme" },
      { en: "What are you up to this weekend?", fr: "Qu'est-ce que tu fais ce week-end ?", note: "up to = faire, prévoir de faire" },
      { en: "Let's hang out.", fr: "Traînons ensemble / Sortons ensemble.", note: "hang out = passer du temps ensemble" },
      { en: "That sounds fun!", fr: "Ça a l'air amusant !", note: "sound = avoir l'air de" },
      { en: "I'm free this evening.", fr: "Je suis libre ce soir.", note: "free = disponible, libre" },
      { en: "Can I take you out?", fr: "Je peux t'inviter à sortir ?", note: "take out = inviter à sortir" },
      { en: "You look great!", fr: "Tu as l'air incroyable !", note: "Compliment sur l'apparence" },
      { en: "Let's meet at...", fr: "Rendez-vous à...", note: "Proposer un lieu de rencontre" },
      { en: "I had a great time!", fr: "J'ai passé un excellent moment !", note: "Great time = bon moment" },
      { en: "Let's do this again.", fr: "Refaisons ça !", note: "Pour proposer une deuxième sortie" },
      { en: "No pressure.", fr: "Pas de pression.", note: "Pour mettre à l'aise" },
      { en: "I'm into you!", fr: "Je suis attiré par toi !", note: "into = attiré par, interested in" },
      { en: "Let's keep it casual.", fr: "Gardons ça décontracté.", note: "casual = décontracté, sans engagement" },
      { en: "Text me when you're home.", fr: "Envoie-moi un message quand tu es rentré.", note: "Pour s'assurer du retour de l'autre" }
    ]
  },
  {
    id: "voyage",
    icon: "✈️",
    titre: "Voyager",
    sousTitre: "Aéroport, hotel, transport",
    couleur: "#47e6a8",
    phrases: [
      { en: "Where is the gate?", fr: "Où est la porte d'embarquement ?", note: "gate = porte d'embarquement à l'aéroport" },
      { en: "What time does it leave?", fr: "À quelle heure part-il ?", note: "Pour un vol ou un transport" },
      { en: "I have a reservation.", fr: "J'ai une réservation.", note: "reservation = réservation (hotel, resto)" },
      { en: "Can I check in?", fr: "Je peux m'enregistrer ?", note: "check in = s'enregistrer (vol, hotel)" },
      { en: "What floor is my room?", fr: "Ma chambre est à quel étage ?", note: "room = chambre d'hotel" },
      { en: "Could you call a taxi?", fr: "Pouvez-vous appeler un taxi ?", note: "Au hotel pour un taxi" },
      { en: "Where can I find...?", fr: "Où puis-je trouver... ?", note: "Formule générale pour demander un lieu" },
      { en: "Is this the right way?", fr: "C'est bien par ici ?", note: "Pour demander son chemin" },
      { en: "How much is it?", fr: "Combien ça coûte ?", note: "Prix d'un article ou service" },
      { en: "Can I pay by card?", fr: "Je peux payer par carte ?", note: "card = carte bancaire" },
      { en: "Where's the bathroom?", fr: "Où sont les toilettes ?", note: "bathroom = toilettes (US)" },
      { en: "I need help, please.", fr: "J'ai besoin d'aide, s'il vous plaît.", note: "Formule utile dans toute situation" },
      { en: "How far is it?", fr: "À quelle distance c'est ?", note: "Distance d'un lieu" },
      { en: "Is it far from here?", fr: "Est-ce loin d'ici ?", note: "from here = d'ici" },
      { en: "I'm lost.", fr: "Je suis perdu.", note: "À dire quand on ne sait plus où aller" }
    ]
  },
  {
    id: "shopping",
    icon: "🛍️",
    titre: "Achats",
    sousTitre: "Magasins et prix",
    couleur: "#ffd27a",
    phrases: [
      { en: "How much does this cost?", fr: "Combien coûte ceci ?", note: "cost = coûter" },
      { en: "Do you have this in another size?", fr: "Avez-vous ceci dans une autre taille ?", note: "size = taille (vêtement)" },
      { en: "Can I try it on?", fr: "Je peux l'essayer ?", note: "try on = essayer un vêtement" },
      { en: "Where is the fitting room?", fr: "Où est la cabine d'essayage ?", note: "fitting room = cabine d'essayage" },
      { en: "Is this on sale?", fr: "Est-ce en promotion ?", note: "on sale = en solde, en promotion" },
      { en: "Can I get a discount?", fr: "Je peux avoir une remise ?", note: "discount = remise, réduction" },
      { en: "Do you take cards?", fr: "Acceptez-vous les cartes ?", note: "take = accepter (paiement)" },
      { en: "I'll take this one.", fr: "Je vais prendre celui-ci.", note: "Pour finaliser un achat" },
      { en: "Can I get a receipt?", fr: "Je peux avoir un reçu ?", note: "receipt = reçu d'achat" },
      { en: "Do you have it in stock?", fr: "Est-ce en stock ?", note: "in stock = en stock, disponible" },
      { en: "That's too expensive.", fr: "C'est trop cher.", note: "Pour exprimer que c'est cher" },
      { en: "Is there a warranty?", fr: "Y a-t-il une garantie ?", note: "warranty = garantie" },
      { en: "Can I exchange this?", fr: "Je peux échanger ceci ?", note: "exchange = échanger un article" },
      { en: "Where are the fitting rooms?", fr: "Où sont les cabines d'essayage ?", note: "Version plurielle" },
      { en: "I'm just looking.", fr: "Je regarde juste.", note: "Phrase clé pour dire qu'on ne veut pas acheter tout de suite" }
    ]
  },
  {
    id: "sante",
    icon: "🏥",
    titre: "Santé & urgences",
    sousTitre: "Pharmacie et médecin",
    couleur: "#4fd1c7",
    phrases: [
      { en: "I need a doctor.", fr: "J'ai besoin d'un médecin.", note: "À dire en cas de problème de santé" },
      { en: "Where is the pharmacy?", fr: "Où est la pharmacie ?", note: "pharmacy = pharmacie (US)" },
      { en: "I have a pain here.", fr: "J'ai mal ici.", note: "pain = douleur, mal" },
      { en: "I feel sick.", fr: "Je me sens malade.", note: "sick = malade" },
      { en: "Can I have some water?", fr: "Je peux avoir de l'eau ?", note: "Demande de base" },
      { en: "I'm allergic to...", fr: "Je suis allergique à...", note: "allergic = allergique" },
      { en: "Do I need a prescription?", fr: "Ai-je besoin d'une ordonnance ?", note: "prescription = ordonnance" },
      { en: "How often should I take this?", fr: "À quelle fréquence dois-je prendre ceci ?", note: "Pour un médicament" },
      { en: "I have a fever.", fr: "J'ai de la fièvre.", note: "fever = fièvre" },
      { en: "I have a headache.", fr: "J'ai mal à la tête.", note: "headache = mal de tête" },
      { en: "Call an ambulance!", fr: "Appelez une ambulance !", note: "ambulance = ambulance" },
      { en: "I lost my medication.", fr: "J'ai perdu mon médicament.", note: "medication = médicament" },
      { en: "Is there a hospital nearby?", fr: "Y a-t-il un hopital près d'ici ?", note: "nearby = à proximité" },
      { en: "I need to see a specialist.", fr: "Je dois voir un spécialiste.", note: "specialist = spécialiste" },
      { en: "What are the side effects?", fr: "Quels sont les effets secondaires ?", note: "side effects = effets secondaires" }
    ]
  },
  {
    id: "quotidien",
    icon: "🏠",
    titre: "Vie quotidienne",
    sousTitre: "Small talk et routines",
    couleur: "#8f9bff",
    phrases: [
      { en: "How's your day going?", fr: "Comment se passe ta journée ?", note: "Small talk classique" },
      { en: "I'm running late.", fr: "Je suis en retard.", note: "running late = en train d'être en retard" },
      { en: "Let me know.", fr: "Tiens-moi au courant.", note: "let me know = fais-moi savoir" },
      { en: "Sounds good!", fr: "Ça a l'air bien ! / D'accord !", note: "sound good = bien sonner, convenir" },
      { en: "I'll be there soon.", fr: "J'y serai bientôt.", note: "soon = bientôt" },
      { en: "Can we reschedule?", fr: "On peut reporter ?", note: "reschedule = reprogrammer, reporter" },
      { en: "It works for me.", fr: "Ça me convient.", note: "works for me = convenir à moi" },
      { en: "I'm on my way!", fr: "J'arrive ! / Je suis en route !", note: "on my way = en route" },
      { en: "What time works for you?", fr: "À quelle heure tu es dispo ?", note: "works for you = convient à toi" },
      { en: "Let's catch up soon.", fr: "Faisons le point bientôt.", note: "catch up = rattraper, faire le point" },
      { en: "I'm swamped!", fr: "Je suis débordé !", note: "swamped = submergé, très occupé (argot)" },
      { en: "That's my bad.", fr: "C'est mon erreur.", note: "Version alternatives de my bad" },
      { en: "I'll get back to you.", fr: "Je te recontacte.", note: "get back to = recontacter" },
      { en: "No problem at all!", fr: "Aucun problème du tout !", note: "Réponse détendue" },
      { en: "Let's keep in touch!", fr: "Restons en contact !", note: "keep in touch = rester en contact" }
    ]
  },
  {
    id: "expressions",
    icon: "⚡",
    titre: "Expressions US",
    sousTitre: "Les expressions à connaître absolument",
    couleur: "#ff6b9d",
    phrases: [
      { en: "It's on me!", fr: "C'est pour moi, je paie !", note: "Invitation où c'est nous qui payons" },
      { en: "Give me a sec.", fr: "Donne-moi une seconde.", note: "sec = seconde raccourcie" },
      { en: "My bad!", fr: "Mon erreur !", note: "Pour admettre une faute" },
      { en: "No worries!", fr: "Pas de souci !", note: "Réponse rassurante" },
      { en: "You bet!", fr: "Bien sûr !", note: "Accord enthousiaste" },
      { en: "That's awesome!", fr: "C'est génial !", note: "awesome = génial" },
      { en: "I'm down!", fr: "Je suis partant !", note: "down = partant, d'accord" },
      { en: "Let's roll!", fr: "On y va !", note: "roll = se lancer" },
      { en: "You're the best!", fr: "Tu es le meilleur !", note: "Compliment simple" },
      { en: "Hit me up!", fr: "Contacte-moi ! / Écris-moi !", note: "hit me up = me contacter" },
      { en: "Ghosted me.", fr: "M'a ignoré / M'a laissé sur lu.", note: "ghost = ignorer quelqu'un (argot)" },
      { en: "Low-key.", fr: "Discrètement / En secret.", note: "low-key = discrètement" },
      { en: "High-key.", fr: "Ouvertement / Clairement.", note: "high-key = ouvertement" },
      { en: "On fleek!", fr: "Parfait ! / au top !", note: "on fleek = parfait, impeccable (argot)" },
      { en: "Salty.", fr: "Rancunier / Énervé.", note: "salty = en colère, rancunier" },
      { en: "Throw shade.", fr: "Faire une remarque méchante.", note: "shade = ombre, insulte discrète" },
      { en: "Bet!", fr: "D'accord ! / Pari !", note: "bet = version courte de you bet" },
      { en: "Cap / No cap.", fr: "Menteur / Sans blague.", note: "cap = mensonge, no cap = sérieusement" },
      { en: "Sus.", fr: "Bizarre / Louche.", note: "sus = suspect, bizarre (de suspicious)" },
      { en: "Vibe check.", fr: "Vérifier l'ambiance.", note: "vibe = ambiance, feeling" }
    ]
  }
];

/* Quiz : questions générées à partir des phrases */
const QUIZ_QUESTIONS = [
  { type: "traduction" },
  { type: "expression" }
];
