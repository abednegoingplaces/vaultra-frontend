import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'
import { REPO_FRONTEND } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'What Vaultra stores, where it is kept, who can see it and how to delete it.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="5 December 2026">
      <p>
        Vaultra is a free file storage site built as a portfolio project. This page explains what it
        stores and what you can do about it.
      </p>

      <h2>What Vaultra stores</h2>
      <ul>
        <li>Your email address and your password. The password is stored as a bcrypt hash, never as plain text.</li>
        <li>The files you upload, and for each one its name, size, type, category and upload date.</li>
        <li>
          Server logs kept by the hosting provider, which include IP addresses. Vaultra also logs your IP
          address when you hit a rate limit, for example after too many failed logins.
        </li>
      </ul>

      <h2>Where it is kept</h2>
      <ul>
        <li>Account details and file details: a PostgreSQL database on Neon, in the US (AWS us-east-1).</li>
        <li>Files: a Backblaze B2 storage bucket in the US (us-east-005).</li>
        <li>The API runs on Render (US, Virginia) and this website on Vercel.</li>
      </ul>

      <h2>In your browser</h2>
      <p>
        When you log in, your login token and basic account details (your email and account id) are saved in your browser&apos;s local
        storage so you stay signed in. Logging out removes them. Vaultra uses no cookies, no analytics
        and no ads.
      </p>

      <h2>Who can see your files</h2>
      <p>
        Other users can&apos;t see your files or their names. Download links are created only for you and
        stop working after 15 minutes. The person who runs Vaultra can technically access the database
        and the storage bucket, so don&apos;t upload anything sensitive.
      </p>

      <h2>Deleting your data</h2>
      <ul>
        <li>Delete any file from your file list. It is removed from storage straight away.</li>
        <li>
          Use <strong>Delete account</strong> at the bottom of your file list to remove your account and all
          of your files at once.
        </li>
        <li>Uploads that were started but never finished are deleted automatically after about an hour.</li>
      </ul>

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
