import { getPageByPage } from "@/lib/queries/page";
import ContactForm from "./_components/form";

export default async function Contact() {
  const pageData = await getPageByPage("contact");

  return (
    <div className="content">
      <h1 className="page-title">{pageData?.title}</h1>
      <p className="max-w-lg">{pageData?.text}</p>
      <ContactForm />
    </div>
  );
}
