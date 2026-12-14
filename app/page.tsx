import { Directory } from "@/components/directory";
import { Device } from "@/components/os/device";

export default function HomePage() {
  return (
    <main>
      <Device />
      <Directory />
    </main>
  );
}
