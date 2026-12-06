import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PackageDetail, packageMetadata, packageStaticParams } from "@/components/pages/PackageDetail";

export function generateStaticParams() {
  return packageStaticParams();
}

export async function generateMetadata({ params }: PageProps<"/en/packages/[slug]">): Promise<Metadata> {
  return packageMetadata("en", (await params).slug);
}

export default async function Page({ params }: PageProps<"/en/packages/[slug]">) {
  const { slug } = await params;
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PackageDetail lang="en" slug={slug} />
    </ViewTransition>
  );
}
