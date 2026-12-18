export const TRANSFER_PREFERENCES = [
  {
    value: '10',
    label: 'Quick',
    minutes: 10,
    hint: 'Adjacent platform, light bag',
  },
  {
    value: '20',
    label: 'Normal',
    minutes: 20,
    hint: 'Standard footbridge walk & signage',
  },
  {
    value: '30',
    label: 'Slow',
    minutes: 30,
    hint: 'Heavy luggage, family, or accessible path',
  },
];

export const FRESHNESS_STATES = {
  'SAMPLE / SIMULATED': {
    code: 'SAMPLE / SIMULATED',
    tone: 'sample',
    description:
      'Running on local simulated clock & sample scenario data. Live railway feeds are not connected.',
  },
  LIVE: {
    code: 'LIVE',
    tone: 'live',
    description: 'Verified live railway telemetry feed connected.',
  },
  CACHED: {
    code: 'CACHED',
    tone: 'cached',
    description: 'Recent backend snapshot served from cache.',
  },
  SCHEDULED: {
    code: 'SCHEDULED',
    tone: 'scheduled',
    description: 'Static published timetable only; live delay telemetry inactive.',
  },
  UNAVAILABLE: {
    code: 'UNAVAILABLE',
    tone: 'unavailable',
    description: 'Required telemetry or timetable feed is missing or stale.',
  },
};

export const RISK_STATUS_META = {
  safe: {
    key: 'safe',
    label: 'Safe',
    headline: 'Comfortable transfer margin at the interchange',
    ruleSummary: 'Margin > +10 min',
  },
  'at-risk': {
    key: 'at-risk',
    label: 'At Risk',
    headline: 'Meets your buffer, but margin is slim',
    ruleSummary: 'Margin +1 to +10 min',
  },
  critical: {
    key: 'critical',
    label: 'Critical',
    headline: 'Zero or negative cushion against your transfer buffer',
    ruleSummary: 'Margin -4 to 0 min',
  },
  'likely-missed': {
    key: 'likely-missed',
    label: 'Likely Missed',
    headline: 'Likely to miss connecting train under current status',
    ruleSummary: 'margin < -5, arrival after departure, or cancelled',
  },
  unknown: {
    key: 'unknown',
    label: 'Unknown',
    headline: 'Connection risk cannot be determined reliably',
    ruleSummary: 'Missing, stale, or diverted unverified data',
  },
};


export const RISK_THRESHOLD_RULES = [
  {
    key: 'safe',
    label: 'Safe',
    rule: 'Margin > +10 min',
    guidance: 'Proceed normally; verify platform on arrival.',
  },
  {
    key: 'at-risk',
    label: 'At Risk',
    rule: '+1 to +10 min margin',
    guidance: 'Keep luggage ready; move promptly on arrival.',
  },
  {
    key: 'critical',
    label: 'Critical',
    rule: '-5 to 0 min margin',
    guidance: 'High risk of missing connection; review backup trains.',
  },
  {
    key: 'likely-missed',
    label: 'Likely Missed',
    rule: 'Margin < -5 min or available time <= 0',
    guidance: 'Expect to miss onward train; plan alternative service.',
  },
  {
    key: 'unknown',
    label: 'Unknown',
    rule: 'Missing, stale, or diverted timing',
    guidance: 'Do not rely on estimate; verify on station enquiry boards.',
  },
];

export const RELIABILITY_MATRIX = {
  implemented: [
    'Local sample scenario evaluation & dynamic buffer math',
    'Non-overlapping 5-state risk classification & Unknown fail-safe',
    'Simulated clock countdown & midnight rollover calculation',
    'Client-side delay stress testing (+5, +10, +15 min)',
    'Simulated notification cooldown & duplicate alert suppression',
  ],
  plannedBackend: [
    'Python (FastAPI / Lambda) railway telemetry ingestion',
    'AWS API Gateway live polling (60s–120s adaptive interval)',
    'Real-time /health endpoint & automated stale-feed detection',
    'Live platform verification & disruption push notifications (SNS/SES)',
    'Persistent alert cooldown store in DynamoDB / Redis',
  ],
};

export const SAMPLE_SCENARIOS = {
  critical: {
    key: 'critical',
    chipLabel: 'Critical (-2m)',
    category: 'core',
    operationalStatus: 'DELAYED',
    presetJourney: {
      firstTrain: '12123',
      secondTrain: '11029',
      station: 'Pune Junction',
      buffer: '20',
    },
    isDataReliable: true,
    isStale: false,
    freshnessStatus: 'SAMPLE / SIMULATED',
    simulatedClockBase: '09:34:15',
    pollingMeta: {
      sourceLabel: 'Local Sample Scenario Engine',
      intervalLabel: 'Simulated (Planned backend: 60s)',
      apiHealthLabel: 'Frontend Preview Only (Backend not connected)',
      staleLabel: 'Simulated fresh (within preview window)',
    },
    routeMeta: {
      firstTrainOriginTime: '07:15',
      inboundPlatform: 'Platform 2',
      inboundPlatformVerified: true,
      outboundPlatform: 'Platform 5',
      outboundPlatformVerified: true,
    },
    timing: {
      scheduledArrival: '09:20',
      expectedArrival: '09:42',
      inboundDelayMinutes: 22,
      connectingScheduledDeparture: '10:00',
      crossesMidnight: false,
    },
    stationHistory: [
      { station: 'CSMT Mumbai', scheduled: '07:15', reported: '07:15', delayMinutes: 0, status: 'Departed on time' },
      { station: 'Kalyan Junction', scheduled: '08:02', reported: '08:11', delayMinutes: 9, status: 'Fog caution order' },
      { station: 'Lonavala', scheduled: '08:48', reported: '09:07', delayMinutes: 19, status: 'Ghat speed restriction' },
      { station: 'Pune Junction', scheduled: '09:20', reported: '09:42 (Exp)', delayMinutes: 22, status: 'Projected arrival' },
    ],
    contextNotes: [
      'Sample scenario models a +22 min visibility delay on the inbound corridor.',
      'Verified platforms require crossing from Platform 2 to Platform 5 via footbridge.',
    ],
    alerts: [
      { id: 'crit-1', time: '09:32', severity: 'critical', type: 'Margin Threshold', message: 'Connection margin fell to -2 min under your Normal (20 min) transfer buffer.' },
      { id: 'crit-2', time: '09:18', severity: 'at-risk', type: 'Delay Update', message: 'Train 12123 delay widened from +15 min to +22 min approaching Pune Junction.' },
      { id: 'crit-3', time: '08:50', severity: 'safe', type: 'Platform Verified', message: 'Inbound Platform 2 and onward Platform 5 confirmed in sample snapshot.' },
    ],
    timetableReliable: true,
    alternatives: [
      {
        trainNumber: '12125',
        serviceName: 'Sample Corridor Express',
        departureTime: '10:38',
        platform: 'Platform 4',
        platformVerified: true,
        waitAfterArrivalMinutes: 56,
        timetableStatus: 'Sample Timetable',
        note: 'Next onward departure on the same corridor in sample timetable.',
      },
      {
        trainNumber: '11007',
        serviceName: 'Sample Intercity Service',
        departureTime: '11:15',
        platform: null,
        platformVerified: false,
        waitAfterArrivalMinutes: 93,
        timetableStatus: 'Sample Timetable',
        note: 'Later intercity departure; platform not yet verified.',
      },
    ],
  },
  'at-risk': {
    key: 'at-risk',
    chipLabel: 'At Risk (+6m)',
    category: 'core',
    operationalStatus: 'DELAYED',
    presetJourney: {
      firstTrain: '12002',
      secondTrain: '12952',
      station: 'Mathura Junction',
      buffer: '20',
    },
    isDataReliable: true,
    isStale: false,
    freshnessStatus: 'SAMPLE / SIMULATED',
    simulatedClockBase: '09:14:20',
    pollingMeta: {
      sourceLabel: 'Local Sample Scenario Engine',
      intervalLabel: 'Simulated (Planned backend: 60s)',
      apiHealthLabel: 'Frontend Preview Only (Backend not connected)',
      staleLabel: 'Simulated fresh (within preview window)',
    },
    routeMeta: {
      firstTrainOriginTime: '06:00',
      inboundPlatform: 'Platform 3',
      inboundPlatformVerified: true,
      outboundPlatform: null,
      outboundPlatformVerified: false,
    },
    timing: {
      scheduledArrival: '09:15',
      expectedArrival: '09:26',
      inboundDelayMinutes: 11,
      connectingScheduledDeparture: '09:52',
      crossesMidnight: false,
    },
    stationHistory: [
      { station: 'New Delhi', scheduled: '06:00', reported: '06:00', delayMinutes: 0, status: 'Departed on time' },
      { station: 'Palwal', scheduled: '07:10', reported: '07:16', delayMinutes: 6, status: 'Morning mist slow-down' },
      { station: 'Mathura Junction', scheduled: '09:15', reported: '09:26 (Exp)', delayMinutes: 11, status: 'Projected arrival' },
    ],
    contextNotes: [
      'Sample scenario models a +11 min delay reducing a 37-min layover to 26 min.',
      'Connecting train platform is unverified, creating extra transfer uncertainty.',
    ],
    alerts: [
      { id: 'risk-1', time: '09:10', severity: 'at-risk', type: 'Slim Cushion', message: 'Available transfer is 26 min; +6 min spare margin remains above Normal 20 min buffer.' },
      { id: 'risk-2', time: '08:55', severity: 'unknown', type: 'Platform Uncertainty', message: 'Connecting Train 12952 platform is currently unverified at Mathura Junction.' },
    ],
    timetableReliable: true,
    alternatives: [
      {
        trainNumber: '12904',
        serviceName: 'Sample Trunk Backup',
        departureTime: '10:32',
        platform: 'Platform 2',
        platformVerified: true,
        waitAfterArrivalMinutes: 66,
        timetableStatus: 'Sample Timetable',
        note: 'Backup service if inbound delay increases before arrival.',
      },
      {
        trainNumber: '14212',
        serviceName: 'Sample Afternoon Link',
        departureTime: '11:40',
        platform: null,
        platformVerified: false,
        waitAfterArrivalMinutes: 134,
        timetableStatus: 'Unverified Timetable',
        note: 'Indicative schedule; verify final departure on station board.',
      },
    ],
  },
  'likely-missed': {
    key: 'likely-missed',
    chipLabel: 'Likely Missed (-8m)',
    category: 'core',
    operationalStatus: 'HEAVILY DELAYED',
    presetJourney: {
      firstTrain: '12123',
      secondTrain: '11029',
      station: 'Pune Junction',
      buffer: '20',
    },
    isDataReliable: true,
    isStale: false,
    freshnessStatus: 'SAMPLE / SIMULATED',
    simulatedClockBase: '09:38:40',
    pollingMeta: {
      sourceLabel: 'Local Sample Scenario Engine',
      intervalLabel: 'Simulated (Planned backend: 60s)',
      apiHealthLabel: 'Frontend Preview Only (Backend not connected)',
      staleLabel: 'Simulated fresh (within preview window)',
    },
    routeMeta: {
      firstTrainOriginTime: '07:15',
      inboundPlatform: 'Platform 2',
      inboundPlatformVerified: true,
      outboundPlatform: 'Platform 5',
      outboundPlatformVerified: true,
    },
    timing: {
      scheduledArrival: '09:20',
      expectedArrival: '09:48',
      inboundDelayMinutes: 28,
      connectingScheduledDeparture: '10:00',
      crossesMidnight: false,
    },
    stationHistory: [
      { station: 'CSMT Mumbai', scheduled: '07:15', reported: '07:18', delayMinutes: 3, status: 'Minor late start' },
      { station: 'Kalyan Junction', scheduled: '08:02', reported: '08:20', delayMinutes: 18, status: 'Signal congestion' },
      { station: 'Lonavala', scheduled: '08:48', reported: '09:16', delayMinutes: 28, status: 'Visibility speed cap' },
      { station: 'Pune Junction', scheduled: '09:20', reported: '09:48 (Exp)', delayMinutes: 28, status: 'Projected arrival' },
    ],
    contextNotes: [
      'A +28 min delay leaves just 12 min before the connecting 10:00 departure.',
      'Your Normal 20-min transfer exceeds the 12-min window by 8 min.',
    ],
    alerts: [
      { id: 'miss-1', time: '09:36', severity: 'likely-missed', type: 'Missed Risk', message: 'Margin reached -8 min. Switch to an alternative service in the Alternatives tab.' },
    ],
    timetableReliable: true,
    alternatives: [
      {
        trainNumber: '12125',
        serviceName: 'Sample Corridor Express',
        departureTime: '10:38',
        platform: 'Platform 4',
        platformVerified: true,
        waitAfterArrivalMinutes: 50,
        timetableStatus: 'Sample Timetable',
        note: 'Earliest follow-up departure in sample timetable.',
      },
    ],
  },
  safe: {
    key: 'safe',
    chipLabel: 'Safe (+26m)',
    category: 'core',
    operationalStatus: 'ON TRACK',
    presetJourney: {
      firstTrain: '12609',
      secondTrain: '16591',
      station: 'KSR Bengaluru',
      buffer: '20',
    },
    isDataReliable: true,
    isStale: false,
    freshnessStatus: 'SAMPLE / SIMULATED',
    simulatedClockBase: '18:36:10',
    pollingMeta: {
      sourceLabel: 'Local Sample Scenario Engine',
      intervalLabel: 'Simulated (Planned backend: 60s)',
      apiHealthLabel: 'Frontend Preview Only (Backend not connected)',
      staleLabel: 'Simulated fresh (within preview window)',
    },
    routeMeta: {
      firstTrainOriginTime: '15:10',
      inboundPlatform: 'Platform 1',
      inboundPlatformVerified: true,
      outboundPlatform: 'Platform 2',
      outboundPlatformVerified: true,
    },
    timing: {
      scheduledArrival: '18:45',
      expectedArrival: '18:49',
      inboundDelayMinutes: 4,
      connectingScheduledDeparture: '19:35',
      crossesMidnight: false,
    },
    stationHistory: [
      { station: 'MGR Chennai Central', scheduled: '15:10', reported: '15:10', delayMinutes: 0, status: 'Departed on time' },
      { station: 'Katpadi Junction', scheduled: '16:45', reported: '16:49', delayMinutes: 4, status: 'Minor crossing hold' },
      { station: 'KSR Bengaluru', scheduled: '18:45', reported: '18:49 (Exp)', delayMinutes: 4, status: 'Projected arrival' },
    ],
    contextNotes: [
      'Minor +4 min arrival variance leaves 46 min available at KSR Bengaluru.',
      'Adjacent verified platforms (Platform 1 to Platform 2) keep transfer stress low.',
    ],
    alerts: [
      { id: 'safe-1', time: '18:30', severity: 'safe', type: 'Healthy Margin', message: '+26 min connection cushion available above your Normal 20 min buffer.' },
    ],
    timetableReliable: true,
    alternatives: [
      {
        trainNumber: '16535',
        serviceName: 'Sample Late Evening Express',
        departureTime: '20:40',
        platform: 'Platform 6',
        platformVerified: true,
        waitAfterArrivalMinutes: 111,
        timetableStatus: 'Sample Timetable',
        note: 'Later backup departure shown for schedule flexibility.',
      },
    ],
  },
  unknown: {
    key: 'unknown',
    chipLabel: 'Missing / Stale Data',
    category: 'edge',
    operationalStatus: 'UNAVAILABLE',
    presetJourney: {
      firstTrain: '12451',
      secondTrain: '12302',
      station: 'Kanpur Central',
      buffer: '20',
    },
    isDataReliable: false,
    isStale: true,
    freshnessStatus: 'UNAVAILABLE',
    simulatedClockBase: '03:02:00',
    pollingMeta: {
      sourceLabel: 'Local Sample Scenario Engine (Simulated Outage)',
      intervalLabel: 'Simulated retry pending',
      apiHealthLabel: 'Simulated Stale / Missing Feed',
      staleLabel: 'Stale (> 15 min without update)',
    },
    routeMeta: {
      firstTrainOriginTime: 'Unavailable',
      inboundPlatform: null,
      inboundPlatformVerified: false,
      outboundPlatform: null,
      outboundPlatformVerified: false,
    },
    timing: {
      scheduledArrival: '03:15',
      expectedArrival: null,
      inboundDelayMinutes: null,
      connectingScheduledDeparture: '03:55',
      crossesMidnight: false,
    },
    stationHistory: [],
    contextNotes: [
      'Expected arrival and live delay telemetry are missing or stale.',
      'Fog Mode defaults to Unknown rather than guessing Safe or Missed.',
    ],
    alerts: [
      { id: 'unk-1', time: '03:01', severity: 'unknown', type: 'Feed Unavailable', message: 'Inbound running telemetry timed out. Risk marked Unknown.' },
    ],
    timetableReliable: false,
    alternatives: [],
  },
  cancelled: {
    key: 'cancelled',
    chipLabel: 'Sim: Cancelled',
    category: 'edge',
    operationalStatus: 'CANCELLED',
    presetJourney: {
      firstTrain: '12123',
      secondTrain: '11029',
      station: 'Pune Junction',
      buffer: '20',
    },
    isDataReliable: true,
    isCancelled: true,
    isStale: false,
    freshnessStatus: 'SAMPLE / SIMULATED',
    simulatedClockBase: '08:15:00',
    pollingMeta: {
      sourceLabel: 'Local Sample Scenario Engine (Simulated Cancellation)',
      intervalLabel: 'Simulated (Planned backend: 60s)',
      apiHealthLabel: 'Frontend Preview Only (Backend not connected)',
      staleLabel: 'Simulated fresh',
    },
    routeMeta: {
      firstTrainOriginTime: 'Cancelled',
      inboundPlatform: null,
      inboundPlatformVerified: false,
      outboundPlatform: 'Platform 5',
      outboundPlatformVerified: true,
    },
    timing: {
      scheduledArrival: '09:20',
      expectedArrival: null,
      inboundDelayMinutes: null,
      connectingScheduledDeparture: '10:00',
      crossesMidnight: false,
    },
    stationHistory: [
      { station: 'CSMT Mumbai', scheduled: '07:15', reported: 'Cancelled', delayMinutes: null, status: 'Service cancelled in sample simulation' },
    ],
    contextNotes: [
      'Simulated train cancellation on inbound leg prevents reaching Pune Junction on Train 12123.',
      'Review alternative services or rebook onward travel.',
    ],
    alerts: [
      { id: 'can-1', time: '08:12', severity: 'likely-missed', type: 'Train Cancelled', message: 'Simulated alert: Inbound Train 12123 marked Cancelled.' },
    ],
    timetableReliable: true,
    alternatives: [
      {
        trainNumber: '12125',
        serviceName: 'Sample Corridor Express',
        departureTime: '10:38',
        platform: 'Platform 4',
        platformVerified: true,
        waitAfterArrivalMinutes: null,
        timetableStatus: 'Sample Timetable',
        note: 'Onward connecting departure available if reaching Pune by alternate transport.',
      },
    ],
  },
  diverted: {
    key: 'diverted',
    chipLabel: 'Sim: Diverted',
    category: 'edge',
    operationalStatus: 'DIVERTED',
    presetJourney: {
      firstTrain: '12951',
      secondTrain: '12004',
      station: 'Mathura Junction',
      buffer: '20',
    },
    isDataReliable: false,
    isDiverted: true,
    isStale: false,
    freshnessStatus: 'SAMPLE / SIMULATED',
    simulatedClockBase: '08:40:00',
    pollingMeta: {
      sourceLabel: 'Local Sample Scenario Engine (Simulated Diversion)',
      intervalLabel: 'Simulated (Planned backend: 60s)',
      apiHealthLabel: 'Frontend Preview Only (Backend not connected)',
      staleLabel: 'Simulated fresh',
    },
    routeMeta: {
      firstTrainOriginTime: '17:00 (Prev day)',
      inboundPlatform: null,
      inboundPlatformVerified: false,
      outboundPlatform: null,
      outboundPlatformVerified: false,
    },
    timing: {
      scheduledArrival: '09:10',
      expectedArrival: null,
      inboundDelayMinutes: null,
      connectingScheduledDeparture: '09:45',
      crossesMidnight: false,
    },
    stationHistory: [
      { station: 'Kota Junction', scheduled: '05:20', reported: '05:45', delayMinutes: 25, status: 'Diverted after Kota' },
      { station: 'Mathura Junction', scheduled: '09:10', reported: 'Diverted / Unverified', delayMinutes: null, status: 'Route diversion active' },
    ],
    contextNotes: [
      'Simulated route diversion prevents predicting a reliable arrival time at Mathura Junction.',
      'Risk is set to Unknown until diversion path and ETA are verified.',
    ],
    alerts: [
      { id: 'div-1', time: '08:38', severity: 'unknown', type: 'Route Diversion', message: 'Simulated alert: Inbound train diverted; arrival timing at Mathura Junction unverified.' },
    ],
    timetableReliable: false,
    alternatives: [],
  },
  'midnight-rollover': {
    key: 'midnight-rollover',
    chipLabel: 'Sim: Midnight Rollover',
    category: 'edge',
    operationalStatus: 'DELAYED (NEXT-DAY DEP)',
    presetJourney: {
      firstTrain: '12909',
      secondTrain: '12263',
      station: 'Vadodara Junction',
      buffer: '20',
    },
    isDataReliable: true,
    isStale: false,
    freshnessStatus: 'SAMPLE / SIMULATED',
    simulatedClockBase: '23:39:30',
    pollingMeta: {
      sourceLabel: 'Local Sample Scenario Engine (Midnight Rollover)',
      intervalLabel: 'Simulated (Planned backend: 60s)',
      apiHealthLabel: 'Frontend Preview Only (Backend not connected)',
      staleLabel: 'Simulated fresh',
    },
    routeMeta: {
      firstTrainOriginTime: '20:10',
      inboundPlatform: 'Platform 1',
      inboundPlatformVerified: true,
      outboundPlatform: 'Platform 3',
      outboundPlatformVerified: true,
    },
    timing: {
      scheduledArrival: '23:30',
      expectedArrival: '23:48',
      inboundDelayMinutes: 18,
      connectingScheduledDeparture: '00:18',
      crossesMidnight: true,
    },
    stationHistory: [
      { station: 'Surat', scheduled: '21:55', reported: '22:07', delayMinutes: 12, status: 'Cross-corridor traffic' },
      { station: 'Bharuch Junction', scheduled: '22:38', reported: '22:53', delayMinutes: 15, status: 'Freight precedence' },
      { station: 'Vadodara Junction', scheduled: '23:30', reported: '23:48 (Exp)', delayMinutes: 18, status: 'Projected Day 1 arrival' },
    ],
    contextNotes: [
      'Inbound arrives at 23:48 (Day 1) while connecting train departs at 00:18 (+1 day).',
      'Date-aware rollover calculation gives 30 min available transfer instead of negative midnight wrap.',
    ],
    alerts: [
      { id: 'mid-1', time: '23:37', severity: 'at-risk', type: 'Midnight Rollover', message: 'Connecting Train 12263 departs 00:18 (+1 day). Available transfer: 30 min; Margin: +10 min.' },
    ],
    timetableReliable: true,
    alternatives: [
      {
        trainNumber: '12953',
        serviceName: 'Sample Overnight Express',
        departureTime: '01:05 (+1d)',
        platform: 'Platform 2',
        platformVerified: true,
        waitAfterArrivalMinutes: 77,
        timetableStatus: 'Sample Timetable',
        note: 'Next post-midnight departure on the same corridor.',
      },
    ],
  },
};

export function getTransferPreferenceMeta(bufferValue) {
  return (
    TRANSFER_PREFERENCES.find((item) => item.value === String(bufferValue)) ||
    TRANSFER_PREFERENCES[1]
  );
}

export function parseHhMmToMinutes(hhmm) {
  if (!hhmm || typeof hhmm !== 'string') return null;
  const parts = hhmm.split(':');
  if (parts.length < 2) return null;
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

export function addMinutesToHhMm(hhmm, extraMinutes) {
  const base = parseHhMmToMinutes(hhmm);
  if (base === null) return null;
  const total = ((base + extraMinutes) % 1440 + 1440) % 1440;
  const h = String(Math.floor(total / 60)).padStart(2, '0');
  const m = String(total % 60).padStart(2, '0');
  return `${h}:${m}`;
}

export function computeAvailableTransferMinutes({
  expectedArrival,
  connectingScheduledDeparture,
  crossesMidnight,
}) {
  const arrMin = parseHhMmToMinutes(expectedArrival);
  const depMin = parseHhMmToMinutes(connectingScheduledDeparture);
  if (arrMin === null || depMin === null) return null;

  let effectiveDep = depMin;
  if (crossesMidnight && depMin < arrMin) {
    effectiveDep += 1440;
  }
  return effectiveDep - arrMin;
}

/**
 * Classifies connection risk using non-overlapping thresholds:
 * - Unknown: missing/unreliable/diverted/stale data
 * - Likely Missed: cancelled, available <= 0, or margin < -5
 * - Critical: -5 <= margin <= 0
 * - At Risk: 0 < margin <= 10
 * - Safe: margin > 10
 */

export function classifyConnectionRisk({
  availableTransferMinutes,
  transferBufferMinutes,
  isDataReliable,
  isCancelled = false,
}) {
  if (isCancelled) {
    return RISK_STATUS_META['likely-missed'];
  }

  if (
    !isDataReliable ||
    typeof availableTransferMinutes !== 'number' ||
    typeof transferBufferMinutes !== 'number'
  ) {
    return RISK_STATUS_META.unknown;
  }

  const margin = availableTransferMinutes - transferBufferMinutes;

  if (availableTransferMinutes <= 0 || margin < -5) {
    return RISK_STATUS_META['likely-missed'];
  }

  if (margin <= 0) {
    return RISK_STATUS_META.critical;
  }

  if (margin <= 10) {
    return RISK_STATUS_META['at-risk'];
  }

  return RISK_STATUS_META.safe;
}


export function formatPlatformDisplay(platform, isVerified) {
  if (isVerified && platform) {
    return platform;
  }
  return 'Platform information unavailable';
}

export function formatCountdownDuration(totalSeconds) {
  if (typeof totalSeconds !== 'number' || Number.isNaN(totalSeconds)) {
    return 'Unavailable';
  }
  const abs = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(abs / 3600);
  const minutes = Math.floor((abs % 3600) / 60);
  const seconds = abs % 60;
  const prefix = totalSeconds < 0 ? '-' : '';
  if (hours > 0) {
    return `${prefix}${hours}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
  }
  return `${prefix}${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
}

/**
 * Calculates live or simulated clock countdowns without hardcoding numbers.
 * - For live feeds: uses actual current time (nowDate).
 * - For sample scenarios: derives ticking clock from simulatedClockBase + elapsedSeconds.
 */
export function computeCountdownMetrics({
  scenario,
  expectedArrival,
  connectingScheduledDeparture,
  elapsedSeconds = 0,
  isLiveFeed = false,
  nowDate = new Date(),
}) {
  let clockSeconds;
  let clockDisplay;
  let clockSourceLabel;

  if (isLiveFeed) {
    clockSeconds =
      nowDate.getHours() * 3600 + nowDate.getMinutes() * 60 + nowDate.getSeconds();
    clockDisplay = nowDate.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    clockSourceLabel = 'Live System Clock';
  } else {
    const parts = (scenario.simulatedClockBase || '09:00:00').split(':').map(Number);
    const baseSec = (parts[0] || 0) * 3600 + (parts[1] || 0) * 60 + (parts[2] || 0);
    clockSeconds = (baseSec + elapsedSeconds) % 86400;
    const h = String(Math.floor(clockSeconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((clockSeconds % 3600) / 60)).padStart(2, '0');
    const s = String(clockSeconds % 60).padStart(2, '0');
    clockDisplay = `${h}:${m}:${s}`;
    clockSourceLabel = 'Simulated Clock (Sample Mode)';
  }

  const arrMin = parseHhMmToMinutes(expectedArrival);
  const depMin = parseHhMmToMinutes(connectingScheduledDeparture);

  let arrivalCountdownSeconds = null;
  if (arrMin !== null && scenario.isDataReliable && !scenario.isCancelled) {
    let arrSec = arrMin * 60;
    if (scenario.timing.crossesMidnight && arrSec < clockSeconds - 43200) {
      arrSec += 86400;
    }
    arrivalCountdownSeconds = arrSec - clockSeconds;
  }

  let departureCountdownSeconds = null;
  if (depMin !== null && !scenario.isCancelled) {
    let depSec = depMin * 60;
    if (scenario.timing.crossesMidnight && depSec < clockSeconds) {
      depSec += 86400;
    }
    departureCountdownSeconds = depSec - clockSeconds;
  }

  return {
    clockDisplay,
    clockSourceLabel,
    arrivalCountdownFormatted: formatCountdownDuration(arrivalCountdownSeconds),
    departureCountdownFormatted: formatCountdownDuration(departureCountdownSeconds),
  };
}

export function computeDelayStressAnalysis({
  baseTiming,
  bufferMinutes,
  isDataReliable,
  isCancelled,
}) {
  const offsets = [0, 5, 10, 15];
  return offsets.map((extraMinutes) => {
    if (!isDataReliable || isCancelled || !baseTiming.expectedArrival) {
      return {
        extraMinutes,
        stressedArrival: 'Unavailable',
        stressedAvailable: null,
        stressedMargin: null,
        riskMeta: RISK_STATUS_META.unknown,
      };
    }

    const stressedArrival = addMinutesToHhMm(baseTiming.expectedArrival, extraMinutes);
    const stressedAvailable = computeAvailableTransferMinutes({
      expectedArrival: stressedArrival,
      connectingScheduledDeparture: baseTiming.connectingScheduledDeparture,
      crossesMidnight: baseTiming.crossesMidnight,
    });
    const stressedMargin =
      typeof stressedAvailable === 'number' ? stressedAvailable - bufferMinutes : null;

    const riskMeta = classifyConnectionRisk({
      availableTransferMinutes: stressedAvailable,
      transferBufferMinutes: bufferMinutes,
      isDataReliable: true,
      isCancelled: false,
    });

    return {
      extraMinutes,
      stressedArrival,
      stressedAvailable,
      stressedMargin,
      riskMeta,
    };
  });
}

export function buildMonitoringPreview(journey, scenarioKey = 'critical', extraDelayMinutes = 0) {
  const scenario = SAMPLE_SCENARIOS[scenarioKey] || SAMPLE_SCENARIOS.critical;
  const bufferMeta = getTransferPreferenceMeta(journey.buffer);
  const required = bufferMeta.minutes;

  const adjustedExpectedArrival =
    scenario.isDataReliable && !scenario.isCancelled && scenario.timing.expectedArrival
      ? addMinutesToHhMm(scenario.timing.expectedArrival, extraDelayMinutes)
      : null;

  const adjustedDelay =
    typeof scenario.timing.inboundDelayMinutes === 'number'
      ? scenario.timing.inboundDelayMinutes + extraDelayMinutes
      : null;

  const available =
    scenario.isDataReliable && !scenario.isCancelled
      ? computeAvailableTransferMinutes({
          expectedArrival: adjustedExpectedArrival,
          connectingScheduledDeparture: scenario.timing.connectingScheduledDeparture,
          crossesMidnight: scenario.timing.crossesMidnight,
        })
      : null;

  const margin = typeof available === 'number' ? available - required : null;

  const riskMeta = classifyConnectionRisk({
    availableTransferMinutes: available,
    transferBufferMinutes: required,
    isDataReliable: scenario.isDataReliable,
    isCancelled: Boolean(scenario.isCancelled),
  });

  const firstTrain = journey.firstTrain || scenario.presetJourney.firstTrain;
  const secondTrain = journey.secondTrain || scenario.presetJourney.secondTrain;
  const station = journey.station || scenario.presetJourney.station;

  let summary;
  let actionPrompt;

  if (scenario.isCancelled) {
    summary = `Simulated cancellation on Train ${firstTrain}. Onward Train ${secondTrain} departs ${station} at ${scenario.timing.connectingScheduledDeparture}.`;
    actionPrompt =
      'Check alternative travel arrangements or follow-up departures in the Alternatives tab.';
  } else if (scenario.isDiverted || riskMeta.key === 'unknown') {
    summary = scenario.isDiverted
      ? `Simulated route diversion on Train ${firstTrain}; expected arrival at ${station} is unverified.`
      : `Arrival telemetry for Train ${firstTrain} at ${station} is unavailable or stale, so connection margin cannot be calculated.`;
    actionPrompt =
      'Confirm train running status on official railway enquiry boards before relying on this transfer.';
  } else if (riskMeta.key === 'likely-missed') {
    summary = `Only ${available} min remain between projected arrival (${adjustedExpectedArrival}) and departure (${scenario.timing.connectingScheduledDeparture}), leaving ${margin} min against your ${required} min (${bufferMeta.label}) buffer.`;
    actionPrompt =
      'Prepare a backup departure from the Alternatives tab rather than relying on a tight sprint.';
  } else if (riskMeta.key === 'critical') {
    summary = `Available transfer is ${available} min at ${station}, which is ${margin === 0 ? 'exactly on the edge of' : `${Math.abs(margin)} min below`} your ${required} min (${bufferMeta.label}) buffer.`;
    actionPrompt =
      'Keep bags packed prior to arrival and keep an alternative service ready in case delay widens.';
  } else if (riskMeta.key === 'at-risk') {
    summary = `With ${available} min available and a ${required} min (${bufferMeta.label}) buffer, +${margin} min of spare cushion remains.`;
    actionPrompt =
      'Connection is feasible if delays hold steady; watch Alerts & Updates for platform changes.';
  } else {
    summary = `With ${available} min available and a ${required} min (${bufferMeta.label}) buffer, you hold +${margin} min of margin at ${station}.`;
    actionPrompt = 'Proceed normally and confirm the departure platform on station arrival.';
  }

  const reasons =
    scenario.isCancelled
      ? [
          {
            title: 'Inbound service cancelled in sample simulation',
            detail: `Train ${firstTrain} cannot deliver you to ${station} for Train ${secondTrain}.`,
            severity: 'likely-missed',
          },
        ]
      : riskMeta.key === 'unknown'
        ? [
            {
              title: scenario.isDiverted ? 'Route diversion makes ETA unreliable' : 'Expected arrival telemetry missing or stale',
              detail: scenario.contextNotes[0],
              severity: 'unknown',
            },
            {
              title: 'Fail-safe Unknown classification',
              detail: 'Fog Mode never labels unverified or stale connections as Safe.',
              severity: 'unknown',
            },
          ]
        : [
            {
              title: `Margin is ${margin >= 0 ? `+${margin}` : margin} min (${riskMeta.label})`,
              detail: `Available transfer (${available} min) minus your ${bufferMeta.label} buffer (${required} min) = ${margin >= 0 ? `+${margin}` : margin} min (${riskMeta.ruleSummary}).`,
              severity: riskMeta.key,
            },
            {
              title: `Inbound delay (+${adjustedDelay} min${extraDelayMinutes > 0 ? `, includes +${extraDelayMinutes}m stress` : ''})`,
              detail: `Train ${firstTrain} scheduled at ${scenario.timing.scheduledArrival} is projected at ${adjustedExpectedArrival} before Train ${secondTrain} departs at ${scenario.timing.connectingScheduledDeparture}${scenario.timing.crossesMidnight ? ' (+1 day)' : ''}.`,
              severity: adjustedDelay >= 20 ? 'likely-missed' : adjustedDelay >= 10 ? 'at-risk' : 'safe',
            },
            {
              title: `Platform certainty & walking demand (${bufferMeta.label} · ${required} min)`,
              detail:
                scenario.routeMeta.outboundPlatformVerified && scenario.routeMeta.inboundPlatformVerified
                  ? scenario.contextNotes[1]
                  : 'At least one platform number is unverified; allow extra wayfinding time at the station.',
              severity:
                !scenario.routeMeta.outboundPlatformVerified || !scenario.routeMeta.inboundPlatformVerified
                  ? 'at-risk'
                  : 'safe',
            },
          ];

  const alternatives = scenario.alternatives.map((alt) => {
    const altMargin =
      typeof alt.waitAfterArrivalMinutes === 'number'
        ? alt.waitAfterArrivalMinutes - required
        : null;
    return {
      ...alt,
      platformDisplay: formatPlatformDisplay(alt.platform, alt.platformVerified),
      marginMinutes: altMargin,
    };
  });

  const freshnessMeta =
    FRESHNESS_STATES[scenario.freshnessStatus] || FRESHNESS_STATES['SAMPLE / SIMULATED'];

  const stressTests = computeDelayStressAnalysis({
    baseTiming: scenario.timing,
    bufferMinutes: required,
    isDataReliable: scenario.isDataReliable,
    isCancelled: Boolean(scenario.isCancelled),
  });

  const bufferComparison = TRANSFER_PREFERENCES.map((pref) => {
    const prefMargin = typeof available === 'number' ? available - pref.minutes : null;
    const prefRisk = classifyConnectionRisk({
      availableTransferMinutes: available,
      transferBufferMinutes: pref.minutes,
      isDataReliable: scenario.isDataReliable,
      isCancelled: Boolean(scenario.isCancelled),
    });
    return {
      ...pref,
      marginMinutes: prefMargin,
      riskMeta: prefRisk,
    };
  });

  return {
    isSampleData: true,
    scenarioKey: scenario.key,
    operationalStatus: scenario.operationalStatus,
    isCancelled: Boolean(scenario.isCancelled),
    isDiverted: Boolean(scenario.isDiverted),
    isStale: Boolean(scenario.isStale),
    isDataReliable: scenario.isDataReliable,
    simulatedClockBase: scenario.simulatedClockBase,
    pollingMeta: scenario.pollingMeta,
    journey: {
      firstTrain,
      secondTrain,
      station,
      date: journey.date,
      bufferMeta,
    },
    routeMeta: {
      ...scenario.routeMeta,
      inboundPlatformDisplay: formatPlatformDisplay(
        scenario.routeMeta.inboundPlatform,
        scenario.routeMeta.inboundPlatformVerified,
      ),
      outboundPlatformDisplay: formatPlatformDisplay(
        scenario.routeMeta.outboundPlatform,
        scenario.routeMeta.outboundPlatformVerified,
      ),
    },
    timing: {
      ...scenario.timing,
      expectedArrival: adjustedExpectedArrival,
      inboundDelayMinutes: adjustedDelay,
      extraStressMinutes: extraDelayMinutes,
    },
    metrics: {
      availableTransferMinutes: available,
      transferBufferMinutes: required,
      connectionMarginMinutes: margin,
    },
    riskStatus: {
      ...riskMeta,
      summary,
      actionPrompt,
    },
    freshness: freshnessMeta,
    reasons,
    stationHistory: scenario.stationHistory,
    alerts: scenario.alerts,
    timetableReliable: scenario.timetableReliable,
    alternatives,
    stressTests,
    bufferComparison,
  };
}
