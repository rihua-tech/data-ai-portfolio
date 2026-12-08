import type { ComponentType, ReactNode } from "react"
import {
  Archive,
  Boxes,
  CalendarClock,
  ChartColumn,
  Container,
  Cpu,
  Database,
  Globe,
  HardDrive,
  type LucideProps,
  Plane,
  ScrollText,
  Workflow,
} from "lucide-react"
import type { FoundationFlowFigureKey } from "@/data/projects"
import { cn } from "@/lib/utils"

/*
 * Compact, code-rendered architecture flow figures for the homepage
 * "Data & Cloud Foundations" cards. The palette, typography, and node styling
 * mirror the CivicLens "Grounded RAG Workflow" card figure
 * (public/projects/featured-covers/civiclens-rag-architecture-simplified.svg).
 * Every component shown is documented in the corresponding GitHub repository.
 */

const SANS =
  "Geist, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif"

const COLORS = {
  bgTop: "#0a1726",
  bgBottom: "#07111d",
  node: "#0c1828",
  nodeStroke: "#22344a",
  arrow: "#5b708a",
  teal: "#00b69b",
  blue: "#29a1c1",
  amber: "#d08b2a",
  text: "#ebeff4",
  muted: "#b5bfcb",
  caption: "#8893a2",
} as const

type Accent = "teal" | "blue"

function FigureFrame({
  id,
  title,
  desc,
  heading,
  caption,
  className,
  children,
}: {
  id: string
  title: string
  desc: string
  heading: string
  caption: string
  className?: string
  children: ReactNode
}) {
  return (
    <svg
      viewBox="0 0 720 300"
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
      preserveAspectRatio="xMidYMid meet"
      className={cn("block size-full", className)}
    >
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{desc}</desc>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={COLORS.bgTop} />
          <stop offset="1" stopColor={COLORS.bgBottom} />
        </linearGradient>
        <marker
          id={`${id}-arrow`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path
            d="M1 1.2 L8.8 5 L1 8.8"
            fill="none"
            stroke={COLORS.arrow}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>
      <rect width="720" height="300" fill={`url(#${id}-bg)`} />
      <text x="28" y="46" fontFamily={SANS} fontSize="24" fontWeight="600" fill={COLORS.text}>
        {heading}
      </text>
      {children}
      <text x="28" y="282" fontFamily={SANS} fontSize="14.5" fill={COLORS.caption}>
        {caption}
      </text>
    </svg>
  )
}

function FlowNode({
  x,
  y,
  width,
  height,
  icon: Icon,
  label,
  sublabel,
  accent = "teal",
  planned = false,
}: {
  x: number
  y: number
  width: number
  height: number
  icon: ComponentType<LucideProps>
  label: string
  sublabel: string
  accent?: Accent
  planned?: boolean
}) {
  const accentColor = planned ? COLORS.arrow : COLORS[accent]
  const iconSize = 22
  const iconY = y + (height - iconSize) / 2

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="10"
        fill={COLORS.node}
        stroke={planned ? COLORS.arrow : COLORS.nodeStroke}
        strokeWidth="1.2"
        strokeDasharray={planned ? "5 4" : undefined}
      />
      {!planned && (
        <path
          d={`M${x + 10} ${y + 1.2}H${x + width - 10}`}
          stroke={accentColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
      <Icon
        x={x + 13}
        y={iconY}
        width={iconSize}
        height={iconSize}
        color={accentColor}
        strokeWidth={2}
        aria-hidden="true"
      />
      <text
        x={x + 44}
        y={y + height / 2 - 3}
        fontFamily={SANS}
        fontSize="15.5"
        fontWeight="600"
        fill={planned ? COLORS.muted : COLORS.text}
      >
        {label}
      </text>
      <text x={x + 44} y={y + height / 2 + 15} fontFamily={SANS} fontSize="12.5" fill={COLORS.muted}>
        {sublabel}
      </text>
    </g>
  )
}

function Arrow({ id, d }: { id: string; d: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={COLORS.arrow}
      strokeWidth="2"
      strokeLinejoin="round"
      markerEnd={`url(#${id}-arrow)`}
    />
  )
}

function MedallionChip({ x, y, label, color }: { x: number; y: number; label: string; color: string }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="62"
        height="22"
        rx="6"
        fill={color}
        fillOpacity="0.14"
        stroke={color}
        strokeOpacity="0.7"
        strokeWidth="1"
      />
      <text
        x={x + 31}
        y={y + 15.5}
        fontFamily={SANS}
        fontSize="12.5"
        fontWeight="600"
        fill={COLORS.text}
        textAnchor="middle"
      >
        {label}
      </text>
    </g>
  )
}

function Nyc311LakehouseFigure({ className }: { className?: string }) {
  const id = "nyc311-flow"

  return (
    <FigureFrame
      id={id}
      className={className}
      title="NYC 311 lakehouse architecture flow (simplified)"
      desc="NYC 311 API data is extracted by an Azure Data Factory pipeline and landed as raw JSON in ADLS Gen2. Data Factory hands off to Databricks, where PySpark notebooks build Delta Lake bronze, silver, and gold tables stored in ADLS. Power BI is shown as a planned downstream consumer of the gold marts."
      heading="Azure Medallion Lakehouse"
      caption="Cloud-proven Azure path · Delta tables stored in ADLS · Power BI planned"
    >
      <FlowNode x={28} y={68} width={196} height={62} icon={Globe} label="NYC 311 API" sublabel="Open data REST source" accent="blue" />
      <FlowNode x={262} y={68} width={196} height={62} icon={Workflow} label="Data Factory" sublabel="Raw landing + handoff" />
      <FlowNode x={496} y={68} width={196} height={62} icon={HardDrive} label="ADLS Gen2" sublabel="Raw JSON landing zone" accent="blue" />

      <FlowNode x={28} y={174} width={170} height={62} icon={Cpu} label="Databricks" sublabel="PySpark notebooks" />

      <g>
        <rect x={232} y={174} width={270} height={62} rx="10" fill={COLORS.node} stroke={COLORS.nodeStroke} strokeWidth="1.2" />
        <path d="M242 175.2H492" stroke={COLORS.blue} strokeWidth="2.4" strokeLinecap="round" />
        <text x={246} y={197} fontFamily={SANS} fontSize="13" fontWeight="600" fill={COLORS.muted}>
          Delta Lake
        </text>
        <MedallionChip x={246} y={204} label="Bronze" color="#b9773a" />
        <MedallionChip x={326} y={204} label="Silver" color="#9fb0c3" />
        <MedallionChip x={406} y={204} label="Gold" color="#d9a45c" />
        <path d="M309 215H322" stroke={COLORS.arrow} strokeWidth="1.6" markerEnd={`url(#${id}-arrow)`} />
        <path d="M389 215H402" stroke={COLORS.arrow} strokeWidth="1.6" markerEnd={`url(#${id}-arrow)`} />
      </g>

      <FlowNode x={536} y={174} width={156} height={62} icon={ChartColumn} label="Power BI" sublabel="Planned consumer" planned />

      <Arrow id={id} d="M224 99H258" />
      <Arrow id={id} d="M458 99H492" />
      <Arrow id={id} d="M594 130V152H113V170" />
      <Arrow id={id} d="M198 205H228" />
      <Arrow id={id} d="M502 205H532" />
    </FigureFrame>
  )
}

function CloudFlightFareFigure({ className }: { className?: string }) {
  const id = "flight-fare-flow"

  return (
    <FigureFrame
      id={id}
      className={className}
      title="Cloud Flight Fare Pipeline architecture flow (simplified)"
      desc="EventBridge Scheduler triggers an ECS Fargate task that runs a Docker batch container. Inside the task, flight fare data is ingested from the Flight API to S3 Bronze, loaded into Redshift Serverless, and modeled with dbt staging and mart models. Run logs are written to CloudWatch Logs."
      heading="Scheduled AWS Batch Pipeline"
      caption="Cloud-proven AWS path · recurring schedule disabled after proof"
    >
      <FlowNode x={28} y={66} width={196} height={58} icon={CalendarClock} label="EventBridge" sublabel="Scheduler trigger" accent="blue" />
      <FlowNode x={262} y={66} width={196} height={58} icon={Container} label="ECS / Fargate" sublabel="Docker batch task" />
      <FlowNode x={496} y={66} width={196} height={58} icon={ScrollText} label="CloudWatch" sublabel="Batch run logs" accent="blue" />

      <rect
        x={28}
        y={150}
        width={664}
        height={100}
        rx="12"
        fill="none"
        stroke={COLORS.nodeStroke}
        strokeWidth="1.2"
        strokeDasharray="6 5"
      />
      <text x={42} y={168} fontFamily={SANS} fontSize="12.5" fontWeight="500" fill={COLORS.caption}>
        Runs inside the Fargate task
      </text>

      <FlowNode x={40} y={178} width={139} height={58} icon={Plane} label="Flight API" sublabel="Fare ingestion" accent="blue" />
      <FlowNode x={207} y={178} width={139} height={58} icon={Archive} label="S3" sublabel="Bronze CSV" />
      <FlowNode x={374} y={178} width={139} height={58} icon={Database} label="Redshift" sublabel="Serverless" accent="blue" />
      <FlowNode x={541} y={178} width={139} height={58} icon={Boxes} label="dbt" sublabel="Staging · marts" />

      <Arrow id={id} d="M224 95H258" />
      <Arrow id={id} d="M458 95H492" />
      <Arrow id={id} d="M360 124V146" />
      <Arrow id={id} d="M179 207H203" />
      <Arrow id={id} d="M346 207H370" />
      <Arrow id={id} d="M513 207H537" />
    </FigureFrame>
  )
}

export function FoundationFlowFigure({
  figure,
  className,
}: {
  figure: FoundationFlowFigureKey
  className?: string
}) {
  if (figure === "nyc311-lakehouse") {
    return <Nyc311LakehouseFigure className={className} />
  }

  return <CloudFlightFareFigure className={className} />
}
