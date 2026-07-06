export const metadata = { title: 'Privacy Policy — ShotPal' };

const TEXT = `ShotPal Privacy Policy

Last updated: July 2026

Your health data belongs to you. This policy explains what ShotPal stores and where.

1. What we collect
ShotPal stores the data you enter: injection records, weight entries, side-effect logs, progress photos, medication cost records, and your app settings. Progress photos never leave your device unless you export them yourself.

2. Where it lives
All data is stored locally on your device. If cloud backup is enabled in your build, your entries (excluding photos) are backed up to Google Firebase under an anonymous account ID that is not linked to your name, email, or phone number. Data is encrypted in transit.

3. What we do NOT do
• We do not sell your data.
• We do not share your health data with advertisers.
• We do not require an account, email, or phone number.

4. Subscriptions and ads
Payments are processed by Apple; we never see your payment details. Purchase state is managed by RevenueCat using an anonymous app user ID. The free tier shows a single banner ad served by Google AdMob; ad delivery may use a device identifier subject to your iOS App Tracking Transparency choice.

5. Apple Health
If you enable Apple Health sync, ShotPal reads and writes weight data with your permission. Health data is used only inside the app and is never sent to our servers or third parties.

6. Data deletion
Deleting the app deletes all local data. If cloud backup was enabled, the anonymous backup becomes orphaned and is purged on a rolling basis; you can also clear it from Settings before deleting the app.

7. Contact
Questions? Email privacy@shotpal.com.`;

export default function Page() {
  return (
    <main className="container">
      <article>
        <h1>Privacy Policy</h1>
        <div className="legal">{TEXT}</div>
      </article>
    </main>
  );
}
