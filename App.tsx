import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type Plan = {
  id: string;
  label: string;
  duration: string;
  priceInr: number;
  description: string;
  perks: string[];
};

const UPI_ID = "yourupi@okaxis";
const PAYEE_NAME = "MOVIE MINISTER BACKUP";
const PAYMENT_NOTE = "Telegram Premium Membership";
const TELEGRAM_CONTACT = "https://t.me/your_username";
const PROOF_FORM_URL = "https://forms.gle/replace-with-your-form-link";

const plans: Plan[] = [
  {
    id: "basic",
    label: "Basic Plan",
    duration: "1 Month",
    priceInr: 30,
    description: "Full premium content access for 1 month.",
    perks: [
      "Same premium quality content",
      "Daily movie updates and drops",
      "Direct channel access after payment",
    ],
  },
  {
    id: "quarterly",
    label: "3 Month Plan",
    duration: "3 Months",
    priceInr: 80,
    description: "Full premium content access for 3 months.",
    perks: [
      "Same premium quality content",
      "Daily movie updates and drops",
      "Direct channel access after payment",
    ],
  },
  {
    id: "half_yearly",
    label: "6 Month Plan",
    duration: "6 Months",
    priceInr: 150,
    description: "Full premium content access for 6 months.",
    perks: [
      "Same premium quality content",
      "Daily movie updates and drops",
      "Direct channel access after payment",
    ],
  },
  {
    id: "yearly",
    label: "Yearly Plan",
    duration: "12 Months",
    priceInr: 280,
    description: "Full premium content access for 12 months.",
    perks: [
      "Same premium quality content",
      "Daily movie updates and drops",
      "Direct channel access after payment",
    ],
  },
];

export default function App() {
  const [selectedPlanId, setSelectedPlanId] = useState("quarterly");

  const selectedPlan = useMemo(
    () => plans.find((plan) => plan.id === selectedPlanId) ?? plans[0],
    [selectedPlanId]
  );

  const upiLink = useMemo(() => {
    const params = new URLSearchParams({
      pa: UPI_ID,
      pn: PAYEE_NAME,
      am: String(selectedPlan.priceInr),
      cu: "INR",
      tn: `${PAYMENT_NOTE} - ${selectedPlan.label}`,
    });

    return `upi://pay?${params.toString()}`;
  }, [selectedPlan]);

  // QR is generated from UPI deep link so amount changes with selected plan.
  const qrCodeUrl = useMemo(
    () =>
      `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(
        upiLink
      )}`,
    [upiLink]
  );

  return (
    <div className="bg-zinc-950 text-white">
      <header className="relative min-h-screen overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1920&q=80"
          alt="Cinema seats in a dark movie theater"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-16 sm:px-10">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-sm font-semibold tracking-[0.2em] text-cyan-300"
          >
            TELEGRAM PREMIUM MEMBERSHIP
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 max-w-2xl text-4xl font-black tracking-tight text-white sm:text-6xl"
          >
            MOVIE MINISTER BACKUP
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-2xl text-base text-zinc-100/90 sm:text-lg"
          >
            Premium access with simple QR payment. Same quality content in all plans, only duration
            is different.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#pricing"
              className="inline-flex items-center justify-center bg-cyan-400 px-6 py-3 text-sm font-bold text-zinc-900 transition hover:bg-cyan-300"
            >
              View Plans
            </a>
            <a
              href={TELEGRAM_CONTACT}
              className="inline-flex items-center justify-center border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              Contact on Telegram
            </a>
          </motion.div>
        </div>
      </header>

      <main>
        <section id="pricing" className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Choose plan and pay by QR
          </motion.h2>
          <p className="mt-3 max-w-2xl text-zinc-300">
            UPI manual verification flow: pay, submit transaction details, and get private channel
            access after verification.
          </p>

          <div className="mt-10 border border-zinc-700 p-6 sm:p-8">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {plans.map((plan) => {
                const isSelected = selectedPlanId === plan.id;

                return (
                  <motion.button
                    key={plan.id}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`border px-4 py-4 text-left transition ${
                      isSelected
                        ? "border-cyan-400 bg-cyan-400/10"
                        : "border-zinc-700 bg-zinc-900/60 hover:border-zinc-500"
                    }`}
                  >
                    <p className="text-lg font-semibold">{plan.label}</p>
                    <p className="mt-2 text-zinc-300">{plan.duration}</p>
                    <p className="mt-1 text-cyan-300">Rs {plan.priceInr}</p>
                  </motion.button>
                );
              })}
            </div>

            <motion.div
              key={selectedPlan.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-8 grid gap-8 border-t border-zinc-700 pt-6 lg:grid-cols-[1fr_auto]"
            >
              <div>
                <p className="text-sm uppercase tracking-widest text-cyan-300">Selected: {selectedPlan.label}</p>
                <p className="mt-2 text-4xl font-black">Rs {selectedPlan.priceInr}</p>
                <p className="mt-1 text-zinc-300">Validity: {selectedPlan.duration}</p>
                <p className="mt-4 max-w-2xl text-zinc-200">{selectedPlan.description}</p>
                <ul className="mt-5 space-y-2 text-zinc-200">
                  {selectedPlan.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <span className="inline-block h-1.5 w-1.5 bg-cyan-300" />
                      {perk}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 space-y-2 text-sm text-zinc-300">
                  <p>
                    UPI ID: <span className="font-semibold text-white">{UPI_ID}</span>
                  </p>
                  <p>
                    Payee Name: <span className="font-semibold text-white">{PAYEE_NAME}</span>
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={upiLink}
                    className="inline-flex items-center justify-center bg-cyan-400 px-6 py-3 text-sm font-bold text-zinc-900 transition hover:bg-cyan-300"
                  >
                    Open UPI App
                  </a>
                  <a
                    href={PROOF_FORM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
                  >
                    I Have Paid - Submit Details
                  </a>
                </div>
              </div>

              <motion.img
                key={qrCodeUrl}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                src={qrCodeUrl}
                alt={`UPI QR for ${selectedPlan.label} payment`}
                className="h-64 w-64 border border-zinc-700 bg-white p-3"
              />
            </motion.div>
          </div>
        </section>

        <section className="border-t border-zinc-800">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple manual verification</h2>
            <p className="mt-3 max-w-2xl text-zinc-300">
              Use this exact process to approve members manually after each payment.
            </p>

            <ol className="mt-10 grid gap-8 sm:grid-cols-3">
              <li>
                <p className="text-sm font-semibold tracking-wider text-cyan-300">01</p>
                <p className="mt-2 text-xl font-semibold">Member scans QR and pays</p>
                <p className="mt-2 text-zinc-300">
                  User selects one duration plan and pays the exact amount through the QR code.
                </p>
              </li>
              <li>
                <p className="text-sm font-semibold tracking-wider text-cyan-300">02</p>
                <p className="mt-2 text-xl font-semibold">User submits payment proof</p>
                <p className="mt-2 text-zinc-300">
                  Ask for transaction ID, screenshot, Telegram username and selected plan using your
                  form.
                </p>
              </li>
              <li>
                <p className="text-sm font-semibold tracking-wider text-cyan-300">03</p>
                <p className="mt-2 text-xl font-semibold">You verify and send invite</p>
                <p className="mt-2 text-zinc-300">
                  After confirming payment in your UPI app, share the private channel invite link.
                </p>
              </li>
            </ol>

            <div className="mt-10 border-t border-zinc-800 pt-8 text-sm text-zinc-400">
              <p>
                Replace setup links before going live: Telegram contact ({TELEGRAM_CONTACT}) and proof
                form ({PROOF_FORM_URL}).
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
