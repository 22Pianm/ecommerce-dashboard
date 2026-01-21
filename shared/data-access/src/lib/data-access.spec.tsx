import { render } from '@testing-library/react';

import EcommerceDashboardDataAccess from './data-access';

describe('EcommerceDashboardDataAccess', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<EcommerceDashboardDataAccess />);
    expect(baseElement).toBeTruthy();
  });
});
