import { extractIbanValue } from '../homeUtils'

export default function Donation({ langContent, donation }) {
  const copyIban = async () => {
    try {
      await navigator.clipboard.writeText(extractIbanValue(donation.iban))
      alert('Copied!')
    } catch {
      alert('Could not copy IBAN automatically.')
    }
  }

  return (
    <section id="donation" className="donation-simple">
      <h2 className="section-title">{langContent.donation}</h2>
      <div className="account-container">
        <p className="iban-text">{donation.iban}</p>
        <p className="iban-text">{donation.text}</p>
        <button className="copy-btn-simple" onClick={copyIban}>
          Copy IBAN
        </button>
      </div>
    </section>
  )
}
