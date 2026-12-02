import React from 'react';
import { pageContent, educationItems, experienceItems, otherProjects, gamesProjects } from '../data/content';
import classes from './Mockups.module.css';

const NAV_ITEMS = [
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'content', label: 'Content' },
  { id: 'games', label: 'Games' },
];

// Highlight colors for each item title
const EDUCATION_COLORS: Record<string, string> = {
  'University of Waterloo': '#ffd000',
};

const EXPERIENCE_COLORS: Record<string, string> = {
  'Superwhisper': '#ffb0a0',
  'Inductive Solutions': '#a8d4ff',
  '@jeffguo.md': '#ffb6d9',
  'Opusense (YC X25)': '#ffd000',
};

const PROJECT_COLORS: Record<string, string> = {
  'Focus Muffle': '#c8c8c8',
  'Friend Time': '#ffb6d9',
  'The Boards': '#ffd000',
  'Insu': '#a8d4ff',
  'IMitate': '#ffb6d9',
  'SHOUT': '#ffd000',
};

const GAME_COLORS: Record<string, string> = {
  'Property Higher or Lower?': '#c8c8c8',
  'Nailongify': '#ffb6d9',
  '137Games': '#a8d4ff',
};

export function MockupsPage() {
  return (
    <div className={classes.page}>
      {/* Sidebar */}
      <aside className={classes.sidebar}>
        <div className={classes.sidebarInner}>
          <div className={classes.sidebarIdentity}>
            <h2 className={classes.sidebarName}>Jeff Guo</h2>
            <p className={classes.sidebarRole}>SWE | Toronto</p>
          </div>

          <nav className={classes.sidebarNav}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={classes.navLink}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className={classes.sidebarSocials}>
            <a href={pageContent.socials.github} target="_blank" rel="noopener noreferrer" className={classes.socialLink}>GitHub</a>
            <a href={pageContent.socials.linkedin} target="_blank" rel="noopener noreferrer" className={classes.socialLink}>LinkedIn</a>
            <a href={`mailto:${pageContent.socials.email}`} className={classes.socialLink}>Email</a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={classes.socialLink}>Resume</a>
          </div>

        </div>
      </aside>

      {/* Main content */}
      <main className={classes.main}>
        <header className={classes.header}>
          <h1 className={classes.name}>Jeff Guo</h1>
          <p className={classes.role}>SWE | Toronto</p>
          <p className={classes.bio}>
            <a
              href="#education"
              className={classes.bioHighlight}
              style={{ '--hl-color': '#ffd000' } as React.CSSProperties}
              onClick={(e) => { e.preventDefault(); document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' }); }}
            >Math @ Waterloo</a>
            . SWE intern @{' '}
            <a
              href="#experience"
              className={classes.bioHighlight}
              style={{ '--hl-color': '#ffb0a0' } as React.CSSProperties}
              onClick={(e) => { e.preventDefault(); document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); }}
            >Superwhisper</a>
            . Shipped{' '}
            <a
              href="#projects"
              className={classes.bioHighlight}
              style={{ '--hl-color': '#a8d4ff' } as React.CSSProperties}
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            >macOS &amp; iOS apps</a>
            . 13.7M+ views on{' '}
            <a
              href="#content"
              className={classes.bioHighlight}
              style={{ '--hl-color': '#ffb6d9' } as React.CSSProperties}
              onClick={(e) => { e.preventDefault(); document.getElementById('content')?.scrollIntoView({ behavior: 'smooth' }); }}
            >tech content</a>
            . Looking for Summer 2027 SWE roles.
          </p>
        </header>

        {/* Education */}
        <section id="education" className={classes.section}>
          <h2 className={classes.sectionTitle}>Education</h2>
          <div className={classes.itemList}>
            {educationItems.map((item) => (
              <div key={item.school} className={classes.item}>
                <div className={classes.itemHeader}>
                  <div>
                    <div className={classes.titleWrap}>
                      <h3
                        className={classes.highlightTitle}
                        style={{ '--hl-color': EDUCATION_COLORS[item.school] || '#ffd000' } as React.CSSProperties}
                      >
                        {item.school}
                      </h3>
                    </div>
                    <p className={classes.itemSub}>{item.program}{item.gpa && ` — ${item.gpa} GPA`}</p>
                  </div>
                  <div className={classes.itemMeta}>
                    <span>{item.dateRange}</span>
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className={classes.section}>
          <h2 className={classes.sectionTitle}>Experience</h2>
          <div className={classes.itemList}>
            {experienceItems.map((item) => (
              <div key={`${item.company}-${item.role}`} className={classes.item}>
                <div className={classes.itemHeader}>
                  <div>
                    <div className={classes.titleWrap}>
                      <h3
                        className={classes.highlightTitle}
                        style={{ '--hl-color': EXPERIENCE_COLORS[item.company] || '#ffd000' } as React.CSSProperties}
                      >
                        {item.role}
                      </h3>
                    </div>
                    <p className={classes.itemSub}>
                      {item.companyLink ? (
                        <a href={item.companyLink} target="_blank" rel="noopener noreferrer" className={classes.itemLink}>
                          {item.company}
                        </a>
                      ) : (
                        item.company
                      )}
                    </p>
                  </div>
                  <div className={classes.itemMeta}>
                    <span>{item.dateRange}</span>
                    {item.location && <span>{item.location}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className={classes.section}>
          <h2 className={classes.sectionTitle}>Projects</h2>
          <div className={classes.projectGrid}>
            {otherProjects.map((project) => {
              const cardContent = (
                <>
                  <img src={project.imageSrc} alt={project.title} className={classes.projectImage} />
                  <div className={classes.projectBody}>
                    <div className={classes.titleWrap}>
                      <h3
                        className={classes.highlightTitle}
                        style={{ '--hl-color': PROJECT_COLORS[project.title] || '#ffd000' } as React.CSSProperties}
                      >
                        {project.title}
                      </h3>
                    </div>
                    <span className={classes.projectTech}>{project.tech.join(' / ')}</span>
                    <p className={classes.projectDesc}>{project.description}</p>
                  </div>
                </>
              );

              return project.demoLink ? (
                <a
                  key={project.title}
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classes.projectCard}
                >
                  {cardContent}
                </a>
              ) : (
                <div key={project.title} className={classes.projectCard}>
                  {cardContent}
                </div>
              );
            })}
          </div>
        </section>

        {/* Content */}
        <section id="content" className={classes.section}>
          <h2 className={classes.sectionTitle}>Content</h2>

          <p className={classes.statLine}>
            find me at{' '}
            <a href="https://www.instagram.com/jeffguo.md" target="_blank" rel="noopener noreferrer" className={classes.statLink} style={{ '--hl-color': '#ffb6d9' } as React.CSSProperties}>@jeffguo.md</a>
            {' '}on instagram (verified) · 13.7M+ views · 867K+ shares · 18.1K+ followers · creator of &ldquo;Claude&rsquo;s Plan&rdquo; (320K+ streams)
          </p>
          <p className={classes.statLine}>
            performed live at 7 solo tech shows across SF, San Jose, and Toronto — including{' '}
            <a href="https://www.instagram.com/techroastshow/" target="_blank" rel="noopener noreferrer" className={classes.statLink} style={{ '--hl-color': '#ffb0a0' } as React.CSSProperties}>@techroastshow</a>
            {' '}(up to 1,000 engineers), Rippling at SF Tech Week (4M views), and TRM Labs
          </p>
        </section>

        {/* Games */}
        <section id="games" className={classes.section}>
          <h2 className={classes.sectionTitle}>Games</h2>
          <div className={classes.projectGrid}>
            {gamesProjects.map((game) => {
              const cardContent = (
                <>
                  <img src={game.imageSrc} alt={game.title} className={classes.projectImage} />
                  <div className={classes.projectBody}>
                    <div className={classes.titleWrap}>
                      <h3
                        className={classes.highlightTitle}
                        style={{ '--hl-color': GAME_COLORS[game.title] || '#ffd000' } as React.CSSProperties}
                      >
                        {game.title}
                      </h3>
                    </div>
                    {game.subtitle && <p className={classes.projectDesc}>{game.subtitle}</p>}
                  </div>
                </>
              );

              return game.demoLink ? (
                <a
                  key={game.title}
                  href={game.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classes.projectCard}
                >
                  {cardContent}
                </a>
              ) : (
                <div key={game.title} className={classes.projectCard}>
                  {cardContent}
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className={classes.cta}>
          <h2 className={classes.ctaTitle}>{pageContent.cta.title}</h2>
          <p className={classes.ctaDesc}>{pageContent.cta.description}</p>
          <div className={classes.ctaButtons}>
            <a href={`mailto:${pageContent.socials.email}`} className={classes.ctaButton}>Get in touch</a>
            <a href={pageContent.socials.linkedin} target="_blank" rel="noopener noreferrer" className={classes.ctaButtonSecondary}>LinkedIn</a>
          </div>
        </section>
      </main>
    </div>
  );
}
