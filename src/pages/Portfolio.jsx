import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getSkill, projects, skills } from '../data/projects';
import SkillIcon from '../components/SkillIcon';
import ProjectList from '../components/ProjectList';

export default function Portfolio() {
  const [query, setQuery] = useSearchParams();
  const active = getSkill(query.get('skill')) || skills[0];

  return (
    <div className="wrap interior">
      <p className="kicker">Skills</p>
      <h1>我的技能包</h1>
      <p className="subline">在墨尔本做化工博士研究时，我常问，换一批原料，结果还一样吗？如今做技术尽调，我也常从这个问题开始。</p>
      <div className="tabs" role="group" aria-label="选择技能包">
        {skills.map(skill => (
          <button key={skill.id} aria-pressed={active.id === skill.id} onClick={() => setQuery({ skill: skill.id })}>
            <SkillIcon id={skill.id} size={19}/>{skill.title}
          </button>
        ))}
      </div>
      <section className="skill-intro" aria-live="polite">
        <div><p className="kicker">{active.en}</p><h2>{active.question}</h2></div>
        <div><p>{active.description}</p><ul className="tags">{active.methods.map(item => <li key={item}>{item}</li>)}</ul></div>
      </section>
      <div className="row-title"><h2>相关项目</h2><Link to="/projects">全部项目 <ArrowRight size={16}/></Link></div>
      <ProjectList items={projects.filter(p => p.skill === active.id)}/>
    </div>
  );
}
