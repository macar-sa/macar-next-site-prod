import { TextLink } from "./links";

// Sentence that sends a visitor with a leak to the page about leaks and water damage.
export function LeakPageLink() {
  return (
    <>
      Une fuite ou un plafond taché ? Voir notre page{" "}
      <TextLink underline href="/fuites-et-degats-des-eaux">fuites et dégâts des eaux</TextLink>.
    </>
  );
}
