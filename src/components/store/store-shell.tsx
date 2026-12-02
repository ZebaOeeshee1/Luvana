import { Link } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  Menu,
  ArrowUpRight,
  MessageCircle,
  Leaf,
  Gift,
  Truck,
  Sparkles,
  ArrowUp,
} from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/store/brand-icons";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { storeOptions, sessionOptions } from "@/lib/store-query";
import barsImage from "@/assets/artisan-bars.asset.json";
import rosesImage from "@/assets/rose-soaps.asset.json";
import wrappedImage from "@/assets/handmade-soaps.asset.json";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop all" },
  { to: "/soaps", label: "Soaps" },
  { to: "/candles", label: "Candles" },
  { to: "/gifts", label: "Gift sets" },
  { to: "/customize", label: "Make your own soap" },
  { to: "/custom-orders", label: "Custom orders" },
  { to: "/about", label: "Our story" },
];
export function StoreHeader(): ReactElement {
  const { data: store } = useSuspenseQuery(storeOptions);
  const { data: user } = useQuery(sessionOptions);
  const [help, setHelp] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = (): void => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  const announcement = store.content["announcement"] ?? "";
  return (
    <>
      <div className="announcement" aria-label={announcement}>
        <div className="marquee" aria-hidden="true">
          {Array.from({ length: 2 }, (_, copy) => (
            <div className="marquee-track" key={copy}>
              {Array.from({ length: 4 }, (_item, index) => (
                <span key={index}>
                  {announcement}
                  <span className="marquee-dot">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="header-main">
          <div className="header-greeting text-xs text-muted-foreground">
            Handmade happiness, just for you.
          </div>
          <div className="mobile-menu">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetTitle>Luvana</SheetTitle>
                <SheetDescription>Love life.</SheetDescription>
                <nav className="mt-8 grid gap-5">
                  {navItems.map((item) => (
                    <SheetClose asChild key={item.to}>
                      <Link to={item.to}>{item.label}</Link>
                    </SheetClose>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
          <Link to="/" aria-label="Luvana home">
            <div className="wordmark">
              LUVANA
            </div>
            <div className="brand-tagline">Love life.</div>
          </Link>
          <div className="flex items-center justify-end gap-1 sm:gap-3">
            <Button variant="ghost" size="icon" asChild title="Search">
              <Link to="/shop">
                <Search />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              title={user === null || user === undefined ? "Sign in" : "My account"}
            >
              <Link to={user === null || user === undefined ? "/auth" : "/account"}>
                <UserRound />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              title="Wishlist"
              className="hidden sm:inline-flex"
            >
              <Link to="/wishlist">
                <Heart />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild title="Shopping bag">
              <Link to="/cart">
                <ShoppingBag />
              </Link>
            </Button>
          </div>
        </div>
        <nav className="nav-row">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} activeOptions={{ exact: true }}>
              {item.label}
              {item.to === "/customize" ? <span className="nav-spark">✧</span> : null}
            </Link>
          ))}
        </nav>
      </header>
      <Button
        className="help-float size-12"
        onClick={() => {
          setHelp(true);
        }}
        aria-label="Contact Luvana"
      >
        <MessageCircle />
      </Button>
      <Dialog open={help} onOpenChange={setHelp}>
        <DialogContent>
          <DialogTitle>A little conversation, a little Luvana.</DialogTitle>
          <DialogDescription>
            Questions about a soap, a gift or a custom creation?
          </DialogDescription>
          <Button asChild>
            <Link
              to="/custom-orders"
              onClick={() => {
                setHelp(false);
              }}
            >
              Send a custom request <ArrowUpRight />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link
              to="/faq"
              onClick={() => {
                setHelp(false);
              }}
            >
              Browse common questions
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
const promises = [
  { icon: Leaf, label: "Lovingly handmade" },
  { icon: Gift, label: "Made to feel personal" },
  { icon: Truck, label: "Based in Bangladesh" },
  { icon: Heart, label: "Little things, lots of love" },
  { icon: Sparkles, label: "Your colours, your scent" },
];
export function PromiseStrip(): ReactElement {
  return (
    <div className="promise-strip">
      <ul className="sr-only">
        {promises.map((item) => (
          <li key={item.label}>{item.label}</li>
        ))}
      </ul>
      <div className="marquee marquee-slow" aria-hidden="true">
        {Array.from({ length: 2 }, (_, copy) => (
          <div className="marquee-track" key={copy}>
            {[...promises, ...promises].map((item, index) => (
              <span className="promise-item" key={index}>
                <item.icon />
                {item.label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
const INSTAGRAM_URL = "https://www.instagram.com/lovelifeluvana/";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61579029328423";

export function StoreFooter(): ReactElement {
  return (
    <footer className="footer">
      <div className="footer-top">
        <section className="social-card reveal" aria-labelledby="social-card-title">
          <div className="social-card-copy">
            <span className="eyebrow">Stay a little closer</span>
            <h2 id="social-card-title">
              Follow the little things
              <br />
              <em>we make with love.</em>
            </h2>
            <p>
              New soaps, behind-the-scenes moments and little gift ideas — first on
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="social-handle">
                @lovelifeluvana
              </a>
            </p>
            <div className="social-actions">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="social-btn social-btn-solid"
              >
                <InstagramIcon /> Follow on Instagram
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="social-btn">
                <FacebookIcon /> Facebook
              </a>
            </div>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="social-stack"
            aria-label="See more on Luvana’s Instagram"
          >
            <img src={barsImage.url} alt="" loading="lazy" className="social-photo social-photo-1" />
            <img src={rosesImage.url} alt="" loading="lazy" className="social-photo social-photo-2" />
            <img
              src={wrappedImage.url}
              alt=""
              loading="lazy"
              className="social-photo social-photo-3"
            />
            <span className="social-stack-badge">
              <InstagramIcon />
            </span>
          </a>
        </section>
      </div>

      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="wordmark">
            LUVANA
          </Link>
          <p>
            Love life. Love the little things.
            <br />
            Handmade with love, in Bangladesh.
          </p>
        </div>
        <nav aria-label="Shop">
          <h4>Your little Luvana</h4>
          <Link to="/soaps">Handmade soaps</Link>
          <Link to="/candles">Candles</Link>
          <Link to="/gifts">Thoughtful gifts</Link>
          <Link to="/customize">Make your own soap</Link>
        </nav>
        <nav aria-label="Help">
          <h4>Let’s connect</h4>
          <Link to="/about">Our story</Link>
          <Link to="/custom-orders">Custom orders</Link>
          <Link to="/faq">Questions & care</Link>
          <Link to="/policies">Delivery & policies</Link>
        </nav>
        <nav aria-label="Account">
          <h4>Made for you</h4>
          <Link to="/account">My account</Link>
          <Link to="/wishlist">My wishlist</Link>
          <Link to="/admin">Owner studio</Link>
        </nav>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        LUVANA
      </div>

      <div className="footer-bottom">
        <span>© 2026 Luvana. Made with love in Bangladesh.</span>
        <span className="footer-bottom-meta">Prices in BDT (৳)</span>
        <button
          type="button"
          className="back-to-top"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Back to top <ArrowUp />
        </button>
      </div>
    </footer>
  );
}
