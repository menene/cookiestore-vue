import Button from "@/components/ui/Button.vue"

export default {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "icon"],
    },
    disabled: {
      control: "boolean",
    },
  },
  render: (args) => ({
    components: { Button },
    setup() {
      return { args }
    },
    template: `<Button v-bind="args">{{ args.label }}</Button>`,
  }),
}

export const Default = {
  args: {
    label: "Agregar al carrito",
  },
}

export const Destructive = {
  args: {
    variant: "destructive",
    label: "Eliminar",
  },
}

export const Outline = {
  args: {
    variant: "outline",
    label: "Ver detalles",
  },
}

export const Secondary = {
  args: {
    variant: "secondary",
    label: "Secundario",
  },
}

export const Ghost = {
  args: {
    variant: "ghost",
    label: "Accion fantasma",
  },
}

export const Small = {
  args: {
    size: "sm",
    label: "Agregar",
  },
}

export const Large = {
  args: {
    size: "lg",
    label: "Confirmar pedido",
  },
}

export const Disabled = {
  args: {
    disabled: true,
    label: "No disponible",
  },
}
