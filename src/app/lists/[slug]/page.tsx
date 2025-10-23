import { stackServerApp } from "@/stack/server";
import { SignIn } from "@stackframe/stack";
import ListCard from "./ListCard";
import { getListById } from "@/actions/list.action";

export async function generateMetadata({ params }:{
  params: { slug: string; }
}) {
  const [id] = await params.slug.split("--");
  const list = await getListById(id);
  return {
    title: list ? list.name : "List Details",
    description: list ? list.description : "List Details Page"
  }
}

async function page({ params }:{
  params: { slug: string; }
}) {
  const user = await stackServerApp.getUser();
  const [id] = await params.slug.split("--");
  const list = await getListById(id);

  if (!user) return <SignIn />;

  return (
    <div className="mt-7 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-10 gap-6">
      <div className="lg:col-span-full">
        <ListCard list={list} />
      </div>
    </div>
  );
}

export default page;