'use client';

import {motion, useReducedMotion} from 'motion/react';
import {useState, type ReactNode} from 'react';
import {copy, type Lang} from './content';

export function Reveal({children, className, delay = 0}: {children: ReactNode; className?:string; delay?:number}) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={false} animate={reduce ? undefined : {y:[10,0],opacity:[0.85,1]}}
    transition={{duration:0.45,delay,ease:'easeOut'}}>{children}</motion.div>;
}

export function OrderBoard({lang}: {lang: Lang}) {
  const t = copy[lang];
  const steps = [t.received,t.preparing,t.ready];
  const [tick,setTick] = useState(0);
  const reduce = useReducedMotion();
  return <section className="panel board" aria-label={t.synthetic}>
    <div className="panel-head"><span>{t.synthetic}</span><i aria-hidden="true"/></div>
    <div className="board-grid" aria-live="polite">
      {[1024, 1025, 1026].map((id,i) => {
        const stage = (tick + 3 - i) % 3;
        return <motion.div className="order" key={id} initial={false} animate={reduce ? undefined : {backgroundColor: stage === 2 ? '#2a3526' : '#171918'}}>
          <span>{t.order} #{id}</span><strong>{steps[stage]}</strong>
        </motion.div>;
      })}
    </div>
    <button className="demo-button" type="button" onClick={() => setTick(value => (value + 1) % 3)}>{t.next} <span aria-hidden="true">↻</span></button>
  </section>;
}
