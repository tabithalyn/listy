import { SignUp } from "@stackframe/stack";
import { stackServerApp } from "@/stack/server";
import { getLists } from "@/actions/list.action";
import ListsTable from "@/components/ListsTable";

async function ListsPage() {
  const user = await stackServerApp.getUser();
  const lists = await getLists();

  return (
    <>
      {user ? (
        <div className="mt-7 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-10 gap-6">
          <div className="lg:col-span-full">
            <ListsTable lists={{ userLists: lists.userLists ?? [] }} />
          </div>
        </div>
      ) : (
        <div className="flex justify-center mt-20 items-center">
          <SignUp />
        </div>
      )}
    </>
  );
}

export default ListsPage;