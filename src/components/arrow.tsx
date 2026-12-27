import { ArrowRight } from 'lucide-react';

export function Arrow({ small = false }: { small?: boolean }) {
 return <span className={`arrow-circle${small ? ' small' : ''}`}><ArrowRight aria-hidden="true" strokeWidth={1.7} /></span>;
}
