import { buildMonitoringPreview } from '../data/sampleScenarios';

/**
 * Future backend integration boundary for Fog Mode.
 *
 * When the Python backend + AWS API Gateway endpoint is deployed, set
 * `VITE_API_BASE_URL` in your environment (e.g., https://api.example.com).
 * Until then, `fetchConnectionPreview` returns clearly labelled local sample
 * data so UI flows can be demonstrated honestly without inventing live feeds.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const isLiveBackendConfigured = Boolean(API_BASE_URL);

/**
 * Fetches connection monitoring data for a passenger journey.
 *
 * Expected future Python/AWS POST payload:
 * {
 *   first_train_number: string,
 *   connecting_train_number: string,
 *   connecting_station: string,
 *   journey_date: string (YYYY-MM-DD),
 *   transfer_buffer_minutes: number (10 | 20 | 30)
 * }
 */
export async function fetchConnectionPreview(
  journey,
  { scenarioKey = 'critical', extraDelayMinutes = 0 } = {},
) {
  // Future integration hook:
  // if (isLiveBackendConfigured) {
  //   const response = await fetch(`${API_BASE_URL}/v1/connections/assess`, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({
  //       first_train_number: journey.firstTrain,
  //       connecting_train_number: journey.secondTrain,
  //       connecting_station: journey.station,
  //       journey_date: journey.date,
  //       transfer_buffer_minutes: Number(journey.buffer),
  //     }),
  //   });
  //   if (!response.ok) throw new Error('Unable to assess connection');
  //   return response.json();
  // }

  return buildMonitoringPreview(journey, scenarioKey, extraDelayMinutes);
}
