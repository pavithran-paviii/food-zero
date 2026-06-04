import { useState } from 'react';
import { Arrow } from '../components/Arrow';
import { BlogCard } from './HomePage';
import { PageHeader } from './MenuPage';

const ALL_POSTS = [
  { cat: 'Nutrition', img: 'blog-1', title: 'Fruit and vegetables and protection against diseases', author: 'Jane Cooper' },
  { cat: 'Recipes', img: 'menu-food-1', title: "Asparagus Spring Salad with Rocket, Goat's Cheese", author: 'Dianne Russell' },
  { cat: 'Lifestyle', img: 'food-diet', title: 'Start to plan your diet today with whole foods', author: 'Robert Fox' },
  { cat: 'Recipes', img: 'food-spices', title: 'The quiet power of spices in a balanced kitchen', author: 'Cody Fisher' },
];

export default function BlogPage({ onOpen, onNav }) {
  const [page, setPage] = useState(1);
  return (
    <div>
      <PageHeader title="From the Journal" crumb="Blogs" img="blog-1" onOpen={onOpen} onNav={onNav} />
      <section className="fz-bloglist fz-section">
        <div className="fz-bloglist__grid">
          {ALL_POSTS.map(p => <BlogCard key={p.title} post={p} onNav={onNav} />)}
        </div>
        <div className="fz-pagination">
          {[1, 2, 3].map(n => (
            <button
              key={n}
              className={'fz-page' + (n === page ? ' is-active' : '')}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}
          <button
            className="fz-page fz-page--next"
            onClick={() => setPage(Math.min(3, page + 1))}
          >
            <Arrow w={34} color="var(--ink)" />
          </button>
        </div>
      </section>
    </div>
  );
}
