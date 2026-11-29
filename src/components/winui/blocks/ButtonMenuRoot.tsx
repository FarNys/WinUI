import { Menu } from '@base-ui/react/menu'

export function ButtonMenuRoot({ modal = false, ...props }: Menu.Root.Props) {
  return <Menu.Root {...props} modal={modal} />
}
