import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { timeline } from '../data/timeline';
import { getProject } from '../data/projects';

export default function Timeline() {
  return (
    <div className="wrap interior">
      <p className="kicker">Background</p>
      <h1>成长经历</h1>
      <ol className="history">
        {timeline.map(item => (
          <li key={item.year}>
            <span>{item.year}</span>
            <div>
              <h2>{item.title}</h2><strong>{item.org}</strong>
              <p>{item.text}</p>
              {item.project && <Link className="line-link" to={'/projects/' + item.project} state={{ from: '/timeline' }}>
                {getProject(item.project).title}<ArrowUpRight size={16}/>
              </Link>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
