import { render } from '@testing-library/react';

import EcommerceDashboardUi from './ui';

describe('EcommerceDashboardUi', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<EcommerceDashboardUi />);
    expect(baseElement).toBeTruthy();
  });
});
