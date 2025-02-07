import { Card, CardBody } from "@heroui/card";
import DefaultLayout from "@/layouts/default";
import {Divider} from "@heroui/divider";
import {Link} from "@heroui/link";

const legalDocuments = [
  {
    title: "Service Level Agreement",
    lastUpdated: "3rd February 2025",
    href: "/documents/service-level-agreement.pdf",
  },
  {
    title: "UK Information Commissioner's Office Registration",
    lastUpdated: null,
    href: "https://ico.org.uk/ESDWebPages/Entry/ZB329937",
  },
];

const ProjectsLegalDocuments = [
  {
    project: "TrackSim",
    documents: [
      {
        title: "Privacy Policy",
        lastUpdated: "7th February 2025",
        href: "/documents/tracksim/privacy-policy.pdf",
      },
      {
        title: "Terms of Service",
        lastUpdated: "6th February 2025",
        href: "/documents/tracksim/terms-of-service.pdf",
      },
    ],
  },
  {
    project: "Prime Logistics",
    documents: [
      {
        title: "Privacy Policy",
        lastUpdated: "6th February 2025",
        href: "/documents/prime-vtc/privacy-policy.pdf",
      },
    ],
  },
];

export default function IndexPage() {
  return (
    <DefaultLayout>
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="inline-block max-w-xl justify-center">
          <div className={"text-4xl font-bold pb-5"}>
            Omnibyte Technologies Legal
          </div>
          <div className={"text-left"}>
            This website serves as a central hub for all our company’s policies, terms, and legal documents. Here, you’ll find comprehensive information about our data privacy practices, terms of service, cookie policies, and other important legal agreements.
            <br />
            <br />
            We are committed to transparency and ensuring our clients, partners, and users fully understand their rights and responsibilities when interacting with our services. Our policies are regularly updated to stay in line with industry regulations and best practices.
            <br />
            <br />
            For any legal inquiries, please contact us at{" "}
            <Link href={"mailto:legal@omnibyte.tech"}>legal@omnibyte.tech</Link>
            .
          </div>
        </div>
        <Divider className={"my-5"} />
        <div className={"w-full"}>
          <h1 className={"text-2xl font-bold mb-5"}>Legal Documents</h1>
          <div className={"grid grid-cols-1 md:grid-cols-3 gap-4"}>
            {legalDocuments.map((doc, index) => (
              <Card key={index} isPressable as={Link} href={doc.href} target={"_blank"}>
                <CardBody className={"p-10"}>
                  <h1 className={"font-bold text-xl"}>{doc.title}</h1>
                  {doc.lastUpdated && <p className={"text-xs"}>Last Updated: {doc.lastUpdated}</p>}
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
        <Divider className={"my-5"} />
        {ProjectsLegalDocuments.map((project, index) => (
          <div key={index} className={"w-full"}>
            <h1 className={"text-2xl font-bold mb-5"}>{project.project}</h1>
            <div className={"grid grid-cols-1 md:grid-cols-3 gap-4"}>
              {project.documents.map((doc, index) => (
                <Card key={index} isPressable as={Link} href={doc.href} target={"_blank"}>
                  <CardBody className={"p-10"}>
                    <h1 className={"font-bold text-xl"}>{doc.title}</h1>
                    {doc.lastUpdated && <p className={"text-xs"}>Last Updated: {doc.lastUpdated}</p>}
                  </CardBody>
                </Card>
              ))}
            </div>
            <Divider className={"my-5"} />
          </div>
        ))}
      </section>
    </DefaultLayout>
  );
}
