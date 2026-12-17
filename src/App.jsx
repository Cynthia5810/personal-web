import { useLayoutEffect } from 'react';
import { HashRouter, Route, Routes, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Projects from './pages/Projects';
import Timeline from './pages/Timeline';
import { getProject } from './data/projects';

const titles = { '/': '从资源到生活', '/portfolio': '技能包', '/projects': '项目集', '/timeline': '成长经历' };

function Site() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const title = titles[pathname] || getProject(pathname.split('/')[2])?.title || '页面未找到';
    document.title = '石奉艳 · ' + title;
    window.scrollTo(0, 0);
    document.querySelector('main')?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <Navbar key={pathname} />
      <main tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<Projects />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="*" element={<div className="wrap interior"><h1>没有找到这个页面</h1><Link to="/">回到首页</Link></div>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return <HashRouter><Site /></HashRouter>;
}
