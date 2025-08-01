import type { ReactNode } from "react";
import { Button } from "../ui/button";

export default function CardComponent({
  links,
  name,
  children,
}: {
  links: string;
  name: string;
  children: ReactNode;
}) {
  return (
    <a href={links} target="_blank">
      <Button variant={"default"} className="w-full cursor-pointer">
        {children} {name}
      </Button>
    </a>
  );
}
