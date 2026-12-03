// No. 03 Jakob's Law: find the cart in a conventional shop and in an unusual one.
import { useRef, useState } from "react";
import { Icon } from "../components/icons";
import { CompareVersions, ExperimentFrame, Feedback, InformalNote, Meter } from "../components/ui";
import { shuffle } from "../museumData";

/** A tappable area of a fictional shop. */
function ShopButton({ label, onPick, children, className = "" }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onPick}
      className={`lm-shop-btn ${className}`}
    >
      {children}
    </button>
  );
}

/** `onPick(isCart, whatWasTapped)` */
function FamiliarShop({ onPick }) {
  const pick =
    (what, isCart = false) =>
    () =>
      onPick(isCart, what);
  return (
    <div className="flex flex-col border border-[#cfcfcf] bg-white text-[#1e1e1e]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6e6e6] px-3 py-1">
        <ShopButton label="Fernhouse home" onPick={pick("the logo")}>
          <strong className="text-[16px] tracking-tight">Fernhouse</strong>
        </ShopButton>
        <div className="hidden gap-1 sm:flex">
          {["New", "Bags", "Home", "Sale"].map((name) => (
            <ShopButton key={name} label={name} onPick={pick(`“${name}”`)}>
              {name}
            </ShopButton>
          ))}
        </div>
        <div className="flex">
          <ShopButton label="Search" onPick={pick("search")}>
            <Icon name="search" size={18} />
          </ShopButton>
          <ShopButton label="Account" onPick={pick("your account")}>
            <Icon name="user" size={18} />
          </ShopButton>
          <ShopButton label="Cart, 2 items" onPick={pick("cart", true)}>
            <Icon name="shoppingCart" size={18} />
            <span className="text-[11px]">2</span>
          </ShopButton>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {[0, 1, 2].map((index) => (
          <div key={index} className="h-20 bg-[#eeeae2]" />
        ))}
      </div>
    </div>
  );
}

function UnusualShop({ onPick }) {
  const pick =
    (what, isCart = false) =>
    () =>
      onPick(isCart, what);
  return (
    <div className="flex border border-[#cfcfcf] bg-[#fdfaf3] text-[#1e1e1e]">
      <div className="flex flex-col border-r border-[#e6e6e6] py-1">
        <ShopButton label="Discover" onPick={pick("“Discover”")}>
          <Icon name="circle" size={16} />
        </ShopButton>
        <ShopButton label="Wishlist" onPick={pick("the heart")}>
          <Icon name="heart" size={16} />
        </ShopButton>
        <ShopButton label="Collections" onPick={pick("a square")}>
          <Icon name="square" size={16} />
        </ShopButton>
        <ShopButton label="Seek" onPick={pick("“Seek”")}>
          <Icon name="telescope" size={16} />
        </ShopButton>
      </div>
      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between px-2 py-1">
          <ShopButton label="Menu" onPick={pick("the menu")}>
            <Icon name="menu" size={18} />
          </ShopButton>
          <ShopButton label="Fernhouse home" onPick={pick("the logo")}>
            <strong className="text-[16px] italic tracking-tight">fernhouse</strong>
          </ShopButton>
          <ShopButton label="What’s new" onPick={pick("the sparkles")}>
            <Icon name="sparkles" size={16} />
          </ShopButton>
        </div>
        <div className="grid grid-cols-3 gap-2 px-3 pb-2">
          {[0, 1, 2].map((index) => (
            <div key={index} className="h-16 bg-[#eeeae2]" />
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-[#e6e6e6] px-2 py-1">
          <ShopButton label="Tote, 2 items" onPick={pick("cart", true)}>
            <Icon name="package" size={16} />
            <span className="text-[12px]">Tote · 2</span>
          </ShopButton>
          <ShopButton label="Shapes" onPick={pick("a triangle")}>
            <Icon name="triangle" size={16} />
          </ShopButton>
        </div>
      </div>
    </div>
  );
}

const seconds = (ms) => `${(ms / 1000).toFixed(1)} s`;

function CartExperiment({ onComplete }) {
  const [order, setOrder] = useState(["familiar", "novel"]);
  const [step, setStep] = useState(-1); // -1 not started, 0 and 1 the shops, 2 finished
  const [results, setResults] = useState({}); // layout → { ms, wrong }
  const [wrong, setWrong] = useState(0);
  const [message, setMessage] = useState("");
  const startedAt = useRef(0);
  const layout = step >= 0 && step < 2 ? order[step] : null;

  const start = () => {
    setOrder(shuffle(["familiar", "novel"]));
    setResults({});
    setStep(0);
    setWrong(0);
    setMessage("");
    startedAt.current = performance.now();
  };

  const pick = (isCart, what) => {
    if (!layout) return;
    if (!isCart) {
      setWrong((count) => count + 1);
      setMessage(`That’s ${what}, not the cart.`);
      return;
    }
    setResults({
      ...results,
      [layout]: { ms: Math.round(performance.now() - startedAt.current), wrong },
    });
    setWrong(0);
    if (step === 0) {
      setMessage("Found it. Next store…");
      setStep(1);
      startedAt.current = performance.now();
    } else {
      setMessage("");
      setStep(2);
      onComplete();
    }
  };

  const reset = () => {
    setStep(-1);
    setResults({});
    setWrong(0);
    setMessage("");
  };

  const { familiar, novel } = results;
  const max = Math.max(familiar?.ms ?? 0, novel?.ms ?? 0, 1);

  return (
    <ExperimentFrame
      title="find the cart"
      status={layout ? `Store ${step + 1} of 2` : undefined}
      onReset={reset}
      aside={
        <>
          <span className="lm-placard">Time to find the cart · informal</span>
          <Meter
            label="Familiar layout"
            value={familiar?.ms ?? 0}
            max={max}
            display={familiar ? `${seconds(familiar.ms)} · ${familiar.wrong} wrong` : "—"}
          />
          <Meter
            label="Unusual layout"
            value={novel?.ms ?? 0}
            max={max}
            display={novel ? `${seconds(novel.ms)} · ${novel.wrong} wrong` : "—"}
            tone="signal"
          />
          {step === 2 && familiar && novel ? (
            <Feedback
              tone="correct"
              kicker="What you just felt"
              title={novel.ms > familiar.ms ? "Your habits did the work" : "You beat the odds"}
            >
              {novel.ms > familiar.ms
                ? `The familiar store took ${seconds(familiar.ms)}; the unusual one ${seconds(novel.ms)}. You didn’t read the first header — you knew where carts live.`
                : "You found the unusual cart quickly — maybe because you’d just seen the store. Order and luck matter in a single try."}
            </Feedback>
          ) : (
            <p className="text-[15px] text-ink-soft">
              Two shops, one task: open your cart. The shops come in random order.
            </p>
          )}
          <InformalNote />
        </>
      }
    >
      {step === -1 || step === 2 ? (
        <div className="flex flex-1 flex-col items-start justify-center gap-4">
          <strong className="max-w-[15em] font-display text-[clamp(26px,3vw,36px)] leading-[1.05] tracking-tight">
            {step === 2 ? "Both carts found." : "You have two items in your cart. Open it."}
          </strong>
          <p className="text-ink-soft">
            {step === 2
              ? "Run it again — the order shuffles."
              : "You’ll do this in two online shops. We’ll time you."}
          </p>
          <button type="button" className="lm-btn lm-btn-primary lm-btn-l" onClick={start}>
            {step === 2 ? "Try again" : "Start"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <strong className="text-[17px]">Open your cart.</strong>
          {layout === "familiar" ? <FamiliarShop onPick={pick} /> : <UnusualShop onPick={pick} />}
          <p role="status" className="min-h-[24px] text-[15px]">
            {message}
          </p>
        </div>
      )}
    </ExperimentFrame>
  );
}

/** A help-centre search box, labelled cleverly or conventionally. */
function HelpSearch({ novel }) {
  const [query, setQuery] = useState("");
  const id = novel ? "lm-jakob-novel" : "lm-jakob-familiar";
  return (
    <form className="flex flex-col gap-2" onSubmit={(event) => event.preventDefault()}>
      <label className="text-[14px] font-semibold" htmlFor={id}>
        {novel ? "Seek the archive" : "Search help articles"}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          className="lm-field"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={novel ? "Whisper a word…" : "e.g. reset password"}
        />
        <button
          type="submit"
          className={novel ? "lm-btn lm-btn-s lm-btn-round" : "lm-btn lm-btn-ink lm-btn-s"}
          aria-label={novel ? "Seek" : "Search"}
        >
          {novel ? (
            <Icon name="telescope" size={18} />
          ) : (
            <>
              <Icon name="search" size={18} /> Search
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export function JakobsLaw({ part, onComplete }) {
  if (part === "experiment") return <CartExperiment onComplete={onComplete} />;
  return (
    <CompareVersions
      context="A help-centre search box"
      badLabel="Clever"
      goodLabel="Conventional"
      bad={<HelpSearch novel />}
      good={<HelpSearch />}
      badText="“Seek the archive” with a telescope icon is charming — once. Everyone has to stop and decode it, because every other site calls this “Search”."
      goodText="A plain label, a magnifier and the word Search. Nobody has to think, so attention goes to the actual question."
    />
  );
}
