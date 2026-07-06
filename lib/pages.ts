export interface SeoPage {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
}

export const APP_STORE_URL = 'https://apps.apple.com/app/shotpal'; // update after App Store approval

export const seoPages: SeoPage[] = [
  {
    slug: 'ozempic-tracker',
    title: 'Ozempic Tracker: never miss a weekly shot',
    metaTitle: 'Ozempic Tracker App — ShotPal',
    description: 'Track Ozempic shots, weight, side effects and estimated medication levels. Free iOS app with reminders and injection-site rotation.',
    sections: [
      { heading: 'Why track your Ozempic shots?', paragraphs: [
        'Semaglutide is a once-weekly injection, and consistency drives results. A missed or doubled dose is the most common mistake new users make. ShotPal gives you a countdown to your next shot, a reminder at your chosen time, and a one-tap log.',
        'Every logged shot also feeds your estimated medication level curve, based on semaglutide\u2019s published ~7-day half-life, so you can see why side effects often peak right after shot day.' ] },
      { heading: 'What ShotPal tracks', paragraphs: [], bullets: [
        'Weekly shot reminders and streaks', 'Injection-site rotation on a body map (8 zones)', 'Weight with trend charts and BMI', 'Side effects on a calendar overlaid with shot days', 'Medication costs and refill reminders', 'Weekly progress photos with a shareable time-lapse' ] },
    ],
  },
  {
    slug: 'zepbound-tracker',
    title: 'Zepbound Tracker: shots, weight and side effects',
    metaTitle: 'Zepbound Tracker App — ShotPal',
    description: 'A simple Zepbound (tirzepatide) tracker for iOS: shot reminders, dose history, weight charts, side-effect diary and cost tracking.',
    sections: [
      { heading: 'Built for tirzepatide schedules', paragraphs: [
        'Zepbound titrates from 2.5 mg up to 15 mg in 2.5 mg steps. ShotPal ships the standard escalation ladder for reference and tracks the dose of every shot you log \u2014 so appointments start with data, not memory.',
        'The estimated level curve uses tirzepatide\u2019s published ~5-day half-life to visualize what\u2019s in your system between shots.' ] },
      { heading: 'Zepbound costs, tracked', paragraphs: [
        'With list prices around $1,000/month and savings cards changing constantly, ShotPal\u2019s cost tracker shows total and monthly spend per fill, and reminds you before your supply runs out.' ] },
    ],
  },
  {
    slug: 'mounjaro-tracker',
    title: 'Mounjaro Tracker: weekly shot log for tirzepatide',
    metaTitle: 'Mounjaro Tracker App — ShotPal',
    description: 'Track Mounjaro injections, rotate sites, log side effects and watch your progress with weekly photos. Free on iOS.',
    sections: [
      { heading: 'Stay consistent on Mounjaro', paragraphs: [
        'ShotPal\u2019s countdown ring and reminders keep your weekly rhythm, and the streak counter makes consistency feel rewarding. Log the dose, the injection site and a note in under ten seconds.' ] },
      { heading: 'Rotate injection sites properly', paragraphs: [
        'Reusing the same spot leads to irritation and lumps. ShotPal\u2019s body map fades recently used zones and suggests the least recently used one \u2014 abdomen quadrants, thighs and arms.' ] },
    ],
  },
  {
    slug: 'wegovy-dose-schedule',
    title: 'Wegovy Dose Schedule: the standard titration explained',
    metaTitle: 'Wegovy Dose Schedule & Titration Chart — ShotPal',
    description: 'The standard Wegovy (semaglutide) dose escalation: 0.25, 0.5, 1.0, 1.7 and 2.4 mg. Reference chart plus a tracker that follows your plan.',
    sections: [
      { heading: 'The standard Wegovy titration', paragraphs: [
        'Wegovy\u2019s prescribing information describes a monthly escalation: 0.25 mg (weeks 1\u20134), 0.5 mg (weeks 5\u20138), 1.0 mg (weeks 9\u201312), 1.7 mg (weeks 13\u201316), then 2.4 mg maintenance.',
        'This is reference information only \u2014 your prescriber sets your actual plan, and many people stay longer on a step to manage side effects.' ] },
      { heading: 'Track where you are in the plan', paragraphs: [
        'ShotPal shows your current week and step, reminds you on shot day, and logs every dose so dose changes are easy to discuss with your clinician.' ] },
    ],
  },
  {
    slug: 'injection-site-rotation-guide',
    title: 'Injection Site Rotation Guide for GLP-1 shots',
    metaTitle: 'GLP-1 Injection Site Rotation Guide — ShotPal',
    description: 'Where to inject Ozempic, Wegovy, Mounjaro or Zepbound \u2014 abdomen, thigh, arm \u2014 and how to rotate sites to avoid irritation.',
    sections: [
      { heading: 'The three approved areas', paragraphs: [
        'GLP-1 pens are injected subcutaneously in the abdomen (at least 2 inches from the navel), the front of the thighs, or the back of the upper arms. All three absorb comparably \u2014 pick what\u2019s comfortable and rotate.' ] },
      { heading: 'A simple rotation system', paragraphs: [
        'Split the abdomen into four quadrants and add both thighs and both arms: eight zones. Use a different zone each week and any single spot rests about two months.',
        'ShotPal automates this: the body map fades recently used zones and suggests the next one every time you log a shot.' ] },
    ],
  },
  {
    slug: 'glp1-medication-levels',
    title: 'GLP-1 Medication Levels: why you feel different by day',
    metaTitle: 'GLP-1 Medication Level Curve Explained — ShotPal',
    description: 'How semaglutide and tirzepatide levels rise and fall between weekly shots, and why side effects cluster after shot day.',
    sections: [
      { heading: 'Half-life in plain words', paragraphs: [
        'Semaglutide\u2019s elimination half-life is about one week; tirzepatide\u2019s about five days. After each shot the level jumps, then decays until the next one \u2014 a sawtooth curve that stabilizes after 4\u20135 weeks of steady dosing.',
        'That\u2019s why nausea often peaks in the day or two after an injection, and why a missed week noticeably drops the level.' ] },
      { heading: 'See your own curve', paragraphs: [
        'ShotPal draws your personal estimated curve from the shots you actually logged. It\u2019s a simplified informational model \u2014 not a measurement and not medical advice \u2014 but it makes the weekly rhythm visible.' ] },
    ],
  },
];
