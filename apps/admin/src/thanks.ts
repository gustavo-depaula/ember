import type { ThankYou } from '../worker/types'

// The note a sender gets once their correction is settled, in the language they wrote from: what
// came of it, and thanks either way.
const notes = {
  pt: {
    subject: (church: string) => `Sua correção dos horários — ${church}`,
    // "da"/"do" depends on the church's name (a Catedral, o Mosteiro), so the name stands alone.
    opening: (church: string) =>
      `Olá,\n\nObrigado por nos escrever sobre os horários de Missa — ${church}.`,
    accepted:
      'Conferimos, e a sua correção já está no Ember para todos que procuram a Missa por lá.',
    duplicate:
      'Conferimos: alguém já nos tinha enviado a mesma correção, e ela já está no Ember. Obrigado mesmo assim por ajudar.',
    rejected:
      'Conferimos, mas não conseguimos confirmar a mudança no boletim, no site ou nas redes da paróquia. Se puder, mande pelo app uma foto do boletim ou do aviso, e olhamos de novo.',
    closing: 'Deus lhe pague!\n\nEmber',
  },
  en: {
    subject: (church: string) => `Your correction to the times — ${church}`,
    opening: (church: string) => `Hello,\n\nThank you for writing to us about ${church}.`,
    accepted:
      'We checked, and your correction is now in Ember for everyone looking for Mass there.',
    duplicate:
      'We checked: someone had already sent us the same correction, and it is now in Ember. Thank you all the same for helping.',
    rejected:
      'We checked, but could not confirm the change on the parish bulletin, website or social media. If you can, send a photo of the bulletin or notice through the app, and we will look again.',
    closing: 'God bless you,\n\nEmber',
  },
}

export function thankYouMail(item: ThankYou): { subject: string; body: string; href: string } {
  const note = notes[item.language]
  const subject = note.subject(item.churchName)
  const body = [note.opening(item.churchName), note[item.status], note.closing].join('\n\n')
  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return { subject, body, href: `mailto:${item.email}?${query}` }
}
