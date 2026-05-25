import { Code2, ExternalLink, FlaskConical, GitBranch } from 'lucide-react';

const projects = [
  {
    icon: GitBranch,
    title: 'Module 18 Blog',
    description: 'Redux blog with posts, routes, forms, edit and delete flow.',
    href: 'https://github.com/Karski7/module-18-blog',
  },
  {
    icon: ExternalLink,
    title: 'Module 19 Weather',
    description: 'Weather API search with loader, error handling and summary view.',
    href: 'https://github.com/Karski7/module-19-weather',
  },
  {
    icon: Code2,
    title: 'Module 19 Blog',
    description: 'Blog with Quill editor, DatePicker, validation and categories.',
    href: 'https://github.com/Karski7/module-19-blog',
  },
  {
    icon: FlaskConical,
    title: 'Module 20 Tests',
    description: 'Currency converter with utility, component and negative-case tests.',
    href: 'https://github.com/Karski7/module-20-tests',
  },
];

const App = () => (
  <main>
    <section className="summary">
      <p className="eyebrow">Kodilla module 21</p>
      <h1>React summary</h1>
      <p className="lead">
        A published overview page collecting the React work prepared across the
        final workshop modules.
      </p>
      <div className="project-grid">
        {projects.map(({ icon: Icon, title, description, href }) => (
          <article className="project-card" key={title}>
            <Icon aria-hidden="true" size={28} />
            <h2>{title}</h2>
            <p>{description}</p>
            <a href={href}>Open repository</a>
          </article>
        ))}
      </div>
    </section>
  </main>
);

export default App;
