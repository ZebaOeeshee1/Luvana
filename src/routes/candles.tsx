import { createFileRoute } from '@tanstack/react-router';
import { Collection } from '@/components/store/collection';
import { pageHead } from '@/lib/metadata';
export const Route=createFileRoute('/candles')({head:()=>pageHead('A little light. A lot of love.','Handmade candles for your cosy corners and quiet moments.'),component:Page});
function Page() { return <Collection title="A little light. A lot of love." description="Handmade candles for your cosy corners and quiet moments." category="candles"/>; }
