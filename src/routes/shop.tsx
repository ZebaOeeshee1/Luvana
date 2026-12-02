import { createFileRoute } from '@tanstack/react-router';
import { Collection } from '@/components/store/collection';
import { pageHead } from '@/lib/metadata';
export const Route=createFileRoute('/shop')({head:()=>pageHead('The little Luvana collection','Handmade soaps, thoughtful gifts and little things to love.'),component:Page});
function Page() { return <Collection title="The little Luvana collection" description="Handmade soaps, thoughtful gifts and little things to love."/>; }
