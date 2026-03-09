import { useSelector } from "react-redux"

const Footer = () => {
  const count = useSelector((state) => state.counter.value)

  return (
    <div>{count}</div>
  )
}

export default Footer