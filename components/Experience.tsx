/**
 * Experience.tsx
 * --------------
 * Work and open-source experience, rendered as minimal cards —
 * same visual language as Achievements, with a bullet list per role.
 *
 * All data is defined locally since it's small and specific.
 * Uses Framer Motion to fade in when scrolled into view.
 */

"use client";

import { motion } from "framer-motion";

/** Shape of a single role */
interface Role {
  title: string;
  org: string;
  period: string;
  link?: { label: string; href: string };
  points: string[];
}

/** All roles — order matches the resume */
const roles: Role[] = [
  {
    title: "Software Development Intern",
    org: "Avishkaram Technologies (AI and Automation) · Remote",
    period: "July 2026 – Present",
    points: [
      "Built a FastAPI and React review app on Postgres, storing clause embeddings with pgvector, and deployed it on an Azure Linux VM with a Dockerized database for internal testing",
      "Built a Python pipeline that converts 7 document formats into one JSON schema, with backup parsers (pdfplumber, PyMuPDF, OCR) so that one failure never blocks a run",
      "Integrated LLMs for name masking and clause insights, and moved the system from Gemini to Azure OpenAI with automatic retries",
      "Fine-tuned legal-BERT to classify 41 clause types, reaching 0.805 macro F1 against a 0.72 target, and made classification 3x faster (41.4s to 12.5s)",
      "Fixed name-leak and duplicate-record bugs, each backed by tests in a 40-test suite",
    ],
  },
  {
    title: "Open Source Contributor",
    org: "stdlib (JavaScript/C numerical computing library) · Remote",
    period: "Sep. 2026 – Present",
    link: {
      label: "View merged PRs",
      href: "https://github.com/stdlib-js/stdlib/pulls?q=is%3Apr+is%3Amerged+author%3Ahimayurjogade",
    },
    points: [
      "Authored 41 merged pull requests in blas/ext/base/ndarray: 22 native C implementations (Node-API addons) and 19 new JavaScript packages covering real and complex BLAS-style routines, all merged by the project lead",
      "Wrote C benchmarks and JS/native test suites; verified native results bit-exact against the JS reference across edge cases (NaN, ±0, overflow, negative strides, offset views)",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <motion.div
        className="mx-auto max-w-4xl px-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* ---- Section heading ---- */}
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
          Experience<span className="text-accent">.</span>
        </h2>

        {/* ---- Role cards ---- */}
        <div className="mt-8 space-y-6">
          {roles.map((role) => (
            <article
              key={role.title}
              className="border border-border rounded-lg p-5"
            >
              {/* Role title and dates */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-lg md:text-xl font-medium text-foreground">
                  {role.title}
                </h3>
                <p className="text-sm text-muted sm:flex-shrink-0">
                  {role.period}
                </p>
              </div>

              {/* Organisation, with optional external link */}
              <p className="mt-1 text-sm text-muted">
                {role.org}
                {role.link && (
                  <>
                    {" · "}
                    <a
                      href={role.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      {role.link.label}
                    </a>
                  </>
                )}
              </p>

              {/* Bullet points */}
              <ul className="mt-3 space-y-2">
                {role.points.map((point) => (
                  <li
                    key={point}
                    className="text-base text-foreground/70 leading-relaxed pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-muted"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
