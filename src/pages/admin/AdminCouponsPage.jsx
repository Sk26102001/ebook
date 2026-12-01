import React, { useState } from 'react';
import { Plus, Edit3, Trash2, ToggleLeft, ToggleRight, TicketPercent } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { formatPrice, formatDate } from '../../utils/formatters';

export default function AdminCouponsPage() {
  const { coupons, addCoupon, updateCoupon, deleteCoupon, toggleCouponStatus } = useOrders();
  const { toast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState(20);
  const [minOrderAmount, setMinOrderAmount] = useState(299);
  const [maxDiscount, setMaxDiscount] = useState(300);
  const [expiryDate, setExpiryDate] = useState('2027-06-30');
  const [usageLimit, setUsageLimit] = useState(500);
  const [isActive, setIsActive] = useState(true);
  const [description, setDescription] = useState('');

  const openCreate = () => {
    setEditingCoupon(null);
    setCode('');
    setDiscountType('percentage');
    setDiscountValue(15);
    setMinOrderAmount(299);
    setMaxDiscount(250);
    setExpiryDate('2027-06-30');
    setUsageLimit(300);
    setIsActive(true);
    setDescription('');
    setModalOpen(true);
  };

  const openEdit = (cpn) => {
    setEditingCoupon(cpn);
    setCode(cpn.code);
    setDiscountType(cpn.discountType);
    setDiscountValue(cpn.discountValue);
    setMinOrderAmount(cpn.minOrderAmount);
    setMaxDiscount(cpn.maxDiscount);
    setExpiryDate(cpn.expiryDate);
    setUsageLimit(cpn.usageLimit);
    setIsActive(cpn.isActive);
    setDescription(cpn.description || '');
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!code.trim()) {
      toast.error('Coupon code is required.');
      return;
    }
    const payload = {
      code: code.trim().toUpperCase(),
      discountType,
      discountValue: Number(discountValue),
      minOrderAmount: Number(minOrderAmount),
      maxDiscount: Number(maxDiscount),
      expiryDate,
      usageLimit: Number(usageLimit),
      isActive,
      description:
        description.trim() ||
        `${
          discountType === 'percentage' ? `${discountValue}% OFF` : `₹${discountValue} OFF`
        } above ₹${minOrderAmount}`,
    };

    if (editingCoupon) {
      updateCoupon(editingCoupon.id, payload);
      toast.success(`Coupon ${payload.code} updated.`);
    } else {
      addCoupon(payload);
      toast.success(`Coupon ${payload.code} created! Customers can apply it in the cart.`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Coupons &amp; Discounts</h1>
          <p className="text-sm text-slate-500 mt-1">
            Create promotional discount codes that validate directly inside the customer shopping cart.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-sm font-bold shadow-sm self-start"
        >
          <Plus className="w-4 h-4" />
          Create Coupon
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5 font-bold">Coupon Code</th>
                <th className="px-5 py-3.5 font-bold">Discount</th>
                <th className="px-5 py-3.5 font-bold">Min Order</th>
                <th className="px-5 py-3.5 font-bold">Max Cap</th>
                <th className="px-5 py-3.5 font-bold">Expiry Date</th>
                <th className="px-5 py-3.5 font-bold">Usage</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {coupons.map((cpn) => (
                <tr key={cpn.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigoPro-700 font-extrabold text-xs">
                      <TicketPercent className="w-3.5 h-3.5" />
                      {cpn.code}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{cpn.description}</p>
                  </td>
                  <td className="px-5 py-4 font-bold text-slate-900 whitespace-nowrap">
                    {cpn.discountType === 'percentage'
                      ? `${cpn.discountValue}%`
                      : formatPrice(cpn.discountValue)}
                  </td>
                  <td className="px-5 py-4 text-slate-700 whitespace-nowrap">
                    {formatPrice(cpn.minOrderAmount)}
                  </td>
                  <td className="px-5 py-4 text-slate-700 whitespace-nowrap">
                    {formatPrice(cpn.maxDiscount)}
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-600 whitespace-nowrap">
                    {formatDate(cpn.expiryDate)}
                  </td>
                  <td className="px-5 py-4 text-xs font-semibold text-slate-700 whitespace-nowrap">
                    {cpn.usedCount || 0} / {cpn.usageLimit}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <StatusBadge status={cpn.isActive ? 'Active' : 'Inactive'} />
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          toggleCouponStatus(cpn.id);
                          toast.info(`Coupon ${cpn.code} status updated.`);
                        }}
                        className="p-2 rounded-lg hover:bg-slate-100"
                      >
                        {cpn.isActive ? (
                          <ToggleRight className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <ToggleLeft className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(cpn)}
                        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-indigoPro-600"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(cpn)}
                        className="p-2 rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Coupon Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCoupon ? `Edit Coupon: ${editingCoupon.code}` : 'Create New Coupon'}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Coupon Code *
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. DIWALI25"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold uppercase"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Discount Type
              </label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (₹)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Discount Value
              </label>
              <input
                type="number"
                min="1"
                required
                value={discountValue}
                onChange={(e) => setDiscountValue(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Minimum Order (₹)
              </label>
              <input
                type="number"
                min="0"
                value={minOrderAmount}
                onChange={(e) => setMinOrderAmount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Maximum Discount (₹)
              </label>
              <input
                type="number"
                min="0"
                value={maxDiscount}
                onChange={(e) => setMaxDiscount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Expiry Date
              </label>
              <input
                type="date"
                required
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Usage Limit</label>
              <input
                type="number"
                min="1"
                value={usageLimit}
                onChange={(e) => setUsageLimit(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 pt-6 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="accent-indigoPro-600 w-4 h-4"
              />
              Coupon Active
            </label>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. 25% OFF on orders above ₹299"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigoPro-600 text-white text-xs font-bold"
            >
              {editingCoupon ? 'Save Changes' : 'Create Coupon'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteCoupon(deleteTarget.id);
            toast.success(`Coupon ${deleteTarget.code} deleted.`);
          }
        }}
        title="Delete Coupon?"
        message={`Permanently delete coupon code "${deleteTarget?.code}"?`}
        confirmText="Delete Coupon"
      />
    </div>
  );
}
