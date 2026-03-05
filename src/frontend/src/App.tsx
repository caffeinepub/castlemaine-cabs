import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { useSubmitBooking } from "@/hooks/useQueries";
import {
  AlertCircle,
  Building2,
  Calendar,
  Car,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Loader2,
  MapPin,
  Menu,
  Package,
  Phone,
  Plane,
  ShieldCheck,
  Smartphone,
  Star,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SiFacebook, SiInstagram, SiTiktok, SiX } from "react-icons/si";
import { toast } from "sonner";

/* ────────────────────────────────────────────────────────── */
/* Data                                                        */
/* ────────────────────────────────────────────────────────── */

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Fleet", href: "#fleet" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact", href: "#contact" },
];

const FEATURES = [
  {
    icon: Clock,
    title: "24/7 Reliable Service",
    desc: "Always available, day or night. We never sleep so you can travel anytime.",
  },
  {
    icon: UserCheck,
    title: "Professional Drivers",
    desc: "Friendly, licensed, and experienced drivers you can trust.",
  },
  {
    icon: Smartphone,
    title: "Easy Online Booking",
    desc: "Book online or call-in anytime. Fast, simple, and hassle-free.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Fares",
    desc: "No hidden costs, fixed pricing. What you see is what you pay.",
  },
  {
    icon: Plane,
    title: "Airport & Corporate",
    desc: "Premium transfers for flights, business travel, and special events.",
  },
  {
    icon: Car,
    title: "Multiple Vehicles",
    desc: "Standard, Premium, SUV, and Maxi Van options to suit every need.",
  },
];

const FLEET = [
  {
    image: "/assets/generated/fleet-standard-taxi.dim_600x400.jpg",
    name: "Standard Taxi",
    desc: "Perfect for everyday travel, up to 4 passengers.",
    tags: ["Comfortable", "Luggage Space", "Affordable"],
  },
  {
    image: "/assets/generated/fleet-premium.dim_600x400.jpg",
    name: "Silver / Premium",
    desc: "Luxury taxi with stylish comfort for special trips & business.",
    tags: ["Fixed Fare", "Professional Drivers"],
  },
  {
    image: "/assets/generated/fleet-suv.dim_600x400.jpg",
    name: "SUV Wagon",
    desc: "Ideal for families & travellers with extra luggage.",
    tags: ["Extra Space", "Comfortable Ride"],
  },
  {
    image: "/assets/generated/fleet-maxi-van.dim_600x400.jpg",
    name: "Maxi Van",
    desc: "Best for groups, events, school runs, and airport luggage.",
    tags: ["Up to 11 Passengers", "Wheelchair Access"],
  },
];

const SERVICES = [
  {
    icon: Plane,
    title: "Airport Transfers",
    desc: "Reliable pick-ups & drop-offs with flight monitoring for stress-free travel.",
  },
  {
    icon: MapPin,
    title: "City & Local Taxi",
    desc: "Fast local rides, around town or between suburbs whenever you need.",
  },
  {
    icon: Building2,
    title: "Corporate Transport",
    desc: "Professional rides for staff, clients, and events with on-account billing.",
  },
  {
    icon: Users,
    title: "Group Transfers & Tours",
    desc: "XL vehicles for parties, winery tours, and group outings across Victoria.",
  },
  {
    icon: Package,
    title: "Parcel Delivery",
    desc: "Fast and safe delivery service when you need it most, door to door.",
  },
];

const HOW_IT_WORKS = [
  {
    icon: Smartphone,
    step: "01",
    title: "Book Online or by Phone",
    desc: "Use our quick booking form or call us anytime to reserve your ride.",
  },
  {
    icon: Car,
    step: "02",
    title: "Get Matched with a Driver",
    desc: "We assign you the nearest available driver for prompt pickup.",
  },
  {
    icon: MapPin,
    step: "03",
    title: "Ride Safely to Your Destination",
    desc: "Sit back and relax — our professional drivers know every route.",
  },
  {
    icon: CreditCard,
    step: "04",
    title: "Pay Easily",
    desc: "Cash, card, or app — multiple payment options for your convenience.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Punctual, friendly, and super clean vehicles! Will always use Castlemaine Cabs for my airport runs.",
    name: "Sarah M.",
    initials: "SM",
  },
  {
    quote:
      "Best ride for airport transfers in Victoria. Always on time, always professional.",
    name: "James T.",
    initials: "JT",
  },
  {
    quote:
      "Booked a maxi van for our group trip. Easy, affordable, and incredibly comfortable.",
    name: "Linda K.",
    initials: "LK",
  },
];

/* ────────────────────────────────────────────────────────── */
/* Utility                                                     */
/* ────────────────────────────────────────────────────────── */

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ────────────────────────────────────────────────────────── */
/* Sub-components                                              */
/* ────────────────────────────────────────────────────────── */

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static star rating array
        <Star key={i} className="h-4 w-4 fill-taxi-yellow text-taxi-yellow" />
      ))}
    </div>
  );
}

function SectionHeading({
  tag,
  title,
  sub,
  light = false,
}: {
  tag?: string;
  title: string;
  sub?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-12 text-center">
      {tag && (
        <span className="mb-3 inline-block rounded-full bg-taxi-yellow/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-taxi-yellow">
          {tag}
        </span>
      )}
      <h2
        className={`font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-taxi-black"}`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-4 text-lg ${light ? "text-white/70" : "text-muted-foreground"}`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

/* ────────────────────────────────────────────────────────── */
/* Navbar                                                      */
/* ────────────────────────────────────────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    setTimeout(() => scrollTo(id), 50);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-taxi-black/95 shadow-xl backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2.5 group"
          aria-label="Castlemaine Cabs home"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-taxi-yellow">
            <Car className="h-5 w-5 text-taxi-black" />
          </div>
          <span className="font-display text-xl font-extrabold tracking-tight text-white">
            Castlemaine <span className="text-taxi-yellow">Cabs</span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => handleNav(link.href)}
              data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
              className="text-sm font-medium text-white/80 transition-colors hover:text-taxi-yellow"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <Button
            onClick={() => scrollTo("booking-form")}
            data-ocid="nav.book_now.primary_button"
            className="rounded-full bg-taxi-yellow px-6 font-semibold text-taxi-black hover:bg-taxi-yellow-dark shadow-md"
          >
            Book Now
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="lg:hidden text-white"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-taxi-black/97 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pb-6 pt-2">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                  className="rounded-md px-3 py-3 text-left text-base font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-taxi-yellow"
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => {
                  setMobileOpen(false);
                  scrollTo("booking-form");
                }}
                data-ocid="nav.book_now_mobile.primary_button"
                className="mt-3 w-full rounded-full bg-taxi-yellow font-semibold text-taxi-black hover:bg-taxi-yellow-dark"
              >
                Book Now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ────────────────────────────────────────────────────────── */
/* Hero Section                                               */
/* ────────────────────────────────────────────────────────── */

function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background image + overlay */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-fleet.dim_1400x700.jpg"
          alt="Castlemaine Cabs fleet"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-taxi-black/90 via-taxi-black/70 to-taxi-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-taxi-black/80 via-transparent to-transparent" />
      </div>

      {/* Yellow accent stripe */}
      <div className="absolute left-0 top-0 h-1.5 w-full bg-taxi-yellow" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-taxi-yellow/40 bg-taxi-yellow/10 px-4 py-1.5 text-sm text-taxi-yellow backdrop-blur-sm"
          >
            <Car className="h-4 w-4" />
            Victoria's Trusted Taxi Service
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="font-display text-4xl font-black leading-[1.1] text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Welcome to{" "}
            <span className="text-taxi-yellow">Castlemaine Cabs</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 text-xl font-medium text-white/80 sm:text-2xl"
          >
            Safe • Reliable • 24/7 Taxi Rides & Airport Transfers
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button
              onClick={() => scrollTo("booking-form")}
              data-ocid="hero.primary_button"
              size="lg"
              className="rounded-full bg-taxi-yellow px-8 text-base font-bold text-taxi-black shadow-lg hover:bg-taxi-yellow-dark"
            >
              BOOK NOW
            </Button>
            <Button
              asChild
              data-ocid="hero.secondary_button"
              size="lg"
              variant="outline"
              className="rounded-full border-white/60 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 hover:border-white"
            >
              <a href="tel:+61354720000">
                <Phone className="mr-2 h-4 w-4" />
                CALL US: (03) 5472 XXXX
              </a>
            </Button>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-14 flex flex-wrap gap-8"
          >
            {[
              { val: "24/7", label: "Always Available" },
              { val: "4+", label: "Vehicle Types" },
              { val: "100%", label: "Licensed Drivers" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display text-3xl font-black text-taxi-yellow">
                  {stat.val}
                </span>
                <span className="text-sm text-white/60">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/40 p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
            className="h-2 w-1 rounded-full bg-white/70"
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/* Booking Form                                               */
/* ────────────────────────────────────────────────────────── */

function BookingForm() {
  const [form, setForm] = useState({
    pickup: "",
    dropoff: "",
    datetime: "",
    name: "",
    phone: "",
  });
  const mutation = useSubmitBooking();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(
      {
        pickupLocation: form.pickup,
        dropoffLocation: form.dropoff,
        datetime: form.datetime,
        passengerName: form.name,
        phoneNumber: form.phone,
      },
      {
        onSuccess: () => {
          toast.success("Booking confirmed! We'll contact you shortly.");
          setForm({
            pickup: "",
            dropoff: "",
            datetime: "",
            name: "",
            phone: "",
          });
        },
        onError: () => {
          toast.error("Something went wrong. Please try again or call us.");
        },
      },
    );
  };

  const update =
    (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <section id="booking-form" className="relative z-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="-mt-16 rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-taxi-black px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-taxi-yellow">
                <Car className="h-5 w-5 text-taxi-black" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Quick Booking
                </h2>
                <p className="text-sm text-white/60">
                  Fill in your details below
                </p>
              </div>
            </div>
          </div>

          {/* Form body */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-1.5">
                <Label
                  htmlFor="pickup"
                  className="text-sm font-semibold text-taxi-black"
                >
                  Pickup Location
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="pickup"
                    placeholder="Enter pickup address"
                    className="pl-9 border-border focus:ring-taxi-yellow focus:border-taxi-yellow"
                    value={form.pickup}
                    onChange={update("pickup")}
                    required
                    data-ocid="booking.pickup_input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="dropoff"
                  className="text-sm font-semibold text-taxi-black"
                >
                  Drop-off Location
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="dropoff"
                    placeholder="Enter drop-off address"
                    className="pl-9"
                    value={form.dropoff}
                    onChange={update("dropoff")}
                    required
                    data-ocid="booking.dropoff_input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="datetime"
                  className="text-sm font-semibold text-taxi-black"
                >
                  Date & Time
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="datetime"
                    type="datetime-local"
                    className="pl-9"
                    value={form.datetime}
                    onChange={update("datetime")}
                    required
                    data-ocid="booking.datetime_input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="passengerName"
                  className="text-sm font-semibold text-taxi-black"
                >
                  Passenger Name
                </Label>
                <div className="relative">
                  <UserCheck className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="passengerName"
                    placeholder="Your full name"
                    className="pl-9"
                    value={form.name}
                    onChange={update("name")}
                    required
                    data-ocid="booking.name_input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="phone"
                  className="text-sm font-semibold text-taxi-black"
                >
                  Phone Number
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="0400 000 000"
                    className="pl-9"
                    value={form.phone}
                    onChange={update("phone")}
                    required
                    data-ocid="booking.phone_input"
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="flex items-end">
                <Button
                  type="submit"
                  disabled={mutation.isPending}
                  data-ocid="booking.submit_button"
                  className="w-full rounded-lg bg-taxi-yellow py-3 text-base font-bold text-taxi-black hover:bg-taxi-yellow-dark disabled:opacity-70"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2
                        className="mr-2 h-4 w-4 animate-spin"
                        data-ocid="booking.loading_state"
                      />
                      Booking…
                    </>
                  ) : (
                    "Book My Ride →"
                  )}
                </Button>
              </div>
            </div>

            {/* State messages */}
            <AnimatePresence>
              {mutation.isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  data-ocid="booking.success_state"
                  className="mt-4 flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-800"
                >
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium">
                    Booking confirmed! We'll contact you shortly.
                  </span>
                </motion.div>
              )}
              {mutation.isError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  data-ocid="booking.error_state"
                  className="mt-4 flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800"
                >
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  <span className="text-sm font-medium">
                    Something went wrong. Please try again or call us directly.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/* Why Choose Us                                              */
/* ────────────────────────────────────────────────────────── */

function WhyChooseUs() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="Why Choose Us"
          title="The Castlemaine Cabs Difference"
          sub="6 reasons our customers keep coming back"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              data-ocid={`features.item.${i + 1}`}
              className="group relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-taxi-yellow/30"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-taxi-yellow/10 text-taxi-yellow transition-colors group-hover:bg-taxi-yellow group-hover:text-taxi-black">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-taxi-black mb-2">
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/* Fleet Section                                              */
/* ────────────────────────────────────────────────────────── */

function FleetSection() {
  return (
    <section id="fleet" className="py-24 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="Our Fleet"
          title="Find the Right Ride for You"
          sub="Modern, clean, and well-maintained vehicles for every journey"
        />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FLEET.map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              data-ocid={`fleet.item.${i + 1}`}
              className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={v.image}
                  alt={v.name}
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <div className="p-5">
                <div className="mb-1 flex items-center gap-2">
                  <Star className="h-4 w-4 fill-taxi-yellow text-taxi-yellow" />
                  <h3 className="font-display text-lg font-bold text-taxi-black">
                    {v.name}
                  </h3>
                </div>
                <p className="mb-3 text-sm text-muted-foreground">{v.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {v.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className="rounded-full bg-taxi-yellow/15 text-taxi-black border-0 text-xs font-medium px-2.5"
                    >
                      ✓ {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/* Services Section                                           */
/* ────────────────────────────────────────────────────────── */

function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-taxi-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="Our Services"
          title="What We Offer"
          sub="From airport transfers to local errands — we've got you covered"
          light
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              data-ocid={`services.item.${i + 1}`}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 text-white backdrop-blur-sm transition-all duration-300 hover:border-taxi-yellow/50 hover:bg-white/10"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-taxi-yellow/10 text-taxi-yellow transition-colors group-hover:bg-taxi-yellow group-hover:text-taxi-black">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-base font-bold mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/* How It Works                                               */
/* ────────────────────────────────────────────────────────── */

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="How It Works"
          title="Ready in 4 Simple Steps"
          sub="Getting your ride has never been easier"
        />
        <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connector line (desktop) */}
          <div className="absolute top-16 left-[calc(12.5%)] right-[calc(12.5%)] hidden h-0.5 bg-gradient-to-r from-taxi-yellow/30 via-taxi-yellow to-taxi-yellow/30 lg:block" />

          {HOW_IT_WORKS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              data-ocid={`how_it_works.item.${i + 1}`}
              className="relative flex flex-col items-center text-center"
            >
              {/* Step badge */}
              <div className="relative mb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-taxi-yellow shadow-lg shadow-taxi-yellow/30 ring-4 ring-background">
                  <step.icon className="h-7 w-7 text-taxi-black" />
                </div>
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-taxi-black text-xs font-bold text-taxi-yellow">
                  {step.step}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-taxi-black mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/* Testimonials                                               */
/* ────────────────────────────────────────────────────────── */

function TestimonialsSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-taxi-black via-taxi-charcoal to-taxi-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="Testimonials"
          title="What Our Riders Say"
          sub="Trusted by thousands of passengers across Victoria"
          light
        />
        <div className="grid gap-6 sm:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              data-ocid={`testimonials.item.${i + 1}`}
              className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-taxi-yellow/30 hover:bg-white/10"
            >
              {/* Giant quote mark */}
              <span className="absolute right-6 top-4 font-display text-6xl leading-none text-taxi-yellow/20 select-none">
                "
              </span>

              <div>
                <StarRating />
                <p className="mt-4 text-white/80 leading-relaxed text-sm italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-taxi-yellow font-display text-sm font-extrabold text-taxi-black">
                  {t.initials}
                </div>
                <span className="text-sm font-semibold text-white">
                  {t.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/* CTA Banner                                                 */
/* ────────────────────────────────────────────────────────── */

function CTABanner() {
  return (
    <section className="bg-taxi-yellow py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-6 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="font-display text-3xl font-black text-taxi-black sm:text-4xl">
              Quick, Easy Booking — Anytime, Anywhere!
            </h2>
            <p className="mt-2 text-taxi-black/70 font-medium">
              Don't wait — your ride is just a tap away.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              variant="outline"
              className="rounded-full border-taxi-black/30 bg-taxi-black/10 px-6 text-taxi-black font-semibold hover:bg-taxi-black/20 cursor-not-allowed opacity-70"
              disabled
              title="Coming soon"
            >
              <Smartphone className="mr-2 h-4 w-4" />
              Download App (Soon)
            </Button>
            <Button
              onClick={() => scrollTo("booking-form")}
              data-ocid="cta_banner.book_button"
              className="rounded-full bg-taxi-black px-6 font-bold text-taxi-yellow hover:bg-taxi-black/80"
            >
              Book Now Online
            </Button>
            <Button
              asChild
              data-ocid="cta_banner.call_button"
              variant="outline"
              className="rounded-full border-taxi-black/40 bg-white/30 px-6 font-semibold text-taxi-black hover:bg-white/50"
            >
              <a href="tel:+61354720000">
                <Phone className="mr-2 h-4 w-4" />
                Call Us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/* Gallery Carousel                                           */
/* ────────────────────────────────────────────────────────── */

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/hero-fleet.dim_1400x700.jpg",
    label: "Fleet in Action",
  },
  {
    src: "/assets/generated/fleet-standard-taxi.dim_600x400.jpg",
    label: "Standard Taxi",
  },
  {
    src: "/assets/generated/fleet-premium.dim_600x400.jpg",
    label: "Silver / Premium",
  },
  {
    src: "/assets/generated/fleet-suv.dim_600x400.jpg",
    label: "SUV Wagon",
  },
  {
    src: "/assets/generated/fleet-maxi-van.dim_600x400.jpg",
    label: "Maxi Van",
  },
];

function GalleryCarousel() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(
    () => setCurrent((p) => (p + 1) % GALLERY_IMAGES.length),
    [],
  );
  const prev = useCallback(
    () =>
      setCurrent(
        (p) => (p - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length,
      ),
    [],
  );

  // Auto-play
  useEffect(() => {
    timerRef.current = setInterval(next, 4000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [next]);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 4000);
  };

  const handlePrev = () => {
    prev();
    resetTimer();
  };

  const handleNext = () => {
    next();
    resetTimer();
  };

  return (
    <section className="py-24 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="Gallery"
          title="Fleet in Action"
          sub="A glimpse of our modern, well-maintained vehicles"
        />
        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
          {/* Slides */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="relative"
            >
              <img
                src={GALLERY_IMAGES[current].src}
                alt={GALLERY_IMAGES[current].label}
                className="h-[420px] w-full object-cover sm:h-[520px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="rounded-full bg-taxi-yellow px-4 py-1.5 text-sm font-bold text-taxi-black">
                  {GALLERY_IMAGES[current].label}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <button
            type="button"
            onClick={handlePrev}
            data-ocid="gallery.pagination_prev"
            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-taxi-yellow hover:text-taxi-black"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            data-ocid="gallery.pagination_next"
            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-taxi-yellow hover:text-taxi-black"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-6 right-6 flex gap-2">
            {GALLERY_IMAGES.map((img, i) => (
              <button
                type="button"
                key={img.src}
                onClick={() => {
                  setCurrent(i);
                  resetTimer();
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? "w-6 bg-taxi-yellow" : "w-2 bg-white/50"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/* Contact Section                                            */
/* ────────────────────────────────────────────────────────── */

function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 bg-background"
      data-ocid="contact.section"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="Contact Us"
          title="We're Always Here for You"
          sub="Reach out any time — our team is ready 24/7"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: MapPin,
              label: "Address",
              val: "123 Mostyn Street\nCastlemaine VIC 3450",
            },
            {
              icon: Phone,
              label: "Phone",
              val: "(03) 5472 XXXX",
              href: "tel:+61354720000",
            },
            {
              icon: Car,
              label: "Email",
              val: "contact@castlemainecabs.com.au",
              href: "mailto:contact@castlemainecabs.com.au",
            },
            {
              icon: Clock,
              label: "Operating Hours",
              val: "24/7 — Always Ready To Serve!",
            },
          ].map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-taxi-yellow/30"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-taxi-yellow/10">
                <item.icon className="h-5 w-5 text-taxi-yellow" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-sm font-semibold text-taxi-black hover:text-taxi-yellow transition-colors whitespace-pre-line"
                >
                  {item.val}
                </a>
              ) : (
                <p className="text-sm font-semibold text-taxi-black whitespace-pre-line">
                  {item.val}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/* Footer                                                     */
/* ────────────────────────────────────────────────────────── */

function Footer() {
  const year = new Date().getFullYear();
  const footerLinks = [
    { label: "About", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Fleet", href: "#fleet" },
    { label: "FAQs", href: "#home" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy Policy", href: "#home" },
  ];

  return (
    <footer
      id="footer"
      data-ocid="footer.section"
      className="bg-taxi-black text-white"
    >
      {/* Top yellow accent */}
      <div className="h-1 bg-taxi-yellow" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-taxi-yellow">
                <Car className="h-5 w-5 text-taxi-black" />
              </div>
              <span className="font-display text-xl font-extrabold text-white">
                Castlemaine <span className="text-taxi-yellow">Cabs</span>
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Your trusted taxi service across Victoria. Safe, reliable, and
              available 24/7 for all your transport needs.
            </p>
            {/* Social */}
            <div className="mt-5 flex gap-3">
              {[
                { Icon: SiFacebook, label: "Facebook", href: "#" },
                { Icon: SiInstagram, label: "Instagram", href: "#" },
                { Icon: SiTiktok, label: "TikTok", href: "#" },
                { Icon: SiX, label: "X / Twitter", href: "#" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/70 transition-colors hover:bg-taxi-yellow hover:text-taxi-black"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-taxi-yellow">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => {
                      const id = link.href.replace("#", "");
                      scrollTo(id);
                    }}
                    className="text-sm text-white/60 hover:text-taxi-yellow transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-taxi-yellow">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-taxi-yellow" />
                123 Mostyn Street, Castlemaine VIC 3450
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-taxi-yellow" />
                <a
                  href="tel:+61354720000"
                  className="hover:text-white transition-colors"
                >
                  (03) 5472 XXXX
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Car className="h-4 w-4 shrink-0 text-taxi-yellow" />
                <a
                  href="mailto:contact@castlemainecabs.com.au"
                  className="hover:text-white transition-colors"
                >
                  contact@castlemainecabs.com.au
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-taxi-yellow" />
                24/7 — Always Ready To Serve!
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {year} Castlemaine Cabs. All rights reserved.</p>
          <p>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────────────────────────────────────────── */
/* App                                                         */
/* ────────────────────────────────────────────────────────── */

export default function App() {
  return (
    <>
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <BookingForm />
        <WhyChooseUs />
        <FleetSection />
        <ServicesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <CTABanner />
        <GalleryCarousel />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
