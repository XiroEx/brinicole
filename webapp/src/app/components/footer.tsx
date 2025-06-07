const Footer = () => (
  <footer className="w-full max-w-3xl px-6 pt-6 pb-12 flex flex-col items-center">
    <span className="text-xs text-[var(--color-secondary)]">
      &copy; {new Date().getFullYear()} Bri Nicole
    </span>
    <span className="text-xs text-[var(--color-accent)] mt-2">
      built by{" "}
      <a
        href="https://redbtn.io"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-[var(--color-primary)]"
      >
        redbtn
      </a>
    </span>
  </footer>
);

export default Footer;