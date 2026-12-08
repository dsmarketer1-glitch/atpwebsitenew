import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBlogBySlug, getAllBlogSlugs } from '@/data/blog-posts';
import CTABanner from '@/components/CTABanner';

export async function generateStaticParams() {
    return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = getBlogBySlug(slug);
    if (!post) return {};
    return {
        // Posts may set an explicit metaTitle to keep the tag short; otherwise
        // fall back to the headline plus the brand suffix.
        title: post.metaTitle || `${post.title} | Anytime Plumbing 365`,
        description: post.metaDescription,
        alternates: { canonical: `/blog/${slug}` },
    };
}

export default async function BlogPostPage({ params }) {
    const { slug } = await params;
    const post = getBlogBySlug(slug);
    if (!post) notFound();

    return (
        <>
            <section className="page-hero">
                <div className="container">
                    <h1>{post.title}</h1>
                    <p className="breadcrumb">
                        <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {post.title}
                    </p>
                </div>
            </section>

            <article className="blog-post-content">
                <div className="blog-post-meta">
                    Published on {post.date} by Anytime Plumbing 365
                </div>



                <div dangerouslySetInnerHTML={{ __html: post.content }} />

                <div style={{ marginTop: '40px', padding: '30px', background: '#f7f8fa', borderRadius: '12px', textAlign: 'center' }}>
                    <h3>Got a Plumbing Question? We&apos;re Here.</h3>
                    <p style={{ color: '#666', marginBottom: '16px' }}>No pressure — just honest, friendly help whenever you need it, 365 days a year.</p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:214-307-4264" className="btn btn-red">Call 214-307-4264</a>
                        <Link href="/contact-us" className="btn btn-outline">Book a Visit</Link>
                    </div>
                </div>
            </article>

            <CTABanner />
        </>
    );
}
