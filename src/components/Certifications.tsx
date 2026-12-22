import { BadgeCheck, ExternalLink, FileText } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  const { ref, isVisible } = useReveal();
  const featuredCert = CERTIFICATIONS.find((c) => c.id === 'nptel-daa');
  const gridCerts = CERTIFICATIONS.filter((c) => c.id !== 'nptel-daa');

  return (
    <section id="certifications" className="border-b border-slate-200/70 bg-white py-20 sm:py-24">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-container px-5 sm:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="06"
          label="Credentials"
          title="Certifications & Learning"
          description="Verified coursework, workshops, contests, and certifications supporting my software engineering foundation."
        />

        {featuredCert && (
          <div className="group mb-4 flex flex-col gap-4 rounded-2xl border border-accent-border/80 bg-gradient-to-r from-accent-soft/60 via-white to-white p-5 shadow-card transition-all duration-200 hover:border-accent-border hover:shadow-card-hover sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-border bg-white text-accent shadow-sm">
                <BadgeCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-accent">
                    {featuredCert.domain}
                  </span>
                  {featuredCert.date && (
                    <>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="font-mono text-[10.5px] text-slate-500">
                        {featuredCert.date}
                      </span>
                    </>
                  )}
                </div>
                <h3 className="mt-1 text-[17px] font-semibold tracking-tight text-ink">
                  {featuredCert.title}
                </h3>
                <p className="mt-1 text-[13.5px] text-slate-600">
                  <span className="text-slate-400">Issued by </span>
                  <span className="font-medium text-slate-800">{featuredCert.issuer}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {featuredCert.certificateUrl && (
                <a
                  href={featuredCert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-accent-border bg-white px-3.5 py-2 text-xs font-medium text-accent transition-colors hover:bg-accent-soft"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>View certificate</span>
                </a>
              )}
              {featuredCert.verifyUrl && (
                <a
                  href={featuredCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <span>Verify</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gridCerts.map((cert) => (
            <div
              key={cert.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card transition-all duration-200 hover:border-accent-border hover:shadow-card-hover sm:p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-surface-soft text-slate-600 transition-colors group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent">
                    <BadgeCheck className="h-[18px] w-[18px]" />
                  </div>
                  <span className="text-right font-mono text-[10.5px] uppercase tracking-[0.12em] text-slate-400">
                    {cert.domain}
                  </span>
                </div>

                <h3 className="text-[15.5px] font-semibold leading-snug tracking-tight text-ink">
                  {cert.title}
                </h3>

                <p className="mt-1.5 text-[13.5px] text-slate-600">
                  {cert.issuer ? (
                    <>
                      <span className="text-slate-400">Issued by </span>
                      <span className="font-medium text-slate-800">{cert.issuer}</span>
                    </>
                  ) : (
                    <span className="text-slate-400">Core Web Certification</span>
                  )}
                </p>

                {cert.date && (
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    {cert.date}
                  </p>
                )}
              </div>

              {(cert.certificateUrl || cert.verifyUrl) && (
                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3.5">
                  {cert.certificateUrl && (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-dark"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>View certificate</span>
                    </a>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-ink"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
