type IconProps = {
  className?: string;
};

export function WebsiteIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M3 12h18M12 3c2.5 2.7 3.75 6 3.75 9s-1.25 6.3-3.75 9c-2.5-2.7-3.75-6-3.75-9S9.5 5.7 12 3z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.9 2H22l-7.4 8.4L23 22h-6.9l-5.4-7-6.2 7H2l7.9-9L1.5 2h7l4.9 6.4L18.9 2zm-2.4 18h1.9L7.6 4H5.6l10.9 16z" />
    </svg>
  );
}

export function DiscordIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.3 5.4A18 18 0 0 0 16 4l-.3.6a13.6 13.6 0 0 1 3.6 1.4c-1.6-.8-3.2-1.2-4.9-1.4l-.4.1a15 15 0 0 0-4 0l-.4-.1C8 4.8 6.4 5.2 4.8 6a13.6 13.6 0 0 1 3.7-1.4L8.2 4a18 18 0 0 0-4.3 1.4C1.9 8.9 1.2 12.3 1.5 15.7a17.6 17.6 0 0 0 5.2 2.6l.7-1.1a11 11 0 0 1-1.8-.9l.5-.3a13 13 0 0 0 11.8 0l.5.3a11 11 0 0 1-1.8.9l.7 1.1a17.6 17.6 0 0 0 5.2-2.6c.4-3.9-.7-7.3-2.2-10.3zM9 14c-.8 0-1.5-.8-1.5-1.7 0-1 .7-1.7 1.5-1.7s1.5.8 1.5 1.7-.7 1.7-1.5 1.7zm6 0c-.8 0-1.5-.8-1.5-1.7 0-1 .7-1.7 1.5-1.7s1.5.8 1.5 1.7-.7 1.7-1.5 1.7z" />
    </svg>
  );
}

export function TelegramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M21.5 3.5 2.7 10.9c-.9.4-.9 1.6.1 1.9l4.5 1.5 1.7 5.4c.2.6 1 .8 1.4.3l2.5-2.6 4.6 3.4c.7.5 1.7.1 1.9-.7l3-16.4c.2-1-.8-1.7-1.9-1.2zM8.5 13.9l9.3-6.4c.3-.2.6.1.4.4l-7.6 7.5c-.3.3-.5.7-.6 1.1l-.3 2.1-.9-4.1c0-.2-.1-.5-.3-.6z" />
    </svg>
  );
}

export function EditIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7.5 18.5 3 20l1.5-4.5L16.5 3.5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TrashIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M4 7h16M9.5 7V4.8c0-.4.4-.8.8-.8h3.4c.4 0 .8.4.8.8V7m-8 0 .7 12.3c0 .9.8 1.7 1.7 1.7h6.2c.9 0 1.7-.8 1.7-1.7L17.5 7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
