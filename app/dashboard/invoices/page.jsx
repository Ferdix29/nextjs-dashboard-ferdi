import Pagination from "@/app/ui/invoices/pagination";
import Search from "@/app/ui/search";
import Table from "@/app/ui/invoices/table";
import { CreateInvoice } from "@/app/ui/invoices/buttons";
import { lusitana } from "@/app/ui/fonts";
import { Suspense } from "react";
import { InvoicesTableSkeleton } from "@/app/ui/skeletons";
import { fetchInvoicesPages } from '@/app/lib/data';

export default async function Page({ searchParams }) { // Pastikan searchParams disesuaikan dengan cara Next.js mengelolanya
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;

  let totalPages = 0;

  try {
    totalPages = await fetchInvoicesPages(query);
  } catch (error) {
    console.error('Failed to fetch total pages:', error);
    // Anda bisa menambahkan UI fallback di sini, misalnya menampilkan pesan error kepada pengguna
  }

  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Invoices</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search invoices..." />
        <CreateInvoice />
      </div>
      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        {totalPages > 0 ? (
          <Pagination totalPages={totalPages} />
        ) : (
          <p>No pages available</p> // Fallback jika tidak ada halaman yang ditemukan
        )}
      </div>
    </div>
  );
}
