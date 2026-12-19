import Link from 'next/link'
import { ArrowDownToLine, ArrowUpRight, BookOpen, Check, Heart, Leaf } from 'lucide-react'
import { products } from './products'
import styles from './shop.module.css'

export const metadata = {
  title: 'Shop',
  description: 'A little inspiration from Adelaide’s kitchen. Discover free PDF downloads from On The Stove, with no checkout or sign-up.',
  alternates: { canonical: 'https://onthestove.com/shop' },
}

export default function ShopPage() {
  return (
    <div className={styles.shop}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>The On The Stove shop</p>
        <h1>A little inspiration.<br /><em>Yours to keep.</em></h1>
        <div className={styles.introPanel}>
          <p className={styles.introText}>
            Something for your kitchen, from mine. A small collection of PDFs
            to save, print and make your own — all free for now.
          </p>
          <div className={styles.benefits} aria-label="About these downloads">
            <span><Heart size={15} aria-hidden="true" /> Made by Adelaide</span>
            <span><Check size={15} aria-hidden="true" /> No checkout or sign-up</span>
            <span><ArrowDownToLine size={15} aria-hidden="true" /> PDF downloads</span>
          </div>
        </div>
      </header>

      <section aria-labelledby="downloads-heading" className={styles.collection}>
        <div className={styles.sectionHeading}>
          <h2 id="downloads-heading">The kitchen shelf</h2>
          <span>{products.length} digital downloads</span>
        </div>
        <div className={styles.grid}>
          {products.map(product => (
            <article key={product.id} className={styles.card} aria-labelledby={`${product.id}-title`}>
              <div className={`${styles.cover} ${styles[product.theme]}`} aria-hidden="true">
                <span className={styles.coverBadge}>The PDF collection</span>
                <div className={styles.book}>
                  <span className={styles.bookBrand}>On The Stove</span>
                  <span className={styles.bookRule} />
                  <Leaf className={styles.bookIllustration} size={54} strokeWidth={1} />
                  <span className={styles.bookTitle}>{product.coverLabel}</span>
                  <span className={styles.bookSubtitle}>From my kitchen, to yours</span>
                  <span className={styles.bookNumber}>No. {product.number} / Adelaide</span>
                </div>
                <span className={styles.coverCaption}>{product.downloadUrl ? 'From my kitchen, to yours' : 'A little something in the making'}</span>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.productMeta}>
                  <span className={styles.format}><BookOpen size={14} aria-hidden="true" /> Digital PDF</span>
                  <span className={styles.price}>Free</span>
                </div>
                <h3 id={`${product.id}-title`}>{product.title}</h3>
                <p className={styles.description}>{product.description}</p>
                {product.downloadUrl ? (
                  <a
                    href={product.downloadUrl}
                    download
                    className={styles.download}
                    aria-label={`Download ${product.title} as a free PDF`}
                  >
                    <ArrowDownToLine size={18} aria-hidden="true" /> Download free PDF
                  </a>
                ) : (
                  <button type="button" className={styles.pending} disabled aria-describedby={`${product.id}-status`}>
                    <ArrowDownToLine size={18} aria-hidden="true" /> Coming soon
                  </button>
                )}
                <p className={styles.downloadNote} id={`${product.id}-status`}>
                  {product.downloadUrl ? 'Instant download. No checkout needed.' : 'The PDF is being designed. Check back soon.'}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className={styles.note}>
        <span className={styles.noteIcon}><BookOpen size={25} strokeWidth={1.5} aria-hidden="true" /></span>
        <div>
          <h2>A little more kitchen inspiration?</h2>
          <p>There’s always a little inspiration waiting in the recipe collection.</p>
        </div>
        <Link href="/recipes">Find your next recipe <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </aside>
    </div>
  )
}
