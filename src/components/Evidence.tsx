import { CheckCircle2, FileText, Info } from 'lucide-react';
import { getQuestionPosition, isEligiblePosition } from '../domain/scoring';
import type { Corpus, Position, Source } from '../domain/types';
import './ResearchPages.css';

export function formatEvidenceDate(value: string | null): string {
  if (!value) return 'Date non précisée';
  if (/^\d{4}$/.test(value)) return value;
  const parts = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value);
  if (!parts) return value;
  const date = new Date(Date.UTC(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3] ?? 1)));
  return new Intl.DateTimeFormat('fr-FR', {
    ...(parts[3] ? { day: 'numeric' as const } : {}),
    month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(date);
}

export function positionLabel(position: Position | undefined): string {
  if (!position) return 'Non documenté';
  if (position.mappingKind === 'interpretive') return 'Rapprochement à confirmer';
  if (position.status === 'conditional') return 'Sous conditions';
  if (position.status === 'unclear') return 'À clarifier';
  if (position.value === 1) return 'En faveur';
  if (position.value === -1) return 'En opposition';
  if (position.value === 0) return 'Position intermédiaire';
  return 'À clarifier';
}

function sourceKind(kind: string): string {
  const labels: Record<string, string> = {
    policy: 'Publication programmatique', manifesto: 'Programme', programme: 'Programme',
    speech: 'Discours', press: 'Communiqué', article: 'Article', budget: 'Proposition budgétaire',
    candidate: 'Publication de candidature', page: 'Page officielle', report: 'Rapport',
    platform: 'Programme', coalition: 'Document de coalition', parliamentary: 'Publication parlementaire',
  };
  return labels[kind] ?? kind;
}

function sourceUrl(source: Source): string | undefined {
  try {
    const url = new URL(source.url);
    if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return source.url;
  } catch { /* Invalid links remain visible as a missing reference. */ }
  return undefined;
}

export function SourceReference({ source }: { source: Source }) {
  const href = sourceUrl(source);
  return <>
    {href ? <a className="evidence-source-link" href={href} target="_blank" rel="noopener noreferrer">{source.title}</a> : <strong>{source.title}</strong>}
    <p className="evidence-source-publisher">{source.publisher}<span aria-hidden="true"> · </span>{sourceKind(source.kind)}</p>
    <dl className="evidence-source-dates">
      <div><dt>Date du document</dt><dd>{formatEvidenceDate(source.documentDate)}</dd></div>
      <div><dt>Consultation</dt><dd>{formatEvidenceDate(source.checkedAt)}</dd></div>
    </dl>
    {source.note && <p className="evidence-source-note">{source.note}</p>}
  </>;
}

export function Evidence({ corpus, actorId, questionId }: { corpus: Corpus; actorId: string; questionId: string }) {
  const actor = corpus.actors.find((item) => item.id === actorId);
  const position = getQuestionPosition(corpus, actorId, questionId);
  const duplicate = corpus.positions.filter((item) => item.actorId === actorId && item.questionId === questionId).length > 1;
  if (!position) return (
    <div className="evidence-block evidence-empty">
      <Info size={20} aria-hidden="true" />
      <div>
        <p className="evidence-status-title">{duplicate ? 'Interprétations à réconcilier' : 'Une position reste à documenter'}</p>
        <p>{duplicate
          ? 'Plusieurs notices concernent cette proposition. Aucune n’est utilisée dans le calcul avant leur clarification.'
          : `Nous n’avons pas encore établi de position suffisamment documentée pour ${actor?.name ?? 'cet acteur'} sur cette proposition. Cela ne signifie ni accord, ni désaccord, ni absence de proposition dans son programme.`}</p>
      </div>
    </div>
  );
  const eligible = isEligiblePosition(corpus, position);
  const sources = [...new Set(position.sourceIds)].map((id) => corpus.sources.find((item) => item.id === id));
  return (
    <div className="evidence-block">
      <div className="evidence-status-row">
        <strong className={`evidence-position ${eligible ? 'evidence-position-current' : 'evidence-position-limited'}`}>{positionLabel(position)}</strong>
        <span className="evidence-review-label">{position.reviewStatus === 'historical' ? 'Notice historique' : 'Lecture par un assistant'}</span>
      </div>
      <p className="evidence-summary">{position.summary}</p>
      {sources[0] && <p className="evidence-source-publisher">{actor?.kind === 'candidate' ? 'Dossier de candidature' : 'Dossier du parti'} · {sources[0].author ?? sources[0].publisher} · {formatEvidenceDate(sources[0].documentDate)}</p>}
      {position.note && <p className="evidence-note">{position.note}</p>}
      {position.rationale && <p className="evidence-mapping"><strong>Pourquoi ce rattachement ?</strong>{position.rationale}</p>}
      <p className={`evidence-calculation ${eligible ? 'evidence-calculation-included' : ''}`}>
        {eligible ? <CheckCircle2 size={17} aria-hidden="true" /> : <Info size={17} aria-hidden="true" />}
        <span>{eligible
          ? 'Utilisée dans le calcul si cette question est commune à tous les acteurs comparés.'
          : position.mappingKind === 'interpretive'
            ? 'Hors calcul : le texte éclaire cette question, sans établir à lui seul la position sur le principe ou l’arbitrage formulé.'
          : position.reviewStatus === 'historical'
            ? 'Hors calcul : cette notice historique doit être réexaminée pour la comparaison actuelle.'
            : position.status === 'conditional'
              ? 'Hors calcul : les conditions du texte ne permettent pas de retenir un accord ou un désaccord simple.'
              : 'Hors calcul : l’interprétation ou ses références ne permettent pas de retenir une position certaine.'}</span>
      </p>
      {position.locator && <p className="evidence-locator"><strong>Passage à consulter</strong><span>{position.locator}</span></p>}
      <div className="evidence-source-heading"><FileText size={18} aria-hidden="true" /><h4>{sources.length > 1 ? 'Documents de référence' : 'Document de référence'}</h4></div>
      <ul className="evidence-sources">
        {sources.map((source, index) => {
          if (!source) return <li className="evidence-source" key={`missing-${index}`}>Référence indisponible dans cette version.</li>;
          return <li className="evidence-source" key={source.id}>
            <SourceReference source={source} />
          </li>;
        })}
      </ul>
      <p className="evidence-review-note">Une lecture par un assistant n’est pas une validation humaine indépendante. Le texte de la source permet de vérifier l’interprétation.</p>
    </div>
  );
}
