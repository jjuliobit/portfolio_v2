type IconProps = {
  size?: number;
  className?: string;
};

export function Whatsapp({ size = 18, className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
      <path d="M9.5 9.5c.5 1.5 2 3.5 3.5 4.5 1 .7 1.7.7 2.3.4l.7-.4c.4-.3.8-.2 1.1.2l1.2 1.5c.3.4.3 1-.1 1.3-.8.6-1.9 1-3.1.7-2.4-.6-5.4-3.1-7.1-5.8-1-1.6-1.4-3.1-1.2-4.3.1-.8.7-1.5 1.4-1.7.5-.1 1 .1 1.3.5l1 1.4c.3.4.2.9-.1 1.2l-.5.6z" />
    </svg>
  );
}

export function LinkedIn({ size = 18, className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
