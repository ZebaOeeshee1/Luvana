import { createFileRoute } from '@tanstack/react-router';
import { Collection } from '@/components/store/collection';
import { pageHead } from '@/lib/metadata';
export const Route=createFileRoute('/soaps')({head:()=>pageHead('Handmade soaps','Beautiful little bars. Made by hand, with a personal touch.'),component:Page});
function Page() { return <Collection title="Handmade soaps" description="Beautiful little bars. Made by hand, with a personal touch." category="soaps"/>; }
