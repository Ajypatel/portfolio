import { Directory } from "@/components/directory";
import { Shell } from "@/components/os/shell";

export default function HomePage() {
  return (
    <main>
      <Shell />
      <Directory />
    </main>
  );
}
