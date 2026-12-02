import type { Desk } from '../worker/types'
import { timeAgo } from './App'
import { useThanked } from './api'
import { thankYouMail } from './thanks'

const outcome = { accepted: 'Applied', duplicate: 'Duplicate', rejected: 'Not confirmed' }

// Senders who asked to hear back, once their correction is settled: a drafted note to send from
// your mail, then Done, which forgets their address.
export function Thanks({ desk, onBack }: { desk: Desk; onBack: () => void }) {
  const thanked = useThanked()

  return (
    <div className="case-scroll log">
      <header className="case-head">
        <button type="button" className="link back" onClick={onBack}>
          ← Queue
        </button>
        <h2>To thank</h2>
        <p className="muted">
          People who left an email with their suggestion. Write, then mark it done: the address is
          deleted.
        </p>
      </header>

      {thanked.error ? <p className="error">{thanked.error.message}</p> : null}

      {desk.thanks.length === 0 ? (
        <p className="muted">Nobody is waiting to hear back.</p>
      ) : (
        desk.thanks.map((item) => {
          const mail = thankYouMail(item)
          return (
            <article key={item.id} className="card">
              <p className="meta">
                <strong>{item.churchName}</strong> · {timeAgo(item.reviewedAt)}{' '}
                <span className={`chip chip--${item.status === 'rejected' ? 'warn' : 'good'}`}>
                  {outcome[item.status]}
                </span>
              </p>
              {item.comment ? <p className="claude-says">“{item.comment}”</p> : null}
              <p className="muted">
                {item.email} · {item.language === 'pt' ? 'Português' : 'English'}
              </p>
              <pre className="message">{`${mail.subject}\n\n${mail.body}`}</pre>
              <div className="decisions">
                <a className="button primary" href={mail.href}>
                  Write in my mail
                </a>
                <button
                  type="button"
                  disabled={thanked.isPending}
                  onClick={() => thanked.mutate(item.id)}
                >
                  Done
                </button>
              </div>
            </article>
          )
        })
      )}
    </div>
  )
}
