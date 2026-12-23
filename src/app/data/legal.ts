import { FREE_SHIPPING, SHIPPING_FEE } from './perfumes';
import { SHOP } from './shop';

export interface LegalPage {
  title: string;
  intro?: string;
  sections: { h: string; p: string[] }[];
}

const eur = (n: number) => `${String(n).replace('.', ',')} €`;

export const LEGAL: Record<string, LegalPage> = {
  'mentions-legales': {
    title: 'Mentions légales',
    sections: [
      {
        h: 'Éditeur du site',
        p: [
          `${SHOP.brand} est édité par ${SHOP.legalName}.`,
          `SIRET : ${SHOP.siret}. ${SHOP.vat}`,
          `Adresse : ${SHOP.address}.`,
          `Email : ${SHOP.email}. Téléphone : ${SHOP.phone}.`,
          `Directeur de la publication : ${SHOP.publisher}.`,
        ],
      },
      { h: 'Hébergeur', p: [`Le site est hébergé par ${SHOP.host}.`] },
      {
        h: 'Propriété intellectuelle',
        p: [
          'Les textes, images, visuels, logos et éléments graphiques du site sont protégés. Toute reproduction sans autorisation écrite préalable est interdite.',
        ],
      },
      {
        h: 'Médiation de la consommation',
        p: [
          `Conformément au Code de la consommation, tout consommateur peut recourir gratuitement à un médiateur en cas de litige non résolu avec le vendeur : ${SHOP.mediator}.`,
        ],
      },
      {
        h: 'Données personnelles',
        p: ['Le traitement de vos données est détaillé dans notre politique de confidentialité.'],
      },
    ],
  },

  cgv: {
    title: 'Conditions générales de vente',
    intro: 'Ces conditions s’appliquent à toute commande passée sur le site entre le vendeur et un client consommateur.',
    sections: [
      { h: '1. Vendeur', p: [`${SHOP.legalName}, SIRET ${SHOP.siret}, ${SHOP.address}. Contact : ${SHOP.email}.`] },
      {
        h: '2. Produits',
        p: [
          'Les produits sont des parfums (produits cosmétiques). Chaque fiche présente leur description, leurs notes olfactives, leur contenance et leur composition. Les photos sont indicatives.',
        ],
      },
      {
        h: '3. Prix',
        p: [
          `Les prix sont indiqués en euros, toutes taxes comprises. ${SHOP.vat}`,
          `Les frais de livraison (${eur(SHIPPING_FEE)} en France) sont indiqués avant le paiement. La livraison est offerte dès ${eur(FREE_SHIPPING)} d’achats.`,
        ],
      },
      {
        h: '4. Commande',
        p: [
          'Le client choisit ses produits, vérifie son panier, accepte les présentes conditions, puis procède au paiement. En cliquant sur le bouton de paiement, il passe commande avec obligation de payer. Un email de confirmation est envoyé après paiement.',
        ],
      },
      {
        h: '5. Paiement',
        p: [
          'Le paiement s’effectue par carte bancaire (et portefeuilles numériques compatibles) via la plateforme sécurisée Stripe, avec authentification forte lorsque la banque l’exige. Le vendeur n’a jamais accès au numéro complet de la carte. Le montant est débité à la commande.',
        ],
      },
      {
        h: '6. Livraison',
        p: [
          'Les commandes sont livrées en France métropolitaine à l’adresse indiquée lors de la commande, en général sous 2 à 5 jours ouvrés après expédition. Un suivi de colis est communiqué par email.',
          'En cas de colis endommagé, le client émet des réserves auprès du transporteur et contacte le vendeur.',
        ],
      },
      {
        h: '7. Droit de rétractation',
        p: [
          'Le client dispose de 14 jours à compter de la réception de sa commande pour se rétracter, sans avoir à se justifier, en écrivant au vendeur (email ci-dessus) ou en utilisant le formulaire type ci-dessous.',
          'Le remboursement est effectué au plus tard 14 jours après la réception de la demande, par le même moyen de paiement. Les frais de retour sont à la charge du client.',
          'Pour des raisons d’hygiène et de protection de la santé, un parfum dont le scellé a été retiré après la livraison ne peut pas être repris, sauf défaut du produit.',
          'Formulaire type de rétractation : « À l’attention de [nom du vendeur, adresse, email] : je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien ci-dessous. Commandé le : … Reçu le : … Nom du client : … Adresse du client : … Date et signature (si papier) : … »',
        ],
      },
      {
        h: '8. Garanties légales',
        p: [
          'Le vendeur répond de la garantie légale de conformité et de la garantie contre les vices cachés, dans les conditions prévues par le Code de la consommation et le Code civil.',
        ],
      },
      { h: '9. Médiation', p: [`En cas de litige, le client peut saisir gratuitement le médiateur de la consommation : ${SHOP.mediator}.`] },
      {
        h: '10. Données personnelles',
        p: ['Les données collectées pour traiter la commande sont utilisées conformément à la politique de confidentialité.'],
      },
      { h: '11. Droit applicable', p: ['Les présentes conditions sont soumises au droit français.'] },
    ],
  },

  confidentialite: {
    title: 'Politique de confidentialité',
    intro: 'Nous collectons uniquement les données nécessaires pour traiter vos commandes et, si vous le souhaitez, vous écrire.',
    sections: [
      { h: 'Responsable du traitement', p: [`${SHOP.legalName}. Contact : ${SHOP.email}.`] },
      {
        h: 'Données collectées et finalités',
        p: [
          'Commande : nom, adresse de livraison, email et téléphone, pour traiter, livrer et suivre votre commande (base légale : exécution du contrat).',
          'Paiement : il est géré par Stripe. Nous ne recevons ni ne conservons votre numéro de carte.',
          'Newsletter : votre email, uniquement si vous vous inscrivez, pour vous envoyer nos offres et nouveautés (base légale : votre consentement). Vous pouvez vous désinscrire à tout moment.',
        ],
      },
      {
        h: 'Durées de conservation',
        p: [
          'Données de commande : conservées le temps de la relation commerciale, puis archivées selon les obligations comptables et légales.',
          'Newsletter : jusqu’à votre désinscription, ou 3 ans après votre dernier contact.',
        ],
      },
      {
        h: 'Destinataires',
        p: ['Vos données peuvent être transmises à nos prestataires strictement nécessaires : Stripe (paiement), le transporteur (livraison), l’hébergeur du site et l’outil d’envoi d’emails.'],
      },
      {
        h: 'Cookies et stockage local',
        p: [
          'Ce site n’utilise ni cookie publicitaire ni outil de mesure d’audience. Le navigateur conserve uniquement votre panier et vos favoris sur votre appareil, pour le fonctionnement du site.',
        ],
      },
      {
        h: 'Vos droits',
        p: [
          `Vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou la portabilité de vos données, et vous opposer à leur traitement, en écrivant à ${SHOP.email}.`,
          'Vous pouvez aussi déposer une réclamation auprès de la CNIL (cnil.fr).',
        ],
      },
    ],
  },

  'livraison-retours': {
    title: 'Livraison et retours',
    sections: [
      {
        h: 'Livraison',
        p: [
          `Livraison en France métropolitaine. ${eur(SHIPPING_FEE)} par commande, offerte dès ${eur(FREE_SHIPPING)} d’achats.`,
          'Les commandes sont préparées sous 1 à 2 jours ouvrés, puis livrées en 2 à 5 jours ouvrés. Un email avec le numéro de suivi vous est envoyé à l’expédition.',
          'Les parfums contiennent de l’alcool et sont des produits inflammables : leur expédition est limitée à certains modes de transport.',
        ],
      },
      {
        h: 'Retours',
        p: [
          'Vous avez 14 jours après réception pour vous rétracter (voir les conditions générales de vente). Par geste commercial, nous acceptons aussi les retours de parfums non ouverts jusqu’à 30 jours après la livraison.',
          'Écrivez-nous d’abord pour obtenir les instructions de retour. Le remboursement est effectué par le moyen de paiement utilisé, dès réception du colis.',
          'Un parfum dont le scellé a été retiré ne peut pas être repris pour des raisons d’hygiène, sauf défaut du produit.',
        ],
      },
      { h: 'Un problème avec votre commande ?', p: [`Écrivez-nous à ${SHOP.email} en précisant votre numéro de commande : nous répondons rapidement.`] },
    ],
  },
};
