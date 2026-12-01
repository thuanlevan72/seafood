import {
  ArrowLeft, BadgeCheck, BookOpen, Camera, CircleAlert, CircleCheck, CircleHelp, CirclePlay, ClipboardCheck, ClipboardCopy, Clock, ExternalLink, Eye, Grid2X2, Headphones, Headset, Lightbulb, ListFilter, Map, MapPin, MessageCircle, MonitorPlay, Navigation, Package, Phone, QrCode, Sailboat, Search, SearchX, ShieldCheck, ShoppingBag, ShoppingCart, Smartphone, Snowflake, Sun, ThumbsUp, Truck, Video, X,
} from 'lucide-react';

const icons = {
  ac_unit: Snowflake,
  add_shopping_cart: ShoppingCart,
  arrow_back: ArrowLeft,
  assignment_turned_in: ClipboardCheck,
  call: Phone,
  chat: MessageCircle,
  check_circle: CircleCheck,
  close: X,
  content_paste_go: ClipboardCopy,
  directions: Navigation,
  error: CircleAlert,
  grid_view: Grid2X2,
  headset_mic: Headphones,
  help: CircleHelp,
  inventory_2: Package,
  local_shipping: Truck,
  location_on: MapPin,
  manage_search: ListFilter,
  map: Map,
  menu_book: BookOpen,
  open_in_new: ExternalLink,
  photo_camera: Camera,
  pin_drop: MapPin,
  play_circle: CirclePlay,
  qr_code_2: QrCode,
  sailing: Sailboat,
  schedule: Clock,
  search: Search,
  search_off: SearchX,
  shopping_bag: ShoppingBag,
  shopping_cart: ShoppingCart,
  shopping_cart_checkout: ShoppingCart,
  smart_display: MonitorPlay,
  smartphone: Smartphone,
  support_agent: Headset,
  thumb_up: ThumbsUp,
  tips_and_updates: Lightbulb,
  verified: BadgeCheck,
  verified_user: ShieldCheck,
  videocam: Video,
  visibility: Eye,
  wb_sunny: Sun,
};

export default function StoreIcon({ name, className }: { name?: string; className?: string }) {
  const Icon = name && Object.hasOwn(icons, name) ? icons[name as keyof typeof icons] : Package;
  return <Icon aria-hidden="true" className={className} size="1em" strokeWidth={1.75} />;
}
