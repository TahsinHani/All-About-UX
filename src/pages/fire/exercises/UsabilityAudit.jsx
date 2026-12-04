import { useEffect, useMemo, useState } from "react";
import { AUDIT_QUESTIONS, SAMPLE_AUDIT } from "../../../data/fire/audit";
import { HEURISTICS, SEVERITY_SCALE } from "../../../data/heuristics";
import { useProgress } from "../../../app/progress/useProgress";
import { AuditProduct, AuditReport, AuditRow } from "../../../components/exercises/Audit";
import { Field } from "../../../components/ui";

const AUDIT_STORAGE_KEY = "aaux.fire.audit.v1";
const STATUSES = [
  { id: "pass", label: "Passes" },
  { id: "issue", label: "Has an issue" },
];

const createEmptyAudit = () => ({
  product: "",
  rows: HEURISTICS.map(() => ({
    status: "",
    sev: 2,
    note: "",
  })),
});

function loadAudit() {
  try {
    const saved = JSON.parse(localStorage.getItem(AUDIT_STORAGE_KEY) || "null");
    if (saved?.rows?.length === 10) return saved;
  } catch {
    // Storage can be unavailable (private browsing, quota); carry on without it.
  }
  return createEmptyAudit();
}

export function UsabilityAudit() {
  const [audit, setAudit] = useState(loadAudit);
  const { complete } = useProgress();
  useEffect(() => {
    try {
      localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(audit));
    } catch {
      // Storage can be unavailable (private browsing, quota); carry on without it.
    }
  }, [audit]);
  const reviewedCount = audit.rows.filter((row) => row.status).length;
  useEffect(() => {
    if (reviewedCount === 10 && audit.product !== SAMPLE_AUDIT.product) {
      complete("fire.audit");
    }
  }, [reviewedCount, audit.product, complete]);
  const updateRow = (index, changes) =>
    setAudit((prev) => ({
      ...prev,
      rows: prev.rows.map((row, i) =>
        i === index
          ? {
              ...row,
              ...changes,
            }
          : row,
      ),
    }));
  const issues = audit.rows
    .map((row, index) => ({
      ...row,
      k: index,
    }))
    .filter((row) => row.status === "issue")
    .sort((a, b) => b.sev - a.sev);
  const severityCounts = [4, 3, 2, 1].map(
    (item) => issues.filter((issue) => issue.sev === item).length,
  );
  const reportText = useMemo(
    () =>
      [
        `Heuristic evaluation — ${audit.product || "Untitled product"}`,
        `${reviewedCount}/10 heuristics reviewed · ${issues.length} issues (${severityCounts.map((count, index) => `${count} × sev ${4 - index}`).join(", ")})`,
        "",
        ...issues.map(
          (issue) =>
            `[Sev ${issue.sev} · ${SEVERITY_SCALE[issue.sev].name}] H${issue.k + 1} ${HEURISTICS[issue.k].name}: ${issue.note || "(no note)"}`,
        ),
        "",
        "Passed: " +
          (audit.rows
            .map((row, index) => (row.status === "pass" ? `H${index + 1}` : ""))
            .filter(Boolean)
            .join(", ") || "none"),
        "Note: a single evaluator’s findings are a starting point — combine 3–5 independent evaluations and validate with user research.",
      ].join("\n"),
    [audit, reviewedCount, issues, severityCounts],
  );
  return (
    <div className="audit">
      <AuditProduct
        label="What are you auditing?"
        hint="Use it on your own product, or load the sample to see a completed audit. Your entries stay in this browser."
        hintId="audit-hint"
        value={audit.product}
        onChange={(product) => setAudit((prev) => ({ ...prev, product }))}
      >
        <button className="btn ghost" onClick={() => setAudit(SAMPLE_AUDIT)}>
          Load sample audit
        </button>
        <button
          className="btn quiet"
          onClick={() => setAudit(createEmptyAudit())}
          disabled={!reviewedCount && !audit.product}
        >
          Start over
        </button>
      </AuditProduct>
      <ol className="audit-list">
        {HEURISTICS.map((heuristic, index) => {
          const row = audit.rows[index];
          return (
            <AuditRow
              key={heuristic.n}
              rowClass={row.status}
              code={heuristic.n}
              title={heuristic.name}
              description={
                <ul className="audit-checks small muted">
                  {AUDIT_QUESTIONS[index].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              }
              name={`au-${index}`}
              statuses={STATUSES}
              status={row.status}
              onStatus={(status) => updateRow(index, { status })}
            >
              {row.status === "issue" && (
                <div className="audit-issue">
                  <Field label="Severity">
                    <select
                      value={row.sev}
                      onChange={(event) => updateRow(index, { sev: +event.target.value })}
                    >
                      {SEVERITY_SCALE.slice(1).map((level) => (
                        <option key={level.v} value={level.v}>
                          {`${level.v} — ${level.name}`}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="What did you find?" className="grow">
                    <textarea
                      rows={2}
                      value={row.note}
                      onChange={(event) => updateRow(index, { note: event.target.value })}
                    />
                  </Field>
                </div>
              )}
            </AuditRow>
          );
        })}
      </ol>
      <AuditReport
        progress={`${reviewedCount} of 10 reviewed`}
        counts={severityCounts.map((count, index) => ({
          level: 4 - index,
          value: count,
          label: SEVERITY_SCALE[4 - index].name,
        }))}
        text={reportText}
      >
        {audit.product === SAMPLE_AUDIT.product && (
          <p className="small muted">
            This is the sample. Audit your own product to earn the fragment.
          </p>
        )}
      </AuditReport>
    </div>
  );
}
