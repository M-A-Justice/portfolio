import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import ProjectDocuments from '../../app/components/project-documents';
import { fullProject, project } from './fixtures';

it('omits the document section when there are no documents', () => {
  const { container } = render(<ProjectDocuments selected={project} />);
  expect(container).toBeEmptyDOMElement();
});
it('renders previews, accurate page and size metadata, view links, and downloads', () => {
  render(<ProjectDocuments selected={fullProject} />);
  expect(
    screen.getByRole('region', { name: 'From inspection to deliverable.' }),
  ).toBeInTheDocument();
  for (const doc of fullProject.documents!) {
    const card = screen.getByRole('heading', { name: doc.title }).closest('article')!;
    expect(card).toHaveTextContent(`${doc.pages} ${doc.pages === 1 ? 'PAGE' : 'PAGES'}`);
    expect(card).toHaveTextContent(`${Math.round(doc.bytes / 1024)} KB`);
    expect(within(card).getByRole('img')).toHaveAttribute('src', doc.preview);
    for (const link of within(card).getAllByRole('link'))
      expect(link).toHaveAttribute('href', doc.src);
    expect(within(card).getByRole('link', { name: `Download ${doc.title} PDF` })).toHaveAttribute(
      'download',
    );
    for (const link of within(card)
      .getAllByRole('link')
      .filter((link) => !link.hasAttribute('download'))) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
    expect(card).toHaveTextContent(doc.description);
  }
});
