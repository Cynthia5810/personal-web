import { useState, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  return (
    <header className="mast" onKeyDown={event => {
      if (event.key === 'Escape') { setOpen(false); menu.current.focus(); }
    }} onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <div className="wrap mast-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={import.meta.env.BASE_URL + 'favicon.svg'} width="38" height="38" alt="" />
          石奉艳 <span>Fengyan Shi</span>
        </Link>
        <button className="menu-button" aria-expanded={open} aria-controls="main-nav" ref={menu}
          aria-label={open ? '收起导航' : '展开导航'} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
        <nav id="main-nav" aria-label="主导航" className={open ? 'opened' : ''} onClick={() => setOpen(false)}>
          <NavLink to="/">首页</NavLink>
          <NavLink to="/portfolio">技能包</NavLink>
          <NavLink to="/projects">项目集</NavLink>
          <NavLink to="/timeline">成长经历</NavLink>
          <a className="github" href="https://github.com/Cynthia5810" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>
        </nav>
      </div>
    </header>
  );
}
