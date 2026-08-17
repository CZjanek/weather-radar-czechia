const MANIFEST_URL =
  "https://www.hatatitla.cz/radario/data/radar_files.json";

const RADARIO_BASE =
  "https://www.hatatitla.cz/radario/";

const BORDER_OVERLAY =
  "https://www.hatatitla.cz/weatherstation/img/radar_hranice_crop_white.png";

// Check for a new radar image every five minutes.
export const refreshFrequency = 5 * 60 * 1000;

export const command =
  `curl -fsS -H "Cache-Control: no-cache" "${MANIFEST_URL}"`;

function absoluteUrl(path) {
  if (/^https?:\/\//.test(path)) {
    return path;
  }

  if (path.startsWith("/")) {
    return `https://www.hatatitla.cz${path}`;
  }

  return RADARIO_BASE + path;
}

function cacheBusted(url, version) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}v=${encodeURIComponent(version)}`;
}

// Manifest timestamps are UTC in YYYYMMDDHHmm format.
function formatRadarTime(timestamp) {
  const match = String(timestamp || "").match(
    /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})$/
  );

  if (!match) {
    return "";
  }

  const [, year, month, day, hour, minute] = match;
  const date = new Date(
    Date.UTC(
      Number(year),
      Number(month) - 1,
      Number(day),
      Number(hour),
      Number(minute)
    )
  );

  return new Intl.DateTimeFormat("cs-CZ", {
    timeZone: "Europe/Prague",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(date);
}

export const render = ({ output, error }) => {
  if (error) {
    return <div className="error">Radar could not be loaded</div>;
  }

  try {
    const manifest = JSON.parse(output);
    const items = manifest.items || [];

    if (items.length === 0) {
      throw new Error("The manifest contains no radar images");
    }

    const latest = items[items.length - 1];

    if (!latest.cropped) {
      throw new Error("The cropped image variant is missing");
    }

    const radarUrl = absoluteUrl(latest.cropped);
    const freshRadarUrl = cacheBusted(
      radarUrl,
      latest.timestamp || latest.cropped
    );
    const radarTime = formatRadarTime(latest.timestamp);

    return (
      <div className="radar-card">
        <img
          className="radar-image"
          src={freshRadarUrl}
          alt="Latest precipitation radar image"
        />

        <img
          className="border-overlay"
          src={BORDER_OVERLAY}
          alt=""
        />

        <div className="data-source">Zdroj dat: ČHMÚ</div>

        {radarTime && (
          <div className="radar-time">{radarTime}</div>
        )}
      </div>
    );
  } catch (parseError) {
    return <div className="error">Radar manifest error</div>;
  }
};

export const className = `
  left: 15px;
  top: 15px;
  width: 345px;
  pointer-events: none;

  .radar-card {
    position: relative;
    overflow: hidden;
    border-radius: 26px;
    background: rgba(80, 130, 173, 0.42);
    border: 1px solid rgba(255, 255, 255, 0.24);
    box-shadow:
      0 10px 30px rgba(0, 0, 0, 0.22),
      inset 0 1px 0 rgba(255, 255, 255, 0.20);
    -webkit-backdrop-filter: blur(20px) saturate(125%);
    backdrop-filter: blur(20px) saturate(125%);
  }

  .radar-image {
    display: block;
    width: 100%;
    height: auto;
    opacity: 0.92;
  }

  .border-overlay {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    opacity: 0.88;
  }

  .data-source,
  .radar-time {
    position: absolute;
    bottom: 8px;
    padding: 2px 6px;
    border-radius: 7px;
    background: rgba(20, 29, 38, 0.28);
    color: rgba(255, 255, 255, 0.68);
    font: 500 9px -apple-system, BlinkMacSystemFont, sans-serif;
    letter-spacing: 0.1px;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
  }

  .data-source {
    left: 10px;
  }

  .radar-time {
    right: 10px;
    font-size: 10px;
  }

  .error {
    padding: 18px;
    border-radius: 26px;
    background: rgba(42, 58, 72, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.22);
    color: rgba(255, 255, 255, 0.82);
    font: 500 12px -apple-system, BlinkMacSystemFont, sans-serif;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
    -webkit-backdrop-filter: blur(20px);
    backdrop-filter: blur(20px);
  }
`;
