import { ImageResponse } from 'next/og';
import { experience } from '@/data/experience';
import { links, site } from '@/data/site';

// The card shown when the site is shared (LinkedIn, Slack, iMessage, X). Generated at
// build time from the same data as the page, so it updates when the current job does.
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const colors = {
  background: '#171717',
  white: '#ffffff',
  gray: '#979797',
  rule: '#3a3a3a',
  accents: ['rgb(138 181 245)', 'rgb(234 154 79)', 'rgb(146 227 160)', 'rgb(234 254 79)'],
};

export default function OpenGraphImage() {
  const currentJob = experience.find((job) => job.current);
  const role = currentJob ? `${site.role} at ${currentJob.company.toLowerCase()}` : site.role;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px 88px',
          background: colors.background,
          color: colors.white,
        }}
      >
        {/* The four section colours, as on the page. */}
        <div style={{ display: 'flex', gap: 12 }}>
          {colors.accents.map((color) => (
            <div key={color} style={{ width: 56, height: 6, borderRadius: 3, background: color }} />
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ marginTop: 16, fontSize: 36, color: colors.gray }}>{role}</div>
          <div
            style={{
              marginTop: 40,
              fontSize: 28,
              lineHeight: 1.4,
              color: '#d0d0d0',
              maxWidth: 900,
            }}
          >
            {site.intro}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: `2px solid ${colors.rule}`,
            paddingTop: 28,
            fontSize: 26,
            color: colors.gray,
          }}
        >
          <span>{site.handle}</span>
          <span>{links.github.replace('https://', '')}</span>
        </div>
      </div>
    ),
    size
  );
}
