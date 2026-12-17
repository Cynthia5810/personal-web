import { ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { getSkill } from '../data/projects';
import SkillIcon from './SkillIcon';

export default function ProjectList({ items }) {
  const { pathname, search } = useLocation();
  return <div className="project-list">
    {items.map(project => (
      <Link key={project.id} to={'/projects/' + project.id} state={{ from: pathname + search }}>
        <span className="project-type"><SkillIcon id={project.skill} size={22}/>{getSkill(project.skill).title}</span>
        <div><h2>{project.title}</h2><p>{project.description}</p></div>
        <span className="stage">{project.stage}</span>
        <ArrowUpRight size={20}/>
      </Link>
    ))}
  </div>;
}
