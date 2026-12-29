'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/lib/locale-context';
import { ActionLink, MarketingShell } from './site';
import styles from './marketing.module.css';
import hotel from './hospitality.module.css';

function LateArrival() {
  const { copy } = useLocale();
  return (
    <section className={hotel.example} aria-labelledby="late-arrival">
      <h2 id="late-arrival">
        {copy('Une arrivée tardive, deux réponses', 'One late arrival, two answers')}
      </h2>
      <p>
        <strong>{copy('Cas pratique fictif.', 'Fictional example.')}</strong>{' '}
        {copy(
          '« Mon train arrive à 23 h 45. Pourrai-je récupérer ma clé vers minuit ? Y a-t-il un supplément ? »',
          '“My train arrives at 11:45 pm. Can I pick up my key around midnight? Is there an extra charge?”',
        )}
      </p>
      <table className={hotel.comparison} aria-labelledby="late-arrival">
        <thead>
          <tr>
            <th scope="col">{copy('Point à vérifier', 'What to check')}</th>
            <th scope="col">{copy('Par téléphone', 'By phone')}</th>
            <th scope="col">{copy('Par e-mail', 'By email')}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{copy('Retrait de la clé à minuit', 'Key collection at midnight')}</th>
            <td>{copy('Oui', 'Yes')}</td>
            <td>{copy('Oui', 'Yes')}</td>
          </tr>
          <tr>
            <th scope="row">{copy('Supplément', 'Extra charge')}</th>
            <td>{copy('Aucun', 'None')}</td>
            <td>{copy('Non précisé', 'Not stated')}</td>
          </tr>
          <tr>
            <th scope="row">{copy('Démarche à suivre', 'What to do')}</th>
            <td>
              {copy(
                'Préciser l’heure d’arrivée en réservant.',
                'Give your arrival time when booking.',
              )}
            </td>
            <td>{copy('Non précisée', 'Not stated')}</td>
          </tr>
        </tbody>
      </table>
      <p>
        <strong>
          {copy(
            'Une phrase sur le tarif et une consigne suffisent pour compléter l’e-mail.',
            'A sentence about the charge and one instruction complete the email.',
          )}
        </strong>
      </p>
      <blockquote>
        {copy(
          '« Oui, vous pourrez récupérer votre clé à minuit, sans supplément. Il vous suffit de préciser votre heure d’arrivée au moment de réserver. »',
          '“Yes, you can pick up your key at midnight at no extra charge. Just let us know your arrival time when you book.”',
        )}
      </blockquote>
    </section>
  );
}

export function HospitalityPageContent({ publisher }: { publisher?: ReactNode }) {
  const { copy } = useLocale();
  return (
    <MarketingShell publisher={publisher}>
      <div className={`${styles.hero} ${hotel.intro}`}>
        <div className={styles.heroCopy}>
          <h1>{copy('Audit du parcours client en hôtellerie', 'Hotel customer journey audit')}</h1>
          <p>
            <strong>
              {copy(
                'Un voyageur prévoit d’arriver à minuit.',
                'A guest plans to arrive at midnight.',
              )}
            </strong>{' '}
            {copy(
              'Avant de réserver, il veut savoir si la réception lui remettra sa clé à cette heure-là et si un supplément est prévu. Obtiendra-t-il la même réponse par téléphone et par e-mail ?',
              'Before booking, they want to know whether they can collect their key at that hour and whether it costs extra. Will they get the same answer by phone and email?',
            )}
          </p>
          <p>
            {copy(
              'Écartéo compare les deux réponses pour repérer les informations manquantes et vous aider à préciser les consignes de la réception.',
              'Écartéo compares both replies to identify missing information and help you clarify instructions for the front desk.',
            )}
          </p>
        </div>
        <LateArrival />
      </div>
      <section className={`${styles.section} ${styles.sectionHeading} ${hotel.method}`}>
        <h2>
          {copy(
            'Comment se déroule un appel mystère à l’hôtel ?',
            'How does a hotel mystery call work?',
          )}
        </h2>
        <div>
          <p>
            {copy(
              'Nous choisissons avec vous une demande fréquente et les précisions attendues. Un client mystère appelle la réception et pose la même question par e-mail. Nous comparons les deux réponses à l’aide d’une grille commune.',
              'Together we choose a common enquiry and the details a guest would expect. A mystery guest calls reception and asks the same question by email. We assess both answers against the same criteria.',
            )}
          </p>
          <ActionLink href="/methode" secondary>
            {copy('Découvrir la méthode Écartéo', 'Explore the Écartéo method')}
          </ActionLink>
        </div>
      </section>
      <section className={`${styles.section} ${styles.rolesSection} ${hotel.faq}`}>
        <h2>{copy('Questions fréquentes', 'Frequently asked questions')}</h2>
        <div className={styles.rolesGrid}>
          <article>
            <h3>{copy('Quels indicateurs suivre ?', 'What should we measure?')}</h3>
            <p>
              {copy(
                'Vous pouvez mesurer le délai de réponse, le nombre de questions restées sans réponse et les écarts de tarif entre les deux canaux.',
                'You can measure response times, count unanswered questions and compare prices quoted by phone and email.',
              )}
            </p>
          </article>
          <article>
            <h3>{copy('Que comprend l’Audit Flash ?', 'What does a Flash audit include?')}</h3>
            <p>
              {copy(
                'Nous testons un parcours dans une langue sur deux canaux. Nous vous présentons les résultats et vous remettons un rapport de synthèse avec les preuves datées, un score et cinq actions prioritaires.',
                'We test one journey in one language across two channels. We present the findings and give you a summary report with dated evidence, a score and five priority actions.',
              )}
            </p>
          </article>
          <article>
            <h3>
              {copy(
                'Comment vérifier que la correction fonctionne ?',
                'How do we check that the change works?',
              )}
            </h3>
            <p>
              {copy(
                'Avec le Suivi continu, nous rejouons le scénario et vérifions si la réception précise désormais le tarif et la marche à suivre.',
                'With continuous monitoring, we repeat the scenario to check whether reception now explains the charge and what the guest needs to do.',
              )}
            </p>
          </article>
        </div>
        <ActionLink href="/offres">
          {copy('Voir les offres d’audit', 'View audit offers')}
        </ActionLink>
      </section>
    </MarketingShell>
  );
}
