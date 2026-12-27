export const pageIds = ['contact', 'shipping', 'returns', 'terms', 'privacy', 'size-guide'] as const;
export type PageId = (typeof pageIds)[number];
type Text = { en: string; fr: string };

export const pages: Record<PageId, { title: Text; sections: { heading: Text; text: Text[] }[] }> = {
 'contact': { title: { en: 'Contact us', fr: 'Nous contacter' }, sections: [
  { heading: { en: 'Questions', fr: 'Questions' }, text: [{ en: 'For questions about FUSE products or this website, use the details below.', fr: 'Pour toute question sur les produits FUSE ou ce site, utilisez les coordonnées ci-dessous.' }] },
 ] },
 'shipping': { title: { en: 'Shipping', fr: 'Livraison' }, sections: [
  { heading: { en: 'Ordering', fr: 'Commande' }, text: [{ en: 'Online ordering is not open yet, so nothing can be shipped from this website.', fr: 'La commande en ligne n’est pas encore ouverte : aucune expédition n’est possible depuis ce site.' }] },
  { heading: { en: 'Destinations, costs and delivery times', fr: 'Destinations, frais et délais' }, text: [{ en: 'These have not been published yet. They will appear here before ordering opens.', fr: 'Ils ne sont pas encore publiés et figureront ici avant l’ouverture des commandes.' }] },
 ] },
 'returns': { title: { en: 'Returns and refunds', fr: 'Retours et remboursements' }, sections: [
  { heading: { en: 'Current status', fr: 'Situation actuelle' }, text: [{ en: 'No orders or payments are taken on this website, so there is nothing to return or refund.', fr: 'Aucune commande ni aucun paiement n’est pris sur ce site : il n’y a rien à retourner ni à rembourser.' }] },
  { heading: { en: 'Return policy', fr: 'Politique de retour' }, text: [{ en: 'The return window, item conditions, return costs and refund method have not been published yet. They will appear here before ordering opens.', fr: 'Le délai, l’état requis des articles, les frais de retour et le mode de remboursement ne sont pas encore publiés. Ils figureront ici avant l’ouverture des commandes.' }] },
 ] },
 'terms': { title: { en: 'Terms of use', fr: 'Conditions d’utilisation' }, sections: [
  { heading: { en: 'About this website', fr: 'À propos de ce site' }, text: [{ en: 'This website presents the FUSE collection. It is a preview: you cannot place an order or pay here.', fr: 'Ce site présente la collection FUSE. Il s’agit d’un aperçu : vous ne pouvez ni commander ni payer.' }] },
  { heading: { en: 'Products and prices', fr: 'Produits et prix' }, text: [{ en: 'Product names, descriptions, photos, prices, sizes and stock are not confirmed and are not an offer for sale. Prices in other currencies are approximate conversions from US dollars.', fr: 'Les noms, descriptions, photos, prix, tailles et stocks ne sont pas confirmés et ne constituent pas une offre de vente. Les prix dans les autres devises sont des conversions approximatives du dollar américain.' }] },
  { heading: { en: 'Shopping bag', fr: 'Panier' }, text: [{ en: 'Adding an item to the bag does not reserve it.', fr: 'Ajouter un article au panier ne le réserve pas.' }] },
  { heading: { en: 'Changes', fr: 'Modifications' }, text: [{ en: 'These terms will be updated before online ordering opens.', fr: 'Ces conditions seront mises à jour avant l’ouverture des commandes.' }] },
 ] },
 'privacy': { title: { en: 'Privacy policy', fr: 'Politique de confidentialité' }, sections: [
  { heading: { en: 'What we do not collect', fr: 'Ce que nous ne collectons pas' }, text: [{ en: 'This website has no accounts, order forms or payments, and we have not added advertising or analytics tools.', fr: 'Ce site n’a ni compte, ni formulaire de commande, ni paiement, et nous n’y avons ajouté aucun outil publicitaire ou de mesure d’audience.' }] },
  { heading: { en: 'Saved on your device', fr: 'Enregistré sur votre appareil' }, text: [{ en: 'Your browser stores your shopping bag, language, chosen country and chosen currency. You can erase them by clearing this site’s data in your browser.', fr: 'Votre navigateur conserve votre panier, la langue, le pays et la devise choisis. Vous pouvez les effacer en supprimant les données de ce site dans votre navigateur.' }] },
  { heading: { en: 'Your country', fr: 'Votre pays' }, text: [{ en: 'To show local prices, we read the country that our hosting provider derives from your connection. The website does not save it on our side.', fr: 'Pour afficher les prix locaux, nous lisons le pays que notre hébergeur déduit de votre connexion. Le site ne l’enregistre pas de notre côté.' }] },
  { heading: { en: 'Other services', fr: 'Autres services' }, text: [{ en: 'Our hosting provider may keep technical logs, such as IP addresses. Fonts are loaded from Google Fonts, so Google receives your IP address and browser details.', fr: 'Notre hébergeur peut conserver des journaux techniques, comme les adresses IP. Les polices sont chargées depuis Google Fonts : Google reçoit donc votre adresse IP et des informations sur votre navigateur.' }] },
  { heading: { en: 'Your questions', fr: 'Vos questions' }, text: [{ en: 'Use the contact page for questions about your data.', fr: 'Pour toute question sur vos données, consultez la page de contact.' }] },
 ] },
 'size-guide': { title: { en: 'Size guide', fr: 'Guide des tailles' }, sections: [
  { heading: { en: 'How to measure', fr: 'Comment prendre vos mesures' }, text: [{ en: 'Chest: measure around the fullest part, keeping the tape level.', fr: 'Poitrine : mesurez à l’endroit le plus fort, le ruban bien à l’horizontale.' }, { en: 'Waist: measure around the narrowest part of your torso.', fr: 'Taille : mesurez à l’endroit le plus fin du buste.' }, { en: 'Hips: stand with feet together and measure around the fullest part.', fr: 'Hanches : pieds joints, mesurez à l’endroit le plus fort.' }] },
  { heading: { en: 'One size items', fr: 'Articles en taille unique' }, text: [{ en: 'Caps and bottles are listed as one size.', fr: 'Les casquettes et bouteilles sont proposées en taille unique.' }] },
 ] },
};
