import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight, ArrowRight, Palette, HandHeart, Gift } from "lucide-react";
import type { CSSProperties, ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { storeOptions } from "@/lib/store-query";
import { pageHead } from "@/lib/metadata";
import { SoapFinder } from "@/components/store/soap-finder";
import { ProductCard } from "@/components/store/product-card";
import { PromiseStrip } from "@/components/store/store-shell";
import hero from "@/assets/editorial.asset.json";
import roses from "@/assets/rose-soaps.asset.json";
import wrapped from "@/assets/handmade-soaps.asset.json";
import bars from "@/assets/artisan-bars.asset.json";
import massage from "@/assets/massage-soaps.asset.json";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.query({ ...storeOptions, staleTime: "static" }),
  head: ({ loaderData }) =>
    pageHead(
      "Luvana — handmade soaps, candles & thoughtful gifts",
      "Love life. Explore Luvana’s handmade soaps, personal gifts and custom creations, made with love in Bangladesh.",
      loaderData?.content["hero_image"] === ""
        ? hero.url
        : (loaderData?.content["hero_image"] ?? hero.url),
    ),
  component: Home,
});

// Animation delay passed to CSS through the --d custom property.
const delay = (seconds: number): CSSProperties & { "--d": string } => ({ "--d": `${seconds}s` });

// Circular "seal" with text running around a heart.
function Seal({ className }: Readonly<{ className?: string }>): ReactElement {
  return (
    <div className={`seal ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="seal-ring">
        <defs>
          <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#seal-circle">
            HANDMADE · WITH LOVE · IN BANGLADESH · LOVE LIFE ·
          </textPath>
        </text>
      </svg>
      <span className="seal-heart">♡</span>
    </div>
  );
}

// Renders the hero title line by line, with the final word in italic.
function HeroTitle({ text }: Readonly<{ text: string }>): ReactElement {
  const lines = text.split("\n");
  return (
    <h1 className="hero-title">
      {lines.map((line, index) => {
        const isLast = index === lines.length - 1;
        const words = line.trim().split(" ");
        const lastWord = isLast && words.length > 1 ? words.pop() : undefined;
        return (
          <span className="hero-line" key={index}>
            <span style={delay(0.25 + index * 0.14)}>
              {words.join(" ")}
              {lastWord === undefined ? null : (
                <>
                  {" "}
                  <em>{lastWord}</em>
                </>
              )}
            </span>
          </span>
        );
      })}
    </h1>
  );
}

const steps = [
  {
    icon: Palette,
    title: "Choose your little details",
    text: "Your favourite colour, a scent you love and a personal touch.",
  },
  {
    icon: HandHeart,
    title: "Made by hand",
    text: "Each bar is made in small batches, so every one is a little different.",
  },
  {
    icon: Gift,
    title: "Wrapped to be given",
    text: "Finished with natural twine — ready to gift, or to keep for yourself.",
  },
];

function Home() {
  const { data: store } = useSuspenseQuery(storeOptions);
  const heroImage =
    store.content["hero_image"] === "" ? hero.url : (store.content["hero_image"] ?? hero.url);
  const heroTitle = (store.content["hero_title"] ?? "Little things.\nMade with love.").replaceAll(
    String.raw`\n`,
    "\n",
  );
  const featured = store.products.filter((product) => product.featured).slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <img
            className="hero-image"
            src={heroImage}
            alt="Luvana’s lavender and green handwrapped soaps arranged on lavender linen"
            fetchPriority="high"
          />
        </div>
        <div className="hero-veil" />
        <div className="hero-content">
          <span className="eyebrow hero-rise" style={delay(0.1)}>
            A little Luvana. A little love.
          </span>
          <HeroTitle text={heroTitle} />
          <p className="hero-rise" style={delay(0.6)}>
            {store.content["hero_subtitle"]}
          </p>
          <div className="hero-actions hero-rise" style={delay(0.75)}>
            <Button asChild size="lg" className="h-13 px-8">
              <Link to="/soaps">
                Shop soaps <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-13 px-8">
              <Link to="/customize">
                Make it yours <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <Seal className="hero-seal" />
        <div className="hero-scroll" aria-hidden="true">
          <span>Scroll</span>
          <i />
        </div>
      </section>

      <PromiseStrip />

      <div className="section-wrap finder-wrap reveal">
        <SoapFinder />
      </div>

      <section className="section-wrap">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">From our hands to your everyday</span>
            <h2>
              A few little <em>favourites.</em>
            </h2>
            <p>Thoughtfully made. Beautifully personal. Always a little Luvana.</p>
          </div>
          <Link to="/shop" className="text-link">
            Explore the collection <ArrowRight />
          </Link>
        </div>
        <div className="product-grid reveal-stagger">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">Find your little joy</span>
            <h2>
              Something for every <em>kind of love.</em>
            </h2>
          </div>
        </div>
        <div className="category-grid reveal-stagger">
          <Link to="/soaps" className="category-tile category-tile-tall reveal">
            <img src={wrapped.url} alt="Handwrapped handmade soaps" loading="lazy" />
            <div className="category-tile-label">
              <span className="category-index">01</span>
              <h3>Handmade soaps</h3>
              <ArrowUpRight className="category-arrow" />
            </div>
          </Link>
          <Link to="/gifts" className="category-tile reveal">
            <img
              src={roses.url}
              alt="Colourful rose-shaped soaps for personal gifts"
              loading="lazy"
            />
            <div className="category-tile-label">
              <span className="category-index">02</span>
              <h3>A thoughtful gift</h3>
              <ArrowUpRight className="category-arrow" />
            </div>
          </Link>
          <Link to="/customize" className="category-tile reveal">
            <img src={bars.url} alt="Blue and orange handmade patterned soap bars" loading="lazy" />
            <div className="category-tile-label">
              <span className="category-index">03</span>
              <h3>A little more you</h3>
              <ArrowUpRight className="category-arrow" />
            </div>
          </Link>
        </div>
      </section>

      <section className="custom-feature">
        <div className="custom-feature-media reveal">
          <img
            className="custom-feature-main"
            src={roses.url}
            alt="Luvana’s handmade rose-shaped soaps in pink, blue and yellow"
            loading="lazy"
          />
          <img
            className="custom-feature-float"
            src={massage.url}
            alt="Textured handmade massage soaps"
            loading="lazy"
          />
          <Seal className="custom-feature-seal" />
        </div>
        <div className="custom-feature-copy reveal">
          <span className="eyebrow eyebrow-light">Your colours. Your little details.</span>
          <h2>
            Your soap.
            <br />
            <em>Your style.</em>
          </h2>
          <p>
            Create a soap that feels uniquely yours. A favourite colour, a lovely scent, a message
            from the heart.
          </p>
          <ol className="steps reveal-stagger">
            {steps.map((step, index) => (
              <li key={step.title} className="reveal">
                <span className="step-icon">
                  <step.icon />
                </span>
                <div>
                  <strong>
                    <span className="step-number">0{index + 1}</span> {step.title}
                  </strong>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Button asChild size="lg" className="h-13 px-8">
            <Link to="/customize">
              Create your soap <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>

      <section className="story-band">
        <div className="blob blob-a" aria-hidden="true" />
        <div className="blob blob-b" aria-hidden="true" />
        <div className="story-inner reveal">
          <span className="eyebrow">Handmade, heart first.</span>
          <h2>
            Love life.
            <br />
            <em>Love the little things.</em>
          </h2>
          <p>{store.content["story"]}</p>
          <Button variant="outline" asChild size="lg">
            <Link to="/about">
              Meet Luvana <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
