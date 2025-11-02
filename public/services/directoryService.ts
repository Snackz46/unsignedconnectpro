// This service now calls Firebase Functions.
import { httpsCallable } from "./firebase";

export async function fetchCategories() {
  const call = httpsCallable('getDirectoryCategories');
  const { data } = await call({});
  return data as any[];
}

export async function fetchEntries(filters: any) {
  const call = httpsCallable('listDirectoryEntries');
  const { data } = await call(filters);
  return data as any[];
}

export async function fetchEntry(id: string) {
  const call = httpsCallable('getDirectoryEntry');
  const { data } = await call({ id });
  return data as any;
}

export async function addFav(entryId: string) {
  const call = httpsCallable('addFavorite');
  await call({ entryId });
}

export async function exportCSV() {
  const call = httpsCallable('exportDirectoryCSV');
  const { data } = await call({});
  return (data as any).csv as string;
}
