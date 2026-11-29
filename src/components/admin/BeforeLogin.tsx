import Link from 'next/link'
import React from 'react'

/** Left-hand brand panel (desktop only, drawn by CSS) and the heading and plain-words note above the sign-in form. */
export default function BeforeLogin() {
  return (
    <>
      <aside className="edif-login-side">
        <img src="/images/logoW.svg" alt="" width={64} height={66} />
        <div>
          <span className="edif-login-side__rule" />
          <p className="edif-login-side__kicker">Website administration</p>
          <p className="edif-login-side__name">Ethiopian Deposit Insurance Fund</p>
          <p className="edif-login-side__text">Publish news, tenders and vacancies, and keep the public website up to date.</p>
        </div>
        <p className="edif-login-side__foot">For authorised staff only.</p>
      </aside>
      <h1 className="edif-login-title">Sign in</h1>
      <p className="edif-login-note">
        Enter your email and password. Next you will be asked for the 6-digit code from your authenticator app.
      </p>
      <p className="edif-login-help">
        Lost or changed your phone? <Link href="/account-recovery" prefetch={false}>Use a recovery code</Link>
      </p>
    </>
  )
}
