export const metadata = {
  title: { default: "Panel", template: "%s | Panel Vista Montaña" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }) {
  return <div className="flex-1 bg-surface-container-low">{children}</div>;
}
