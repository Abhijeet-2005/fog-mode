
import { buildMonitoringPreview } from '../data/sampleScenarios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const isLiveBackendConfigured = Boolean(API_BASE_URL);

export async function fetchConnectionPreview(
  journey,
  { scenarioKey = 'critical', extraDelayMinutes = 0 } = {},
) {
  // Keep the existing sample dashboard data and calculate its timing.
  const preview = buildMonitoringPreview(
    journey,
    scenarioKey,
    extraDelayMinutes,
  );

  // No backend URL: remain in clearly labelled sample mode.
  if (!API_BASE_URL) {
    return preview;
  }

  const availableMinutes = preview.metrics.availableTransferMinutes;
  const bufferMinutes = preview.metrics.transferBufferMinutes;

  const response = await fetch(`${API_BASE_URL}/calculate-risk`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      available_minutes: availableMinutes ?? 0,
      transfer_buffer: bufferMinutes,
      data_available: preview.isDataReliable && availableMinutes !== null,
      data_stale: preview.isStale,
      cancelled: preview.isCancelled,
      diverted: preview.isDiverted,
    }),
  });

  if (!response.ok) {
    throw new Error(`Risk API failed: HTTP ${response.status}`);
  }

  const backendRisk = await response.json();

  const riskKeys = {
    Safe: 'safe',
    'At Risk': 'at-risk',
    Critical: 'critical',
    'Likely Missed': 'likely-missed',
    Unknown: 'unknown',
  };

  const riskKey = riskKeys[backendRisk.status] || 'unknown';

  return {
    ...preview,
    isSampleData: true,
    backendConnected: true,
    riskStatus: {
      ...preview.riskStatus,
      key: riskKey,
      label: backendRisk.status,
      summary: backendRisk.reason,
    },
    metrics: {
      ...preview.metrics,
      availableTransferMinutes: backendRisk.available_minutes,
      transferBufferMinutes: backendRisk.required_buffer_minutes,
      connectionMarginMinutes: backendRisk.margin_minutes,
    },
    freshness: {
      ...preview.freshness,
      code: 'SAMPLE / SIMULATED',
    },
  };
}
