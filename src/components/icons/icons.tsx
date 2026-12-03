import { createIcon } from "./create-icon";

/* ---------- Navigation ---------- */
const HOME = "M4 10.6 12 4l8 6.6V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.2a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5.2H5.5A1.5 1.5 0 0 1 4 19z";
export const HomeIcon = createIcon("HomeIcon", <path d={HOME} />, <path d={HOME} />);

export const UsersIcon = createIcon(
  "UsersIcon",
  <>
    <circle cx="9" cy="8" r="3.3" />
    <path d="M3.5 19.5c.5-3.2 2.9-5.2 5.5-5.2s5 2 5.5 5.2" />
    <circle cx="17" cy="9.5" r="2.5" />
    <path d="M16.4 14.4c2.3 0 3.7 1.6 4.1 3.8" />
  </>,
  <>
    <circle cx="9" cy="8" r="3.3" />
    <circle cx="17" cy="9.5" r="2.5" />
    <path d="M3.5 19.5c.5-3.2 2.9-5.2 5.5-5.2s5 2 5.5 5.2z" />
  </>,
);

export const StaffIcon = createIcon(
  "StaffIcon",
  <>
    <rect x="3.5" y="4.5" width="17" height="15" rx="3.5" />
    <circle cx="9" cy="10.4" r="2.1" />
    <path d="M5.9 16.2c.4-1.6 1.7-2.5 3.1-2.5s2.7.9 3.1 2.5M14.6 9.6h3.2M14.6 13h3.2" />
  </>,
  <rect x="3.5" y="4.5" width="17" height="15" rx="3.5" />,
);

export const WalletIcon = createIcon(
  "WalletIcon",
  <>
    <path d="M4.5 7.5A2.5 2.5 0 0 1 7 5h9.2a1.3 1.3 0 0 1 1.3 1.3V8" />
    <path d="M4.5 7.5V17A2.5 2.5 0 0 0 7 19.5h11.2a1.3 1.3 0 0 0 1.3-1.3V9.3A1.3 1.3 0 0 0 18.2 8H7a2.5 2.5 0 0 1-2.5-.5z" />
    <path d="M15.6 13.7h.01" strokeWidth="2.4" />
  </>,
  <path d="M4.5 7.5V17A2.5 2.5 0 0 0 7 19.5h11.2a1.3 1.3 0 0 0 1.3-1.3V9.3A1.3 1.3 0 0 0 18.2 8H7a2.5 2.5 0 0 1-2.5-.5z" />,
);

export const CalendarCheckIcon = createIcon(
  "CalendarCheckIcon",
  <>
    <rect x="4" y="5.5" width="16" height="14.5" rx="3.5" />
    <path d="M4 10.2h16M8.5 3.5v3.6M15.5 3.5v3.6M9.4 15l1.9 1.9 3.5-3.7" />
  </>,
  <rect x="4" y="5.5" width="16" height="14.5" rx="3.5" />,
);

export const CalendarIcon = createIcon(
  "CalendarIcon",
  <>
    <rect x="4" y="5.5" width="16" height="14.5" rx="3.5" />
    <path d="M4 10.2h16M8.5 3.5v3.6M15.5 3.5v3.6" />
  </>,
  <rect x="4" y="5.5" width="16" height="14.5" rx="3.5" />,
);

export const SlidersIcon = createIcon(
  "SlidersIcon",
  <>
    <path d="M4 7h8.5M17.5 7H20M4 17h2.5M11.5 17H20" />
    <circle cx="15" cy="7" r="2.5" />
    <circle cx="9" cy="17" r="2.5" />
  </>,
  <>
    <circle cx="15" cy="7" r="2.5" />
    <circle cx="9" cy="17" r="2.5" />
  </>,
);

export const BellIcon = createIcon(
  "BellIcon",
  <path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15zM10 21a2 2 0 0 0 4 0" />,
  <path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15z" />,
);

export const UserIcon = createIcon(
  "UserIcon",
  <>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 20c.6-3.6 3.4-5.8 7-5.8s6.4 2.2 7 5.8" />
  </>,
  <circle cx="12" cy="8" r="3.6" />,
);

export const UserPlusIcon = createIcon(
  "UserPlusIcon",
  <>
    <circle cx="10" cy="8" r="3.4" />
    <path d="M3.8 19.5c.6-3.4 3-5.4 6.2-5.4 1.4 0 2.6.4 3.6 1M18 13v6M15 16h6" />
  </>,
  <circle cx="10" cy="8" r="3.4" />,
);

export const LogoutIcon = createIcon(
  "LogoutIcon",
  <path d="M10 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H10M15 8l4 4-4 4M19 12H9.5" />,
);
export const MenuIcon = createIcon("MenuIcon", <path d="M4 7h16M4 12h16M4 17h10" />);
export const SearchIcon = createIcon(
  "SearchIcon",
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </>,
  <circle cx="11" cy="11" r="6.5" />,
);
export const CommandIcon = createIcon(
  "CommandIcon",
  <path d="M9 9V6.5A2.5 2.5 0 1 0 6.5 9H9zm0 0h6m-6 0v6m6-6V6.5A2.5 2.5 0 1 1 17.5 9H15zm0 0v6m0 0h2.5a2.5 2.5 0 1 1-2.5 2.5V15zm0 0H9m0 0v2.5A2.5 2.5 0 1 1 6.5 15H9z" />,
);
export const PanelLeftIcon = createIcon(
  "PanelLeftIcon",
  <>
    <rect x="3.5" y="4.5" width="17" height="15" rx="3.5" />
    <path d="M9.5 4.5v15" />
  </>,
  <path d="M3.5 8a3.5 3.5 0 0 1 3.5-3.5h2.5v15H7A3.5 3.5 0 0 1 3.5 16z" />,
);

/* ---------- Actions ---------- */
export const PlusIcon = createIcon("PlusIcon", <path d="M12 5v14M5 12h14" />);
export const EditIcon = createIcon(
  "EditIcon",
  <path d="m13.5 6.5 4 4M4.5 19.5l.8-4.2L16.2 4.4a2.1 2.1 0 0 1 3 3L8.3 18.3z" />,
  <path d="m4.5 19.5.8-4.2 3 3z" />,
);
export const TrashIcon = createIcon(
  "TrashIcon",
  <path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7M10 11v5M14 11v5" />,
);
export const CheckIcon = createIcon("CheckIcon", <path d="m5 12.5 4.5 4.5L19 7.5" />);
export const CloseIcon = createIcon("CloseIcon", <path d="M6 6l12 12M18 6 6 18" />);
export const FilterIcon = createIcon("FilterIcon", <path d="M4 6.5h16M7 12h10M10 17.5h4" />);
export const DownloadIcon = createIcon("DownloadIcon", <path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14" />);
export const EyeIcon = createIcon(
  "EyeIcon",
  <>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="2.8" />
  </>,
  <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />,
);
export const LockIcon = createIcon(
  "LockIcon",
  <>
    <rect x="5" y="10.5" width="14" height="10" rx="3" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </>,
  <rect x="5" y="10.5" width="14" height="10" rx="3" />,
);
export const KeyIcon = createIcon(
  "KeyIcon",
  <>
    <circle cx="8" cy="15.5" r="3.8" />
    <path d="m10.8 12.8 7.7-7.8M15.5 8l2.5 2.5M13.5 10l1.8 1.8" />
  </>,
  <circle cx="8" cy="15.5" r="3.8" />,
);
export const ArrowRightIcon = createIcon("ArrowRightIcon", <path d="M5 12h14M13 6l6 6-6 6" />);
export const ArrowLeftIcon = createIcon("ArrowLeftIcon", <path d="M19 12H5M11 6l-6 6 6 6" />);
export const ArrowUpRightIcon = createIcon("ArrowUpRightIcon", <path d="M7 17 17 7M8.5 7H17v8.5" />);
export const ChevronDownIcon = createIcon("ChevronDownIcon", <path d="m6 9 6 6 6-6" />);
export const ChevronRightIcon = createIcon("ChevronRightIcon", <path d="m9 6 6 6-6 6" />);
export const ChevronLeftIcon = createIcon("ChevronLeftIcon", <path d="m15 6-6 6 6 6" />);
export const DotsIcon = createIcon(
  "DotsIcon",
  <>
    <circle cx="5.5" cy="12" r="1.3" fill="currentColor" />
    <circle cx="12" cy="12" r="1.3" fill="currentColor" />
    <circle cx="18.5" cy="12" r="1.3" fill="currentColor" />
  </>,
);

/* ---------- Gym, money, time ---------- */
const FLAME = "M12 3.5c.3 2.6-1.3 4.1-2.7 5.8C7.9 11 6.5 12.6 6.5 15a5.5 5.5 0 0 0 11 0c0-2-.9-3.4-2-4.6-.1 1.3-.8 2.2-1.7 2.6.5-3.4-.3-6.6-1.8-9.5z";
export const FlameIcon = createIcon("FlameIcon", <path d={FLAME} />, <path d={FLAME} />);
export const DumbbellIcon = createIcon(
  "DumbbellIcon",
  <path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11" />,
  <>
    <rect x="5" y="7" width="3" height="10" rx="1.2" />
    <rect x="16" y="7" width="3" height="10" rx="1.2" />
  </>,
);
export const AppleIcon = createIcon(
  "AppleIcon",
  <>
    <path d="M12 7.6c-1-.9-2.3-1.2-3.6-.9C6 7.3 4.7 9.4 5 12.4c.3 3.4 2.4 7.1 4.7 7.1.9 0 1.4-.5 2.3-.5s1.4.5 2.3.5c2.3 0 4.4-3.7 4.7-7.1.3-3-1-5.1-3.4-5.7-1.3-.3-2.6 0-3.6.9z" />
    <path d="M12 7.6c0-1.7.8-3.1 2.4-3.9" />
  </>,
  <path d="M12 7.6c-1-.9-2.3-1.2-3.6-.9C6 7.3 4.7 9.4 5 12.4c.3 3.4 2.4 7.1 4.7 7.1.9 0 1.4-.5 2.3-.5s1.4.5 2.3.5c2.3 0 4.4-3.7 4.7-7.1.3-3-1-5.1-3.4-5.7-1.3-.3-2.6 0-3.6.9z" />,
);
export const ChartIcon = createIcon(
  "ChartIcon",
  <path d="M5 20v-7M12 20V5M19 20V10" />,
  <>
    <rect x="3.5" y="13" width="3" height="7" rx="1" />
    <rect x="10.5" y="5" width="3" height="15" rx="1" />
    <rect x="17.5" y="10" width="3" height="10" rx="1" />
  </>,
);
export const ActivityIcon = createIcon("ActivityIcon", <path d="M3 12h4l2.5-6 5 12 2.5-6H21" />);
export const TrendUpIcon = createIcon("TrendUpIcon", <path d="M4 16.5 9.5 11l3.5 3.5L20 7.5M14.5 7.5H20V13" />);
export const TrendDownIcon = createIcon("TrendDownIcon", <path d="M4 7.5 9.5 13l3.5-3.5 7 7M14.5 16.5H20V11" />);
export const SparklesIcon = createIcon(
  "SparklesIcon",
  <path d="M11 4l1.7 4.6L17.3 10l-4.6 1.4L11 16l-1.7-4.6L4.7 10l4.6-1.4zM18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />,
  <path d="M11 4l1.7 4.6L17.3 10l-4.6 1.4L11 16l-1.7-4.6L4.7 10l4.6-1.4z" />,
);
export const RupeeIcon = createIcon(
  "RupeeIcon",
  <path d="M7 5.5h10M7 9.5h10M7 5.5h2.7a3.5 3.5 0 0 1 0 7H7l8.5 6.5" />,
);
export const CardIcon = createIcon(
  "CardIcon",
  <>
    <rect x="3" y="5.5" width="18" height="13" rx="3" />
    <path d="M3 10h18M7 15h3" />
  </>,
  <rect x="3" y="5.5" width="18" height="13" rx="3" />,
);
export const ClockIcon = createIcon(
  "ClockIcon",
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </>,
  <circle cx="12" cy="12" r="8.5" />,
);
export const QrIcon = createIcon(
  "QrIcon",
  <>
    <rect x="4" y="4" width="6" height="6" rx="1.4" />
    <rect x="14" y="4" width="6" height="6" rx="1.4" />
    <rect x="4" y="14" width="6" height="6" rx="1.4" />
    <path d="M14 14h2.5v2.5M20 14v.01M14 20v.01M17 20h3v-3" />
  </>,
  <>
    <rect x="4" y="4" width="6" height="6" rx="1.4" />
    <rect x="14" y="4" width="6" height="6" rx="1.4" />
    <rect x="4" y="14" width="6" height="6" rx="1.4" />
  </>,
);
export const PhoneIcon = createIcon(
  "PhoneIcon",
  <path d="M7 4h3l1.5 4-2 1.3a10 10 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 5 6a2 2 0 0 1 2-2z" />,
  <path d="M7 4h3l1.5 4-2 1.3a10 10 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 5 6a2 2 0 0 1 2-2z" />,
);
export const MailIcon = createIcon(
  "MailIcon",
  <>
    <rect x="3.5" y="5.5" width="17" height="13" rx="3.2" />
    <path d="m4.5 8.5 7.5 5 7.5-5" />
  </>,
  <rect x="3.5" y="5.5" width="17" height="13" rx="3.2" />,
);
export const MegaphoneIcon = createIcon(
  "MegaphoneIcon",
  <path d="M4 10v4a1 1 0 0 0 1 1h2.5l7 4V5l-7 4H5a1 1 0 0 0-1 1zM18.5 9.5a4 4 0 0 1 0 5" />,
  <path d="M4 10v4a1 1 0 0 0 1 1h2.5l7 4V5l-7 4H5a1 1 0 0 0-1 1z" />,
);
export const TrophyIcon = createIcon(
  "TrophyIcon",
  <path d="M8 4.5h8v5a4 4 0 0 1-8 0zM8 6.5H5v1.5a3 3 0 0 0 3 3M16 6.5h3v1.5a3 3 0 0 1-3 3M12 13.5v3.5M8.5 20h7M10 17h4" />,
  <path d="M8 4.5h8v5a4 4 0 0 1-8 0z" />,
);
export const ScaleIcon = createIcon(
  "ScaleIcon",
  <>
    <rect x="4" y="4" width="16" height="16" rx="4" />
    <path d="M8.5 9.5a4.5 4.5 0 0 1 7 0M12 9.5l1.6-1.4" />
  </>,
  <rect x="4" y="4" width="16" height="16" rx="4" />,
);
export const ShieldIcon = createIcon(
  "ShieldIcon",
  <>
    <path d="M12 3.5 19 6v5.6c0 4.2-2.8 7.6-7 8.9-4.2-1.3-7-4.7-7-8.9V6z" />
    <path d="m9 12 2.2 2.2L15.2 10" />
  </>,
  <path d="M12 3.5 19 6v5.6c0 4.2-2.8 7.6-7 8.9-4.2-1.3-7-4.7-7-8.9V6z" />,
);

/* ---------- Status ---------- */
export const CheckCircleIcon = createIcon(
  "CheckCircleIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.4 2.8 2.8L16 9.6" />
  </>,
  <circle cx="12" cy="12" r="9" />,
);
export const WarningIcon = createIcon(
  "WarningIcon",
  <path d="M12 4 21 19.5H3zM12 10v4.2M12 16.8v.01" />,
  <path d="M12 4 21 19.5H3z" />,
);
export const AlertCircleIcon = createIcon(
  "AlertCircleIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5M12 16v.01" />
  </>,
  <circle cx="12" cy="12" r="9" />,
);
export const InfoIcon = createIcon(
  "InfoIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8v.01" />
  </>,
  <circle cx="12" cy="12" r="9" />,
);
export const PauseCircleIcon = createIcon(
  "PauseCircleIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M10 9v6M14 9v6" />
  </>,
  <circle cx="12" cy="12" r="9" />,
);
export const XCircleIcon = createIcon(
  "XCircleIcon",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m9.2 9.2 5.6 5.6M14.8 9.2l-5.6 5.6" />
  </>,
  <circle cx="12" cy="12" r="9" />,
);
export const MoonIcon = createIcon(
  "MoonIcon",
  <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
);
export const UploadIcon = createIcon(
  "UploadIcon",
  <>
    <path d="M12 15.5V4.5M7.5 9 12 4.5 16.5 9" />
    <path d="M4.5 15.5v2.2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.2" />
  </>,
  <path d="M4.5 15.5v2.2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.2Z" />,
);
export const VideoIcon = createIcon(
  "VideoIcon",
  <>
    <rect x="3" y="6" width="13" height="12" rx="2.5" />
    <path d="m16 10.5 5-2.8v8.6l-5-2.8" />
  </>,
  <rect x="3" y="6" width="13" height="12" rx="2.5" />,
);

/* ---------- Nutrition ---------- */
const DROP = "M12 3.5c3 3.6 5.5 6.5 5.5 9.8a5.5 5.5 0 0 1-11 0c0-3.3 2.5-6.2 5.5-9.8z";
export const DropIcon = createIcon("DropIcon", <path d={DROP} />, <path d={DROP} />);
export const WheatIcon = createIcon(
  "WheatIcon",
  <>
    <path d="M12 21V8" />
    <path d="M12 8c-2.2 0-3.5-1.5-3.5-3.5 2.2 0 3.5 1.5 3.5 3.5zM12 8c2.2 0 3.5-1.5 3.5-3.5-2.2 0-3.5 1.5-3.5 3.5z" />
    <path d="M12 13c-2.2 0-3.5-1.5-3.5-3.5 2.2 0 3.5 1.5 3.5 3.5zM12 13c2.2 0 3.5-1.5 3.5-3.5-2.2 0-3.5 1.5-3.5 3.5z" />
    <path d="M12 18c-2.2 0-3.5-1.5-3.5-3.5 2.2 0 3.5 1.5 3.5 3.5zM12 18c2.2 0 3.5-1.5 3.5-3.5-2.2 0-3.5 1.5-3.5 3.5z" />
  </>,
  <>
    <path d="M12 8c-2.2 0-3.5-1.5-3.5-3.5 2.2 0 3.5 1.5 3.5 3.5zM12 8c2.2 0 3.5-1.5 3.5-3.5-2.2 0-3.5 1.5-3.5 3.5z" />
    <path d="M12 13c-2.2 0-3.5-1.5-3.5-3.5 2.2 0 3.5 1.5 3.5 3.5zM12 13c2.2 0 3.5-1.5 3.5-3.5-2.2 0-3.5 1.5-3.5 3.5z" />
    <path d="M12 18c-2.2 0-3.5-1.5-3.5-3.5 2.2 0 3.5 1.5 3.5 3.5zM12 18c2.2 0 3.5-1.5 3.5-3.5-2.2 0-3.5 1.5-3.5 3.5z" />
  </>,
);

/* ---------- Tools ---------- */
export const MinusIcon = createIcon("MinusIcon", <path d="M5 12h14" />, <path d="M5 12h14" />);
const CAMERA = "M4 8.5A1.5 1.5 0 0 1 5.5 7h2.2l1.2-2h6.2l1.2 2h2.2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z";
export const CameraIcon = createIcon("CameraIcon", <><path d={CAMERA} /><circle cx="12" cy="13" r="3.2" /></>, <><path d={CAMERA} /><circle cx="12" cy="13" r="3.2" /></>);
const PIN = "M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z";
export const MapPinIcon = createIcon("MapPinIcon", <><path d={PIN} /><circle cx="12" cy="10" r="2.4" /></>, <><path d={PIN} /><circle cx="12" cy="10" r="2.4" /></>);
export const CopyIcon = createIcon(
  "CopyIcon",
  <><rect x="9" y="9" width="10.5" height="10.5" rx="2" /><path d="M5.5 15A1.5 1.5 0 0 1 4 13.5v-8A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5" /></>,
  <><rect x="9" y="9" width="10.5" height="10.5" rx="2" /><path d="M5.5 15A1.5 1.5 0 0 1 4 13.5v-8A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5" /></>,
);
