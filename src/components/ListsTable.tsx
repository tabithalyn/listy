/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useRouter } from "next/navigation";
import { getLists } from "@/actions/list.action";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import CreateDialog from "./CreateDialog";
import EditDialog from "./EditDialog";
import DeleteDialog from "./DeleteDialog";
import { Lists } from "@prisma/client";
import Link from "next/link";

export async function getServerSideProps() {
  const lists = await getLists();
  return {
    props: {
      initialLists: lists.userLists ?? [],
    }
  }
}


export default function ListsTable({ lists }: {
  lists: {
    userLists: Lists[];
  }
}) {
  const router = useRouter();

  if (!lists || !lists.userLists) {
    return (
      <div className="w-full space-y-4">
        <div className="flex items-center gap-2 py-4">
          <Skeleton className="h-10 w-full max-w-sm" />
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Skeleton className="w-full h-4" />
              </TableHead>
              <TableHead>
                <Skeleton className="w-full h-4" />
              </TableHead>
              <TableHead className="text-right">
                <Skeleton className="w-full h-4" />
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 2 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell>
                  <Skeleton className="w-full h-4" />
                </TableCell>
                <TableCell>
                  <Skeleton className="w-full h-4" />
                </TableCell>
                <TableCell className="text-right">
                  <Skeleton className="w-full h-4" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 py-4">
        <CreateDialog />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>List ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {lists.userLists.map((list:any) => {
            const slugifiedName = list.name.toLocaleLowerCase().replace(/\s+/g, "-");
            const slug = `${list.id}--${slugifiedName}`;
            const listUrl = `/lists/${slug}`;

            return (
              <TableRow key={list.id} onClick={() => router.push(listUrl)}>
                <TableCell>{list.id}</TableCell>
                <TableCell>
                  <Link href={`/lists/${list.id}`}>
                    {list.name}
                  </Link>
                </TableCell>
                <TableCell className="text-right">
                  <div
                    className="flex justify-end space-x-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <EditDialog list={list}/>
                    <DeleteDialog list={list}/>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}