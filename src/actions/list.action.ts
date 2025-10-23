"use server"

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getUserId } from "./user.action";

type ListType = {
  name: string;
  description: string;
  userId: string;
}

export async function getLists(searchTerm?:string) {
  try {;
    const currentUserId = await getUserId();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const whereClause:any = {
      userId: currentUserId,
    }

    if (searchTerm) {
      whereClause.name = {
        contains: searchTerm,
        mode: "insensitive"
      }
    }

    const userLists = await prisma.lists.findMany({
      where: whereClause
    });

    return { success: true, userLists };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error:any) {
    console.log("Error in getLists: ", error);
    return { success: false, error: error.message };
  }
}

export async function getListById(id:string) {
  return await prisma.lists.findUnique({
    where: { id }
  });
}

export async function createList(data:ListType) {
  console.log(data);

  try {
    const currentUserId = await getUserId();
    if (!currentUserId) return;

    const newList = await prisma.lists.create({
      data: {
        ...data,
        userId: currentUserId
      }
    });

    revalidatePath("/lists");

    return newList;
  } catch (error) {
    console.error("Error creating list: ", error);
    throw error;
  }
}

export async function editList(
  id: string,
  data: ListType
) {
  try {
    const currentUserId = await getUserId();
    const updatedList = await prisma.lists.update({
      where: { id },
      data: {
        ...data,
        userId: currentUserId
      }
    });
    revalidatePath("/lists");
    return updatedList;
  } catch (error) {
    console.error("Error updating list: ", error);
    throw error;
  }
}

export async function deleteList(id: string) {
  try {
    const currentUserId = await getUserId();
    if (!currentUserId) return;

    const deletedList = await prisma.lists.delete({
      where: { id }
    });

    revalidatePath("/lists");
    return deletedList;
  } catch (error) {
    console.error("Error deleting plant: ", error);
    throw error;
  }
}