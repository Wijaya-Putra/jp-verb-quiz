import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FormPage } from '@/features/guide/FormPage'
import { formFromSlug, formGuide, formSlug, GUIDE_FORMS, OVERVIEWS } from '@/features/guide/guideData'
import { OverviewPage } from '@/features/guide/OverviewPage'

// Every Guide page is known at build time.
export const dynamicParams = false

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return [...OVERVIEWS.map(({ slug }) => ({ slug })), ...GUIDE_FORMS.map((form) => ({ slug: formSlug(form) }))]
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const title = OVERVIEWS.find((o) => o.slug === slug)?.title ?? formGuide(formFromSlug(slug) ?? '')?.label
  return { title: `${title ?? 'Not found'} · Guide · JP-Verb-Quiz` }
}

export default async function GuideSlugPage({ params }: { params: Params }) {
  const { slug } = await params
  const overview = OVERVIEWS.find((o) => o.slug === slug)
  if (overview) {
    const { default: Prose } = await import(`../../../content/guide/${slug}.mdx`)
    return (
      <OverviewPage title={overview.title} showFormMap={slug === 'form-map'}>
        <Prose />
      </OverviewPage>
    )
  }
  const guide = formGuide(formFromSlug(slug) ?? '')
  if (!guide) notFound()
  const { default: Prose } = await import(`../../../content/guide/forms/${slug}.mdx`)
  return (
    <FormPage guide={guide}>
      <Prose />
    </FormPage>
  )
}
