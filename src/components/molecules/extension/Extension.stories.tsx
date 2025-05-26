
import type { Meta, StoryObj } from "@storybook/react";
import Extension   from "./Extension";
const meta: Meta<typeof Extension > = {
  title: "Atoms/Extension ",
  component: Extension ,
};

export default meta;

type Story = StoryObj<typeof Extension >;

export const Default: Story = {
    render: () => <Extension/>,
};