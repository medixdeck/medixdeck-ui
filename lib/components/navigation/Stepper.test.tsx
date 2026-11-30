import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { MedixProvider } from '../provider/MedixProvider';
import { Stepper } from './Stepper';

afterEach(cleanup);

it('lets users select reached steps after going back', () => {
  const onStepClick = vi.fn();
  render(
    <MedixProvider>
      <Stepper
        steps={[
          { id: 'one', title: 'Personal Info' },
          { id: 'two', title: 'Practice Setup' },
          { id: 'three', title: 'Final' },
        ]}
        currentStep={1}
        maxSelectableStep={2}
        onStepClick={onStepClick}
      />
    </MedixProvider>,
  );

  const reachedStep = screen.getByRole('button', { name: 'Practice Setup' });
  fireEvent.click(reachedStep);
  fireEvent.keyDown(reachedStep, { key: 'Enter' });
  fireEvent.keyDown(reachedStep, { key: ' ' });
  fireEvent.click(screen.getByText('Final'));

  expect(onStepClick.mock.calls).toEqual([[2], [2], [2]]);
  expect(screen.queryByRole('button', { name: 'Final' })).toBeNull();
});
