import type { Metadata } from "next";
import { ViewTransition } from "react";
import { PackageDetail, packageMetadata, packageStaticParams } from "@/components/pages/PackageDetail";

export function generateStaticParams() {
  return packageStaticParams();
}

export async function generateMetadata({ params }: PageProps<"/de/pakete/[slug]">): Promise<Metadata> {
  return packageMetadata("de", (await params).slug);
}

export default async function Page({ params }: PageProps<"/de/pakete/[slug]">) {
  const { slug } = await params;
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <PackageDetail lang="de" slug={slug} />
    </ViewTransition>
  );
}