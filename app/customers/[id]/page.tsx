import CustomerProfile from "./CustomerProfile";

export const instant = false;

type CustomerPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CustomerPage({ params }: CustomerPageProps) {
  const { id } = await params;

  return <CustomerProfile id={id} />;
}
