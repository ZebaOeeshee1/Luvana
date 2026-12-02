import { createFileRoute,Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { storeOptions } from '@/lib/store-query';
import { pageHead } from '@/lib/metadata';
import photo from '@/assets/handmade-soaps.asset.json';
export const Route=createFileRoute('/about')({head:()=>pageHead('The Luvana story','A boutique handmade soap, candle and personal gift brand. Love life, love the little things.'),component:Page});
function Page() {const {data:store}=useSuspenseQuery(storeOptions);return <><div className="page-heading"><span className="eyebrow">HANDMADE, HEART FIRST</span><h1>A little love, in everything.</h1></div><section className="section-wrap detail-layout"><img src={photo.url} alt="Luvana handmade soaps wrapped with natural twine"/><div className="self-center"><h2 className="text-5xl mb-6">Luvana. Love life.</h2><p>{store.content['story']}</p><p className="mt-5 mb-8">Handmade soaps, candles, personalised creations and gifts. Made in Bangladesh, with love.</p><Button asChild><Link to="/soaps">Find your little Luvana</Link></Button></div></section></>;}
