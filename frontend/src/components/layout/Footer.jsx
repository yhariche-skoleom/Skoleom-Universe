import { Link } from 'react-router-dom';

const FOOTER_LINK_COLS = [
  {
    title: 'À propos de Skoleom',
    links: [
      ['Help/Contact', '/contact'],
      ['Légal', '/legal'],
      ['Politique de confidentialité', '/privacy'],
      ['Cookies Préférence', '/cookies'],
      ['Divulgation des affiliés', '/affiliates'],
      ["Conditions Générales d'Utilisation", '/terms'],
    ],
  },
  {
    title: 'Boutiques audiovisuelles officielles',
    links: [
      ['Skoleom SeSports', '/store/sesports'],
      ['Skoleom Cares', '/store/cares'],
      ['Skoleom Games', '/store/games'],
      ['Skoleom Invest', '/store/invest'],
      ['Skoleom Services', '/store/services'],
      ['Skoleom Food & Beverage', '/store/food-beverage'],
      ['Skoleom Travel', '/store/travel'],
      ['Skoleom Music', '/store/music'],
      ['Watch on Skoleom', '/store/watch'],
      ['Skoleom Real Estate', '/store/real-estate'],
      ['Skoleom Publishing', '/store/publishing'],
    ],
  },
  {
    title: 'Pour Tous',
    links: [
      ['Skoleom Page', '/skoleom-page'],
      ['SeSync', '/sesync'],
      ["SkoleToon's", '/skoletoons'],
      ['The25x', '/the25x'],
      ['Skoleom Shop', '/shop'],
      ['SeContent Creation', '/secontent-creation'],
      ['Skoleom Magazine', '/magazine'],
    ],
  },
  {
    title: 'Pour les Pros',
    links: [
      ['Monetizer Studio', '/monetizer'],
      ['Skoleom Pay', '/pay'],
      ['Skoleom Ads', '/ads'],
      ['Skoleom Real Estate', '/real-estate-pro'],
      ['Skoleom Pro+', '/pro'],
      ['SVE API', '/api'],
      ['OTT Skoleom Technology Integration', '/ott'],
      ['Skoleom Cloud', '/cloud'],
    ],
  },
];

const GROUPE_SECTIONS = [
  {
    heading: 'Skoleom Group',
    links: [
      ['SeContent Agency', '/agency'],
      ['Skoleom Factory', '/factory'],
      ['Skoleom Lab', '/lab'],
      ['Skoleom Business', '/business-unit'],
      ['Skoleom Invest', '/invest'],
      ['Skoleom Rights Management', '/rights'],
    ],
  },
  {
    heading: 'Skoleom Platform Inc.',
    links: [['Skoleom Retailers', '/retailers']],
  },
  {
    heading: 'Skoleom Nexus Park',
    links: [
      ['Skoleom Events', '/events'],
      ['Monetizer Studio x The Awards', '/awards'],
      ['Skoleom Studios', '/studios'],
    ],
  },
];

function FooterColumn({ title, children }) {
  return (
    <div className="border-l border-white/15 pl-5 font-sans">
      <h4 className="mb-4 text-sm font-bold text-skoleom-blue-light">{title}</h4>
      {children}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-white/10 bg-skoleom-gray-950">
      <div className="mx-auto max-w-[1600px] px-6 py-20 lg:px-10">
        <p className="mb-14 max-w-4xl font-sans text-base leading-relaxed text-white/85 md:text-lg">
          Vous pouvez aussi faire vos achats dans{' '}
          <Link to="/shop" className="font-semibold text-skoleom-blue-light underline-offset-4 hover:underline">
            la boutique en ligne Skoleom
          </Link>
          .
        </p>

        <div className="mb-16 grid gap-10 lg:grid-cols-5 lg:gap-8">
          {FOOTER_LINK_COLS.map((col) => (
            <FooterColumn key={col.title} title={col.title}>
              <ul className="space-y-2.5">
                {col.links.map(([label, to]) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="flex items-center gap-2 text-sm text-white/70 transition hover:text-skoleom-lime"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-skoleom-blue-light opacity-90" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          ))}

          <FooterColumn title="Groupe">
            <div className="space-y-6">
              {GROUPE_SECTIONS.map((sec) => (
                <div key={sec.heading}>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-white/90">{sec.heading}</p>
                  <ul className="space-y-2 border-l border-white/10 pl-3">
                    {sec.links.map(([label, to]) => (
                      <li key={label}>
                        <Link
                          to={to}
                          className="flex items-center gap-2 text-sm text-white/70 transition hover:text-skoleom-lime"
                        >
                          <span className="h-1 w-1 shrink-0 rounded-full bg-skoleom-blue-light opacity-90" />
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </FooterColumn>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row md:items-center">
          <p>
            SKOLEOM GROUP — The world&apos;s first Retail Media and Transmedia group ·
          </p>
        </div>
      </div>
    </footer>
  );
}
