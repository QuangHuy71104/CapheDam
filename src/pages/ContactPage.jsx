import { startTransition, useEffect, useId, useMemo, useState } from "react";
import { BranchContactActions } from "../components/common/BranchContactActions.jsx";
import { CustomSelect } from "../components/common/CustomSelect.jsx";
import { ScrollHint } from "../components/common/ScrollHint.jsx";
import { createLocationDistanceSnapshot, rankBranchesByTravelDistance } from "../utils/location.js";
import { createGoogleMapsLinks, getBranchMapQuery } from "../utils/maps.js";
import "../styles/pages/contact.css";

function formatDistance(distanceKm, distanceType, language, contact) {
  if (!Number.isFinite(distanceKm) || !distanceType) {
    return "";
  }

  const locale = language === "vi" ? "vi-VN" : "en-US";
  const formattedDistance = new Intl.NumberFormat(locale, {
    minimumFractionDigits: distanceKm < 1 ? 1 : 0,
    maximumFractionDigits: distanceKm < 1 ? 1 : 1,
  }).format(distanceKm);

  if (distanceType === "route") {
    return language === "vi"
      ? `${contact.roadDistancePrefix} ${formattedDistance} km`
      : `${contact.roadDistancePrefix} ${formattedDistance} km by road`;
  }

  return language === "vi"
    ? `${contact.straightDistancePrefix} ${formattedDistance} km`
    : `${contact.straightDistancePrefix} ${formattedDistance} km`;
}

function getLocationAssistCopy(contact, locationStatus, distanceMode) {
  if (locationStatus === "ready" && distanceMode === "route") {
    return {
      title: contact.locationAssistReadyTitle,
      description: contact.locationAssistReadyDescription,
    };
  }

  if (locationStatus === "ready" && distanceMode === "loading") {
    return {
      title: contact.locationAssistRoutingTitle,
      description: contact.locationAssistRoutingDescription,
    };
  }

  if (locationStatus === "ready" && distanceMode === "straight") {
    return {
      title: contact.locationAssistFallbackTitle,
      description: contact.locationAssistFallbackDescription,
    };
  }

  switch (locationStatus) {
    case "loading":
      return {
        title: contact.locationAssistTitle,
        description: contact.locationAssistLoading,
      };
    case "denied":
      return {
        title: contact.locationAssistTitle,
        description: contact.locationAssistDenied,
      };
    case "error":
      return {
        title: contact.locationAssistTitle,
        description: contact.locationAssistError,
      };
    case "unsupported":
      return {
        title: contact.locationAssistTitle,
        description: contact.locationAssistUnsupported,
      };
    default:
      return {
        title: contact.locationAssistTitle,
        description: contact.locationAssistDescription,
      };
  }
}

export function ContactPage({
  contact,
  language,
  locationStatus,
  onRequestLocation,
  storeStatus,
  userLocation,
}) {
  const idleSnapshot = useMemo(
    () => createLocationDistanceSnapshot(contact.branches, null),
    [contact.branches]
  );
  const emptyDistanceBranches = useMemo(
    () =>
      contact.branches.map((branch) => ({
        ...branch,
        distanceKm: null,
        distanceType: null,
      })),
    [contact.branches]
  );
  const originKey = userLocation
    ? `${userLocation.latitude.toFixed(6)}:${userLocation.longitude.toFixed(6)}`
    : "idle";
  const [travelSnapshot, setTravelSnapshot] = useState(null);
  const branchSelectLabelId = useId();

  useEffect(() => {
    let isActive = true;

    if (!userLocation) {
      return () => {
        isActive = false;
      };
    }

    rankBranchesByTravelDistance(contact.branches, userLocation).then((snapshot) => {
      if (!isActive) {
        return;
      }

      startTransition(() => {
        setTravelSnapshot({
          ...snapshot,
          originKey,
        });
      });
    });

    return () => {
      isActive = false;
    };
  }, [contact.branches, originKey, userLocation]);

  const resolvedSnapshot =
    travelSnapshot && travelSnapshot.originKey === originKey ? travelSnapshot : null;
  const effectiveSnapshot = userLocation
    ? resolvedSnapshot ?? { branches: emptyDistanceBranches, distanceMode: "loading" }
    : idleSnapshot;
  const branches = effectiveSnapshot.branches;
  const nearestBranch = branches[0] ?? null;
  const distanceMode = effectiveSnapshot.distanceMode;
  const [selectedBranchName, setSelectedBranchName] = useState(
    nearestBranch?.name ?? contact.branches[0]?.name ?? ""
  );

  useEffect(() => {
    if (locationStatus !== "ready" || !nearestBranch?.name || distanceMode === "loading") {
      return;
    }

    startTransition(() => {
      setSelectedBranchName((currentBranchName) =>
        currentBranchName === nearestBranch.name ? currentBranchName : nearestBranch.name
      );
    });
  }, [distanceMode, locationStatus, nearestBranch?.name]);

  const selectedBranch =
    branches.find((branch) => branch.name === selectedBranchName) ?? branches[0] ?? null;
  const branchQuery = getBranchMapQuery(selectedBranch);
  const selectedBranchMaps = createGoogleMapsLinks(branchQuery, 16);
  const mapTitle = selectedBranch ? `${contact.mapTitle} - ${selectedBranch.name}` : contact.mapTitle;
  const selectedBranchMapHref = selectedBranch?.href ?? selectedBranchMaps.href ?? contact.mapHref;
  const selectedBranchMapEmbedSrc =
    selectedBranch?.mapEmbedSrc ?? selectedBranchMaps.embedSrc ?? contact.mapEmbedSrc;
  const selectedBranchMeta = selectedBranch
    ? [selectedBranch.area, selectedBranch.locality].filter(Boolean).join(" | ")
    : "";
  const selectedBranchPhone = selectedBranch?.contactPhone ?? contact.branchContactDefaultPhone ?? "";
  const selectedBranchZalo = selectedBranch?.contactZalo ?? selectedBranchPhone;
  const selectedBranchDistanceLabel = formatDistance(
    selectedBranch?.distanceKm,
    selectedBranch?.distanceType,
    language,
    contact
  );
  const nearestBranchDistanceLabel = formatDistance(
    nearestBranch?.distanceKm,
    nearestBranch?.distanceType,
    language,
    contact
  );
  const isLocationReady =
    locationStatus === "ready" && Boolean(userLocation) && Boolean(nearestBranch) && distanceMode !== "loading";
  const isSelectedBranchNearest = isLocationReady && nearestBranch?.name === selectedBranch?.name;
  const locationAssistCopy = getLocationAssistCopy(contact, locationStatus, distanceMode);
  const canRequestLocation =
    typeof onRequestLocation === "function" && locationStatus !== "unsupported";
  const showLocationAssistAction = canRequestLocation && locationStatus !== "ready";
  const showLocationAssistNote =
    locationStatus === "ready" && distanceMode === "route" && Boolean(contact.locationAssistReadyNote);
  const locationAssistActionLabel =
    locationStatus === "denied" || locationStatus === "error"
      ? contact.locationAssistRetryAction
      : contact.locationAssistAction;
  const isStoreOpen = storeStatus?.isOpen ?? true;
  const supportHours = storeStatus?.hours ?? "6:00 - 17:00";
  const branchOptions = branches.map((branch) => {
    const branchDistanceLabel = formatDistance(
      branch.distanceKm,
      branch.distanceType,
      language,
      contact
    );

    return {
      value: branch.name,
      label: branch.name,
      description: branchDistanceLabel || branch.locality,
      triggerLabel: branchDistanceLabel
        ? `${branch.name} - ${branchDistanceLabel}`
        : `${branch.name} - ${branch.locality}`,
    };
  });
  const closedContactNotice = {
    title: contact.closedContactTitle,
    description: contact.closedContactDescription,
    hoursPrefix: contact.closedContactHoursPrefix,
    hoursValue: supportHours,
    closeLabel: contact.closedContactCloseLabel,
  };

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
              <div className="section-heading-top" aria-hidden="true">
                <p className="section-kicker">{contact.sectionKicker}</p>
                <span className="section-divider" />
              </div>
              <h2 id="contact-title">{contact.title}</h2>
              <p>{contact.description}</p>

              <div
                className={`location-assist reveal-panel${isLocationReady ? " is-active" : ""}`}
                style={{ "--card-index": 1 }}
              >
                <div className="location-assist-header">
                  <div className="location-assist-copy">
                    <p className="section-kicker">{contact.locationAssistKicker}</p>
                    <h3>{locationAssistCopy.title}</h3>
                    <p>{locationAssistCopy.description}</p>
                  </div>

                  {isLocationReady ? (
                    <span className="branch-badge">{contact.nearestBranchBadge}</span>
                  ) : null}
                </div>

                {showLocationAssistNote ? (
                  <p className="location-assist-note" role="note">
                    <svg
                      className="location-assist-note-icon"
                      viewBox="0 0 24 24"
                      focusable="false"
                      aria-hidden="true"
                    >
                      <path d="M12 2.5L1.8 21h20.4L12 2.5z" />
                      <path d="M12 8.3c0.5 0 0.9 0.4 0.9 0.9v5.4c0 0.5-0.4 0.9-0.9 0.9s-0.9-0.4-0.9-0.9V9.2c0-0.5 0.4-0.9 0.9-0.9z" />
                      <circle cx="12" cy="18" r="1" />
                    </svg>
                    <span>
                      <strong>{contact.locationAssistReadyNoteLabel ?? "Note"}:</strong>{" "}
                      {contact.locationAssistReadyNote}
                    </span>
                  </p>
                ) : null}

                {isLocationReady && nearestBranch ? (
                  <div className="location-assist-branch">
                    <strong>{nearestBranch.name}</strong>
                    <p>{nearestBranch.address}</p>
                    {nearestBranchDistanceLabel ? (
                      <p className="location-assist-distance">{nearestBranchDistanceLabel}</p>
                    ) : null}
                  </div>
                ) : null}

                {showLocationAssistAction ? (
                  <button
                    type="button"
                    className="btn btn-secondary location-assist-action"
                    onClick={onRequestLocation}
                    disabled={locationStatus === "loading"}
                  >
                    {locationStatus === "loading"
                      ? contact.locationAssistLoading
                      : locationAssistActionLabel}
                  </button>
                ) : null}
              </div>

              <div className="branch-selector branch-selector-inline reveal-panel" style={{ "--card-index": 2 }}>
                <span className="branch-selector-label" id={branchSelectLabelId}>
                  {contact.branchSelectorLabel}
                </span>
                <CustomSelect
                  id="branch-select"
                  value={selectedBranch?.name ?? ""}
                  ariaLabelledBy={branchSelectLabelId}
                  onChange={handleBranchSelect}
                  options={branchOptions}
                />
                {contact.branchSelectorDescription ? <p>{contact.branchSelectorDescription}</p> : null}
              </div>
            </div>

            {selectedBranch ? (
              <article
                className="branch-spotlight branch-card branch-card-active reveal-panel"
                id="branch-list"
                key={selectedBranch.name}
                style={{ "--card-index": 1 }}
              >
                <div className="branch-spotlight-layout" aria-live="polite">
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

                  <div className="branch-spotlight-copy">
                    <div className={`branch-spotlight-top${isSelectedBranchNearest ? " has-badge" : ""}`}>
                      <div className="branch-spotlight-title-group">
                        <p className="section-kicker">{contact.branchPreviewLabel}</p>
                        <h3>{selectedBranch.name}</h3>
                      </div>

                      {isSelectedBranchNearest ? (
                        <span className="branch-badge">{contact.nearestBranchBadge}</span>
                      ) : null}
                    </div>

                    {selectedBranchMeta ? <p className="branch-spotlight-meta">{selectedBranchMeta}</p> : null}
                    <p className="branch-spotlight-address">{selectedBranch.address}</p>
                    {selectedBranchDistanceLabel ? (
                      <p className="branch-spotlight-distance">{selectedBranchDistanceLabel}</p>
                    ) : null}
                    <p className="branch-spotlight-status">{contact.branchStatus}</p>

                    <BranchContactActions
                      phone={selectedBranchPhone}
                      phoneLabel={contact.branchContactPhoneLabel}
                      separatorLabel={contact.branchContactOrLabel}
                      zalo={selectedBranchZalo}
                      zaloLabel={contact.branchContactZaloLabel}
                      isStoreOpen={isStoreOpen}
                      closedNotice={closedContactNotice}
                    />

                    <a
                      className="btn btn-primary branch-map-button"
                      href={selectedBranchMapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {contact.branchMapAction}
                    </a>
                  </div>
                </div>
              </article>
            ) : null}
          </div>
        </div>

        <div className="support-block">
          <div className="support-copy reveal-flow">
            <p className="section-kicker">{contact.sectionKicker}</p>
            <h3>{contact.supportTitle}</h3>
            <p>{contact.supportDescription}</p>
          </div>

          <ScrollHint />
          <div className="support-grid" aria-label={contact.supportTitle} tabIndex="0">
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
