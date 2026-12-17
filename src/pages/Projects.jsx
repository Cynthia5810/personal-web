import { lazy, Suspense, useState } from 'react';
import { Link, useParams, useSearchParams, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Globe2, ChevronDown, Coffee, Moon, Laptop } from 'lucide-react';
import { getProject, getSkill, projects, skills } from '../data/projects';
import ProjectList from '../components/ProjectList';

const WorldMap = lazy(() => import('../components/WorldMap'));

const states = [
  { title: '工作中', Icon: Laptop, text: '正在专注，晚点再聊' },
  { title: '休息中', Icon: Coffee, text: '刚好有空，聊聊吗？' },
  { title: '睡觉中', Icon: Moon, text: '已休息，明天见' },
];

function WatchDemo() {
  const [state, setState] = useState(states[0]);
  return (
    <div className="demo">
      <div className="watch" aria-live="polite"><state.Icon size={34}/><strong>{state.title}</strong><small>{state.text}</small></div>
      <div><h3>试着切换朋友的状态</h3>
        <div className="tabs">{states.map(s => <button key={s.title} aria-pressed={s === state} onClick={() => setState(s)}>{s.title}</button>)}</div>
      </div>
    </div>
  );
}

function Detail({ project }) {
  const { state } = useLocation();
  const navigate = useNavigate();
  const skill = getSkill(project.skill);
  const back = state?.from || '/projects';
  const label = back.startsWith('/portfolio') ? '技能包' : back === '/timeline' ? '成长经历' : back === '/' ? '首页图谱' : '项目集';
  return (
    <article className="wrap interior detail">
      <button className="line-link" onClick={() => state?.from ? navigate(-1) : navigate('/projects', { replace: true })}>
        <ArrowLeft size={16}/> 返回{label}
      </button>
      <p className="kicker">{skill.title} <i/>{project.stage}</p>
      <h1>{project.title}</h1>
      <p className="subline">{project.description}</p>
      <ul className="tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      {project.notes.map(([heading, text], i) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
          {project.id === 7 && i === 1 && <WatchDemo/>}
        </section>
      ))}
      <Link className="line-link" to={'/portfolio?skill=' + skill.id}>查看「{skill.title}」技能包 <ArrowRight size={16}/></Link>
    </article>
  );
}

function Archive() {
  const [query, setQuery] = useSearchParams();
  const [mapOpen, setMapOpen] = useState(false);
  const active = getSkill(query.get('skill'));
  const city = query.get('city');
  const filtered = projects.filter(p => (!active || active.id === p.skill) && (!city || city === p.city));

  return (
    <div className="wrap interior">
      <p className="kicker">Project archive</p>
      <div className="row-title">
        <h1>项目集</h1>
        <button className="map-toggle" aria-expanded={mapOpen} onClick={() => setMapOpen(!mapOpen)}>
          <Globe2 size={18}/>城市足迹<ChevronDown size={15}/>
        </button>
      </div>
      {mapOpen && <Suspense fallback={<p>正在加载地图…</p>}>
        <WorldMap onMarkerSelect={name => { setQuery({ city: name }); setMapOpen(false); }}/>
      </Suspense>}
      <div className="tabs" role="group" aria-label="按技能筛选项目">
        <button aria-pressed={!active && !city} onClick={() => setQuery({})}>全部 {projects.length}</button>
        {skills.map(s => <button key={s.id} aria-pressed={active?.id === s.id} onClick={() => setQuery({ skill: s.id })}>{s.title}</button>)}
        {city && <button aria-label="清除城市筛选" aria-pressed="true" onClick={() => setQuery({})}>{city} ×</button>}
      </div>
      {filtered.length ? <ProjectList items={filtered}/> : <Link className="line-link" to="/projects">暂无匹配项目，查看全部</Link>}
    </div>
  );
}

export default function Projects() {
  const { id } = useParams();
  if (!id) return <Archive/>;
  const project = getProject(id);
  if (project) return <Detail project={project}/>;
  return <div className="wrap interior"><h1>没有找到这个项目</h1><Link className="line-link" to="/projects">返回项目集</Link></div>;
}
