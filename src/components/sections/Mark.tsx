const symbols = {
  heart:
    "M20.8 4.9a5.5 5.5 0 0 0-7.8 0L12 6l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.3a5.5 5.5 0 0 0 0-7.8Z",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  phone: "M4 3h4l2 5-3 2a15 15 0 0 0 7 7l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 2 5c0-1 1-2 2-2Z",
  calc: "M5 2h14v20H5z M8 6h8v3H8z M9 13h.1m3 0h.1m3 0h.1M9 17h.1m3 0h.1m3 0h.1",
  people:
    "M12 21v-2a5 5 0 0 0-10 0v2m13-7a5 5 0 0 1 7 5v2M7 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8m8-8a4 4 0 0 1 0 8",
  hand: "M2 13h3v8H2z M5 14h5l3 2h3a1.5 1.5 0 0 1 0 3h-5m-6 1 9 2 8-5q1-3-2-2l-3 2M13 4C9 0 5 6 13 11 21 6 17 0 13 4Z",
  pin: "M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM12 12a3 3 0 1 0 0-6 3 3 0 1 0 0 6",
  chevron: "M6 9l6 6 6-6",
};
export function Mark({ name, size = 20 }: { name: keyof typeof symbols; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={symbols[name]} />
    </svg>
  );
}
