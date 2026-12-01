import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useEbooks } from '../../context/EbookContext';
import { useToast } from '../../context/ToastContext';
import EbookForm from '../../components/admin/EbookForm';

export default function AdminCreateEbookPage() {
  const navigate = useNavigate();
  const { addEbook } = useEbooks();
  const { toast } = useToast();

  const handleCreate = (formData) => {
    const created = addEbook(formData);
    toast.success(
      created.status === 'Published'
        ? `"${created.title}" published! It is now live on the storefront.`
        : `"${created.title}" saved as Draft.`,
      'E-Book Created'
    );
    navigate('/admin/ebooks');
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Add New E-Book</h1>
        <p className="text-sm text-slate-500 mt-1">
          Publish a new digital edition to the customer-facing catalog.
        </p>
      </div>
      <EbookForm mode="create" onSubmit={handleCreate} />
    </div>
  );
}
