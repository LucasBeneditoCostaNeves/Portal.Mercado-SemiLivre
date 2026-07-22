import type { SVGProps } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  Footprints,
  Headphones,
  Heart,
  HeartOff,
  Laptop,
  Loader2,
  Lock,
  LogOut,
  MapPin,
  MapPinOff,
  Package,
  Plus,
  RefreshCw,
  SearchX,
  ShieldCheck,
  Shirt,
  ShoppingCart,
  SlidersHorizontal,
  Smartphone,
  Sofa,
  Sparkles,
  Star,
  StarHalf,
  Tag,
  Ticket,
  Trash2,
  Truck,
  TriangleAlert,
  Tv,
  User,
  UserCircle,
  Volleyball,
  WifiOff,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const ICONS = {
  'adjustments-horizontal': SlidersHorizontal,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'ball-football': Volleyball,
  bike: Bike,
  camera: Camera,
  check: Check,
  'circle-check': CheckCircle2,
  'circle-check-filled': CheckCircle2,
  'chevron-down': ChevronDown,
  'chevron-right': ChevronRight,
  clock: Clock,
  'credit-card': CreditCard,
  'device-laptop': Laptop,
  'device-mobile': Smartphone,
  'device-tv': Tv,
  'exclamation-mark': TriangleAlert,
  headphones: Headphones,
  heart: Heart,
  'heart-off': HeartOff,
  ironing: Shirt,
  'loader-2': Loader2,
  lock: Lock,
  logout: LogOut,
  'map-pin': MapPin,
  'map-pin-off': MapPinOff,
  package: Package,
  plus: Plus,
  refresh: RefreshCw,
  'search-off': SearchX,
  'shield-check': ShieldCheck,
  shirt: Shirt,
  shoe: Footprints,
  'shopping-cart': ShoppingCart,
  'shopping-cart-off': ShoppingCart,
  sofa: Sofa,
  sparkles: Sparkles,
  star: Star,
  'star-filled': Star,
  'star-half': StarHalf,
  tag: Tag,
  ticket: Ticket,
  tool: Wrench,
  trash: Trash2,
  truck: Truck,
  'truck-delivery': Truck,
  user: User,
  'user-circle': UserCircle,
  'wifi-off': WifiOff,
  x: X,
  bolt: Zap,
} as const satisfies Record<string, LucideIcon>

export type IconName = keyof typeof ICONS

export function isIconName(name: string): name is IconName {
  return name in ICONS
}

const SIZE_CLASS_TO_PX: Record<string, number> = {
  'text-[10px]': 10,
  'text-xs': 12,
  'text-sm': 14,
  'text-base': 16,
  'text-lg': 18,
  'text-xl': 20,
  'text-2xl': 24,
  'text-4xl': 36,
  'text-5xl': 48,
}

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName
  size?: number
}

export function Icon({
  name,
  className = '',
  size,
  strokeWidth = 2,
  'aria-hidden': ariaHidden = true,
  ...props
}: IconProps) {
  const Component = ICONS[name]

  let resolvedSize = size
  const remainingClasses: string[] = []
  for (const cls of className.split(' ').filter(Boolean)) {
    if (!resolvedSize && SIZE_CLASS_TO_PX[cls]) {
      resolvedSize = SIZE_CLASS_TO_PX[cls]
    } else {
      remainingClasses.push(cls)
    }
  }

  const isFilled = name.endsWith('-filled')

  return (
    <Component
      size={resolvedSize ?? 16}
      strokeWidth={strokeWidth}
      className={remainingClasses.join(' ')}
      aria-hidden={ariaHidden}
      fill={isFilled ? 'currentColor' : 'none'}
      {...props}
    />
  )
}
