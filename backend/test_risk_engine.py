
from risk_engine import calculate_connection_risk

test_cases = [
    # Available minutes, buffer, expected status
    (31, 20, "Safe"),
    (21, 20, "At Risk"),
    (20, 20, "Critical"),
    (15, 20, "Critical"),
    (14, 20, "Likely Missed"),
    (0, 20, "Likely Missed"),
    (-5, 20, "Likely Missed"),
]

print("\n===== FOG MODE RISK ENGINE TESTS =====\n")

passed = 0

for available, buffer, expected in test_cases:
    result = calculate_connection_risk(
        available_minutes=available,
        transfer_buffer=buffer,
    )

    actual = result["status"]
    success = actual == expected

    if success:
        passed += 1

    print(
        f"Available: {available:>3} | "
        f"Buffer: {buffer:>2} | "
        f"Expected: {expected:<13} | "
        f"Actual: {actual:<13} | "
        f"{'PASS' if success else 'FAIL'}"
    )

# Data quality tests
quality_tests = [
    ("Missing data", {"data_available": False}, "Unknown"),
    ("Stale data", {"data_stale": True}, "Unknown"),
    ("Cancelled train", {"cancelled": True}, "Likely Missed"),
    ("Diverted train", {"diverted": True}, "Unknown"),
]

for name, options, expected in quality_tests:
    result = calculate_connection_risk(
        available_minutes=30,
        transfer_buffer=20,
        **options,
    )

    actual = result["status"]
    success = actual == expected

    if success:
        passed += 1

    print(
        f"{name:<18} | Expected: {expected:<13} | "
        f"Actual: {actual:<13} | "
        f"{'PASS' if success else 'FAIL'}"
    )

print(f"\n===== RESULT: {passed}/11 TESTS PASSED =====")
