import { Link } from 'react-router'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { PolicySection } from '../components/PolicySection'
import { Seo } from '../components/Seo'
import { media } from '../data/media'
import { site } from '../data/site'

const linkClasses = 'font-medium text-accent transition-colors hover:text-accent-hover'
const requestHref =
  `mailto:${site.email}?subject=${encodeURIComponent('Paper Sudoku account deletion request')}`

export function PaperSudokuDeleteAccount() {
  return (
    <>
      <Seo
        title="Delete Your Paper Sudoku Account — Shadow Studio Labs"
        description="Request deletion of your Paper Sudoku account and associated cloud data without reinstalling the app."
        canonicalPath="/paper-sudoku/delete-account"
      />
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-18rem] h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(200,155,74,0.12),transparent)] blur-3xl"
        />
        <Container className="relative max-w-3xl">
          <PageHeader
            eyebrow="Paper Sudoku · Account & privacy"
            title="Delete your Paper Sudoku account"
            subtitle="You can start a deletion request here without reinstalling Paper Sudoku. Shadow Studio Labs reviews each request before the secure deletion process begins."
          />

          <div className="mx-auto mt-10 flex max-w-xl items-center gap-4 rounded-2xl border border-white/[0.08] bg-surface p-5">
            <img
              src={media.paperSudoku.icon}
              alt="Paper Sudoku app icon"
              width={64}
              height={64}
              className="size-16 shrink-0 rounded-2xl border border-white/10"
            />
            <div>
              <p className="text-lg font-semibold text-ink">Paper Sudoku</p>
              <p className="mt-1 text-sm text-muted">by {site.name}</p>
            </div>
          </div>

          <div className="mt-12 space-y-10 rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-8">
            <PolicySection title="Delete from the app">
              <p>
                If you still have Paper Sudoku installed, this is the preferred route:
              </p>
              <ol className="list-decimal space-y-1.5 pl-5">
                <li>Open Paper Sudoku and sign in to the account you want to remove.</li>
                <li>Open <strong>Settings</strong>.</li>
                <li>Choose <strong>Account</strong>, then <strong>Delete Account</strong>.</li>
                <li>Complete the Google re-authentication and confirmation steps shown in the app.</li>
              </ol>
              <p>
                The app freezes account writes, starts the authenticated deletion job and waits for
                server confirmation before completing its local cleanup. Deletion cannot be undone.
              </p>
            </PolicySection>

            <PolicySection title="Request deletion after uninstalling">
              <p>
                If you no longer have the app, email{' '}
                <a href={requestHref} className={linkClasses}>
                  {site.email}
                </a>{' '}
                with the subject <strong>Paper Sudoku account deletion request</strong>. You do not
                need to reinstall Paper Sudoku to make this request.
              </p>
              <p>
                Include the Google account email used for Paper Sudoku and, if available, your in-app
                display name or other non-secret account context. Sending an email is a request, not
                authorization to delete an account: we manually verify identity and approve the request
                before using the existing authenticated deletion engine.
              </p>
              <p>
                Do <strong>not</strong> send your password, one-time passcodes, Firebase ID tokens,
                Google credentials, raw Google Play purchase tokens or screenshots of private payment
                information. We will never ask for those items.
              </p>
            </PolicySection>

            <PolicySection title="Identity verification and processing">
              <p>
                Account deletion is destructive. Support may ask you to complete a fresh Google sign-in
                through a secure verification step or to provide non-secret account details that let us
                identify the correct account. We do not use an unauthenticated destructive web endpoint,
                and we do not delete an account based only on an unverified email.
              </p>
              <p>
                After support verifies and approves a request, an authorized operator must initiate the
                existing backend workflow from a secure authenticated session. The backend independently
                verifies a fresh, recently issued Firebase ID token, checks that its Firebase UID matches
                the requested account, and accepts only a server-generated one-time deletion ticket.
                The operator then checks the authenticated status response until the backend reports
                completion. An email address, order number, account ID or support approval by itself is
                never submitted as authorization, and support never asks the user to provide the Firebase
                token.
              </p>
              <p>
                Requests are manually reviewed and approved. We will confirm the expected processing
                timing after verification; there is no fixed public deadline because server availability,
                retry work and purchase review can affect completion. The deletion cannot be reversed
                once the account removal has completed.
              </p>
            </PolicySection>

            <PolicySection title="What is deleted">
              <p>After an approved account deletion completes, the deletion workflow removes:</p>
              <ul>
                <li>the Paper Sudoku Firebase Authentication account;</li>
                <li>the account profile, settings, achievements and statistics stored in Firestore;</li>
                <li>cloud-synchronised sessions, completed games, Mini Sudoku and 16×16 game data;</li>
                <li>profile and leaderboard projections, medals and associated competition records; and</li>
                <li>the account&apos;s wallet and playable purchase inventory.</li>
              </ul>
              <p>
                Paper Sudoku also removes the account&apos;s local Room and DataStore data when the app
                finishes its cleanup. A device that is offline, an old device backup, or an older
                installation may still contain local copies; those copies cannot be remotely wiped by
                this webpage.
              </p>
            </PolicySection>

            <PolicySection title="Purchase recovery and limited records">
              <p>
                Account deletion does not delete your Google account or Google Play transaction history.
                To support legitimate recovery, fraud prevention and refund or settlement handling, the
                deletion workflow may retain minimized pseudonymous purchase records. These records are
                not playable inventory and are not the deleted Paper Sudoku account.
              </p>
              <ul>
                <li>
                  <strong>Challenge Vault:</strong> the permanent purchase entitlement is removed from
                  the deleted account. A matching legacy purchase may be reviewed for recovery through
                  support, but Google Play ownership alone, a new account or an email claim is not enough.
                </li>
                <li>
                  <strong>Unused paid Fast Pencils:</strong> eligible paid units may be reviewed for
                  recovery after independent purchase verification. Free credits and spent inventory do
                  not become recoverable. We do not ask for raw purchase tokens.
                </li>
              </ul>
              <p>
                These limited records are retained only as needed for the recovery, fraud, refund and
                settlement workflows. No statutory retention period is stated here because the applicable
                period depends on the unresolved transaction and legal requirements.
              </p>
            </PolicySection>

            <PolicySection title="More information">
              <p>
                For the full data collection, sharing, retention and deletion policy, read the{' '}
                <Link to="/privacy/paper-sudoku" className={linkClasses}>
                  Paper Sudoku Privacy Policy
                </Link>
                . For questions about this page or a request, contact{' '}
                <a href={`mailto:${site.email}`} className={linkClasses}>
                  {site.email}
                </a>
                .
              </p>
            </PolicySection>
          </div>
        </Container>
      </section>
    </>
  )
}
