import { ArrowUpRight } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer>
      <a className="wordmark" href="#home">
        <span>
          <span className="orange">&lt;</span>Michael Justice<span className="orange">/&gt;</span>
        </span>
      </a>
      {/* <span>© {new Date().getFullYear()} · Thoughtfully Engineered. Personally Made.</span> */}
      <a href="#home">
        BACK TO TOP <ArrowUpRight size={13} />
      </a>
    </footer>
  );
}
