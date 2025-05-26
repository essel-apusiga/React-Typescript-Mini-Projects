
import type { Meta, StoryObj } from "@storybook/react";
import ModeToggler   from "./Toggler";
const meta: Meta<typeof ModeToggler > = {
  title: "Atoms/ModeToggler ",
  component: ModeToggler ,
};

export default meta;

type Story = StoryObj<typeof ModeToggler >;

export const Default: Story = {
    render: () => <ModeToggler/>,
};