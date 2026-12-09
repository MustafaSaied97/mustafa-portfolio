export function Footer() {
  return (
    <footer className="shell footer">
      <span>
        © <span>{new Date().getFullYear()}</span> Mustafa Saied
      </span>
      <span>A study in creative engineering.</span>
      <a href="#home">
        Back to the beginning <span>+</span>
      </a>
    </footer>
  );
}
