type FlightReport = {
    [flightId: string]: {
        [key: string]: string
    }
}

const STORAGE_KEY = 'flightReports'

export function saveFlightData(flightId: string, key: string, text: string): void {
    const raw = localStorage.getItem(STORAGE_KEY)
    const reports: FlightReport = raw ? JSON.parse(raw) : {}

    if (!reports[flightId]) reports[flightId] = {}
    reports[flightId][key] = text

    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports))
}

export function getFlightData(flightId: string, key?: string): string | Record<string, string> | null {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const reports: FlightReport = JSON.parse(raw)
    if (!reports[flightId]) return null

    return key ? reports[flightId][key] || null : reports[flightId]
}

export function clearFlightData(flightId?: string): void {
    if (!flightId) {
        localStorage.removeItem(STORAGE_KEY)
        return
    }

    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return

    const reports: FlightReport = JSON.parse(raw)
    delete reports[flightId]

    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports))
}

function loadReports(): FlightReport {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
}

function saveReports(reports: FlightReport): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports))
}

// ✅ Create an empty flight entry
export function createFlight(flightId: string): void {
    const reports = loadReports()
    if (!reports[flightId]) {
        reports[flightId] = {}
        saveReports(reports)
    }
}

// ✅ List all flight IDs
export function listFlights(): string[] {
    const reports = loadReports()
    return Object.keys(reports)
}

// ✅ Delete a flight
export function deleteFlight(flightId: string): void {
    const reports = loadReports()
    delete reports[flightId]
    saveReports(reports)
}

// ✅ Delete all flights
export function clearAllFlights(): void {
    localStorage.removeItem(STORAGE_KEY)
}