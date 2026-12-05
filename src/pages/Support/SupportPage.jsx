import { useState } from 'react'

import PageHero from '../../site/components/PageHero'
import { extractIbanValue } from '../../site/helpers'
import { useSite } from '../../site/SiteContext'

export default function SupportPage() {
  const { content, langContent, t, text } = useSite()
  const [copyState, setCopyState] = useState('')
  const donation = content.donation
  const iban = extractIbanValue(donation.iban ?? '')
  const recipientName = (langContent.recipient ?? content.translations.ka.recipient ?? '').split(':').pop().trim()

  const copyIban = async () => {
    try {
      await navigator.clipboard.writeText(iban)
      setCopyState(text.copied)
    } catch {
      setCopyState(text.copyFailed)
    }
  }

  return (
    <>
      <PageHero title={text.support} intro={text.supportIntro} image="/assets/photos/chveni-fotoebi/5.jpeg" />

      <section className="s-section s-wrap">
        <div className="s-donate">
          <h2>{t('donation')}</h2>
          <dl className="s-donate-list">
            <dt>{text.ibanLabel}</dt>
            <dd className="s-iban">{iban}</dd>
            <dt>{text.recipientLabel}</dt>
            <dd>{recipientName}</dd>
          </dl>
          <p>{text.donationNote}</p>
          <button type="button" className="s-btn s-btn--primary" onClick={copyIban}>{text.copyIban}</button>
          <p className="s-copy-state" aria-live="polite">{copyState}</p>
        </div>
      </section>
    </>
  )
}
