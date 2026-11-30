"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCartStore } from "@/lib/store/cartStore";
import { computeTotals } from "@/lib/cart";
import FloatingInput from "@/components/checkout/FloatingInput";
import CardPreview from "@/components/checkout/CardPreview";
import Stepper from "@/components/checkout/Stepper";
import ConfirmationScreen from "@/components/checkout/ConfirmationScreen";
// import HeroCarousel and FAQSection at the top
import HeroCarousel from "@/components/collection/HeroCarousel";
import FAQSection from "@/components/home/FAQs";
import OrderSummaryRail from "@/components/checkout/OrderSummaryRail";
import TrustStrip from "@/components/checkout/TrustStrip";
import EmptyCartState from "@/components/checkout/EmptyCartState";

interface FormData {
  email: string;
  phone: string;
  fullName: string;
  address1: string;
  address2: string;
  city: string;
  region: string;
  postal: string;
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvc: string;
}

const EASE = [0.65, 0, 0.35, 1] as const;

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const { subtotal, total } = computeTotals(items, null);

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [cvcFocused, setCvcFocused] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState<{
    number: string;
    itemCount: number;
    total: number;
  } | null>(null);

  const [form, setForm] = useState<FormData>({
    email: "",
    phone: "",
    fullName: "",
    address1: "",
    address2: "",
    city: "",
    region: "",
    postal: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvc: "",
  });

  const set = (key: keyof FormData) => (v: string) =>
    setForm((f) => ({ ...f, [key]: v }));

  const formatExpiry = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  const goNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setDirection(1);
      setStep(step + 1);
    }
  };

  const goBack = () => {
    setDirection(-1);
    setStep(Math.max(0, step - 1));
  };

  const placeOrder = () => {
    setProcessing(true);
    const snapshotCount = items.reduce((sum, item) => sum + item.qty, 0);
    const snapshotTotal = total;

    setTimeout(() => {
      setOrder({
        number: `VA-${Math.floor(100000 + Math.random() * 900000)}`,
        itemCount: snapshotCount,
        total: snapshotTotal,
      });
      clearCart();
      setProcessing(false);
    }, 1400);
  };

  if (order) {
    return (
      <div style={{ minHeight: "100dvh", background: "var(--color-cream)" }}>
        <HeroCarousel />
        <main className="flex min-h-[calc(100dvh-73px)] items-center justify-center py-12">
          <ConfirmationScreen
            orderNumber={order.number}
            itemCount={order.itemCount}
            total={order.total}
          />
        </main>
      <FAQSection />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div style={{ minHeight: "100dvh", background: "var(--color-cream)" }}>
        <HeroCarousel />
        <main>
          <EmptyCartState />
        </main>
      <FAQSection />
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100dvh", background: "var(--color-cream)" }}>
      <HeroCarousel />

      <main className="mx-auto max-w-[1160px] px-6 py-10 md:px-10 md:py-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_380px] lg:gap-14">
          {/* Left Column: Stepper + Active Form + Trust Strip */}
          <div>
            <Stepper current={step} />

            <AnimatePresence mode="wait" custom={direction}>
              {step === 0 && (
                <motion.form
                  key="contact"
                  custom={direction}
                  initial={{ opacity: 0, x: 40 * direction }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 * direction }}
                  transition={{ duration: 0.5, ease: EASE }}
                  onSubmit={goNext}
                  className="flex flex-col gap-6"
                >
                  <h2
                    className="text-[1.6rem]"
                    style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
                  >
                    Contact
                  </h2>
                  <FloatingInput
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                  />
                  <FloatingInput
                    label="Phone"
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                  />
                  <StepButtons showBack={false} />
                </motion.form>
              )}

              {step === 1 && (
                <motion.form
                  key="shipping"
                  custom={direction}
                  initial={{ opacity: 0, x: 40 * direction }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 * direction }}
                  transition={{ duration: 0.5, ease: EASE }}
                  onSubmit={goNext}
                  className="flex flex-col gap-6"
                >
                  <h2
                    className="text-[1.6rem]"
                    style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
                  >
                    Shipping Address
                  </h2>
                  <FloatingInput
                    label="Full Name"
                    value={form.fullName}
                    onChange={set("fullName")}
                  />
                  <FloatingInput
                    label="Address Line 1"
                    value={form.address1}
                    onChange={set("address1")}
                  />
                  <FloatingInput
                    label="Address Line 2 (optional)"
                    value={form.address2}
                    onChange={set("address2")}
                    required={false}
                  />
                  <div className="grid grid-cols-2 gap-6">
                    <FloatingInput
                      label="City"
                      value={form.city}
                      onChange={set("city")}
                    />
                    <FloatingInput
                      label="State / Region"
                      value={form.region}
                      onChange={set("region")}
                    />
                  </div>
                  <FloatingInput
                    label="Postal Code"
                    value={form.postal}
                    onChange={set("postal")}
                  />
                  <StepButtons onBack={goBack} />
                </motion.form>
              )}

              {step === 2 && (
                <motion.form
                  key="payment"
                  custom={direction}
                  initial={{ opacity: 0, x: 40 * direction }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 * direction }}
                  transition={{ duration: 0.5, ease: EASE }}
                  onSubmit={goNext}
                  className="flex flex-col gap-8"
                >
                  <h2
                    className="text-[1.6rem]"
                    style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
                  >
                    Payment
                  </h2>
                  <CardPreview
                    number={form.cardNumber}
                    name={form.cardName}
                    expiry={form.expiry}
                    flipped={cvcFocused}
                  />
                  <div className="flex flex-col gap-6">
                    <FloatingInput
                      label="Card Number"
                      value={form.cardNumber}
                      onChange={(v) =>
                        set("cardNumber")(v.replace(/\D/g, "").slice(0, 16))
                      }
                      maxLength={16}
                    />
                    <FloatingInput
                      label="Name on Card"
                      value={form.cardName}
                      onChange={set("cardName")}
                    />
                    <div className="grid grid-cols-2 gap-6">
                      <FloatingInput
                        label="Expiry (MM/YY)"
                        value={form.expiry}
                        onChange={(v) => set("expiry")(formatExpiry(v))}
                        maxLength={5}
                      />
                      <div
                        onFocus={() => setCvcFocused(true)}
                        onBlur={() => setCvcFocused(false)}
                      >
                        <FloatingInput
                          label="CVC"
                          value={form.cvc}
                          onChange={(v) =>
                            set("cvc")(v.replace(/\D/g, "").slice(0, 3))
                          }
                          maxLength={3}
                        />
                      </div>
                    </div>
                  </div>
                  <StepButtons onBack={goBack} />
                </motion.form>
              )}

              {step === 3 && (
                <motion.div
                  key="review"
                  custom={direction}
                  initial={{ opacity: 0, x: 40 * direction }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 * direction }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="flex flex-col gap-8"
                >
                  <h2
                    className="text-[1.6rem]"
                    style={{ fontFamily: "var(--font-display)", color: "var(--color-ink)" }}
                  >
                    Review Your Order
                  </h2>
                  <ReviewRow
                    label="Contact"
                    value={form.email}
                    onEdit={() => setStep(0)}
                  />
                  <ReviewRow
                    label="Ship To"
                    value={`${form.fullName}, ${form.address1}, ${form.city}`}
                    onEdit={() => setStep(1)}
                  />
                  <ReviewRow
                    label="Payment"
                    value={`•••• ${form.cardNumber.slice(-4) || "0000"}`}
                    onEdit={() => setStep(2)}
                  />

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={goBack}
                      className="text-[12px] underline"
                      style={{
                        fontFamily: "var(--font-ui)",
                        color: "rgba(26,26,26,0.6)",
                      }}
                    >
                      Back
                    </button>
                    <button
                      onClick={placeOrder}
                      disabled={processing}
                      className="rounded-full px-10 py-4 text-[13px] font-medium uppercase tracking-[0.25em]"
                      style={{
                        fontFamily: "var(--font-ui)",
                        background: "var(--color-red)",
                        color: "var(--color-cream)",
                        opacity: processing ? 0.7 : 1,
                      }}
                    >
                      {processing ? "Processing..." : "Place Order"}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <TrustStrip />
          </div>

          {/* Right Column: Persistent Order Summary Rail */}
          <OrderSummaryRail items={items} subtotal={subtotal} total={total} />
        </div>
      </main>
      <FAQSection />
    </div>
  );
}

function StepButtons({
  onBack,
  showBack = true,
}: {
  onBack?: () => void;
  showBack?: boolean;
}) {
  return (
    <div className="flex items-center justify-between pt-2">
      {showBack ? (
        <button
          type="button"
          onClick={onBack}
          className="text-[12px] underline"
          style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.6)" }}
        >
          Back
        </button>
      ) : (
        <span />
      )}
      <button
        type="submit"
        className="rounded-full px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.25em]"
        style={{
          fontFamily: "var(--font-ui)",
          background: "var(--color-red)",
          color: "var(--color-cream)",
        }}
      >
        Continue
      </button>
    </div>
  );
}

function ReviewRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div
      className="flex items-center justify-between border-b pb-4"
      style={{ borderColor: "rgba(26,26,26,0.1)" }}
    >
      <div className="flex flex-col gap-1">
        <span
          className="text-[10px] font-medium uppercase tracking-[0.2em]"
          style={{ fontFamily: "var(--font-ui)", color: "rgba(26,26,26,0.5)" }}
        >
          {label}
        </span>
        <span
          className="text-[13px]"
          style={{ fontFamily: "var(--font-ui)", color: "var(--color-ink)" }}
        >
          {value}
        </span>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="text-[11px] underline"
        style={{ fontFamily: "var(--font-ui)", color: "var(--color-red)" }}
      >
        Edit
      </button>
    </div>
  );
}