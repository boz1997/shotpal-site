import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { APP_STORE_URL, seoPages } from '@/lib/pages';

export function generateStaticParams() {
  return seoPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = seoPages.find((p) => p.slug === slug);
  if (!page) return {};
  return { title: page.metaTitle, description: page.description };
}

export default async function SeoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = seoPages.find((p) => p.slug === slug);
  if (!page) notFound();

  return (
    <main className="container">
      <article>
        <h1>{page.title}</h1>
        {page.sections.map((section) => (
          <div key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (<p key={paragraph.slice(0, 40)}>{paragraph}</p>))}
            {section.bullets && (
              <ul>{section.bullets.map((bullet) => (<li key={bullet}>{bullet}</li>))}</ul>
            )}
          </div>
        ))}
        <div className="disclaimer">
          This article is for information only and is not medical advice. Always follow your prescriber\u2019s instructions.
        </div>
        <p>
          <a className="cta" style={{ background: 'var(--teal)', color: '#fff' }} href={APP_STORE_URL}>
            Get ShotPal free on iOS
          </a>
        </p>
        <p><Link href="/">\u2190 Back to ShotPal</Link></p>
      </article>
    </main>
  );
}
