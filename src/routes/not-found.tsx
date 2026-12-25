import { NotFound } from '~/components/common/NotFound';
import { profile } from '~/data/profile';

export const meta = () => [
  { title: `Page not found | ${profile.shortName}` },
  { name: 'robots', content: 'noindex' },
];

export default NotFound;
