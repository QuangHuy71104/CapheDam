import { startTransition, useState } from "react";
import { isExternalHref, createGoogleMapsLinks, getBranchMapQuery } from "../utils/maps.js";

export function ContactPage({ contact }) {
  const [selectedBranchName, setSelectedBranchName] = useState(contact.branches[0]?.name ?? "");

  const selectedBranch =
    contact.branches.find((branch) => branch.name === selectedBranchName) ?? contact.branches[0];

  const branchQuery = getBranchMapQuery(selectedBranch);
  const selectedBranchMaps = createGoogleMapsLinks(branchQuery, 16);
  const mapTitle = selectedBranch ? `${contact.mapTitle} - ${selectedBranch.name}` : contact.mapTitle;
  const selectedBranchMapHref = selectedBranch?.href ?? selectedBranchMaps.href ?? contact.mapHref;
  const selectedBranchMapEmbedSrc =
    selectedBranch?.mapEmbedSrc ?? selectedBranchMaps.embedSrc ?? contact.mapEmbedSrc;

  const handleBranchSelect = (branchName) => {
    startTransition(() => {
      setSelectedBranchName(branchName);
    });
  };

  return (
    <section className="section container fade-in" aria-labelledby="contact-title">
      <div className="section-stage section-stage-large contact-stage">

        <div className="contact-panel">
          <div className="contact-main">
            <div className="contact-copy reveal-flow">
              <p className="section-kicker">{contact.sectionKicker}</p>
              <h2 id="contact-title">{contact.title}</h2>
              <p>{contact.description}</p>

              <div className="hero-actions">
                <a
                  href={selectedBranchMapHref}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {contact.primaryAction}
                </a>
              </div>
            </div>

            {selectedBranch ? (
              <article
                className="branch-spotlight branch-card branch-card-active reveal-panel"
                id="branch-list"
                key={selectedBranch.name}
                style={{ "--card-index": 1 }}
              >
                <div className="branch-spotlight-map branch-spotlight-map-only">
                  <div className="branch-map-frame">
                    <iframe
                      title={mapTitle}
                      src={selectedBranchMapEmbedSrc}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </article>
            ) : null}
          </div>

          <div className="contact-sidebar">
            <div className="map-card reveal-panel" style={{ "--card-index": 1 }}>
              <div className="map-card-top">
                <div>
                  <p className="section-kicker">{contact.mapKicker}</p>
                  <h3>{contact.mapTitle}</h3>
                  <p>{contact.mapDescription}</p>
                </div>
              </div>

              <div className="branch-selector reveal-panel" style={{ "--card-index": 2 }}>
                <label htmlFor="branch-select">{contact.branchSelectorLabel}</label>
                <select
                  id="branch-select"
                  name="branch"
                  autoComplete="off"
                  value={selectedBranch?.name ?? ""}
                  onChange={(event) => handleBranchSelect(event.target.value)}
                >
                  {contact.branches.map((branch) => (
                    <option key={branch.name} value={branch.name}>
                      {`${branch.name} - ${branch.locality}`}
                    </option>
                  ))}
                </select>
                <p>{contact.branchSelectorDescription}</p>
              </div>
            </div>

            <div className="contact-card contact-overview-card contact-overview-card-stack">
              {contact.details.map((item, index) => {
                const external = isExternalHref(item.href);

                return (
                  <div
                    className="contact-row reveal-card"
                    key={item.label}
                    style={{ "--card-index": index + 1 }}
                  >
                    <span>{item.label}</span>
                    {item.href ? (
                      <a
                        className="contact-link"
                        href={item.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noreferrer" : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <strong>{item.value}</strong>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="support-block">
          <div className="support-copy reveal-flow">
            <p className="section-kicker">{contact.sectionKicker}</p>
            <h3>{contact.supportTitle}</h3>
            <p>{contact.supportDescription}</p>
          </div>

          <div className="support-grid">
            {contact.supportItems.map((item, index) => (
              <article
                className="support-card"
                key={item.title}
                style={{ "--card-index": index + 1 }}
              >
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
