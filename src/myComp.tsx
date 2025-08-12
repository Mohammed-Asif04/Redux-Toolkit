import  React from "react"
import { useAppSelector } from "./redux/hooks"

export const MyComp: React.FC = () => {
    const count = useAppSelector(s => s.counter )
    return(
        <h1>My Comp is {count}</h1>
    )
}
