import {
  createWeddingAppIcon,
} from "@/lib/app-icon";

export const dynamic =
  "force-static";

export function GET() {
  return createWeddingAppIcon(
    512
  );
}