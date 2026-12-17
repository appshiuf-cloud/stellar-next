import Link from "next/link";

import Logo from "./logo";

export default function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Blocks */}
        <div className="grid gap-8 py-8 sm:grid-cols-12 md:py-12">
          {/* 1st block */}
          <div className="order-1 sm:col-span-12 lg:order-0 lg:col-span-6">
            <div className="flex h-full flex-col justify-between sm:flex-row lg:flex-col">
              <div className="mb-4 sm:mb-0">
                <div className="mb-4">
                  <Logo />
                </div>
                <div className="text-sm text-slate-300">
                  © <a href="https://cruip.com" target="_blank" rel="noopener">Cruip.com</a> <span className="text-slate-500">-</span> All rights reserved.
                </div>
              </div>
              {/* Social links */}
              <ul className="flex">
                <li>
                  <a
                    className="flex items-center justify-center text-purple-500 transition duration-150 ease-in-out hover:text-purple-400"
                    href="https://x.com/Cruip_com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Twitter"
                  >
                    <svg className="h-8 w-8 fill-current" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                      <path d="m13.063 9 3.495 4.475L20.601 9h2.454l-5.359 5.931L24 23h-4.938l-3.866-4.893L10.771 23H8.316l5.735-6.342L8 9h5.063Zm-.74 1.347h-1.457l8.875 11.232h1.36l-8.778-11.232Z" />
                    </svg>
                  </a>
                </li>
                <li className="ml-2">
                  <a
                    className="flex items-center justify-center text-purple-500 transition duration-150 ease-in-out hover:text-purple-400"
                    href="https://github.com/cruip"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Github"
                  >
                    <svg className="h-8 w-8 fill-current" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 8.2c-4.4 0-8 3.6-8 8 0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4V22c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.7-3.7 3.9.3.4.6.9.6 1.6v2.2c0 .2.1.5.6.4 3.2-1.1 5.5-4.1 5.5-7.6-.1-4.4-3.7-8-8.1-8z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* 2nd block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="mb-2 text-sm font-medium text-slate-50">Product</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  className="text-slate-400 transition duration-150 ease-in-out hover:text-slate-200"
                  href="/integrations"
                >
                  Integrations
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 transition duration-150 ease-in-out hover:text-slate-200"
                  href="/pricing"
                >
                  Pricing & Plans
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 transition duration-150 ease-in-out hover:text-slate-200"
                  href="/changelog"
                >
                  Changelog
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 transition duration-150 ease-in-out hover:text-slate-200"
                  href="/customers"
                >
                  Customers
                </Link>
              </li>
            </ul>
          </div>

          {/* 3rd block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="mb-2 text-sm font-medium text-slate-50">Company</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <Link className="text-slate-400 transition duration-150 ease-in-out hover:text-slate-200" href="/about">
                  About us
                </Link>
              </li>
              <li>
                <Link className="text-slate-400 transition duration-150 ease-in-out hover:text-slate-200" href="/blog">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 transition duration-150 ease-in-out hover:text-slate-200"
                  href="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* 4th block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h6 className="mb-2 text-sm font-medium text-slate-50">Legal</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <Link className="text-slate-400 transition duration-150 ease-in-out hover:text-slate-200" href="/terms">
                  Terms of service
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 transition duration-150 ease-in-out hover:text-slate-200"
                  href="/privacy"
                >
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
