import {
  Building2,
  Building,
  MonitorCog,
  Megaphone,
  Handshake,
  Landmark,
  Truck,
  Users,
  Cog,
  Cpu,
  HeartPulse,
  GraduationCap,
  Plane,
  Palette,
  PenTool,
  Sparkles,
  Leaf,
  FlaskConical,
  Shield,
  Wrench,
} from "lucide-react";

const icons = {
  construction: Building2,
  realEstate: Building,
  it: MonitorCog,
  marketing: Megaphone,
  sales: Handshake,
  finance: Landmark,
  logistics: Truck,
  hr: Users,
  mechanical: Cog,
  electronics: Cpu,
  health: HeartPulse,
  education: GraduationCap,
  hospitality: Plane,
  arts: Palette,
  design: PenTool,
  beauty: Sparkles,
  agriculture: Leaf,
  science: FlaskConical,
  government: Shield,
  skilledTrades: Wrench,
};

type Props = {
  name: keyof typeof icons;
  size?: number;
};

export default function CareerIcon({
  name,
  size = 20,
}: Props) {
  const Icon = icons[name];

  return <Icon size={size} strokeWidth={2} />;
}