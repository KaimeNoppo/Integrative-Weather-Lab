# Integrative Weather Lab

- **Name:** MAGANTE CLARENCE ONDEZ
- **Section:** LFCA322E019
- **Description:** A lightweight weather dashboard client that fetches live meteorological data from the Open-Meteo REST API and handles errors gracefully.

## Post-Lab Analysis Questions

1. **Control Flow Analysis:**
   - **`fetch()`:** Web **API** (built into the browser). _My code_ controls the execution flow by calling `fetch()` when the button is clicked and deciding how to handle the returned Promise.
   - **CSS styling approach/utility:** **Library** (or stylesheet). _My code_ controls the flow by choosing which styles or classes to apply to HTML elements.
   - **Open-Meteo service:** External **REST API**. _My code_ controls the flow by initiating HTTP GET requests; the server simply returns the requested JSON data.
   - _(None of these are a **framework**, because a framework uses inversion of control—calling your code rather than you calling it.)_

2. **Statelessness in REST:**
   The Open-Meteo GET request is stateless because the server does not remember any previous requests or client session history. Every request must be completely self-contained, so the client must include all required details every time—specifically the HTTP method (`GET`), endpoint URL, and query parameters (`latitude`, `longitude`, and `current_weather=true`).

3. **Version Control Hygiene:**
   Isolating changes in `feat/weather-api-integration` keeps the `main` branch stable and working while new code is being developed. Merging through a Pull Request lets teammates review the diff, check for bugs, and resolve conflicts before the changes affect everyone else's codebase.
