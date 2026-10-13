import {
  Activity,
  Bridge,
  Building2,
  FlaskConical,
  Fuel,
  Landmark,
  Pickaxe,
  TrainFront,
  Trophy,
  Zap,
  BrickWall,
  Droplet,
  Gauge,
  Monitor,
  Move,
  Router,
  Server,
  ShieldCheck,
  TriangleRight,
  Wind,
} from 'lucide-react'

// Landing-page icons by role, all from Lucide (lucide.dev). Swap an icon here,
// not at the call sites.
const ICONS = {
  sensor: Gauge,
  logger: Router,
  server: Server,
  screen: Monitor,
  shield: ShieldCheck,
  vibration: Activity,
  tilt: TriangleRight,
  deform: Move,
  concrete: BrickWall,
  air: Wind,
  water: Droplet,
  oil: Fuel,
  power: Zap,
  chemicals: FlaskConical,
  mining: Pickaxe,
  bridges: Bridge,
  transport: TrainFront,
  highrise: Building2,
  sport: Trophy,
  public: Landmark,
}

export default function Icon({ name, size = 24 }) {
  const Lucide = ICONS[name]
  return <Lucide size={size} strokeWidth={1.6} aria-hidden="true" />
}
