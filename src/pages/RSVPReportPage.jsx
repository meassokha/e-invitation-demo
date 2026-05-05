import { useState, useEffect, useCallback } from "react"
import { APPS_SCRIPT_URL } from "../config/appsScript"
import styles from "./RSVPReportPage.module.css"

export default function RSVPReportPage() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [lastFetched, setLastFetched] = useState(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError("")
    try {
      const res = await fetch(`${APPS_SCRIPT_URL}?action=report`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = await res.json()
      if (json.error) throw new Error(json.error)
      setRows(json.data || [])
      setLastFetched(new Date())
    } catch (err) {
      setError("Failed to load data. Check that your Apps Script URL is correct and the script is deployed.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const attending = rows.filter((r) => r.attendance === "yes").length
  const declined = rows.filter((r) => r.attendance === "no").length

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>RSVP Report</h1>
          {lastFetched && (
            <p className={styles.lastFetched}>
              Last updated: {lastFetched.toLocaleTimeString()}
            </p>
          )}
        </div>
        <button className={styles.refreshBtn} onClick={fetchData} disabled={loading}>
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {error && <div className={styles.errorBox}>{error}</div>}

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span className={styles.statNum}>{rows.length}</span>
          <span className={styles.statLabel}>Total Responses</span>
        </div>
        <div className={`${styles.statCard} ${styles.statGreen}`}>
          <span className={styles.statNum}>{attending}</span>
          <span className={styles.statLabel}>Attending</span>
        </div>
        <div className={`${styles.statCard} ${styles.statRed}`}>
          <span className={styles.statNum}>{declined}</span>
          <span className={styles.statLabel}>Declined</span>
        </div>
      </div>

      {!loading && rows.length === 0 && !error && (
        <p className={styles.empty}>No responses yet.</p>
      )}

      {rows.length > 0 && (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Guest Param</th>
                <th>Attendance</th>
                <th>Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{row.name}</td>
                  <td className={styles.muted}>{row.guestParam}</td>
                  <td>
                    <span className={row.attendance === "yes" ? styles.badgeYes : styles.badgeNo}>
                      {row.attendance === "yes" ? "Attending" : "Declined"}
                    </span>
                  </td>
                  <td className={styles.muted}>
                    {row.timestamp ? new Date(row.timestamp).toLocaleString() : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
