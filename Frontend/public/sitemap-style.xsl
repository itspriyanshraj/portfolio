<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <title>Portfolio Sitemap XML</title>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <style>
          * {
            box-sizing: border-box;
          }

          body {
            margin: 0;
            min-height: 100vh;
            background:
              radial-gradient(circle at 12% 8%, rgba(255, 0, 79, 0.2), transparent 28%),
              linear-gradient(135deg, #0f172a, #020617);
            color: #e2e8f0;
            font-family: Arial, Helvetica, sans-serif;
          }

          main {
            width: min(1120px, calc(100% - 32px));
            margin: 0 auto;
            padding: 72px 0;
          }

          .hero {
            margin-bottom: 28px;
            text-align: center;
          }

          .eyebrow {
            margin: 0 0 10px;
            color: #94a3b8;
            font-size: 14px;
            font-weight: 700;
            letter-spacing: 0;
            text-transform: uppercase;
          }

          h1 {
            margin: 0;
            color: #ffffff;
            font-size: 44px;
            line-height: 1.08;
          }

          h1 span {
            color: #ff004f;
          }

          .line {
            width: 86px;
            height: 4px;
            margin: 18px auto 0;
            border-radius: 8px;
            background: #ff004f;
          }

          .summary {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
            margin: 0 0 22px;
          }

          .stat,
          .tableWrap {
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 8px;
            background: rgba(17, 24, 39, 0.9);
            box-shadow: 0 18px 48px rgba(0, 0, 0, 0.24);
          }

          .stat {
            padding: 20px;
          }

          .stat strong {
            display: block;
            margin-bottom: 6px;
            color: #ffffff;
            font-size: 28px;
          }

          .stat span {
            color: #cbd5e1;
            font-size: 14px;
          }

          .tableWrap {
            overflow: hidden;
          }

          table {
            width: 100%;
            border-collapse: collapse;
          }

          th {
            background:
              linear-gradient(135deg, rgba(255, 0, 79, 0.9), rgba(18, 79, 130, 0.78));
            color: #ffffff;
            font-size: 14px;
            text-align: left;
            text-transform: uppercase;
          }

          th,
          td {
            padding: 17px 18px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          }

          tr:last-child td {
            border-bottom: 0;
          }

          td {
            color: #cbd5e1;
            font-size: 15px;
          }

          a {
            color: #ffffff;
            font-weight: 700;
            text-decoration: none;
          }

          a:hover {
            color: #ff6b9a;
          }

          .badge {
            display: inline-flex;
            min-height: 32px;
            align-items: center;
            justify-content: center;
            padding: 6px 10px;
            border-radius: 6px;
            background: rgba(255, 255, 255, 0.07);
            color: #ffffff;
            font-weight: 700;
          }

          @media (max-width: 760px) {
            main {
              padding: 48px 0;
            }

            h1 {
              font-size: 34px;
            }

            .summary {
              grid-template-columns: 1fr;
            }

            .tableWrap {
              overflow-x: auto;
            }

            table {
              min-width: 720px;
            }
          }
        </style>
      </head>
      <body>
        <main>
          <section class="hero">
            <p class="eyebrow">Search Engine Sitemap</p>
            <h1>Portfolio <span>Sitemap XML</span></h1>
            <div class="line"></div>
          </section>

          <section class="summary" aria-label="Sitemap summary">
            <div class="stat">
              <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong>
              <span>Total URLs</span>
            </div>
            <div class="stat">
              <strong>XML</strong>
              <span>Valid sitemap format</span>
            </div>
            <div class="stat">
              <strong>Styled</strong>
              <span>Readable browser preview</span>
            </div>
          </section>

          <section class="tableWrap">
            <table>
              <thead>
                <tr>
                  <th>Page URL</th>
                  <th>Last Modified</th>
                  <th>Frequency</th>
                  <th>Priority</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td>
                      <a href="{sitemap:loc}">
                        <xsl:value-of select="sitemap:loc"/>
                      </a>
                    </td>
                    <td><xsl:value-of select="sitemap:lastmod"/></td>
                    <td><span class="badge"><xsl:value-of select="sitemap:changefreq"/></span></td>
                    <td><span class="badge"><xsl:value-of select="sitemap:priority"/></span></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </section>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
