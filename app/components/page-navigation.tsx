const portfolioPages = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function PageNavigation({ activePage }: { activePage: string }) {
  return (
    <nav className="page-navigation" aria-label="Page navigation">
      {portfolioPages.map((page, index) => (
        <a
          key={page.id}
          href={`#${page.id}`}
          aria-label={`Page ${index + 1}: ${page.label}`}
          aria-current={activePage === page.id ? 'location' : undefined}
        >
          <span className="page-navigation-label" aria-hidden="true">
            {String(index + 1).padStart(2, '0')} / {page.label}
          </span>
          <span className="page-dot" aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
