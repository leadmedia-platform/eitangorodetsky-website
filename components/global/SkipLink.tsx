export default function SkipLink({ children = "Skip to main content" }: { children?: string }) {
  return (
    <a href="#main-content" className="skip-link">
      {children}
    </a>
  );
}
