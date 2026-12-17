import ContactBlock from "../components/ContactBlock";
import Seo from "../components/Seo";

export default function Contact() {
  return (
    <>
      <Seo title="Contact" path="/contact" description="Get in touch with Uzair Salim about business analysis, product, operations and technology roles." />
      <ContactBlock headingLevel={1} />
    </>
  );
}
