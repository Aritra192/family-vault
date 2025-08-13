import { DocumentCard } from '@/components/document-card';
import { UploadDocumentDialog } from '@/components/upload-document-dialog';
import { mockDocuments } from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Documents</h1>
          <p className="text-muted-foreground">
            Here are all your securely stored documents.
          </p>
        </div>
        <UploadDocumentDialog />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {mockDocuments.map((doc) => (
          <DocumentCard key={doc.id} doc={doc} />
        ))}
      </div>
    </main>
  );
}
