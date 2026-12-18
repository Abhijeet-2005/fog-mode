
import { useEffect, useMemo, useState } from 'react';
import './App.css';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { JourneyForm } from './components/JourneyForm';
import { ConnectionDashboard } from './components/ConnectionDashboard';
import { HowItWorks } from './components/HowItWorks';
import { Footer } from './components/Footer';
import {
  buildMonitoringPreview,
  computeCountdownMetrics,
  SAMPLE_SCENARIOS,
} from './data/sampleScenarios';
import {
  fetchConnectionPreview,
  isLiveBackendConfigured,
} from './services/connectionApi';

function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatTimeNow() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

const COOLDOWN_WINDOW_MS = 30000;

function App() {
  const defaultScenario = SAMPLE_SCENARIOS.critical;

  const initialJourney = {
    firstTrain: defaultScenario.presetJourney.firstTrain,
    secondTrain: defaultScenario.presetJourney.secondTrain,
    station: defaultScenario.presetJourney.station,
    date: getTodayIsoDate(),
    buffer: defaultScenario.presetJourney.buffer,
  };

  const [journey, setJourney] = useState(initialJourney);
  const [activeScenarioKey, setActiveScenarioKey] = useState('critical');
  const [stressDelayMinutes, setStressDelayMinutes] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  const [preview, setPreview] = useState(() =>
    buildMonitoringPreview(initialJourney, 'critical', 0),
  );

  const [apiError, setApiError] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [lastRefreshedAt, setLastRefreshedAt] = useState('');
  const [customAlerts, setCustomAlerts] = useState([]);

  const [cooldownState, setCooldownState] = useState({
    lastSentMs: 0,
    lastTriggeredAt: '',
    lastSuppressed: false,
    suppressedCount: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetchConnectionPreview(journey, {
      scenarioKey: activeScenarioKey,
      extraDelayMinutes: stressDelayMinutes,
    })
      .then((nextPreview) => {
        if (!cancelled) {
          setPreview(nextPreview);
          setApiError('');
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setApiError(
            error.message || 'Unable to connect to backend.',
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [journey, activeScenarioKey, stressDelayMinutes]);

  const activeScenario =
    SAMPLE_SCENARIOS[activeScenarioKey] || SAMPLE_SCENARIOS.critical;

  const countdown = useMemo(
    () =>
      computeCountdownMetrics({
        scenario: activeScenario,
        expectedArrival: preview.timing.expectedArrival,
        connectingScheduledDeparture:
          preview.timing.connectingScheduledDeparture,
        elapsedSeconds,
        isLiveFeed: false,
      }),
    [activeScenario, preview, elapsedSeconds],
  );

  const alertFeed = useMemo(
    () => [...customAlerts, ...preview.alerts],
    [customAlerts, preview.alerts],
  );

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setJourney((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectBuffer = (bufferValue) => {
    setJourney((prev) => ({ ...prev, buffer: bufferValue }));
  };

  const handleSwitchScenario = (scenarioKey) => {
    const scenario = SAMPLE_SCENARIOS[scenarioKey];
    if (!scenario) return;

    setActiveScenarioKey(scenarioKey);
    setStressDelayMinutes(0);
    setElapsedSeconds(0);
    setCustomAlerts([]);
    setApiError('');

    setJourney((prev) => ({
      ...prev,
      firstTrain: scenario.presetJourney.firstTrain,
      secondTrain: scenario.presetJourney.secondTrain,
      station: scenario.presetJourney.station,
      buffer: scenario.presetJourney.buffer,
    }));
  };

  const handleQuickStart = (scenarioKey) => {
    handleSwitchScenario(scenarioKey);
    setActiveTab('overview');
    scrollToSection('monitor');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setApiError('');

      const nextPreview = await fetchConnectionPreview(journey, {
        scenarioKey: activeScenarioKey,
        extraDelayMinutes: stressDelayMinutes,
      });

      setPreview(nextPreview);
      setLastRefreshedAt(formatTimeNow());
      setActiveTab('overview');
      scrollToSection('monitor');
    } catch (error) {
      setApiError(error.message || 'Unable to assess connection.');
    }
  };

  const handleRefreshPreview = async () => {
    const nowTime = formatTimeNow();

    try {
      setApiError('');

      const nextPreview = await fetchConnectionPreview(journey, {
        scenarioKey: activeScenarioKey,
        extraDelayMinutes: stressDelayMinutes,
      });

      setPreview(nextPreview);
      setLastRefreshedAt(nowTime);

      setCustomAlerts((prev) => [
        {
          id: `sim-refresh-${Date.now()}`,
          time: nowTime,
          severity: nextPreview.riskStatus.key,
          type: 'Backend Refresh',
          message: `Risk recalculated (${nextPreview.riskStatus.label}). Data remains sample/simulated.`,
        },
        ...prev,
      ]);
    } catch (error) {
      setApiError(error.message || 'Unable to refresh connection data.');
    }
  };

  const handleTriggerTestAlert = () => {
    const nowMs = Date.now();
    const nowTime = formatTimeNow();

    const withinCooldown =
      cooldownState.lastSentMs > 0 &&
      nowMs - cooldownState.lastSentMs < COOLDOWN_WINDOW_MS;

    if (withinCooldown) {
      setCooldownState((prev) => ({
        ...prev,
        lastSuppressed: true,
        suppressedCount: prev.suppressedCount + 1,
      }));

      setCustomAlerts((prev) => [
        {
          id: `suppressed-${nowMs}`,
          time: nowTime,
          severity: 'unknown',
          type: 'Duplicate Suppressed',
          message: `Repeated ${preview.riskStatus.label} alert skipped during active notification cooldown window.`,
        },
        ...prev,
      ]);

      return;
    }

    setCooldownState((prev) => ({
      ...prev,
      lastSentMs: nowMs,
      lastTriggeredAt: nowTime,
      lastSuppressed: false,
    }));

    setCustomAlerts((prev) => [
      {
        id: `alert-${nowMs}`,
        time: nowTime,
        severity: preview.riskStatus.key,
        type: 'Test Alert Sent',
        message: `Simulated passenger alert created for ${journey.firstTrain} → ${journey.secondTrain} (${preview.riskStatus.label}).`,
      },
      ...prev,
    ]);
  };

  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-flow">
        <HeroSection onQuickStart={handleQuickStart} />

        <div className="page-container">
          <JourneyForm
            journey={journey}
            activeScenarioKey={activeScenarioKey}
            onFieldChange={handleFieldChange}
            onSelectBuffer={handleSelectBuffer}
            onApplyPreset={handleSwitchScenario}
            onSubmit={handleSubmit}
          />

          {apiError && (
            <div
              role="alert"
              style={{
                padding: '12px 16px',
                margin: '12px 0',
                borderRadius: '8px',
                background: '#FDECEC',
                color: '#9B1C1C',
              }}
            >
              Backend connection error: {apiError}
            </div>
          )}

          <ConnectionDashboard
            preview={preview}
            countdown={countdown}
            activeTab={activeTab}
            activeScenarioKey={activeScenarioKey}
            stressDelayMinutes={stressDelayMinutes}
            lastRefreshedAt={lastRefreshedAt}
            alertFeed={alertFeed}
            cooldownInfo={cooldownState}
            onSelectTab={setActiveTab}
            onSelectStressDelay={setStressDelayMinutes}
            onSwitchScenario={handleSwitchScenario}
            onRefreshPreview={handleRefreshPreview}
            onTriggerTestAlert={handleTriggerTestAlert}
            onEditJourney={() => scrollToSection('planner')}
          />

          <HowItWorks />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
