import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'
import { REPO_FRONTEND } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'The rules for using Vaultra, a free portfolio file storage project.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="5 December 2026">
      <p>
        Vaultra is a free portfolio project, offered as it is. By creating an account you agree to the
        points below.
      </p>

      <h2>Keep your own copies</h2>
      <p>
        There is no guarantee that Vaultra stays online or that files are kept. It may be paused, reset
        or shut down. Treat it as a demo, not as your only backup.
      </p>

      <h2>What you may upload</h2>
      <ul>
        <li>Files up to 100 MB each.</li>
        <li>Nothing illegal, no malware, and nothing that belongs to someone else without their permission.</li>
        <li>No other people&apos;s private information.</li>
      </ul>
      <p>Accounts or files that break these rules may be removed without notice.</p>

      <h2>Fair use</h2>
      <p>
        Sign-ups, logins and uploads are rate limited per IP address. Don&apos;t try to get around the
        limits or use Vaultra to host files for other websites.
      </p>

      <h2>Questions</h2>
      <p>
        Open an issue on the{' '}
        <a href={`${REPO_FRONTEND}/issues`} className="text-accent underline underline-offset-2">
          project&apos;s GitHub page
        </a>
        .
      </p>
    </LegalPage>
  )
}
