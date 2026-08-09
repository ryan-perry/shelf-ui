import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Optional card title",
    },
    children: {
      control: "text",
      description: "Card content",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: "Card Title",
    children: "This is some card content.",
  },
};

export const WithoutTitle: Story = {
  args: {
    children: "A card with no title, just content.",
  },
};

export const LongContent: Story = {
  args: {
    title: "Long Content Card",
    children:
      "This card has a longer body to show how it handles more content gracefully. It should expand naturally without breaking the layout.",
  },
};
