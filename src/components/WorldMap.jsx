import { useState, useRef } from 'react';
import { ComposableMap, Geographies, Geography, Graticule, Marker, Sphere } from 'react-simple-maps';
import land from 'world-atlas/land-110m.json';
import { projects } from '../data/projects';

const cities = [
  ['墨尔本', [144.96, -37.81], '博士研究', '学习与项目'],
  ['上海', [121.47, 31.23], '本科与硕士学习', '学习与项目'],
  ['郑州', [113.63, 34.75], '技术尽调与成果转化', '学习与项目'],
  ['悉尼', [151.21, -33.87], '澳大利亚', '旅行'],
  ['香港', [114.17, 22.32], '中国', '旅行'],
  ['东京', [139.69, 35.69], '日本', '旅行'],
  ['新加坡', [103.82, 1.35], '新加坡', '旅行'],
  ['北京', [116.41, 39.9], '行业调研', '调研'],
];
const groups = [...new Set(cities.map(c => c[3]))];

export default function WorldMap({ onMarkerSelect }) {
  const [rotation, setRotation] = useState([-133, 4, 0]);
  const [selected, select] = useState(cities[0]);
  const [group, setGroup] = useState('');
  const drag = useRef(null);
  const filtered = cities.filter(c => !group || group === c[3]);
  const count = projects.filter(p => p.city === selected[0]).length;

  function focusCity(city) {
    select(city);
    setRotation([-city[1][0], -city[1][1], 0]);
  }

  return (
    <div className="atlas">
      <div className="globe"
        onPointerDown={e => {
          drag.current = [e.clientX, e.clientY, ...rotation];
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onLostPointerCapture={() => { drag.current = null; }}
        onPointerMove={e => {
          if (!drag.current) return;
          const [x, y, lon, lat] = drag.current;
          setRotation([lon + (e.clientX - x) / 2, Math.max(-90, Math.min(90, lat - (e.clientY - y) / 2)), 0]);
        }}>
        <ComposableMap projection="geoOrthographic" projectionConfig={{ rotate: rotation, scale: 185 }} width={400} height={400}>
          <Sphere stroke="#aecac6" fill="#fff"/>
          <Graticule stroke="#d5e7e3" strokeWidth={0.5}/>
          <Geographies geography={land}>
            {({ geographies }) => geographies.map(geo => <Geography tabIndex={-1} key={geo.rsmKey} geography={geo} fill="#b6d5cc" stroke="#8cb8ad"/>)}
          </Geographies>
          {filtered.map(city => {
            const [name, coords] = city;
            const rad = Math.PI / 180;
            const lat = coords[1] * rad;
            const center = -rotation[1] * rad;
            if (Math.sin(lat)*Math.sin(center) + Math.cos(lat)*Math.cos(center)*Math.cos((coords[0]+rotation[0])*rad) <= 0) return null;
            return <Marker key={name} coordinates={coords} onPointerDown={e => e.stopPropagation()} onClick={() => focusCity(city)}>
              <title>{name}</title>
              <circle r={city === selected ? 7 : 5} stroke="white" strokeWidth={2} fill={city === selected ? '#b45318' : '#166856'} style={{cursor:'pointer'}}/>
            </Marker>;
          })}
        </ComposableMap>
      </div>
      <div>
        <div className="tabs">{['', ...groups].map(g =>
          <button key={g} aria-pressed={group === g} onClick={() => {
            setGroup(g);
            focusCity(cities.find(c => !g || c[3] === g));
          }}>{g || '全部足迹'}</button>)}</div>
        <div className="cities">{filtered.map(city =>
          <button key={city[0]} aria-pressed={city === selected} onClick={() => focusCity(city)}>{city[0]}</button>)}</div>
        <h2>{selected[0]}</h2><p>{selected[2]}</p>
        {count > 0 && <button className="line-link" onClick={() => onMarkerSelect(selected[0])}>查看当地项目（{count}） →</button>}
      </div>
    </div>
  );
}
