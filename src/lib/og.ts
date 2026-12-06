import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { SITE } from '../site.config';

const fontRegular = readFileSync(
  resolve(
    process.cwd(),
    'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff',
  ),
);
const fontSemiBold = readFileSync(
  resolve(
    process.cwd(),
    'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff',
  ),
);
const fontBold = readFileSync(
  resolve(
    process.cwd(),
    'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-700-normal.woff',
  ),
);

export interface OgImageInput {
  title: string;
  description: string;
  eyebrow?: string;
  meta?: string;
}

export async function renderOgPng(input: OgImageInput): Promise<Uint8Array> {
  const { title, description, eyebrow = 'ENGINEERING NOTES', meta } = input;

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#09090b',
          color: '#f4f4f5',
          padding: '64px 72px',
          fontFamily: 'IBM Plex Mono',
          borderTop: '6px solid #3b82f6',
        },
        children: [
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '18px',
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: '#60a5fa',
                textTransform: 'uppercase',
              },
              children: [
                { type: 'span', props: { children: eyebrow } },
                {
                  type: 'span',
                  props: {
                    style: {
                      color: '#71717a',
                      letterSpacing: '0.02em',
                      textTransform: 'none',
                      fontWeight: 400,
                    },
                    children: 'diasandre.com',
                  },
                },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: title.length > 48 ? '38px' : '44px',
                      fontWeight: 700,
                      lineHeight: 1.2,
                      letterSpacing: '-0.02em',
                      color: '#fafafa',
                    },
                    children: title,
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '20px',
                      fontWeight: 400,
                      lineHeight: 1.5,
                      color: '#a1a1aa',
                    },
                    children:
                      description.length > 150
                        ? `${description.slice(0, 147)}...`
                        : description,
                  },
                },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid #27272a',
                paddingTop: '28px',
                fontSize: '20px',
                color: '#a1a1aa',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    },
                    children: [
                      {
                        type: 'span',
                        props: {
                          style: { fontWeight: 600, color: '#f4f4f5' },
                          children: SITE.author.name,
                        },
                      },
                      {
                        type: 'span',
                        props: {
                          style: { color: '#52525b' },
                          children: '·',
                        },
                      },
                      {
                        type: 'span',
                        props: {
                          children: `${SITE.author.role} at ${SITE.author.company}`,
                        },
                      },
                    ],
                  },
                },
                meta
                  ? {
                      type: 'span',
                      props: {
                        style: { color: '#71717a', fontSize: '18px' },
                        children: meta,
                      },
                    }
                  : null,
              ].filter(Boolean),
            },
          },
        ],
      },
    } as Parameters<typeof satori>[0],
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'IBM Plex Mono', data: fontRegular, weight: 400, style: 'normal' },
        { name: 'IBM Plex Mono', data: fontSemiBold, weight: 600, style: 'normal' },
        { name: 'IBM Plex Mono', data: fontBold, weight: 700, style: 'normal' },
      ],
    },
  );

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
  });
  return resvg.render().asPng();
}
