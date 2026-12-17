import { ArrowUp, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="wrap">
      <span>© 2026 石奉艳</span>
      <a href="https://github.com/Cynthia5810" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
      <button onClick={() => { window.scrollTo(0, 0); document.querySelector('.brand').focus(); }}>回到顶部 <ArrowUp size={14}/></button>
    </footer>
  );
}
