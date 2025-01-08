import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Component() {
  return (
    <Tabs defaultValue="tab-1">
      <TabsList className="relative h-auto w-full gap-0.5 bg-transparent p-0 before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-zinc-200 dark:before:bg-zinc-800">
        <TabsTrigger
          value="tab-1"
          className="overflow-hidden rounded-b-none border-x border-t border-zinc-200 bg-zinc-100 py-2 data-[state=active]:z-10 data-[state=active]:shadow-none dark:border-zinc-800 dark:bg-zinc-800"
        >
          Tab 1
        </TabsTrigger>
        <TabsTrigger
          value="tab-2"
          className="overflow-hidden rounded-b-none border-x border-t border-zinc-200 bg-zinc-100 py-2 data-[state=active]:z-10 data-[state=active]:shadow-none dark:border-zinc-800 dark:bg-zinc-800"
        >
          Tab 2
        </TabsTrigger>
        <TabsTrigger
          value="tab-3"
          className="overflow-hidden rounded-b-none border-x border-t border-zinc-200 bg-zinc-100 py-2 data-[state=active]:z-10 data-[state=active]:shadow-none dark:border-zinc-800 dark:bg-zinc-800"
        >
          Tab 3
        </TabsTrigger>
      </TabsList>
      <TabsContent value="tab-1">
        <p className="p-4 text-center text-xs text-zinc-500 dark:text-zinc-400">Content for Tab 1</p>
      </TabsContent>
      <TabsContent value="tab-2">
        <p className="p-4 text-center text-xs text-zinc-500 dark:text-zinc-400">Content for Tab 2</p>
      </TabsContent>
      <TabsContent value="tab-3">
        <p className="p-4 text-center text-xs text-zinc-500 dark:text-zinc-400">Content for Tab 3</p>
      </TabsContent>
    </Tabs>
  );
}
