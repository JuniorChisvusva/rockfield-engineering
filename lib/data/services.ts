import {
  Cpu,
  HardHat,
  Wrench,
  Zap,
  Boxes,
  Warehouse,
  Truck,
  Cable,
  MoveRight,
  ScanSearch,
  Hammer,
  LifeBuoy,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
};

export const services: Service[] = [
  { title: "Industrial Equipment Supply", description: "Professional supply and support for industrial teams that need dependable performance.", icon: Warehouse },
  { title: "Machine Parts Supply", description: "Professional supply and support for industrial teams that need dependable performance.", icon: Boxes },
  { title: "Equipment Repairs", description: "Professional supply and support for industrial teams that need dependable performance.", icon: Wrench },
  { title: "Reconditioning", description: "Professional supply and support for industrial teams that need dependable performance.", icon: HardHat },
  { title: "Maintenance", description: "Professional supply and support for industrial teams that need dependable performance.", icon: Cpu },
  { title: "Rigging Solutions", description: "Professional supply and support for industrial teams that need dependable performance.", icon: MoveRight },
  { title: "Forklift Sales", description: "Professional supply and support for industrial teams that need dependable performance.", icon: Truck },
  { title: "Forklift Repairs", description: "Professional supply and support for industrial teams that need dependable performance.", icon: Hammer },
  { title: "Electric Hoists", description: "Professional supply and support for industrial teams that need dependable performance.", icon: Cable },
  { title: "Lifting Equipment", description: "Professional supply and support for industrial teams that need dependable performance.", icon: Zap },
  { title: "Custom Engineering", description: "Professional supply and support for industrial teams that need dependable performance.", icon: ScanSearch },
  { title: "Technical Support", description: "Professional supply and support for industrial teams that need dependable performance.", icon: LifeBuoy },
];
