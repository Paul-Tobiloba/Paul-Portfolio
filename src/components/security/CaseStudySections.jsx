import styles from "../../../styles/SecurityPortfolio.module.css";

// Structured sections for case studies that carry a caseStudy object
// (currently VettedSprint). Designed and implemented work stay separate.
export default function CaseStudySections({ caseStudy }) {
  if (!caseStudy) return null;
  const { focus=[], challengeIntro, challenge=[], contributions=[], deliverables=[], designed=[], implemented=[], implementedNote, learning=[] } = caseStudy;
  return <>
    {focus.length>0&&<section className={styles.caseSection}><h2>Core focus areas</h2><ul className={styles.caseTags}>{focus.map(item=><li key={item}>{item}</li>)}</ul></section>}
    {challenge.length>0&&<section className={styles.caseSection}><h2>The challenge</h2>{challengeIntro&&<p>{challengeIntro}</p>}<ul className={styles.caseList}>{challenge.map(item=><li key={item}>{item}</li>)}</ul></section>}
    {contributions.length>0&&<section className={styles.caseSection}><h2>My contributions</h2><ol className={styles.contributionList}>{contributions.map(({title,paragraphs=[],items=[]})=><li key={title}><h3>{title}</h3>{paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{items.length>0&&<ul className={styles.caseList}>{items.map(item=><li key={item}>{item}</li>)}</ul>}</li>)}</ol></section>}
    {deliverables.length>0&&<section className={styles.caseSection}><h2>Key deliverables</h2><ul className={styles.caseList}>{deliverables.map(item=><li key={item}>{item}</li>)}</ul></section>}
    {(designed.length>0||implementedNote)&&<section className={styles.caseSection}><h2>Designed vs implemented</h2><div className={styles.caseSplit}><div><p className={styles.caseSplitLabel}>Designed and documented</p><ul className={styles.caseList}>{designed.map(item=><li key={item}>{item}</li>)}</ul></div><div><p className={styles.caseSplitLabel}>Implemented</p>{implemented.length>0?<ul className={styles.caseList}>{implemented.map(item=><li key={item}>{item}</li>)}</ul>:<p>{implementedNote||"Nothing to show yet."}</p>}</div></div></section>}
    {learning.length>0&&<section className={styles.caseSection}><h2>What I&apos;m learning</h2>{learning.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</section>}
  </>;
}
