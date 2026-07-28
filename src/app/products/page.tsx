import { redirect } from 'next/navigation';

// /products now redirects to /marketplace — all products live there
export default function ProductsPage() {
  redirect('/marketplace');
}
