
import Link from "next/link";
export default function Navbar(){
  return (
    <nav className="p-4 border-b space-x-4">
      <Link href="/dashboard/add-card">Add Card</Link>
      <Link href="/dashboard/inventory">Inventory</Link>
    </nav>
  )
}
