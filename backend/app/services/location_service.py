def generate_google_maps_link(latitude: float, longitude: float) -> str:
    """
    Generates a Google Maps link for the given coordinates.
    """
    return f"https://www.google.com/maps/search/?api=1&query={latitude},{longitude}"
