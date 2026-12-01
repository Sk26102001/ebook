import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import EbookForm from '../../components/admin/EbookForm';
import EmptyState from '../../components/common/EmptyState';

export default function AdminEditEbookPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { ebooks, updateEbook } = useEbooks();
  const { toast } = useToast();

  const book = ebooks.find((b) => b.id === id);

  if (!book) {
    return (
      <EmptyState
        title="E-Book Not Found"
        description="The requested e-book does not exist in the catalog."
        actionLabel="Back to E-Books"
        onAction={() => navigate('/admin/ebooks')}
      />
    );
  }

  const handleUpdate = (formData) => {
    updateEbook(book.id, formData);
    toast.success(`Updated "${formData.title}" — storefront updated live.`, 'Changes Saved');
    navigate('/admin/ebooks');
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Edit E-Book</h1>
        <p className="text-sm text-slate-500 mt-1">
          Editing <strong>{book.title}</strong> ({book.id})
        </p>
      </div>
      <EbookForm mode="edit" initialData={book} onSubmit={handleUpdate} />
    </div>
  );
}
