/**
 * @fileoverview Fills the demo storefront's missing Payload copy with made-up text (en + pl).
 *
 * The storefront is a demo, not a real shop, so nothing here is a real policy or a real company. Two things are
 * written, both only where there is nothing worth keeping:
 *
 *  - `product-page-info`: only the fields that are empty in a locale (an owner's text is never replaced).
 *  - the four legal pages (`info-terms`, `info-privacy`, `info-cookies`, `info-accessibility`): only while they
 *    still hold the "Lorem ipsum" placeholder, or nothing at all.
 *
 * Re-running it changes nothing once the content is there. Every text says it is a demo where that fits.
 *
 *   pnpm seed:demo-content
 *
 * Env:
 *   DATABASE_URL   the database to write to (as for the Payload app)
 *   SEED_CONFIRM   must be "yes" when DATABASE_URL does not point at localhost
 *   SEED_DRY_RUN   "yes" only reads and prints what would be written
 */
import { getPayload } from 'payload'

import config from '../src/payload.config'

type Locale = 'en' | 'pl'
type Localized<T> = Record<Locale, T>
const LOCALES: Locale[] = ['en', 'pl']

const dryRun = process.env.SEED_DRY_RUN === 'yes'

const fail = (message: string): never => {
  console.error(`seed-demo-content: ${message}`)
  process.exit(1)
}

const dbHost = (() => {
  try {
    return new URL(process.env.DATABASE_URL ?? '').hostname
  } catch {
    return fail('DATABASE_URL is missing or not a valid URL')
  }
})()
const isLocal = ['localhost', '127.0.0.1', '::1'].includes(dbHost)
if (!isLocal && process.env.SEED_CONFIRM !== 'yes') {
  fail(
    `DATABASE_URL points at ${dbHost}, not localhost. Re-run with SEED_CONFIRM=yes to write to that database.`,
  )
}

// ── product-page-info ──────────────────────────────────────────────────────
const PRODUCT_PAGE_INFO: Localized<Record<string, string>> = {
  en: {
    freeShipping: 'Free delivery over PLN 100',
    carriers: 'Courier or InPost. Choose what suits you.',
    returns: '14 days to return it, no questions asked',
    priceNote: 'Price includes VAT',
    shippingTime: 'In stock · ships in 1–2 business days',
  },
  pl: {
    freeShipping: 'Darmowa dostawa od 100 zł',
    carriers: 'Kurier lub InPost. Wybierz tak, jak lubisz.',
    returns: '14 dni na zwrot, bez tłumaczenia się',
    priceNote: 'Cena zawiera VAT',
    shippingTime: 'Dostępny · wysyłka w 1–2 dni robocze',
  },
}

// ── Legal pages ────────────────────────────────────────────────────────────
type Section = { anchor: string; heading: string; paragraphs: string[]; list?: string[] }
type LegalPage = {
  eyebrow: string
  title: string
  description: string
  lead: string
  sections: Section[]
}

const DEMO_NOTE = {
  en: 'This is a demo shop. The text below is made up and is not a real policy.',
  pl: 'To jest sklep demonstracyjny. Poniższy tekst jest zmyślony i nie stanowi prawdziwego dokumentu.',
}

const LEGAL: Record<string, Localized<LegalPage>> = {
  'info-terms': {
    en: {
      eyebrow: 'LEGAL',
      title: 'Terms of sale',
      description: 'The terms of sale of the Fashion demo shop (made-up text).',
      lead: DEMO_NOTE.en,
      sections: [
        {
          anchor: 'general',
          heading: 'General',
          paragraphs: [
            'These terms describe how orders work in the Fashion demo shop. The shop is run by a fictional company, Fashion Demo Ltd., and no order placed here is fulfilled.',
            'By placing an order you accept these terms. Nothing is shipped and no card is charged for real.',
          ],
        },
        {
          anchor: 'orders',
          heading: 'Orders and payment',
          paragraphs: [
            'An order is placed when you confirm it in the checkout. You receive a confirmation e-mail with the order number.',
            'Prices are shown in the currency of your country and include VAT. Payments are handled by a test payment provider.',
          ],
        },
        {
          anchor: 'delivery',
          heading: 'Delivery',
          paragraphs: [
            'Orders are sent by courier or to an InPost parcel locker within 1–2 business days.',
          ],
          list: [
            'Free delivery over PLN 100',
            'Courier: 1–2 business days',
            'InPost parcel locker: 1–2 business days',
          ],
        },
        {
          anchor: 'returns',
          heading: 'Returns and complaints',
          paragraphs: [
            'You can return an item within 14 days of receiving it. Complaints are answered within 14 days.',
          ],
        },
      ],
    },
    pl: {
      eyebrow: 'PRAWNE',
      title: 'Regulamin',
      description: 'Regulamin sklepu demonstracyjnego Fashion (zmyślony tekst).',
      lead: DEMO_NOTE.pl,
      sections: [
        {
          anchor: 'general',
          heading: 'Postanowienia ogólne',
          paragraphs: [
            'Regulamin opisuje, jak działają zamówienia w sklepie demonstracyjnym Fashion. Sklep prowadzi fikcyjna spółka Fashion Demo sp. z o.o., a żadne złożone tu zamówienie nie jest realizowane.',
            'Składając zamówienie, akceptujesz regulamin. Nic nie jest wysyłane i żadna karta nie jest naprawdę obciążana.',
          ],
        },
        {
          anchor: 'orders',
          heading: 'Zamówienia i płatność',
          paragraphs: [
            'Zamówienie jest złożone, gdy potwierdzisz je w kasie. Numer zamówienia dostajesz w e-mailu z potwierdzeniem.',
            'Ceny podajemy w walucie twojego kraju, z VAT. Płatności obsługuje testowy operator płatności.',
          ],
        },
        {
          anchor: 'delivery',
          heading: 'Dostawa',
          paragraphs: [
            'Zamówienia wysyłamy kurierem lub do paczkomatu InPost w ciągu 1–2 dni roboczych.',
          ],
          list: [
            'Darmowa dostawa od 100 zł',
            'Kurier: 1–2 dni robocze',
            'Paczkomat InPost: 1–2 dni robocze',
          ],
        },
        {
          anchor: 'returns',
          heading: 'Zwroty i reklamacje',
          paragraphs: [
            'Towar możesz zwrócić w ciągu 14 dni od otrzymania. Na reklamację odpowiadamy w ciągu 14 dni.',
          ],
        },
      ],
    },
  },
  'info-privacy': {
    en: {
      eyebrow: 'LEGAL',
      title: 'Privacy notice',
      description: 'How the Fashion demo shop treats personal data (made-up text).',
      lead: DEMO_NOTE.en,
      sections: [
        {
          anchor: 'controller',
          heading: 'Who we are',
          paragraphs: [
            'The controller of your data is a fictional company, Fashion Demo Ltd. Use any data you like here: this shop is for showing how the storefront works.',
          ],
        },
        {
          anchor: 'data',
          heading: 'What data we use',
          paragraphs: ['To run an account and an order the shop uses the data you enter.'],
          list: ['Name and e-mail address', 'Delivery address and phone number', 'Order history'],
        },
        {
          anchor: 'purpose',
          heading: 'Why we use it',
          paragraphs: [
            'Data is used to show the account, to prepare a demo order and to send a confirmation e-mail. It is not sold or used for advertising.',
          ],
        },
        {
          anchor: 'rights',
          heading: 'Your rights',
          paragraphs: [
            'You can ask to see, correct or delete your data at any time by writing to us.',
          ],
        },
      ],
    },
    pl: {
      eyebrow: 'PRAWNE',
      title: 'Polityka prywatności',
      description: 'Jak sklep demonstracyjny Fashion traktuje dane osobowe (zmyślony tekst).',
      lead: DEMO_NOTE.pl,
      sections: [
        {
          anchor: 'controller',
          heading: 'Kim jesteśmy',
          paragraphs: [
            'Administratorem twoich danych jest fikcyjna spółka Fashion Demo sp. z o.o. Możesz tu wpisać dowolne dane: sklep służy do pokazania, jak działa witryna.',
          ],
        },
        {
          anchor: 'data',
          heading: 'Jakich danych używamy',
          paragraphs: ['Żeby prowadzić konto i zamówienie, sklep używa danych, które wpisujesz.'],
          list: [
            'Imię, nazwisko i adres e-mail',
            'Adres dostawy i numer telefonu',
            'Historia zamówień',
          ],
        },
        {
          anchor: 'purpose',
          heading: 'Po co ich używamy',
          paragraphs: [
            'Dane służą do pokazania konta, przygotowania zamówienia demonstracyjnego i wysłania potwierdzenia. Nie sprzedajemy ich i nie używamy do reklamy.',
          ],
        },
        {
          anchor: 'rights',
          heading: 'Twoje prawa',
          paragraphs: [
            'W każdej chwili możesz poprosić o wgląd w dane, ich poprawienie lub usunięcie, pisząc do nas.',
          ],
        },
      ],
    },
  },
  'info-cookies': {
    en: {
      eyebrow: 'LEGAL',
      title: 'Cookie policy',
      description: 'Which cookies the Fashion demo shop uses (made-up text).',
      lead: DEMO_NOTE.en,
      sections: [
        {
          anchor: 'what',
          heading: 'What a cookie is',
          paragraphs: [
            'A cookie is a small file the browser stores for the site. The shop uses only a few.',
          ],
        },
        {
          anchor: 'used',
          heading: 'Cookies we use',
          paragraphs: ['These are needed for the shop to work:'],
          list: [
            'Your cart, so it is still there when you come back',
            'Your sign-in session',
            'Your country and language',
          ],
        },
        {
          anchor: 'manage',
          heading: 'How to manage them',
          paragraphs: [
            'You can delete or block cookies in your browser settings. The cart and sign-in then stop working.',
          ],
        },
      ],
    },
    pl: {
      eyebrow: 'PRAWNE',
      title: 'Polityka cookies',
      description:
        'Z jakich plików cookies korzysta sklep demonstracyjny Fashion (zmyślony tekst).',
      lead: DEMO_NOTE.pl,
      sections: [
        {
          anchor: 'what',
          heading: 'Czym jest cookie',
          paragraphs: [
            'Cookie to mały plik, który przeglądarka zapisuje dla strony. Sklep używa tylko kilku.',
          ],
        },
        {
          anchor: 'used',
          heading: 'Z jakich korzystamy',
          paragraphs: ['Te pliki są potrzebne, żeby sklep działał:'],
          list: ['Koszyk, żeby był na miejscu po powrocie', 'Sesja logowania', 'Twój kraj i język'],
        },
        {
          anchor: 'manage',
          heading: 'Jak nimi zarządzać',
          paragraphs: [
            'Cookies możesz usunąć lub zablokować w ustawieniach przeglądarki. Koszyk i logowanie przestaną wtedy działać.',
          ],
        },
      ],
    },
  },
  'info-accessibility': {
    en: {
      eyebrow: 'LEGAL',
      title: 'Accessibility statement',
      description: 'How accessible the Fashion demo shop is (made-up text).',
      lead: DEMO_NOTE.en,
      sections: [
        {
          anchor: 'commitment',
          heading: 'Our commitment',
          paragraphs: [
            'We want the shop to be usable by everyone, including people who use a keyboard or a screen reader.',
          ],
        },
        {
          anchor: 'status',
          heading: 'Current status',
          paragraphs: [
            'The shop is partly compliant with WCAG 2.1 level AA. It has not been audited by an outside expert.',
          ],
          list: [
            'Every page can be used with a keyboard',
            'Forms announce their errors',
            'Images have text alternatives',
          ],
        },
        {
          anchor: 'feedback',
          heading: 'Report a problem',
          paragraphs: [
            'If something does not work for you, write to us and we will try to fix it.',
          ],
        },
      ],
    },
    pl: {
      eyebrow: 'PRAWNE',
      title: 'Deklaracja dostępności',
      description: 'Jak dostępny jest sklep demonstracyjny Fashion (zmyślony tekst).',
      lead: DEMO_NOTE.pl,
      sections: [
        {
          anchor: 'commitment',
          heading: 'Nasze zobowiązanie',
          paragraphs: [
            'Chcemy, żeby ze sklepu mógł korzystać każdy, także osoby używające klawiatury lub czytnika ekranu.',
          ],
        },
        {
          anchor: 'status',
          heading: 'Stan obecny',
          paragraphs: [
            'Sklep jest częściowo zgodny z WCAG 2.1 na poziomie AA. Nie audytował go zewnętrzny ekspert.',
          ],
          list: [
            'Każdą stronę można obsłużyć klawiaturą',
            'Formularze ogłaszają błędy',
            'Obrazy mają opisy tekstowe',
          ],
        },
        {
          anchor: 'feedback',
          heading: 'Zgłoś problem',
          paragraphs: ['Jeśli coś nie działa, napisz do nas, a spróbujemy to naprawić.'],
        },
      ],
    },
  },
}

const toData = (page: LegalPage) => ({
  title: page.title,
  description: page.description,
  eyebrow: page.eyebrow,
  heading: page.title,
  lead: page.lead,
  sections: page.sections.map((section) => ({
    anchor: section.anchor,
    heading: section.heading,
    blocks: [
      ...section.paragraphs.map((text) => ({ blockType: 'text', text })),
      ...(section.list
        ? [{ blockType: 'list', ordered: false, items: section.list.map((text) => ({ text })) }]
        : []),
    ],
  })),
})

/** The second locale must reuse the row ids Payload created for the first one, or it adds rows (see seed-info-pages). */
const withRowIds = (data: any, saved: any): any => {
  if (Array.isArray(data)) return data.map((item, index) => withRowIds(item, saved?.[index]))
  if (data && typeof data === 'object') {
    const copy: Record<string, any> = {}
    for (const [key, value] of Object.entries(data)) copy[key] = withRowIds(value, saved?.[key])
    if (saved?.id !== undefined) copy.id = saved.id
    return copy
  }
  return data
}

// ── Seed ───────────────────────────────────────────────────────────────────
const payload = await getPayload({ config })
console.log(
  `seed-demo-content: ${isLocal ? 'local' : 'REMOTE'} database ${dbHost}${dryRun ? ' (dry run)' : ''}`,
)

const read = (slug: string, locale: Locale) =>
  payload.findGlobal({
    slug: slug as never,
    locale,
    fallbackLocale: false,
    depth: 0,
    draft: true,
    overrideAccess: true,
  }) as Promise<Record<string, any>>

// product-page-info: only the empty fields of each locale
for (const locale of LOCALES) {
  const existing = await read('product-page-info', locale)
  const missing = Object.entries(PRODUCT_PAGE_INFO[locale]).filter(([field]) => {
    const value = existing[field]
    return typeof value !== 'string' || value.trim() === ''
  })
  if (missing.length === 0) {
    console.log(`  product-page-info ${locale}: nothing missing`)
    continue
  }
  if (!dryRun) {
    await payload.updateGlobal({
      slug: 'product-page-info' as never,
      locale,
      depth: 0,
      overrideAccess: true,
      data: { ...Object.fromEntries(missing), _status: 'published' } as never,
    })
  }
  console.log(
    `  product-page-info ${locale}: ${dryRun ? 'would fill' : 'filled'} ${missing.map(([field]) => field).join(', ')}`,
  )
}

// Legal pages: only while they are the placeholder (or empty)
const isPlaceholder = (page: Record<string, any>) =>
  (page.sections?.length ?? 0) === 0 ||
  /lorem ipsum/i.test(`${page.title ?? ''} ${page.heading ?? ''}`)

let written = 0
for (const [slug, page] of Object.entries(LEGAL)) {
  const existing = await read(slug, 'en')
  if (!isPlaceholder(existing)) {
    console.log(`  skipped ${slug}: it already has content`)
    continue
  }

  if (dryRun) {
    console.log(
      `  ${slug}: would replace the placeholder ("${existing.title}") with ${page.en.sections.length} sections, en + pl`,
    )
    continue
  }

  let saved: any
  for (const locale of LOCALES) {
    const data = toData(page[locale])
    saved = await payload.updateGlobal({
      slug: slug as never,
      locale,
      depth: 0,
      overrideAccess: true,
      data: {
        ...(locale === 'en' ? data : withRowIds(data, saved)),
        _status: 'published',
      } as never,
    })
  }
  written += 1
  console.log(`  ${slug}: ${page.en.sections.length} sections, en + pl`)
}

console.log(
  `seed-demo-content: done, ${written} of ${Object.keys(LEGAL).length} legal pages written`,
)
process.exit(0)
