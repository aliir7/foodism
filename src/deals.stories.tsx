import { MemoryRouter } from 'react-router-dom';
import Offers, { Builder } from './offers';
import { Footer } from './footer';
import { BranchInfo } from './branch';
export default { title: 'Foodism/Offers and branch', parameters: { layout: 'fullscreen' } };
export const Campaign = () => (
  <MemoryRouter>
    <Offers />
    <Footer />
  </MemoryRouter>
);
export const BuildCombo = () => <Builder />;
export const Location = () => (
  <div className="max-w-md p-6">
    <BranchInfo />
  </div>
);
