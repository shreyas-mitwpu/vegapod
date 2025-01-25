import { MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "@/components/ui/menubar"
import SetIP from './SetIP'
import DataLogFreq from './DataLogFreq'

const MenubarSetup = () => {
  return (
    <MenubarMenu>
      <MenubarTrigger>Setup</MenubarTrigger>
      <MenubarContent>
        <SetIP />
        <DataLogFreq />
        <MenubarSeparator />
        <MenubarItem onClick={() => {
          localStorage.clear()
          window.location.reload()
        }}>
          <p>Reset GUI</p>
        </MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  )
}

export default MenubarSetup