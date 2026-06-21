'use client'
import * as React from 'react'
import { KpiCard } from '@/components/elysee/ui/kpi-card'
import { EyebrowLabel } from '@/components/elysee/ui/eyebrow-label'
import { AgentStatusChip } from '@/components/elysee/ui/agent-status-chip'
import { FindingItem } from '@/components/elysee/ui/finding-item'
import { SourceBadge } from '@/components/elysee/ui/source-badge'
import { SensitivitySlider } from '@/components/elysee/ui/sensitivity-slider'

export default function DesignSystemDemo() {
  const [sliderValue, setSliderValue] = React.useState(6.5)
  const [prevSliderValue, setPrevSliderValue] = React.useState(6.5)

  const handleSliderChange = (v: number) => {
    setPrevSliderValue(sliderValue)
    setSliderValue(v)
  }

  const sliderDelta = sliderValue - prevSliderValue

  return (
    <main
      className="flex-1 min-h-screen"
      style={{
        background: 'var(--bg-gradient, radial-gradient(ellipse at 80% 20%, rgba(99,102,241,0.08) 0%, #0B0E18 60%))',
        backgroundColor: 'var(--background)',
      }}
    >
      {/* ===== Header ===== */}
      <header
        className="border-b px-8 py-4 flex items-center justify-between"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }}
      >
        <div className="flex items-center gap-3">
          <span
            className="text-lg font-bold tracking-tight"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
          >
            ÉLYSÉE
          </span>
          <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
            Maison Design System v1.0
          </span>
        </div>
        <div className="flex items-center gap-2">
          <AgentStatusChip status="running" agentType="cos" label="CoS aktiv" />
          <AgentStatusChip status="done" agentType="dd" />
          <AgentStatusChip status="idle" agentType="scout" />
        </div>
      </header>

      <div className="px-8 py-10 max-w-7xl mx-auto space-y-16">

        {/* ===== Section 1: KPI Band — asymmetric layout ===== */}
        <section>
          <EyebrowLabel accent className="mb-4">Portfolio KPIs — Q2 2026</EyebrowLabel>

          {/* Asymmetric grid: hero card spans 2 columns, rest are 1 */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <KpiCard
              label="AUM Total"
              value="€ 2.47 Mrd"
              description="Assets under Management — alle Fonds"
              trend="up"
              trendValue="+12.3% YTD"
              className="col-span-2 md:col-span-2"
              style={{ animationDelay: '0ms' }}
            />
            <KpiCard
              label="IRR (10J)"
              value="18.4"
              unit="%"
              trend="up"
              trendValue="+1.2pp"
              style={{ animationDelay: '60ms' }}
            />
            <KpiCard
              label="Portfoliounternehmen"
              value="23"
              description="aktive Beteiligungen"
              trend="neutral"
              trendValue="stabil"
              style={{ animationDelay: '120ms' }}
            />
            <KpiCard
              label="DSCR"
              value="1.84"
              unit="x"
              trend="down"
              trendValue="-0.06x QoQ"
              style={{ animationDelay: '180ms' }}
            />
          </div>
        </section>

        {/* ===== Section 2: Source Badges ===== */}
        <section>
          <EyebrowLabel accent className="mb-4">Quellenbelege</EyebrowLabel>
          <div
            className="rounded-lg border p-6 space-y-4"
            style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
          >
            <p className="text-sm leading-relaxed" style={{ color: 'var(--foreground)' }}>
              Die Due-Diligence-Analyse basiert auf geprüften Unterlagen aus dem Datenraum.
              Der bereinigte EBITDA beträgt €12,4 Mio.
            </p>
            <div className="flex flex-wrap gap-2">
              <SourceBadge source="Jahresabschluss 2024" page={47} date="15.03.2025" />
              <SourceBadge source="Management-Präsentation" page={12} />
              <SourceBadge source="Bankauskunft Q1" date="April 2025" href="#" />
              <SourceBadge source="Wirtschaftsprüfung" page={3} date="28.02.2025" href="#" />
            </div>
          </div>
        </section>

        {/* ===== Section 3: Agent Status Chips ===== */}
        <section>
          <EyebrowLabel accent className="mb-4">Agenten-Status</EyebrowLabel>
          <div
            className="rounded-lg border p-6"
            style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col gap-2">
                <EyebrowLabel className="mb-1">CoS-Agent</EyebrowLabel>
                <AgentStatusChip status="running" agentType="cos" label="Strategieanalyse" />
              </div>
              <div className="flex flex-col gap-2">
                <EyebrowLabel className="mb-1">DD-Engine</EyebrowLabel>
                <AgentStatusChip status="done" agentType="dd" label="DD abgeschlossen" />
              </div>
              <div className="flex flex-col gap-2">
                <EyebrowLabel className="mb-1">SCOUT</EyebrowLabel>
                <AgentStatusChip status="idle" agentType="scout" />
              </div>
              <div className="flex flex-col gap-2">
                <EyebrowLabel className="mb-1">System</EyebrowLabel>
                <AgentStatusChip status="error" label="Verbindungsfehler" />
              </div>
            </div>
          </div>
        </section>

        {/* ===== Section 4: Sensitivity Slider ===== */}
        <section>
          <EyebrowLabel accent className="mb-4">Sensitivitätsanalyse</EyebrowLabel>
          <div
            className="rounded-lg border p-6 space-y-6 max-w-lg"
            style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
          >
            <SensitivitySlider
              label="EBITDA-Multiplikator (Base Case)"
              min={4}
              max={12}
              value={sliderValue}
              step={0.1}
              format={(v) => `${v.toFixed(1)}x`}
              onChange={handleSliderChange}
              delta={Math.abs(sliderDelta) >= 0.05 ? sliderDelta : undefined}
            />
            <SensitivitySlider
              label="Leverage (Net Debt / EBITDA)"
              min={1}
              max={8}
              value={3.2}
              step={0.1}
              format={(v) => `${v.toFixed(1)}x`}
              onChange={() => {}}
            />
            <SensitivitySlider
              label="Eigenkapitalrendite (IRR)"
              min={5}
              max={35}
              value={18.4}
              step={0.5}
              format={(v) => `${v.toFixed(1)}%`}
              onChange={() => {}}
            />
          </div>
        </section>

        {/* ===== Section 5: Finding Items ===== */}
        <section>
          <EyebrowLabel accent className="mb-4">Due Diligence — Findings</EyebrowLabel>
          <div className="space-y-3 max-w-3xl">
            <FindingItem
              id={1}
              severity="critical"
              title="Offene Steuerschulden Finanzamt München"
              description="Steuerrückstände in Höhe von €2,3 Mio. aus den Jahren 2021–2023 noch nicht beglichen. Einspruchsverfahren anhängig, Ausgang ungewiss."
              sourceRef="Quelle: Steuerberater-Auskunft, 14.06.2026, Anlage 7"
              author="M. Lefebvre"
              date="20.06.2026"
              onShowDocument={() => {}}
              onComment={() => {}}
            />
            <FindingItem
              id={2}
              severity="major"
              title="Kundenkonzentration Top-3 = 58% Umsatz"
              description="Die drei größten Kunden vereinen 58% des Jahresumsatzes. Kündigung eines Hauptkunden würde Umsatz um ca. 22% reduzieren."
              sourceRef="Quelle: CRM-Auswertung 2024, Seite 34"
              author="A. Schmidt"
              date="19.06.2026"
              onShowDocument={() => {}}
            />
            <FindingItem
              id={3}
              severity="minor"
              title="Veraltete IT-Infrastruktur"
              description="ERP-System stammt aus 2016, kein aktiver Wartungsvertrag. Migrationskosten auf SAP S/4HANA geschätzt €180k–€220k."
              author="IT-Audit"
              date="18.06.2026"
            />
            <FindingItem
              id={4}
              severity="positive"
              title="Starke Kundenbindung — NPS 71"
              description="Überdurchschnittlicher Net Promoter Score von 71 in der Branche (Branchenschnitt: 42). Zeigt solide operative Qualität."
              sourceRef="Quelle: Kundenbefragung Q1 2026, n=340"
              author="Ops-Team"
              date="17.06.2026"
              onComment={() => {}}
            />
          </div>
        </section>

        {/* ===== Footer ===== */}
        <footer
          className="border-t pt-8 pb-4"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <EyebrowLabel>Élysée Maison Design System v1.0 — CRM Portal Demo</EyebrowLabel>
            <div className="flex items-center gap-3 flex-wrap">
              <SourceBadge source="registry.json" date="2026-06-21" />
              <span
                className="text-xs"
                style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}
              >
                github.com/Sammoronda/elysee-design-system
              </span>
            </div>
          </div>
        </footer>

      </div>
    </main>
  )
}
