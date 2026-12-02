import { articles } from '../data/articles';
import { renderMarkdown, extractHeadings } from '../lib/md';
import { href } from '../lib/router';
import { figureHtml } from '../data/figures-data';
import { ARTICLE_POINTS } from '../data/hooks';

export default function ArticlePage({ id }: { id: string }) {
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return (
      <>
        <h1 className="content-h1">記事が見つかりません</h1>
        <p className="content-p">
          <a href={href('/articles/')}>記事一覧に戻る</a>
        </p>
      </>
    );
  }

  const prev = articles.find((a) => a.order === article.order - 1);
  const next = articles.find((a) => a.order === article.order + 1);
  const fig = figureHtml(article.id);
  const inlineFig = article.body.includes('{{fig}}');
  const headings = extractHeadings(article.body);

  return (
    <>
      <div className="article-header">
        <h1 className="article-h1">{article.title}</h1>
        <p className="article-dek">{article.dek}</p>
      </div>

      {ARTICLE_POINTS[article.id] && (
        <aside className="points" aria-label="ざっくり3行">
          <p className="points__label">ざっくり3行</p>
          <ol>{ARTICLE_POINTS[article.id].map((p) => <li key={p}>{p}</li>)}</ol>
        </aside>
      )}

      {headings.length >= 2 && (
        <nav className="article-toc" aria-label="目次">
          <p className="article-toc__label">目次</p>
          <ol>
            {headings.map((h, i) => (
              <li key={h}>
                <a href={`#sec-${i}`}>{h}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="article-body">{renderMarkdown(article.body, inlineFig ? fig : null)}</div>

      {fig && !inlineFig && <div dangerouslySetInnerHTML={{ __html: fig }} />}

      <div className="article-sources">
        <div className="article-sources__label">出典</div>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {article.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="article-nav">
        {prev ? <a href={href(`/articles/${prev.id}/`)}>← {prev.title}</a> : <span />}
        {next ? <a href={href(`/articles/${next.id}/`)}>{next.title} →</a> : <span />}
      </div>
    </>
  );
}
