
import { requiredUser } from "@/lib/auth";
import { Sidebar } from "@/components/dashboard/sidebar";
import { MobileSidebar } from "@/components/dashboard/mobile-sidebar";
import { Globe, Phone, Mail } from "lucide-react";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    Icon: Globe,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    Icon: Globe,
  },
  {
    label: "GitHub",
    href: "https://github.com/",
    Icon: Globe,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    Icon: Globe,
  },
];

function DashboardFooter() {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-white px-4 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-slate-800">
            Graceland Lavandaria
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Gestão simples e eficiente dos seus serviços.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-3">
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex items-center gap-2 text-sm text-slate-600 transition-colors hover:text-cyan-700"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:gap-5">
          <a
            href="tel:+244934695547"
            className="inline-flex items-center gap-2 hover:text-cyan-700"
          >
            <Phone className="h-4 w-4" />
            934 695 547
          </a>

          <a
            href="mailto:josemfj2027@gmail.com"
            className="inline-flex items-center gap-2 hover:text-cyan-700"
          >
            <Mail className="h-4 w-4" />
            josemfj2027@gmail.com
          </a>
        </div>
      </div>

      <p className="mx-auto mt-6 max-w-[1600px] text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Graceland Lavandaria. Todos os direitos reservados.
      </p>
    </footer>
  );
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requiredUser();

  return (
    <div className="flex h-screen overflow-hidden bg-app-background text-slate-800">
      <Sidebar user={user} />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <MobileSidebar user={user} />

        <main className="flex-1 overflow-y-auto bg-app-background">
          <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </div>

          <DashboardFooter />
        </main>
      </div>
    </div>
  );
}
