"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useI18n } from "@/lib/i18n/client";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** next/link that keeps the visitor in the current language. */
export default function LocaleLink({ href, ...props }: Props) {
  const i18n = useI18n();
  return <Link {...props} href={i18n.href(href)} />;
}
