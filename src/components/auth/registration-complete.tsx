'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLocale } from '@/lib/locale-context';
import { CONSENT_STORAGE_KEY, readConsent } from '@/lib/analytics-consent';
import { completeRegistration, type RegistrationOffer } from '@/lib/registration-analytics';
import styles from './auth.module.css';

export function RegistrationComplete() {
  const { copy } = useLocale();
  const [offer, setOffer] = useState<RegistrationOffer | null>(null);

  useEffect(() => {
    let active = true;
    void completeRegistration().then((result) => {
      if (!active) return;
      if ('choose' in result) {
        setOffer(result);
        return;
      }
      // A full navigation leaves the optional tag behind before the private app.
      window.location.replace(result.next);
    });
    return () => {
      active = false;
    };
  }, []);

  const choose = useCallback(
    (choice: 'accept' | 'refuse' | 'skip') => {
      if (!offer) return;
      setOffer(null);
      void offer.choose(choice).then(({ next }) => window.location.replace(next));
    },
    [offer],
  );

  useEffect(() => {
    if (!offer) return;
    const timer = setTimeout(() => choose('skip'), Math.max(0, offer.expiresAt - Date.now()));
    function onStorage(event: StorageEvent) {
      if (event.key === CONSENT_STORAGE_KEY || event.key === null) choose('skip');
    }
    window.addEventListener('storage', onStorage);
    if (readConsent() !== null) choose('skip');
    return () => {
      clearTimeout(timer);
      window.removeEventListener('storage', onStorage);
    };
  }, [offer, choose]);

  if (offer) {
    return (
      <div className={styles.formContent}>
        <h1>{copy('Votre compte est activé.', 'Your account is active.')}</h1>
        <p className={styles.description}>
          {copy(
            'Vous pouvez accéder à votre espace, quel que soit votre choix.',
            'You can access your workspace whatever you choose.',
          )}
        </p>
        <section className={styles.registrationConsent} aria-labelledby="registration-consent">
          <h2 id="registration-consent">
            {copy('Cookies de mesure d’audience', 'Analytics cookies')}
          </h2>
          <p>
            {copy(
              'Avec votre accord, Google Analytics comptera cette inscription une seule fois et mesurera vos visites des pages publiques. Votre espace privé reste exclu.',
              'With your permission, Google Analytics will count this registration once and measure your visits to public pages. Your private workspace is excluded.',
            )}
          </p>
          <p>
            {copy(
              'Votre choix est conservé six mois dans ce navigateur. Vous pouvez le modifier sur le site avec « Gérer les cookies ».',
              'Your choice is saved for six months in this browser. You can change it on the website under “Manage cookies”.',
            )}{' '}
            <a href="/confidentialite" target="_blank" rel="noopener noreferrer">
              {copy('Confidentialité', 'Privacy notice')}
            </a>
          </p>
          <div className={styles.registrationChoices}>
            <button type="button" onClick={() => choose('accept')}>
              {copy('Accepter', 'Accept')}
            </button>
            <button type="button" onClick={() => choose('refuse')}>
              {copy('Refuser', 'Refuse')}
            </button>
          </div>
          <button type="button" className={styles.textButton} onClick={() => choose('skip')}>
            {copy('Continuer sans choisir', 'Continue without choosing')}
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className={styles.formContent}>
      <h1>{copy('Ouverture de votre espace.', 'Opening your workspace.')}</h1>
      <p className={styles.description} role="status">
        {copy(
          'Votre lien a été traité. Nous ouvrons votre espace.',
          'Your link has been processed. We are opening your workspace.',
        )}
      </p>
      {/* Leave this document and its optional analytics runtime. */}
      <a href="/app">{copy('Continuer vers mon espace', 'Continue to my workspace')}</a>
    </div>
  );
}
