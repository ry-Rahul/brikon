<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>XML Sitemap | Brikon Home Paintingainting</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1a2836; background: #fbf8f2; margin: 0; padding: 32px 20px; }
          .wrap { max-width: 1080px; margin: 0 auto; }
          .head { background: #142f52; color: #fff; padding: 24px 28px; border-radius: 14px; margin-bottom: 24px; }
          .head h1 { margin: 0 0 6px; font-size: 22px; }
          .head p { margin: 0; color: #d6e8f7; font-size: 14px; }
          .head a { color: #fff; text-decoration: underline; }
          .meta { font-size: 13px; color: #5e6b78; margin-bottom: 14px; }
          table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 4px rgba(20,47,82,0.08); }
          th { text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; background: #eaf3fb; color: #142f52; padding: 12px 16px; }
          td { padding: 11px 16px; border-top: 1px solid #e8e1d4; font-size: 14px; vertical-align: top; }
          tr:hover td { background: #f7f1e6; }
          a { color: #1f4f86; text-decoration: none; word-break: break-all; }
          a:hover { text-decoration: underline; }
          .num { text-align: right; white-space: nowrap; color: #5e6b78; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="head">
            <h1>Brikon Home Paintingainting — XML Sitemap</h1>
            <p>Structured sitemap index &amp; section sitemaps for <a href="https://brikon.in">brikon.in</a>. <a href="/sitemap.xml">View Sitemap Index</a></p>
          </div>
          <xsl:choose>
            <xsl:when test="sitemap:sitemapindex">
              <p class="meta">This sitemap index contains <strong><xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)" /></strong> section sitemaps.</p>
              <table>
                <thead>
                  <tr>
                    <th>Section Sitemap</th>
                    <th class="num">Last Modified</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                    <tr>
                      <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc" /></a></td>
                      <td class="num"><xsl:value-of select="sitemap:lastmod" /></td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </xsl:when>
            <xsl:otherwise>
              <p class="meta">This section sitemap contains <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)" /></strong> canonical URLs.</p>
              <table>
                <thead>
                  <tr>
                    <th>URL</th>
                    <th class="num">Images</th>
                    <th class="num">Priority</th>
                    <th class="num">Change Freq</th>
                    <th class="num">Last Modified</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:urlset/sitemap:url">
                    <tr>
                      <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc" /></a></td>
                      <td class="num"><xsl:value-of select="count(image:image)" /></td>
                      <td class="num"><xsl:value-of select="sitemap:priority" /></td>
                      <td class="num"><xsl:value-of select="sitemap:changefreq" /></td>
                      <td class="num"><xsl:value-of select="sitemap:lastmod" /></td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </xsl:otherwise>
          </xsl:choose>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
