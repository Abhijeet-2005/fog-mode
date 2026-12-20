# Fog Mode

**A train connection risk assessment prototype that helps passengers
understand whether they have enough time to catch a connecting train.**

[Live Demo](https://fog-mode-zeta.vercel.app) · [GitHub
Repository](https://github.com/Abhijeet-2005/fog-mode)

> **Prototype status:** Fog Mode currently uses simulated railway
> journey scenarios. It does not connect to a live railway data feed and
> should not be used for real-world travel decisions.

## Overview

Missing a connecting train can disrupt an entire journey. Fog Mode
demonstrates how a passenger's available transfer time can be compared
with a required transfer buffer to estimate connection risk.

Users enter their inbound train, connecting train, interchange station,
journey date, and preferred transfer buffer. The application then
presents a connection assessment and supporting journey information.

## Key Features

-   Journey input for inbound and connecting train details.
-   Interchange station and journey date selection.
-   Transfer buffer options.
-   Connection risk categories:
    -   **Safe**
    -   **At Risk**
    -   **Critical**
    -   **Likely Missed**
    -   **Unknown** for missing or stale information
-   Connection overview with expected arrival, connecting departure,
    countdown, and transfer margin.
-   Sample scenarios for demonstrating different outcomes.

## How Risk Is Assessed

Fog Mode compares the available transfer time with the selected transfer
buffer:

`Transfer margin = Available transfer time - Required transfer buffer`

The prototype uses rule-based thresholds to classify the scenario.
Missing, stale, cancelled, or diverted information is handled separately
so the application does not present an unsupported confident prediction.

The exact outcome depends on the scenario and data flags supplied to the
risk engine.

## Technology Stack

**Frontend** - React - Vite - JavaScript

**Backend and risk calculation** - Python - FastAPI - Rule-based risk
engine

**AWS** - Amazon API Gateway (HTTP API) - AWS Lambda

**Deployment** - Vercel (frontend)

## Architecture

``` text
User
 |
 v
React + Vite frontend
 |
 | POST /calculate-risk
 v
Amazon API Gateway
 |
 v
AWS Lambda
 |
 v
Risk calculation
 |
 v
JSON response to frontend
```

The deployed prototype uses an API Gateway endpoint connected to the
`fog-mode-risk-engine` Lambda function. The API processes sample
scenario inputs and returns a risk result. Railway journey inputs and
timing scenarios are simulated; this is not a live railway integration.

## AWS Usage

-   **Amazon API Gateway:** Exposes the HTTP `POST /calculate-risk`
    endpoint and receives risk calculation requests from the frontend.
-   **AWS Lambda:** Runs the risk calculation logic and returns a JSON
    response containing the status, transfer margin, available time,
    required buffer, and explanation.

No other AWS services are claimed as part of the current implementation.

## Run the Frontend Locally

1.  Clone the repository:

    ``` bash
    git clone https://github.com/Abhijeet-2005/fog-mode.git
    cd fog-mode
    ```

2.  Open the frontend directory:

    ``` bash
    cd frontend
    ```

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Create a `.env` file in the `frontend` directory:

    ``` env
    VITE_API_BASE_URL=https://uwr0ot5qek.execute-api.ap-south-1.amazonaws.com
    ```

    This configures the frontend to call the deployed API Gateway
    endpoint. Do not commit credentials or private keys to the
    repository.

5.  Start the development server:

    ``` bash
    npm run dev
    ```

6.  Open the local URL printed by Vite in your terminal.

## Backend

The repository also contains a Python FastAPI backend under `backend/`.
The deployed demo's AWS request path uses API Gateway and Lambda. The
local FastAPI backend is a separate development component.

To run the local backend, install the Python dependencies used by the
project and start the FastAPI application with Uvicorn from the backend
directory:

``` bash
uvicorn main:app --reload
```

## Testing

The repository includes a risk-engine scenario script:

``` bash
python backend/test_risk_engine.py
```

This script prints scenario checks. It is not a pytest test suite.

The frontend production build can be checked from the frontend
directory:

``` bash
npm run build
```

## Current Limitations

-   Uses simulated railway journey data and sample scenarios.
-   Does not consume live train location, delay, cancellation, or
    platform feeds.
-   Results are demonstrations of a prototype risk assessment, not
    operational travel advice.
-   Accuracy depends on the input data and transfer-buffer assumptions.

## Future Improvements

-   Integrate reliable, authorized live railway data sources.
-   Improve station-specific transfer-time and platform-change
    modelling.
-   Add data freshness indicators and stronger monitoring.
-   Expand automated tests for risk scenarios.
-   Improve accessibility and mobile usability.

## Project Information

-   **Project:** Fog Mode
-   **Developer:** Abhijeet Zingare
-   **Hackathon:** Winter Hacks 2026
-   **Live Demo:** https://fog-mode-zeta.vercel.app
-   **Repository:** https://github.com/Abhijeet-2005/fog-mode

------------------------------------------------------------------------

Built as a prototype for Winter Hacks 2026.
