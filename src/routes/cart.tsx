import { createFileRoute,Link } from '@tanstack/react-router';
import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/metadata';
export const Route=createFileRoute('/cart')({head:()=>pageHead('Your shopping bag','Your handmade Luvana creations, all in one place.'),component:Page});
function Page(){return <><div className="page-heading"><h1>Your little bag of love.</h1></div><section className="section-wrap"><div className="empty-state"><ShoppingBag className="size-9 mx-auto text-muted-foreground"/><h2>Your bag is waiting for something lovely.</h2><p>Online checkout is not open yet. Explore the collection or send us a custom request.</p><Button asChild><Link to="/shop">Explore Luvana</Link></Button></div></section></>;}
