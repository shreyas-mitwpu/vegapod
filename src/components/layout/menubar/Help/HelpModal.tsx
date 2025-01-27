import { MenubarTrigger } from '@/components/ui/menubar'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, } from "@/components/ui/dialog"
import { Smile } from 'lucide-react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, } from "@/components/ui/table"

const HelpModal = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <MenubarTrigger>Help</MenubarTrigger>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className='flex gap-2 items-center '><Smile /> Help</DialogTitle>
          <DialogDescription>
            It's okay to ask for help, 
            {/* contact Atharv 😎!! great guy, he will help you out.<br /> */} <a href='mailto:arbatatharva130@gmail.com' className='text-blue-600'>arbatatharva130@gmail.com</a>
          </DialogDescription>
        </DialogHeader>
        <div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="">Shortcut name</TableHead>
                <TableHead className="">Key Binding</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {
                Shortcuts.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className=" font-medium">{item.name}</TableCell>
                    <TableCell className=" text-mono">{item.key}</TableCell>
                  </TableRow>
                ))
              }
              
            </TableBody>
          </Table>
        </div>
        <DialogFooter>

        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default HelpModal


const Shortcuts = [
  {
    name: 'Copy',
    key: 'Ctrl + C',
  },
  {
    name: 'Paste',
    key: 'Ctrl + V',
  },
  {
    name: 'Emergency Brake',
    key: 'Esc',
  },
  {
    name: 'Release Emergency Brake',
    key: 'Ctrl + E',
  },
  {
    name: 'Terminal',
    key: 'T',
  },
  {
    name: 'Toggle Sidebar',
    key: 'Ctrl + B'
  },
  {
    name: 'Genral Profile',
    key: 'Ctrl + 1'
  },
  {
    name: 'Levitation-test Profile',
    key: 'Ctrl + 2'
  },
  {
    name: 'Terminal',
    key: 'Ctrl + 3'
  },
  {
    name: 'Motor-test Profile',
    key: 'Ctrl + 4'
  },
  {
    name: 'Data Logs Profile',
    key: 'Ctrl + 5'
  },
]