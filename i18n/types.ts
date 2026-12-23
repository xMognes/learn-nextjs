import "next-intl";
import tr from "@/messages/tr.json";

declare module "next-intl" {
  interface AppConfig {
    Messages: typeof tr;
  }
}
