export const metadata = { title: 'Medical Disclaimer — ShotPal' };

const TEXT = `ShotPal is a personal tracking tool, not a medical device and not a source of medical advice.

• ShotPal only records information you enter yourself (injections, weight, symptoms, photos, costs) and displays it back to you.
• The "estimated medication level" is a simplified mathematical model based on the published elimination half-life of your medication. It is not a measurement, is not personalized to your body, and must never be used to make dosing decisions.
• The titration schedules shown are the standard dose-escalation ladders from each product's public prescribing information, included for reference only. Your prescriber sets your actual plan.
• Never change your dose, schedule, or medication based on anything in this app. Always follow the instructions of your doctor or pharmacist.
• If you experience severe or persistent side effects, contact your healthcare provider or emergency services immediately.

ShotPal is not affiliated with, endorsed by, or sponsored by Novo Nordisk, Eli Lilly, or any pharmaceutical company. Ozempic, Wegovy, Mounjaro, and Zepbound are trademarks of their respective owners and are referenced only to identify the user's own prescribed treatment.`;

export default function Page() {
  return (
    <main className="container">
      <article>
        <h1>Medical Disclaimer</h1>
        <div className="legal">{TEXT}</div>
      </article>
    </main>
  );
}
