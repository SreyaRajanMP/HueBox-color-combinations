const base = {
  width: "1em",
  height: "1em",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const LockIcon = (props) => (
  <svg {...base} {...props}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    <circle cx="12" cy="16" r="1" fill="currentColor" />
  </svg>
);

export const UnlockIcon = (props) => (
  <svg {...base} {...props}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 7.6-1.7" />
    <circle cx="12" cy="16" r="1" fill="currentColor" />
  </svg>
);

export const SaveIcon = (props) => (
  <svg {...base} fill="currentColor" stroke="none" {...props}>
    <path d="M4 3h13l3 3v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
    <rect x="7" y="4" width="8" height="4" fill="#000" />
    <circle cx="12" cy="15" r="3" fill="#000" />
  </svg>
);

export const FolderStarIcon = (props) => (
  <svg {...base} {...props}>
    <path
      d="M2 6a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"
      strokeWidth="2.2"
    />
    <polygon
      points="15.3 9.1 16.2 11.9 19.2 11.9 16.8 13.7 17.7 16.5 15.3 14.8 12.9 16.5 13.8 13.7 11.4 11.9 14.4 11.9"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);

export const SearchIcon = (props) => (
  <svg {...base} {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="M16.5 16.5L21 21" />
  </svg>
);

export const BackIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M19 12H5" />
    <path d="M11 6l-6 6 6 6" />
  </svg>
);

export const TrashIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M4 7h16" />
    <path d="M9 7V4h6v3" />
    <path d="M6 7l1 13h10l1-13" />
    <path d="M10 11v6M14 11v6" />
  </svg>
);
