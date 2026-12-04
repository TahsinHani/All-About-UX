import { useEffect, useMemo, useState } from "react";
import { A11Y_AUDIT, A11Y_AUDIT_CHECKS } from "../../../data/life/audit";
import { useProgress } from "../../../app/progress/useProgress";
import { AuditProduct, AuditReport, AuditRow } from "../../../components/exercises/Audit";
import { Field } from "../../../components/ui";

const STORAGE_KEY = "aaux.life.audit.v1";
const STATUSES = [
  { id: "pass", label: "Passes" },
  { id: "fail", label: "Fails" },
  { id: "na", label: "N/A" },
];

const createEmptyAudit = () => ({ product: "", rows: {} });

function loadAudit() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved?.rows) return saved;
  } catch {
    // Storage can be unavailable (private browsing, quota); carry on without it.
  }
  return createEmptyAudit();
}

export function A11yAudit() {
  const [audit, setAudit] = useState(loadAudit);
  const { complete } = useProgress();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(audit));
    } catch {
      // Storage can be unavailable (private browsing, quota); carry on without it.
    }
  }, [audit]);

  const rowOf = (sc) => audit.rows[sc] ?? { status: "", note: "" };
  const reviewed = A11Y_AUDIT_CHECKS.filter((check) => rowOf(check.sc).status).length;

  useEffect(() => {
    if (reviewed === A11Y_AUDIT_CHECKS.length) complete("life.audit");
  }, [reviewed, complete]);

  const updateRow = (sc, changes) =>
    setAudit((prev) => ({
      ...prev,
      rows: { ...prev.rows, [sc]: { ...(prev.rows[sc] ?? { status: "", note: "" }), ...changes } },
    }));

  const failures = A11Y_AUDIT_CHECKS.filter((check) => rowOf(check.sc).status === "fail");
  const failsAt = (level) => failures.filter((check) => check.level === level).length;
  const passes = A11Y_AUDIT_CHECKS.filter((check) => rowOf(check.sc).status === "pass").length;

  const reportText = useMemo(() => {
    const row = (sc) => audit.rows[sc] ?? { status: "", note: "" };
    const failed = A11Y_AUDIT_CHECKS.filter((check) => row(check.sc).status === "fail");
    return [
      `Accessibility check (WCAG 2.2) — ${audit.product || "Untitled product"}`,
      `${A11Y_AUDIT_CHECKS.filter((check) => row(check.sc).status).length}/${A11Y_AUDIT_CHECKS.length} checks reviewed · ${failed.length} failing (${failed.filter((check) => check.level === "A").length} at level A, ${failed.filter((check) => check.level === "AA").length} at AA)`,
      "",
      ...failed
        .sort((a, b) => a.level.length - b.level.length)
        .map(
          (check) =>
            `[${check.level}] ${check.sc} ${check.title}: ${row(check.sc).note || "(no note)"}`,
        ),
      "",
      "Note: a first-pass review of 20 high-impact criteria, not a full conformance audit. Test with assistive technology and with disabled people.",
    ].join("\n");
  }, [audit]);

  return (
    <div className="audit">
      <AuditProduct
        label="What are you checking?"
        hint="Use it on a real page or product. Your entries stay in this browser."
        hintId="a11y-audit-hint"
        value={audit.product}
        onChange={(product) => setAudit((prev) => ({ ...prev, product }))}
      >
        <button
          className="btn quiet"
          onClick={() => setAudit(createEmptyAudit())}
          disabled={!reviewed && !audit.product}
        >
          Start over
        </button>
      </AuditProduct>

      {A11Y_AUDIT.map((group) => (
        <section key={group.principle} className="aa-group" aria-label={group.principle}>
          <h4 className="aa-principle">{group.principle}</h4>
          <ol className="audit-list">
            {group.checks.map((check) => {
              const row = rowOf(check.sc);
              return (
                <AuditRow
                  key={check.sc}
                  rowClass={row.status === "fail" ? "issue" : row.status === "pass" ? "pass" : ""}
                  code={check.sc}
                  title={check.title}
                  badge={<span className="tag aa-level">{check.level}</span>}
                  description={<p className="small muted">{check.test}</p>}
                  name={`aa-${check.sc}`}
                  statuses={STATUSES}
                  status={row.status}
                  onStatus={(status) => updateRow(check.sc, { status })}
                >
                  {row.status === "fail" && (
                    <Field label="What did you find?">
                      <textarea
                        rows={2}
                        value={row.note}
                        onChange={(event) => updateRow(check.sc, { note: event.target.value })}
                      />
                    </Field>
                  )}
                </AuditRow>
              );
            })}
          </ol>
        </section>
      ))}

      <AuditReport
        progress={`${reviewed} of ${A11Y_AUDIT_CHECKS.length} reviewed`}
        counts={[
          { level: 4, value: failsAt("A"), label: "Failing at A" },
          { level: 3, value: failsAt("AA"), label: "Failing at AA" },
          { level: 0, value: passes, label: "Passing" },
        ]}
        text={reportText}
      />
    </div>
  );
}
