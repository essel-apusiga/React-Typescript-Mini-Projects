
import type { Meta, StoryObj } from "@storybook/react";
import Badge   from "./Badge";
const meta: Meta<typeof Badge > = {
  title: "Atoms/Badge ",
  component: Badge ,
  argTypes: {
    children: { control: 'text' },
    variant: {
        control: 'radio',
        options: ['default', 'active'],
    }
  }
};

export default meta;

type Story = StoryObj<typeof Badge >;

export const Default: Story = {
    args: {
      children: 'Badge',
      variant: 'default',
    },
    render: (args) => <Badge {...args} />,
};