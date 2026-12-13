import { MemoryRouter } from 'react-router-dom';
import Account from './account';
import { NotFound } from './not-found';
export default { title: 'Foodism/Account and errors', parameters: { layout: 'fullscreen' } };
export const MobileLogin = () => (
  <MemoryRouter>
    <Account />
  </MemoryRouter>
);
export const MissingPage = () => (
  <MemoryRouter>
    <NotFound />
  </MemoryRouter>
);
