import { createFileRoute } from '@tanstack/react-router';
import { Collection } from '@/components/store/collection';
import { pageHead } from '@/lib/metadata';
export const Route=createFileRoute('/gifts')({head:()=>pageHead('Give a little Luvana.','Thoughtful gifts, personal touches and little reasons to smile.'),component:Page});
function Page() { return <Collection title="Give a little Luvana." description="Thoughtful gifts, personal touches and little reasons to smile." category="gifts"/>; }
