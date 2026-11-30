import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Stepper } from './Stepper';

const meta: Meta<typeof Stepper> = {
  title: 'Navigation/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  argTypes: {
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    colorScheme: { control: 'select', options: ['blue', 'purple'] },
    currentStep: { control: { type: 'number', min: 1, max: 5 } },
  },
};

export default meta;
type Story = StoryObj<typeof Stepper>;

const steps = [
  { id: 1, title: 'Account Info', description: 'Basic details' },
  { id: 2, title: 'Medical History', description: 'Past conditions' },
  { id: 3, title: 'Verify Identity', description: 'Upload ID' },
  { id: 4, title: 'Complete', description: 'Done!' },
];

export const Step1: Story = { args: { steps, currentStep: 1 } };
export const Step2: Story = { args: { steps, currentStep: 2 } };
export const Step3: Story = { args: { steps, currentStep: 3 } };
export const Completed: Story = { args: { steps, currentStep: 5 } };

export const Clickable: Story = {
  args: { steps, currentStep: 3, maxSelectableStep: 3 },
  render: function ClickableStepper(args) {
    const [currentStep, setCurrentStep] = useState(args.currentStep);
    return <Stepper {...args} currentStep={currentStep} onStepClick={setCurrentStep} />;
  },
};

export const Vertical: Story = {
  args: { steps, currentStep: 3, orientation: 'vertical' },
};

export const Purple: Story = {
  args: { steps, currentStep: 2, colorScheme: 'purple' },
};
