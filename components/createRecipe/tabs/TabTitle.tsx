import { Icon } from "@/components/icon"

export const TabTitle = ({ title, icon, done }: { title: string, icon: string, done: boolean }) => {
  return (
    <div className="flex flex-row items-center justify-between space-x-2">
      <div className="flex flex-row items-center justify-center gap-2">

        <Icon name={icon} className="w-4 h-4" />


        <span>{title}</span>
      </div>

      {done ? <Icon name="check" className="w-4 h-4" /> : <div className="w-4 h-4"></div>}
    </div>
  )
}