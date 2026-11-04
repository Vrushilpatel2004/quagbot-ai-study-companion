function Footer() {
  return (
    <footer className="flex items-center justify-around shrink-0 border-t border-border bg-surface px-space-5 py-1.5 text-center text-[0.8rem]">
      <span>&copy; {new Date().getFullYear()} QuagBot</span>
      <a href="https://github.com/Nathan-Cherny/QuagBot" target="_blank" rel="noopener noreferrer" aria-label="QuagBot on GitHub">
        <img className="w-7.5" src="/GitHub_Invertocat_Logo.svg.webp" alt="GitHub" />
      </a>
    </footer>
  );
}

export default Footer;
