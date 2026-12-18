
def calculate_connection_risk(
    available_minutes: int,
    transfer_buffer: int = 20,
    data_available: bool = True,
    data_stale: bool = False,
    cancelled: bool = False,
    diverted: bool = False,
):
    """
    Calculate train connection risk using available transfer time
    and the passenger's required transfer buffer.
    """

    # Confirmed cancellation takes priority over missing timetable data.
    if cancelled:
        return {
            "status": "Likely Missed",
            "margin_minutes": None,
            "available_minutes": available_minutes,
            "required_buffer_minutes": transfer_buffer,
            "reason": "The connecting train is cancelled."
        }

    if not data_available or data_stale or diverted:
        return {
            "status": "Unknown",
            "margin_minutes": None,
            "available_minutes": available_minutes,
            "required_buffer_minutes": transfer_buffer,
            "reason": "Reliable connection data is unavailable."
        }

    margin = available_minutes - transfer_buffer

    if available_minutes <= 0 or margin < -5:
        status = "Likely Missed"
    elif margin <= 0:
        status = "Critical"
    elif margin <= 10:
        status = "At Risk"
    else:
        status = "Safe"

    return {
        "status": status,
        "margin_minutes": margin,
        "available_minutes": available_minutes,
        "required_buffer_minutes": transfer_buffer,
        "reason": (
            f"{available_minutes} minutes available, "
            f"{transfer_buffer} minutes required. "
            f"Connection margin: {margin} minutes."
        )
    }
