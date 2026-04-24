import { motion } from "motion/react";
import { ArrowLeft, Mail, Lock, User } from "lucide-react";
import { MatrixRain } from "./MatrixRain";

interface AuthInterfaceProps {
  mode: "login" | "signup";
  onBack: () => void;
  onSuccess: () => void;
}

export const AuthInterface = ({ mode, onBack, onSuccess }: AuthInterfaceProps) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto overflow-x-hidden bg-black p-4 text-white sm:p-6">
      <MatrixRain />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 35% 40%, rgba(223,251,122,0.08), transparent 62%)",
        }}
      />

      <button
        onClick={onBack}
        className="cursor-pointer absolute left-4 top-4 z-10 flex items-center gap-2 text-xs font-serif tracking-tight text-white/70 transition-opacity hover:text-white sm:left-8 sm:top-8"
      >
        <ArrowLeft size={14} />
        <span className="hidden sm:inline">Back to landing</span>
        <span className="sm:hidden">Back</span>
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 my-16 w-full max-w-md space-y-6 rounded-2xl border border-white/10 bg-[#111111] p-5 sm:my-0 sm:space-y-8 sm:p-6 md:p-7"
      >
        <div className="space-y-3">
          <h2 className="font-serif text-2xl font-semibold leading-tight text-white sm:text-3xl md:text-4xl">
            {mode === "login" ? "Welcome back to Nemesis." : "Create your Nemesis account."}
          </h2>
          <p className="text-xs text-white/70 sm:text-sm">
            This is just a prototype. It will direct you to a demo account even if you do not type anything.
          </p>
        </div>

        <form 
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            onSuccess();
          }}
        >
          {mode === "signup" && (
            <div className="flex items-center rounded-xl border border-white/15 bg-black/50 px-3 py-2.5">
              <div className="w-full">
                <label className="mb-1 block text-[11px] text-white/45">Name</label>
                <input 
                  type="text" 
                  placeholder="You can leave this empty for now"
                  className="w-full bg-transparent py-0.5 text-sm font-serif text-white outline-none placeholder:text-white/25"
                />
              </div>
              <User className="text-white/25" size={16} />
            </div>
          )}
          <div className="flex items-center rounded-xl border border-white/15 bg-black/50 px-3 py-2.5">
            <div className="w-full">
              <label className="mb-1 block text-[11px] text-white/45">Email</label>
              <input 
                type="email" 
                placeholder="You can leave this empty for now"
                className="w-full bg-transparent py-0.5 text-sm font-serif text-white outline-none placeholder:text-white/25"
              />
            </div>
            <Mail className="text-white/25" size={16} />
          </div>
          <div className="flex items-center rounded-xl border border-white/15 bg-black/50 px-3 py-2.5">
            <div className="w-full">
              <label className="mb-1 block text-[11px] text-white/45">Password</label>
              <input 
                type="password" 
                placeholder="You can leave this empty for now"
                className="w-full bg-transparent py-0.5 text-sm font-serif text-white outline-none placeholder:text-white/25"
              />
            </div>
            <Lock className="text-white/25" size={16} />
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="submit"
              className="cursor-pointer flex-1 rounded-md border border-white/30 bg-white px-4 py-2 font-serif text-xs font-semibold tracking-tight text-black shadow-sm transition hover:bg-white/90 sm:flex-initial sm:px-5"
            >
              {mode === "login" ? "Login to demo" : "Create demo account"}
            </button>
            <button
              type="button"
              onClick={onBack}
              className="cursor-pointer rounded-md border border-white/30 bg-black px-4 py-2 font-serif text-xs font-semibold tracking-tight text-white shadow-sm transition hover:bg-black/85 sm:px-5"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
