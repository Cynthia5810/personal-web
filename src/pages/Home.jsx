import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, X, ChevronRight, ChevronLeft, MousePointerClick } from 'lucide-react';
import world from '../assets/world.webp';
import { getProject, skills } from '../data/projects';
import { topics } from '../data/topics';
import SkillIcon from '../components/SkillIcon';

export default function Home() {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const topic = topics[index];
  const project = getProject(topic.project);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="introduction">
            <p className="kicker">Personal Atlas <i/> 2026</p>
            <h1>从资源<span>，</span><br/>到生活<span>。</span></h1>
            <p className="lead">我是石奉艳。在 Monash 读化工博士期间，我研究如何从矿石中提取锂。现在，我参与技术尽调与成果转化，业余做产品原型和手工。</p>
            <div className="actions">
              <Link className="primary" to="/portfolio">探索技能包 <ArrowRight size={18}/></Link>
              <Link className="secondary" to="/projects">查看项目 <ArrowUpRight size={17}/></Link>
            </div>
          </div>
          <div className="scene">
            <img src={world} width="1536" height="1024" fetchPriority="high" alt="矿山、水池、光反应器、教室与展厅组成的微缩世界" />
            {topics.map((item, i) => (
              <button key={item.label} className="pin" aria-haspopup="dialog"
                style={{ left: item.x + '%', top: item.y + '%', '--pin': item.color }}
                onClick={() => { setIndex(i); dialog.current.showModal(); }}>
                <span><i/>{item.label}</span>
              </button>
            ))}
          </div>
          <p className="hint"><MousePointerClick size={16}/> 点击图中标签，探索相关项目</p>
        </div>
      </section>
      <div className="wrap">
        <section className="directory" aria-label="技能包目录">
          {skills.map(skill => (
            <Link key={skill.id} to={'/portfolio?skill=' + skill.id}>
              <SkillIcon id={skill.id}/>
              <div><h2>{skill.title}</h2><p>{skill.summary}</p></div>
              <ArrowUpRight className="jump" size={17}/>
            </Link>
          ))}
        </section>
      </div>
      <dialog ref={dialog} aria-labelledby="topic-title" onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className="topic-body">
          <div className="topic-nav">
            <button aria-label="上一个主题" onClick={() => setIndex((index + topics.length - 1) % topics.length)}><ChevronLeft/></button>
            <span>0{index+1} / 0{topics.length}</span>
            <button aria-label="下一个主题" onClick={() => setIndex((index + 1) % topics.length)}><ChevronRight/></button>
            <button aria-label="关闭" onClick={() => dialog.current.close()}><X/></button>
          </div>
          <div aria-live="polite">
            <h2 id="topic-title">{topic.label}</h2><p>{topic.text}</p>
            <Link className="line-link" state={{ from: "/" }} to={'/projects/' + project.id}>{project.title} <ArrowRight size={18}/></Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
