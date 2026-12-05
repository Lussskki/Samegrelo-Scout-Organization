import { useState } from 'react'

import PageHero from '../../site/components/PageHero'
import { extractIbanValue, tidyText } from '../../site/helpers'
import { useSite } from '../../site/SiteContext'

export default function SupportPage() {
  const { content, t, text } = useSite()
  const [copyState, setCopyState] = useState('')
  const donation = content.donation

  const copyIban = async () => {
    try {
      await navigator.clipboard.writeText(extractIbanValue(donation.iban))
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
          <p className="s-iban">{tidyText(donation.iban)}</p>
          <p>{t('recipient')}</p>
          <p>{tidyText(donation.text)}</p>
          <button type="button" className="s-btn s-btn--primary" onClick={copyIban}>{text.copyIban}</button>
          <p className="s-copy-state" aria-live="polite">{copyState}</p>
        </div>
      </section>
    </>
  )
}
