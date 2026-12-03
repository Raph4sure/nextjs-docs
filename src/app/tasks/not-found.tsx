import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>Not Task was saved</h1>
      <p>It seems you do not have any task saved</p>
      <Link href='/'>Return Home</Link>
    </div>
  )
}