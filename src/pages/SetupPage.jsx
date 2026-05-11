import { useState, useRef } from 'react'
import { InvitationProvider, useInvitation } from '../context/InvitationContext'
import { getClients, addClient, deleteClient } from '../lib/clientRegistry'
import GuestListSection from '../components/GuestListSection'
import ImageUploader from '../components/ImageUploader'
import styles from './SetupPage.module.css'

// ── Outer shell: manages client registry, mounts provider per active client ──
export default function SetupPage() {
  const [clients, setClients] = useState(() => getClients())
  const [activeClientId, setActiveClientId] = useState(() => getClients()[0]?.id ?? null)
  const [showNewForm, setShowNewForm] = useState(false)
  const [newId, setNewId] = useState('')
  const [newName, setNewName] = useState('')
  const [newError, setNewError] = useState('')

  const refreshClients = () => {
    const list = getClients()
    setClients(list)
    return list
  }

  const handleCreate = () => {
    setNewError('')
    try {
      addClient({ id: newId.trim(), displayName: newName.trim() || newId.trim() })
      const list = refreshClients()
      setActiveClientId(newId.trim())
      setNewId('')
      setNewName('')
      setShowNewForm(false)
      // If this is the first client, make sure we switch to it
      if (list.length === 1) setActiveClientId(list[0].id)
    } catch (e) {
      setNewError(e.message)
    }
  }

  const handleDelete = () => {
    if (!activeClientId) return
    const client = clients.find((c) => c.id === activeClientId)
    if (!window.confirm(`Delete client "${client?.displayName}"? This cannot be undone.`)) return
    deleteClient(activeClientId)
    const list = refreshClients()
    setActiveClientId(list[0]?.id ?? null)
  }

  return (
    <div>
      {/* ── Client switcher bar ── */}
      <div className={styles.clientBar}>
        <div className={styles.clientBarInner}>
          <span className={styles.clientBarLabel}>Client:</span>
          <div className={styles.clientTabs}>
            {clients.map((c) => (
              <button
                key={c.id}
                className={`${styles.clientTab} ${activeClientId === c.id ? styles.clientTabActive : ''}`}
                onClick={() => setActiveClientId(c.id)}
              >
                {c.displayName}
              </button>
            ))}
          </div>
          <button className={styles.newClientBtn} onClick={() => setShowNewForm((v) => !v)}>
            + New Client
          </button>
        </div>

        {showNewForm && (
          <div className={styles.newClientForm}>
            <div className={styles.newClientFields}>
              <div>
                <label>Client ID <span className={styles.fieldHint}>(URL slug, e.g. sokha-dara)</span></label>
                <input
                  type="text"
                  value={newId}
                  onChange={(e) => setNewId(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                  placeholder="sokha-dara"
                />
              </div>
              <div>
                <label>Display Name <span className={styles.fieldHint}>(shown in switcher)</span></label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Sokha & Dara"
                />
              </div>
            </div>
            {newError && <p className={styles.newClientError}>{newError}</p>}
            <div className={styles.newClientActions}>
              <button className={styles.createBtn} onClick={handleCreate}>Create</button>
              <button className={styles.cancelBtn} onClick={() => { setShowNewForm(false); setNewError('') }}>Cancel</button>
            </div>
          </div>
        )}
      </div>

      {/* ── Content ── */}
      {activeClientId ? (
        <InvitationProvider key={activeClientId} clientId={activeClientId}>
          <SetupPageContent
            clientId={activeClientId}
            clientDisplayName={clients.find((c) => c.id === activeClientId)?.displayName}
            onDeleteClient={handleDelete}
          />
        </InvitationProvider>
      ) : (
        <div className={styles.emptyState}>
          <p>No clients yet.</p>
          <p>Click <strong>+ New Client</strong> above to create your first invitation.</p>
        </div>
      )}
    </div>
  )
}

// ── Inner content: consumes InvitationProvider ──
function SetupPageContent({ clientId, clientDisplayName, onDeleteClient }) {
  const { data, update, broadcastUpdate } = useInvitation()
  const [copied, setCopied] = useState(false)
  const [updated, setUpdated] = useState(false)
  const [activeSection, setActiveSection] = useState('event')
  const previewCoverRef = useRef(null)

  const previewUrl = `${window.location.origin}/invite/${clientId}?guest=Preview+Guest`
  const openPreview = () => {
    window.open(previewUrl, '_blank')
    setTimeout(() => broadcastUpdate(), 1000)
  }
  const copyPreview = () => {
    navigator.clipboard.writeText(previewUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  const handleUpdate = () => {
    broadcastUpdate()
    setUpdated(true)
    setTimeout(() => setUpdated(false), 2000)
  }

  const sections = [
    { id: 'event',    label: '1. Event Details' },
    { id: 'cover',    label: '2. Cover & Labels' },
    { id: 'location', label: '3. Venue & Location' },
    { id: 'footer',   label: '4. Footer' },
    { id: 'guests',   label: '5. Guest List' },
    { id: 'images',   label: '6. Images' },
  ]

  return (
    <div className={styles.layout}>
      {/* ── Sidebar ── */}
      <aside className={styles.sidebar}>
        <div className={styles.logo}>{clientDisplayName || 'E-Invite Builder'}</div>
        <nav>
          {sections.map((s) => (
            <button
              key={s.id}
              className={`${styles.navBtn} ${activeSection === s.id ? styles.active : ''}`}
              onClick={() => setActiveSection(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <div className={styles.sideActions}>
          <button className={styles.updateBtn} onClick={handleUpdate}>
            {updated ? '✓ Updated!' : 'Update Preview'}
          </button>
          <button className={styles.previewBtn} onClick={openPreview}>Preview Invite</button>
          <button className={styles.copyBtn} onClick={copyPreview}>
            {copied ? 'Copied!' : 'Copy Preview Link'}
          </button>
          <a
            href={`/rsvp-report/${clientId}`}
            target="_blank"
            rel="noreferrer"
            className={styles.reportBtn}
          >
            View RSVP Report
          </a>
          <button className={styles.deleteClientBtn} onClick={onDeleteClient}>
            Delete Client
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className={styles.main}>
        <div className={styles.header}>
          <h1>{sections.find((s) => s.id === activeSection)?.label}</h1>
          <span className={styles.clientBadge}>{clientId}</span>
        </div>

        <div className={styles.content}>

          {/* 1. Event Details */}
          {activeSection === 'event' && (
            <Section>
              <Field label="Event Date">
                <input
                  type="date"
                  value={data.eventDate}
                  onChange={(e) => update({ eventDate: e.target.value })}
                />
              </Field>
              <Field label="Event Time">
                <input
                  type="time"
                  value={data.eventTime}
                  onChange={(e) => update({ eventTime: e.target.value })}
                />
              </Field>
              <Field
                label="Background Music"
                hint='Path to MP3 in public/images/, e.g. /images/song.mp3. Place the file there first.'
              >
                <input
                  type="text"
                  value={data.songSrc}
                  onChange={(e) => update({ songSrc: e.target.value })}
                  placeholder="/images/song.mp3"
                />
              </Field>
              <Field
                label="Google Apps Script URL"
                hint="Paste your deployed Apps Script web app URL here. RSVP responses will be sent to this client's Google Sheet."
              >
                <input
                  type="text"
                  value={data.appsScriptUrl}
                  onChange={(e) => update({ appsScriptUrl: e.target.value })}
                  placeholder="https://script.google.com/macros/s/..."
                />
              </Field>
            </Section>
          )}

          {/* 2. Cover & Labels */}
          {activeSection === 'cover' && (
            <Section>
              <Field label="Invitation Title" hint="Shown at the top of the invitation body">
                <input
                  type="text"
                  value={data.eventTitle}
                  onChange={(e) => update({ eventTitle: e.target.value })}
                  placeholder="e.g. The Wedding of Aryan & Sofia"
                />
              </Field>
              <p className={styles.hint} style={{ marginTop: 8 }}>
                To change the guest name or OPEN button position, font, color, or size — edit the constants at the top of <code>src/pages/InvitePage.jsx</code>.
              </p>
            </Section>
          )}

          {/* 3. Venue & Location */}
          {activeSection === 'location' && (
            <Section>
              <Field label="Venue Name">
                <input
                  type="text"
                  value={data.locationName}
                  onChange={(e) => update({ locationName: e.target.value })}
                  placeholder="e.g. Grand Ballroom, The Heritage Hotel"
                />
              </Field>
              <Field label="Address">
                <input
                  type="text"
                  value={data.locationAddress}
                  onChange={(e) => update({ locationAddress: e.target.value })}
                  placeholder="Full address"
                />
              </Field>
              <Field
                label="Google Maps Embed URL"
                hint='Google Maps → Share → Embed a map → copy the src="..." URL'
              >
                <input
                  type="text"
                  value={data.locationMapUrl}
                  onChange={(e) => {
                    const val = e.target.value
                    const match = val.match(/src="([^"]+)"/)
                    update({ locationMapUrl: match ? match[1] : val })
                  }}
                  placeholder="https://www.google.com/maps/embed?pb=..."
                />
              </Field>
            </Section>
          )}

          {/* 4. Footer */}
          {activeSection === 'footer' && (
            <Section>
              <Field label="Footer Text">
                <input
                  type="text"
                  value={data.footerText}
                  onChange={(e) => update({ footerText: e.target.value })}
                  placeholder="e.g. With love, Aryan & Sofia • December 2025"
                />
              </Field>
            </Section>
          )}

          {/* 5. Guest List */}
          {activeSection === 'guests' && <GuestListSection clientId={clientId} />}

          {/* 6. Images */}
          {activeSection === 'images' && (
            <Section>
              <p style={{ fontSize: '13px', color: '#888', marginTop: -8 }}>
                Upload to replace each image. Leave empty to use the default from <code>public/images/</code>.
              </p>
              <div className={styles.imagesGrid}>
                {[
                  { key: 'cover',      label: 'Cover',          hint: 'cover.jpg — full-screen cover photo' },
                  { key: 'couple1',    label: 'Couple Photo 1', hint: 'couple1.jpg' },
                  { key: 'couple2',    label: 'Couple Photo 2', hint: 'couple2.jpg' },
                  { key: 'couple3',    label: 'Couple Photo 3', hint: 'couple3.jpg' },
                  { key: 'bodyDesign', label: 'Body Design',    hint: 'body-design.jpg — decorative banner' },
                  { key: 'details',    label: 'Details',        hint: 'details.jpg — event details image' },
                  { key: 'agenda',     label: 'Agenda',         hint: 'agenda.jpg — full-width agenda image' },
                  { key: 'venue',      label: 'Venue Photo',    hint: 'venue.jpg' },
                  { key: 'qr',         label: 'QR Code',        hint: 'qr.png — directions QR code' },
                ].map(({ key, label, hint }) => (
                  <ImageUploader
                    key={key}
                    label={label}
                    hint={hint}
                    value={data.images?.[key] ?? null}
                    onChange={(val) => update({ images: { ...data.images, [key]: val } })}
                  />
                ))}
              </div>
            </Section>
          )}
        </div>
      </main>

      {/* ── Cover Preview Panel ── */}
      <aside className={styles.previewPanel}>
        <p className={styles.previewTitle}>Cover Preview</p>
        <div className={styles.previewCoverWrapper}>
          <div className={styles.previewCover} ref={previewCoverRef}>
            <img
              src={data.images?.cover || '/images/cover.jpg'}
              alt="cover preview"
              className={styles.previewCoverImg}
              onError={(e) => { e.target.style.display = 'none' }}
            />
            <div
              className={styles.previewGuestName}
              style={{ top: '83%', left: '50%', color: '#ffffff', textShadow: '0 1px 6px #000000' }}
            >
              Guest Name
            </div>
            <div
              className={styles.previewOpenBtn}
              style={{ top: '88%', left: '50%', color: '#ffffff' }}
            >
              OPEN
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}

function Section({ children }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>{children}</div>
}

function Field({ label, hint, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && (
        <label style={{ fontWeight: 700, fontSize: '14px', color: '#555', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {label}
        </label>
      )}
      {hint && <p style={{ fontSize: '12px', color: '#888' }}>{hint}</p>}
      {children}
    </div>
  )
}
