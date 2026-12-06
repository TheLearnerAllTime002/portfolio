import { certificates } from "../constants";

const Certificates = () => {
  if (certificates.length === 0) return null;

  return (
    <section className="c-space section-spacing" id="certificates">
      <h2 className="text-heading">Certificates</h2>
      <p className="mt-3 max-w-2xl text-neutral-400">
        Selected courses and credentials that support my ongoing learning.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {certificates.map((certificate) => (
          <article
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-storm/70 to-indigo/60 p-6"
            key={certificate.title}
          >
            <h3 className="text-xl font-semibold text-white">{certificate.title}</h3>
            <p className="mt-2 text-neutral-300">
              {[certificate.issuer, certificate.date].filter(Boolean).join(" · ")}
            </p>
            {certificate.file && (
              <a
                className="mt-5 block overflow-hidden rounded-xl border border-white/10 bg-white/5"
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${certificate.title} certificate image`}
              >
                <img
                  className="h-48 w-full object-contain"
                  src={certificate.file}
                  alt={`${certificate.title} certificate`}
                  loading="lazy"
                />
              </a>
            )}
            {certificate.credentialId && (
              <p className="mt-2 text-sm text-neutral-400">
                Credential ID: <span className="break-all">{certificate.credentialId}</span>
              </p>
            )}
            {certificate.skills?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {certificate.skills.map((skill) => (
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-neutral-300" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              {certificate.file && (
                <a
                  className="rounded-full border border-white/20 px-4 py-2 text-sm text-white transition hover:border-aqua/60"
                  href={certificate.file}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View certificate
                </a>
              )}
              {certificate.credentialUrl && (
                <a
                  className="rounded-full border border-aqua/40 bg-aqua/10 px-4 py-2 text-sm text-white transition hover:bg-aqua/20"
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify credential
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
