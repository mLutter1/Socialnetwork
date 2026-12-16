// Shared two-column layout for the login and register screens
export default function AuthShell({ title, subtitle, children, wide = false }) {
  return (
    <div className="flex min-h-screen">
      <div className="relative hidden w-[42%] overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-500 to-sky-500 lg:flex lg:flex-col lg:justify-between lg:p-12 text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="relative flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/20 text-xl font-extrabold backdrop-blur">
            S
          </span>
          <span className="text-xl font-bold tracking-tight">SocialNetwork</span>
        </div>
        <div className="relative">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight">
            Share moments.
            <br />
            Find your people.
          </h1>
          <p className="mt-4 max-w-sm text-indigo-100">
            Post updates, chat in real time, join groups and never miss an
            event with the people you care about.
          </p>
        </div>
        <p className="relative text-sm text-indigo-200">
          Built at kood/Jõhvi
        </p>
      </div>

      <div className="flex flex-1 items-center justify-center p-6">
        <div className={`w-full ${wide ? "max-w-lg" : "max-w-sm"}`}>
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 font-extrabold text-white">
              S
            </span>
            <span className="text-lg font-bold">SocialNetwork</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          {subtitle && <p className="mt-1.5 text-muted">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
