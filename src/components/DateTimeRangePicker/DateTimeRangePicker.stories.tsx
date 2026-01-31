import type { Meta, StoryObj } from '@storybook/react';
import { DateTimeRangePicker } from './DateTimeRangePicker';

const meta: Meta<typeof DateTimeRangePicker> = {
    title: 'Components/DateTimeRangePicker',
    component: DateTimeRangePicker,
    parameters: {
        layout: 'centered',
    },
};

export default meta;
type Story = StoryObj<typeof DateTimeRangePicker>;

export const Default: Story = {};

export const AsiaKolkata: Story = {
    args: {
        initialTimeZone: 'Asia/Kolkata',
    },
};

export const DSTTransition: Story = {
    args: {
        initialTimeZone: 'America/New_York',
    },
};

export const PresetsOnly: Story = {
    play: async ({ canvasElement }) => {
        const buttons = canvasElement.querySelectorAll('button');
        buttons[0]?.click(); // Today
        buttons[1]?.click(); // Last 7 days
    },
};

export const KeyboardNavigation: Story = {
    parameters: {
        docs: {
            description: {
                story:
                    'Use arrow keys to navigate dates, Enter to select. Home/End/PageUp/PageDown supported.',
            },
        },
    },
};
